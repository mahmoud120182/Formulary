// Search functionality

// Usage synonyms and category normalization:
// people type "antivirus" for "antiviral", and categories may be
// hyphenated or spaced ("anti-viral.nucleoside", "anti viral").
const CATEGORY_SYNONYMS = {
    antivirus: "antiviral",
};

// Broad user terms mapped to the leaf categories they cover.
// Without this, "antibiotic" misses "penicillins...", "cephalosporins...",
// etc. because those are separate category strings in the catalog.
const CATEGORY_GROUPS = {
    antibiotic: ["antibiotic", "antibacterial", "antiinfective", "penicillin", "cephalosporin", "carbapenem", "monobactam", "glycopeptide", "aminoglycoside", "tetracycline", "macrolide", "quinolone", "sulfonamide", "lincosamide", "oxazolidinone", "rifamycin", "polymyxin", "bacitracin"],
    antibacterial: ["antibiotic", "antibacterial", "antiinfective", "penicillin", "cephalosporin", "carbapenem", "monobactam", "glycopeptide", "aminoglycoside", "tetracycline", "macrolide", "quinolone", "sulfonamide", "lincosamide", "oxazolidinone", "rifamycin", "polymyxin", "bacitracin"],
    antiinfective: ["antibiotic", "antibacterial", "antiinfective", "penicillin", "cephalosporin", "carbapenem", "monobactam", "glycopeptide", "aminoglycoside", "tetracycline", "macrolide", "quinolone", "sulfonamide", "lincosamide", "oxazolidinone", "rifamycin", "polymyxin", "bacitracin"],
    analgesic: ["analgesic", "analgesics", "painkiller", "painreliever", "antiinflammatory", "nsaid", "nonsteroidal", "opioid", "paracetamol", "acetaminophen"],
    antiinflammatory: ["analgesic", "analgesics", "painkiller", "painreliever", "antiinflammatory", "nsaid", "nonsteroidal", "opioid", "paracetamol", "acetaminophen"],
    painkiller: ["analgesic", "analgesics", "painkiller", "painreliever", "antiinflammatory", "nsaid", "nonsteroidal", "opioid", "paracetamol", "acetaminophen"],
    antihistamine: ["antihistamine", "antihistamines", "antiallergic", "allergy"],
    antiallergic: ["antihistamine", "antihistamines", "antiallergic", "allergy"],
    cardiovascular: ["cardiovascular", "cardiac", "cardio", "bloodpressure", "hypertension", "heart", "cholesterol", "dyslipid", "anticoagulant", "antiplatelet", "diuretic", "betablocker", "calciumchannel", "aceinhibitor"],
    gastrointestinal: ["gastrointestinal", "stomach", "gut", "intestinal", "antacid", "laxative", "antidiarrheal", "antiemetic", "protonpump", "ppi"],
};

function normalizeCategory(value) {
    return String(value || "").toLowerCase().replace(/[\s-]+/g, "");
}

// Precomputed per-product search text (built once, not on every keystroke).
let SEARCH_INDEX = null;

function ensureSearchIndex() {
    if (SEARCH_INDEX) return SEARCH_INDEX;
    SEARCH_INDEX = medications.map((med) => ({
        med,
        text: `${med.name || ""}\u0000${med.active || ""}`.toLowerCase(),
        catNorm: normalizeCategory(med.category),
        catRaw: (med.category || "").toLowerCase(),
        activeNorm: (med.active || "").toLowerCase()
    }));
    return SEARCH_INDEX;
}

// Terms to compare against a product category for one query token.
function categorySearchTerms(term) {
    const group = CATEGORY_GROUPS[term];
    if (group) return group;
    const synonym = CATEGORY_SYNONYMS[term];
    return synonym ? [synonym] : [term];
}

// Function to filter medications and find those with same active ingredient
function filterMedications(searchTerm) {
    // Leave the alternatives view when the user starts a new search
    hideResultsCaption();

    // Trim and clean search term
    const term = searchTerm.trim().toLowerCase();

    if (term.length < 2) {
        showInfoMessage('Type at least 2 characters to search');
        return;
    }

    // Numeric queries stay raw so codes like "1 2 3" don't false-match.
    // Normal text: match any word (OR), so "antibiotic augmentin" still
    // finds Augmentin after a category search instead of returning nothing.
    const numeric = /\d/.test(term);
    const tokens = numeric ? [term] : term.split(/\s+/).filter(Boolean);
    if (tokens.length === 0) {
        displayMedications([]);
        return;
    }

    const index = ensureSearchIndex();
    const direct = new Map();

    for (const q of tokens) {
        const qLower = q.toLowerCase();
        const qNorm = qLower.replace(/[\s-]+/g, "");
        const catTerms = numeric ? [qLower] : categorySearchTerms(qNorm);

        for (const entry of index) {
            if (entry.text.includes(qLower)) {
                direct.set(entry.med, true);
                continue;
            }
            if (numeric) {
                if (entry.catRaw.includes(qLower)) direct.set(entry.med, true);
            } else if (catTerms.some((t) => entry.catNorm.includes(t))) {
                direct.set(entry.med, true);
            }
        }
    }

    const directMatches = [...direct.keys()];
    if (directMatches.length === 0) {
        displayMedications([]);
        return;
    }

    // Collect active ingredients from direct matches
    const activeIngredients = new Set(directMatches.map((med) => (med.active || "").trim().toLowerCase()));

    // Find all medications that have these active ingredients
    const allMatches = index
        .filter((entry) => activeIngredients.has(entry.activeNorm))
        .map((entry) => entry.med);

    // Remove duplicates (if any)
    const uniqueMatches = allMatches.filter((med, idx, self) =>
        idx === self.findIndex((m) =>
            m.name === med.name &&
            (m.active || "").trim().toLowerCase() === (med.active || "").trim().toLowerCase() &&
            m.available === med.available
        )
    );

    displayMedications(uniqueMatches);
}
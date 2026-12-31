// Search functionality

const CATEGORY_SYNONYMS = {
    antivirus: "antiviral",
};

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
    antipsor: ["psoriasis", "antipsoriatic", "psoriatic"]
};

function normalizeCategory(value) {
    return String(value || "").toLowerCase().replace(/[\s-]+/g, "");
}

let SEARCH_INDEX = null;
let SUGGESTION_POOL = null;

function ensureSearchIndex() {
    if (SEARCH_INDEX) return SEARCH_INDEX;
    SEARCH_INDEX = medications.map((med) => ({
        med,
        text: ((med.name || "") + "\u0000" + (med.active || "")).toLowerCase(),
        nameLower: (med.name || "").toLowerCase(),
        activeLower: (med.active || "").toLowerCase(),
        catNorm: normalizeCategory(med.category),
        catRaw: (med.category || "").toLowerCase(),
        subNorm: normalizeCategory(med['sub category']),
        subRaw: (med['sub category'] || "").toLowerCase(),
        activeNorm: (med.active || "").toLowerCase()
    }));
    return SEARCH_INDEX;
}

function categorySearchTerms(term) {
    const group = CATEGORY_GROUPS[term];
    if (group) return group;
    const synonym = CATEGORY_SYNONYMS[term];
    return synonym ? [synonym] : [term];
}

function levenshtein(a, b) {
    a = String(a || ''); b = String(b || '');
    if (a === b) return 0;
    if (!a.length) return b.length;
    if (!b.length) return a.length;
    if (Math.abs(a.length - b.length) > 3) return 99;
    const v0 = Array(b.length + 1).fill(0);
    const v1 = Array(b.length + 1).fill(0);
    for (let i = 0; i <= b.length; i++) v0[i] = i;
    for (let i = 0; i < a.length; i++) {
        v1[0] = i + 1;
        for (let j = 0; j < b.length; j++) {
            const cost = a[i] === b[j] ? 0 : 1;
            v1[j + 1] = Math.min(v1[j] + 1, v0[j + 1] + 1, v0[j] + cost);
        }
        for (let j = 0; j <= b.length; j++) v0[j] = v1[j];
    }
    return v1[b.length];
}

function suggestCorrections(term) {
    const t = String(term || '').trim().toLowerCase();
    if (t.length < 3) return [];
    const pool = ensureSuggestionPool();
    const scored = [];
    for (const item of pool) {
        if (item.type !== 'Active ingredient' && item.type !== 'Category' && item.type !== 'Product') continue;
        const cand = item.lower;
        if (cand === t) continue;
        let d = levenshtein(t, cand.slice(0, Math.max(t.length, cand.length)));
        if (d > 2) {
            // also compare against tokens
            const parts = cand.split(/[\s\/\-\+()]+/).filter(Boolean);
            let best = d;
            for (const p of parts) { const dd = levenshtein(t, p); if (dd < best) best = dd; }
            d = best;
        }
        if (d <= 2) scored.push({ item, d });
        if (scored.length > 200) break;
    }
    scored.sort((a,b) => a.d - b.d || a.item.value.length - b.item.value.length);
    const out = [];
    const seen = new Set();
    for (const s of scored) {
        const k = s.item.lower;
        if (seen.has(k)) continue;
        seen.add(k);
        out.push(s.item);
        if (out.length >= 4) break;
    }
    return out;
}

function getSearchScopes() {
    const checked = [...document.querySelectorAll('.scope-flag:checked')].map(x => x.value);
    // default: no filter => search all supported fields
    if (!checked.length) return { all: true, name: true, active: true, indication: true, company: true, category: true };
    const s = { all: false, name: false, active: false, indication: false, company: false, category: false };
    checked.forEach(v => { if (v in s) s[v] = true; });
    return s;
}

function tokenMatches(entry, q, numeric) {
    const qLower = q.toLowerCase();
    const qNorm = qLower.replace(/[\s-]+/g, "");
    const catTerms = numeric ? [qLower] : categorySearchTerms(qNorm);
    const scopes = getSearchScopes();
    const med = entry.med;
    const nameMatch = scopes.name && ((med.name || '').toLowerCase().includes(qLower));
    const activeMatch = scopes.active && ((med.active || '').toLowerCase().includes(qLower));
    const indicationMatch = scopes.indication && ((med.indication || med.Indication || '').toLowerCase().includes(qLower));
    const companyMatch = scopes.company && ((med.company || '').toLowerCase().includes(qLower));
    // category/subcategory stay searchable in default mode and when no specific restrictive mismatch is intended
    const categoryMatch = (scopes.all || scopes.category) && (
        entry.subRaw.includes(qLower) ||
        (numeric ? (entry.catRaw.includes(qLower) || entry.subRaw.includes(qLower)) : catTerms.some((t) => entry.catNorm.includes(t) || entry.subNorm.includes(t)))
    );
    if (scopes.all) {
        return nameMatch || activeMatch || indicationMatch || companyMatch || categoryMatch || entry.text.includes(qLower) || entry.subRaw.includes(qLower);
    }
    return nameMatch || activeMatch || indicationMatch || companyMatch || (scopes.category ? categoryMatch : false);
}

function filterMedications(searchTerm, rofFilter) {
    rofFilter = rofFilter || 'all';
    hideResultsCaption();

    const rawTerm = String(searchTerm || '');
    const term = rawTerm.trim().toLowerCase();
    const rof = String(rofFilter || 'all').trim().toLowerCase();
    renderActiveFilters();

    // Two spaces => show all available products (alphabetical, no cap)
    if (rawTerm === '  ') {
        hideSuggestions();
        const avail = medications
            .filter(m => m.available && (rof === 'all' || (m.roF || '').trim().toLowerCase() === rof))
            .sort((a,b) => String(a.name||'').localeCompare(String(b.name||''), undefined, {sensitivity:'base'}));
        showResultsCaption('Showing all available products (' + avail.length + ') — alphabetical');
        displayMedications(avail, { cap: Infinity, preserveOrder: true });
        return;
    }

    if (term.length < 2) {
        hideSuggestions();
        const onlyAvailable = !!document.getElementById('available-only')?.checked;
        if (rof === "all" && !onlyAvailable) {
            showInfoMessage('Type at least 2 characters to search', 'Try: olanzapine, paracetamol, antibiotic');
            return;
        }
        const rofMatches = medications.filter((med) => (rof === 'all' || (med.roF || "").trim().toLowerCase() === rof));
        displayMedications(rofMatches);
        return;
    }

    const numeric = /\d/.test(term);
    const tokens = numeric ? [term] : term.split(/\s+/).filter(Boolean);
    if (tokens.length === 0) {
        displayMedications([]);
        return;
    }

    const index = ensureSearchIndex();
    const direct = new Map();
    const requireAll = tokens.length > 1;

    if (requireAll) {
        for (const entry of index) {
            if (tokens.every((q) => tokenMatches(entry, q, numeric))) direct.set(entry.med, true);
        }
    } else {
        for (const q of tokens) {
            for (const entry of index) {
                if (tokenMatches(entry, q, numeric)) direct.set(entry.med, true);
            }
        }
    }

    const directMatches = [...direct.keys()];
    if (directMatches.length === 0) {
        const corrections = numeric ? [] : suggestCorrections(term);
        hideSuggestions();
        if (corrections.length) {
            showInfoMessage('No medications found', 'Did you mean: ' + corrections.map(c => c.value).join(', ') + '?', 'fa-magnifying-glass');
            // make did-you-mean clickable
            const sub = document.querySelector('#results-list .empty-sub');
            if (sub) {
                sub.innerHTML = 'Did you mean: ' + corrections.map(c => '<button type="button" class="inline-link did-you-mean" data-value="' + escapeHtmlUi(c.value) + '">' + escapeHtmlUi(c.value) + '</button>').join(' ');
                sub.querySelectorAll('.did-you-mean').forEach(btn => {
                    btn.addEventListener('click', () => {
                        const input = document.getElementById('search-input');
                        if (input) input.value = btn.dataset.value || '';
                        const clear = document.getElementById('search-clear');
                        if (clear) clear.classList.toggle('hidden', !(input && input.value));
                        renderActiveFilters();
                        triggerSearch();
                    });
                });
            }
        } else {
            showInfoMessage('No medications found', 'Try a different spelling, active ingredient, or category.', 'fa-magnifying-glass');
        }
        return;
    }

    const activeIngredients = new Set(directMatches.map((med) => (med.active || "").trim().toLowerCase()));
    const allMatches = index
        .filter((entry) => activeIngredients.has(entry.activeNorm))
        .map((entry) => entry.med);

    const rowKey = (m) => (m.name || "").trim().toLowerCase() + "\u0000" + (m.active || "").trim().toLowerCase();
    const rowScore = (m) => (m.available ? 2 : 0) + ((m.package && String(m.package).trim()) ? 1 : 0);
    const uniqueMatches = [];
    const seenRows = new Map();
    for (const med of allMatches) {
        const key = rowKey(med);
        const prev = seenRows.get(key);
        if (!prev) { seenRows.set(key, med); uniqueMatches.push(med); }
        else if (rowScore(med) > rowScore(prev)) {
            const idx = uniqueMatches.indexOf(prev);
            if (idx !== -1) uniqueMatches[idx] = med;
            seenRows.set(key, med);
        }
    }

    displayMedications(
        rof === "all" ? uniqueMatches : uniqueMatches.filter((med) => (med.roF || "").trim().toLowerCase() === rof)
    );
}

// Canonical duplicate handling for the formulary catalog.
//
// The CSV layer often repeats a product with an uppercase active, an empty
// package and a fuller/abbreviated name. Exact-name deduplication misses those
// pairs. This module merges rows that are the same product after normalizing
// formatting, and keeps the best available/package row as the data owner while
// using the fullest name for display.
const CANONICAL_CLINICAL_FIELDS = [
    "halfLife",
    "sideEffects",
    "interactions",
    "monitor",
    "importantInvestigations",
    "roF",
];

function isCanonicalEmpty(value) {
    return value === undefined || value === null || value === "" ||
        (Array.isArray(value) && value.length === 0);
}

function normalizeProductName(name) {
    let x = String(name || "")
        .toUpperCase()
        .replace(/\bI\.?M\.?\b/g, " ")
        .replace(/\bPRE[\s-]*FILLED\b/g, " ")
        .replace(/\bSCORED\b/g, " ")
        .replace(/\bORALLY\b/g, " ")
        .replace(/[^A-Z0-9%/.+ -]/g, " ")
        .replace(/\s+/g, " ")
        .trim();

    x = x.replace(/\bSYRING(S|ES)?\b/g, "SYRINGE");
    x = x.replace(/\bTABS?\b/g, "TABLET");
    x = x.replace(/\bCAPS?\b/g, "CAPSULE");
    x = x.replace(/\bF\s*C\b/g, "FC");
    // Keep "400 MG" and "400MG" as the same key.
    x = x.replace(/(\d)\s+(MG|GM|MCG|ML|G|IU|MEQ|MMOL|UNITS?)(?=\s|$)/g, "$1$2");
    x = x.replace(/[.;,]/g, " ");
    x = x.replace(/\s+/g, " ").trim();
    return x;
}

function productCanonicalKey(med) {
    return (med.active || "").trim().toLowerCase() + "\u0000" + normalizeProductName(med.name);
}

function nameCompleteness(name) {
    const text = String(name || "").trim();
    return text.length + text.split(/\s+/).filter(Boolean).length * 3;
}

function clinicalRichness(med) {
    let score = 0;
    if (med.available) score += 100;
    if (med.package && String(med.package).trim()) score += 20;
    if (med.halfLife) score += 5;
    for (const f of ["sideEffects", "interactions", "monitor", "importantInvestigations"]) {
        if (Array.isArray(med[f])) score += Math.min(med[f].length, 10);
    }
    return score;
}

function pickPreferredRow(group) {
    const available = group.filter((m) => m.available);
    const pool = available.length ? available : group;
    const packaged = pool.filter((m) => m.package && String(m.package).trim());
    const ranked = (packaged.length ? packaged : pool).slice().sort(
        (a, b) => clinicalRichness(b) - clinicalRichness(a)
    );
    return ranked[0] || pool[0] || group[0];
}

function mergeDuplicateGroup(group) {
    const preferred = pickPreferredRow(group);
    // Prefer the fullest original name (usually the CSV row), but keep the
    // OK/package row's clinical data when the names differ.
    const canonicalName = group
        .map((m) => m.name)
        .sort((a, b) => nameCompleteness(b) - nameCompleteness(a))[0];

    const merged = Object.assign({}, preferred);
    merged.name = canonicalName;

    for (const med of group) {
        if (med === preferred) continue;
        for (const field of CANONICAL_CLINICAL_FIELDS) {
            if (isCanonicalEmpty(merged[field]) && !isCanonicalEmpty(med[field])) {
                merged[field] = med[field];
            }
        }
        if (isCanonicalEmpty(merged.package) && med.package) {
            merged.package = med.package;
        }
        if (isCanonicalEmpty(merged.company) && med.company) {
            merged.company = med.company;
        }
    }
    return merged;
}

// Replace near-duplicate catalog rows with one canonical row per product.
// Returns a new array; singleton rows keep their original object reference.
function canonicalizeMedications(list) {
    const groups = new Map();
    for (const med of list) {
        const key = productCanonicalKey(med);
        if (!groups.has(key)) groups.set(key, []);
        groups.get(key).push(med);
    }

    const out = [];
    for (const group of groups.values()) {
        out.push(group.length === 1 ? group[0] : mergeDuplicateGroup(group));
    }
    return out;
}
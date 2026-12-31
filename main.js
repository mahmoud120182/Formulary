// main.js - Updated version

// Main application initialization

// Initialize the app
window.onload = function() {
    loadMedicationData();
    initEventListeners();
    if (typeof initInteractionsChecker === 'function') initInteractionsChecker();
    // Ensure the correct initial state
        if (!window.history.state || window.history.state.view !== 'home') {
                window.history.replaceState({view: 'home'}, document.title);
            }

    //notifyClopixolAvailable();  // This calls the function from popup.js
};

// Find the clinical record for an active string. Exact combination keys win;
// if a combination has no own record, fall back to the first single-ingredient
// component that does. This is a practical default, not a full combination
// monograph.
function clinicalBase(active) {
    const key = (active || "").trim().toUpperCase();
    if (clinicalData[key]) return clinicalData[key];
    const parts = key.split(/\s*\+\s*|\s*\/\s*/).map(p => p.trim()).filter(Boolean);
    for (const part of parts) {
        if (clinicalData[part]) return clinicalData[part];
    }
    return {};
}

// Attach the active-ingredient clinical record to catalog rows.
// Product-specific fields/overrides win over the active base.
function withClinical(med) {
    const base = clinicalBase(med.active);
    const merged = Object.assign({}, base, med);
    // Empty arrays/strings in CSV rows must not wipe out the active base.
    const clinicalFields = ['halfLife','sideEffects','interactions','monitor','importantInvestigations','pregnancy','lactation'];
    for (const f of clinicalFields) {
        const v = med[f];
        const empty = v === undefined || v === null || v === '' || (Array.isArray(v) && v.length === 0);
        if (empty && base[f] !== undefined) merged[f] = base[f];
    }
    // Keep the detail view safe even if a monograph was removed in the admin
    // panel and the product itself has no clinical fields.
    if (merged.halfLife === undefined || merged.halfLife === null) merged.halfLife = '';
        if (merged.pregnancy === undefined || merged.pregnancy === null) merged.pregnancy = '';
        if (merged.lactation === undefined || merged.lactation === null) merged.lactation = '';
        for (const f of ['sideEffects','interactions','monitor','importantInvestigations']) {
            if (!Array.isArray(merged[f])) merged[f] = [];
        }
    return merged;
}

// Function to load medication data
function loadMedicationData() {
    medications = canonicalizeMedications(
            medicationData.map(withClinical)
                .map(med => ({
                    ...med,
                    'sub category': med['sub category'] || med.category || ''
                }))
        );        SEARCH_INDEX = null;
            updateStockStats();

            // Update placeholder after loading
    document.getElementById('search-input').placeholder = "medication name, active ingredient or category";

    // Show initial state
    const resultsList = document.getElementById('results-list');
    resultsList.innerHTML = `
        <div class="no-results fade-in">
            <i class="fas fa-info-circle"></i>
            <p>Type at least 2 characters to search</p>
            <p style="font-size:0.9rem; margin-top:10px;">Try: olanzapine, lithium</p>
        </div>
    `;
}

// Show the main search page without adding a history entry
function showHomePage() {
    const searchSection = document.querySelector('.search-section');
    const results = document.querySelector('.results-container');
    const filterRow = document.querySelector('.filter-row');
    const detail = document.getElementById('medication-detail');
    const ic = document.getElementById('interactions-checker');
    if (searchSection) searchSection.classList.remove('hidden');
    if (results) results.classList.remove('hidden');
    if (filterRow) filterRow.classList.remove('hidden');
    if (detail) detail.classList.add('hidden');
    if (ic) ic.classList.add('hidden');
    const sug = document.getElementById('search-suggestions');
    if (sug) sug.classList.add('hidden');
    const af = document.getElementById('active-filters');
    if (af && typeof renderActiveFilters === 'function') renderActiveFilters();
}

function goBackToSearch() {
    if (window.history.state && window.history.state.view === 'detail' && window.history.length > 1) {
        window.history.back();
    } else {
        showHomePage();
        window.history.replaceState({view: 'home'}, document.title);
    }
}

// Dosing lookup from the clinical file (csvDosing).
// Defined here because the legacy data.js/dosing_data.js copies are retired.
function getDosingInfoFromTopLevel(activeIngredient) {
    const key = String(activeIngredient || "").trim();
    const info =
        (typeof csvDosing !== "undefined" && csvDosing[key]) ||
        null;
    if (!info) return "Dosing information not available.";
    const dosing = info.dosing || "";
    const notes = info.notes || "";
    if (!dosing && !notes) return "Dosing information not available.";
    return `${dosing}\n\n${notes}`.trim();
}

// ---------------------------------------------------------------------------
// Minimal Pregnancy / Lactation safety summary.
// Keeps the detailed source text in the data, but shows only a concise
// category + safety label in the detail view (full text stays under "Details").
// ---------------------------------------------------------------------------
function safetyClean(value) {
    return String(value == null ? "" : value).replace(/\s+/g, " ").trim();
}

function safetyUnavailable(raw) {
    return !raw || /^Not covered in this source/i.test(raw);
}

function safetyNarrative(raw, kind) {
    const t = raw.toLowerCase();

    // Strong "avoid" statements (checked before the word "safe").
    if (/\bcontraindicated\b|\bdo not use\b|\bshould not be used\b|\bmust not be used\b|\bnot safe\b|\bunsafe\b/.test(t)) {
        return { level: "danger", label: "Not safe - avoid" };
    }
    if (kind === "lactation" && /\bprobably best to avoid\b|\bavoid during breastfeeding\b|\bavoid while breastfeeding\b|\bavoid nursing\b|\bnot recommended\b/.test(t)) {
        return { level: "danger", label: "Avoid / not recommended" };
    }
    if (kind === "pregnancy" && /\bnot recommended\b/.test(t)) {
        return { level: "danger", label: "Avoid / not recommended" };
    }

    // Missing / very limited evidence.
    if (/\bno\b(?:\s+[a-z0-9-]+){0,5}\s+(?:data|information|experience|studies|reports)\b/.test(t) ||
        /\b(?:data|information|experience|studies|reports)\b(?:\s+[a-z0-9-]+){0,5}\s+(?:are|is)\s+(?:not\s+)?(?:available|limited|lacking|unavailable|insufficient)\b/.test(t) ||
        /\b(?:limited|insufficient|scant|unavailable)\s+(?:data|information|experience|human data|studies)\b/.test(t) ||
        /\bnot\s+(?:been\s+)?(?:studied|established|known)\b|\bunknown\b/.test(t)) {
        return { level: "unknown", label: "Limited data - caution" };
    }

    // Reassuring statements.
    if (kind === "lactation") {
        if (/\bcompatible with breastfeeding\b|\bcompatible with nursing\b|\bconsidered compatible\b|\bgenerally safe\b|\bsafe to use\b|\bsafe during breastfeeding\b|\bnot expected to (?:cause|harm)\b|\bno adverse effects?\b/.test(t)) {
            return { level: "safe", label: "Likely safe" };
        }
    } else {
        if (/\bconsidered safe\b|\bgenerally safe\b|\bsafe to use\b|\bused safely\b|\bcan be used safely\b|\bno evidence of (?:fetal|teratogenic|adverse|an increase|increased)\b|\bno increased (?:risk|incidence)\b/.test(t)) {
            return { level: "safe", label: "Likely safe" };
        }
    }

    return { level: "caution", label: "Use with caution" };
}

function parseWebSummary(raw, kind) {
    if (!/^Web summary:\s*/i.test(raw)) return null;
    const kindWord = kind === "lactation" ? "Lactation" : "Pregnancy";
    const sm = raw.match(/;\s*Safety:\s*([a-z]+)/i);
    const code = sm ? sm[1].toLowerCase() : "";
    const cm = raw.match(new RegExp(kindWord + "\\s+Category:\\s*([^;]+)", "i"));
    let category = "Not assigned";
    if (cm) {
        let c = safetyClean(cm[1]).replace(/^Category\s+/i, "").trim();
        if (c && !/^not assigned$/i.test(c)) category = "Category " + c.toUpperCase();
    }
    const labels = {
        contraindicated: ["Not safe - avoid", "danger"],
        avoid: kind === "lactation" ? ["Avoid / not recommended", "danger"] : ["Avoid unless necessary", "danger"],
        caution: ["Use with caution", "caution"],
        limited: ["Limited data - caution", "unknown"],
        nodata: ["No data", "unknown"],
        safe: ["Safe", "safe"],
        likelysafe: ["Likely safe", "safe"],
        possiblysafe: ["Possibly safe - caution", "caution"],
        possiblyunsafe: ["Possibly unsafe - caution", "caution"],
        route: ["Depends on route - caution", "caution"]
    };
    if (labels[code]) {
        return { level: labels[code][1], label: labels[code][0], category: category };
    }
    const narr = safetyNarrative(raw, kind);
    return { level: narr.level, label: narr.label, category: category };
}

function getPregnancySummary(value) {
    const raw = safetyClean(value);
    if (safetyUnavailable(raw)) {
        return { level: "unknown", label: "No data", category: "Not assigned", unavailable: true };
    }
    const webSummary = parseWebSummary(raw, "pregnancy");
    if (webSummary) return webSummary;

    const match = raw.match(/Pregnancy Category:\s*([^.;]+)/i);
    if (match) {
        const categoryText = safetyClean(match[1]);
        const letters = Array.from(new Set((categoryText.toUpperCase().match(/\b(?:A|B|C|D|X)\b/g) || [])));
        if (letters.length) {
            const rank = { A: 0, B: 1, C: 2, D: 3, X: 4 };
            letters.sort((a, b) => rank[b] - rank[a]);
            const top = letters[0];
            let label = "Use with caution";
            let level = "caution";
            if (top === "X") { label = "Not safe - avoid"; level = "danger"; }
            else if (top === "D") { label = "Avoid unless necessary"; level = "danger"; }
            else if (top === "C") { label = "Use with caution"; level = "caution"; }
            else if (top === "B") { label = "Likely safe"; level = "safe"; }
            else if (top === "A") { label = "Safe"; level = "safe"; }
            const category = letters.length === 1 ? ("Category " + letters[0]) : ("Category " + letters.slice().sort().join("/"));
            return { level, label, category };
        }
        const narr = safetyNarrative(raw, "pregnancy");
        return Object.assign(narr, { category: "Not assigned" });
    }

    const narr = safetyNarrative(raw, "pregnancy");
    return Object.assign(narr, { category: "Not assigned" });
}

function getLactationSummary(value) {
    const raw = safetyClean(value);
    if (safetyUnavailable(raw)) {
        return { level: "unknown", label: "No data", category: "Not assigned", unavailable: true };
    }
    const webSummary = parseWebSummary(raw, "lactation");
    if (webSummary) return webSummary;

    const match = raw.match(/Lactation Category:\s*([^.;]+)/i);
    if (match) {
        const categoryText = safetyClean(match[1]);
        const upper = categoryText.toUpperCase();
        const hasNS = /\bNS\b/.test(upper);
        const hasU = /\bU\b/.test(upper);
        const hasS = /\bS\b/.test(upper);
        const possibly = /\bPOSSIBLY\b/.test(upper);
        const likely = /\b(?:LIKELY|PROBABLY)\b/.test(upper);
        const letters = [];
        if (hasNS) letters.push("NS");
        if (hasU) letters.push("U");
        if (hasS) letters.push("S");
        const category = letters.length ? ("Category " + letters.join("/")) : "Not assigned";

        if (hasNS) {
            return possibly
                ? { level: "caution", label: "Possibly unsafe - caution", category }
                : { level: "danger", label: "Not safe - avoid", category };
        }
        if (hasU && hasS) {
            return { level: "caution", label: "Depends on route - caution", category };
        }
        if (hasU) {
            return { level: "caution", label: "Use with caution", category };
        }
        if (hasS) {
            if (possibly) return { level: "caution", label: "Possibly safe - caution", category };
            if (likely) return { level: "safe", label: "Likely safe", category };
            return { level: "safe", label: "Safe", category };
        }
        const narr = safetyNarrative(raw, "lactation");
        return Object.assign(narr, { category: "Not assigned" });
    }

    const narr = safetyNarrative(raw, "lactation");
    return Object.assign(narr, { category: "Not assigned" });
}

function renderPregnancyLactation(el, value, kind) {
    if (!el) return;
    const summary = kind === "lactation" ? getLactationSummary(value) : getPregnancySummary(value);
    const raw = safetyClean(value);
    el.innerHTML = "";
    el.className = "info-value pnl-value";

    const row = document.createElement("div");
    row.className = "pnl-summary";
    const badge = document.createElement("span");
    badge.className = "pnl-badge pnl-" + summary.level;
    badge.textContent = summary.label;
    row.appendChild(badge);
    if (summary.category) {
        const tag = document.createElement("span");
        tag.className = "pnl-category";
        tag.textContent = summary.category;
        row.appendChild(tag);
    }
    el.appendChild(row);

    if (!summary.unavailable && raw) {
        const details = document.createElement("details");
        details.className = "pnl-details";
        const summaryEl = document.createElement("summary");
        summaryEl.textContent = "Details";
        details.appendChild(summaryEl);
        const full = document.createElement("div");
        full.className = "pnl-detail-text";
        full.textContent = raw;
        details.appendChild(full);
        el.appendChild(details);
    }
}

// Function to show medication details
function detailBadge(text, cls) {
    const span = document.createElement('span');
    span.className = 'detail-badge ' + (cls || '');
    span.textContent = text;
    return span;
}

function showMedicationDetails(medName, updateHistory = true) {
    const medication = medications.find(med => med.name === medName);
    if (!medication) return;

    const searchSection = document.querySelector('.search-section');
    const results = document.querySelector('.results-container');
    const filterRow = document.querySelector('.filter-row');
    const detail = document.getElementById('medication-detail');
    const af = document.getElementById('active-filters');
    if (searchSection) searchSection.classList.add('hidden');
    if (results) results.classList.add('hidden');
    if (filterRow) filterRow.classList.add('hidden');
    if (af) af.classList.add('hidden');
    if (detail) detail.classList.remove('hidden');
    const sug = document.getElementById('search-suggestions');
    if (sug) sug.classList.add('hidden');

    document.getElementById('detail-med-name').textContent = medication.name;
    const activeSub = document.getElementById('detail-active-sub');
    if (activeSub) activeSub.textContent = medication.active ? ('Active ingredient: ' + medication.active) : '';

    document.getElementById('detail-active').textContent = medication.active || '-';
    document.getElementById('detail-category').textContent = medication.category || '-';
    document.getElementById('detail-subcategory').textContent = medication['sub category'] || medication.category || '-';
    document.getElementById('detail-package').textContent = medication.package || '-';
    document.getElementById('detail-company').textContent = medication.company || '-';
    document.getElementById('detail-half-life').textContent = medication.halfLife || '-';
    renderPregnancyLactation(document.getElementById('detail-pregnancy'), medication.pregnancy, 'pregnancy');
    renderPregnancyLactation(document.getElementById('detail-lactation'), medication.lactation, 'lactation');
    document.getElementById('detail-roF').textContent = medication.roF || '-';

    const availabilityEl = document.getElementById('detail-availability');
    availabilityEl.textContent = medication.available ? 'Available' : 'Not available';
    availabilityEl.className = medication.available ? 'available-badge' : 'not-available-badge';

    const badges = document.getElementById('detail-badges');
    if (badges) {
        badges.innerHTML = '';
        badges.appendChild(detailBadge(medication.available ? 'Available' : 'Not available', medication.available ? 'ok' : 'bad'));
        if (medication.roF) badges.appendChild(detailBadge(medication.roF, 'neutral'));
        const pSum = getPregnancySummary(medication.pregnancy);
        const lSum = getLactationSummary(medication.lactation);
        badges.appendChild(detailBadge('Pregnancy: ' + pSum.label, 'pnl-' + (pSum.level || 'unknown')));
        badges.appendChild(detailBadge('Lactation: ' + lSum.label, 'pnl-' + (lSum.level || 'unknown')));
    }


    const dosingInfo = getDosingInfoFromTopLevel(medication.active);
    const dosingEl = document.getElementById('detail-dosing');
    dosingEl.innerHTML = '';
    if (dosingInfo !== "Dosing information not available.") {
        const parts = dosingInfo.split('\n\n');
        const dosing = parts[0] || '';
        const notes = parts.slice(1).join('\n\n').trim();
        const dosingParagraph = document.createElement('p');
        dosingParagraph.innerHTML = '<strong>Dosage:</strong> ' + escapeHtml(dosing);
        dosingEl.appendChild(dosingParagraph);
        if (notes) {
            const notesParagraph = document.createElement('p');
            notesParagraph.innerHTML = '<strong>Notes:</strong> ' + escapeHtml(notes);
            notesParagraph.className = 'dosing-notes';
            dosingEl.appendChild(notesParagraph);
        }
    } else {
        const empty = document.createElement('p');
        empty.className = 'muted-empty';
        empty.textContent = 'Dosing information not available for this active ingredient.';
        dosingEl.appendChild(empty);
    }

    function fillList(id, items, emptyText) {
        const list = document.getElementById(id);
        list.innerHTML = '';
        const arr = Array.isArray(items) ? items.filter(x => String(x||'').trim()) : [];
        if (!arr.length) {
            const li = document.createElement('li');
            li.className = 'muted-empty';
            li.textContent = emptyText;
            list.appendChild(li);
            return;
        }
        arr.forEach(item => {
            const li = document.createElement('li');
            li.textContent = item;
            list.appendChild(li);
        });
    }
    fillList('detail-side-effects', medication.sideEffects, 'No side effects listed.');
    fillList('detail-interactions', medication.interactions, 'No interactions listed.');
    fillList('detail-monitor', medication.monitor, 'No monitoring items listed.');
    fillList('detail-investigations', medication.importantInvestigations, 'No investigations listed.');

    if (updateHistory) {
        window.history.pushState({view: 'detail', medName}, document.title);
    }
    window.scrollTo({top: 0, behavior: 'smooth'});
}

function escapeHtml(str) {
    return String(str || '').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;');
}

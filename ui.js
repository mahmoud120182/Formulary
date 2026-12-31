// UI rendering functions

const MAX_RESULTS = 200;

function showResultsCaption(html) {
    const caption = document.getElementById('results-caption');
    if (!caption) return;
    caption.innerHTML = html;
    caption.classList.toggle('hidden', !html);
}

function hideResultsCaption() {
    showResultsCaption('');
}

function escapeHtmlUi(str) {
    return String(str || '').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;');
}

function renderActiveFilters() {
    const wrap = document.getElementById('active-filters');
    const clearBtn = document.getElementById('clear-filters');
    if (!wrap) return;
    const search = (document.getElementById('search-input')?.value || '').trim();
    const rof = document.getElementById('rof-filter')?.value || 'all';
    const only = !!document.getElementById('available-only')?.checked;
    const scopes = [...document.querySelectorAll('.scope-flag:checked')].map(x => x.value);
    const chips = [];
    if (search) chips.push({type:'search', label:'Search: ' + (search === '  ' ? '[all available]' : search)});
    scopes.forEach(sc => chips.push({type:'scope', value:sc, label:'Search in: ' + ({name:'Name',active:'Active ingredient',indication:'Indication',company:'Company'}[sc] || sc)}));
    if (rof && rof !== 'all') chips.push({type:'rof', label:'Route: ' + rof});
    if (only) chips.push({type:'available', label:'Available only'});
    wrap.innerHTML = '';
    const hasAny = chips.length > 0;
    if (!hasAny) {
        wrap.classList.add('hidden');
        if (clearBtn) clearBtn.classList.add('hidden');
        return;
    }
    chips.forEach(ch => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'filter-pill';
        btn.dataset.filterType = ch.type;
        btn.innerHTML = '<span>' + escapeHtmlUi(ch.label) + '</span><i class="fas fa-xmark" aria-hidden="true"></i>';
        btn.title = 'Remove filter';
        btn.addEventListener('click', () => {
            if (ch.type === 'search') {
                const input = document.getElementById('search-input');
                if (input) input.value = '';
                const clear = document.getElementById('search-clear');
                if (clear) clear.classList.add('hidden');
            } else if (ch.type === 'rof') {
                const sel = document.getElementById('rof-filter');
                if (sel) sel.value = 'all';
            } else if (ch.type === 'available') {
                const cb = document.getElementById('available-only');
                if (cb) cb.checked = false;
            } else if (ch.type === 'scope') {
                const cb = document.querySelector('.scope-flag[value="' + ch.value + '"]');
                if (cb) cb.checked = false;
            }
            renderActiveFilters();
            triggerSearch();
        });
        wrap.appendChild(btn);
    });
    wrap.classList.remove('hidden');
    if (clearBtn) clearBtn.classList.remove('hidden');
}

function triggerSearch() {
    const input = document.getElementById('search-input');
    const rof = document.getElementById('rof-filter');
    filterMedications(input ? input.value : '', rof ? rof.value : 'all');
}

function clearAllFilters() {
    const input = document.getElementById('search-input');
    const rof = document.getElementById('rof-filter');
    const only = document.getElementById('available-only');
    const clear = document.getElementById('search-clear');
    if (input) input.value = '';
    if (rof) rof.value = 'all';
    if (only) only.checked = false;
    document.querySelectorAll('.scope-flag').forEach(cb => { cb.checked = false; });
    if (clear) clear.classList.add('hidden');
    hideResultsCaption();
    hideSuggestions();
    renderActiveFilters();
    showInfoMessage('Type at least 2 characters to search', 'Try: olanzapine, paracetamol, antibiotic');
}

function showAlternatives(med) {
    if (!med || !med.active || !med.active.trim()) {
        showInfoMessage("No active ingredient listed for this product", "This product does not have an active ingredient to compare.");
        return;
    }
    const target = med.active.trim().toLowerCase();
    const alternatives = medications.filter((item) => (item.active || "").trim().toLowerCase() === target);
    if (alternatives.length === 0) {
        showInfoMessage("No alternatives found", med.active);
        return;
    }
    showResultsCaption(
        'Same active ingredient: <strong>' + escapeHtmlUi(med.active) + '</strong> — ' + alternatives.length + ' product' + (alternatives.length === 1 ? '' : 's') +
        ' <button type="button" class="inline-link" id="clear-alt-view">Show all search results</button>'
    );
    const clearAlt = document.getElementById('clear-alt-view');
    if (clearAlt) clearAlt.addEventListener('click', () => { hideResultsCaption(); triggerSearch(); });
    displayMedications(alternatives);
}

let lastMeds = [];
let statsShown = false;

function updateStockStats() {
    const el = document.getElementById('stock-stats');
    if (statsShown || !el || typeof medications === 'undefined' || !medications.length) return;
    statsShown = true;
    const total = medications.length;
    const available = medications.filter(m => m.available).length;
    el.innerHTML = '<div class="stat"><b>' + total + '</b><span>Total products</span></div><div class="stat ok"><b>' + available + '</b><span>Available now</span></div>';
}

function hueFor(text) {
    let h = 0;
    for (const c of String(text || '')) h = (h * 31 + c.charCodeAt(0)) % 997;
    return [255, 172, 338, 28, 210, 290][h % 6];
}

window.addEventListener('load', updateStockStats);

function displayMedications(meds, opts) {
    opts = opts || {};
    lastMeds = meds;
    updateStockStats();
    const onlyAvailable = document.getElementById('available-only');
    if (onlyAvailable && onlyAvailable.checked) meds = meds.filter(m => m.available);
    const resultsList = document.getElementById('results-list');
    const footer = document.getElementById('site-footer');
    if (footer) footer.classList.toggle('hidden', meds.length > 0);
    resultsList.innerHTML = '';

    if (meds.length === 0) {
        showInfoMessage('No medications found', 'Try a different spelling, active ingredient, or category.', 'fa-magnifying-glass');
        return;
    }

    const ranked = opts.preserveOrder ? meds.slice() : meds
        .map((med, index) => ({ med, index }))
        .sort((a, b) => (a.med.available ? 0 : 1) - (b.med.available ? 0 : 1) || a.index - b.index)
        .map((entry) => entry.med);
    const cap = (opts.cap === Infinity) ? ranked.length : (opts.cap || MAX_RESULTS);
    const shown = ranked.slice(0, cap);

    shown.forEach((med, i) => {
        const li = document.createElement('li');
        li.className = 'medication-item fade-in';
        li.dataset.name = med.name;
        li.style.setProperty('--i', Math.min(i, 8));
        li.style.setProperty('--h', hueFor(med['sub category'] || med.category));

        const company = med.company || '-';
        const category = med.category || '';
        const sub = med['sub category'] || '-';
        li.innerHTML = ''
            + '<div class="medication-info">'
            +   '<div class="medication-name">' + escapeHtmlUi(med.name) + '</div>'
            +   '<div class="active-ingredient">Active ingredient: ' + escapeHtmlUi(med.active || '-') + '</div>'
            +   '<div class="medication-meta">'
            +     '<span class="meta-pill"><i class="fas fa-building" aria-hidden="true"></i>' + escapeHtmlUi(company) + '</span>'
            +     (med.roF ? '<span class="meta-pill"><i class="fas fa-route" aria-hidden="true"></i>' + escapeHtmlUi(med.roF) + '</span>' : '')
            +   '</div>'
            +   ((category && category !== sub) ? '<div class="medication-category">Category: ' + escapeHtmlUi(category) + '</div>' : '')
            +   '<div class="medication-subcategory">Subcategory: ' + escapeHtmlUi(sub) + '</div>'
            + '</div>'
            + '<div class="medication-actions">'
            +   '<button type="button" class="alternatives-btn" title="Show alternatives with same active ingredient" aria-label="Show alternatives"><i class="fas fa-code-compare"></i></button>'
            +   '<div class="availability ' + (med.available ? 'available' : 'not-available') + '">' + (med.available ? 'Available' : 'Not available') + '</div>'
            + '</div>';

        li.tabIndex = 0;
        li.addEventListener('click', () => showMedicationDetails(med.name));
        li.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' && e.target === li) showMedicationDetails(med.name);
        });
        const alternativesBtn = li.querySelector('.alternatives-btn');
        alternativesBtn.addEventListener('click', (e) => { e.stopPropagation(); showAlternatives(med); });
        resultsList.appendChild(li);
    });

    if (ranked.length > cap) {
        const note = document.createElement('li');
        note.className = 'no-results fade-in';
        note.innerHTML = '<div class="empty-state compact"><div class="empty-icon small"><i class="fas fa-list"></i></div><p class="empty-title">Showing first ' + cap + ' of ' + ranked.length + ' results</p><p class="empty-sub">Available products are shown first. Type more to narrow the list.</p></div>';
        resultsList.appendChild(note);
    }
}

function showLoadingState() {
    const resultsList = document.getElementById('results-list');
    resultsList.innerHTML = '<li class="no-results"><div class="empty-state"><div class="empty-icon"><i class="fas fa-spinner fa-spin"></i></div><p class="empty-title">Loading medications...</p><p class="empty-sub">Please wait a moment.</p></div></li>';
}

function showInfoMessage(message, subMessage, icon) {
    icon = icon || 'fa-circle-info';
    const resultsList = document.getElementById('results-list');
    resultsList.innerHTML = '<li class="no-results fade-in"><div class="empty-state"><div class="empty-icon"><i class="fas ' + icon + '"></i></div><p class="empty-title">' + escapeHtmlUi(message) + '</p>' + (subMessage ? '<p class="empty-sub">' + escapeHtmlUi(subMessage) + '</p>' : '') + '</div></li>';
}

function hideSuggestions() {
    const box = document.getElementById('search-suggestions');
    if (box) { box.innerHTML = ''; box.classList.add('hidden'); }
}

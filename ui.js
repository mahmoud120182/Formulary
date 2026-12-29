// UI rendering functions

const MAX_RESULTS = 200;

function showResultsCaption(html) {
    const caption = document.getElementById('results-caption');
    if (!caption) return;
    caption.innerHTML = html;
    caption.classList.remove('hidden');
}

function hideResultsCaption() {
    const caption = document.getElementById('results-caption');
    if (caption) caption.classList.add('hidden');
}

// Show every product that shares the same active ingredient
// (compared case-insensitively, so "Agomelatine" matches "AGOMELATINE").
function showAlternatives(med) {
    if (!med || !med.active || !med.active.trim()) {
        showInfoMessage("No active ingredient listed for this product");
        return;
    }

    const target = med.active.trim().toLowerCase();
    const alternatives = medications.filter(
        (item) => (item.active || "").trim().toLowerCase() === target
    );

    if (alternatives.length === 0) {
        showInfoMessage("No alternatives found", med.active);
        return;
    }

    showResultsCaption(
        `Same active ingredient: <strong>${med.active}</strong> — ${alternatives.length} product${alternatives.length === 1 ? "" : "s"}`
    );
    displayMedications(alternatives);
}

let lastMeds = [];

let statsShown = false;

function updateStockStats() {
    const el = document.getElementById('stock-stats');
    if (statsShown || !el || typeof medications === 'undefined' || !medications.length) return;
    statsShown = true;
    const available = medications.filter(m => m.available).length;
    el.innerHTML = '<div class="stat"><b>0</b>صنف</div><div class="stat ok"><b>0</b>متوفر</div>';
    const nums = el.querySelectorAll('b');
    const start = performance.now();
    (function tick(now) {
        const p = Math.max(0, Math.min((now - start) / 1200, 1));
        const ease = 1 - Math.pow(1 - p, 3);
        [medications.length, available].forEach((n, i) => {
            nums[i].textContent = Math.round(n * ease).toLocaleString('en');
        });
        if (p < 1) requestAnimationFrame(tick);
    })(start);
}

// A stable colour for each subcategory
function hueFor(text) {
    let h = 0;
    for (const c of String(text || '')) h = (h * 31 + c.charCodeAt(0)) % 997;
    return [255, 172, 338, 28, 210, 290][h % 6];
}

window.addEventListener('load', updateStockStats);
document.addEventListener('change', (e) => {
    if (e.target.id === 'available-only') displayMedications(lastMeds);
});

// Function to display medications
function displayMedications(meds) {
    lastMeds = meds;
    updateStockStats();
    const onlyAvailable = document.getElementById('available-only');
    if (onlyAvailable && onlyAvailable.checked) meds = meds.filter(m => m.available);
    const resultsList = document.getElementById('results-list');
    const footer = document.getElementById('site-footer');
    if (footer) footer.classList.toggle('hidden', meds.length > 0);
    resultsList.innerHTML = '';

    if (meds.length === 0) {
        resultsList.innerHTML = `
            <div class="no-results fade-in">
                <i class="fas fa-search"></i>
                <p>No medications found. Try a different search term.</p>
            </div>
        `;
        return;
    }

    // Available products first, keeping the original order inside each group.
        const ranked = meds
            .map((med, index) => ({ med, index }))
            .sort(
                (a, b) =>
                    (a.med.available ? 0 : 1) - (b.med.available ? 0 : 1) ||
                    a.index - b.index
            )
            .map((entry) => entry.med);

        // Rendering tens of thousands of list items freezes the page, so cap the
        // DOM and tell the user how to narrow the search.
        const shown = ranked.slice(0, MAX_RESULTS);

    shown.forEach((med, i) => {
        const li = document.createElement('li');
        li.className = 'medication-item fade-in';
        li.dataset.name = med.name;
        li.style.setProperty('--i', Math.min(i, 8));
        li.style.setProperty('--h', hueFor(med['sub category'] || med.category));

        li.innerHTML = `
            <div class="medication-info">
                <div class="medication-name">${med.name}</div>
                                <div class="active-ingredient">Active ingr.: ${med.active}</div>
                                                                <div class="medication-roF medication-company">Company: ${med.company || '—'}</div>
                                                                                                                                ${med.category && med.category !== med['sub category'] ? `<div class="medication-category">Category: ${med.category}</div>` : ''}
                                                                                                                                <div class="medication-subcategory">Subcategory: ${med['sub category'] || '—'}</div>
                                                            </div>
            <div class="medication-actions">
                <button type="button" class="alternatives-btn"
                    title="Show all products with the same active ingredient"
                    aria-label="Show alternatives">
                    <i class="fas fa-code-fork"></i>
                </button>
                <div class="availability ${med.available ? 'available' : 'not-available'}">
                    ${med.available ? 'متوفر' : 'غير متوفر'}
                </div>
            </div>
        `;

        // The whole card opens the detail page (mouse, touch or keyboard)
        li.tabIndex = 0;
        li.addEventListener('click', () => showMedicationDetails(med.name));
        li.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' && e.target === li) showMedicationDetails(med.name);
        });

        // Show all products with the same active ingredient
        const alternativesBtn = li.querySelector('.alternatives-btn');
        alternativesBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            showAlternatives(med);
        });

        resultsList.appendChild(li);
    });

    if (meds.length > MAX_RESULTS) {
        const note = document.createElement('li');
        note.className = 'no-results fade-in';
        note.innerHTML = `<p>Showing first ${MAX_RESULTS} of ${meds.length} results (available first) — type more to narrow down.</p>`;
        resultsList.appendChild(note);
    }
}

// Function to show loading state
function showLoadingState() {
    const resultsList = document.getElementById('results-list');
    resultsList.innerHTML = `
        <div class="no-results">
            <i class="fas fa-spinner fa-spin"></i>
            <p>Loading medications...</p>
        </div>
    `;
}

// Function to show info message
function showInfoMessage(message, subMessage = '') {
    const resultsList = document.getElementById('results-list');
    resultsList.innerHTML = `
        <div class="no-results fade-in">
            <i class="fas fa-info-circle"></i>
            <p>${message}</p>
            ${subMessage ? `<p style="font-size:0.9rem; margin-top:10px;">${subMessage}</p>` : ''}
        </div>
    `;
}

// Make the phone's Back button close the details page instead of leaving the site
(function () {
    const detail = document.getElementById('medication-detail');
    const backButton = document.getElementById('back-button');
    if (!detail || !backButton) return;
    const isOpen = () => detail.offsetParent !== null;

    // Add a history step whenever the details page opens
    new MutationObserver(() => {
        if (isOpen() && !(history.state && history.state.detail)) {
            history.pushState({ detail: true }, '');
        }
    }).observe(detail, { attributes: true, attributeFilter: ['class', 'style'] });

    // The on-page Back button goes through the same history step
    document.addEventListener('click', (e) => {
        if (e.target.closest('#back-button') && history.state && history.state.detail) {
            e.stopPropagation();
            history.back();
        }
    }, true);

    window.addEventListener('popstate', () => {
        if (isOpen()) backButton.click();
    });
})();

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

// Function to display medications
function displayMedications(meds) {
    const resultsList = document.getElementById('results-list');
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

    shown.forEach(med => {
        const li = document.createElement('li');
        li.className = 'medication-item fade-in';
        li.dataset.name = med.name;

        li.innerHTML = `
            <div class="medication-info">
                <div class="medication-name">${med.name}</div>
                <div class="active-ingredient">Active ingr.: ${med.active}</div>
            </div>
            <div class="medication-actions">
                <button type="button" class="alternatives-btn"
                    title="Show all products with the same active ingredient"
                    aria-label="Show alternatives">
                    <i class="fas fa-code-fork"></i>
                </button>
                <div class="availability ${med.available ? 'available' : 'not-available'}">
                    ${med.available ? 'OK' : 'NA'}
                </div>
            </div>
        `;

        // Open the detail page when the availability badge is clicked
        const availabilityBadge = li.querySelector('.availability');
        availabilityBadge.addEventListener('click', () => {
            showMedicationDetails(med.name);
        });

        // Show all products with the same active ingredient
        const alternativesBtn = li.querySelector('.alternatives-btn');
        alternativesBtn.addEventListener('click', () => {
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
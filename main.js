// main.js - Updated version

// Main application initialization

// Initialize the app
window.onload = function() {
    loadMedicationData();
    initEventListeners();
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
    const clinicalFields = ['halfLife','sideEffects','interactions','monitor','importantInvestigations'];
    for (const f of clinicalFields) {
        const v = med[f];
        const empty = v === undefined || v === null || v === '' || (Array.isArray(v) && v.length === 0);
        if (empty && base[f] !== undefined) merged[f] = base[f];
    }
    // Keep the detail view safe even if a monograph was removed in the admin
    // panel and the product itself has no clinical fields.
    if (merged.halfLife === undefined || merged.halfLife === null) merged.halfLife = '';
    for (const f of ['sideEffects','interactions','monitor','importantInvestigations']) {
        if (!Array.isArray(merged[f])) merged[f] = [];
    }
    return merged;
}

// Function to load medication data
function loadMedicationData() {
    medications = canonicalizeMedications(
            medicationData.map(withClinical)
                .concat(csvDrugs.map(withClinical))
                .map(med => ({
                ...med,
                'sub category': med['sub category'] || med.category || ''
            }))
        );
        SEARCH_INDEX = null;
    Object.assign(dosingData, csvDosing);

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
    document.querySelector('.search-section').classList.remove('hidden');
    document.querySelector('.results-container').classList.remove('hidden');
    document.querySelector('.filter-row').classList.remove('hidden');
    document.getElementById('medication-detail').classList.add('hidden');
}

// Function to go back to the search page
function goBackToSearch() {
    if (window.history.state && window.history.state.view === 'detail' && window.history.length > 1) {
        window.history.back();
    } else {
        showHomePage();
        window.history.replaceState({view: 'home'}, document.title);
    }
}

// Function to show medication details
function showMedicationDetails(medName, updateHistory = true) {
    const medication = medications.find(med => med.name === medName);
    if (!medication) return;

    // Hide search section, results and the route dropdown, show detail page
    document.querySelector('.search-section').classList.add('hidden');
    document.querySelector('.results-container').classList.add('hidden');
    document.querySelector('.filter-row').classList.add('hidden');
    document.getElementById('medication-detail').classList.remove('hidden');

    // Populate detail page
    document.getElementById('detail-med-name').textContent = medication.name;
        document.getElementById('detail-active').textContent = medication.active;
            document.getElementById('detail-category').textContent = medication.category;
            document.getElementById('detail-package').textContent = medication.package;
            document.getElementById('detail-company').textContent = medication.company || '—';
            document.getElementById('detail-half-life').textContent = medication.halfLife;
            document.getElementById('detail-roF').textContent = medication.roF || '—';
    
    const availabilityEl = document.getElementById('detail-availability');
    availabilityEl.textContent = medication.available ? 'Available' : 'Not Available';
    availabilityEl.className = medication.available ? 'available-badge' : 'not-available-badge';
    
    // Populate dosing information
        const dosingInfo = getDosingInfoFromTopLevel(medication.active);
        const dosingEl = document.getElementById('detail-dosing');
    dosingEl.innerHTML = '';

    if (dosingInfo !== "Dosing information not available.") {
        const [dosing, notes] = dosingInfo.split('\n\n');
        
        const dosingParagraph = document.createElement('p');
        dosingParagraph.innerHTML = `<strong>Dosage:</strong> ${dosing}`;
        dosingEl.appendChild(dosingParagraph);
        
        if (notes) {
            const notesParagraph = document.createElement('p');
            notesParagraph.innerHTML = `<strong>Notes:</strong> ${notes}`;
            notesParagraph.style.marginTop = '10px';
            notesParagraph.style.fontStyle = 'italic';
            dosingEl.appendChild(notesParagraph);
        }
    } else {
        dosingEl.textContent = dosingInfo;
    }
    
    // Populate side effects
    const sideEffectsList = document.getElementById('detail-side-effects');
    sideEffectsList.innerHTML = '';
    medication.sideEffects.forEach(effect => {
        const li = document.createElement('li');
        li.textContent = effect;
        sideEffectsList.appendChild(li);
    });
    
    // Populate interactions
    const interactionsList = document.getElementById('detail-interactions');
    interactionsList.innerHTML = '';
    medication.interactions.forEach(interaction => {
        const li = document.createElement('li');
        li.textContent = interaction;
        interactionsList.appendChild(li);
    });
    
    // Populate monitor
    const monitorList = document.getElementById('detail-monitor');
    monitorList.innerHTML = '';
    medication.monitor.forEach(item => {
        const li = document.createElement('li');
        li.textContent = item;
        monitorList.appendChild(li);
    });
    
    // Populate important investigations
    const investigationsList = document.getElementById('detail-investigations');
    investigationsList.innerHTML = '';
    medication.importantInvestigations.forEach(item => {
        const li = document.createElement('li');
        li.textContent = item;
        investigationsList.appendChild(li);
    });

    // Update history state
        if (updateHistory) {
            window.history.pushState({view: 'detail', medName}, document.title);
        }
    }

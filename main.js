// main.js - Updated version

// Main application initialization

// Initialize the app
window.onload = function() {
    loadMedicationData();
    initEventListeners();
    // Ensure the correct initial state
    if (window.history.state === null) {
        window.history.replaceState({}, document.title);
    }

    //notifyClopixolAvailable();  // This calls the function from popup.js
};

// Attach the Excel clinical data to catalog rows by active ingredient.
// Brand-specific fields (package, available) are deliberately not copied.
function applyClinicalData(med) {
    const key = (med.active || "").trim().toUpperCase();
    const clinical = clinicalData[key];
    return clinical ? Object.assign({}, med, clinical) : med;
}

// Function to load medication data
function loadMedicationData() {
    medications = medicationData.concat(csvDrugs.map(applyClinicalData));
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

// Function to go back to the search page
function goBackToSearch() {
    document.querySelector('.search-section').classList.remove('hidden');
    document.querySelector('.results-container').classList.remove('hidden');
    document.getElementById('medication-detail').classList.add('hidden');

    // Update history state
    window.history.pushState({}, document.title);
}

// Function to show medication details
function showMedicationDetails(medName) {
    const medication = medications.find(med => med.name === medName);
    if (!medication) return;

    // Hide search section and search results, show detail page
    document.querySelector('.search-section').classList.add('hidden');
    document.querySelector('.results-container').classList.add('hidden');
    document.getElementById('medication-detail').classList.remove('hidden');

    // Populate detail page
    document.getElementById('detail-med-name').textContent = medication.name;
    document.getElementById('detail-active').textContent = medication.active;
    document.getElementById('detail-category').textContent = medication.category;
    document.getElementById('detail-package').textContent = medication.package;
    document.getElementById('detail-half-life').textContent = medication.halfLife;
    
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
    window.history.pushState({}, document.title);
}

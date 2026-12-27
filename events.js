// Event handling functions

// Prevent leading spaces in search input
function preventLeadingSpace(e) {
    const searchInput = document.getElementById('search-input');
    if (e.key === ' ' && searchInput.selectionStart === 0) {
        e.preventDefault();
    }
}

// Handle mobile keyboard appearance
function handleMobileKeyboard() {
    const searchInput = document.getElementById('search-input');
    const container = document.querySelector('.container');

    if (window.innerWidth < 768) {
        searchInput.addEventListener('focus', () => {
            container.classList.add('keyboard-active');
            window.scrollTo(0, 0);
        });

        searchInput.addEventListener('blur', () => {
            container.classList.remove('keyboard-active');
        });
    }
}

// Initialize event listeners
function initEventListeners() {
    const searchInput = document.getElementById('search-input');
    const rofFilter = document.getElementById('rof-filter');

    // Populate the ROF filter from the catalog, with "All routes" as default.
    if (rofFilter) {
        rofFilter.innerHTML = '<option value="all">All routes</option>';
        const rofPriority = ["oral", "injection", "topical"];
                const rofValues = [...new Set(
                    medications.map((med) => (med.roF || "").trim()).filter(Boolean)
                )].sort((a, b) => {
                    const ai = rofPriority.indexOf(a.toLowerCase());
                    const bi = rofPriority.indexOf(b.toLowerCase());
                    if (a.toLowerCase() === "unknown") return 1;
                    if (b.toLowerCase() === "unknown") return -1;
                    if (ai !== -1 || bi !== -1) {
                        if (ai === -1) return 1;
                        if (bi === -1) return -1;
                        return ai - bi;
                    }
                    return a.localeCompare(b);
                });
        rofValues.forEach((value) => {
            const option = document.createElement("option");
            option.value = value.toLowerCase();
            option.textContent = value.toLowerCase() === "unknown" ? "other" : value;
            rofFilter.appendChild(option);
        });
        rofFilter.value = "all";
        rofFilter.addEventListener("change", () => {
            filterMedications(searchInput.value, rofFilter.value);
        });
    }

        // Debounce typing so the catalog is searched once the user pauses,
        // not on every keystroke.
        let searchDebounce;
        searchInput.addEventListener('input', () => {
            clearTimeout(searchDebounce);
            searchDebounce = setTimeout(
                () => filterMedications(searchInput.value, rofFilter ? rofFilter.value : "all"),
                120
            );
        });

        // Selecting the current text makes the next keystroke start a new query
            // instead of appending to the previous category search.
            searchInput.addEventListener('focus', () => {
                searchInput.select();
            });

            // Also on click: the input may already be focused after a search,
            // and clicking it then typing would otherwise append to the old term.
            searchInput.addEventListener('click', () => {
                if (searchInput.value) searchInput.select();
            });

    searchInput.addEventListener('keydown', preventLeadingSpace);

    // Add back button event listener
    document.getElementById('back-button').addEventListener('click', goBackToSearch);

    // Handle browser/mobile back button
        window.addEventListener('popstate', () => {
            const state = window.history.state || {view: 'home'};
            if (state.view === 'detail' && state.medName) {
                showMedicationDetails(state.medName, false);
            } else {
                showHomePage();
            }
        });
}

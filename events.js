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

        // Debounce typing so the catalog is searched once the user pauses,
        // not on every keystroke.
        let searchDebounce;
        searchInput.addEventListener('input', () => {
            clearTimeout(searchDebounce);
            searchDebounce = setTimeout(() => filterMedications(searchInput.value), 120);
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

    // Handle browser back button
    window.addEventListener('popstate', () => {
        if (!document.getElementById('medication-detail').classList.contains('hidden')) {
            goBackToSearch();
        }
    });
}

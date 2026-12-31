// Event handling functions

function preventLeadingSpace(e) {
    // allow spaces (including the "two spaces" shortcut)
}

function handleMobileKeyboard() {
    const searchInput = document.getElementById('search-input');
    const container = document.querySelector('.container');
    if (window.innerWidth < 768 && searchInput && container) {
        searchInput.addEventListener('focus', () => {
            container.classList.add('keyboard-active');
            window.scrollTo(0, 0);
        });
        searchInput.addEventListener('blur', () => {
            container.classList.remove('keyboard-active');
        });
    }
}

function applyTheme(theme) {
    const t = theme === 'dark' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', t);
    const btn = document.getElementById('theme-toggle');
    if (btn) {
        btn.innerHTML = t === 'dark' ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
        btn.setAttribute('aria-label', t === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
        btn.title = t === 'dark' ? 'Switch to light mode' : 'Switch to dark mode';
    }
}

function initTheme() {
    let saved = null;
    try { saved = localStorage.getItem('formulary-theme'); } catch (e) {}
    if (!saved && window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) saved = 'dark';
    applyTheme(saved || 'light');
    const btn = document.getElementById('theme-toggle');
    if (btn) {
        btn.addEventListener('click', () => {
            const current = document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
            const next = current === 'dark' ? 'light' : 'dark';
            applyTheme(next);
            try { localStorage.setItem('formulary-theme', next); } catch (e) {}
        });
    }
}

function initEventListeners() {
    const searchInput = document.getElementById('search-input');
    const rofFilter = document.getElementById('rof-filter');
    const clearBtn = document.getElementById('search-clear');
    const clearFiltersBtn = document.getElementById('clear-filters');
    const availableOnly = document.getElementById('available-only');

    initTheme();

    const advToggle = document.getElementById('advanced-search-toggle');
    const advPanel = document.getElementById('advanced-search-panel');
    if (advToggle && advPanel) {
        advToggle.addEventListener('click', () => {
            const open = advPanel.classList.toggle('hidden');
            const isOpen = !open;
            advToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
            advToggle.classList.toggle('active', isOpen);
        });
    }
    document.querySelectorAll('.scope-flag').forEach(cb => {
        cb.addEventListener('change', () => {
            renderActiveFilters();
            filterMedications(searchInput.value, rofFilter ? rofFilter.value : "all");
        });
    });

    if (rofFilter) {
        rofFilter.innerHTML = '<option value="all">All routes</option>';
        const rofPriority = ["oral", "injection", "topical"];
        const rofValues = [...new Set(medications.map((med) => (med.roF || "").trim()).filter(Boolean))].sort((a, b) => {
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
            option.textContent = value.toLowerCase() === "unknown" ? "Other" : value;
            rofFilter.appendChild(option);
        });
        rofFilter.value = "all";
        rofFilter.addEventListener("change", () => {
            renderActiveFilters();
            filterMedications(searchInput.value, rofFilter.value);
        });
    }

    let searchDebounce;
    searchInput.addEventListener('input', () => {
        if (clearBtn) clearBtn.classList.toggle('hidden', !searchInput.value);
        hideSuggestions();
        clearTimeout(searchDebounce);
        searchDebounce = setTimeout(() => {
            filterMedications(searchInput.value, rofFilter ? rofFilter.value : "all");
        }, 120);
    });

    searchInput.addEventListener('focus', () => {
        if (searchInput.value) {
            searchInput.select();
        }
    });
    searchInput.addEventListener('click', () => {
        if (searchInput.value) {
            searchInput.select();
        }
    });
    searchInput.addEventListener('keydown', (e) => {
        preventLeadingSpace(e);
        if (e.key === 'Escape') {
            hideSuggestions();
            searchInput.blur();
        }
    });

    if (clearBtn) {
        clearBtn.addEventListener('click', () => {
            searchInput.value = '';
            clearBtn.classList.add('hidden');
            hideSuggestions();
            renderActiveFilters();
            filterMedications('', rofFilter ? rofFilter.value : 'all');
            searchInput.focus();
        });
    }

    if (availableOnly) {
        availableOnly.addEventListener('change', () => {
            renderActiveFilters();
            filterMedications(searchInput.value, rofFilter ? rofFilter.value : 'all');
        });
    }

    if (clearFiltersBtn) {
        clearFiltersBtn.addEventListener('click', clearAllFilters);
    }

    document.addEventListener('click', (e) => {
        const box = document.getElementById('search-suggestions');
        const wrap = document.querySelector('.search-container');
        if (box && wrap && !wrap.contains(e.target)) hideSuggestions();
    });

    document.getElementById('back-button').addEventListener('click', goBackToSearch);

    window.addEventListener('popstate', () => {
        const state = window.history.state || {view: 'home'};
        const ic = document.getElementById('interactions-checker');
        if (state.view === 'detail' && state.medName) {
            if (ic) ic.classList.add('hidden');
            showMedicationDetails(state.medName, false);
        } else if (state.view === 'interactions') {
            if (typeof openInteractionsPage === 'function') openInteractionsPage(false);
        } else {
            if (ic) ic.classList.add('hidden');
            showHomePage();
        }
    });

    handleMobileKeyboard();
}

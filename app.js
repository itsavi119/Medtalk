        // Global Variables
        let calculationHistory = [];
        let favorites = [];
        let recentCalculators = [];
        let currentFilter = 'all';
        let settings = {
            darkMode: false,
            autoSave: true,
            soundNotifications: false,
            animationEffects: true
        };

        // App State Management
        class AppState {
            constructor() {
                this.currentPage = 'home';
                this.isLoading = false;
            }

            setLoading(loading) {
                this.isLoading = loading;
                const spinner = document.getElementById('loadingSpinner');
                if (spinner) {
                    spinner.style.display = loading ? 'block' : 'none';
                }
            }

            showNotification(message, type = 'success', duration = 2500) {
                playSound(type);
                const toast = document.createElement('div');
                toast.className = `toast ${type}`;
                toast.innerHTML = `<div style="display:flex;justify-content:space-between;align-items:center;gap:0.75rem;">
                    <span style="font-size:0.83rem;">${message}</span>
                    <button onclick="this.closest('.toast').classList.add('hide');setTimeout(()=>this.closest('.toast')?.remove(),250)"
                        style="background:none;border:none;color:inherit;cursor:pointer;font-size:1rem;opacity:0.6;flex-shrink:0;">×</button>
                </div>`;
                const container = document.getElementById('toastContainer');
                if (!container) return;
                container.appendChild(toast);
                // Trigger fade in
                requestAnimationFrame(() => requestAnimationFrame(() => toast.classList.add('show')));
                // Fade out before remove
                setTimeout(() => {
                    toast.classList.add('hide');
                    setTimeout(() => toast.remove(), 280);
                }, duration);
            }
        }

        const appState = new AppState();

        // ── Reusable sound player ─────────────────────────────────────────────
        function playSound(type) {
            if (!settings.soundNotifications) return;
            try {
                const ctx = new (window.AudioContext || window.webkitAudioContext)();
                const osc  = ctx.createOscillator();
                const gain = ctx.createGain();
                osc.connect(gain);
                gain.connect(ctx.destination);
                if (type === 'select') {
                    // Soft tap click when opening a calculator
                    osc.type = 'sine';
                    osc.frequency.setValueAtTime(600, ctx.currentTime);
                    osc.frequency.setValueAtTime(900, ctx.currentTime + 0.06);
                    gain.gain.setValueAtTime(0.12, ctx.currentTime);
                    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.18);
                    osc.start(ctx.currentTime);
                    osc.stop(ctx.currentTime + 0.18);
                } else if (type === 'success') {
                    osc.type = 'sine';
                    osc.frequency.setValueAtTime(880, ctx.currentTime);
                    osc.frequency.setValueAtTime(1100, ctx.currentTime + 0.1);
                    gain.gain.setValueAtTime(0.18, ctx.currentTime);
                    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.35);
                    osc.start(ctx.currentTime);
                    osc.stop(ctx.currentTime + 0.35);
                } else if (type === 'error') {
                    osc.type = 'sawtooth';
                    osc.frequency.setValueAtTime(220, ctx.currentTime);
                    osc.frequency.setValueAtTime(180, ctx.currentTime + 0.1);
                    gain.gain.setValueAtTime(0.15, ctx.currentTime);
                    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.4);
                    osc.start(ctx.currentTime);
                    osc.stop(ctx.currentTime + 0.4);
                } else {
                    osc.type = 'sine';
                    osc.frequency.setValueAtTime(660, ctx.currentTime);
                    gain.gain.setValueAtTime(0.12, ctx.currentTime);
                    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.22);
                    osc.start(ctx.currentTime);
                    osc.stop(ctx.currentTime + 0.22);
                }
            } catch(e) {}
        }


        // Settings Management
        function saveSettings() {
            try {
                localStorage.setItem('medcalc_settings', JSON.stringify(settings));
            } catch (error) {
                console.warn('Could not save settings:', error);
            }
        }

        function loadSettings() {
            try {
                const savedSettings = localStorage.getItem('medcalc_settings');
                if (savedSettings) {
                    settings = { ...settings, ...JSON.parse(savedSettings) };
                }
                
                // Apply settings to UI
                document.getElementById('darkModeToggle').checked = settings.darkMode;
                document.getElementById('autoSaveToggle').checked = settings.autoSave;
                document.getElementById('soundToggle').checked = settings.soundNotifications;
                document.getElementById('animationToggle').checked = settings.animationEffects;
                
                // Apply dark mode if enabled
                if (settings.darkMode) {
                    document.body.setAttribute('data-theme', 'dark');
                }
                
                // Apply animation settings
                if (!settings.animationEffects) {
                    const style = document.createElement('style');
                    style.id = 'disable-animations';
                    style.textContent = `
                        *, *::before, *::after {
                            animation-duration: 0.01ms !important;
                            animation-iteration-count: 1 !important;
                            transition-duration: 0.01ms !important;
                            scroll-behavior: auto !important;
                        }
                    `;
                    document.head.appendChild(style);
                }
            } catch (error) {
                console.warn('Could not load settings:', error);
            }
        }

        // Toggle Functions
        function toggleDarkMode() {
            settings.darkMode = document.getElementById('darkModeToggle').checked;
            
            if (settings.darkMode) {
                document.body.setAttribute('data-theme', 'dark');
            } else {
                document.body.removeAttribute('data-theme');
            }
            
            saveSettings();
            appState.showNotification(`Dark mode ${settings.darkMode ? 'enabled' : 'disabled'}`, 'success');
        }

        function toggleAutoSave() {
            settings.autoSave = document.getElementById('autoSaveToggle').checked;
            saveSettings();
            appState.showNotification(`Auto-save ${settings.autoSave ? 'enabled' : 'disabled'}`, 'success');
        }

        function toggleSound() {
            settings.soundNotifications = document.getElementById('soundToggle').checked;
            saveSettings();
            appState.showNotification(`Sound notifications ${settings.soundNotifications ? 'enabled' : 'disabled'}`, 'success');
        }

        function toggleAnimations() {
            settings.animationEffects = document.getElementById('animationToggle').checked;
            
            if (!settings.animationEffects) {
                const style = document.createElement('style');
                style.id = 'disable-animations';
                style.textContent = `
                    *, *::before, *::after {
                        animation-duration: 0.01ms !important;
                        animation-iteration-count: 1 !important;
                        transition-duration: 0.01ms !important;
                        scroll-behavior: auto !important;
                    }
                `;
                document.head.appendChild(style);
            } else {
                const style = document.getElementById('disable-animations');
                if (style) {
                    style.remove();
                }
            }
            
            saveSettings();
            appState.showNotification(`Animation effects ${settings.animationEffects ? 'enabled' : 'disabled'}`, 'success');
        }

        // Sidebar Management
        function toggleSidebar() {
            var sidebar = document.getElementById('sidebar');
            var overlay = document.getElementById('overlay');
            if (sidebar && overlay) {
                sidebar.classList.add('open');
                overlay.classList.add('active');
                overlay.classList.add('show');
                document.body.style.overflow = 'hidden';
                window.history.pushState({ medcalcNav: 'sidebar' }, '', '');
                _sbUpdateStats();
            }
        }

        function _sbUpdateStats() {
            var calcs = (typeof calculationHistory !== 'undefined') ? calculationHistory.length : 0;
            var el = document.getElementById('sbStatCalcs');
            if (el) el.textContent = calcs;

            var drugs = (typeof glossaryHistory !== 'undefined') ? glossaryHistory.filter(function(h){ return h.type === 'drug'; }).length : 0;
            var el2 = document.getElementById('sbStatDrugs');
            if (el2) el2.textContent = drugs;

            var terms = (typeof glossaryHistory !== 'undefined') ? glossaryHistory.filter(function(h){ return h.type !== 'drug'; }).length : 0;
            var el3 = document.getElementById('sbStatGloss');
            if (el3) el3.textContent = terms;

            var sizes = ['Sm', 'Med', 'Lg'];
            var lbl = document.getElementById('sbFontLabel');
            if (lbl) lbl.textContent = sizes[_sbFontIdx] || 'Med';
        }

        var _sbFontIdx = 1;
        var _sbFontSizes = ['0.88rem', '1rem', '1.1rem'];
        function sbFontSize(dir) {
            _sbFontIdx = Math.max(0, Math.min(2, _sbFontIdx + dir));
            document.documentElement.style.fontSize = _sbFontSizes[_sbFontIdx];
            var sizes = ['Sm', 'Med', 'Lg'];
            var lbl = document.getElementById('sbFontLabel');
            if (lbl) lbl.textContent = sizes[_sbFontIdx];
            try { localStorage.setItem('medcalc_fontsize', _sbFontIdx); } catch(e){}
        }
        try {
            var _savedFs = localStorage.getItem('medcalc_fontsize');
            if (_savedFs !== null) {
                _sbFontIdx = parseInt(_savedFs) || 1;
                document.documentElement.style.fontSize = _sbFontSizes[_sbFontIdx];
            }
        } catch(e){}

        function closeSidebar() {
            const sidebar = document.getElementById('sidebar');
            const overlay = document.getElementById('overlay');
            if (sidebar && overlay) {
                sidebar.classList.remove('open');
                overlay.classList.remove('active');
                overlay.classList.remove('show');
                document.body.style.overflow = '';
            }
        }

        // Data Management
        function exportAppData() {
            try {
                const allData = {
                    calculationHistory: calculationHistory,
                    favorites: favorites,
                    recentCalculators: recentCalculators,
                    settings: settings,
                    exportDate: new Date().toISOString(),
                    version: '3.0.0'
                };
                
                const dataStr = JSON.stringify(allData, null, 2);
                const blob = new Blob([dataStr], { type: 'application/json' });
                const url = URL.createObjectURL(blob);
                
                const link = document.createElement('a');
                link.href = url;
                link.download = `MedCalc_Pro_Backup_${new Date().toISOString().split('T')[0]}.json`;
                document.body.appendChild(link);
                link.click();
                document.body.removeChild(link);
                URL.revokeObjectURL(url);
                
                appState.showNotification('All app data exported successfully!', 'success');
                
            } catch (error) {
                console.error('Export error:', error);
                appState.showNotification('Error exporting data', 'error');
            }
        }

        function clearAllAppData() {
            if (confirm('⚠️ This will permanently delete ALL your data including:\n\n• All patients\n• Calculation history\n• Favorites\n• Settings\n\nThis action cannot be undone. Are you sure?')) {
                if (confirm('Final confirmation: Delete ALL app data permanently?')) {
                    try {
                        // Clear all data
                        calculationHistory = [];
                        favorites = [];
                        recentCalculators = [];
                        
                        // Reset settings to defaults
                        settings = {
                            darkMode: false,
                            autoSave: true,
                            soundNotifications: false,
                            animationEffects: true
                        };
                        
                        // Clear localStorage
                        localStorage.removeItem('medcalc_history');
                        localStorage.removeItem('medcalc_favorites');
                        localStorage.removeItem('medcalc_recent');
                        localStorage.removeItem('medcalc_settings');
                        
                        // Reset UI
                        updateFavoriteButtons();
                        updateHistoryDisplay();
                        
                        // Reset toggles
                        document.getElementById('darkModeToggle').checked = false;
                        document.getElementById('autoSaveToggle').checked = true;
                        document.getElementById('soundToggle').checked = false;
                        document.getElementById('animationToggle').checked = true;
                        
                        // Reset dark mode
                        document.body.removeAttribute('data-theme');
                        
                        closeSidebar();
                        appState.showNotification('All app data cleared successfully!', 'success');
                        
                    } catch (error) {
                        console.error('Clear data error:', error);
                        appState.showNotification('Error clearing data', 'error');
                    }
                }
            }
        }

        // Patient Management






        // Favorites Management
        function toggleFavorite(event, calculatorId) {
            if (event) { event.stopPropagation(); event.preventDefault(); }

            if (favorites.includes(calculatorId)) {
                favorites = favorites.filter(id => id !== calculatorId);
                appState.showNotification('Removed from favourites', 'info');
            } else {
                favorites.push(calculatorId);
                appState.showNotification('Added to favourites ⭐', 'success');
            }

            saveData();
            syncFavButtons();
            // Re-filter only if on calculators page showing favourites tab
            try {
                if (currentFilter === 'favorites' && appState.currentPage === 'calculators') {
                    filterCalculators('favorites');
                }
            } catch(e) {}
        }

        function updateFavoriteButtons() {
            document.querySelectorAll('.calculator-card').forEach(card => {
                const calculatorId = card.dataset.id;
                const btn = card.querySelector('.favorite-btn');
                
                if (btn && calculatorId) {
                    if (favorites.includes(calculatorId)) {
                        btn.innerHTML = '<span style="font-size:14px;line-height:1;">⭐</span>';
                        btn.classList.add('favorited');
                        card.classList.add('favorited');
                    } else {
                        btn.innerHTML = '<span style="font-size:14px;line-height:1;">⭐</span>';
                        btn.classList.remove('favorited');
                        card.classList.remove('favorited');
                    }
                }
            });
        }

        // Calculator Filtering
        function filterCalculators(filter) {
            currentFilter = filter;
            
            // Update active tab
            document.querySelectorAll('.filter-tab').forEach(tab => {
                tab.classList.remove('active');
            });
            const activeTab = document.querySelector(`[data-filter="${filter}"]`);
            if (activeTab) {
                activeTab.classList.add('active');
            }
            
            const cards = document.querySelectorAll('.calculator-card');
            const emptyState = document.getElementById('emptyState');
            let visibleCount = 0;
            
            cards.forEach(card => {
                let shouldShow = false;
                const calculatorId = card.dataset.id;
                const category = card.dataset.category;
                
                switch(filter) {
                    case 'all':
                        shouldShow = true;
                        break;
                    case 'favorites':
                        shouldShow = favorites.includes(calculatorId);
                        break;
                    case 'recent':
                        shouldShow = recentCalculators.includes(calculatorId);
                        break;
                    case 'medical':
                    case 'lifestyle':
                        shouldShow = category === filter;
                        break;
                }
                
                if (shouldShow) {
                    card.style.display = 'flex';
                    visibleCount++;
                } else {
                    card.style.display = 'none';
                }
            });
            
            if (emptyState) {
                if (visibleCount === 0) {
                    emptyState.style.display = 'block';
                } else {
                    emptyState.style.display = 'none';
                }
            }
        }

        // ═══════════════════════════════════════════════════════════════
        // CENTRALIZED NAVIGATION SYSTEM
        // ALL page transitions must go through Nav.go() or Nav.back().
        // Never call showPage / showCalculator directly from new code —
        // always use the Nav API so the stack stays consistent.
        //
        // Stack rule:
        //   • pageHistory[0] is always 'home'
        //   • Each Nav.go(id) appends id (no duplicates at the top)
        //   • Nav.back() pops and activates the previous entry
        //   • Scroll position of the departing page is saved and restored on back
        //   • Modals/drawers are handled before page pops (see popstate)
        //   • Browser history depth == pageHistory depth, so the Android
        //     back button always fires popstate exactly once per step.
        // ═══════════════════════════════════════════════════════════════
        var Nav = (function () {
            var _history = ['home'];          // internal page stack
            var _scrollMap = {};              // pageId → scrollTop
            var _activating = false;          // re-entry guard

            // ── private: activate a page by id ──────────────────────
            function _activate(pageId, restoreScroll, isBack) {
                var targetPage = document.getElementById(pageId);
                if (!targetPage) {
                    console.error('Nav: page not found —', pageId);
                    appState.showNotification('Page "' + pageId + '" not found', 'error');
                    return false;
                }

                // Save scroll of the currently active page before leaving
                var cur = appState.currentPage;
                if (cur) {
                    var curEl = document.getElementById(cur);
                    if (curEl) _scrollMap[cur] = curEl.scrollTop;
                }

                // Deactivate all pages
                document.querySelectorAll('.page').forEach(function (p) {
                    p.classList.remove('active', 'slide-back');
                });

                // Set correct enter direction before activating
                if (isBack) {
                    targetPage.classList.add('slide-back');
                    // force reflow so starting position is applied before transition
                    void targetPage.offsetWidth;
                    targetPage.classList.remove('slide-back');
                }
                // Activate — CSS transition handles the animation
                targetPage.classList.add('active');

                appState.currentPage = pageId;

                // Header visibility — shown only on home
                var ah = document.getElementById('appHeader');
                if (ah) ah.style.display = pageId === 'home' ? '' : 'none';
                targetPage.style.top = pageId === 'home' ? '56px' : '0';

                // Restore scroll position when navigating back, else reset to top
                if (restoreScroll && _scrollMap[pageId] !== undefined) {
                    targetPage.scrollTop = _scrollMap[pageId];
                } else if (!restoreScroll) {
                    targetPage.scrollTop = 0;
                    delete _scrollMap[pageId];
                }

                // Page-specific data hooks
                if (pageId === 'history') {
                    updateHistoryDisplay();
                } else if (pageId === 'home') {
                    var hc = document.getElementById('home_history_count');
                    if (hc) hc.textContent = calculationHistory.length;
                } else if (pageId === 'calculators') {
                    updateFavoriteButtons();
                } else if (pageId === 'labValues') {
                    setTimeout(function () { if (typeof labRenderPanels !== 'undefined') labRenderPanels(LAB_DATA); }, 50);
                } else if (pageId === 'unitConverter') {
                    setTimeout(function () { if (typeof ucUpdateFields !== 'undefined') ucUpdateFields(); }, 50);
                } else if (pageId === 'mnemonics') {
                    setTimeout(function () { if (typeof mnRender !== 'undefined') mnRender(MN_DATA, '', 'all'); }, 50);
                } else if (pageId === 'glossary') {
                    setTimeout(function () { if (typeof glossaryPageReset !== 'undefined') glossaryPageReset(); }, 50);
                } else if (pageId === 'drugClassification') {
                    setTimeout(function () { if (typeof drugPageReset !== 'undefined') drugPageReset(); }, 50);
                } else if (pageId === 'lecturerNotes' || pageId.startsWith('ln')) { /* Pharm D Notes pages — static HTML */
                }

                return true;
            }

            // ── go(pageId) — navigate FORWARD to a page ─────────────
            function go(pageId) {
                if (_activating) return;
                _activating = true;
                try {
                    if (!pageId) { _activating = false; return; }

                    // If already on this page, do nothing (prevent duplicate stack entries)
                    if (_history.length && _history[_history.length - 1] === pageId) {
                        _activating = false; return;
                    }

                    if (!_activate(pageId, false, false)) { _activating = false; return; }

                    _history.push(pageId);
                    if (_history.length > 30) _history.shift();

                    // Push browser history entry for Android back support
                    // (home is the base; any other page gets its own entry)
                    if (pageId !== 'home') {
                        window.history.pushState({ medcalcNav: pageId }, '', '');
                    }
                } catch (e) {
                    console.error('Nav.go error:', e);
                    appState.showNotification('Navigation error', 'error');
                } finally {
                    _activating = false;
                }
            }

            // ── back() — navigate BACK one step ─────────────────────
            function back() {
                if (_activating) return;
                // Close any open overlay first (modal → drawer → sidebar)
                if (_closeTopOverlay()) return;

                if (_history.length > 1) {
                    _history.pop();
                    var prev = _history[_history.length - 1];
                    _activating = true;
                    try {
                        _activate(prev, true, true);   // restore scroll on back
                    } finally {
                        _activating = false;
                    }
                } else {
                    _activate('home', false, true);
                }
            }

            // ── _closeTopOverlay() — close modal/drawer/sidebar if open ─
            function _closeTopOverlay() {
                // 0. PDF viewer modal — close it.
                // When called from the in-app ← Back button (not popstate),
                // we must also consume the lnPdf browser history entry by
                // calling history.back() so the stack stays in sync.
                var pdfModal = document.getElementById('lnPdfModal');
                if (pdfModal && pdfModal.style.display !== 'none') {
                    closeLnPdf();
                    // Consume the browser history entry that lnOpenPdf() pushed.
                    // Use a flag to prevent the subsequent popstate from doing
                    // anything (we are already handling the close here).
                    window._lnPdfClosedByInAppBack = true;
                    window.history.back();
                    return true;
                }

                // 1. Any visible .modal.show
                var openModal = document.querySelector('.modal.show');
                if (openModal) { openModal.classList.remove('show'); return true; }

                // 2. Glossary side panel
                var gPanel = document.getElementById('gPanel');
                if (gPanel && gPanel.style.transform === 'translateX(0px)') {
                    if (typeof gPanelClose === 'function') gPanelClose();
                    return true;
                }

                // 3. Legacy glossary drawer (no-op if removed, safe to keep)
                var gDrawer = document.getElementById('gDrawer');
                if (gDrawer && gDrawer.style.transform === 'translateX(0px)') {
                    if (typeof gDrawerClose === 'function') gDrawerClose();
                    return true;
                }

                // 4. Settings sidebar
                var sidebar = document.getElementById('sidebar');
                if (sidebar && sidebar.classList.contains('open')) {
                    closeSidebar();
                    return true;
                }

                return false;
            }

            // ── currentPage() — read current top of stack ───────────
            function currentPage() {
                return _history[_history.length - 1] || 'home';
            }

            // ── stackDepth() — exposed for debugging ────────────────
            function stackDepth() { return _history.length; }

            return { go: go, back: back, currentPage: currentPage, stackDepth: stackDepth, _closeTopOverlay: _closeTopOverlay };
        })();

        // ── Legacy shims — keep old call sites working ───────────────
        // All existing onclick="showPage('x')" and onclick="goBack()" continue
        // to work unchanged. New code should call Nav.go() / Nav.back().
        function showPage(pageId) { Nav.go(pageId); }
        function goBack()         { Nav.back(); }

        function showCalculator(calculatorId) {
            playSound('select');
            // Track recent calculators
            if (!recentCalculators.includes(calculatorId)) {
                recentCalculators.unshift(calculatorId);
                if (recentCalculators.length > 5) recentCalculators = recentCalculators.slice(0, 5);
                saveData();
            }
            // Init reference tools on open
            if (calculatorId === 'labvalues')     setTimeout(function () { if (typeof labRenderPanels !== 'undefined') labRenderPanels(LAB_DATA); }, 150);
            if (calculatorId === 'unitconverter') setTimeout(function () { if (typeof ucUpdateFields  !== 'undefined') ucUpdateFields(); }, 150);

            var pageId = 'calc-' + calculatorId;
            if (document.getElementById(pageId)) {
                Nav.go(pageId);
            } else {
                showComingSoonModal(calculatorId);
            }
        }

        function showComingSoonModal(calculatorId) {
            const calculatorNames = {
                'apgar': 'APGAR Score',
                'bodyfat': 'Body Fat Percentage',
                'bsa': 'Body Surface Area',
                'calories': 'Calorie Calculator',
                'gcs': 'Glasgow Coma Scale',
                'ivdrip': 'IV Drip Rate',
                'menstruation': 'Menstruation Tracker',
                'pediatric': 'Pediatric Dosage'
            };
            
            const calculatorName = calculatorNames[calculatorId] || 'Calculator';
            
            const modal = document.createElement('div');
            modal.className = 'modal show';
            modal.innerHTML = `
                <div class="modal-content">
                    <div class="modal-header">
                        <h3>🚧 ${calculatorName}</h3>
                        <button class="close-modal" onclick="this.closest('.modal').remove()">×</button>
                    </div>
                    <div style="text-align: center; padding: 2rem;">
                        <div style="margin-bottom:1rem;"><span style="font-size:64px;line-height:1;">🔧</span></div>
                        <h4 style="color: var(--primary-color); margin-bottom: 1rem;">Coming Soon!</h4>
                        <p style="color: var(--text-secondary); line-height: 1.6; margin-bottom: 2rem;">
                            The ${calculatorName} is currently under development and will be available in the next update.
                        </p>
                        <p style="color: var(--text-secondary); font-size: 0.9rem; margin-bottom: 2rem;">
                            Currently available calculators: BMI, Drug Dosage, APGAR Score, Body Fat, Body Surface Area, Calorie Calculator, Glasgow Coma Scale, IV Drip Rate, Menstruation Tracker, and Pediatric Dosage.
                        </p>
                        <button class="calculate-btn" onclick="this.closest('.modal').remove()" style="max-width: 200px;">
                            Got it!
                        </button>
                    </div>
                </div>
            `;
            
            document.body.appendChild(modal);
            
            appState.showNotification(`${calculatorName} is coming soon!`, 'warning');
        }

        // Modal Management

        function closeModal(modalId) {
            const modal = document.getElementById(modalId);
            if (modal) {
                modal.classList.remove('show');
            }
        }

        // Enhanced Mobile Menu
        function toggleMobileMenu() {
            const nav = document.querySelector('.header-nav');
            const toggle = document.querySelector('.menu-toggle');
            
            if (nav && toggle) {
                if (nav.style.display === 'flex') {
                    nav.style.display = 'none';
                    toggle.innerHTML = '☰';
                } else {
                    nav.style.display = 'flex';
                    nav.style.flexDirection = 'column';
                    nav.style.position = 'absolute';
                    nav.style.top = '100%';
                    nav.style.right = '0';
                    nav.style.background = 'var(--primary-color)';
                    nav.style.borderRadius = '0 0 8px 8px';
                    nav.style.padding = '1rem';
                    nav.style.boxShadow = 'var(--shadow-lg)';
                    nav.style.zIndex = '1000';
                    toggle.innerHTML = '✕';
                }
            }
        }

        // Basic validation functions (simplified versions)
        function validateBMIInput() {
            const weight = parseFloat(document.getElementById('bmi_weight').value);
            const height = parseFloat(document.getElementById('bmi_height').value);
            
            let validFields = 0;
            
            const weightValidation = document.getElementById('bmi_weight_validation');
            if (weightValidation) {
                if (!weight) {
                    weightValidation.textContent = 'Please enter weight';
                    weightValidation.className = 'input-validation validation-error';
                } else if (weight < 1 || weight > 500) {
                    weightValidation.textContent = 'Weight should be between 1-500 kg';
                    weightValidation.className = 'input-validation validation-error';
                } else {
                    weightValidation.textContent = '✓ Weight looks good';
                    weightValidation.className = 'input-validation validation-success';
                    validFields++;
                }
            }
            
            const heightValidation = document.getElementById('bmi_height_validation');
            if (heightValidation) {
                if (!height) {
                    heightValidation.textContent = 'Please enter height';
                    heightValidation.className = 'input-validation validation-error';
                } else if (height < 50 || height > 250) {
                    heightValidation.textContent = 'Height should be between 50-250 cm';
                    heightValidation.className = 'input-validation validation-error';
                } else {
                    heightValidation.textContent = '✓ Height looks good';
                    heightValidation.className = 'input-validation validation-success';
                    validFields++;
                }
            }
            
            const progress = document.getElementById('bmi_progress');
            if (progress) {
                progress.style.width = `${(validFields / 2) * 100}%`;
            }
            
            const calcBtn = document.getElementById('bmi_calc_btn');
            if (calcBtn) {
                calcBtn.disabled = validFields < 2;
            }
        }

        function validateDosageInput() {
            const weight = parseFloat(document.getElementById('dosage_weight').value);
            const concentration = parseFloat(document.getElementById('dosage_concentration').value);
            const dosePerKg = parseFloat(document.getElementById('dosage_per_kg').value);
            
            let validFields = 0;
            
            const weightValidation = document.getElementById('dosage_weight_validation');
            if (weightValidation) {
                if (!weight) {
                    weightValidation.textContent = 'Please enter weight';
                    weightValidation.className = 'input-validation validation-error';
                } else if (weight < 1 || weight > 300) {
                    weightValidation.textContent = 'Weight should be between 1-300 kg';
                    weightValidation.className = 'input-validation validation-error';
                } else {
                    weightValidation.textContent = '✓ Weight looks good';
                    weightValidation.className = 'input-validation validation-success';
                    validFields++;
                }
            }
            
            const concentrationValidation = document.getElementById('dosage_concentration_validation');
            if (concentrationValidation) {
                if (!concentration) {
                    concentrationValidation.textContent = 'Please enter concentration';
                    concentrationValidation.className = 'input-validation validation-error';
                } else if (concentration <= 0) {
                    concentrationValidation.textContent = 'Concentration must be greater than 0';
                    concentrationValidation.className = 'input-validation validation-error';
                } else {
                    concentrationValidation.textContent = '✓ Concentration looks good';
                    concentrationValidation.className = 'input-validation validation-success';
                    validFields++;
                }
            }
            
            const doseValidation = document.getElementById('dosage_per_kg_validation');
            if (doseValidation) {
                if (!dosePerKg) {
                    doseValidation.textContent = 'Please enter dose per kg';
                    doseValidation.className = 'input-validation validation-error';
                } else if (dosePerKg <= 0) {
                    doseValidation.textContent = 'Dose must be greater than 0';
                    doseValidation.className = 'input-validation validation-error';
                } else {
                    doseValidation.textContent = '✓ Dose looks good';
                    doseValidation.className = 'input-validation validation-success';
                    validFields++;
                }
            }
            
            const progress = document.getElementById('dosage_progress');
            if (progress) {
                progress.style.width = `${(validFields / 3) * 100}%`;
            }
            
            const calcBtn = document.getElementById('dosage_calc_btn');
            if (calcBtn) {
                calcBtn.disabled = validFields < 3;
            }
        }

        // Basic calculation functions
        function calculateBMI() {
            const weight = parseFloat(document.getElementById('bmi_weight').value);
            const height = parseFloat(document.getElementById('bmi_height').value) / 100;
            
            if (!weight || !height) {
                appState.showNotification('Please fill in all required fields', 'error');
                return;
            }
            
            appState.setLoading(true);
            
            setTimeout(() => {
                const bmi = weight / (height * height);
                
                let category, color;
                if (bmi < 18.5) {
                    category = 'Underweight';
                    color = '#3b82f6';
                } else if (bmi < 25) {
                    category = 'Normal Weight';
                    color = '#10b981';
                } else if (bmi < 30) {
                    category = 'Overweight';
                    color = '#f59e0b';
                } else {
                    category = 'Obese';
                    color = '#ef4444';
                }
                
                const result = `BMI: ${bmi.toFixed(1)} kg/m² - ${category}`;
                const interpretation = `Your BMI is ${bmi.toFixed(1)}, which is classified as ${category}.\n\nBMI Categories:\n• Underweight: <18.5\n• Normal: 18.5-24.9\n• Overweight: 25-29.9\n• Obese: ≥30\n\nNote: BMI is a general indicator and doesn't account for muscle mass, bone density, or body composition.`;
                
                showResult('bmi_result', result, interpretation, color);
                
                saveCalculation('BMI Calculator', {
                    weight: weight,
                    height: height * 100,
                    bmi: bmi.toFixed(1),
                    category: category
                }, result, interpretation);
                
                appState.showNotification('BMI calculated successfully!', 'success');
                appState.setLoading(false);
            }, 500);
        }

        function calculateDosage() {
            const weight = parseFloat(document.getElementById('dosage_weight').value);
            const concentration = parseFloat(document.getElementById('dosage_concentration').value);
            const dosePerKg = parseFloat(document.getElementById('dosage_per_kg').value);
            const maxDose = parseFloat(document.getElementById('dosage_max').value) || Infinity;
            
            if (!weight || !concentration || !dosePerKg) {
                appState.showNotification('Please fill in all required fields', 'error');
                return;
            }
            
            appState.setLoading(true);
            
            setTimeout(() => {
                const totalDoseMg = weight * dosePerKg;
                const finalDose = Math.min(totalDoseMg, maxDose);
                const volumeMl = finalDose / concentration;
                
                let interpretation = `Medication Dosage Calculation\n\n`;
                interpretation += `• Patient Weight: ${weight} kg\n`;
                interpretation += `• Prescribed Dose: ${dosePerKg} mg/kg\n`;
                interpretation += `• Total Dose: ${finalDose.toFixed(2)} mg\n`;
                interpretation += `• Volume to Administer: ${volumeMl.toFixed(2)} mL\n\n`;
                
                if (finalDose < totalDoseMg) {
                    interpretation += `⚠️ SAFETY LIMIT APPLIED\nDose reduced to maximum of ${maxDose} mg\n\n`;
                }
                
                interpretation += `⚠️ SAFETY REMINDERS:\n• Always verify calculations\n• Check patient allergies\n• Monitor for adverse effects\n• Use appropriate administration route`;
                
                const result = `Dose: ${finalDose.toFixed(2)} mg (${volumeMl.toFixed(2)} mL)`;
                const color = finalDose < totalDoseMg ? '#f59e0b' : '#6366f1';
                
                showResult('dosage_result', result, interpretation, color);
                
                saveCalculation('Drug Dosage Calculator', {
                    weight: weight,
                    concentration: concentration,
                    dosePerKg: dosePerKg,
                    maxDose: maxDose === Infinity ? null : maxDose,
                    finalDose: finalDose.toFixed(2),
                    volume: volumeMl.toFixed(2)
                }, result, interpretation);
                
                appState.showNotification('Dosage calculated successfully!', 'success');
                appState.setLoading(false);
            }, 500);
        }

        // =============================================
        // CALCULATOR 1: APGAR SCORE
        // =============================================
        function validateApgarInput() {
            const fields = ['apgar_appearance','apgar_pulse','apgar_grimace','apgar_activity','apgar_respiration'];
            let validCount = 0;
            fields.forEach(id => {
                const el = document.getElementById(id);
                const val = document.getElementById(id + '_validation');
                if (el && el.value !== '') {
                    validCount++;
                    if (val) { val.textContent = '✓ Selected'; val.className = 'input-validation validation-success'; }
                } else {
                    if (val) { val.textContent = 'Please select an option'; val.className = 'input-validation validation-error'; }
                }
            });
            const progress = document.getElementById('apgar_progress');
            if (progress) progress.style.width = `${(validCount / 5) * 100}%`;
            const calcBtn = document.getElementById('apgar_calc_btn');
            if (calcBtn) calcBtn.disabled = validCount < 5;
        }

        function calculateApgar() {
            const appearance  = parseInt(document.getElementById('apgar_appearance').value);
            const pulse       = parseInt(document.getElementById('apgar_pulse').value);
            const grimace     = parseInt(document.getElementById('apgar_grimace').value);
            const activity    = parseInt(document.getElementById('apgar_activity').value);
            const respiration = parseInt(document.getElementById('apgar_respiration').value);

            if ([appearance, pulse, grimace, activity, respiration].some(isNaN)) {
                appState.showNotification('Please select all criteria before calculating', 'error');
                return;
            }

            appState.setLoading(true);
            setTimeout(() => {
                const total = appearance + pulse + grimace + activity + respiration;
                let category, color, action;
                if (total >= 7) {
                    category = 'Normal – No Immediate Concern';
                    color = '#10b981';
                    action = 'Continue routine newborn care. Reassess at 5 minutes.';
                } else if (total >= 4) {
                    category = 'Fairly Low – Requires Assistance';
                    color = '#f59e0b';
                    action = 'Stimulate, clear airway, administer supplemental oxygen. Reassess at 5 minutes.';
                } else {
                    category = 'Critically Low – Immediate Resuscitation Needed';
                    color = '#ef4444';
                    action = 'Begin immediate resuscitation. Call neonatal team. Consider intubation.';
                }

                const result = `APGAR Score: ${total}/10 — ${category}`;
                const interpretation =
                    `APGAR Score Breakdown:\n` +
                    `• Appearance (Skin Color):  ${appearance}/2\n` +
                    `• Pulse (Heart Rate):        ${pulse}/2\n` +
                    `• Grimace (Reflex):          ${grimace}/2\n` +
                    `• Activity (Muscle Tone):    ${activity}/2\n` +
                    `• Respiration (Breathing):   ${respiration}/2\n\n` +
                    `Total Score: ${total}/10\n` +
                    `Assessment: ${category}\n\n` +
                    `Recommended Action:\n${action}\n\n` +
                    `Score Guide:\n• 7–10: Normal\n• 4–6: Requires assistance\n• 0–3: Immediate resuscitation needed\n\n` +
                    `⚠️ APGAR is assessed at 1 and 5 minutes after birth. Always involve a qualified clinician.`;

                showResult('apgar_result', result, interpretation, color);
                saveCalculation('APGAR Score', { appearance, pulse, grimace, activity, respiration, total }, result, interpretation);
                appState.showNotification('APGAR score calculated!', 'success');
                appState.setLoading(false);
            }, 500);
        }

        // =============================================
        // CALCULATOR 2: BODY FAT PERCENTAGE
        // =============================================
        function validateBodyFatInput() {
            const gender = document.getElementById('bodyfat_gender').value;
            const age    = parseFloat(document.getElementById('bodyfat_age').value);
            const height = parseFloat(document.getElementById('bodyfat_height').value);
            const weight = parseFloat(document.getElementById('bodyfat_weight').value);
            const waist  = parseFloat(document.getElementById('bodyfat_waist').value);
            const neck   = parseFloat(document.getElementById('bodyfat_neck').value);
            const hip    = parseFloat(document.getElementById('bodyfat_hip').value);

            // Show/hide hip field based on gender
            const hipGroup = document.getElementById('bodyfat_hip_group');
            if (hipGroup) hipGroup.style.display = (gender === 'female') ? 'block' : 'none';

            let valid = 0;
            const setV = (id, ok, msg) => {
                const el = document.getElementById(id + '_validation');
                if (!el) return;
                if (ok) { el.textContent = '✓ ' + msg; el.className = 'input-validation validation-success'; valid++; }
                else    { el.textContent = msg;           el.className = 'input-validation validation-error'; }
            };

            setV('bodyfat_gender', gender !== '', gender ? 'Gender selected' : 'Please select gender');
            setV('bodyfat_age',    age >= 10 && age <= 100, (!age ? 'Enter age' : (age < 10 || age > 100) ? 'Age must be 10–100' : 'Age looks good'));
            setV('bodyfat_height', height >= 100 && height <= 250, (!height ? 'Enter height' : (height < 100 || height > 250) ? 'Height must be 100–250 cm' : 'Height looks good'));
            setV('bodyfat_weight', weight >= 20 && weight <= 300, (!weight ? 'Enter weight' : (weight < 20 || weight > 300) ? 'Weight must be 20–300 kg' : 'Weight looks good'));
            setV('bodyfat_waist',  waist >= 40 && waist <= 200,   (!waist  ? 'Enter waist'  : (waist < 40 || waist > 200)   ? 'Waist must be 40–200 cm'  : 'Waist looks good'));
            setV('bodyfat_neck',   neck >= 20 && neck <= 70,      (!neck   ? 'Enter neck circumference' : (neck < 20 || neck > 70) ? 'Neck must be 20–70 cm' : 'Neck looks good'));

            let totalRequired = 6;
            if (gender === 'female') {
                totalRequired = 7;
                setV('bodyfat_hip', hip >= 50 && hip <= 200, (!hip ? 'Enter hip circumference' : (hip < 50 || hip > 200) ? 'Hip must be 50–200 cm' : 'Hip looks good'));
            }

            const progress = document.getElementById('bodyfat_progress');
            if (progress) progress.style.width = `${(valid / totalRequired) * 100}%`;
            const calcBtn = document.getElementById('bodyfat_calc_btn');
            if (calcBtn) calcBtn.disabled = valid < totalRequired;
        }

        function calculateBodyFat() {
            const gender = document.getElementById('bodyfat_gender').value;
            const age    = parseFloat(document.getElementById('bodyfat_age').value);
            const height = parseFloat(document.getElementById('bodyfat_height').value);
            const weight = parseFloat(document.getElementById('bodyfat_weight').value);
            const waist  = parseFloat(document.getElementById('bodyfat_waist').value);
            const neck   = parseFloat(document.getElementById('bodyfat_neck').value);
            const hip    = parseFloat(document.getElementById('bodyfat_hip').value) || 0;

            appState.setLoading(true);
            setTimeout(() => {
                // Navy Method
                let navyBF;
                if (gender === 'male') {
                    navyBF = 495 / (1.0324 - 0.19077 * Math.log10(waist - neck) + 0.15456 * Math.log10(height)) - 450;
                } else {
                    navyBF = 495 / (1.29579 - 0.35004 * Math.log10(waist + hip - neck) + 0.22100 * Math.log10(height)) - 450;
                }

                // BMI Method (Deurenberg)
                const bmi = weight / ((height / 100) ** 2);
                const bmiBF = (1.20 * bmi) + (0.23 * age) - (10.8 * (gender === 'male' ? 1 : 0)) - 5.4;

                navyBF = Math.max(0, navyBF);
                const avgBF = (navyBF + bmiBF) / 2;

                // Classification
                let category, color;
                if (gender === 'male') {
                    if (navyBF < 6)       { category = 'Essential Fat'; color = '#3b82f6'; }
                    else if (navyBF < 14) { category = 'Athletic';      color = '#10b981'; }
                    else if (navyBF < 18) { category = 'Fitness';       color = '#22c55e'; }
                    else if (navyBF < 25) { category = 'Average';       color = '#f59e0b'; }
                    else                  { category = 'Obese';         color = '#ef4444'; }
                } else {
                    if (navyBF < 14)      { category = 'Essential Fat'; color = '#3b82f6'; }
                    else if (navyBF < 21) { category = 'Athletic';      color = '#10b981'; }
                    else if (navyBF < 25) { category = 'Fitness';       color = '#22c55e'; }
                    else if (navyBF < 32) { category = 'Average';       color = '#f59e0b'; }
                    else                  { category = 'Obese';         color = '#ef4444'; }
                }

                const result = `Body Fat: ${navyBF.toFixed(1)}% (Navy) — ${category}`;
                const interpretation =
                    `Body Fat Percentage Results:\n\n` +
                    `• Navy Method:    ${navyBF.toFixed(1)}%\n` +
                    `• BMI Method:     ${bmiBF.toFixed(1)}%\n` +
                    `• Average:        ${avgBF.toFixed(1)}%\n\n` +
                    `Classification: ${category}\n\n` +
                    `Reference Ranges (${gender === 'male' ? 'Male' : 'Female'}):\n` +
                    (gender === 'male'
                        ? `• Essential Fat: 2–5%\n• Athletic: 6–13%\n• Fitness: 14–17%\n• Average: 18–24%\n• Obese: ≥25%`
                        : `• Essential Fat: 10–13%\n• Athletic: 14–20%\n• Fitness: 21–24%\n• Average: 25–31%\n• Obese: ≥32%`) +
                    `\n\n⚠️ Body fat percentages are estimates. DEXA scans provide the most accurate measurement.`;

                showResult('bodyfat_result', result, interpretation, color);
                saveCalculation('Body Fat %', { gender, age, height, weight, waist, neck, hip, navyBF: navyBF.toFixed(1) }, result, interpretation);
                appState.showNotification('Body fat calculated!', 'success');
                appState.setLoading(false);
            }, 500);
        }

        // =============================================
        // CALCULATOR 3: CALORIE CALCULATOR
        // =============================================
        function validateCaloriesInput() {
            const gender   = document.getElementById('calories_gender').value;
            const age      = parseFloat(document.getElementById('calories_age').value);
            const height   = parseFloat(document.getElementById('calories_height').value);
            const weight   = parseFloat(document.getElementById('calories_weight').value);
            const activity = document.getElementById('calories_activity').value;

            let valid = 0;
            const setV = (id, ok, msg) => {
                const el = document.getElementById(id + '_validation');
                if (!el) return;
                if (ok) { el.textContent = '✓ ' + msg; el.className = 'input-validation validation-success'; valid++; }
                else    { el.textContent = msg;          el.className = 'input-validation validation-error'; }
            };

            setV('calories_gender',   gender !== '',   gender   ? 'Gender selected'    : 'Please select gender');
            setV('calories_age',      age >= 1 && age <= 120, (!age ? 'Enter age' : (age < 1 || age > 120) ? 'Age must be 1–120' : 'Age looks good'));
            setV('calories_height',   height >= 50 && height <= 250, (!height ? 'Enter height' : (height < 50 || height > 250) ? 'Height 50–250 cm' : 'Height looks good'));
            setV('calories_weight',   weight >= 1 && weight <= 500,  (!weight ? 'Enter weight' : (weight < 1 || weight > 500)  ? 'Weight 1–500 kg'  : 'Weight looks good'));
            setV('calories_activity', activity !== '', activity ? 'Activity selected'  : 'Please select activity level');

            const progress = document.getElementById('calories_progress');
            if (progress) progress.style.width = `${(valid / 5) * 100}%`;
            const calcBtn = document.getElementById('calories_calc_btn');
            if (calcBtn) calcBtn.disabled = valid < 5;
        }

        function calculateCalories() {
            const gender   = document.getElementById('calories_gender').value;
            const age      = parseFloat(document.getElementById('calories_age').value);
            const height   = parseFloat(document.getElementById('calories_height').value);
            const weight   = parseFloat(document.getElementById('calories_weight').value);
            const activity = parseFloat(document.getElementById('calories_activity').value);

            appState.setLoading(true);
            setTimeout(() => {
                // Mifflin-St Jeor BMR
                let bmrMifflin = (10 * weight) + (6.25 * height) - (5 * age) + (gender === 'male' ? 5 : -161);
                // Harris-Benedict BMR
                let bmrHarris = gender === 'male'
                    ? 88.362 + (13.397 * weight) + (4.799 * height) - (5.677 * age)
                    : 447.593 + (9.247 * weight) + (3.098 * height) - (4.330 * age);

                const tdeeMifflin = bmrMifflin * activity;
                const tdeeHarris  = bmrHarris  * activity;

                const activityLabels = {
                    '1.2':   'Sedentary',
                    '1.375': 'Lightly Active',
                    '1.55':  'Moderately Active',
                    '1.725': 'Very Active',
                    '1.9':   'Super Active'
                };
                const activityLabel = activityLabels[String(activity)] || 'Active';

                const result = `Daily Calories (TDEE): ${Math.round(tdeeMifflin)} kcal/day`;
                const interpretation =
                    `Calorie Requirements:\n\n` +
                    `Activity Level: ${activityLabel}\n\n` +
                    `Mifflin-St Jeor (Recommended):\n` +
                    `• BMR: ${Math.round(bmrMifflin)} kcal/day\n` +
                    `• TDEE: ${Math.round(tdeeMifflin)} kcal/day\n\n` +
                    `Harris-Benedict:\n` +
                    `• BMR: ${Math.round(bmrHarris)} kcal/day\n` +
                    `• TDEE: ${Math.round(tdeeHarris)} kcal/day\n\n` +
                    `Goal Estimates (Mifflin-St Jeor):\n` +
                    `• Weight Loss (500 kcal deficit):    ${Math.round(tdeeMifflin - 500)} kcal/day\n` +
                    `• Maintenance:                       ${Math.round(tdeeMifflin)} kcal/day\n` +
                    `• Weight Gain (500 kcal surplus):    ${Math.round(tdeeMifflin + 500)} kcal/day\n\n` +
                    `⚠️ These are estimates. Individual metabolism varies. Consult a dietitian for personalized advice.`;

                showResult('calories_result', result, interpretation, '#10b981');
                saveCalculation('Calorie Calculator', { gender, age, height, weight, activity: activityLabel, tdee: Math.round(tdeeMifflin) }, result, interpretation);
                appState.showNotification('Calories calculated!', 'success');
                appState.setLoading(false);
            }, 500);
        }

        // =============================================
        // CALCULATOR 4: BODY SURFACE AREA (BSA)
        // =============================================
        function validateBSAInput() {
            const height  = parseFloat(document.getElementById('bsa_height').value);
            const weight  = parseFloat(document.getElementById('bsa_weight').value);

            let valid = 0;
            const setV = (id, ok, msg) => {
                const el = document.getElementById(id + '_validation');
                if (!el) return;
                if (ok) { el.textContent = '✓ ' + msg; el.className = 'input-validation validation-success'; valid++; }
                else    { el.textContent = msg;          el.className = 'input-validation validation-error'; }
            };

            setV('bsa_height', height >= 50 && height <= 250, (!height ? 'Enter height' : (height < 50 || height > 250) ? 'Height must be 50–250 cm' : 'Height looks good'));
            setV('bsa_weight', weight >= 1  && weight <= 500,  (!weight ? 'Enter weight' : (weight < 1  || weight > 500)  ? 'Weight must be 1–500 kg'  : 'Weight looks good'));

            const progress = document.getElementById('bsa_progress');
            if (progress) progress.style.width = `${(valid / 2) * 100}%`;
            const calcBtn = document.getElementById('bsa_calc_btn');
            if (calcBtn) calcBtn.disabled = valid < 2;
        }

        function calculateBSA() {
            const height  = parseFloat(document.getElementById('bsa_height').value);
            const weight  = parseFloat(document.getElementById('bsa_weight').value);
            const formula = document.getElementById('bsa_formula').value;

            if (!height || !weight || isNaN(height) || isNaN(weight)) {
                appState.showNotification('Please enter both height and weight', 'error');
                return;
            }
            if (height < 30 || height > 250) {
                appState.showNotification('Height must be between 30 and 250 cm', 'error');
                return;
            }
            if (weight < 0.5 || weight > 400) {
                appState.showNotification('Weight must be between 0.5 and 400 kg', 'error');
                return;
            }

            appState.setLoading(true);
            setTimeout(() => {
                let bsa, formulaName;
                const h = height, w = weight;
                switch (formula) {
                    case 'mosteller':
                        bsa = Math.sqrt((h * w) / 3600);
                        formulaName = 'Mosteller';
                        break;
                    case 'dubois':
                        bsa = 0.007184 * Math.pow(h, 0.725) * Math.pow(w, 0.425);
                        formulaName = 'DuBois & DuBois';
                        break;
                    case 'haycock':
                        bsa = 0.024265 * Math.pow(h, 0.3964) * Math.pow(w, 0.5378);
                        formulaName = 'Haycock';
                        break;
                    case 'gehan':
                        bsa = 0.0235 * Math.pow(h, 0.42246) * Math.pow(w, 0.51456);
                        formulaName = 'Gehan & George';
                        break;
                    default:
                        bsa = Math.sqrt((h * w) / 3600);
                        formulaName = 'Mosteller';
                }

                // Calculate all formulas for comparison
                const allFormulas = {
                    'Mosteller':       Math.sqrt((h * w) / 3600),
                    'DuBois & DuBois': 0.007184 * Math.pow(h, 0.725) * Math.pow(w, 0.425),
                    'Haycock':         0.024265 * Math.pow(h, 0.3964) * Math.pow(w, 0.5378),
                    'Gehan & George':  0.0235   * Math.pow(h, 0.42246) * Math.pow(w, 0.51456)
                };

                const normalRange = (w < 18) ? '0.2–0.4 m²' : '1.6–1.9 m²';
                const result = `BSA: ${bsa.toFixed(3)} m² (${formulaName})`;
                const interpretation =
                    `Body Surface Area Results:\n\n` +
                    `Selected Formula (${formulaName}): ${bsa.toFixed(3)} m²\n\n` +
                    `All Formulas Comparison:\n` +
                    Object.entries(allFormulas).map(([name, val]) => `• ${name}: ${val.toFixed(3)} m²`).join('\n') +
                    `\n\nNormal BSA Range (adult): 1.6–1.9 m²\n` +
                    `Average adult BSA: ~1.73 m²\n\n` +
                    `Clinical Applications:\n` +
                    `• Chemotherapy dosing\n` +
                    `• Cardiac index calculation\n` +
                    `• Burn area assessment\n` +
                    `• Pediatric medication dosing\n\n` +
                    `⚠️ Always verify BSA-based dosing with current clinical guidelines.`;

                showResult('bsa_result', result, interpretation, '#6366f1');
                saveCalculation('Body Surface Area', { height, weight, formula: formulaName, bsa: bsa.toFixed(3) }, result, interpretation);
                appState.showNotification('BSA calculated!', 'success');
                appState.setLoading(false);
            }, 500);
        }

        // =============================================
        // CALCULATOR 5: GLASGOW COMA SCALE (GCS)
        // =============================================
        function validateGCSInput() {
            const eye    = document.getElementById('gcs_eye').value;
            const verbal = document.getElementById('gcs_verbal').value;
            const motor  = document.getElementById('gcs_motor').value;

            let valid = 0;
            const setV = (id, ok, msg) => {
                const el = document.getElementById(id + '_validation');
                if (!el) return;
                if (ok) { el.textContent = '✓ ' + msg; el.className = 'input-validation validation-success'; valid++; }
                else    { el.textContent = msg;          el.className = 'input-validation validation-error'; }
            };

            setV('gcs_eye',    eye    !== '', eye    ? 'Eye response selected'    : 'Please select eye response');
            setV('gcs_verbal', verbal !== '', verbal ? 'Verbal response selected' : 'Please select verbal response');
            setV('gcs_motor',  motor  !== '', motor  ? 'Motor response selected'  : 'Please select motor response');

            const progress = document.getElementById('gcs_progress');
            if (progress) progress.style.width = `${(valid / 3) * 100}%`;
            const calcBtn = document.getElementById('gcs_calc_btn');
            if (calcBtn) calcBtn.disabled = valid < 3;
        }

        function calculateGCS() {
            const eye    = parseInt(document.getElementById('gcs_eye').value);
            const verbal = parseInt(document.getElementById('gcs_verbal').value);
            const motor  = parseInt(document.getElementById('gcs_motor').value);

            if ([eye, verbal, motor].some(isNaN)) {
                appState.showNotification('Please select all GCS criteria', 'error');
                return;
            }

            appState.setLoading(true);
            setTimeout(() => {
                const total = eye + verbal + motor;
                let severity, color, prognosis;

                if (total >= 13) {
                    severity = 'Mild Brain Injury';
                    color = '#10b981';
                    prognosis = 'Good prognosis. Monitor closely for deterioration. Neurological observation every 1–2 hours.';
                } else if (total >= 9) {
                    severity = 'Moderate Brain Injury';
                    color = '#f59e0b';
                    prognosis = 'Significant injury. CT scan indicated. ICU admission likely required. Frequent reassessment needed.';
                } else {
                    severity = 'Severe Brain Injury';
                    color = '#ef4444';
                    prognosis = 'Critical condition. Immediate neurosurgical consultation. Airway management essential. Consider intubation for GCS ≤ 8.';
                }

                const eyeLabels   = { 1:'No response', 2:'To pain', 3:'To verbal command', 4:'Spontaneous' };
                const verbalLabels = { 1:'No response', 2:'Incomprehensible sounds', 3:'Inappropriate words', 4:'Confused', 5:'Oriented' };
                const motorLabels  = { 1:'No response', 2:'Extension response', 3:'Abnormal flexion', 4:'Withdraws to pain', 5:'Localizes pain', 6:'Obeys commands' };

                const result = `GCS Score: ${total}/15 — ${severity}`;
                const interpretation =
                    `Glasgow Coma Scale Breakdown:\n\n` +
                    `• Eye Opening (E):    ${eye}/4  — ${eyeLabels[eye]}\n` +
                    `• Verbal Response (V): ${verbal}/5 — ${verbalLabels[verbal]}\n` +
                    `• Motor Response (M):  ${motor}/6  — ${motorLabels[motor]}\n\n` +
                    `Total GCS: ${total}/15  (E${eye}V${verbal}M${motor})\n` +
                    `Severity: ${severity}\n\n` +
                    `Clinical Guidance:\n${prognosis}\n\n` +
                    `GCS Severity Scale:\n• 13–15: Mild\n• 9–12: Moderate\n• 3–8: Severe\n\n` +
                    `⚠️ GCS should be combined with clinical assessment. Reassess regularly.`;

                showResult('gcs_result', result, interpretation, color);
                saveCalculation('Glasgow Coma Scale', { eye, verbal, motor, total, severity }, result, interpretation);
                appState.showNotification('GCS calculated!', 'success');
                appState.setLoading(false);
            }, 500);
        }

        // =============================================
        // CALCULATOR 6: IV DRIP RATE
        // =============================================
        function validateIVDripInput() {
            const volume     = parseFloat(document.getElementById('ivdrip_volume').value);
            const time       = parseFloat(document.getElementById('ivdrip_time').value);
            const dropfactor = document.getElementById('ivdrip_dropfactor').value;

            let valid = 0;
            const setV = (id, ok, msg) => {
                const el = document.getElementById(id + '_validation');
                if (!el) return;
                if (ok) { el.textContent = '✓ ' + msg; el.className = 'input-validation validation-success'; valid++; }
                else    { el.textContent = msg;          el.className = 'input-validation validation-error'; }
            };

            setV('ivdrip_volume',     volume > 0 && volume <= 10000, (!volume ? 'Enter volume' : (volume <= 0 || volume > 10000) ? 'Volume must be 1–10000 mL' : 'Volume looks good'));
            setV('ivdrip_time',       time   > 0 && time   <= 72,    (!time   ? 'Enter time'   : (time   <= 0 || time   > 72)   ? 'Time must be 0.1–72 hours'  : 'Time looks good'));
            setV('ivdrip_dropfactor', dropfactor !== '',             dropfactor ? 'Drop factor selected' : 'Please select a drop factor');

            const progress = document.getElementById('ivdrip_progress');
            if (progress) progress.style.width = `${(valid / 3) * 100}%`;
            const calcBtn = document.getElementById('ivdrip_calc_btn');
            if (calcBtn) calcBtn.disabled = valid < 3;
        }

        function calculateIVDrip() {
            const volume     = parseFloat(document.getElementById('ivdrip_volume').value);
            const time       = parseFloat(document.getElementById('ivdrip_time').value);
            const dropfactor = parseInt(document.getElementById('ivdrip_dropfactor').value);

            if (!volume || !time || isNaN(volume) || isNaN(time)) {
                appState.showNotification('Please enter volume and infusion time', 'error');
                return;
            }
            if (volume <= 0 || volume > 10000) {
                appState.showNotification('Volume must be between 1 and 10,000 mL', 'error');
                return;
            }
            if (time <= 0 || time > 72) {
                appState.showNotification('Infusion time must be between 0.1 and 72 hours', 'error');
                return;
            }

            appState.setLoading(true);
            setTimeout(() => {
                const flowRateMlHr   = volume / time;
                const flowRateMlMin  = flowRateMlHr / 60;
                const dripRateDrMin  = (volume * dropfactor) / (time * 60);
                const dripRateRound  = Math.round(dripRateDrMin);
                const totalMinutes   = time * 60;
                const hours          = Math.floor(totalMinutes / 60);
                const minutes        = Math.round(totalMinutes % 60);

                let warningMsg = '';
                if (dripRateDrMin > 60)  warningMsg = '\n⚠️ High drip rate — monitor patient closely for fluid overload.';
                if (flowRateMlHr > 500)  warningMsg += '\n⚠️ Flow rate exceeds 500 mL/hr — verify order before proceeding.';

                const result = `Drip Rate: ${dripRateRound} drops/min | Flow: ${flowRateMlHr.toFixed(1)} mL/hr`;
                const interpretation =
                    `IV Infusion Calculation Results:\n\n` +
                    `Input Parameters:\n` +
                    `• Volume:       ${volume} mL\n` +
                    `• Duration:     ${hours}h ${minutes}m\n` +
                    `• Drop Factor:  ${dropfactor} drops/mL\n\n` +
                    `Calculated Results:\n` +
                    `• Drip Rate:     ${dripRateDrMin.toFixed(1)} drops/min (round to ${dripRateRound} drops/min)\n` +
                    `• Flow Rate:     ${flowRateMlHr.toFixed(1)} mL/hr\n` +
                    `• Flow Rate:     ${flowRateMlMin.toFixed(2)} mL/min\n\n` +
                    `Quick Reference:\n` +
                    `Every ${dripRateDrMin > 0 ? Math.round(60 / dripRateDrMin) : '—'} seconds = 1 drop\n` +
                    `Every 15 seconds = ${Math.round(dripRateDrMin / 4)} drops${warningMsg}\n\n` +
                    `⚠️ Always verify infusion rates. Adjust for patient weight and clinical condition.`;

                showResult('ivdrip_result', result, interpretation, '#06b6d4');
                saveCalculation('IV Drip Rate', { volume, time, dropfactor, flowRateMlHr: flowRateMlHr.toFixed(1), dripRate: dripRateRound }, result, interpretation);
                appState.showNotification('IV drip rate calculated!', 'success');
                appState.setLoading(false);
            }, 500);
        }

        // =============================================
        // CALCULATOR 7: MENSTRUATION CYCLE TRACKER
        // =============================================
        function validateMenstruationInput() {
            const lastDate     = document.getElementById('menstruation_last_date').value;
            const c1           = parseInt(document.getElementById('menstruation_cycle1').value);
            const periodLength = parseInt(document.getElementById('menstruation_period_length').value);

            let valid = 0;
            const setV = (id, ok, msg) => {
                const el = document.getElementById(id + '_validation');
                if (!el) return;
                if (ok) { el.textContent = '✓ ' + msg; el.className = 'input-validation validation-success'; valid++; }
                else    { el.textContent = msg;          el.className = 'input-validation validation-error'; }
            };

            // Date check
            const today = new Date();
            const selectedDate = lastDate ? new Date(lastDate) : null;
            const dateOk = selectedDate && selectedDate <= today;
            setV('menstruation_date', dateOk,
                !lastDate ? 'Please enter last period start date' :
                !dateOk   ? 'Date cannot be in the future' : 'Date looks good');

            // At least cycle1 must be valid
            const c1Ok = c1 >= 15 && c1 <= 60;
            setV('menstruation_cycle', c1Ok,
                !c1   ? 'Enter at least your last cycle length' :
                !c1Ok ? 'Cycle length must be 15–60 days' :
                        'Cycle length entered ✓ (add more for better accuracy)');

            // Period duration
            const pOk = periodLength >= 2 && periodLength <= 8;
            setV('menstruation_period', pOk,
                !periodLength ? 'Enter period duration' :
                !pOk          ? 'Duration must be 2–8 days' : 'Duration looks good');

            const progress = document.getElementById('menstruation_progress');
            if (progress) progress.style.width = `${(valid / 3) * 100}%`;
            const calcBtn = document.getElementById('menstruation_calc_btn');
            if (calcBtn) calcBtn.disabled = valid < 3;
        }

        function calculateMenstruation() {
            const lastDateStr  = document.getElementById('menstruation_last_date').value;
            const c1           = parseInt(document.getElementById('menstruation_cycle1').value);
            const c2           = parseInt(document.getElementById('menstruation_cycle2').value) || 0;
            const c3           = parseInt(document.getElementById('menstruation_cycle3').value) || 0;
            const periodLength = parseInt(document.getElementById('menstruation_period_length').value);
            const flow         = document.getElementById('menstruation_flow').value;
            const phone        = document.getElementById('menstruation_phone').value.trim();

            // Collect entered cycles (only valid ones)
            const enteredCycles = [c1, c2, c3].filter(v => v >= 15 && v <= 60);
            const numCycles     = enteredCycles.length;

            // Symptoms
            const symptoms = [];
            if (document.getElementById('symptom_cramps')?.checked)  symptoms.push('Cramps');
            if (document.getElementById('symptom_bloating')?.checked) symptoms.push('Bloating');
            if (document.getElementById('symptom_mood')?.checked)     symptoms.push('Mood Changes');
            if (document.getElementById('symptom_headache')?.checked) symptoms.push('Headache');
            if (document.getElementById('symptom_fatigue')?.checked)  symptoms.push('Fatigue');
            if (document.getElementById('symptom_tender')?.checked)   symptoms.push('Breast Tenderness');

            appState.setLoading(true);
            setTimeout(() => {
                const lastDate = new Date(lastDateStr);
                const today    = new Date();
                today.setHours(0, 0, 0, 0);

                const addDays    = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
                const formatDate = (d) => d.toLocaleDateString('en-US', { weekday:'short', year:'numeric', month:'short', day:'numeric' });
                const msPerDay   = 86400000;

                // ── Cycle statistics ────────────────────────────────────────
                const avgCycle  = Math.round(enteredCycles.reduce((a,b) => a+b, 0) / numCycles);
                const minCycle  = Math.min(...enteredCycles);
                const maxCycle  = Math.max(...enteredCycles);
                const variation = maxCycle - minCycle;

                // Cycle regularity flag
                let regularityLabel, regularityColor, regularityAdvice;
                if (numCycles === 1) {
                    regularityLabel  = '📊 Single entry — add more cycles for regularity analysis';
                    regularityColor  = '#6366f1';
                    regularityAdvice = '';
                } else if (variation <= 3) {
                    regularityLabel  = '✅ Regular Cycle';
                    regularityColor  = '#10b981';
                    regularityAdvice = 'Your cycle is consistent. Predictions are reliable.';
                } else if (variation <= 7) {
                    regularityLabel  = '⚠️ Mildly Irregular Cycle';
                    regularityColor  = '#f59e0b';
                    regularityAdvice = 'Some variation is normal. A date range is shown for your next period.';
                } else {
                    regularityLabel  = '🔴 Irregular Cycle';
                    regularityColor  = '#ef4444';
                    regularityAdvice = 'Significant variation detected. Consider consulting a gynaecologist — could indicate PCOS, thyroid issues, or stress.';
                }

                // ── Next period prediction ──────────────────────────────────
                // Best estimate uses average; range uses min/max cycles
                const nextPeriodAvg   = addDays(lastDate, avgCycle);
                const nextPeriodEarly = addDays(lastDate, minCycle);  // earliest possible
                const nextPeriodLate  = addDays(lastDate, maxCycle);  // latest possible
                const nextPeriodEnd   = addDays(nextPeriodAvg, periodLength - 1);

                const daysUntilAvg    = Math.round((nextPeriodAvg - today) / msPerDay);
                const daysUntilEarly  = Math.round((nextPeriodEarly - today) / msPerDay);
                const daysUntilLate   = Math.round((nextPeriodLate - today) / msPerDay);
                const daysSinceLast   = Math.round((today - lastDate) / msPerDay);

                // ── Fertile window (Döring/Standard Days method when multi-cycle) ─
                // Single cycle: ovulation = cycle - 14 (classic)
                // Multi-cycle:  fertile start = shortest - 18, fertile end = longest - 11
                let fertileStart, fertileEnd, ovulationDay, fertileMethod;
                if (numCycles === 1) {
                    ovulationDay  = addDays(lastDate, avgCycle - 14);
                    fertileStart  = addDays(ovulationDay, -5);
                    fertileEnd    = addDays(ovulationDay, 1);
                    fertileMethod = 'Classic (cycle − 14)';
                } else {
                    fertileStart  = addDays(lastDate, minCycle - 18);
                    fertileEnd    = addDays(lastDate, maxCycle - 11);
                    ovulationDay  = addDays(lastDate, avgCycle - 14);
                    fertileMethod = 'Standard Days Method (shortest − 18 to longest − 11)';
                }

                // PMS window: 5–7 days before next period
                const pmsStart = addDays(nextPeriodAvg, -6);

                // ── Current phase ───────────────────────────────────────────
                let currentPhase, phaseColor, phaseDesc;
                if (daysSinceLast < periodLength) {
                    currentPhase = '🩸 Menstrual Phase';      phaseColor = '#ef4444';
                    phaseDesc = 'Your period is currently active.';
                } else if (today < fertileStart) {
                    currentPhase = '🌱 Follicular Phase';     phaseColor = '#f59e0b';
                    phaseDesc = 'Oestrogen rising. Energy levels usually good.';
                } else if (today <= fertileEnd) {
                    currentPhase = '🥚 Fertile Window';       phaseColor = '#10b981';
                    phaseDesc = 'Highest chance of conception. Ovulation likely around ' + formatDate(ovulationDay) + '.';
                } else if (today < pmsStart) {
                    currentPhase = '🌙 Luteal Phase';         phaseColor = '#6366f1';
                    phaseDesc = 'Progesterone dominant. Energy may dip.';
                } else {
                    currentPhase = '🌧️ PMS Window';           phaseColor = '#8b5cf6';
                    phaseDesc = 'Period expected soon. Common symptoms: bloating, mood changes, cramps.';
                }

                // ── Flow intensity advice ────────────────────────────────────
                let flowNote = '';
                if (flow === 'very_heavy') {
                    flowNote = '\n🔴 Very heavy flow noted — consider consulting a doctor. May indicate fibroids, adenomyosis, or hormonal imbalance.';
                } else if (flow === 'heavy') {
                    flowNote = '\n⚠️ Heavy flow noted — monitor for anaemia symptoms (fatigue, dizziness). See a doctor if persistent.';
                } else if (flow === 'spotting') {
                    flowNote = '\n⚠️ Spotting noted — could be implantation, hormonal changes, or cervical irritation. If recurring, consult a doctor.';
                }

                // ── Build result text ────────────────────────────────────────
                const cycleInfo = numCycles === 1
                    ? `${avgCycle} days (single entry)`
                    : `${avgCycle} days avg (range: ${minCycle}–${maxCycle} days, variation: ${variation} days)`;

                const nextPeriodText = numCycles > 1 && variation > 3
                    ? `${formatDate(nextPeriodEarly)} – ${formatDate(nextPeriodLate)} (est. ${formatDate(nextPeriodAvg)})`
                    : `${formatDate(nextPeriodAvg)} (in ${daysUntilAvg} days)`;

                const result = numCycles > 1 && variation > 3
                    ? `Next Period: ${formatDate(nextPeriodEarly)} – ${formatDate(nextPeriodLate)}`
                    : `Next Period: ${formatDate(nextPeriodAvg)} (in ${daysUntilAvg} days)`;

                const interpretation =
                    `🌸 Menstrual Cycle Analysis\n\n` +

                    `📊 Cycle Summary:\n` +
                    `• Cycles entered:     ${numCycles} (${enteredCycles.join(', ')} days)\n` +
                    `• Cycle length:       ${cycleInfo}\n` +
                    `• Regularity:         ${regularityLabel}\n` +
                    (regularityAdvice ? `• Note: ${regularityAdvice}\n` : '') +
                    `\n` +

                    `📅 Key Dates:\n` +
                    `• Last Period:        ${formatDate(lastDate)}\n` +
                    `• Next Period:        ${nextPeriodText}\n` +
                    `• Period End:         ${formatDate(nextPeriodEnd)}\n` +
                    `• Ovulation Day:      ${formatDate(ovulationDay)}\n` +
                    `• Fertile Window:     ${formatDate(fertileStart)} – ${formatDate(fertileEnd)}\n` +
                    `• Fertile Method:     ${fertileMethod}\n` +
                    `• PMS Window starts:  ${formatDate(pmsStart)}\n\n` +

                    `🔄 Today (Day ${daysSinceLast + 1} of cycle):\n` +
                    `• Phase: ${currentPhase}\n` +
                    `• ${phaseDesc}\n` +

                    (flow ? `\n💧 Flow: ${flow.replace('_',' ')}${flowNote}\n` : '') +
                    (symptoms.length ? `\n🩺 Symptoms logged: ${symptoms.join(', ')}\n` : '') +

                    `\n⚠️ Estimates based on entered cycle data. Individual variation is normal. Consult a clinician for medical concerns.`;

                showResult('menstruation_result', result, interpretation, phaseColor);

                // WhatsApp button
                if (phone) {
                    const cleanPhone = phone.replace(/\D/g, '');
                    const waMsg = encodeURIComponent(
                        `🌸 MedCalc Pro – Cycle Summary\n` +
                        `Next Period: ${formatDate(nextPeriodAvg)}\n` +
                        `Fertile Window: ${formatDate(fertileStart)} – ${formatDate(fertileEnd)}\n` +
                        `Ovulation: ${formatDate(ovulationDay)}\n` +
                        `Today's Phase: ${currentPhase}`
                    );
                    const resultDiv = document.getElementById('menstruation_result');
                    if (resultDiv) {
                        const waBtn = document.createElement('a');
                        waBtn.href = `https://wa.me/${cleanPhone}?text=${waMsg}`;
                        waBtn.target = '_blank';
                        waBtn.style.cssText = 'display:inline-flex;align-items:center;gap:0.5rem;background:#25d366;color:white;border:none;padding:0.65rem 1rem;border-radius:8px;cursor:pointer;text-decoration:none;font-weight:500;margin-top:0.5rem;font-size:0.85rem;';
                        waBtn.innerHTML = '📱 Send via WhatsApp';
                        const actions = resultDiv.querySelector('.result-actions');
                        if (actions) actions.appendChild(waBtn);
                    }
                }

                // Calendar — next 3 cycles
                const calEl = document.getElementById('menstrual_calendar');
                if (calEl) {
                    calEl.style.display = 'block';
                    const calContent = document.getElementById('cycle_calendar_content');
                    if (calContent) {
                        const upcoming = [];
                        for (let i = 1; i <= 3; i++) {
                            const pStart  = addDays(lastDate, avgCycle * i);
                            const pEnd    = addDays(pStart, periodLength - 1);
                            const ov      = addDays(lastDate, avgCycle * i - 14);
                            const fStart  = numCycles > 1 ? addDays(lastDate, minCycle * i - 18) : addDays(ov, -5);
                            const fEnd    = numCycles > 1 ? addDays(lastDate, maxCycle * i - 11) : addDays(ov, 1);
                            upcoming.push({ cycle: i, start: pStart, end: pEnd, ovulation: ov, fertileS: fStart, fertileE: fEnd });
                        }
                        calContent.innerHTML = `
                            <div style="overflow-x:auto;">
                            <table style="width:100%;border-collapse:collapse;font-size:0.78rem;">
                                <thead>
                                    <tr style="background:var(--primary-color);color:white;">
                                        <th style="padding:0.5rem 0.4rem;text-align:left;">Cycle</th>
                                        <th style="padding:0.5rem 0.4rem;text-align:left;">Period</th>
                                        <th style="padding:0.5rem 0.4rem;text-align:left;">Ovulation</th>
                                        <th style="padding:0.5rem 0.4rem;text-align:left;">Fertile Window</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    ${upcoming.map((c, i) => `
                                        <tr style="background:${i%2===0?'var(--surface)':'var(--background)'};border-bottom:1px solid var(--border);">
                                            <td style="padding:0.5rem 0.4rem;font-weight:600;">#${c.cycle}</td>
                                            <td style="padding:0.5rem 0.4rem;color:var(--danger-color);">${formatDate(c.start)}<br><span style="font-size:0.68rem;opacity:0.8;">to ${formatDate(c.end)}</span></td>
                                            <td style="padding:0.5rem 0.4rem;color:var(--success-color);">${formatDate(c.ovulation)}</td>
                                            <td style="padding:0.5rem 0.4rem;color:#8b5cf6;">${formatDate(c.fertileS)}<br><span style="font-size:0.68rem;opacity:0.8;">to ${formatDate(c.fertileE)}</span></td>
                                        </tr>
                                    `).join('')}
                                </tbody>
                            </table>
                            </div>`;
                    }
                }

                saveCalculation('Menstruation Tracker', {
                    lastDate: lastDateStr, cycles: enteredCycles, avgCycle, variation,
                    periodLength, flow, symptoms,
                    nextPeriod: nextPeriodAvg.toISOString().split('T')[0]
                }, result, interpretation);

                appState.showNotification('Cycle tracked successfully!', 'success');
                appState.setLoading(false);
            }, 500);
        }

        function validatePediatricInput() {
            const ageYears  = parseInt(document.getElementById('pediatric_age_years').value) || 0;
            const ageMonths = parseInt(document.getElementById('pediatric_age_months').value) || 0;
            const weight    = parseFloat(document.getElementById('pediatric_weight').value);
            const adultDose = parseFloat(document.getElementById('pediatric_adult_dose').value);
            const method    = document.getElementById('pediatric_method').value;
            const height    = parseFloat(document.getElementById('pediatric_height').value);
            const totalAgeMonths = ageYears * 12 + ageMonths;

            let valid = 0;
            const setV = (id, ok, msg) => {
                const el = document.getElementById(id + '_validation');
                if (!el) return;
                if (ok) { el.textContent = '✓ ' + msg; el.className = 'input-validation validation-success'; valid++; }
                else    { el.textContent = msg;          el.className = 'input-validation validation-error'; }
            };

            setV('pediatric_age',        totalAgeMonths > 0 && totalAgeMonths <= 216, (totalAgeMonths <= 0 ? 'Enter child\'s age' : totalAgeMonths > 216 ? 'Age must be ≤ 18 years' : 'Age looks good'));
            setV('pediatric_weight',     weight >= 0.5 && weight <= 100, (!weight ? 'Enter weight' : (weight < 0.5 || weight > 100) ? 'Weight must be 0.5–100 kg' : 'Weight looks good'));
            setV('pediatric_adult_dose', adultDose > 0, (!adultDose ? 'Enter adult dose' : adultDose <= 0 ? 'Dose must be > 0' : 'Adult dose looks good'));

            if (method === 'bsa' && height) {
                setV('pediatric_height', height >= 30 && height <= 200, (height < 30 || height > 200) ? 'Height must be 30–200 cm' : 'Height looks good');
            }

            const progress = document.getElementById('pediatric_progress');
            if (progress) progress.style.width = `${(valid / 3) * 100}%`;
            const calcBtn = document.getElementById('pediatric_calc_btn');
            if (calcBtn) calcBtn.disabled = valid < 3;
        }

        function calculatePediatric() {
            const ageYears    = parseInt(document.getElementById('pediatric_age_years').value) || 0;
            const ageMonths   = parseInt(document.getElementById('pediatric_age_months').value) || 0;
            const weight      = parseFloat(document.getElementById('pediatric_weight').value);
            const height      = parseFloat(document.getElementById('pediatric_height').value) || null;
            const adultDose   = parseFloat(document.getElementById('pediatric_adult_dose').value);
            const method      = document.getElementById('pediatric_method').value;
            const totalAgeMonths = ageYears * 12 + ageMonths;
            const ageLabel    = ageYears > 0 ? `${ageYears}y ${ageMonths}m` : `${ageMonths} months`;

            appState.setLoading(true);
            setTimeout(() => {
                let dose, formulaName, formula, notes = '';

                switch (method) {
                    case 'weight':
                        // Weight-based: 1 mg/kg up to adult dose (general guide)
                        dose = Math.min(weight * (adultDose / 70), adultDose);
                        formulaName = 'Weight-Based';
                        formula = `(Child weight ÷ 70 kg) × Adult dose`;
                        break;
                    case 'clark':
                        dose = (weight / 68) * adultDose;
                        formulaName = "Clark's Rule";
                        formula = `(Weight in lbs ÷ 150) × Adult dose  →  using kg: (${weight} ÷ 68) × ${adultDose}`;
                        break;
                    case 'young':
                        if (ageYears < 1) { notes = '⚠️ Young\'s Rule is not suitable for infants under 1 year. Using Fried\'s Rule instead.\n'; }
                        dose = (ageYears / (ageYears + 12)) * adultDose;
                        formulaName = "Young's Rule";
                        formula = `(Age in years ÷ (Age + 12)) × Adult dose`;
                        break;
                    case 'fried':
                        dose = (totalAgeMonths / 150) * adultDose;
                        formulaName = "Fried's Rule (Infants)";
                        formula = `(Age in months ÷ 150) × Adult dose`;
                        break;
                    case 'bsa':
                        if (height) {
                            const childBSA = Math.sqrt((height * weight) / 3600);
                            dose = (childBSA / 1.73) * adultDose;
                            formulaName = 'BSA-Based';
                            formula = `(Child BSA ÷ 1.73 m²) × Adult dose\nChild BSA: ${childBSA.toFixed(3)} m²`;
                        } else {
                            dose = (weight / 70) * adultDose;
                            formulaName = 'BSA-Based (height missing – weight approximation)';
                            formula = `Height not provided. Used weight approximation.`;
                            notes = '⚠️ Height not provided. For accurate BSA calculation, please enter height.\n';
                        }
                        break;
                    default:
                        dose = (weight / 70) * adultDose;
                        formulaName = 'Weight-Based';
                        formula = `(Child weight ÷ 70 kg) × Adult dose`;
                }

                dose = Math.min(dose, adultDose); // Never exceed adult dose
                dose = Math.max(0, dose);

                let safetyNote = '';
                if (dose >= adultDose * 0.9) safetyNote = '\n⚠️ Calculated dose approaches adult dose — verify with a clinician.';
                if (totalAgeMonths < 3) safetyNote += '\n🚨 Infant under 3 months — always consult a neonatologist/pediatrician.';

                const result = `Pediatric Dose: ${dose.toFixed(2)} mg (${((dose / adultDose) * 100).toFixed(1)}% of adult dose)`;
                const interpretation =
                    `Pediatric Dosage Calculation:\n\n` +
                    `Patient Details:\n` +
                    `• Age:           ${ageLabel}\n` +
                    `• Weight:        ${weight} kg\n` +
                    (height ? `• Height:        ${height} cm\n` : '') +
                    `• Adult Dose:    ${adultDose} mg\n\n` +
                    `Method: ${formulaName}\n` +
                    `Formula: ${formula}\n\n` +
                    `Result:\n` +
                    `• Calculated Dose: ${dose.toFixed(2)} mg\n` +
                    `• % of Adult Dose: ${((dose / adultDose) * 100).toFixed(1)}%\n\n` +
                    notes +
                    safetyNote +
                    `\n\n⚠️ IMPORTANT SAFETY WARNINGS:\n` +
                    `• Always verify pediatric doses with a pharmacist or physician\n` +
                    `• Confirm drug is appropriate for patient age and weight\n` +
                    `• Check for age-specific contraindications\n` +
                    `• Monitor patient closely after administration`;

                showResult('pediatric_result', result, interpretation, '#6366f1');
                saveCalculation('Pediatric Dosage', { ageLabel, weight, height, adultDose, method: formulaName, dose: dose.toFixed(2) }, result, interpretation);
                appState.showNotification('Pediatric dose calculated!', 'success');
                appState.setLoading(false);
            }, 500);
        }

        // Result Display
        function showResult(elementId, result, interpretation, color = '#10b981') {
            const resultDiv = document.getElementById(elementId);
            if (resultDiv) {
                resultDiv.innerHTML = `
                    <div class="result-value" style="color: ${color};">${result}</div>
                    <div class="result-interpretation" style="white-space: pre-line;">${interpretation}</div>
                    <div class="result-actions">
                        <button class="download-btn" onclick="generatePDFReport('${elementId}')"><span style="font-size:16px;line-height:1;">📄</span> PDF Report</button>
                        <button class="manage-btn" onclick="copyResult('${elementId}')"><span style="font-size:16px;line-height:1;">📋</span> Copy Result</button>
                    </div>
                `;
                resultDiv.style.borderLeftColor = color;
                resultDiv.classList.add('show');
            }
        }

        // PDF Report Generation
        function generatePDFReport(resultElementId) {
            const { jsPDF } = window.jspdf;
            
            if (!jsPDF) {
                appState.showNotification('PDF generation library not loaded', 'error');
                return;
            }
            
            try {
                const resultDiv = document.getElementById(resultElementId);
                if (!resultDiv) return;
                
                const resultValue = resultDiv.querySelector('.result-value')?.textContent || 'N/A';
                const resultInterpretation = resultDiv.querySelector('.result-interpretation')?.textContent || 'N/A';
                
                const doc = new jsPDF();
                
                // Header
                doc.setFontSize(20);
                doc.setTextColor(99, 102, 241);
                doc.text('MedCalc Pro - Medical Report', 20, 30);
                
                // Date and time
                doc.setFontSize(12);
                doc.setTextColor(0, 0, 0);
                doc.text(`Generated: ${new Date().toLocaleString()}`, 20, 45);
                
                // Result
                doc.setFontSize(16);
                doc.setTextColor(34, 197, 94);
                doc.text('Result:', 20, 70);
                doc.setFontSize(14);
                doc.setTextColor(0, 0, 0);
                
                const resultLines = doc.splitTextToSize(resultValue, 170);
                doc.text(resultLines, 20, 85);
                
                // Interpretation
                doc.setFontSize(16);
                doc.setTextColor(34, 197, 94);
                doc.text('Interpretation:', 20, 110);
                doc.setFontSize(12);
                doc.setTextColor(0, 0, 0);
                
                const interpretationLines = doc.splitTextToSize(resultInterpretation, 170);
                doc.text(interpretationLines, 20, 125);
                
                // Footer
                doc.setFontSize(10);
                doc.setTextColor(150, 150, 150);
                doc.text('For educational use only. Consult a clinician before any medical decision.', 20, 280);
                
                // Save PDF
                const fileName = `MedCalc_Report_${new Date().toISOString().split('T')[0]}.pdf`;
                doc.save(fileName);
                
                appState.showNotification('PDF report generated successfully!', 'success');
                
            } catch (error) {
                console.error('PDF generation error:', error);
                appState.showNotification('Error generating PDF report', 'error');
            }
        }

        // Copy Result
        function copyResult(elementId) {
            const resultDiv = document.getElementById(elementId);
            if (!resultDiv) return;

            const resultValue = resultDiv.querySelector('.result-value')?.textContent || '';
            const resultInterpretation = resultDiv.querySelector('.result-interpretation')?.textContent || '';
            const text = `${resultValue}\n\n${resultInterpretation}\n\nGenerated by MedCalc Pro on ${new Date().toLocaleString()}`;

            // Try modern clipboard API first (works on HTTPS)
            if (navigator.clipboard && navigator.clipboard.writeText) {
                navigator.clipboard.writeText(text)
                    .then(() => {
                        appState.showNotification('Result copied to clipboard!', 'success');
                    })
                    .catch(() => _fallbackCopy(text));
            } else {
                _fallbackCopy(text);
            }
        }

        function _fallbackCopy(text) {
            // Works on file://, HTTP, and all browsers via execCommand
            try {
                const ta = document.createElement('textarea');
                ta.value = text;
                ta.style.cssText = 'position:fixed;top:-9999px;left:-9999px;opacity:0;';
                document.body.appendChild(ta);
                ta.focus();
                ta.select();
                const ok = document.execCommand('copy');
                document.body.removeChild(ta);
                if (ok) {
                    appState.showNotification('Result copied to clipboard!', 'success');
                } else {
                    appState.showNotification('Copy failed — please select and copy manually', 'error');
                }
            } catch(e) {
                appState.showNotification('Copy failed — please select and copy manually', 'error');
            }
        }

        // Calculation Management
        function saveCalculation(type, inputs, result, interpretation) {
            const calculation = {
                id: `calc_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
                type,
                inputs,
                result,
                interpretation,
                timestamp: new Date().toISOString(),
            };
            
            calculationHistory.unshift(calculation);
            
            // Limit history size
            if (calculationHistory.length > 1000) {
                calculationHistory = calculationHistory.slice(0, 1000);
            }
            
            saveData();
            updateHistoryDisplay();
        }


        function updateHistoryDisplay() {
            const historyContent = document.getElementById('historyContent');
            const emptyState = document.getElementById('historyEmptyState');
            
            if (!historyContent || !emptyState) return;
            
            if (!calculationHistory || calculationHistory.length === 0) {
                historyContent.style.display = 'none';
                emptyState.style.display = 'block';
                return;
            }
            
            historyContent.style.display = 'block';
            emptyState.style.display = 'none';
            
            historyContent.innerHTML = calculationHistory.map((calc, index) => `
                <div class="patient-item" style="margin-bottom: 1rem;">
                    <div class="patient-info">
                        <h4 style="color: var(--primary-color);">${calc.type}</h4>
                        <p style="margin: 0.5rem 0;"><strong>Patient:</strong> ${calc.patientName}</p>
                        <p style="margin: 0.5rem 0;"><strong>Result:</strong> ${calc.result}</p>
                        <p style="font-size: 0.85rem; color: var(--text-secondary);">
                            ${new Date(calc.timestamp).toLocaleString()}
                        </p>
                    </div>
                    <div class="patient-actions">
                        <button class="download-btn" onclick="generateHistoryPDF(${index})"><span style="font-size:16px;line-height:1;">📄</span> PDF</button>
                        <button class="manage-btn" onclick="copyHistoryResult(${index})"><span style="font-size:16px;line-height:1;">📋</span> Copy</button>
                    </div>
                </div>
            `).join('');
        }

        function generateHistoryPDF(index) {
            appState.showNotification('PDF generation for history coming soon!', 'warning');
        }

        function copyHistoryResult(index) {
            const calc = calculationHistory[index];
            if (!calc) return;
            
            const text = `${calc.type}\nPatient: ${calc.patientName}\nResult: ${calc.result}\nDate: ${new Date(calc.timestamp).toLocaleString()}\n\nGenerated by MedCalc Pro`;
            
            if (navigator.clipboard) {
                navigator.clipboard.writeText(text).then(() => {
                    appState.showNotification('Result copied to clipboard!', 'success');
                });
            } else {
                appState.showNotification('Copy not supported in this browser', 'error');
            }
        }

        function clearHistory() {
            if (confirm('Are you sure you want to clear all calculation history?')) {
                calculationHistory = [];
                saveData();
                updateHistoryDisplay();
                appState.showNotification('History cleared successfully', 'success');
            }
        }

        function exportAllHistory() {
            if (calculationHistory.length === 0) {
                appState.showNotification('No calculations to export', 'warning');
                return;
            }
            
            const csvContent = "Type,Patient,Result,Timestamp\n" + 
                calculationHistory.map(calc => 
                    `"${calc.type}","${calc.patientName}","${calc.result}","${calc.timestamp}"`
                ).join('\n');
            
            const blob = new Blob([csvContent], { type: 'text/csv' });
            const url = URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.href = url;
            link.download = `MedCalc_History_${new Date().toISOString().split('T')[0]}.csv`;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            URL.revokeObjectURL(url);
            
            appState.showNotification('History exported successfully!', 'success');
        }

        // Data Persistence
        // ── IndexedDB helper for large data (offline-robust) ──────────────────────
        let _idb = null;
        function _openIDB() {
            return new Promise((resolve, reject) => {
                if (_idb) { resolve(_idb); return; }
                const req = indexedDB.open('medcalc_db', 1);
                req.onupgradeneeded = e => {
                    const db = e.target.result;
                    if (!db.objectStoreNames.contains('store')) {
                        db.createObjectStore('store');
                    }
                };
                req.onsuccess = e => { _idb = e.target.result; resolve(_idb); };
                req.onerror   = () => reject(req.error);
            });
        }
        function _idbSet(key, val) {
            return _openIDB().then(db => new Promise((resolve, reject) => {
                const tx = db.transaction('store', 'readwrite');
                tx.objectStore('store').put(val, key);
                tx.oncomplete = resolve;
                tx.onerror = () => reject(tx.error);
            }));
        }
        function _idbGet(key) {
            return _openIDB().then(db => new Promise((resolve, reject) => {
                const tx = db.transaction('store', 'readonly');
                const req = tx.objectStore('store').get(key);
                req.onsuccess = () => resolve(req.result);
                req.onerror = () => reject(req.error);
            }));
        }

        function saveData() {
            if (!settings.autoSave) return;
            const payload = {
                history:  JSON.stringify(calculationHistory),
                favorites: JSON.stringify(favorites),
                recent:   JSON.stringify(recentCalculators)
            };
            // Primary: localStorage
            try {
                localStorage.setItem('medcalc_history',   payload.history);
                localStorage.setItem('medcalc_favorites', payload.favorites);
                localStorage.setItem('medcalc_recent',    payload.recent);
            } catch (lsErr) {
                // localStorage quota exceeded — fall back to IndexedDB silently
                console.warn('localStorage full, using IndexedDB fallback:', lsErr.message);
                _idbSet('history',   payload.history).catch(console.warn);
                _idbSet('favorites', payload.favorites).catch(console.warn);
                _idbSet('recent',    payload.recent).catch(console.warn);
            }
        }

        function syncFavButtons() {
            document.querySelectorAll('[id^="fav-btn-"]').forEach(btn => {
                const id = btn.id.replace('fav-btn-', '');
                const isFav = favorites.includes(id);
                const icon  = document.getElementById('fav-icon-' + id);
                const label = document.getElementById('fav-label-' + id);
                if (icon)  icon.textContent  = isFav ? '★' : '☆';
                if (label) label.textContent = isFav ? 'Favourited' : 'Favourite';
                btn.style.color       = isFav ? 'var(--warning-color)' : 'var(--text-secondary)';
                btn.style.borderColor = isFav ? 'var(--warning-color)' : 'var(--border)';
            });
            // also sync grid card badges
            document.querySelectorAll('.calculator-card').forEach(card => {
                const id = card.dataset.id;
                card.classList.toggle('favorited', favorites.includes(id));
            });
        }

        function loadData() {
            // Try localStorage first (sync, fast)
            try {
                const sh = localStorage.getItem('medcalc_history');     if (sh) calculationHistory = JSON.parse(sh);
                const sf = localStorage.getItem('medcalc_favorites');   if (sf) favorites = JSON.parse(sf);
                const sr = localStorage.getItem('medcalc_recent');      if (sr) recentCalculators = JSON.parse(sr);
            } catch (lsErr) {
                console.warn('localStorage read failed, trying IndexedDB:', lsErr.message);
                // Async IDB fallback — updates UI after load
                Promise.all([  _idbGet('history'),
                    _idbGet('favorites'), _idbGet('recent')
                ]).then(([sp, sh, sf, sr]) => {
                    try {

                        if (sh) calculationHistory = JSON.parse(sh);
                        if (sf) favorites = JSON.parse(sf);
                        if (sr) recentCalculators = JSON.parse(sr);
                        updateFavoriteButtons();
                        updateHistoryDisplay();
                    } catch(e) { console.warn('IDB parse error:', e); }
                }).catch(e => console.warn('IDB load failed:', e));
            }
        }

        // =============================================
        // PROFILE SYSTEM
        // =============================================

        let userProfile = { name: 'Dr. ', profession: 'guest' };

        const AVATAR_COLORS = ['avatar-purple','avatar-teal','avatar-green','avatar-orange','avatar-pink'];

        function getAvatarInitials(name) {
            const clean = name.replace(/^(Dr\.|Nurse|Mr\.|Ms\.|Mrs\.)\s*/i, '').trim();
            if (!clean) return 'G';
            const parts = clean.split(' ').filter(Boolean);
            if (parts.length >= 2) return (parts[0][0] + parts[1][0]).toUpperCase();
            return parts[0][0].toUpperCase();
        }

        function getAvatarColor(name) {
            let hash = 0;
            for (let i = 0; i < name.length; i++) hash = name.charCodeAt(i) + ((hash << 5) - hash);
            return AVATAR_COLORS[Math.abs(hash) % AVATAR_COLORS.length];
        }

        function getGreeting() {
            const h = new Date().getHours();
            if (h < 12) return 'Good Morning';
            if (h < 17) return 'Good Afternoon';
            return 'Good Evening';
        }

        function getProfessionEmoji(profession) {
            const map = { doctor:'🩺', nurse:'💉', student:'📚', paramedic:'🚑', pharmacist:'💊', researcher:'🔬', other:'🏥', guest:'👋' };
            return map[profession] || '👋';
        }

        function buildGreetingText(name, profession) {
            const greeting = getGreeting();
            const isGuest  = !name || name.trim() === '';
            const display  = isGuest ? 'Guest' : name.trim();
            return `${greeting}, ${display}`;
        }

        function updateAllAvatars() {
            const name      = userProfile.name || '';
            const initials  = getAvatarInitials(name);
            const colorClass= getAvatarColor(name);
            const isGuest   = !name || name.trim() === '';
            const photo     = userProfile.photo || null;
            const avatarStyle = 'width:46px;height:46px;border-radius:50%;font-size:1rem;flex-shrink:0;display:flex;align-items:center;justify-content:center;font-weight:700;overflow:hidden;cursor:pointer;';

            // Header profile btn removed — hero avatar only

            // Sidebar profile card
            const sbAvatar = document.getElementById('sidebarAvatar');
            if (sbAvatar) {
                if (photo) {
                    sbAvatar.style.cssText = 'width:48px;height:48px;border-radius:50%;overflow:hidden;flex-shrink:0;border:2px solid rgba(255,255,255,0.45);padding:0;background:transparent;';
                    sbAvatar.innerHTML = '<img src="' + photo + '" style="width:48px;height:48px;object-fit:cover;border-radius:50%;display:block;">';
                } else {
                    sbAvatar.style.cssText = 'width:48px;height:48px;border-radius:50%;background:rgba(255,255,255,0.2);color:white;display:flex;align-items:center;justify-content:center;font-size:1.2rem;font-weight:700;flex-shrink:0;border:2px solid rgba(255,255,255,0.45);overflow:hidden;';
                    sbAvatar.textContent = isGuest ? 'G' : initials;
                }
            }
            const sbName = document.getElementById('sidebarName');
            if (sbName) sbName.textContent = isGuest ? 'Guest' : name.trim();
            const sbProf = document.getElementById('sidebarProfession');
            if (sbProf) {
                const profMap = { doctor:'🩺 Doctor', nurse:'💉 Nurse', student:'📚 Medical Student',
                    paramedic:'🚑 Paramedic', pharmacist:'💊 Pharmacist', researcher:'🔬 Researcher',
                    other:'🏥 Other Healthcare', guest:'Tap to edit profile' };
                sbProf.textContent = isGuest ? 'Tap to edit profile' : (profMap[userProfile.profession] || 'Tap to edit profile');
            }

            // Hero avatar
            const hAvatar = document.getElementById('heroBannerAvatar');
            if (hAvatar) {
                if (photo) {
                    hAvatar.innerHTML = '<img src="' + photo + '">';
                    hAvatar.style.cssText = '';
                } else {
                    hAvatar.innerHTML = isGuest ? 'G' : initials;
                    hAvatar.className = 'profile-btn ' + (isGuest ? '' : colorClass);
                    hAvatar.style.cssText = '';
                }
            }

            // Hero text
            const greetEl = document.getElementById('heroGreeting');
            if (greetEl) greetEl.textContent = buildGreetingText(name, userProfile.profession);

            // profession line removed

            // Hero date
            const dateEl = document.getElementById('heroDate');
            if (dateEl) {
                dateEl.textContent = new Date().toLocaleDateString('en-US', { weekday:'long', year:'numeric', month:'long', day:'numeric' });
            }
        }

        function removeProfilePhoto() {
            userProfile.photo = null;
            const av = document.getElementById('profileModalAvatar');
            if (av) {
                const initials = getAvatarInitials(userProfile.name || '');
                const isEmpty  = !userProfile.name || userProfile.name.trim() === '';
                av.innerHTML   = isEmpty ? 'G' : initials;
                av.style.cssText = 'width:74px;height:74px;border-radius:50%;margin:0 auto;cursor:pointer;display:flex;align-items:center;justify-content:center;font-size:1.5rem;font-weight:700;background:rgba(255,255,255,0.22);color:white;overflow:hidden;border:3px solid rgba(255,255,255,0.6);box-shadow:0 4px 16px rgba(0,0,0,0.18);backdrop-filter:blur(4px);';
            }
            const btn = document.getElementById('removePhotoBtn');
            if (btn) btn.style.display = 'none';
            updateAllAvatars();
            appState.showNotification('Photo removed', 'success');
        }

        function updateProfilePreview() {
            const name       = document.getElementById('profileName')?.value || '';
            const profession = document.getElementById('profileProfession')?.value || 'guest';
            const initials   = getAvatarInitials(name);
            const colorClass = getAvatarColor(name);
            const isGuest    = !name || name.trim() === '';

            const avatarEl = document.getElementById('profileModalAvatar');
            if (avatarEl && !userProfile.photo) {
                avatarEl.textContent = isGuest ? 'G' : initials;
            }

            const prevEl = document.getElementById('profilePreviewText');
            if (prevEl) prevEl.textContent = buildGreetingText(name, profession);
        }

        function openProfileModal() {
            const nameEl = document.getElementById('profileName');
            const profEl = document.getElementById('profileProfession');
            if (nameEl) nameEl.value = userProfile.name || '';
            if (profEl) profEl.value = userProfile.profession || 'guest';
            // Restore photo in modal avatar if saved
            const av = document.getElementById('profileModalAvatar');
            if (av) {
                if (userProfile.photo) {
                    av.innerHTML = '<img src="' + userProfile.photo + '" style="width:100%;height:100%;object-fit:cover;border-radius:50%;">';
                } else {
                    const initials = getAvatarInitials(userProfile.name || '');
                    av.innerHTML = (!userProfile.name || userProfile.name.trim() === '') ? 'G' : initials;
                    av.style.cssText = 'width:72px;height:72px;border-radius:50%;margin:0 auto 0.4rem;cursor:pointer;display:flex;align-items:center;justify-content:center;font-size:1.4rem;font-weight:700;background:linear-gradient(135deg,#6366f1,#06b6d4);color:white;overflow:hidden;border:3px solid var(--border);position:relative;';
                }
            }
            updateProfilePreview();
            // Show remove btn only if photo is set
            const rmBtn = document.getElementById('removePhotoBtn');
            if (rmBtn) rmBtn.style.display = userProfile.photo ? 'inline-flex' : 'none';
            const _pm = document.getElementById('profileModal'); if (_pm) _pm.classList.add('show');
        }

        // Crop state
        let _cropImg = null, _cropX = 0, _cropY = 0, _cropScale = 1;
        let _cropDrag = false, _cropLastX = 0, _cropLastY = 0;
        let _cropLastDist = 0;

        function handleProfilePhoto(input) {
            if (!input.files || !input.files[0]) return;
            const file = input.files[0];
            if (file.size > 5 * 1024 * 1024) {
                appState.showNotification('Photo too large — max 5 MB', 'warning');
                return;
            }
            const reader = new FileReader();
            reader.onload = function(e) {
                const img = new Image();
                img.onload = function() {
                    _cropImg = img;
                    // Center image
                    const s = Math.max(260/img.width, 260/img.height);
                    _cropScale = s;
                    _cropX = (260 - img.width * s) / 2;
                    _cropY = (260 - img.height * s) / 2;
                    document.getElementById('cropZoom').value = s;
                    document.getElementById('cropZoom').min = s * 0.5;
                    document.getElementById('cropZoom').max = s * 4;
                    drawCrop();
                    // Show crop modal
                    const cm = document.getElementById('cropModal');
                    if (cm) cm.classList.add('show');
                };
                img.src = e.target.result;
            };
            reader.readAsDataURL(file);
            input.value = '';
        }

        function drawCrop() {
            const canvas = document.getElementById('cropCanvas');
            if (!canvas || !_cropImg) return;
            const ctx = canvas.getContext('2d');
            _cropScale = parseFloat(document.getElementById('cropZoom').value);
            ctx.clearRect(0, 0, 260, 260);
            ctx.drawImage(_cropImg, _cropX, _cropY, _cropImg.width * _cropScale, _cropImg.height * _cropScale);
        }

        function applyCrop() {
            const canvas = document.getElementById('cropCanvas');
            if (!canvas || !_cropImg) return;
            // Output as 400×400 for crisp display at any size (1:1 square)
            const out = document.createElement('canvas');
            out.width = 400; out.height = 400;
            const ctx = out.getContext('2d');
            ctx.beginPath();
            ctx.arc(200, 200, 200, 0, Math.PI * 2);
            ctx.clip();
            ctx.drawImage(canvas, 20, 20, 220, 220, 0, 0, 400, 400);
            const dataUrl = out.toDataURL('image/jpeg', 0.95);
            userProfile.photo = dataUrl;
            // Update modal avatar
            const av = document.getElementById('profileModalAvatar');
            if (av) av.innerHTML = '<img src="' + dataUrl + '" style="width:100%;height:100%;object-fit:cover;border-radius:50%;">';
            // Close crop modal
            const cm = document.getElementById('cropModal');
            if (cm) cm.classList.remove('show');
            updateAllAvatars();
            // Show remove btn
            const rmBtn = document.getElementById('removePhotoBtn');
            if (rmBtn) rmBtn.style.display = 'inline-flex';
            appState.showNotification('Photo cropped! Tap Save to apply.', 'success');
        }

        function cancelCrop() {
            const cm = document.getElementById('cropModal');
            if (cm) cm.classList.remove('show');
        }

        // Crop drag — mouse
        document.addEventListener('mousedown', function(e) {
            if (e.target.closest('#cropContainer')) {
                _cropDrag = true; _cropLastX = e.clientX; _cropLastY = e.clientY;
                e.preventDefault();
            }
        });
        document.addEventListener('mousemove', function(e) {
            if (!_cropDrag) return;
            _cropX += e.clientX - _cropLastX;
            _cropY += e.clientY - _cropLastY;
            _cropLastX = e.clientX; _cropLastY = e.clientY;
            drawCrop();
        });
        document.addEventListener('mouseup', function() { _cropDrag = false; });

        // Crop drag — touch
        document.addEventListener('touchstart', function(e) {
            const c = e.target.closest('#cropContainer');
            if (!c) return;
            if (e.touches.length === 1) {
                _cropDrag = true;
                _cropLastX = e.touches[0].clientX;
                _cropLastY = e.touches[0].clientY;
            } else if (e.touches.length === 2) {
                _cropLastDist = Math.hypot(
                    e.touches[0].clientX - e.touches[1].clientX,
                    e.touches[0].clientY - e.touches[1].clientY);
            }
            e.preventDefault();
        }, { passive: false });
        document.addEventListener('touchmove', function(e) {
            if (!e.target.closest('#cropContainer')) return;
            if (e.touches.length === 1 && _cropDrag) {
                _cropX += e.touches[0].clientX - _cropLastX;
                _cropY += e.touches[0].clientY - _cropLastY;
                _cropLastX = e.touches[0].clientX;
                _cropLastY = e.touches[0].clientY;
                drawCrop();
            } else if (e.touches.length === 2) {
                const dist = Math.hypot(
                    e.touches[0].clientX - e.touches[1].clientX,
                    e.touches[0].clientY - e.touches[1].clientY);
                const delta = (dist - _cropLastDist) * 0.005;
                _cropScale = Math.max(0.3, Math.min(5, _cropScale + delta));
                document.getElementById('cropZoom').value = _cropScale;
                _cropLastDist = dist;
                drawCrop();
            }
            e.preventDefault();
        }, { passive: false });
        document.addEventListener('touchend', function() { _cropDrag = false; });

        // Scroll to zoom on desktop
        document.addEventListener('wheel', function(e) {
            if (!e.target.closest('#cropContainer')) return;
            _cropScale = Math.max(0.3, Math.min(5, _cropScale - e.deltaY * 0.002));
            document.getElementById('cropZoom').value = _cropScale;
            drawCrop();
            e.preventDefault();
        }, { passive: false });

        function saveProfile() {
            const name       = document.getElementById('profileName')?.value?.trim() || '';
            const profession = document.getElementById('profileProfession')?.value || 'guest';
            userProfile = { name, profession, photo: userProfile.photo || null };
            try {
                localStorage.setItem('medcalc_profile', JSON.stringify(userProfile));
            } catch(e) {}
            updateAllAvatars();
            closeModal('profileModal');
            appState.showNotification('Profile saved!', 'success');
        }

        function loadProfile() {
            try {
                const saved = localStorage.getItem('medcalc_profile');
                if (saved) {
                    const p = JSON.parse(saved);
                    userProfile = { name: p.name || '', profession: p.profession || 'guest', photo: p.photo || null };
                }
            } catch(e) {}
            updateAllAvatars();
        }

        // =============================================
        // EVENT LISTENERS AND INITIALIZATION
        document.addEventListener('DOMContentLoaded', function() {

            try {
                appState.setLoading(true);
                
                loadSettings();
                loadData();
            syncFavButtons();
            const _hd = document.getElementById('homeDisclaimer'); if(_hd) _hd.style.display='flex';
                loadProfile();
                updateFavoriteButtons();
                updateHistoryDisplay();
                
                appState.setLoading(false);
                appState.showNotification('MedCalc Pro loaded successfully!', 'success');

                // ── Android / browser back button support ───────────────
                // Nav.go() pushes one browser history entry per forward step.
                // A base entry is pushed on load so back from Home fires popstate
                // once (we ignore it) then exits the app on the next press.
                // popstate simply delegates to Nav which handles overlays
                // (modals, drawers, sidebar) before popping the page stack.
                // When an overlay is closed we re-push an entry so the stack
                // depth stays correct for the next back press.

                window.history.pushState({ medcalcNav: 'base' }, '', '');

                window.addEventListener('popstate', function (e) {
                    // ── If the PDF was already closed by the in-app ← Back button,
                    // this popstate is the history.back() we triggered ourselves.
                    // Just ignore it — everything is already handled.
                    if (window._lnPdfClosedByInAppBack) {
                        window._lnPdfClosedByInAppBack = false;
                        return;
                    }

                    // ── PDF modal: lnOpenPdf() pushes ONE history entry.
                    // When the device back button is pressed, that entry is consumed.
                    // Close the PDF and do NOT re-push — the stack is already correct.
                    var pdfModal = document.getElementById('lnPdfModal');
                    if (pdfModal && pdfModal.style.display !== 'none') {
                        closeLnPdf();
                        return; // Do NOT re-push.
                    }

                    // ── All other overlays (sidebar, gPanel, drawer) do NOT push
                    // their own history entry, so we re-push after closing them
                    // to keep the browser stack in sync with the app page stack.
                    var overlayWasClosed = Nav._closeTopOverlay();
                    if (overlayWasClosed) {
                        window.history.pushState({ medcalcNav: 'overlay-closed' }, '', '');
                        return;
                    }

                    // ── Navigate the app page stack back one step.
                    Nav.back();
                });
                // ─────────────────────────────────────────────────────


                // ── Swipe-to-go-back gesture (mobile) ──────────────────
                // Detects a right swipe starting from the left edge (≤30px)
                // and triggers Nav.back() — mirrors native mobile app behaviour.
                (function() {
                    var _swipeStartX = 0;
                    var _swipeStartY = 0;
                    var _swipeActive = false;
                    var _EDGE_ZONE   = 30;   // px from left edge to start swipe
                    var _MIN_SWIPE   = 60;   // minimum horizontal distance
                    var _MAX_VEER   = 80;   // max vertical drift allowed

                    document.addEventListener('touchstart', function(e) {
                        var t = e.touches[0];
                        if (t.clientX <= _EDGE_ZONE) {
                            _swipeStartX = t.clientX;
                            _swipeStartY = t.clientY;
                            _swipeActive = true;
                        } else {
                            _swipeActive = false;
                        }
                    }, { passive: true });

                    document.addEventListener('touchend', function(e) {
                        if (!_swipeActive) return;
                        _swipeActive = false;
                        var t = e.changedTouches[0];
                        var dx = t.clientX - _swipeStartX;
                        var dy = Math.abs(t.clientY - _swipeStartY);
                        if (dx >= _MIN_SWIPE && dy <= _MAX_VEER) {
                            // Right swipe from left edge — go back
                            Nav.back();
                        }
                    }, { passive: true });
                })();
                // ───────────────────────────────────────────────────────

            } catch (error) {
                console.error('Initialization error:', error);
                appState.setLoading(false);
                appState.showNotification('App loaded with some limitations. Some features may not work properly.', 'warning');
            }
        });

        // Close modals when clicking outside
        document.addEventListener('click', function(event) {
            try {
                if (event.target.classList.contains('modal')) {
                    event.target.classList.remove('show');
                }
            } catch (error) {
                console.error('Modal close error:', error);
            }
        });

        // Keyboard shortcuts
        document.addEventListener('keydown', function(event) {
            try {
                if (event.key === 'Escape') {
                    document.querySelectorAll('.modal.show').forEach(modal => {
                        modal.classList.remove('show');
                    });
                }
                
                // Enter key on form inputs
                if (event.key === 'Enter' && event.target.type === 'number') {
                    const form = event.target.closest('.calc-form');
                    if (form) {
                        const calcButton = form.querySelector('.calculate-btn:not(:disabled)');
                        if (calcButton) {
                            calcButton.click();
                        }
                    }
                }
            } catch (error) {
                console.error('Keyboard event error:', error);
            }
        });

        // Close mobile menu when clicking outside
        document.addEventListener('click', function(event) {
            const nav = document.querySelector('.header-nav');
            const toggle = document.querySelector('.menu-toggle');
            
            if (nav && toggle && !nav.contains(event.target) && !toggle.contains(event.target)) {
                if (window.innerWidth <= 768) {
                    nav.style.display = 'none';
                    toggle.innerHTML = '☰';
                }
            }
        });


        // =============================================

        // =============================================
        // NEW CALCULATOR 1: eGFR (CKD-EPI 2021)
        // Inker LA et al. NEJM 2021 | KDIGO 2012
        // =============================================
        function validateEGFRInput() {
            const age = parseFloat(document.getElementById('egfr_age').value);
            const sex = document.getElementById('egfr_sex').value;
            const cr  = parseFloat(document.getElementById('egfr_cr').value);
            let validFields = 0;

            const ageV = document.getElementById('egfr_age_validation');
            if (ageV) {
                if (!age) { ageV.textContent = 'Please enter age'; ageV.className = 'input-validation validation-error'; }
                else if (age < 18 || age > 120) { ageV.textContent = 'Age must be 18-120 years'; ageV.className = 'input-validation validation-error'; }
                else { ageV.textContent = '✓ Age looks good'; ageV.className = 'input-validation validation-success'; validFields++; }
            }

            const sexV = document.getElementById('egfr_sex_validation');
            if (sexV) {
                if (!sex) { sexV.textContent = 'Please select sex'; sexV.className = 'input-validation validation-error'; }
                else { sexV.textContent = '✓ Sex selected'; sexV.className = 'input-validation validation-success'; validFields++; }
            }

            const crV = document.getElementById('egfr_cr_validation');
            if (crV) {
                if (!cr) { crV.textContent = 'Please enter creatinine'; crV.className = 'input-validation validation-error'; }
                else if (cr < 0.1 || cr > 30) { crV.textContent = 'Creatinine must be 0.1-30 mg/dL'; crV.className = 'input-validation validation-error'; }
                else { crV.textContent = '✓ Creatinine looks good'; crV.className = 'input-validation validation-success'; validFields++; }
            }

            const progress = document.getElementById('egfr_progress');
            if (progress) progress.style.width = `${(validFields / 3) * 100}%`;
            const btn = document.getElementById('egfr_calc_btn');
            if (btn) btn.disabled = validFields < 3;
        }

        function calculateEGFR() {
            const age = parseFloat(document.getElementById('egfr_age').value);
            const sex = document.getElementById('egfr_sex').value;
            const scr = parseFloat(document.getElementById('egfr_cr').value);

            if (!age || !sex || !scr || isNaN(age) || isNaN(scr)) {
                appState.showNotification('Please fill in all required fields', 'error');
                return;
            }
            if (age < 1 || age > 120) {
                appState.showNotification('Age must be between 1 and 120 years', 'error');
                return;
            }
            if (scr <= 0 || scr > 50) {
                appState.showNotification('Creatinine must be between 0.1 and 50 mg/dL', 'error');
                return;
            }

            appState.setLoading(true);
            setTimeout(() => {
                // CKD-EPI 2021 Race-free equation (Inker LA et al. NEJM 2021)
                const kappa = sex === 'female' ? 0.7 : 0.9;
                const alpha = sex === 'female' ? -0.241 : -0.302;
                const sexFactor = sex === 'female' ? 1.012 : 1.0;
                const ratio = scr / kappa;
                const term = ratio < 1 ? Math.pow(ratio, alpha) : Math.pow(ratio, -1.200);
                const egfr = Math.round(142 * term * Math.pow(0.9938, age) * sexFactor);

                // KDIGO 2012 CKD Staging
                let stage, stageDesc, color, management;
                if (egfr >= 90)      { stage = 'G1'; stageDesc = 'Normal or High';                  color = '#10b981'; management = 'Monitor annually. Treat underlying cause if proteinuria present.'; }
                else if (egfr >= 60) { stage = 'G2'; stageDesc = 'Mildly Decreased';                color = '#84cc16'; management = 'Monitor every 12 months. Check urine ACR and blood pressure.'; }
                else if (egfr >= 45) { stage = 'G3a'; stageDesc = 'Mildly-Moderately Decreased';   color = '#f59e0b'; management = 'Nephrology referral if progressive. Monitor every 6 months.'; }
                else if (egfr >= 30) { stage = 'G3b'; stageDesc = 'Moderately-Severely Decreased';  color = '#f97316'; management = 'Refer to nephrology. Monitor every 3-6 months. Avoid nephrotoxins.'; }
                else if (egfr >= 15) { stage = 'G4';  stageDesc = 'Severely Decreased';              color = '#ef4444'; management = 'Prepare for renal replacement therapy. Nephrology essential.'; }
                else                 { stage = 'G5';  stageDesc = 'Kidney Failure';                  color = '#dc2626'; management = 'Dialysis or transplant evaluation required urgently.'; }

                const result = `eGFR: ${egfr} mL/min/1.73m² — CKD Stage ${stage}`;
                const interpretation =
                    `Kidney Function Assessment (CKD-EPI 2021)

` +
                    `eGFR: ${egfr} mL/min/1.73m²
` +
                    `CKD Stage: ${stage} — ${stageDesc}

` +
                    `Clinical Recommendation:
${management}

` +
                    `CKD Stages Reference:
` +
                    `• G1: ≥90  — Normal or High
` +
                    `• G2: 60-89 — Mildly Decreased
` +
                    `• G3a: 45-59 — Mildly-Moderately Decreased
` +
                    `• G3b: 30-44 — Moderately-Severely Decreased
` +
                    `• G4: 15-29 — Severely Decreased
` +
                    `• G5: <15  — Kidney Failure

` +
                    `⚠️ CKD-EPI 2021 (Race-free) · KDIGO 2012 Guidelines · For clinical use only`;

                showResult('egfr_result', result, interpretation, color);
                saveCalculation('eGFR Calculator', { age, sex, creatinine: scr, egfr, stage: stage + ' ' + stageDesc }, result, interpretation);
                appState.showNotification('eGFR calculated successfully!', 'success');
                appState.setLoading(false);
            }, 500);
        }

        // =============================================
        // NEW CALCULATOR 2: CURB-65
        // Lim et al. Thorax 2003 | BTS Guidelines
        // =============================================
        function validateCURB65Input() {
            const fields = ['curb_confusion','curb_urea','curb_rr','curb_bp','curb_age'];
            let validFields = 0;

            fields.forEach(id => {
                const el  = document.getElementById(id);
                const val = document.getElementById(id + '_validation');
                if (el && val) {
                    if (el.value === '') { val.textContent = 'Please select an answer'; val.className = 'input-validation validation-error'; }
                    else { val.textContent = '✓ Answered'; val.className = 'input-validation validation-success'; validFields++; }
                }
            });

            const progress = document.getElementById('curb65_progress');
            if (progress) progress.style.width = `${(validFields / 5) * 100}%`;
            const btn = document.getElementById('curb65_calc_btn');
            if (btn) btn.disabled = validFields < 5;
        }

        function calculateCURB65() {
            const fields = ['curb_confusion','curb_urea','curb_rr','curb_bp','curb_age'];

            if (fields.some(id => document.getElementById(id).value === '')) {
                appState.showNotification('Please answer all questions', 'error');
                return;
            }

            appState.setLoading(true);
            setTimeout(() => {
                const score = fields.reduce((sum, id) => sum + parseInt(document.getElementById(id).value), 0);

                let risk, mortality, color, recommendation, admission;
                if (score <= 1) {
                    risk = 'Low Risk'; mortality = '<3%'; color = '#10b981';
                    recommendation = 'Outpatient treatment appropriate. Oral antibiotics. Follow up in 48 hours.';
                    admission = 'Home treatment recommended';
                } else if (score === 2) {
                    risk = 'Moderate Risk'; mortality = '~9%'; color = '#f59e0b';
                    recommendation = 'Consider short-stay hospital admission. IV antibiotics may be warranted. Close monitoring required.';
                    admission = 'Consider inpatient admission';
                } else {
                    risk = 'High Risk'; mortality = '15-40%'; color = '#ef4444';
                    recommendation = 'Severe CAP — hospital admission required. Consider ICU evaluation if score ≥ 4. IV antibiotics mandatory.';
                    admission = score >= 4 ? 'ICU admission recommended' : 'Hospital admission required';
                }

                const result = `CURB-65 Score: ${score}/5 — ${risk}`;
                const interpretation =
                    `CURB-65 Pneumonia Severity Score

` +
                    `Score: ${score} out of 5
` +
                    `Risk: ${risk}
` +
                    `Estimated 30-day Mortality: ${mortality}
` +
                    `Admission Decision: ${admission}

` +
                    `Recommendation:
${recommendation}

` +
                    `CURB-65 Scoring:
` +
                    `C — Confusion (new onset)
` +
                    `U — Urea >7 mmol/L
` +
                    `R — Respiratory Rate ≥30/min
` +
                    `B — BP Systolic <90 or Diastolic ≤60
` +
                    `65 — Age ≥65 years

` +
                    `⚠️ Lim et al. Thorax 2003 · British Thoracic Society · For clinical use only`;

                showResult('curb65_result', result, interpretation, color);
                saveCalculation('CURB-65 Score', { score, risk, mortality }, result, interpretation);
                appState.showNotification('CURB-65 calculated successfully!', 'success');
                appState.setLoading(false);
            }, 500);
        }

        // =============================================
        // NEW CALCULATOR 3: Wells DVT Score
        // Wells PS et al. Lancet 1997
        // =============================================
        function validateWellsInput() {
            const fields = ['wells_cancer','wells_paralysis','wells_bedridden','wells_tenderness','wells_swollen','wells_calf','wells_pitting','wells_prev','wells_alt'];
            let validFields = 0;

            fields.forEach(id => {
                const el  = document.getElementById(id);
                const val = document.getElementById(id + '_validation');
                if (el && val) {
                    if (el.value === '') { val.textContent = 'Please select an answer'; val.className = 'input-validation validation-error'; }
                    else { val.textContent = '✓ Answered'; val.className = 'input-validation validation-success'; validFields++; }
                }
            });

            const progress = document.getElementById('wells_progress');
            if (progress) progress.style.width = `${(validFields / 9) * 100}%`;
            const btn = document.getElementById('wells_calc_btn');
            if (btn) btn.disabled = validFields < 9;
        }

        function calculateWells() {
            const fields = ['wells_cancer','wells_paralysis','wells_bedridden','wells_tenderness','wells_swollen','wells_calf','wells_pitting','wells_prev','wells_alt'];

            if (fields.some(id => document.getElementById(id).value === '')) {
                appState.showNotification('Please answer all questions', 'error');
                return;
            }

            appState.setLoading(true);
            setTimeout(() => {
                const score = fields.reduce((sum, id) => sum + parseInt(document.getElementById(id).value), 0);

                let risk, probability, color, nextStep;
                if (score <= 0) {
                    risk = 'Low Probability'; probability = '~5%'; color = '#10b981';
                    nextStep = 'DVT unlikely. If D-dimer is negative — no further testing needed. If D-dimer positive — proceed to compression ultrasound.';
                } else if (score <= 2) {
                    risk = 'Moderate Probability'; probability = '~17%'; color = '#f59e0b';
                    nextStep = 'Obtain D-dimer test. If positive or unavailable — proceed directly to compression ultrasound of affected leg.';
                } else {
                    risk = 'High Probability'; probability = '~53%'; color = '#ef4444';
                    nextStep = 'High probability DVT. Proceed directly to compression ultrasound. Consider empiric anticoagulation if imaging delayed.';
                }

                const result = `Wells DVT Score: ${score} — ${risk}`;
                const interpretation =
                    `Wells DVT Pre-test Probability

` +
                    `Score: ${score}
` +
                    `Probability: ${risk}
` +
                    `DVT Prevalence: ${probability}

` +
                    `Next Step:
${nextStep}

` +
                    `Wells Scoring Criteria:
` +
                    `• Active cancer:                  +1
` +
                    `• Paralysis/plaster cast:         +1
` +
                    `• Bedridden >3d/major surgery:    +1
` +
                    `• Localised tenderness:           +1
` +
                    `• Entire leg swollen:             +1
` +
                    `• Calf swelling >3cm:             +1
` +
                    `• Pitting oedema:                 +1
` +
                    `• Previous DVT:                   +1
` +
                    `• Alternative diagnosis likely:   -2

` +
                    `⚠️ Wells PS et al. Lancet 1997 · For clinical use only`;

                showResult('wells_result', result, interpretation, color);
                saveCalculation('Wells DVT Score', { score, risk, probability }, result, interpretation);
                appState.showNotification('Wells score calculated successfully!', 'success');
                appState.setLoading(false);
            }, 500);
        }

        // =============================================
        // NEW CALCULATOR 4: CHA2DS2-VASc
        // Lip GY et al. Chest 2010 | ACC/AHA 2019 | ESC 2020
        // =============================================
        function validateCHADSInput() {
            const fields = ['chads_hf','chads_htn','chads_age75','chads_dm','chads_stroke','chads_vasc','chads_age65','chads_female'];
            let validFields = 0;

            fields.forEach(id => {
                const el  = document.getElementById(id);
                const val = document.getElementById(id + '_validation');
                if (el && val) {
                    if (el.value === '') { val.textContent = 'Please select an answer'; val.className = 'input-validation validation-error'; }
                    else { val.textContent = '✓ Answered'; val.className = 'input-validation validation-success'; validFields++; }
                }
            });

            const progress = document.getElementById('chads_progress');
            if (progress) progress.style.width = `${(validFields / 8) * 100}%`;
            const btn = document.getElementById('chads_calc_btn');
            if (btn) btn.disabled = validFields < 8;
        }

        function calculateCHADS() {
            const fields = ['chads_hf','chads_htn','chads_age75','chads_dm','chads_stroke','chads_vasc','chads_age65','chads_female'];

            if (fields.some(id => document.getElementById(id).value === '')) {
                appState.showNotification('Please answer all questions', 'error');
                return;
            }

            appState.setLoading(true);
            setTimeout(() => {
                const score = fields.reduce((sum, id) => sum + parseInt(document.getElementById(id).value), 0);
                const isFemale = parseInt(document.getElementById('chads_female').value) === 1;
                // Effective score excluding female sex modifier for treatment decision
                const effectiveScore = isFemale ? score - 1 : score;

                // Annual stroke risk table (Lip et al. 2010)
                const riskTable = [0, 1.3, 2.2, 3.2, 4.0, 6.7, 9.8, 9.6, 6.7, 15.2];
                const annualRisk = riskTable[Math.min(score, 9)] || 15.2;

                let recommendation, color;
                if (effectiveScore <= 0) {
                    recommendation = 'No antithrombotic therapy recommended. Low stroke risk.';
                    color = '#10b981';
                } else if (effectiveScore === 1) {
                    recommendation = 'Consider oral anticoagulation (OAC). Assess bleeding risk with HAS-BLED score before prescribing.';
                    color = '#f59e0b';
                } else {
                    recommendation = 'Oral anticoagulation recommended. DOAC preferred over Warfarin (VKA) per ESC 2020 and ACC/AHA 2019 guidelines.';
                    color = '#ef4444';
                }

                const result = `CHA₂DS₂-VASc Score: ${score}/9 — Annual Stroke Risk: ${annualRisk}%`;
                const interpretation =
                    `CHA₂DS₂-VASc Stroke Risk Assessment

` +
                    `Total Score: ${score} out of 9
` +
                    `Annual Stroke Risk: ${annualRisk}%

` +
                    `ACC/AHA 2019 Recommendation:
${recommendation}

` +
                    `Scoring Criteria:
` +
                    `C — Congestive Heart Failure:     +1
` +
                    `H — Hypertension:                 +1
` +
                    `A2 — Age ≥75:                     +2
` +
                    `D — Diabetes Mellitus:            +1
` +
                    `S2 — Stroke/TIA history:          +2
` +
                    `V — Vascular disease:             +1
` +
                    `A — Age 65-74:                    +1
` +
                    `Sc — Sex category (Female):       +1

` +
                    `⚠️ Lip GY et al. Chest 2010 · ACC/AHA 2019 · ESC 2020 · For clinical use only`;

                showResult('chads_result', result, interpretation, color);
                saveCalculation('CHA2DS2-VASc Score', { score, annualStrokeRisk: annualRisk + '%' }, result, interpretation);
                appState.showNotification('CHA₂DS₂-VASc calculated successfully!', 'success');
                appState.setLoading(false);
            }, 500);
        }

        // =============================================
        // NEW CALCULATOR 5: QTc Interval
        // Bazett HC. Heart 1920 | Fridericia LS. 1920
        // =============================================
        function validateQTCInput() {
            const qt  = parseFloat(document.getElementById('qtc_qt').value);
            const hr  = parseFloat(document.getElementById('qtc_hr').value);
            const sex = document.getElementById('qtc_sex').value;
            let validFields = 0;

            const qtV = document.getElementById('qtc_qt_validation');
            if (qtV) {
                if (!qt) { qtV.textContent = 'Please enter QT interval'; qtV.className = 'input-validation validation-error'; }
                else if (qt < 200 || qt > 700) { qtV.textContent = 'QT interval must be 200-700 ms'; qtV.className = 'input-validation validation-error'; }
                else { qtV.textContent = '✓ QT interval looks good'; qtV.className = 'input-validation validation-success'; validFields++; }
            }

            const hrV = document.getElementById('qtc_hr_validation');
            if (hrV) {
                if (!hr) { hrV.textContent = 'Please enter heart rate'; hrV.className = 'input-validation validation-error'; }
                else if (hr < 20 || hr > 300) { hrV.textContent = 'Heart rate must be 20-300 bpm'; hrV.className = 'input-validation validation-error'; }
                else { hrV.textContent = '✓ Heart rate looks good'; hrV.className = 'input-validation validation-success'; validFields++; }
            }

            const sexV = document.getElementById('qtc_sex_validation');
            if (sexV) {
                if (!sex) { sexV.textContent = 'Please select sex'; sexV.className = 'input-validation validation-error'; }
                else { sexV.textContent = '✓ Sex selected'; sexV.className = 'input-validation validation-success'; validFields++; }
            }

            const progress = document.getElementById('qtc_progress');
            if (progress) progress.style.width = `${(validFields / 3) * 100}%`;
            const btn = document.getElementById('qtc_calc_btn');
            if (btn) btn.disabled = validFields < 3;
        }

        function calculateQTC() {
            const qt  = parseFloat(document.getElementById('qtc_qt').value);
            const hr  = parseFloat(document.getElementById('qtc_hr').value);
            const sex = document.getElementById('qtc_sex').value;

            if (!qt || !hr || !sex || isNaN(qt) || isNaN(hr)) {
                appState.showNotification('Please fill in all required fields', 'error');
                return;
            }
            if (hr < 20 || hr > 300) {
                appState.showNotification('Heart rate must be between 20 and 300 bpm', 'error');
                return;
            }
            if (qt < 100 || qt > 800) {
                appState.showNotification('QT interval must be between 100 and 800 ms', 'error');
                return;
            }

            appState.setLoading(true);
            setTimeout(() => {
                const rr = 60000 / hr; // RR interval in ms — hr>0 guaranteed by check above
                const qtcBazett     = Math.round(qt / Math.sqrt(rr / 1000));
                const qtcFridericia = Math.round(qt / Math.pow(rr / 1000, 1/3));
                const upperLimit    = sex === 'female' ? 460 : 450;

                let interpretation_text, color;
                if (qtcBazett <= upperLimit) {
                    interpretation_text = 'Normal QTc — No immediate action required.';
                    color = '#10b981';
                } else if (qtcBazett <= 500) {
                    interpretation_text = 'Borderline Prolonged QTc — Review QT-prolonging medications. Correct electrolytes (K⁺, Mg²⁺). Repeat ECG and monitor.';
                    color = '#f59e0b';
                } else {
                    interpretation_text = 'Prolonged QTc — High Torsades de Pointes (TdP) risk. Review and stop QT-prolonging drugs. Correct electrolytes urgently. Cardiology consult recommended.';
                    color = '#ef4444';
                }

                if (!isFinite(qtcBazett) || !isFinite(qtcFridericia) || isNaN(qtcBazett)) {
                    appState.showNotification('Calculation error — please check inputs', 'error');
                    appState.setLoading(false);
                    return;
                }
                const result = `QTc (Bazett): ${qtcBazett} ms | QTc (Fridericia): ${qtcFridericia} ms`;
                const interpretation =
                    `QTc Interval Calculation

` +
                    `Input: QT = ${qt} ms, HR = ${hr} bpm, RR = ${Math.round(rr)} ms

` +
                    `Results:
` +
                    `• Bazett QTc:     ${qtcBazett} ms  (QT / √RR)
` +
                    `• Fridericia QTc: ${qtcFridericia} ms  (QT / ∛RR)

` +
                    `Normal Upper Limit (${sex}): ${upperLimit} ms

` +
                    `Interpretation: ${interpretation_text}

` +
                    `QTc Reference Ranges:
` +
                    `• Normal: Male ≤450ms, Female ≤460ms
` +
                    `• Borderline: 451-500ms (male), 461-500ms (female)
` +
                    `• Prolonged: >500ms (high TdP risk)

` +
                    `⚠️ Bazett 1920 · Fridericia 1920 · AHA/ACC thresholds · For clinical use only`;

                showResult('qtc_result', result, interpretation, color);
                saveCalculation('QTc Calculator', { qt, heartRate: hr, sex, bazett: qtcBazett, fridericia: qtcFridericia }, result, interpretation);
                appState.showNotification('QTc calculated successfully!', 'success');
                appState.setLoading(false);
            }, 500);
        }

        // =============================================
        // NEW CALCULATOR 6: Ideal Body Weight
        // Devine BJ. Drug Intel Clin Pharm 1974
        // =============================================
        function validateIBWInput() {
            const height = parseFloat(document.getElementById('ibw_height').value);
            const weight = parseFloat(document.getElementById('ibw_weight').value);
            const sex    = document.getElementById('ibw_sex').value;
            let validFields = 0;

            const hV = document.getElementById('ibw_height_validation');
            if (hV) {
                if (!height) { hV.textContent = 'Please enter height'; hV.className = 'input-validation validation-error'; }
                else if (height < 100 || height > 250) { hV.textContent = 'Height must be 100-250 cm'; hV.className = 'input-validation validation-error'; }
                else { hV.textContent = '✓ Height looks good'; hV.className = 'input-validation validation-success'; validFields++; }
            }

            const wV = document.getElementById('ibw_weight_validation');
            if (wV) {
                if (!weight) { wV.textContent = 'Please enter actual body weight'; wV.className = 'input-validation validation-error'; }
                else if (weight < 10 || weight > 300) { wV.textContent = 'Weight must be 10-300 kg'; wV.className = 'input-validation validation-error'; }
                else { wV.textContent = '✓ Weight looks good'; wV.className = 'input-validation validation-success'; validFields++; }
            }

            const sV = document.getElementById('ibw_sex_validation');
            if (sV) {
                if (!sex) { sV.textContent = 'Please select sex'; sV.className = 'input-validation validation-error'; }
                else { sV.textContent = '✓ Sex selected'; sV.className = 'input-validation validation-success'; validFields++; }
            }

            const progress = document.getElementById('ibw_progress');
            if (progress) progress.style.width = `${(validFields / 3) * 100}%`;
            const btn = document.getElementById('ibw_calc_btn');
            if (btn) btn.disabled = validFields < 3;
        }

        function calculateIBW() {
            const hcm    = parseFloat(document.getElementById('ibw_height').value);
            const abw    = parseFloat(document.getElementById('ibw_weight').value);
            const sex    = document.getElementById('ibw_sex').value;

            if (!hcm || !abw || !sex) {
                appState.showNotification('Please fill in all required fields', 'error');
                return;
            }

            appState.setLoading(true);
            setTimeout(() => {
                // Devine formula (1974) — height in inches
                const hIn    = hcm / 2.54;
                const hOver60 = Math.max(0, hIn - 60);
                const ibw    = sex === 'male' ? 50 + 2.3 * hOver60 : 45.5 + 2.3 * hOver60;
                // Adjusted Body Weight (for obese: ABW > 130% IBW)
                const adjbw  = ibw + 0.4 * (abw - ibw);
                const ibwR   = Math.round(ibw * 10) / 10;
                const adjbwR = Math.round(adjbw * 10) / 10;
                const pctDiff = Math.round(((abw - ibw) / ibw) * 100);
                const isObese = abw > ibw * 1.3;

                let dosingNote, color;
                if (isObese) {
                    dosingNote = `Patient is obese (>${Math.round(ibw * 1.3)} kg = 130% IBW). Use Adjusted Body Weight (${adjbwR} kg) for aminoglycosides, vancomycin, and ventilator tidal volumes.`;
                    color = '#f59e0b';
                } else {
                    dosingNote = `Actual body weight is within normal range of IBW. Use Actual Body Weight (${abw} kg) for standard drug dosing.`;
                    color = '#10b981';
                }

                const result = `IBW: ${ibwR} kg | Adjusted BW: ${adjbwR} kg`;
                const interpretation =
                    `Ideal Body Weight Calculation (Devine 1974)

` +
                    `Input: Height = ${hcm} cm, Actual Weight = ${abw} kg, Sex = ${sex}

` +
                    `Results:
` +
                    `• Ideal Body Weight (IBW):   ${ibwR} kg
` +
                    `• Adjusted Body Weight:      ${adjbwR} kg
` +
                    `• Actual Body Weight (ABW):  ${abw} kg
` +
                    `• % Difference from IBW:     ${pctDiff > 0 ? '+' : ''}${pctDiff}%

` +
                    `Dosing Recommendation:
${dosingNote}

` +
                    `Devine Formula:
` +
                    `• Male:   IBW = 50 + 2.3 × (height_in - 60)
` +
                    `• Female: IBW = 45.5 + 2.3 × (height_in - 60)
` +
                    `• AdjBW = IBW + 0.4 × (ABW - IBW)

` +
                    `⚠️ Devine 1974 · For clinical use only · Always verify with pharmacist`;

                showResult('ibw_result', result, interpretation, color);
                saveCalculation('Ideal Body Weight', { height: hcm, actualWeight: abw, sex, ibw: ibwR, adjustedBW: adjbwR }, result, interpretation);
                appState.showNotification('IBW calculated successfully!', 'success');
                appState.setLoading(false);
            }, 500);
        }

        // =============================================
        // NEW CALCULATOR 7: Blood Pressure Classifier
        // Whelton PK et al. JACC 2018 | ACC/AHA 2017
        // =============================================
        function validateBPClassInput() {
            const sys = parseFloat(document.getElementById('bpclass_sys').value);
            const dia = parseFloat(document.getElementById('bpclass_dia').value);
            let validFields = 0;

            const sV = document.getElementById('bpclass_sys_validation');
            if (sV) {
                if (!sys) { sV.textContent = 'Please enter systolic BP'; sV.className = 'input-validation validation-error'; }
                else if (sys < 60 || sys > 300) { sV.textContent = 'Systolic BP must be 60-300 mmHg'; sV.className = 'input-validation validation-error'; }
                else { sV.textContent = '✓ Systolic BP looks good'; sV.className = 'input-validation validation-success'; validFields++; }
            }

            const dV = document.getElementById('bpclass_dia_validation');
            if (dV) {
                if (!dia) { dV.textContent = 'Please enter diastolic BP'; dV.className = 'input-validation validation-error'; }
                else if (dia < 30 || dia > 200) { dV.textContent = 'Diastolic BP must be 30-200 mmHg'; dV.className = 'input-validation validation-error'; }
                else { dV.textContent = '✓ Diastolic BP looks good'; dV.className = 'input-validation validation-success'; validFields++; }
            }

            const progress = document.getElementById('bpclass_progress');
            if (progress) progress.style.width = `${(validFields / 2) * 100}%`;
            const btn = document.getElementById('bpclass_calc_btn');
            if (btn) btn.disabled = validFields < 2;
        }

        function calculateBPClass() {
            const sys = parseFloat(document.getElementById('bpclass_sys').value);
            const dia = parseFloat(document.getElementById('bpclass_dia').value);

            if (!sys || !dia) {
                appState.showNotification('Please fill in all required fields', 'error');
                return;
            }

            appState.setLoading(true);
            setTimeout(() => {
                const map = Math.round(dia + (sys - dia) / 3);
                const pp  = sys - dia;

                let category, color, recommendation;
                if (sys < 120 && dia < 80) {
                    category = 'Normal'; color = '#10b981';
                    recommendation = 'Maintain healthy lifestyle. Healthy diet, regular exercise, no smoking. Recheck annually.';
                } else if (sys < 130 && dia < 80) {
                    category = 'Elevated'; color = '#84cc16';
                    recommendation = 'Lifestyle modifications recommended. Weight loss if overweight, reduce sodium, increase exercise. Recheck in 3-6 months.';
                } else if (sys < 140 && dia < 90) {
                    category = 'Stage 1 Hypertension'; color = '#f59e0b';
                    recommendation = 'Calculate 10-year CVD risk (AHA/ACC Pooled Cohort Equations). Lifestyle changes mandatory. Antihypertensives if high CVD risk. Recheck in 1 month.';
                } else if (sys < 180 && dia < 120) {
                    category = 'Stage 2 Hypertension'; color = '#f97316';
                    recommendation = 'Antihypertensive therapy required. 2-drug combination often needed. Lifestyle changes. Refer to physician. Recheck in 1 month after starting treatment.';
                } else if (sys >= 180 || dia >= 120) {
                    category = sys >= 180 && dia >= 120 ? 'Hypertensive Crisis' : 'Hypertensive Urgency/Emergency';
                    color = '#ef4444';
                    recommendation = 'URGENT — Assess for end-organ damage (chest pain, dyspnoea, neurological symptoms). Seek immediate medical attention. IV antihypertensives may be required.';
                }

                const result = `${sys}/${dia} mmHg — ${category}`;
                const interpretation =
                    `Blood Pressure Classification (ACC/AHA 2017)

` +
                    `Reading: ${sys}/${dia} mmHg
` +
                    `Category: ${category}
` +
                    `Mean Arterial Pressure (MAP): ${map} mmHg
` +
                    `Pulse Pressure: ${pp} mmHg

` +
                    `Recommendation:
${recommendation}

` +
                    `ACC/AHA 2017 Classification:
` +
                    `• Normal:               <120/<80 mmHg
` +
                    `• Elevated:             120-129/<80 mmHg
` +
                    `• Stage 1 HTN:          130-139 or 80-89 mmHg
` +
                    `• Stage 2 HTN:          ≥140 or ≥90 mmHg
` +
                    `• Hypertensive Crisis:  >180 and/or >120 mmHg

` +
                    `⚠️ Whelton PK et al. JACC 2018 · ACC/AHA 2017 Guideline · For clinical use only`;

                showResult('bpclass_result', result, interpretation, color);
                saveCalculation('Blood Pressure Classifier', { systolic: sys, diastolic: dia, category, map }, result, interpretation);
                appState.showNotification('Blood pressure classified successfully!', 'success');
                appState.setLoading(false);
            }, 500);
        }

        // =============================================
        // NEW CALCULATOR 8: Opioid Conversion (MME)
        // CDC 2022 | Dowell et al. MMWR 2022
        // =============================================
        const OPIOID_MME = {
            morphine_oral:      { factor: 1,    name: 'Morphine (oral)',        unit: 'mg' },
            morphine_iv:        { factor: 3,    name: 'Morphine (IV/SC)',       unit: 'mg' },
            oxycodone:          { factor: 1.5,  name: 'Oxycodone (oral)',       unit: 'mg' },
            hydrocodone:        { factor: 1,    name: 'Hydrocodone (oral)',     unit: 'mg' },
            codeine:            { factor: 0.15, name: 'Codeine (oral)',         unit: 'mg' },
            tramadol:           { factor: 0.1,  name: 'Tramadol (oral)',        unit: 'mg' },
            fentanyl_patch:     { factor: 2.4,  name: 'Fentanyl patch',        unit: 'mcg/hr' },
            hydromorphone_oral: { factor: 4,    name: 'Hydromorphone (oral)',   unit: 'mg' },
            hydromorphone_iv:   { factor: 20,   name: 'Hydromorphone (IV)',     unit: 'mg' },
            tapentadol:         { factor: 0.4,  name: 'Tapentadol (oral)',      unit: 'mg' },
        };

        function validateOpioidInput() {
            const from = document.getElementById('opioid_from').value;
            const dose = parseFloat(document.getElementById('opioid_dose').value);
            const to   = document.getElementById('opioid_to').value;
            let validFields = 0;

            const fV = document.getElementById('opioid_from_validation');
            if (fV) {
                if (!from) { fV.textContent = 'Please select current opioid'; fV.className = 'input-validation validation-error'; }
                else { fV.textContent = '✓ Opioid selected'; fV.className = 'input-validation validation-success'; validFields++; }
            }

            const dV = document.getElementById('opioid_dose_validation');
            if (dV) {
                if (!dose || dose <= 0) { dV.textContent = 'Please enter a valid daily dose'; dV.className = 'input-validation validation-error'; }
                else { dV.textContent = '✓ Dose looks good'; dV.className = 'input-validation validation-success'; validFields++; }
            }

            const tV = document.getElementById('opioid_to_validation');
            if (tV) {
                if (!to) { tV.textContent = 'Please select target opioid'; tV.className = 'input-validation validation-error'; }
                else { tV.textContent = '✓ Target opioid selected'; tV.className = 'input-validation validation-success'; validFields++; }
            }

            const progress = document.getElementById('opioid_progress');
            if (progress) progress.style.width = `${(validFields / 3) * 100}%`;
            const btn = document.getElementById('opioid_calc_btn');
            if (btn) btn.disabled = validFields < 3;
        }

        function calculateOpioid() {
            const from = document.getElementById('opioid_from').value;
            const dose = parseFloat(document.getElementById('opioid_dose').value);
            const to   = document.getElementById('opioid_to').value;

            if (!from || !dose || !to) {
                appState.showNotification('Please fill in all required fields', 'error');
                return;
            }

            appState.setLoading(true);
            setTimeout(() => {
                const fromDrug   = OPIOID_MME[from];
                const toDrug     = OPIOID_MME[to];
                const totalMME   = dose * fromDrug.factor;
                const rawTarget  = totalMME / toDrug.factor;
                // CDC 2022: apply 25-50% dose reduction for incomplete cross-tolerance
                const safeTarget = Math.round(rawTarget * 0.75 * 10) / 10;
                const rawR       = Math.round(rawTarget * 10) / 10;
                const mmeR       = Math.round(totalMME * 10) / 10;

                let riskLevel, color;
                if      (totalMME < 50)  { riskLevel = 'Low MME (<50)';           color = '#10b981'; }
                else if (totalMME < 90)  { riskLevel = 'Moderate MME (50-89)';    color = '#f59e0b'; }
                else if (totalMME < 200) { riskLevel = 'High MME (90-199)';       color = '#f97316'; }
                else                     { riskLevel = 'Very High MME (≥200)';    color = '#ef4444'; }

                const result = `${fromDrug.name} ${dose}${fromDrug.unit}/day → ${toDrug.name} ${safeTarget}${toDrug.unit}/day`;
                const interpretation =
                    `Opioid Conversion Calculator (CDC 2022)

` +
                    `Conversion:
` +
                    `From: ${fromDrug.name} — ${dose} ${fromDrug.unit}/day
` +
                    `To:   ${toDrug.name}

` +
                    `Results:
` +
                    `• Total Daily MME:               ${mmeR} mg morphine equivalent
` +
                    `• Equianalgesic dose (raw):      ${rawR} ${toDrug.unit}/day
` +
                    `• Safe starting dose (−25%):     ${safeTarget} ${toDrug.unit}/day
` +
                    `• MME Risk Level:                ${riskLevel}

` +
                    `⚠️ SAFETY NOTES:
` +
                    `• Always apply 25-50% dose reduction when rotating opioids
` +
                    `• Incomplete cross-tolerance means the equianalgesic dose overestimates effect
` +
                    `• Titrate carefully and monitor patient response
` +
                    `• CDC recommends avoiding doses ≥90 MME/day without specialist review
` +
                    `• Always verify with a clinical pharmacist before prescribing

` +
                    `⚠️ CDC 2022 MME Factors · Dowell et al. MMWR 2022 · For clinical use only`;

                showResult('opioid_result', result, interpretation, color);
                saveCalculation('Opioid Conversion', { from: fromDrug.name, dose, dailyMME: mmeR, to: toDrug.name, safeStartingDose: safeTarget + ' ' + toDrug.unit }, result, interpretation);
                appState.showNotification('Opioid conversion calculated successfully!', 'success');
                appState.setLoading(false);
            }, 500);
        }

        // Global error handler
        window.addEventListener('error', function(event) {
            console.error('Global error:', event.error);
            appState.showNotification('An unexpected error occurred. Please refresh the page if problems persist.', 'error');
        });

        // Global unhandled promise rejection handler
        window.addEventListener('unhandledrejection', function(event) {
            console.error('Unhandled promise rejection:', event.reason);
            appState.showNotification('A background operation failed. The app should continue to work normally.', 'warning');
        });

        // ── Calculator Search ─────────────────────────────────────────────────
        const CALC_INDEX = [
            {
                id:'apgar', name:'APGAR Score', icon:'👶', cat:'Medical',
                keywords:'apgar newborn birth infant neonatal score appearance pulse grimace activity respiration resuscitation asphyxia delivery labour labor prematurity low birth weight hypoxia cyanosis bradycardia'
            },
            {
                id:'bpclass', name:'Blood Pressure Classifier', icon:'🩺', cat:'Medical',
                keywords:'blood pressure bp hypertension hypotension classification systolic diastolic acc aha stage 1 stage 2 elevated normal cardiovascular risk antihypertensive amlodipine lisinopril ramipril atenolol stroke heart attack myocardial infarction mi renal disease resistant hypertension white coat secondary hypertension kidney diabetes preeclampsia'
            },
            {
                id:'bmi', name:'BMI Calculator', icon:'⚖️', cat:'Lifestyle',
                keywords:'bmi body mass index weight height overweight obese obesity underweight normal adiposity metabolic syndrome insulin resistance type 2 diabetes fatty liver sleep apnea cardiovascular risk bariatric surgery weight management'
            },
            {
                id:'bodyfat', name:'Body Fat %', icon:'📊', cat:'Lifestyle',
                keywords:'body fat percentage navy method adipose tissue composition obesity overweight fitness lean mass muscle waist circumference neck abdomen hip metabolic health'
            },
            {
                id:'bsa', name:'Body Surface Area', icon:'📏', cat:'Medical',
                keywords:'bsa body surface area mosteller dubois haycock chemotherapy chemo drug dosing oncology cancer burn surface area cardiac index burns skin'
            },
            {
                id:'calories', name:'Calorie Calculator', icon:'🔥', cat:'Lifestyle',
                keywords:'calorie tdee bmr mifflin harris benedict energy intake diet weight loss obesity nutrition malnutrition anorexia bulimia eating disorder metabolic rate activity level deficit surplus'
            },
            {
                id:'chadsvasc', name:'CHA2DS2-VASc', icon:'❤️', cat:'Medical',
                keywords:'chadsvasc atrial fibrillation af afib stroke risk anticoagulation warfarin apixaban rivaroxaban dabigatran heart failure hypertension diabetes age sex vascular disease tia transient ischaemic attack thromboembolism cardiology arrhythmia flutter'
            },
            {
                id:'curb65', name:'CURB-65 Score', icon:'🫁', cat:'Medical',
                keywords:'curb65 pneumonia cap community acquired pneumonia severity confusion urea respiratory rate blood pressure age bts admission hospital outpatient antibiotic treatment chest infection lower respiratory tract infection lrti'
            },
            {
                id:'dosage', name:'Drug Dosage', icon:'💊', cat:'Medical',
                keywords:'drug dosage medication dose weight based mg kg prescribing antibiotic paracetamol amoxicillin ibuprofen gentamicin vancomycin renal hepatic dose adjustment pharmacology'
            },
            {
                id:'egfr', name:'eGFR Kidney Function', icon:'🫘', cat:'Medical',
                keywords:'egfr kidney function ckd chronic kidney disease creatinine renal glomerular filtration ckd-epi nephrology dialysis transplant proteinuria diabetes diabetic nephropathy hypertension renal failure acute kidney injury aki renal dosing metformin nsaid contrast nephrotoxin uremia azotemia electrolyte'
            },
            {
                id:'gcs', name:'Glasgow Coma Scale', icon:'🧠', cat:'Medical',
                keywords:'gcs glasgow coma scale consciousness eye verbal motor trauma head injury tbi traumatic brain injury stroke intracranial bleed haemorrhage hemorrhage seizure meningitis encephalitis altered mental status confusion lethargy stupor coma unresponsive icu neurology neurosurgery'
            },
            {
                id:'ibw', name:'Ideal Body Weight', icon:'🎯', cat:'Medical',
                keywords:'ibw ideal body weight devine adjusted abw ventilator tidal volume dosing obesity obese drug dose renal dose creatinine clearance nutrition enteral parenteral icu critical care mechanical ventilation lung protective'
            },
            {
                id:'ivdrip', name:'IV Drip Rate', icon:'💉', cat:'Medical',
                keywords:'iv drip rate infusion drop factor gtts ml per hour intravenous sepsis dehydration fluid resuscitation blood transfusion saline dextrose ringer lactate antibiotic infusion critical care icu nursing'
            },
            {
                id:'menstruation', name:'Menstruation Tracker', icon:'🌸', cat:'Lifestyle',
                keywords:'menstruation period cycle ovulation fertile days menstrual tracker pcos polycystic ovary syndrome endometriosis irregular period amenorrhoea dysmenorrhea pregnancy planning fertility conception hormonal contraception menopause gynaecology obstetrics'
            },
            {
                id:'opioid', name:'Opioid Conversion MME', icon:'💉', cat:'Medical',
                keywords:'opioid mme morphine milligram equivalent conversion codeine tramadol fentanyl oxycodone hydromorphone buprenorphine methadone naloxone rotation cancer pain chronic pain palliative care addiction dependence overdose cdc prescribing analgesia pain management'
            },
            {
                id:'pediatric', name:'Pediatric Dosage', icon:'👦', cat:'Medical',
                keywords:'pediatric paediatric child dose mg kg weight clark young fried bsa infant toddler child fever paracetamol ibuprofen amoxicillin antibiotic neonatal prescription weight based dosing children age'
            },
            {
                id:'qtc', name:'QTc Interval', icon:'📈', cat:'Medical',
                keywords:'qtc qt interval bazett fridericia prolonged ecg arrhythmia torsades de pointes tdp long qt syndrome lqts drug induced qt prolongation antipsychotic antidepressant antibiotic azithromycin haloperidol amiodarone sotalol electrolyte hypokalaemia hypomagnesaemia hypokalemia hypomagnesemia cardiology syncope sudden cardiac death'
            },
            {
                id:'wells', name:'Wells DVT Score', icon:'🦵', cat:'Medical',
                keywords:'wells dvt deep vein thrombosis clot leg swelling d-dimer venous thromboembolism vte pulmonary embolism pe anticoagulation warfarin heparin rivaroxaban apixaban leg pain calf swelling immobility surgery cancer thrombosis coagulation'
            },
        ];

        // ── Disease / condition tag map — maps search terms to calc IDs ──────
        const CONDITION_MAP = [
            { terms:['hypertension','high blood pressure','htn','high bp','elevated bp','systolic','diastolic','stage 1','stage 2','antihypertensive'], ids:['bpclass','egfr','chadsvasc','ibw'] },
            { terms:['heart failure','cardiac failure','chf','hf','ejection fraction','cardiomyopathy'], ids:['chadsvasc','qtc','bpclass','ibw'] },
            { terms:['atrial fibrillation','afib','af ','a fib','flutter','arrhythmia'], ids:['chadsvasc','qtc','bpclass'] },
            { terms:['stroke','tia','transient ischaemic','transient ischemic','cerebrovascular'], ids:['chadsvasc','bpclass','gcs'] },
            { terms:['diabetes','diabetic','type 2','type 1','insulin','hyperglycemia','hyperglycaemia','hba1c'], ids:['bpclass','egfr','bmi','bodyfat','calories'] },
            { terms:['kidney','renal','nephrology','ckd','creatinine','dialysis','proteinuria','nephritis','nephropathy'], ids:['egfr','bpclass','ibw','dosage'] },
            { terms:['obesity','obese','overweight','weight loss','bariatric'], ids:['bmi','bodyfat','calories','ibw'] },
            { terms:['pneumonia','chest infection','lrti','lower respiratory','cap','community acquired'], ids:['curb65'] },
            { terms:['dvt','thrombosis','clot','embolism','pe ','pulmonary embolism','vte'], ids:['wells','chadsvasc'] },
            { terms:['pain','analgesic','analgesia','morphine','opioid','codeine','fentanyl','palliative','cancer pain'], ids:['opioid','dosage'] },
            { terms:['newborn','neonatal','neonate','birth','labour','labor','delivery','apgar'], ids:['apgar','pediatric'] },
            { terms:['child','children','infant','toddler','paediatric','pediatric'], ids:['pediatric','apgar','bsa'] },
            { terms:['trauma','head injury','tbi','brain injury','unconscious','coma','consciousness'], ids:['gcs','ibw'] },
            { terms:['ecg','qt','arrhythmia','torsades','syncope','cardiac arrest','sudden death'], ids:['qtc','chadsvasc','bpclass'] },
            { terms:['infusion','iv ','intravenous','fluid','drip','saline','blood transfusion','resuscitation'], ids:['ivdrip','dosage'] },
            { terms:['cancer','oncology','chemo','chemotherapy','tumour','tumor'], ids:['bsa','opioid','ibw','dosage'] },
            { terms:['fertility','pregnant','pregnancy','ovulation','period','menstrual','pcos'], ids:['menstruation','bmi'] },
            { terms:['ventilator','icu','critical care','mechanical ventilation','intubation','sedation'], ids:['gcs','ibw','ivdrip','dosage'] },
            { terms:['burn','burns','skin area'], ids:['bsa'] },
            { terms:['nutrition','malnutrition','enteral','parenteral','tpn'], ids:['calories','ibw','bmi'] },
            { terms:['drug','medication','prescription','pharmacology','antibiotic'], ids:['dosage','pediatric','opioid','ibw'] },
        ];

        // ══════════════════════════════════════════════════════
        // MEDICAL UNIT CONVERTER
        // ══════════════════════════════════════════════════════
        const UC_CONFIG = {
            glucose:     { a:'mg/dL', b:'mmol/L', factor:0.05551, note:'Normal fasting: 70–99 mg/dL | 3.9–5.5 mmol/L',
                           chips:[{v:70,u:'mg/dL'},{v:99,u:'mg/dL'},{v:126,u:'mg/dL'},{v:200,u:'mg/dL'}] },
            creatinine:  { a:'mg/dL', b:'µmol/L', factor:88.42,  note:'Normal: M 0.74–1.35 mg/dL | F 0.59–1.04 mg/dL',
                           chips:[{v:1.0,u:'mg/dL'},{v:1.5,u:'mg/dL'},{v:2.0,u:'mg/dL'}] },
            cholesterol: { a:'mg/dL', b:'mmol/L', factor:0.02586, note:'Desirable total: <200 mg/dL | <5.18 mmol/L',
                           chips:[{v:200,u:'mg/dL'},{v:240,u:'mg/dL'},{v:3.0,u:'mmol/L'}] },
            hemoglobin:  { a:'g/dL',  b:'g/L',    factor:10,     note:'Normal: M 13.5–17.5 g/dL | F 12.0–15.5 g/dL',
                           chips:[{v:12,u:'g/dL'},{v:14,u:'g/dL'},{v:7,u:'g/dL'}] },
            bilirubin:   { a:'mg/dL', b:'µmol/L', factor:17.1,   note:'Normal total: 0.2–1.2 mg/dL | 3.4–20.5 µmol/L',
                           chips:[{v:1.0,u:'mg/dL'},{v:2.0,u:'mg/dL'},{v:3.0,u:'mg/dL'}] },
            urea:        { a:'mg/dL', b:'mmol/L', factor:0.357,  note:'BUN normal: 7–20 mg/dL | 2.5–7.1 mmol/L',
                           chips:[{v:10,u:'mg/dL'},{v:20,u:'mg/dL'},{v:50,u:'mg/dL'}] },
            sodium:      { a:'mEq/L', b:'mmol/L', factor:1,      note:'Normal: 135–145 mEq/L = mmol/L',
                           chips:[{v:135,u:'mEq/L'},{v:140,u:'mEq/L'},{v:145,u:'mEq/L'}] },
            weight:      { a:'kg',    b:'lbs',    factor:2.20462, note:'1 kg = 2.205 lbs',
                           chips:[{v:50,u:'kg'},{v:70,u:'kg'},{v:100,u:'kg'},{v:154,u:'lbs'}] },
            height:      { a:'cm',    b:'in',     factor:0.3937,  note:'1 cm = 0.394 in | 1 ft = 30.48 cm',
                           chips:[{v:160,u:'cm'},{v:170,u:'cm'},{v:180,u:'cm'}] },
            temp:        { a:'°C',    b:'°F',     factor:null,   note:'Normal body temp: 36.1–37.2°C | 97–99°F',
                           chips:[{v:36.6,u:'°C'},{v:37.5,u:'°C'},{v:38.0,u:'°C'},{v:98.6,u:'°F'}] },
            pressure:    { a:'mmHg',  b:'kPa',   factor:0.13332, note:'Normal BP: <120/80 mmHg | <16/10.7 kPa',
                           chips:[{v:120,u:'mmHg'},{v:80,u:'mmHg'},{v:16,u:'kPa'}] },
        };

        function ucGetCat() { return document.getElementById('uc_category').value; }

        function ucConvert(val, AtoB) {
            const cat = ucGetCat();
            const cfg = UC_CONFIG[cat];
            if (cat === 'temp') {
                return AtoB ? (val * 9/5 + 32) : ((val - 32) * 5/9);
            }
            return AtoB ? val * cfg.factor : val / cfg.factor;
        }

        function ucShowResult(valA, valB) {
            const cfg = UC_CONFIG[ucGetCat()];
            const el = document.getElementById('uc_result');
            const txt = document.getElementById('uc_result_text');
            const note = document.getElementById('uc_result_note');
            if (!isNaN(valA) && !isNaN(valB) && valA !== '' && valB !== '') {
                txt.textContent = `${parseFloat(valA).toFixed(3)} ${cfg.a}  =  ${parseFloat(valB).toFixed(3)} ${cfg.b}`;
                note.textContent = cfg.note;
                el.style.display = 'block';
            } else {
                el.style.display = 'none';
            }
        }

        function ucConvertAtoB() {
            const a = parseFloat(document.getElementById('uc_val_a').value);
            if (isNaN(a)) { document.getElementById('uc_val_b').value = ''; ucShowResult('',''); return; }
            const b = ucConvert(a, true);
            document.getElementById('uc_val_b').value = parseFloat(b.toFixed(4));
            ucShowResult(a, b);
        }

        function ucConvertBtoA() {
            const b = parseFloat(document.getElementById('uc_val_b').value);
            if (isNaN(b)) { document.getElementById('uc_val_a').value = ''; ucShowResult('',''); return; }
            const a = ucConvert(b, false);
            document.getElementById('uc_val_a').value = parseFloat(a.toFixed(4));
            ucShowResult(a, b);
        }

        function ucSwap() {
            const a = document.getElementById('uc_val_a').value;
            const b = document.getElementById('uc_val_b').value;
            document.getElementById('uc_val_a').value = b;
            document.getElementById('uc_val_b').value = a;
            if (a) ucConvertBtoA(); else ucConvertAtoB();
        }

        function ucUpdateFields() {
            const cfg = UC_CONFIG[ucGetCat()];
            document.getElementById('uc_label_a').textContent = `Value (${cfg.a})`;
            document.getElementById('uc_label_b').textContent = `Value (${cfg.b})`;
            document.getElementById('uc_val_a').value = '';
            document.getElementById('uc_val_b').value = '';
            document.getElementById('uc_result').style.display = 'none';
            // Render chips
            const chips = document.getElementById('uc_chips');
            chips.innerHTML = cfg.chips.map(c =>
                `<div onclick="ucChipClick(${c.v},'${c.u}')"
                      style="background:rgba(99,102,241,0.08);border:1px solid rgba(99,102,241,0.2);border-radius:20px;padding:0.25rem 0.65rem;font-size:0.72rem;font-weight:600;color:var(--primary-color);cursor:pointer;">
                    ${c.v} ${c.u}
                 </div>`
            ).join('');
        }

        function ucChipClick(val, unit) {
            const cfg = UC_CONFIG[ucGetCat()];
            if (unit === cfg.a) {
                document.getElementById('uc_val_a').value = val;
                ucConvertAtoB();
            } else {
                document.getElementById('uc_val_b').value = val;
                ucConvertBtoA();
            }
        }

        // ══════════════════════════════════════════════════════
        // NORMAL LAB VALUES
        // ══════════════════════════════════════════════════════
        const LAB_DATA = [
            { panel:'Complete Blood Count (CBC)', items:[
                { name:'WBC',        range:'4.5–11.0',  unit:'× 10³/µL', note:'Leucocytes' },
                { name:'RBC',        range:'M: 4.5–5.9 | F: 4.0–5.2', unit:'× 10⁶/µL', note:'' },
                { name:'Hemoglobin', range:'M: 13.5–17.5 | F: 12.0–15.5', unit:'g/dL', note:'Hgb/Hb' },
                { name:'Hematocrit', range:'M: 41–53% | F: 36–46%', unit:'%', note:'Hct/PCV' },
                { name:'MCV',        range:'80–100',    unit:'fL',       note:'Mean corpuscular volume' },
                { name:'MCH',        range:'27–33',     unit:'pg',       note:'' },
                { name:'MCHC',       range:'33–36',     unit:'g/dL',     note:'' },
                { name:'Platelets',  range:'150–400',   unit:'× 10³/µL', note:'Thrombocytes' },
                { name:'Neutrophils',range:'1.8–7.7',   unit:'× 10³/µL', note:'40–75%' },
                { name:'Lymphocytes',range:'1.0–4.8',   unit:'× 10³/µL', note:'20–45%' },
                { name:'Monocytes',  range:'0.2–1.0',   unit:'× 10³/µL', note:'2–10%' },
                { name:'Eosinophils',range:'0.0–0.5',   unit:'× 10³/µL', note:'1–6%' },
            ]},
            { panel:'Basic Metabolic Panel (BMP)', items:[
                { name:'Sodium',      range:'135–145',  unit:'mEq/L',  note:'Na⁺' },
                { name:'Potassium',   range:'3.5–5.0',  unit:'mEq/L',  note:'K⁺' },
                { name:'Chloride',    range:'98–107',   unit:'mEq/L',  note:'Cl⁻' },
                { name:'Bicarbonate', range:'22–29',    unit:'mEq/L',  note:'HCO₃⁻' },
                { name:'BUN',         range:'7–20',     unit:'mg/dL',  note:'Blood urea nitrogen' },
                { name:'Creatinine',  range:'M: 0.74–1.35 | F: 0.59–1.04', unit:'mg/dL', note:'' },
                { name:'Glucose (fasting)', range:'70–99', unit:'mg/dL', note:'<126 diagnostic for DM' },
                { name:'Calcium',     range:'8.5–10.5', unit:'mg/dL',  note:'Ca²⁺' },
            ]},
            { panel:'Liver Function Tests (LFTs)', items:[
                { name:'ALT',        range:'7–56',      unit:'U/L',    note:'Alanine aminotransferase' },
                { name:'AST',        range:'10–40',     unit:'U/L',    note:'Aspartate aminotransferase' },
                { name:'ALP',        range:'44–147',    unit:'U/L',    note:'Alkaline phosphatase' },
                { name:'GGT',        range:'M: 8–61 | F: 5–36', unit:'U/L', note:'Gamma-GT' },
                { name:'Total Bilirubin', range:'0.2–1.2', unit:'mg/dL', note:'<17–20 µmol/L' },
                { name:'Direct Bilirubin', range:'0.0–0.3', unit:'mg/dL', note:'' },
                { name:'Albumin',    range:'3.4–5.4',   unit:'g/dL',   note:'Hypoalbuminaemia <3.5' },
                { name:'Total Protein', range:'6.0–8.3', unit:'g/dL', note:'' },
            ]},
            { panel:'Coagulation', items:[
                { name:'PT',         range:'11–13.5',   unit:'seconds', note:'Prothrombin time' },
                { name:'INR',        range:'0.8–1.1',   unit:'',        note:'Therapeutic range 2–3' },
                { name:'aPTT',       range:'25–35',     unit:'seconds', note:'Activated PTT' },
                { name:'Fibrinogen', range:'200–400',   unit:'mg/dL',   note:'' },
                { name:'D-dimer',    range:'<0.5',      unit:'µg/mL FEU', note:'Negative VTE screen' },
            ]},
            { panel:'Thyroid & Hormones', items:[
                { name:'TSH',        range:'0.4–4.0',   unit:'mIU/L',  note:'Best initial thyroid test' },
                { name:'Free T4',    range:'0.8–1.8',   unit:'ng/dL',  note:'Thyroxine' },
                { name:'Free T3',    range:'2.3–4.2',   unit:'pg/mL',  note:'Triiodothyronine' },
                { name:'Cortisol (AM)', range:'6–23',   unit:'µg/dL',  note:'8–10 AM sample' },
            ]},
            { panel:'Cardiac Markers', items:[
                { name:'Troponin I',      range:'<0.04',  unit:'ng/mL',  note:'High-sens: <26 ng/L' },
                { name:'CK-MB',           range:'<6.3',   unit:'ng/mL',  note:'' },
                { name:'BNP',             range:'<100',   unit:'pg/mL',  note:'HF unlikely if <100' },
                { name:'NT-proBNP',       range:'<125',   unit:'pg/mL',  note:'Age-adjusted' },
                { name:'CRP',             range:'<1.0',   unit:'mg/dL',  note:'High sens: <3.0 mg/L low risk' },
                { name:'ESR',             range:'M: <15 | F: <20', unit:'mm/hr', note:'Westergren' },
            ]},
            { panel:'Lipid Panel', items:[
                { name:'Total Cholesterol', range:'<200',  unit:'mg/dL', note:'<5.18 mmol/L desirable' },
                { name:'LDL',             range:'<100',   unit:'mg/dL', note:'<70 if high CV risk' },
                { name:'HDL',             range:'M: >40 | F: >50', unit:'mg/dL', note:'Higher = better' },
                { name:'Triglycerides',   range:'<150',   unit:'mg/dL', note:'<1.7 mmol/L' },
            ]},
            { panel:'Arterial Blood Gas (ABG)', items:[
                { name:'pH',          range:'7.35–7.45',  unit:'',       note:'Acidosis <7.35 | Alkalosis >7.45' },
                { name:'PaO₂',        range:'75–100',     unit:'mmHg',   note:'Hypoxia <60 mmHg' },
                { name:'PaCO₂',       range:'35–45',      unit:'mmHg',   note:'Resp acidosis >45' },
                { name:'HCO₃⁻',       range:'22–26',      unit:'mEq/L',  note:'Metabolic component' },
                { name:'SaO₂',        range:'95–100',     unit:'%',      note:'' },
                { name:'Base Excess', range:'-2 to +2',   unit:'mEq/L',  note:'' },
            ]},
        ];

        function labRenderPanels(data) {
            const container = document.getElementById('lab_panels');
            if (!container) return;
            container.innerHTML = data.map(panel => `
                <div style="margin-bottom:0.75rem;background:var(--surface);border-radius:12px;border:1px solid var(--border);overflow:hidden;box-shadow:var(--shadow);">
                    <div style="background:linear-gradient(135deg,var(--primary-color),var(--secondary-color));padding:0.55rem 0.85rem;display:flex;align-items:center;gap:0.4rem;">
                        <span style="font-size:0.78rem;font-weight:700;color:white;">🧪 ${panel.panel}</span>
                    </div>
                    <table style="width:100%;border-collapse:collapse;">
                        <thead>
                            <tr style="background:rgba(99,102,241,0.05);">
                                <th style="text-align:left;padding:0.4rem 0.75rem;font-size:0.68rem;color:var(--text-secondary);font-weight:600;border-bottom:1px solid var(--border);">Test</th>
                                <th style="text-align:left;padding:0.4rem 0.5rem;font-size:0.68rem;color:var(--text-secondary);font-weight:600;border-bottom:1px solid var(--border);">Reference Range</th>
                                <th style="text-align:left;padding:0.4rem 0.5rem;font-size:0.68rem;color:var(--text-secondary);font-weight:600;border-bottom:1px solid var(--border);">Unit</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${panel.items.map((item, i) => `
                                <tr style="border-bottom:1px solid var(--border);background:${i%2===0?'transparent':'rgba(99,102,241,0.02)'};">
                                    <td style="padding:0.45rem 0.75rem;">
                                        <div style="font-size:0.78rem;font-weight:600;color:var(--text-primary);">${item.name}</div>
                                        ${item.note ? `<div style="font-size:0.65rem;color:var(--text-secondary);">${item.note}</div>` : ''}
                                    </td>
                                    <td style="padding:0.45rem 0.5rem;font-size:0.75rem;font-weight:500;color:var(--primary-color);">${item.range}</td>
                                    <td style="padding:0.45rem 0.5rem;font-size:0.72rem;color:var(--text-secondary);">${item.unit}</td>
                                </tr>`).join('')}
                        </tbody>
                    </table>
                </div>`).join('');
        }

        function labSearch(query) {
            if (!query.trim()) { labRenderPanels(LAB_DATA); return; }
            const q = query.toLowerCase();
            const filtered = LAB_DATA.map(panel => ({
                ...panel,
                items: panel.items.filter(item =>
                    item.name.toLowerCase().includes(q) ||
                    item.note.toLowerCase().includes(q) ||
                    item.unit.toLowerCase().includes(q) ||
                    panel.panel.toLowerCase().includes(q)
                )
            })).filter(panel => panel.items.length > 0);
            labRenderPanels(filtered.length ? filtered : []);
            if (!filtered.length) {
                document.getElementById('lab_panels').innerHTML =
                    '<div style="text-align:center;padding:2rem;color:var(--text-secondary);font-size:0.85rem;">No results for "' + query + '"</div>';
            }
        }




        

        // ═══════════════════════════════════════════
        // MEDICAL MNEMONICS DATA & FUNCTIONS
        // ═══════════════════════════════════════════
        const MN_DATA = [
            // ── CARDIOLOGY ──────────────────────────
            {cat:'Cardiology',color:'#e11d48',icon:'🫀',word:'FAST',full:'Stroke Warning Signs',
             letters:['F — Face drooping','A — Arm weakness','S — Speech difficulty','T — Time to call emergency'],
             pearl:'Act FAST — every minute counts in stroke'},
            {cat:'Cardiology',color:'#e11d48',icon:'🫀',word:'HEART Score',full:'ACS Risk Assessment',
             letters:['H — History of ACS','E — ECG changes','A — Age >45','R — Risk factors','T — Troponin level'],
             pearl:'Score 4+ requires admission and further workup'},
            {cat:'Cardiology',color:'#e11d48',icon:'🫀',word:'MONAB',full:'Acute MI Management',
             letters:['M — Morphine for pain','O — Oxygen only if SpO2 <94%','N — Nitrates sublingual','A — Aspirin 300mg stat','B — Beta-blocker early'],
             pearl:'Routine O2 may be harmful — only give if hypoxic'},
            {cat:'Cardiology',color:'#e11d48',icon:'🫀',word:'FAILURE',full:'Heart Failure Signs',
             letters:['F — Fatigue','A — Activity limitation','I — Increased nocturia','L — Leg oedema','U — Uraemia reduced perfusion','R — Rales basal crackles','E — Elevated JVP'],
             pearl:'BNP/NT-proBNP confirms diagnosis and guides therapy'},
            {cat:'Cardiology',color:'#e11d48',icon:'🫀',word:'PQRST',full:'Cardiac Pain Assessment',
             letters:['P — Provocation and palliation','Q — Quality of pain','R — Radiation to arm/jaw','S — Severity 0-10','T — Timing onset and duration'],
             pearl:'Use PQRST for any pain — not just cardiac'},
            {cat:'Cardiology',color:'#e11d48',icon:'🫀',word:'CHADS2',full:'AF Stroke Risk Score',
             letters:['C — Congestive heart failure 1pt','H — Hypertension 1pt','A — Age ≥75 years 1pt','D — Diabetes mellitus 1pt','S2 — Stroke/TIA history 2pts'],
             pearl:'Score ≥2 anticoagulate; now use CHA₂DS₂-VASc in practice'},
            {cat:'Cardiology',color:'#e11d48',icon:'🫀',word:'ABCDE',full:'Antihypertensive Selection',
             letters:['A — ACE inhibitor or ARB','B — Beta blocker','C — Calcium channel blocker','D — Diuretic thiazide','E — Everything else: lifestyle'],
             pearl:'Start A or C first in patients under 55 years old'},

            // ── PULMONOLOGY ─────────────────────────
            {cat:'Pulmonology',color:'#0891b2',icon:'🫁',word:'CURB-65',full:'Pneumonia Severity Score',
             letters:['C — Confusion new onset','U — Urea >7 mmol/L','R — Respiratory rate ≥30','B — BP systolic <90 or diastolic ≤60','65 — Age ≥65 years'],
             pearl:'0-1: Home, 2: Hospital, 3+: ICU consideration'},
            {cat:'Pulmonology',color:'#0891b2',icon:'🫁',word:'ASTHMA',full:'Asthma Trigger Factors',
             letters:['A — Allergens dust pollen pets','S — Smoke tobacco and pollution','T — Temperature cold air changes','H — Humidity weather changes','M — Medications NSAIDs beta-blockers','A — Activity and exercise'],
             pearl:'Identify and avoid triggers for long-term control'},
            {cat:'Pulmonology',color:'#0891b2',icon:'🫁',word:'BREATH',full:'Respiratory Distress Signs',
             letters:['B — Breathing rate >20/min','R — Recession intercostal subcostal','E — Effort accessory muscle use','A — Audible wheeze or stridor','T — Tracheal deviation tension PTX','H — Hypoxia SpO2 <94%'],
             pearl:'Stridor = upper airway emergency; wheeze = lower airway'},
            {cat:'Pulmonology',color:'#0891b2',icon:'🫁',word:'FIBROSIS',full:'Pulmonary Fibrosis Causes',
             letters:['F — Farmers lung hypersensitivity pneumonitis','I — Idiopathic IPF most common','B — Birds pigeon fancier lung','R — Rheumatoid and other autoimmune','O — Occupational asbestos silica','S — Sarcoidosis','I — Infections TB post-viral','S — Some drugs amiodarone methotrexate'],
             pearl:'Bibasal fine crackles + clubbing = fibrosis until proven otherwise'},

            // ── NEUROLOGY ───────────────────────────
            {cat:'Neurology',color:'#7c3aed',icon:'🧠',word:'AEIOU TIPS',full:'Altered Consciousness Causes',
             letters:['A — Alcohol intoxication withdrawal','E — Epilepsy and electrolytes','I — Insulin hypoglycaemia','O — Overdose and opiates','U — Uraemia and metabolic','T — Trauma head injury','I — Infection meningitis encephalitis','P — Psychiatric and poison','S — Stroke and syncope'],
             pearl:'Always check glucose first — easiest reversible cause'},
            {cat:'Neurology',color:'#7c3aed',icon:'🧠',word:'HEADACHE',full:'Red Flag Headache Signs',
             letters:['H — High fever with neck stiffness','E — Elderly new onset >50','A — Awakens from sleep','D — Dramatic thunderclap onset','A — Accelerating progressive pattern','C — Cancer or HIV history','H — Head trauma recent','E — Exertional or postural onset'],
             pearl:'Any red flag = urgent imaging and investigation'},
            {cat:'Neurology',color:'#7c3aed',icon:'🧠',word:'DANISH',full:'Cerebellar Disease Features',
             letters:['D — Dysdiadochokinesia rapid alternating','A — Ataxia gait wide-based','N — Nystagmus horizontal','I — Intention tremor on finger-nose','S — Slurred speech dysarthria','H — Hypotonia reduced tone'],
             pearl:'Cerebellar lesions cause ipsilateral signs'},
            {cat:'Neurology',color:'#7c3aed',icon:'🧠',word:'WATCHER',full:'Delirium Causes',
             letters:['W — Withdrawal alcohol or drugs','A — Acute medical illness any cause','T — Toxins and medications','C — CNS pathology stroke or bleed','H — Hypoxia and metabolic causes','E — Electrolyte and endocrine disorders','R — Retention urine or stool and pain'],
             pearl:'Delirium is a medical emergency — find and treat the cause'},
            {cat:'Neurology',color:'#7c3aed',icon:'🧠',word:'SEIZURE',full:'Seizure Causes',
             letters:['S — Structural tumour stroke malformation','E — Electrolytes Na Ca Mg glucose','I — Infection meningitis encephalitis','Z — Zero drugs withdrawal alcohol','U — Uraemia and liver failure','R — Reduced oxygen hypoxia','E — Epilepsy idiopathic'],
             pearl:'Always check glucose immediately in any seizure'},

            // ── ENDOCRINOLOGY ───────────────────────
            {cat:'Endocrinology',color:'#f59e0b',icon:'🩸',word:'MEDICS',full:'Cushings Syndrome Features',
             letters:['M — Moon face rounded','E — Easy bruising thin skin','D — Diabetes hyperglycaemia','I — Infections increased susceptibility','C — Central obesity buffalo hump','S — Striae purple wide'],
             pearl:'Most common cause = exogenous corticosteroid use'},
            {cat:'Endocrinology',color:'#f59e0b',icon:'🩸',word:'DKA 3Ps',full:'Classic DKA Symptoms',
             letters:['P — Polyuria excessive urination','P — Polydipsia excessive thirst','P — Polyphagia excessive hunger'],
             pearl:'Also: nausea vomiting Kussmaul breathing fruity breath'},
            {cat:'Endocrinology',color:'#f59e0b',icon:'🩸',word:'THYROID',full:'Hypothyroidism Features',
             letters:['T — Tiredness and fatigue','H — Hair loss dry brittle hair','Y — Yellowing carotenaemia skin','R — Reflexes slow delayed relaxation','O — Obesity and weight gain','I — Intolerance to cold','D — Depression and cognitive slowing'],
             pearl:'TSH is the single best screening test for thyroid disease'},
            {cat:'Endocrinology',color:'#f59e0b',icon:'🩸',word:'GRAVES',full:'Hyperthyroidism Features',
             letters:['G — Goitre diffuse','R — Restlessness and irritability','A — Atrial fibrillation palpitations','V — Vision changes and exophthalmos','E — Eye signs lid lag lid retraction','S — Sweating and heat intolerance'],
             pearl:'Graves disease is autoimmune — TSH receptor antibodies positive'},
            {cat:'Endocrinology',color:'#f59e0b',icon:'🩸',word:'CALCIUM',full:'Hypercalcaemia Causes',
             letters:['C — Cancer bony metastases PTHrP','A — Addisons disease','L — Lithium use','C — CKD tertiary hyperparathyroidism','I — Immobility prolonged','U — sUprafluous vitamin D excess','M — Myeloma and hyperparathyroidism primary'],
             pearl:'Stones bones groans and psychic moans = hypercalcaemia'},

            // ── INFECTIOUS DISEASE ──────────────────
            {cat:'Infectious Disease',color:'#10b981',icon:'🦠',word:'SEPSIS',full:'Sepsis 1-Hour Bundle',
             letters:['S — Suspect using qSOFA score','E — Early blood cultures x2 peripheral','P — Prompt IV antibiotics within 1 hour','S — Saline 30 mL/kg if hypotensive','I — ICU review if not responding','S — Source control drainage surgery'],
             pearl:'1-hour sepsis bundle saves lives — start antibiotics ASAP'},
            {cat:'Infectious Disease',color:'#10b981',icon:'🦠',word:'TORCH',full:'Congenital Infections',
             letters:['T — Toxoplasmosis','O — Other: syphilis varicella HIV parvovirus','R — Rubella','C — Cytomegalovirus CMV','H — Herpes simplex HSV'],
             pearl:'TORCH screen any neonate with suspected congenital infection'},
            {cat:'Infectious Disease',color:'#10b981',icon:'🦠',word:'RIPE',full:'TB Treatment Drugs',
             letters:['R — Rifampicin','I — Isoniazid','P — Pyrazinamide','E — Ethambutol'],
             pearl:'2 months RIPE then 4 months RI — standard WHO regimen'},
            {cat:'Infectious Disease',color:'#10b981',icon:'🦠',word:'SPIDEM',full:'Endocarditis Signs',
             letters:['S — Splinter haemorrhages subungual','P — Petechiae conjunctival skin','I — Immunological Roth spots Osler nodes','D — Duke criteria major and minor','E — Emboli systemic septic','M — Murmur new or changing'],
             pearl:'Modified Duke: 2 major OR 1 major + 3 minor = definite IE'},

            // ── HEMATOLOGY ──────────────────────────
            {cat:'Hematology',color:'#dc2626',icon:'🔴',word:'ANAEMIA',full:'Anaemia Causes',
             letters:['A — Aplastic anaemia bone marrow failure','N — Nutritional Fe B12 folate deficiency','A — Anaemia of chronic disease','E — Enzyme defects G6PD pyruvate kinase','M — Malignancy leukaemia lymphoma','I — Infections malaria HIV parvovirus','A — Autoimmune haemolytic anaemia'],
             pearl:'MCV guides workup: low=iron/thal, normal=chronic, high=B12/folate'},
            {cat:'Hematology',color:'#dc2626',icon:'🔴',word:'CLOTS',full:'Virchows Triad DVT',
             letters:['C — Changes in blood flow stasis','L — Lining damage endothelial injury','O — Over-coagulability hypercoagulable state','T — Thrombophilia if recurrent unprovoked','S — Surgery immobility major risk factors'],
             pearl:'Address all three components of Virchows triad to prevent DVT'},
            {cat:'Hematology',color:'#dc2626',icon:'🔴',word:'STOPS',full:'Transfusion Indications',
             letters:['S — Symptomatic dyspnoea angina','T — Threshold Hb <70 g/L generally','O — Ongoing haemorrhage active','P — Pre-operative optimisation','S — Sickle cell acute crisis'],
             pearl:'Transfuse to symptoms not to a number — restrictive policy preferred'},

            // ── PHARMACOLOGY ────────────────────────
            {cat:'Pharmacology',color:'#6366f1',icon:'💊',word:'DEATHS',full:'OCP Contraindications',
             letters:['D — DVT or PE history','E — Oestrogen-dependent cancer','A — Age over 35 with smoking','T — Thrombophilia known','H — Hypertension uncontrolled','S — Stroke or TIA history'],
             pearl:'Progesterone-only pill is safer for most contraindications'},
            {cat:'Pharmacology',color:'#6366f1',icon:'💊',word:'STEROID',full:'Long-term Steroid Side Effects',
             letters:['S — Susceptibility to infections','T — Thin skin poor wound healing','E — Eyes cataracts and glaucoma','R — Rise in blood glucose diabetes','O — Osteoporosis vertebral fractures','I — Increase in weight central','D — Depression and mood disturbance'],
             pearl:'Always prescribe bisphosphonate with long-term oral steroids'},
            {cat:'Pharmacology',color:'#6366f1',icon:'💊',word:'MAGIC',full:'NSAIDs Side Effects',
             letters:['M — My GI tract peptic ulcer bleeding','A — Antiplatelet bleeding increased risk','G — GFR reduction acute kidney injury','I — Increases blood pressure','C — Cardiac risk MI and stroke'],
             pearl:'Avoid NSAIDs in elderly renal disease and heart failure'},
            {cat:'Pharmacology',color:'#6366f1',icon:'💊',word:'OPIATES',full:'Opioid Side Effects',
             letters:['O — Over-sedation and drowsiness','P — Pinpoint pupils miosis','I — Ileus constipation','A — Antiemetic needed for nausea','T — Tolerance and dependence','E — Euphoria or dysphoria','S — Suppression of respiration'],
             pearl:'Naloxone reverses respiratory depression — keep available'},

            // ── PEDIATRICS ──────────────────────────
            {cat:'Pediatrics',color:'#f97316',icon:'👶',word:'APGAR',full:'Newborn Assessment Score',
             letters:['A — Appearance skin colour','P — Pulse heart rate','G — Grimace reflex irritability','A — Activity muscle tone','R — Respiration effort and rate'],
             pearl:'Score at 1 min and 5 min — below 7 needs intervention'},
            {cat:'Pediatrics',color:'#f97316',icon:'👶',word:'WETFLAG',full:'Paediatric Emergency Doses',
             letters:['W — Weight estimation','E — Energy joules defibrillation','T — Tube size ETT formula','F — Fluid bolus 20 mL/kg','L — Lorazepam 0.1 mg/kg seizure','A — Adrenaline 0.1 mL/kg 1:10000','G — Glucose 2 mL/kg 10%'],
             pearl:'WETFLAG calculates weight-based doses quickly in emergencies'},
            {cat:'Pediatrics',color:'#f97316',icon:'👶',word:'PICCLES',full:'Meningococcal Disease Signs',
             letters:['P — Petechial or purpuric non-blanching rash','I — Ill-looking child toxic appearance','C — Cold peripheries hands and feet','C — Capillary refill time >2 seconds','L — Leg pain severe','E — Extra sensitivity photophobia','S — Stiff neck meningism'],
             pearl:'Non-blanching rash = meningococcal septicaemia until proven otherwise'},

            // ── PSYCHIATRY ──────────────────────────
            {cat:'Psychiatry',color:'#ec4899',icon:'🧘',word:'SIGECAPS',full:'Depression Criteria DSM-5',
             letters:['S — Sleep disturbance insomnia hypersomnia','I — Interest loss anhedonia core feature','G — Guilt or worthlessness feelings','E — Energy loss fatigue','C — Concentration impaired','A — Appetite change weight loss or gain','P — Psychomotor retardation or agitation','S — Suicidal ideation or thoughts of death'],
             pearl:'5+ symptoms ≥2 weeks including depressed mood or anhedonia'},
            {cat:'Psychiatry',color:'#ec4899',icon:'🧘',word:'DIGFAST',full:'Mania Criteria DSM-5',
             letters:['D — Distractibility easily','I — Impulsivity and reckless behaviour','G — Grandiosity inflated self-esteem','F — Flight of ideas racing thoughts','A — Activity increased goal-directed','S — Sleep decreased need','T — Talkativeness pressured speech'],
             pearl:'3+ symptoms for ≥1 week; 4+ if mood is only irritable'},
            {cat:'Psychiatry',color:'#ec4899',icon:'🧘',word:'CAGE',full:'Alcohol Use Screening',
             letters:['C — Cut down — felt need to?','A — Annoyed by criticism of drinking?','G — Guilty about drinking?','E — Eye opener — morning drink?'],
             pearl:'2+ positive answers = likely alcohol use disorder'},
            {cat:'Psychiatry',color:'#ec4899',icon:'🧘',word:'DOPES',full:'Antipsychotic Side Effects',
             letters:['D — Dystonia acute muscle spasm','O — Oculogyric crisis eyes deviate up','P — Parkinsonism tremor rigidity bradykinesia','E — Eye changes tardive dyskinesia late','S — Sedation and sexual dysfunction'],
             pearl:'Tardive dyskinesia is late-onset and may be irreversible'},

            // ── SURGERY ─────────────────────────────
            {cat:'Surgery',color:'#0f766e',icon:'🔪',word:'ABCDE',full:'Emergency Trauma Assessment',
             letters:['A — Airway with C-spine control','B — Breathing and ventilation','C — Circulation with haemorrhage control','D — Disability GCS pupils blood glucose','E — Exposure and temperature control'],
             pearl:'Always follow ABCDE order — address each before proceeding'},
            {cat:'Surgery',color:'#0f766e',icon:'🔪',word:'AMPLE',full:'Pre-operative History',
             letters:['A — Allergies and reactions','M — Medications current list','P — Past medical and surgical history','L — Last meal nil by mouth time','E — Events leading to this condition'],
             pearl:'Essential quick history for any emergency surgical patient'},
            {cat:'Surgery',color:'#0f766e',icon:'🔪',word:'GUTACHE',full:'Acute Abdomen Causes',
             letters:['G — Gallstones and cholecystitis','U — Ulcer peptic perforated','T — Torsion ovarian or testicular','A — Appendicitis','C — Colitis Crohns IBD','H — Hernia strangulated','E — Ectopic pregnancy'],
             pearl:'Always consider ectopic pregnancy in women of childbearing age'},

            // ── OBSTETRICS ──────────────────────────
            {cat:'Obstetrics',color:'#db2777',icon:'🤰',word:'HELLP',full:'HELLP Syndrome',
             letters:['H — Haemolysis microangiopathic','E — Elevated Liver enzymes ALT AST','L — Low Platelets thrombocytopaenia','P — Part of severe pre-eclampsia spectrum'],
             pearl:'HELLP can occur without hypertension — maintain high suspicion'},
            {cat:'Obstetrics',color:'#db2777',icon:'🤰',word:'GRAVE',full:'Pre-eclampsia Severe Features',
             letters:['G — Generalised seizures = eclampsia','R — Rising BP >160/110 mmHg','A — Acute renal failure oliguria','V — Visual disturbance or scotoma','E — Epigastric or right upper quadrant pain'],
             pearl:'MgSO4 prevents and treats eclamptic seizures — load 4g IV'},

            // ── NEPHROLOGY ──────────────────────────
            {cat:'Nephrology',color:'#0369a1',icon:'🫘',word:'AEIOU',full:'Emergency Dialysis Indications',
             letters:['A — Acidosis severe pH <7.1','E — Electrolytes hyperkalaemia refractory','I — Intoxication lithium salicylate methanol','O — Overload pulmonary oedema refractory','U — Uraemia encephalopathy pericarditis bleeding'],
             pearl:'Any single indication is sufficient for urgent dialysis'},
            {cat:'Nephrology',color:'#0369a1',icon:'🫘',word:'MUDPILES',full:'High Anion Gap Acidosis',
             letters:['M — Methanol poisoning','U — Uraemia renal failure','D — Diabetic ketoacidosis DKA','P — Propylene glycol','I — Isoniazid and Iron overdose','L — Lactic acidosis type A and B','E — Ethylene glycol antifreeze','S — Salicylates aspirin overdose'],
             pearl:'Anion gap = Na − (Cl + HCO₃) — normal 8-12 mEq/L'},

            // ── RHEUMATOLOGY ────────────────────────
            {cat:'Rheumatology',color:'#7e22ce',icon:'🦴',word:'SOCRATES',full:'Pain History Framework',
             letters:['S — Site where exactly','O — Onset sudden or gradual','C — Character sharp dull burning','R — Radiation does it spread','A — Associated symptoms','T — Timing constant or intermittent','E — Exacerbating and relieving factors','S — Severity score 0-10'],
             pearl:'SOCRATES applies to ANY pain — universal framework'},
            {cat:'Rheumatology',color:'#7e22ce',icon:'🦴',word:'GOUT',full:'Gout Precipitants',
             letters:['G — Getting dehydrated','O — Organ meats and shellfish purine-rich foods','U — Unhealthy alcohol especially beer','T — Thiazide diuretics and cyclosporine'],
             pearl:'Colchicine or NSAIDs acute attack; allopurinol for prevention'},

            // ── OPHTHALMOLOGY ───────────────────────
            {cat:'Ophthalmology',color:'#0284c7',icon:'👁️',word:'RSVP',full:'Sudden Vision Loss Causes',
             letters:['R — Retinal detachment flashes floaters curtain','S — Stroke occipital cortex homonymous hemianopia','V — Vascular CRAO cherry red spot CRVO','P — Papilloedema raised intracranial pressure'],
             pearl:'CRAO treat within 90 minutes — irreversible after that'},
            {cat:'Ophthalmology',color:'#0284c7',icon:'👁️',word:'DIVA',full:'Red Eye Causes',
             letters:['D — Dacryocystitis lacrimal sac infection','I — Iritis anterior uveitis painful','V — Viral conjunctivitis watery discharge','A — Acute angle-closure glaucoma emergency'],
             pearl:'Acute glaucoma = emergency: painful red eye + fixed dilated pupil'},

            // ── ENT ─────────────────────────────────
            {cat:'ENT',color:'#0891b2',icon:'👂',word:'CENTOR',full:'Strep Throat Criteria',
             letters:['C — Cough absent','E — Exudate on tonsils','N — Nodes anterior cervical tender','T — Temperature >38°C','O — Only if child <15 add 1 point','R — Rapid antigen test if score 2-3'],
             pearl:'Score 0-1 no antibiotics; 4+ treat with phenoxymethylpenicillin'},
            {cat:'ENT',color:'#0891b2',icon:'👂',word:'HEARING',full:'Hearing Loss Causes',
             letters:['H — Hereditary and congenital','E — Ear infections chronic otitis media','A — Age-related presbycusis most common','R — Ruptured tympanic membrane trauma','I — Impacted wax cerumen','N — Noise-induced acoustic trauma','G — Growths acoustic neuroma cholesteatoma'],
             pearl:'Weber + Rinne tests distinguish conductive from sensorineural loss'},

            // ── DERMATOLOGY ─────────────────────────
            {cat:'Dermatology',color:'#b45309',icon:'🧴',word:'ABCDE',full:'Melanoma Warning Signs',
             letters:['A — Asymmetry of lesion','B — Border irregular notched','C — Colour variation multiple colours','D — Diameter greater than 6mm','E — Evolution changing over time'],
             pearl:'Any changing mole needs urgent dermatology review — 2ww referral'},
            {cat:'Dermatology',color:'#b45309',icon:'🧴',word:'PSORIASIS',full:'Psoriasis Features',
             letters:['P — Plaques well-demarcated raised','S — Silvery white scales','O — Over extensor surfaces elbows knees','R — Red background erythema','I — Itch variable mild to severe','A — Auspitz sign bleeding on scale removal','S — Scalp involvement very common','I — Inflammatory arthritis in 20%','S — Stress and infections trigger flares'],
             pearl:'Biologics TNF-alpha inhibitors for moderate-severe disease'},

            // ── ORTHOPAEDICS ────────────────────────
            {cat:'Orthopaedics',color:'#78716c',icon:'🦴',word:'RICE',full:'Soft Tissue Injury First Aid',
             letters:['R — Rest from activity','I — Ice 20 minutes on 20 minutes off','C — Compression with bandage','E — Elevation above heart level'],
             pearl:'RICE now often POLICE: Protection Optimal Loading Ice Compression Elevation'},
            {cat:'Orthopaedics',color:'#78716c',icon:'🦴',word:'FRACTURE',full:'Fracture Complications',
             letters:['F — Fat embolism syndrome','R — Rupture of vessels and nerves','A — Avascular necrosis','C — Compartment syndrome emergency','T — Tetanus in open fractures','U — Union problems malunion non-union','R — Reflex sympathetic dystrophy CRPS','E — Emboli DVT and pulmonary embolism'],
             pearl:'Compartment syndrome = surgical emergency 6Ps: Pain Pressure Pallor Paraesthesia Paralysis Pulseless'},

            // ── ONCOLOGY ────────────────────────────
            {cat:'Oncology',color:'#7c3aed',icon:'🎗️',word:'CAUTION',full:'Cancer Warning Signs',
             letters:['C — Change in bowel or bladder habits','A — A sore that does not heal','U — Unusual bleeding or discharge','T — Thickening or lump anywhere','I — Indigestion or dysphagia','O — Obvious change in mole or wart','N — Nagging cough or hoarseness'],
             pearl:'Early cancer detection dramatically improves survival'},
            {cat:'Oncology',color:'#7c3aed',icon:'🎗️',word:'CHEMO',full:'Chemotherapy Side Effects',
             letters:['C — Cytopenias anaemia neutropenia thrombocytopenia','H — Hair loss alopecia','E — Emesis nausea and vomiting','M — Mucositis oral ulcers','O — Organ toxicity cardiac renal neuro'],
             pearl:'G-CSF prophylaxis given with high-risk febrile neutropenia regimens'},

            // ── NEONATOLOGY ─────────────────────────
            {cat:'Neonatology',color:'#f97316',icon:'👼',word:'PRETERM',full:'Prematurity Complications',
             letters:['P — Patent ductus arteriosus','R — Respiratory distress syndrome surfactant deficiency','E — Eye retinopathy of prematurity','T — Temperature instability hypothermia','E — Enterocolitis necrotising NEC','R — Renal electrolyte imbalances','M — Mental IVH periventricular leukomalacia'],
             pearl:'Antenatal steroids and surfactant therapy reduce RDS mortality'},

            // ── PATHOLOGY ───────────────────────────
            {cat:'Pathology',color:'#64748b',icon:'🔬',word:'ABG',full:'ABG Interpretation Steps',
             letters:['A — Acidosis or Alkalosis: pH <7.35 or >7.45','B — Breathing: PaCO2 >6 = respiratory cause','G — Gap: HCO3 low = metabolic acidosis'],
             pearl:'Step 1 pH, Step 2 CO2, Step 3 HCO3, Step 4 Compensation'},
            {cat:'Pathology',color:'#64748b',icon:'🔬',word:'LFTs',full:'LFT Pattern Interpretation',
             letters:['L — Liver damage raised ALT/AST hepatocellular','F — Flow obstruction raised ALP/GGT cholestatic','T — Total bilirubin unconjugated = pre-hepatic','S — Synthetic function albumin and PT/INR'],
             pearl:'ALT>AST = viral hepatitis; AST>ALT with raised GGT = alcohol'},

            // ── ANATOMY ─────────────────────────────
            {cat:'Anatomy',color:'#92400e',icon:'🫀',word:'NAVY',full:'Femoral Triangle Contents',
             letters:['N — Nerve femoral nerve most lateral','A — Artery femoral artery middle','V — Vein femoral vein','Y — Y-fronts lymphatics most medial'],
             pearl:'NAVY from lateral to medial; femoral canal contains lymphatics'},
            {cat:'Anatomy',color:'#92400e',icon:'🫀',word:'SITS',full:'Rotator Cuff Muscles',
             letters:['S — Supraspinatus abduction 0-15 degrees','I — Infraspinatus external rotation','T — Teres minor external rotation','S — Subscapularis internal rotation'],
             pearl:'Supraspinatus most commonly torn; painful arc sign 60-120 degrees'},
            {cat:'Anatomy',color:'#92400e',icon:'🫀',word:'LOAF',full:'Median Nerve Hand Muscles',
             letters:['L — Lumbricals 1st and 2nd','O — Opponens pollicis','A — Abductor pollicis brevis','F — Flexor pollicis brevis'],
             pearl:'LOAF muscles wasted in carpal tunnel syndrome = thenar wasting'},
            {cat:'Anatomy',color:'#92400e',icon:'🫀',word:'HEART VALVES',full:'Auscultation Sites',
             letters:['A — Aortic: 2nd ICS right sternal edge','P — Pulmonary: 2nd ICS left sternal edge','T — Tricuspid: 4th ICS left sternal edge','M — Mitral: 5th ICS midclavicular line apex'],
             pearl:'All Patients Take Medicine — auscultate A P T M'},
            {cat:'Anatomy',color:'#92400e',icon:'🫀',word:'CARPALS',full:'Carpal Bones Proximal to Distal',
             letters:['S — Scaphoid','L — Lunate','T — Triquetrum','P — Pisiform','T — Trapezium','T — Trapezoid','C — Capitate','H — Hamate'],
             pearl:'She Looks Too Pretty Try To Catch Her — scaphoid most commonly fractured'},

            // ── PHYSIOLOGY ──────────────────────────
            {cat:'Physiology',color:'#0369a1',icon:'⚡',word:'CARDIAC OUTPUT',full:'Factors Affecting CO',
             letters:['C — CO = Heart Rate × Stroke Volume','A — Afterload: resistance heart pumps against','R — Rate: brady or tachy reduces CO','D — Diastolic filling time reduced in tachycardia','I — Inotropy contractility catecholamines','A — Autonomic nervous system control','C — Contractility reduced by ischaemia'],
             pearl:'CO = HR × SV; Normal ~5 L/min; CI = CO/BSA normal 2.5-4'},
            {cat:'Physiology',color:'#0369a1',icon:'⚡',word:'ACTION POT',full:'Cardiac Action Potential Phases',
             letters:['0 — Rapid depolarisation: Na+ rapid influx','1 — Early repolarisation: K+ efflux','2 — Plateau: Ca2+ influx L-type channels','3 — Rapid repolarisation: K+ efflux','4 — Resting: pacemaker slow depolarisation'],
             pearl:'Phase 2 plateau is unique to cardiac muscle = coordinated contraction'},
            {cat:'Physiology',color:'#0369a1',icon:'⚡',word:'O2 CURVE',full:'O2 Dissociation Curve Shifts',
             letters:['R — Right shift: reduced O2 affinity more O2 to tissues','R — Right shift causes: high CO2 temperature 2,3-DPG and acidosis','L — Left shift: increased O2 affinity less O2 released','L — Left shift causes: low CO2 temperature alkalosis fetal Hb'],
             pearl:'CADET: CO2 Altitude DPG Exercise Temperature cause right shift'},
            {cat:'Physiology',color:'#0369a1',icon:'⚡',word:'STARLING',full:'Frank-Starling Law',
             letters:['S — Stretch of myocardium increases force','T — The greater the end-diastolic volume','A — Active force generation increases proportionally','R — Relates preload directly to stroke volume','L — Length-tension relationship of sarcomere','I — Increased EDV gives increased SV','N — Normal heart on ascending limb of curve','G — Governed by calcium sensitivity of myofilaments'],
             pearl:'Failing heart operates on flat/descending limb — diuretics reduce preload'},

            // ── BIOCHEMISTRY ────────────────────────
            {cat:'Biochemistry',color:'#6d28d9',icon:'🧪',word:'FAT VITAMINS',full:'Fat-soluble Vitamins ADEK',
             letters:['A — Vitamin A: vision immunity deficiency = night blindness','D — Vitamin D: calcium absorption deficiency = rickets','E — Vitamin E: antioxidant deficiency = haemolytic anaemia','K — Vitamin K: clotting factors II VII IX X deficiency = bleeding'],
             pearl:'Fat-soluble vitamins stored in liver — overdose toxicity possible'},
            {cat:'Biochemistry',color:'#6d28d9',icon:'🧪',word:'B VITAMINS',full:'Water-soluble B Vitamins',
             letters:['B1 — Thiamine: deficiency = Wernickes encephalopathy Beriberi','B2 — Riboflavin: deficiency = angular stomatitis cheilitis','B3 — Niacin: deficiency = Pellagra dermatitis diarrhoea dementia','B6 — Pyridoxine: deficiency with isoniazid TB treatment','B9 — Folate: deficiency = neural tube defects in pregnancy','B12 — Cobalamin: deficiency = megaloblastic anaemia subacute combined degeneration'],
             pearl:'B12 stored years in liver; folate depleted within weeks'},
            {cat:'Biochemistry',color:'#6d28d9',icon:'🧪',word:'GLYCOLYSIS',full:'Key Glycolysis Facts',
             letters:['G — Glucose enters via GLUT transporters','L — Limiting enzyme is PFK-1 phosphofructokinase','Y — Yield: 2 ATP net anaerobic; 30-32 ATP aerobic','C — Converted to pyruvate 3-carbon molecule','O — Occurs in cytoplasm not mitochondria','S — Site of substrate level phosphorylation','I — Insulin stimulates glycolysis','S — Shift to lactate in anaerobic conditions'],
             pearl:'Anaerobic = 2 ATP; Aerobic complete oxidation = ~32 ATP'},

            // ── MICROBIOLOGY ────────────────────────
            {cat:'Microbiology',color:'#16a34a',icon:'🦠',word:'GRAM STAIN',full:'Gram Positive vs Negative',
             letters:['G — Gram positive: thick peptidoglycan wall retains crystal violet purple','N — Negative: thin wall + outer membrane takes counterstain pink','+ — Gram+ cocci: Staphylococcus Streptococcus Enterococcus','+ — Gram+ rods: Bacillus Clostridium Listeria','- — Gram- cocci: Neisseria meningitidis gonorrhoeae','- — Gram- rods: E.coli Klebsiella Pseudomonas Salmonella'],
             pearl:'Gram stain + culture is the foundation of microbiological diagnosis'},
            {cat:'Microbiology',color:'#16a34a',icon:'🦠',word:'ANTIBIOTICS',full:'Antibiotic Classes and Mechanisms',
             letters:['A — Aminoglycosides: 30S ribosome inhibition gentamicin amikacin','T — Tetracyclines: 30S ribosome inhibition doxycycline','P — Penicillins and cephalosporins: cell wall beta-lactam ring','M — Macrolides and linezolid: 50S ribosome inhibition','F — Fluoroquinolones: DNA gyrase topoisomerase inhibition','T — Trimethoprim and sulphonamides: folate synthesis inhibition','V — Vancomycin: cell wall D-Ala-D-Ala target glycopeptide','P — Polymyxins: cell membrane disruption last resort'],
             pearl:'ESKAPE pathogens are the major antibiotic-resistant organisms to know'},
            {cat:'Microbiology',color:'#16a34a',icon:'🦠',word:'MRSA',full:'Staph Aureus Infections',
             letters:['S — Skin: impetigo cellulitis folliculitis abscess','T — Toxic shock syndrome TSST-1 toxin','A — Arthritis septic joint most common cause','P — Pneumonia post-influenza superinfection','H — Heart: endocarditis IV drug users','A — Abscesses coagulase positive pus forming','U — Urinary tract infections','R — Resistant MRSA treat with vancomycin or linezolid','E — Enterotoxin food poisoning preformed toxin','U — Uncommon: osteomyelitis meningitis','S — Scalded skin syndrome exfoliative toxin A'],
             pearl:'MRSA screen high-risk patients on admission; decolonise with mupirocin'},

            // ── CRANIAL NERVES ──────────────────────
            {cat:'Cranial Nerves',color:'#0f766e',icon:'🧬',word:'ON OLD OLYMPUS',full:'Cranial Nerve Names I-XII',
             letters:['I — Olfactory','II — Optic','III — Oculomotor','IV — Trochlear','V — Trigeminal','VI — Abducens','VII — Facial','VIII — Vestibulocochlear','IX — Glossopharyngeal','X — Vagus','XI — Accessory','XII — Hypoglossal'],
             pearl:'On Old Olympus Towering Tops A Finn And German Viewed Some Hops'},
            {cat:'Cranial Nerves',color:'#0f766e',icon:'🧬',word:'SSMMBBSSBM MM',full:'CN Types Sensory Motor Both',
             letters:['I — Sensory smell','II — Sensory vision','III — Motor eye muscles pupil','IV — Motor superior oblique','V — Both face sensation mastication','VI — Motor lateral rectus','VII — Both facial expression taste','VIII — Sensory hearing balance','IX — Both taste swallowing','X — Both parasympathetic sensory motor','XI — Motor SCM trapezius','XII — Motor tongue'],
             pearl:'Some Say Marry Money But My Brother Says Big Brains Matter More'},
            {cat:'Cranial Nerves',color:'#0f766e',icon:'🧬',word:'LR6 SO4',full:'Extraocular Muscle Innervation',
             letters:['LR6 — Lateral Rectus innervated by CN VI Abducens','SO4 — Superior Oblique innervated by CN IV Trochlear','III — Everything else: SR IR MR IO levator palpebrae','SR — Superior Rectus CN III','IR — Inferior Rectus CN III','MR — Medial Rectus CN III','IO — Inferior Oblique CN III'],
             pearl:'LR6 SO4 — all other extraocular muscles are CN III'},
            {cat:'Cranial Nerves',color:'#0f766e',icon:'🧬',word:'FACIAL VII',full:'CN VII Palsy Localisation',
             letters:['F — Forehead sparing = UMN central lesion stroke','A — All forehead affected = LMN peripheral lesion Bells','C — Causes LMN: Bells palsy parotid tumour Ramsay Hunt','I — Ipsilateral loss taste anterior two-thirds tongue','A — Affected lacrimation greater petrosal branch','L — Loss stapedius reflex hyperacusis'],
             pearl:'Forehead sparing = UMN because forehead has bilateral cortical representation'},
            {cat:'Cranial Nerves',color:'#0f766e',icon:'🧬',word:'LMN vs UMN',full:'Motor Neuron Lesion Signs',
             letters:['UMN — Upper motor neuron: brain or spinal cord lesion','UMN — Spasticity increased tone clasp knife','UMN — Hyperreflexia and Babinski positive upgoing plantar','UMN — No muscle wasting no fasciculations','LMN — Lower motor neuron: nerve root or muscle','LMN — Flaccidity decreased tone','LMN — Hyporeflexia or areflexia','LMN — Muscle wasting and fasciculations'],
             pearl:'UMN = UPPER = Upgoing plantar reflex Babinski sign'},
        ];

        // ── Mnemonic render function ─────────────────────────────
        function mnRender(data, filter, cat) {
            var container = document.getElementById('mn_panels');
            if (!container) return;
            filter = (filter || '').toLowerCase();
            cat = cat || 'all';
            var filtered = data.filter(function(m) {
                var matchCat = (cat === 'all' || m.cat === cat);
                var matchQ   = !filter ||
                    m.word.toLowerCase().includes(filter) ||
                    m.full.toLowerCase().includes(filter) ||
                    m.cat.toLowerCase().includes(filter) ||
                    m.letters.some(function(l){ return l.toLowerCase().includes(filter); });
                return matchCat && matchQ;
            });
            if (!filtered.length) {
                container.innerHTML = '<div style="text-align:center;padding:2.5rem 1rem;color:var(--text-secondary);font-size:0.85rem;">No mnemonics found</div>';
                return;
            }
            // Group by category
            var groups = {};
            filtered.forEach(function(m) {
                if (!groups[m.cat]) groups[m.cat] = { icon: m.icon, color: m.color, items: [] };
                groups[m.cat].items.push(m);
            });
            container.innerHTML = Object.entries(groups).map(function(e) {
                var catName = e[0], g = e[1];
                return '<div style="margin-bottom:1.1rem;">' +
                    '<div style="font-size:0.68rem;font-weight:700;text-transform:uppercase;letter-spacing:0.07em;color:var(--text-secondary);margin-bottom:0.5rem;display:flex;align-items:center;gap:0.3rem;">' +
                        '<span>' + g.icon + '</span><span>' + catName + '</span>' +
                    '</div>' +
                    g.items.map(function(m) {
                        var lettersHtml = m.letters.map(function(l) {
                            var parts = l.split(' — ');
                            var key = parts[0], rest = parts.slice(1).join(' — ');
                            return '<div style="display:flex;align-items:flex-start;gap:0.4rem;padding:0.22rem 0;border-bottom:1px solid var(--border);font-size:0.77rem;line-height:1.4;">' +
                                '<span style="font-weight:800;color:' + m.color + ';flex-shrink:0;min-width:1.4rem;">' + key + '</span>' +
                                '<span style="color:var(--text-primary);">' + rest + '</span>' +
                            '</div>';
                        }).join('');
                        return '<div style="background:var(--surface);border:1px solid var(--border);border-radius:14px;padding:0.85rem;margin-bottom:0.6rem;box-shadow:var(--shadow);">' +
                            '<div style="display:flex;align-items:center;gap:0.5rem;margin-bottom:0.6rem;">' +
                                '<div style="background:' + m.color + ';color:white;border-radius:8px;padding:0.2rem 0.65rem;font-size:0.88rem;font-weight:800;letter-spacing:0.02em;flex-shrink:0;">' + m.word + '</div>' +
                                '<div style="font-size:0.72rem;font-weight:600;color:var(--text-secondary);line-height:1.3;">' + m.full + '</div>' +
                            '</div>' +
                            '<div style="margin-bottom:0.5rem;">' + lettersHtml + '</div>' +
                            '<div style="background:rgba(245,158,11,0.09);border-left:3px solid #f59e0b;border-radius:0 8px 8px 0;padding:0.35rem 0.6rem;font-size:0.7rem;color:#92400e;line-height:1.45;">&#x1F4A1; ' + m.pearl + '</div>' +
                        '</div>';
                    }).join('') +
                '</div>';
            }).join('');
        }

        function mnSearch(val) {
            var cat = document.getElementById('mn_cat_filter') ? document.getElementById('mn_cat_filter').value : 'all';
            var activeTab = document.querySelector('.mn-tab.mn-active');
            cat = activeTab ? activeTab.dataset.cat : 'all';
            mnRender(MN_DATA, val, cat);
        }

        function mnTabClick(btn, cat, color) {
            document.querySelectorAll('.mn-tab').forEach(function(t) {
                t.classList.remove('mn-active');
                t.style.background = 'var(--surface)';
                t.style.color = 'var(--text-primary)';
                t.style.borderColor = 'var(--border)';
            });
            btn.classList.add('mn-active');
            btn.style.background = color;
            btn.style.color = 'white';
            btn.style.borderColor = color;
            var q = document.getElementById('mn_search');
            mnRender(MN_DATA, q ? q.value : '', cat);
        }


        // ═══════════════════════════════════════════
        // MEDICAL GLOSSARY (Offline Dictionary)
        // ═══════════════════════════════════════════
        // GLOSSARY_DATA is intentionally empty.
        // Terms will be added later organised by classes and sub-classes.
        const GLOSSARY_DATA = []

        // ── SYNONYM / DISEASE SEARCH DATA ────────────────────────────
        // Each entry maps a primary medical term to its DISEASE_NAV location
        // (di = system index, si = subcategory index or null for system level)
        // plus a rich synonym list covering medical, layman, abbreviation, and
        // local/Hindi-English (Hinglish) terms.
        var SYNONYM_DATA = [
            { id:'alzheimers', name:"Alzheimer's Disease", di:12, si:1,
              synonyms:['alzheimer','alzheimers','dementia','memory loss','forgetfulness disease','bhoolne ki bimari','senile dementia','neurodegenerative dementia','progressive memory loss','cognitive decline'] },
            { id:'parkinsons', name:"Parkinson's Disease", di:12, si:1,
              synonyms:['parkinson','parkinsons','tremor disease','shaking palsy','hand tremor disease','resting tremor','bradykinesia','rigidity disease','dopamine disorder'] },
            { id:'cushings', name:"Cushing's Syndrome", di:3, si:2,
              synonyms:['cushings','cushing syndrome','cortisol excess','adrenal excess','moon face disease','buffalo hump','cortisol disease','hypercortisolism'] },
            { id:'addisons', name:"Addison's Disease", di:3, si:2,
              synonyms:['addisons','addison disease','adrenal insufficiency','primary adrenal insufficiency','cortisol deficiency','low cortisol','adrenal failure'] },
            { id:'crohns', name:"Crohn's Disease", di:5, si:4,
              synonyms:['crohn','crohns disease','inflammatory bowel disease','ibd','chronic diarrhea disease','bowel inflammation','intestinal inflammation','crohn disease'] },
            { id:'abdominal_pain', name:'Abdominal Pain', di:5, si:null,
              synonyms:['abdominal pain','stomach pain','tummy pain','belly pain','stomach ache','gas pain','abdomen pain','pet dard','pet mein dard','pait dard','stomach cramps','abdominal cramp'] },
            { id:'acne', name:'Acne', di:1, si:1,
              synonyms:['acne','pimples','acne vulgaris','munahase','blackheads','whiteheads','cystic acne','hormonal acne','teenage pimples'] },
            { id:'aki', name:'Acute Kidney Injury', di:19, si:3,
              synonyms:['aki','acute kidney injury','acute renal failure','arf','sudden kidney failure','acute kidney failure','kidney shutdown'] },
            { id:'anaphylaxis', name:'Anaphylaxis', di:9, si:2,
              synonyms:['anaphylaxis','severe allergy','allergic shock','anaphylactic shock','epipen','severe allergic reaction','allergy emergency'] },
            { id:'anemia', name:'Anemia', di:7, si:0,
              synonyms:['anemia','anaemia','low hemoglobin','low hb','iron deficiency','khoon ki kami','weakness blood','blood deficiency','iron deficiency anemia','folic acid deficiency','vitamin b12 deficiency anemia','pernicious anemia','sickle cell'] },
            { id:'anxiety', name:'Anxiety Disorder', di:18, si:1,
              synonyms:['anxiety','anxiety disorder','panic attack','ghabrahat','nervousness disorder','generalised anxiety','gad','social anxiety','phobia','panic disorder','ocd','obsessive compulsive disorder','ptsd','post traumatic stress'] },
            { id:'appendicitis', name:'Appendicitis', di:5, si:3,
              synonyms:['appendicitis','appendix pain','right side stomach pain','appendix inflammation','appendix operation','appendectomy','acute appendicitis'] },
            { id:'asthma', name:'Asthma', di:21, si:0,
              synonyms:['asthma','breathing problem','breathlessness','wheezing','saans ki taklif','dama','bronchial asthma','reactive airway disease','inhaler disease','allergic asthma','childhood asthma','occupational asthma'] },
            { id:'back_pain', name:'Back Pain', di:11, si:3,
              synonyms:['back pain','lower back pain','lumbar pain','spine pain','kamar dard','disc problem','herniated disc','slipped disc','sciatica','lumbar spondylosis','lumbago','backache'] },
            { id:'fracture', name:'Bone Fracture', di:11, si:0,
              synonyms:['fracture','bone fracture','broken bone','haddi tootna','stress fracture','compression fracture','pathological fracture'] },
            { id:'breast_cancer', name:'Breast Cancer', di:15, si:0,
              synonyms:['breast cancer','mammary cancer','invasive breast cancer','ductal carcinoma','lobular carcinoma','her2 positive','triple negative breast cancer','sthanagrahi cancer','sysna cancer'] },
            { id:'arrhythmia', name:'Cardiac Arrhythmia', di:0, si:3,
              synonyms:['irregular heartbeat','arrhythmia','heart rhythm disorder','palpitations','atrial fibrillation','afib','af','bradycardia','tachycardia','slow heart rate','fast heart rate','heart flutter','dil ki dhadkan','svt'] },
            { id:'cataract', name:'Cataract', di:4, si:2,
              synonyms:['cataract','cloudy lens','motiyabind','eye clouding','lens opacity','cataract surgery','visual clouding','age related cataract'] },
            { id:'ckd', name:'Chronic Kidney Disease', di:19, si:4,
              synonyms:['ckd','chronic kidney disease','kidney failure','renal failure','kidney damage','gurdey ki bimari','renal insufficiency','end stage renal disease','esrd','dialysis disease','kidney function low'] },
            { id:'colon_cancer', name:'Colorectal Cancer', di:15, si:0,
              synonyms:['colorectal cancer','colon cancer','rectal cancer','bowel cancer','colorectal carcinoma','adenocarcinoma colon','large bowel cancer'] },
            { id:'copd', name:'COPD', di:21, si:0,
              synonyms:['copd','chronic obstructive pulmonary disease','emphysema','chronic bronchitis','smokers lung','long term cough','chronic cough','obstructive lung disease','barrel chest'] },
            { id:'dvt', name:'Deep Vein Thrombosis', di:7, si:1,
              synonyms:['dvt','deep vein thrombosis','leg clot','blood clot leg','venous thrombosis','leg swelling clot','vein clot','thrombophlebitis'] },
            { id:'depression', name:'Depression', di:18, si:0,
              synonyms:['depression','major depressive disorder','mdd','sadness disease','clinical depression','unipolar depression','dysthymia','persistent depressive disorder','bipolar depression','postpartum depression','anhedonia','low mood disorder'] },
            { id:'dka', name:'Diabetic Ketoacidosis', di:10, si:0,
              synonyms:['dka','diabetic ketoacidosis','diabetic coma','diabetes emergency','ketoacidosis','acidosis diabetes','sugar coma','ketone diabetes'] },
            { id:'diabetic_retinopathy', name:'Diabetic Retinopathy', di:4, si:1,
              synonyms:['diabetic retinopathy','diabetes eye','retina damage diabetes','diabetic eye disease','retinopathy','macular degeneration diabetes'] },
            { id:'ectopic', name:'Ectopic Pregnancy', di:14, si:0,
              synonyms:['ectopic pregnancy','tubal pregnancy','fallopian tube pregnancy','ectopic','extrauterine pregnancy'] },
            { id:'eczema', name:'Eczema', di:1, si:1,
              synonyms:['eczema','atopic dermatitis','skin itching','khujli','dermatitis','atopic eczema','skin rash itching','dry itchy skin','allergic skin','contact dermatitis'] },
            { id:'epilepsy', name:'Epilepsy', di:12, si:2,
              synonyms:['epilepsy','seizure','fits','mrigirog','convulsions','epileptic seizure','tonic clonic seizure','grand mal','absence seizure','petit mal','epileptic fit','brain seizure','jerking fits'] },
            { id:'gallstones', name:'Gallstones', di:8, si:1,
              synonyms:['gallstones','gall stones','gallbladder stone','cholecystitis','bile stones','pitte ki pathri','gallbladder pain','cholelithiasis','biliary colic'] },
            { id:'gerd', name:'GERD', di:5, si:0,
              synonyms:['gerd','acid reflux','heartburn','gastroesophageal reflux disease','acidity','acid regurgitation','chronic acidity','hyperacidity','pet mein jalan','acid peptic disease','reflux esophagitis'] },
            { id:'gestational_diabetes', name:'Gestational Diabetes', di:14, si:0,
              synonyms:['gestational diabetes','pregnancy sugar','diabetes in pregnancy','gdm','sugar in pregnancy','garbhavastha madhumeh'] },
            { id:'glaucoma', name:'Glaucoma', di:4, si:3,
              synonyms:['glaucoma','eye pressure','intraocular pressure','iop high','optic nerve damage eye','kaanch bimar','open angle glaucoma','angle closure glaucoma'] },
            { id:'gout', name:'Gout', di:10, si:null,
              synonyms:['gout','uric acid high','hyperuricemia','gouty arthritis','big toe pain','uric acid joint pain','vat rog','joint uric acid'] },
            { id:'myocardial_infarction', name:'Heart Attack', di:0, si:1,
              synonyms:['myocardial infarction','mi','heart attack','cardiac attack','heart blockage','dil ka dora','dil ka daura','heart block','cardiac infarction','acute mi','stemi','nstemi','heart failure attack'] },
            { id:'heart_failure', name:'Heart Failure', di:0, si:2,
              synonyms:['cardiac failure','chf','congestive heart failure','weak heart','heart weakness','dil ki kamzori','pump failure','left heart failure','right heart failure','heart pump failure','fluid in lungs'] },
            { id:'hemophilia', name:'Hemophilia', di:7, si:1,
              synonyms:['hemophilia','haemophilia','bleeding disorder','clotting disorder','factor deficiency','hemophilia a','hemophilia b','royal disease'] },
            { id:'hepatitis_b', name:'Hepatitis B', di:8, si:0,
              synonyms:['hepatitis b','hbv','hep b','jaundice hepatitis','liver hepatitis b','liver virus b','hepatitis b virus','chronic hepatitis b'] },
            { id:'hepatitis_c', name:'Hepatitis C', di:8, si:0,
              synonyms:['hepatitis c','hcv','hep c','liver hepatitis c','hepatitis c virus','chronic hepatitis c','silent hepatitis'] },
            { id:'hiv', name:'HIV / AIDS', di:9, si:0,
              synonyms:['hiv','aids','hiv aids','human immunodeficiency virus','acquired immune deficiency','immune deficiency','hiv positive','art treatment'] },
            { id:'hyperkalemia', name:'Hyperkalemia', di:10, si:2,
              synonyms:['hyperkalemia','high potassium','potassium excess','potassium high blood','electrolyte excess'] },
            { id:'hyperlipidemia', name:'Hyperlipidemia', di:10, si:1,
              synonyms:['hyperlipidemia','high cholesterol','cholesterol problem','dyslipidemia','high triglycerides','hypercholesterolemia','bad cholesterol','ldl high','lipid disorder','fatty blood'] },
            { id:'hypertension', name:'Hypertension', di:0, si:0,
              synonyms:['high blood pressure','high bp','htn','hypertensive','bp high','blood pressure high','bp problem','uchcha rakatchap','high pressure','systolic hypertension','essential hypertension','primary hypertension'] },
            { id:'hyperthyroidism', name:'Hyperthyroidism', di:3, si:0,
              synonyms:['hyperthyroidism','overactive thyroid','thyroid high','graves disease','toxic goiter','thyrotoxicosis','high thyroid','weight loss thyroid','thyroid excess'] },
            { id:'hyponatremia', name:'Hyponatremia', di:10, si:2,
              synonyms:['hyponatremia','low sodium','sodium deficiency','low salt blood','sodi low','sodium low blood','electrolyte imbalance'] },
            { id:'hypothyroidism', name:'Hypothyroidism', di:3, si:0,
              synonyms:['hypothyroidism','underactive thyroid','thyroid low','thyroid problem','low thyroid','thyroid deficiency','hashimoto','hashimotos thyroiditis','myxedema','weight gain thyroid','thyroid hormone deficiency'] },
            { id:'ibs', name:'Irritable Bowel Syndrome', di:5, si:4,
              synonyms:['ibs','irritable bowel syndrome','irritable bowel','spastic colon','nervous stomach','functional bowel disorder','chronic loose motions','stomach cramps chronic'] },
            { id:'ischemic_heart', name:'Ischemic Heart Disease', di:0, si:1,
              synonyms:['coronary artery disease','cad','coronary heart disease','chd','heart blockage','blocked arteries','chest pain on exertion','angina','stable angina','unstable angina','ischemic heart','coronary disease'] },
            { id:'jaundice', name:'Jaundice', di:8, si:0,
              synonyms:['jaundice','yellow skin','yellowness','pagliaa','yellow eyes','icterus','bilirubin high','yellowish skin','hepatic jaundice','neonatal jaundice','peelia'] },
            { id:'kawasaki', name:'Kawasaki Disease', di:17, si:null,
              synonyms:['kawasaki','kawasaki disease','mucocutaneous lymph node syndrome','fever rash child','prolonged fever child'] },
            { id:'kidney_stones', name:'Kidney Stones', di:19, si:5,
              synonyms:['kidney stones','renal calculi','urinary stones','gurdey ki pathri','nephrolithiasis','kidney stone','urolithiasis','renal stone','stone in kidney','pathri'] },
            { id:'leukemia', name:'Leukemia', di:7, si:3,
              synonyms:['leukemia','leukaemia','blood cancer','white blood cell cancer','aml','cml','all','cll','acute leukemia','chronic leukemia','bone marrow cancer','khoon ka cancer'] },
            { id:'cirrhosis', name:'Liver Cirrhosis', di:8, si:0,
              synonyms:['cirrhosis','liver cirrhosis','liver damage','fibrosis liver','alcoholic liver disease','liver scarring','liver failure','jigar ki kharaabi','end stage liver disease','nafld','fatty liver disease','nash'] },
            { id:'lung_cancer', name:'Lung Cancer', di:15, si:0,
              synonyms:['lung cancer','pulmonary cancer','nsclc','sclc','non small cell lung cancer','small cell lung cancer','lung malignancy','phepde ka cancer'] },
            { id:'migraine', name:'Migraine', di:12, si:null,
              synonyms:['migraine','severe headache','one sided headache','migrain','aura headache','vascular headache','migraine attack','chronic migraine','throbbing headache','light sensitivity headache'] },
            { id:'jaundice_newborn', name:'Neonatal Jaundice', di:17, si:0,
              synonyms:['neonatal jaundice','newborn jaundice','baby jaundice','neonatal hyperbilirubinemia','physiological jaundice','newborn yellow','shishu peelia'] },
            { id:'nephrotic', name:'Nephrotic Syndrome', di:19, si:0,
              synonyms:['nephrotic syndrome','protein in urine','proteinuria','swelling kidney','edema kidney disease','albumin urine','minimal change disease'] },
            { id:'obesity', name:'Obesity', di:10, si:null,
              synonyms:['obesity','overweight','mota pan','excess weight','bmi high','fat disease','morbid obesity','weight problem'] },
            { id:'organophosphate', name:'Organophosphate Poisoning', di:23, si:1,
              synonyms:['organophosphate poisoning','pesticide poisoning','insecticide poisoning','op poisoning','keetnashak zeher','cholinergic toxidrome','acetylcholine excess poisoning'] },
            { id:'osteoarthritis', name:'Osteoarthritis', di:11, si:1,
              synonyms:['osteoarthritis','oa','degenerative joint disease','knee pain','joint wear and tear','spondylosis','knee arthritis','hip arthritis','bone on bone'] },
            { id:'osteoporosis', name:'Osteoporosis', di:11, si:0,
              synonyms:['osteoporosis','weak bones','bone loss','low bone density','brittle bones','haddi kamzori','osteopenia','fracture disease','bone thinning'] },
            { id:'otitis', name:'Otitis Media', di:2, si:0,
              synonyms:['otitis media','ear infection','middle ear infection','ear pain child','otalgia','acute otitis','chronic otitis','kaan dard','ear discharge'] },
            { id:'paracetamol_od', name:'Paracetamol Overdose', di:23, si:0,
              synonyms:['paracetamol overdose','acetaminophen overdose','tylenol overdose','paracetamol toxicity','liver toxicity drug','crocin overdose','panadol overdose'] },
            { id:'peptic_ulcer', name:'Peptic Ulcer', di:5, si:1,
              synonyms:['peptic ulcer','stomach ulcer','gastric ulcer','duodenal ulcer','ulcer stomach','h pylori ulcer','acidity ulcer','pait ka nazar','burning stomach'] },
            { id:'peripheral_vascular', name:'Peripheral Vascular Disease', di:0, si:6,
              synonyms:['pvd','peripheral artery disease','pad','leg artery blockage','poor circulation legs','cold feet blockage','claudication','leg pain walking','buerger disease'] },
            { id:'pneumonia', name:'Pneumonia', di:21, si:1,
              synonyms:['pneumonia','lung infection','chest infection','niwmonia','bacterial pneumonia','viral pneumonia','community acquired pneumonia','cap','aspiration pneumonia','walking pneumonia','atypical pneumonia'] },
            { id:'preeclampsia', name:'Preeclampsia', di:14, si:0,
              synonyms:['preeclampsia','pregnancy hypertension','high bp pregnancy','toxemia','pre eclampsia','pregnancy swelling high bp','gestational hypertension','hellp syndrome'] },
            { id:'prostate_cancer', name:'Prostate Cancer', di:15, si:0,
              synonyms:['prostate cancer','prostate carcinoma','psa high cancer','prostatic cancer','prostate malignancy'] },
            { id:'psoriasis', name:'Psoriasis', di:1, si:1,
              synonyms:['psoriasis','skin scaling','plaque psoriasis','silvery scales skin','psoriatic skin','chronic skin disease','psoriatic arthritis','skin flaking'] },
            { id:'pulmonary_embolism', name:'Pulmonary Embolism', di:21, si:4,
              synonyms:['pe','pulmonary embolism','blood clot in lung','lung clot','pulmonary thromboembolism','dvt clot lung','sudden breathlessness clot'] },
            { id:'rheumatoid', name:'Rheumatoid Arthritis', di:9, si:1,
              synonyms:['rheumatoid arthritis','ra','joint inflammation','autoimmune arthritis','rheumatoid','morning stiffness disease','symmetric arthritis','ra disease'] },
            { id:'schizophrenia', name:'Schizophrenia', di:18, si:2,
              synonyms:['schizophrenia','psychosis','hallucination disease','hearing voices','paranoia','delusional disorder','mental illness','pagalpan','psychiatric disorder','split personality','paranoid schizophrenia'] },
            { id:'sinusitis', name:'Sinusitis', di:2, si:1,
              synonyms:['sinusitis','sinus infection','nasal congestion infection','sinus pain','chronic sinusitis','allergic sinusitis','sinus headache','nasal sinusitis'] },
            { id:'snake_bite', name:'Snake Bite', di:23, si:1,
              synonyms:['snake bite','snakebite','viper bite','cobra bite','venomous snake bite','saanp ka kaatna','envenomation','neurotoxic snake bite','hemotoxic snake bite'] },
            { id:'stroke', name:'Stroke', di:12, si:0,
              synonyms:['stroke','brain attack','brain stroke','cva','cerebrovascular accident','paralysis','laqwa','brain clot','brain hemorrhage','ischemic stroke','hemorrhagic stroke','tia','mini stroke','transient ischemic attack','facial droop','sudden weakness'] },
            { id:'lupus', name:'Systemic Lupus Erythematosus', di:9, si:1,
              synonyms:['lupus','sle','systemic lupus','butterfly rash disease','autoimmune disease','lupus erythematosus','connective tissue disease lupus'] },
            { id:'tonsillitis', name:'Tonsillitis', di:2, si:2,
              synonyms:['tonsillitis','tonsil infection','sore throat tonsils','gale ki ganth','tonsil swelling','recurrent tonsillitis','strep throat','gala dard'] },
            { id:'tuberculosis', name:'Tuberculosis', di:21, si:1,
              synonyms:['tb','tuberculosis','lung tb','pulmonary tb','consumption','white plague','rajayakshma','kshay rog','mycobacterium tuberculosis','active tb','latent tb','extrapulmonary tb'] },
            { id:'diabetes_t1', name:'Type 1 Diabetes', di:10, si:0,
              synonyms:['type 1 diabetes','t1dm','juvenile diabetes','insulin dependent diabetes','iddm','autoimmune diabetes','childhood diabetes','type one diabetes'] },
            { id:'diabetes_t2', name:'Type 2 Diabetes', di:10, si:0,
              synonyms:['type 2 diabetes','t2dm','sugar disease','madhumeh','diabetes mellitus','high blood sugar','sugar ki bimari','non insulin dependent diabetes','niddm','adult onset diabetes','type two diabetes','prediabetes','insulin resistance'] },
            { id:'uti', name:'Urinary Tract Infection', di:19, si:5,
              synonyms:['uti','urinary tract infection','urine infection','bladder infection','cystitis','peshab mein jalan','dysuria','painful urination','frequent urination infection','urethra infection'] },
            { id:'urticaria', name:'Urticaria', di:1, si:1,
              synonyms:['urticaria','hives','skin hives','pitti','allergic rash','wheals','itchy bumps skin','allergic skin reaction','chronic urticaria'] },
        ];

        var glossaryHistory = [];

        function glossaryFocus() {
            setTimeout(function(){
                var inp = document.getElementById('glossary_input');
                if (inp) inp.focus();
            }, 300);
        }

        function glossarySearch() {
            var inp = document.getElementById('glossary_input');
            if (!inp) return;
            var term = inp.value.trim();
            if (!term) {
                inp.placeholder = 'Please type a medical term first...';
                inp.focus();
                return;
            }
            glossaryAcClose();
            glossaryLookup(term);
        }

        function glossaryChip(term) {
            var inp = document.getElementById('glossary_input');
            if (inp) inp.value = term;
            glossaryAcClose();
            glossaryLookup(term);
        }

        // ── AUTOCOMPLETE ENGINE ───────────────────────────────────
        // Builds a flat suggestion index from GLOSSARY_DATA terms
        // AND all DISEASE_NAV system names + subcategory names.
        // Each entry carries a type, label, sublabel, icon, and action.

        var _gAcIdx = null;
        var _gAcSel = -1;   // keyboard cursor index

        function _gBuildIndex() {
            if (_gAcIdx) return _gAcIdx;
            var idx = [];

            // 1. Glossary terms (full definitions)
            GLOSSARY_DATA.forEach(function(d) {
                idx.push({
                    type: 'term',
                    icon: '📖',
                    label: d.term,
                    sub: d.cat,
                    keywords: d.term.toLowerCase() + ' ' + (d.cat || '').toLowerCase()
                        + (d.synonyms ? ' ' + d.synonyms.join(' ').toLowerCase() : ''),
                    action: function(term) { return function() { glossaryChip(term); }; }(d.term)
                });
            });

            // 2. Synonym data entries — each entry's keywords include all synonyms
            SYNONYM_DATA.forEach(function(d) {
                var sys = DISEASE_NAV[d.di];
                var parentName = sys ? sys.sys : '';
                var subNames = d.synonyms.slice(0,4).join(', ');
                idx.push({
                    type: 'disease',
                    icon: sys ? sys.icon : '🏥',
                    label: d.name,
                    sub: parentName + (subNames ? ' · ' + subNames : ''),
                    keywords: d.name.toLowerCase() + ' ' + d.synonyms.join(' ').toLowerCase() + ' ' + parentName.toLowerCase(),
                    action: function(di, si) { return function() {
                        glossaryAcClose();
                        showDiseaseDetail(di, si);
                    }; }(d.di, d.si)
                });
            });

            // 3. Disease system classes
            DISEASE_NAV.forEach(function(d, di) {
                idx.push({
                    type: 'system',
                    icon: d.icon,
                    label: d.sys,
                    sub: 'Disease System · ' + d.subs.length + ' subcategories',
                    keywords: d.sys.toLowerCase(),
                    action: function(i) { return function() {
                        glossaryAcClose();
                        gInlineOpenSys(i);
                    }; }(di)
                });

                // 4. Subcategories
                d.subs.forEach(function(s, si) {
                    idx.push({
                        type: 'sub',
                        icon: d.icon,
                        label: s,
                        sub: d.sys,
                        keywords: s.toLowerCase() + ' ' + d.sys.toLowerCase(),
                        action: function(i, j) { return function() {
                            glossaryAcClose();
                            gInlineOpenSub(i, j);
                        }; }(di, si)
                    });
                });
            });

            _gAcIdx = idx;
            return idx;
        }

        // Score + rank suggestions for a query string
        function _gScore(item, q) {
            var lbl = item.label.toLowerCase();
            var kw  = item.keywords;
            var score = 0;
            if (lbl === q)                   score += 100;
            else if (lbl.startsWith(q))      score += 60;
            else if (lbl.includes(q))        score += 30;
            if (kw.includes(q))              score += 15;
            // word-level partial
            q.split(' ').forEach(function(w) {
                if (w.length > 1 && kw.includes(w)) score += 5;
            });
            // type boost
            if (item.type === 'term')    score += 8;
            if (item.type === 'disease') score += 6;
            if (item.type === 'system')  score += 2;
            return score;
        }

        function glossaryAutoComplete(val) {
            var drop = document.getElementById('glossary_ac');
            if (!drop) return;
            _gAcSel = -1;

            var q = val.trim().toLowerCase();
            if (!q) { glossaryAcClose(); return; }

            var idx = _gBuildIndex();
            var results = idx.map(function(item) {
                return { item: item, score: _gScore(item, q) };
            }).filter(function(r) { return r.score > 0; })
              .sort(function(a, b) { return b.score - a.score; })
              .slice(0, 8);

            if (!results.length) { glossaryAcClose(); return; }

            // Group by type for visual separation
            var typeOrder = ['term', 'disease', 'system', 'sub'];
            var typeLabels = { term: 'Glossary Terms', disease: 'Diseases', system: 'Disease Systems', sub: 'Subcategories' };
            var groups = {};
            results.forEach(function(r) {
                var t = r.item.type;
                if (!groups[t]) groups[t] = [];
                groups[t].push(r.item);
            });

            function esc(s) { return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;'); }
            function hi(text, q) {
                var re = new RegExp('(' + q.replace(/[.*+?^${}()|[\]\\]/g,'\\$&') + ')', 'gi');
                return esc(text).replace(re, '<mark style="background:rgba(16,185,129,0.18);color:#059669;border-radius:2px;padding:0 1px;font-weight:700;">$1</mark>');
            }

            var html = '';
            var itemIdx = 0;
            var flatItems = [];

            typeOrder.forEach(function(t) {
                if (!groups[t]) return;
                html += '<div style="padding:0.3rem 0.8rem 0.15rem;font-size:0.65rem;font-weight:700;text-transform:uppercase;letter-spacing:0.08em;color:var(--text-secondary);background:var(--background);">'
                      + typeLabels[t] + '</div>';
                groups[t].forEach(function(item) {
                    var idx2 = itemIdx++;
                    flatItems.push(item);
                    html += '<div class="gac-item" data-idx="' + idx2 + '" '
                          + 'onmousedown="event.preventDefault();_gAcPick(' + idx2 + ')" '
                          + 'style="display:flex;align-items:center;gap:0.6rem;padding:0.55rem 0.8rem;cursor:pointer;transition:background 0.12s;"'
                          + 'onmouseover="this.style.background=\'var(--background)\'" '
                          + 'onmouseout="if(_gAcSel!==' + idx2 + ')this.style.background=\'\'">';
                    html += '<div style="width:30px;height:30px;border-radius:8px;background:rgba(16,185,129,0.1);display:flex;align-items:center;justify-content:center;font-size:0.95rem;flex-shrink:0;">' + item.icon + '</div>';
                    html += '<div style="flex:1;min-width:0;">';
                    html += '<div style="font-size:0.82rem;font-weight:600;color:var(--text-primary);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">' + hi(item.label, q) + '</div>';
                    html += '<div style="font-size:0.68rem;color:var(--text-secondary);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">' + esc(item.sub) + '</div>';
                    html += '</div>';
                    html += '<span style="font-size:0.7rem;color:var(--text-secondary);">›</span>';
                    html += '</div>';
                });
            });

            drop.innerHTML = html;
            drop._flatItems = flatItems;
            drop.style.display = 'block';
        }

        // Pick item by flat index
        function _gAcPick(idx2) {
            var drop = document.getElementById('glossary_ac');
            if (!drop || !drop._flatItems) return;
            var item = drop._flatItems[idx2];
            if (!item) return;
            // Fill input with the label
            var inp = document.getElementById('glossary_input');
            if (inp) inp.value = item.label;
            glossaryAcClose();
            item.action();
        }

        // Keyboard navigation inside the dropdown
        function glossaryInputKey(e) {
            var drop = document.getElementById('glossary_ac');
            if (e.key === 'Enter') {
                if (drop && drop.style.display !== 'none' && _gAcSel >= 0) {
                    e.preventDefault();
                    _gAcPick(_gAcSel);
                } else {
                    glossarySearch();
                }
                return;
            }
            if (e.key === 'Escape') { glossaryAcClose(); return; }

            if (!drop || drop.style.display === 'none') return;
            var items = drop.querySelectorAll('.gac-item');
            if (!items.length) return;

            if (e.key === 'ArrowDown') {
                e.preventDefault();
                _gAcSel = Math.min(_gAcSel + 1, items.length - 1);
            } else if (e.key === 'ArrowUp') {
                e.preventDefault();
                _gAcSel = Math.max(_gAcSel - 1, 0);
            } else { return; }

            items.forEach(function(el, i) {
                el.style.background = i === _gAcSel ? 'var(--background)' : '';
            });
            items[_gAcSel].scrollIntoView({ block: 'nearest' });
        }

        function glossaryAcClose() {
            var drop = document.getElementById('glossary_ac');
            if (drop) { drop.style.display = 'none'; drop._flatItems = null; }
            _gAcSel = -1;
        }

        // Close dropdown when clicking outside
        document.addEventListener('click', function(e) {
            if (!e.target.closest('#glossary_input') && !e.target.closest('#glossary_ac')) {
                glossaryAcClose();
            }
        });

        // ── INLINE BROWSE HELPERS ─────────────────────────────────
        // Open a specific system (and optionally sub) in the browse list,
        // scrolling it into view — called when user picks from autocomplete.

        // Called when user picks a system/sub from autocomplete — navigate to detail page
        function gInlineOpenSys(di) {
            showDiseaseDetail(di, null);
        }

        function gInlineOpenSub(di, si) {
            showDiseaseDetail(di, si);
        }


        function glossaryLookup(term) {
            var resultEl = document.getElementById('glossary_result');
            if (!resultEl) return;

            var q = term.toLowerCase().trim();

            // ── 1. Try GLOSSARY_DATA (full definitions) ──────────────
            var match = GLOSSARY_DATA.find(function(d){ return d.term.toLowerCase() === q; });
            if (!match) match = GLOSSARY_DATA.find(function(d){ return d.term.toLowerCase().startsWith(q); });
            if (!match) match = GLOSSARY_DATA.find(function(d){ return d.term.toLowerCase().includes(q); });
            if (!match) match = GLOSSARY_DATA.find(function(d){ return q.includes(d.term.toLowerCase()); });
            if (!match && q.split(' ')[0].length > 3) match = GLOSSARY_DATA.find(function(d){ return d.term.toLowerCase().includes(q.split(' ')[0]); });
            // Also check synonyms on GLOSSARY_DATA entries
            if (!match) match = GLOSSARY_DATA.find(function(d){ return d.synonyms && d.synonyms.some(function(s){ return s.toLowerCase() === q; }); });
            if (!match) match = GLOSSARY_DATA.find(function(d){ return d.synonyms && d.synonyms.some(function(s){ return s.toLowerCase().includes(q) || q.includes(s.toLowerCase()); }); });

            if (match) {
                // Render glossary definition card (existing logic)
                _renderGlossaryCard(match, term);
                return;
            }

            // ── 2. Try SYNONYM_DATA → navigate to disease detail page ─
            var synMatch = _synonymSearch(q);
            if (synMatch) {
                // Record in history
                glossaryHistory = glossaryHistory.filter(function(h){ return h.term !== synMatch.name; });
                glossaryHistory.unshift({ term: synMatch.name, category: _getDiseaseParent(synMatch), type: 'search' });
                if (glossaryHistory.length > 20) glossaryHistory.pop();
                if (typeof glossaryUpdateHistory === 'function') glossaryUpdateHistory();
                gBrowseHide();
                // Show synonym redirect card briefly then navigate
                resultEl.innerHTML = _renderSynonymRedirect(synMatch, term);
                // Auto-navigate to disease page after brief moment
                setTimeout(function(){ showDiseaseDetail(synMatch.di, synMatch.si); }, 500);
                return;
            }

            // ── 3. No match anywhere — show suggestions ───────────────
            var suggestions = [];
            // Partial synonym matches for suggestions
            SYNONYM_DATA.forEach(function(d) {
                var allTerms = [d.name.toLowerCase()].concat(d.synonyms.map(function(s){ return s.toLowerCase(); }));
                var hit = allTerms.some(function(t){ return t.includes(q) || q.includes(t) || (q.length > 2 && t.startsWith(q[0])); });
                if (hit && suggestions.length < 6) suggestions.push(d.name);
            });
            if (!suggestions.length) {
                suggestions = SYNONYM_DATA.filter(function(d){ return d.name.toLowerCase()[0] === q[0]; }).slice(0,5).map(function(d){ return d.name; });
            }
            resultEl.innerHTML = '<div style="background:var(--surface);border:1px solid var(--border);border-radius:14px;padding:1.25rem;text-align:center;">'
                + '<div style="font-size:1.5rem;margin-bottom:0.5rem;">🔍</div>'
                + '<div style="font-size:0.88rem;font-weight:700;color:var(--text-primary);margin-bottom:0.3rem;">No match for &quot;' + term + '&quot;</div>'
                + '<div style="font-size:0.75rem;color:var(--text-secondary);margin-bottom:0.75rem;">Did you mean?</div>'
                + '<div style="display:flex;flex-wrap:wrap;gap:0.4rem;justify-content:center;">'
                + suggestions.map(function(s){ return '<button onclick="glossaryChip(\'' + s.replace(/'/g,"\'") + '\')" style="background:rgba(16,185,129,0.1);border:1px solid rgba(16,185,129,0.3);color:#059669;padding:0.3rem 0.75rem;border-radius:12px;font-size:0.75rem;font-weight:600;cursor:pointer;">' + s + '</button>'; }).join('')
                + '</div></div>';
            gBrowseHide();
        }

        // ── SYNONYM SEARCH ────────────────────────────────────────────
        // Returns the best SYNONYM_DATA entry for query q, or null.
        function _synonymSearch(q) {
            var best = null, bestScore = 0;
            SYNONYM_DATA.forEach(function(d) {
                var score = 0;
                var name = d.name.toLowerCase();
                // Primary name matches
                if (name === q)              score = 100;
                else if (name.startsWith(q)) score = 80;
                else if (name.includes(q))   score = 60;
                else if (q.includes(name) && name.length > 3) score = 55;
                // Synonym matches
                d.synonyms.forEach(function(s) {
                    var sl = s.toLowerCase();
                    if (sl === q)              score = Math.max(score, 95);
                    else if (sl.startsWith(q)) score = Math.max(score, 70);
                    else if (sl.includes(q))   score = Math.max(score, 50);
                    else if (q.includes(sl) && sl.length > 3) score = Math.max(score, 45);
                });
                // Word-level partial: boost if any word in query matches
                q.split(' ').forEach(function(w) {
                    if (w.length < 3) return;
                    if (name.includes(w)) score += 8;
                    d.synonyms.forEach(function(s){ if (s.toLowerCase().includes(w)) score += 5; });
                });
                if (score > bestScore) { bestScore = score; best = d; }
            });
            return bestScore >= 45 ? best : null;
        }

        function _getDiseaseParent(synEntry) {
            var sys = DISEASE_NAV[synEntry.di];
            return sys ? (synEntry.si !== null ? sys.sys : (sys.subs.length + ' subcategories')) : '';
        }

        function _renderSynonymRedirect(synEntry, searchedTerm) {
            var sys = DISEASE_NAV[synEntry.di];
            var icon = sys ? sys.icon : '🏥';
            return '<div style="background:var(--surface);border:1.5px solid rgba(16,185,129,0.4);border-radius:14px;'
                + 'padding:1rem 1.1rem;margin-bottom:0.75rem;box-shadow:var(--shadow);display:flex;align-items:center;gap:0.75rem;">'
                + '<div style="width:38px;height:38px;border-radius:10px;background:rgba(16,185,129,0.1);'
                + 'display:flex;align-items:center;justify-content:center;font-size:1.25rem;flex-shrink:0;">' + icon + '</div>'
                + '<div style="flex:1;min-width:0;">'
                + '<div style="font-size:0.7rem;color:#059669;font-weight:700;margin-bottom:0.15rem;">Redirecting…</div>'
                + '<div style="font-size:0.88rem;font-weight:800;color:var(--text-primary);">' + synEntry.name + '</div>'
                + '<div style="font-size:0.7rem;color:var(--text-secondary);">Searched: "' + searchedTerm + '"</div>'
                + '</div>'
                + '</div>';
        }

        function _renderGlossaryCard(match, searchedTerm) {
            var resultEl = document.getElementById('glossary_result');
            glossaryHistory = glossaryHistory.filter(function(h){ return h.term !== match.term; });
            glossaryHistory.unshift({ term: match.term, category: match.cat, type: 'search' });
            if (glossaryHistory.length > 20) glossaryHistory.pop();
            gBrowseHide();

            var h = '<div style="background:var(--surface);border:1px solid var(--border);border-radius:14px;overflow:hidden;box-shadow:var(--shadow);margin-bottom:1rem;">';
            h += '<div style="background:linear-gradient(135deg,#10b981,#059669);padding:1rem;">';
            h += '<div style="display:flex;align-items:flex-start;justify-content:space-between;gap:0.5rem;">';
            h += '<div><div style="font-size:1.15rem;font-weight:800;color:white;">' + match.term + '</div>';
            if(match.pronunciation) h += '<div style="font-size:0.72rem;color:rgba(255,255,255,0.85);font-style:italic;">/' + match.pronunciation + '/</div>';
            h += '</div><div style="background:rgba(255,255,255,0.25);color:white;font-size:0.65rem;font-weight:700;padding:0.2rem 0.5rem;border-radius:6px;flex-shrink:0;">' + match.cat + '</div></div></div>';

            function section(color, icon, label, content2) {
                return '<div style="padding:0.7rem 1rem;border-bottom:1px solid var(--border);">' +
                    '<div style="font-size:0.65rem;font-weight:700;color:' + color + ';text-transform:uppercase;letter-spacing:0.05em;margin-bottom:0.35rem;">' + icon + ' ' + label + '</div>' +
                    '<div style="font-size:0.78rem;color:var(--text-primary);line-height:1.6;">' + content2 + '</div></div>';
            }
            function listSection(color, icon, label, arr) {
                return '<div style="padding:0.7rem 1rem;border-bottom:1px solid var(--border);">' +
                    '<div style="font-size:0.65rem;font-weight:700;color:' + color + ';text-transform:uppercase;letter-spacing:0.05em;margin-bottom:0.35rem;">' + icon + ' ' + label + '</div>' +
                    '<ul style="margin:0;padding-left:1.1rem;">' +
                    arr.map(function(s){ return '<li style="font-size:0.76rem;color:var(--text-primary);margin-bottom:0.2rem;line-height:1.45;">' + s + '</li>'; }).join('') +
                    '</ul></div>';
            }

            if(match.hinglish) h += section('#10b981','🗣️','Hinglish', match.hinglish);
            if(match.definition) h += section('#374151','📖','Definition', match.definition);
            if(match.symptoms && match.symptoms.length) h += listSection('#e11d48','🩺','Signs & Symptoms', match.symptoms);
            if(match.diagnosis && match.diagnosis.length) h += listSection('#7c3aed','🔍','Diagnosis', match.diagnosis);
            if(match.treatment && match.treatment.length) h += listSection('#0891b2','💊','Standard Treatment', match.treatment);
            if(match.complications && match.complications.length) h += listSection('#d97706','⚠️','Complications', match.complications);

            if(match.labs && match.labs.length) {
                h += '<div style="padding:0.7rem 1rem;border-bottom:1px solid var(--border);">';
                h += '<div style="font-size:0.65rem;font-weight:700;color:#dc2626;text-transform:uppercase;letter-spacing:0.05em;margin-bottom:0.35rem;">🧪 Abnormal Lab Parameters</div>';
                h += '<table style="width:100%;border-collapse:collapse;font-size:0.74rem;">';
                h += '<tr style="background:rgba(220,38,38,0.06);"><th style="text-align:left;padding:0.3rem 0.5rem;color:var(--text-secondary);font-weight:700;border-bottom:1px solid var(--border);">Test</th><th style="text-align:left;padding:0.3rem 0.5rem;color:var(--text-secondary);font-weight:700;border-bottom:1px solid var(--border);">Finding</th></tr>';
                match.labs.forEach(function(l,i){ h += '<tr style="background:'+(i%2===0?'transparent':'rgba(0,0,0,0.02)') + ';"><td style="padding:0.3rem 0.5rem;font-weight:600;color:var(--text-primary);">' + l.test + '</td><td style="padding:0.3rem 0.5rem;color:var(--text-secondary);">' + l.finding + '</td></tr>'; });
                h += '</table></div>';
            }

            if(match.diagnosticTests && match.diagnosticTests.length) h += listSection('#059669','🎯','Specific Diagnostic Tests', match.diagnosticTests);

            if(match.related && match.related.length) {
                h += '<div style="padding:0.7rem 1rem;">';
                h += '<div style="font-size:0.65rem;font-weight:700;color:var(--text-secondary);text-transform:uppercase;letter-spacing:0.05em;margin-bottom:0.45rem;">🔗 Related Terms</div>';
                h += '<div style="display:flex;flex-wrap:wrap;gap:0.35rem;">';
                match.related.forEach(function(r){ h += '<button onclick="glossaryChip(\'' + r.replace(/'/g,"\'") + '\')" style="background:rgba(16,185,129,0.1);border:1px solid rgba(16,185,129,0.3);color:#059669;padding:0.25rem 0.65rem;border-radius:12px;font-size:0.72rem;font-weight:600;cursor:pointer;">' + r + '</button>'; });
                h += '</div></div>';
            }

            h += '</div>';
            h += '<button onclick="glossaryReset()" style="display:block;width:100%;background:none;border:1px solid var(--border);border-radius:10px;padding:0.5rem;font-size:0.78rem;color:var(--text-secondary);cursor:pointer;margin-bottom:1rem;">← Search another term</button>';
            resultEl.innerHTML = h;
            glossaryUpdateHistory();
        }
        function glossaryReset() {
            var resultEl = document.getElementById('glossary_result');
            var inp = document.getElementById('glossary_input');
            if (resultEl) resultEl.innerHTML = '';
            if (inp) { inp.value = ''; inp.focus(); }
            gBrowseShow();
        }

        // Full page reset — called every time the glossary page is opened/tapped.
        // Clears search input, result, autocomplete, history display, and re-renders browse list.
        function glossaryPageReset() {
            var inp      = document.getElementById('glossary_input');
            var resultEl = document.getElementById('glossary_result');
            var histEl   = document.getElementById('glossary_history');
            var loadEl   = document.getElementById('glossary_loading');
            if (inp)      { inp.value = ''; inp.placeholder = 'e.g. Sepsis, Myocardial infarction, DKA...'; }
            if (resultEl) resultEl.innerHTML = '';
            if (histEl)   histEl.style.display = 'none';
            if (loadEl)   loadEl.style.display = 'none';
            glossaryAcClose();
            _gAcIdx = null;   // invalidate suggestion cache so it rebuilds fresh
            gBrowseShow();
            gInlineRender();
        }

        function glossaryUpdateHistory() {
            var el = document.getElementById('glossary_history');
            if (!el || !glossaryHistory.length) return;
            el.style.display = 'block';
            el.innerHTML = '<div style="font-size:0.65rem;font-weight:700;text-transform:uppercase;letter-spacing:0.06em;color:var(--text-secondary);margin-bottom:0.4rem;">Recent</div>' +
                '<div style="display:flex;flex-wrap:wrap;gap:0.3rem;">' +
                glossaryHistory.slice(0, 8).map(function(h) {
                    if (h.type === 'drug') {
                        return '<button onclick="showPage(\'drugClassification\');setTimeout(function(){showDrugClassDetail(' + h.ci + ',' + (h.si === null ? 'null' : h.si) + ')},350);" '
                            + 'style="background:var(--background);border:1px solid var(--border);color:var(--text-secondary);padding:0.2rem 0.55rem;border-radius:10px;font-size:0.7rem;cursor:pointer;">'
                            + (h.icon || '💊') + ' ' + h.term + '</button>';
                    }
                    if (h.type === 'disease') {
                        return '<button onclick="showDiseaseDetail(' + h.di + ',' + (h.si === null ? 'null' : h.si) + ')" '
                            + 'style="background:var(--background);border:1px solid var(--border);color:var(--text-secondary);padding:0.2rem 0.55rem;border-radius:10px;font-size:0.7rem;cursor:pointer;">'
                            + (h.icon || '') + ' ' + h.term + '</button>';
                    }
                    return '<button onclick="glossaryChip(\'' + h.term.replace(/'/g,"\'") + '\')" '
                        + 'style="background:var(--background);border:1px solid var(--border);color:var(--text-secondary);padding:0.2rem 0.55rem;border-radius:10px;font-size:0.7rem;cursor:pointer;">'
                        + h.term + '</button>';
                }).join('') + '</div>';
            if (typeof gPanelRenderRecent === 'function') gPanelRenderRecent();
            if (typeof drugUpdateHistory === 'function') drugUpdateHistory();
        }

        function openToolModal(id) {
            const modal = document.getElementById(id);
            if (!modal) return;
            modal.classList.add('show');
            if (id === 'glossaryModal') setTimeout(() => document.getElementById('gl_input') && document.getElementById('gl_input').focus(), 300);
        }
        function closeToolModal(id) {
            const modal = document.getElementById(id);
            if (modal) modal.classList.remove('show');
        }
        // ── End Calculator Search ─────────────────────────────────────────────

    

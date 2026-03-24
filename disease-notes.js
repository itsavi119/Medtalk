    // ── DISEASE NAVIGATION DATA ──────────────────────────────────
    var DISEASE_NAV = [
        { sys: 'Cardiovascular System Diseases', icon: '❤️', subs: ['Cardiac Arrhythmias','Congenital Heart Diseases','Heart Failure','Hypertensive Disorders','Ischemic Heart Diseases','Peripheral Vascular Diseases','Valvular Heart Diseases'] },
        { sys: 'Dermatologic Diseases', icon: '🩹', subs: ['Infectious Skin Diseases','Inflammatory Skin Diseases','Pigmentation Disorders','Skin Tumors'] },
        { sys: 'Ear, Nose, and Throat Diseases (ENT)', icon: '👂', subs: ['Ear Diseases','Nasal Disorders','Throat Disorders'] },
        { sys: 'Endocrine Disorders', icon: '⚗️', subs: ['Adrenal Disorders','Parathyroid Disorders','Pituitary Disorders','Thyroid Disorders'] },
        { sys: 'Eye Diseases (Ophthalmologic)', icon: '👁️', subs: ['Corneal Disorders','Glaucoma','Lens Disorders','Retinal Disorders'] },
        { sys: 'Gastrointestinal Diseases', icon: '🫃', subs: ['Esophageal Diseases','Gastric Disorders','Inflammatory Bowel Diseases','Intestinal Diseases','Malabsorption Disorders'] },
        { sys: 'Genetic and Congenital Disorders', icon: '🧬', subs: ['Chromosomal Disorders','Congenital Malformations','Inherited Metabolic Disorders'] },
        { sys: 'Hematologic Disorders', icon: '🩸', subs: ['Anemias','Bone Marrow Disorders','Coagulation Disorders','Hemoglobinopathies'] },
        { sys: 'Hepatobiliary Diseases', icon: '🟤', subs: ['Biliary Tract Disorders','Gallbladder Diseases','Liver Diseases'] },
        { sys: 'Immune System Disorders', icon: '🛡️', subs: ['Autoimmune Diseases','Hypersensitivity Disorders','Immunodeficiency Disorders'] },
        { sys: 'Metabolic Disorders', icon: '🔬', subs: ['Acid–Base Disorders','Diabetes Mellitus','Electrolyte Disorders','Lipid Metabolism Disorders'] },
        { sys: 'Musculoskeletal and Connective Tissue Disorders', icon: '🦴', subs: ['Bone Diseases','Connective Tissue Disorders','Joint Diseases','Muscle Disorders'] },
        { sys: 'Neurological Disorders', icon: '🧠', subs: ['Cerebrovascular Diseases','Demyelinating Diseases','Neurodegenerative Diseases','Peripheral Neuropathies','Seizure Disorders'] },
        { sys: 'Nutritional Disorders', icon: '🥗', subs: ['Protein-Energy Malnutrition','Vitamin Deficiencies'] },
        { sys: 'Obstetric Conditions', icon: '🤰', subs: ['Fetal Disorders','Pregnancy Complications'] },
        { sys: 'Oncologic Diseases', icon: '🎗️', subs: ['Hematologic Malignancies','Solid Tumors'] },
        { sys: 'Oral and Dental Diseases', icon: '🦷', subs: ['Dental Caries','Oral Mucosal Disorders','Periodontal Diseases'] },
        { sys: 'Pediatric Disorders', icon: '👶', subs: ['Developmental Disorders','Neonatal Disorders'] },
        { sys: 'Psychiatric Disorders', icon: '🧩', subs: ['Anxiety Disorders','Mood Disorders','Personality Disorders','Psychotic Disorders','Substance Use Disorders'] },
        { sys: 'Renal and Urinary System Diseases', icon: '🫘', subs: ['Acute Kidney Injury','Chronic Kidney Disease','Glomerular Diseases','Tubular Disorders','Urinary Tract Disorders'] },
        { sys: 'Reproductive System Disorders', icon: '🔵', subs: ['Female Reproductive Disorders','Male Reproductive Disorders'] },
        { sys: 'Respiratory System Diseases', icon: '🫁', subs: ['Infectious Lung Diseases','Interstitial Lung Diseases','Obstructive Lung Diseases','Pleural Diseases','Pulmonary Vascular Diseases'] },
        { sys: 'Sleep Disorders', icon: '😴', subs: ['Circadian Rhythm Disorders','Insomnia','Sleep Apnea'] },
        { sys: 'Toxicological Conditions', icon: '⚠️', subs: ['Drug Toxicity','Poisoning'] }
    ];

    // ── INLINE DISEASE BROWSER ────────────────────────────────────
    // Renders DISEASE_NAV as an accordion directly on the glossary page.
    // Called once when the glossary page activates (wired via showPage hook).

    function gInlineRender() {
        var list = document.getElementById('gInlineList');
        if (!list) return;
        var html = '';
        DISEASE_NAV.forEach(function(d, di) {
            var isLast = di === DISEASE_NAV.length - 1;
            html += '<div' + (isLast ? '' : ' style="border-bottom:1px solid var(--border);"') + '>';
            html += '<button onclick="showDiseaseDetail(' + di + ',null)" '
                  + 'style="width:100%;display:flex;align-items:center;justify-content:space-between;'
                  + 'padding:0.78rem 1rem;background:none;border:none;cursor:pointer;text-align:left;gap:0.5rem;'
                  + 'transition:background 0.15s;" '
                  + 'onmouseover="this.style.background=\'var(--background)\'" '
                  + 'onmouseout="this.style.background=\'none\'">';
            html += '<div style="display:flex;align-items:center;gap:0.65rem;flex:1;min-width:0;">';
            html += '<span style="font-size:1.15rem;flex-shrink:0;">' + d.icon + '</span>';
            html += '<span style="font-size:0.85rem;font-weight:700;color:var(--text-primary);line-height:1.3;">' + d.sys + '</span>';
            html += '</div>';
            html += '<span style="font-size:0.75rem;color:#10b981;flex-shrink:0;">›</span>';
            html += '</button>';
            html += '</div>';
        });
        list.innerHTML = html;
    }

    // ── SHOW DISEASE DETAIL ──────────────────────────────────────
    // di = DISEASE_NAV index, si = subcategory index (null = system level)
    function showDiseaseDetail(di, si) {
        var sys = DISEASE_NAV[di];
        if (!sys) return;

        var isSub   = si !== null && si !== undefined;
        var title   = isSub ? sys.subs[si] : sys.sys;
        var icon    = sys.icon;
        var subLine = isSub ? sys.sys : (sys.subs.length + ' subcategories');

        // Populate header
        var ddIcon  = document.getElementById('ddIcon');
        var ddTitle = document.getElementById('ddTitle');
        var ddSub   = document.getElementById('ddSub');
        if (ddIcon)  ddIcon.textContent  = icon;
        if (ddTitle) ddTitle.textContent = title;
        if (ddSub)   ddSub.textContent   = subLine;

        // Build content
        var ddContent = document.getElementById('ddContent');
        if (ddContent) {
            if (isSub) {
                // Subcategory detail — coming soon
                ddContent.innerHTML = _ddComingSoon(title, icon);
            } else {
                // System level — show subcategory list
                var html = '<div style="background:var(--surface);border:1px solid var(--border);border-radius:14px;overflow:hidden;box-shadow:var(--shadow);margin-bottom:1rem;">';
                sys.subs.forEach(function(s, si2) {
                    var isLast = si2 === sys.subs.length - 1;
                    html += '<div' + (isLast ? '' : ' style="border-bottom:1px solid var(--border);"') + '>';
                    html += '<button onclick="showDiseaseDetail(' + di + ',' + si2 + ')" '
                          + 'style="width:100%;display:flex;align-items:center;justify-content:space-between;'
                          + 'padding:0.78rem 1rem;background:none;border:none;cursor:pointer;text-align:left;gap:0.5rem;'
                          + 'transition:background 0.15s;" '
                          + 'onmouseover="this.style.background=\'var(--background)\'" '
                          + 'onmouseout="this.style.background=\'none\'">';
                    html += '<div style="display:flex;align-items:center;gap:0.65rem;flex:1;min-width:0;">';
                    html += '<div style="width:30px;height:30px;border-radius:8px;background:rgba(16,185,129,0.1);display:flex;align-items:center;justify-content:center;font-size:0.9rem;flex-shrink:0;">' + icon + '</div>';
                    html += '<span style="font-size:0.85rem;font-weight:600;color:var(--text-primary);">' + s + '</span>';
                    html += '</div>';
                    html += '<span style="font-size:0.75rem;color:#10b981;">›</span>';
                    html += '</button></div>';
                });
                html += '</div>';
                ddContent.innerHTML = html;
            }
        }

        Nav.go('diseaseDetail');

        // Record in history
        var histEntry = { term: title, category: isSub ? sys.sys : (sys.subs.length + ' subcategories'), type: 'disease', di: di, si: isSub ? si : null, icon: icon };
        glossaryHistory = glossaryHistory.filter(function(h){ return !(h.type === 'disease' && h.term === title); });
        glossaryHistory.unshift(histEntry);
        if (glossaryHistory.length > 20) glossaryHistory.pop();
        if (typeof glossaryUpdateHistory === 'function') glossaryUpdateHistory();
    }

    function _ddComingSoon(title, icon) {
        return '<div style="background:var(--surface);border:1px solid var(--border);border-radius:14px;'
             + 'padding:2.5rem 1.5rem;text-align:center;box-shadow:var(--shadow);">'
             + '<div style="font-size:3rem;margin-bottom:0.75rem;">' + icon + '</div>'
             + '<div style="font-size:1rem;font-weight:800;color:var(--text-primary);margin-bottom:0.5rem;">' + title + '</div>'
             + '<div style="display:inline-block;background:rgba(16,185,129,0.1);border:1px solid rgba(16,185,129,0.3);'
             + 'color:#059669;font-size:0.72rem;font-weight:700;padding:0.25rem 0.75rem;border-radius:20px;margin-bottom:1.25rem;">Coming Soon</div>'
             + '<div style="font-size:0.82rem;color:var(--text-secondary);line-height:1.6;max-width:260px;margin:0 auto;">'
             + 'Detailed disease information, clinical features, diagnosis, and treatment protocols will be available here soon.'
             + '</div>'
             + '<div style="margin-top:1.5rem;padding-top:1.25rem;border-top:1px solid var(--border);">'
             + '<div style="font-size:0.65rem;font-weight:700;text-transform:uppercase;letter-spacing:0.06em;color:var(--text-secondary);margin-bottom:0.6rem;">While you wait</div>'
             + '<button onclick="goBack();setTimeout(function(){var inp=document.getElementById(\'glossary_input\');if(inp){inp.value=\'' + title.replace(/'/g,"\\'") + '\';glossarySearch();}},300);" '
             + 'style="background:linear-gradient(135deg,#10b981,#059669);color:white;border:none;border-radius:10px;'
             + 'padding:0.55rem 1.2rem;font-size:0.82rem;font-weight:700;cursor:pointer;box-shadow:0 3px 10px rgba(16,185,129,0.3);">'
             + '🔍 Search "' + title + '" in Glossary</button>'
             + '</div></div>';
    }

    // Hide browse section when a search result is shown, restore when cleared
    function gBrowseHide() {
        var b = document.getElementById('glossary_browse');
        if (b) b.style.display = 'none';
    }
    function gBrowseShow() {
        var b = document.getElementById('glossary_browse');
        if (b) b.style.display = '';
    }

    // ── GLOSSARY HISTORY PANEL ───────────────────────────────────

    function gPanelOpen() {
        var panel    = document.getElementById('gPanel');
        var backdrop = document.getElementById('gPanelBackdrop');
        if (!panel) return;
        gPanelRenderRecent();
        backdrop.style.display = 'block';
        setTimeout(function() {
            backdrop.style.opacity = '1';
            panel.style.transform = 'translateX(0)';
        }, 10);
        window.history.pushState({ medcalcNav: 'gPanel' }, '', '');
    }

    function gPanelClose() {
        var panel    = document.getElementById('gPanel');
        var backdrop = document.getElementById('gPanelBackdrop');
        if (!panel) return;
        panel.style.transform = 'translateX(100%)';
        backdrop.style.opacity = '0';
        setTimeout(function() { backdrop.style.display = 'none'; }, 280);
    }

    // Render history list as tappable rows
    function gPanelRenderRecent() {
        var listEl = document.getElementById('gPanelRecentList');
        if (!listEl) return;
        if (!glossaryHistory || !glossaryHistory.length) {
            listEl.innerHTML = '<div style="text-align:center;padding:2.5rem 1rem;">'
                + '<div style="font-size:2rem;margin-bottom:0.6rem;">🔍</div>'
                + '<div style="font-size:0.82rem;color:var(--text-secondary);">No recent searches yet.<br>Search or browse to see history here.</div>'
                + '</div>';
            return;
        }
        listEl.innerHTML = glossaryHistory.map(function(h, idx) {
            var isDrug    = h.type === 'drug';
            var isDisease = h.type === 'disease';
            var rowIcon   = isDrug ? (h.icon || '💊') : isDisease ? (h.icon || '🏥') : '🔍';
            var badge = isDrug
                ? '<span style="font-size:0.65rem;font-weight:700;background:rgba(124,58,237,0.12);color:#7c3aed;border:1px solid rgba(124,58,237,0.3);border-radius:10px;padding:0.1rem 0.45rem;flex-shrink:0;">Drug</span>'
                : isDisease
                ? '<span style="font-size:0.65rem;font-weight:700;background:rgba(16,185,129,0.12);color:#059669;border:1px solid rgba(16,185,129,0.3);border-radius:10px;padding:0.1rem 0.45rem;flex-shrink:0;">Disease</span>'
                : '<span style="font-size:0.65rem;font-weight:700;background:rgba(99,102,241,0.1);color:#6366f1;border:1px solid rgba(99,102,241,0.25);border-radius:10px;padding:0.1rem 0.45rem;flex-shrink:0;">Search</span>';
            return '<div onmousedown="event.preventDefault();gPanelPickIdx(' + idx + ')" '
                + 'style="display:flex;align-items:center;gap:0.75rem;padding:0.75rem 0.5rem;'
                + 'border-bottom:1px solid var(--border);cursor:pointer;transition:background 0.15s;"'
                + 'onmouseover="this.style.background=\'var(--background)\'" '
                + 'onmouseout="this.style.background=\'\'">'
                + '<div style="width:34px;height:34px;border-radius:9px;background:' + (isDrug ? 'rgba(124,58,237,0.1)' : 'rgba(16,185,129,0.1)') + ';'
                + 'display:flex;align-items:center;justify-content:center;font-size:1rem;flex-shrink:0;">' + rowIcon + '</div>'
                + '<div style="flex:1;min-width:0;">'
                + '<div style="font-size:0.84rem;font-weight:700;color:var(--text-primary);'
                + 'white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">' + h.term + '</div>'
                + '<div style="display:flex;align-items:center;gap:0.35rem;margin-top:0.2rem;">'
                + badge
                + '<span style="font-size:0.68rem;color:var(--text-secondary);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">' + (h.category || '') + '</span>'
                + '</div></div>'
                + '<span style="font-size:0.75rem;color:' + (isDrug ? '#7c3aed' : '#10b981') + ';flex-shrink:0;">›</span>'
                + '</div>';
        }).join('');
    }

    // Pick by index — routes to drug page, disease page, or glossary search
    function gPanelPickIdx(idx) {
        var h = glossaryHistory[idx];
        if (!h) return;
        gPanelClose();
        if (h.type === 'drug') {
            setTimeout(function() { showPage('drugClassification'); setTimeout(function(){ showDrugClassDetail(h.ci, h.si); }, 350); }, 300);
        } else if (h.type === 'disease') {
            setTimeout(function() { showDiseaseDetail(h.di, h.si); }, 300);
        } else {
            var inp = document.getElementById('glossary_input');
            if (inp) inp.value = h.term;
            setTimeout(function() { glossaryLookup(h.term); }, 300);
        }
    }

    // Keep backward-compat shim
    function gPanelPickRecent(term) {
        var idx = glossaryHistory.findIndex(function(h){ return h.term === term; });
        if (idx >= 0) gPanelPickIdx(idx);
    }

    // Stubs kept for any legacy home-search references
    function gDrawerOpen()  {}
    function gDrawerClose() {}
    function gDrawerFilter(){}
    function gACPick()      {}
    // ── HOME SEARCH ──────────────────────────────────────────────
    var homeSearchIdx = -1;

    // All searchable items in the app
    function homeSearchBuildIndex() {
        var idx = [];

        // 1. Calculators
        if (typeof CALC_INDEX !== 'undefined') {
            CALC_INDEX.forEach(function(c) {
                idx.push({ type:'calc', icon:c.icon, title:c.name, sub:c.cat,
                    color:'var(--primary-color)', keywords:c.name.toLowerCase()+' '+c.keywords,
                    action:function(){ showCalculator(c.id); } });
            });
        }

        // 2. Lab panels
        if (typeof LAB_DATA !== 'undefined') {
            LAB_DATA.forEach(function(p) {
                idx.push({ type:'lab', icon:'🧪', title:p.panel, sub:'Lab Values',
                    color:'#7c3aed', keywords:p.panel.toLowerCase()+' '+p.items.map(function(i){return i.name.toLowerCase();}).join(' '),
                    action:function(){ showPage('labValues'); } });
            });
        }

        // 3. Unit converter categories
        if (typeof UC_CONFIG !== 'undefined') {
            var ucLabels = { glucose:'Glucose Converter', creatinine:'Creatinine Converter',
                cholesterol:'Cholesterol Converter', hemoglobin:'Hemoglobin Converter',
                bilirubin:'Bilirubin Converter', urea:'Urea / BUN Converter',
                sodium:'Sodium Converter', weight:'Weight Converter',
                height:'Height Converter', temp:'Temperature Converter', pressure:'Blood Pressure Converter' };
            Object.keys(ucLabels).forEach(function(k) {
                idx.push({ type:'unit', icon:'🔄', title:ucLabels[k], sub:'Unit Converter',
                    color:'#0891b2', keywords:k+' '+ucLabels[k].toLowerCase()+' convert unit',
                    action:function(){ showPage('unitConverter'); } });
            });
        }

        // 4. Mnemonics
        if (typeof MN_DATA !== 'undefined') {
            MN_DATA.forEach(function(m) {
                idx.push({ type:'mnemonic', icon:'🧬', title:m.word+' — '+m.full, sub:'Mnemonics · '+m.cat,
                    color:'#7c3aed', keywords:m.word.toLowerCase()+' '+m.full.toLowerCase()+' '+m.cat.toLowerCase()+' mnemonic',
                    action:function(){ showPage('mnemonics'); } });
            });
        }

        // 5. Glossary terms
        if (typeof GLOSSARY_DATA !== 'undefined') {
            GLOSSARY_DATA.forEach(function(g) {
                idx.push({ type:'glossary', icon:'📖', title:g.term, sub:'Medical Glossary · '+g.cat,
                    color:'#059669', keywords:g.term.toLowerCase()+' '+g.cat.toLowerCase()+' glossary',
                    action:function(term){ return function(){ showPage('glossary'); setTimeout(function(){ var inp=document.getElementById('glossary_input'); if(inp){inp.value=term;glossaryLookup(term);} },400); }; }(g.term) });
            });
        }

        // 6. Disease nav categories — navigate to detail page
        if (typeof DISEASE_NAV !== 'undefined') {
            DISEASE_NAV.forEach(function(d, di) {
                idx.push({ type:'disease', icon:d.icon, title:d.sys, sub:'Disease Navigator · ' + d.subs.length + ' subcategories',
                    color:'#10b981', keywords:d.sys.toLowerCase()+' disease',
                    action:function(i){ return function(){ showPage('glossary'); setTimeout(function(){ showDiseaseDetail(i, null); }, 300); }; }(di) });
                d.subs.forEach(function(s, si) {
                    idx.push({ type:'disease', icon:d.icon, title:s, sub:d.sys+' · Disease Navigator',
                        color:'#10b981', keywords:s.toLowerCase()+' '+d.sys.toLowerCase()+' disease',
                        action:function(i, j){ return function(){ showPage('glossary'); setTimeout(function(){ showDiseaseDetail(i, j); }, 300); }; }(di, si) });
                });
            });
        }

        // 7. Synonym / disease search entries — full synonym keywords
        if (typeof SYNONYM_DATA !== 'undefined') {
            SYNONYM_DATA.forEach(function(d) {
                var sys = (typeof DISEASE_NAV !== 'undefined' && DISEASE_NAV[d.di]) ? DISEASE_NAV[d.di].sys : '';
                var synPreview = d.synonyms.slice(0, 3).join(', ');
                idx.push({ type:'synonym', icon:(typeof DISEASE_NAV !== 'undefined' && DISEASE_NAV[d.di]) ? DISEASE_NAV[d.di].icon : '🏥',
                    title:d.name,
                    sub: sys + (synPreview ? ' · ' + synPreview : ''),
                    color:'#059669',
                    keywords: d.name.toLowerCase() + ' ' + d.synonyms.join(' ').toLowerCase() + ' ' + sys.toLowerCase(),
                    action:function(di, si){ return function(){ showPage('glossary'); setTimeout(function(){ showDiseaseDetail(di, si); }, 300); }; }(d.di, d.si)
                });
            });
        }

        // 8. Drug Classification entries
        if (typeof DRUG_NAV !== 'undefined') {
            DRUG_NAV.forEach(function(d, ci) {
                idx.push({ type:'drug', icon:d.icon, title:d.cls, sub:'Drug Classification · ' + d.subs.length + ' subclasses',
                    color:'#7c3aed', keywords:d.cls.toLowerCase()+' drug pharmacology',
                    action:function(i){ return function(){ showPage('drugClassification'); setTimeout(function(){ showDrugClassDetail(i, null); }, 350); }; }(ci) });
                d.subs.forEach(function(s, si) {
                    idx.push({ type:'drug', icon:d.icon, title:s, sub:d.cls+' · Drug Classification',
                        color:'#7c3aed', keywords:s.toLowerCase()+' '+d.cls.toLowerCase()+' drug',
                        action:function(i,j){ return function(){ showPage('drugClassification'); setTimeout(function(){ showDrugClassDetail(i, j); }, 350); }; }(ci, si) });
                });
            });
        }
        if (typeof DRUG_SYNONYM_DATA !== 'undefined') {
            DRUG_SYNONYM_DATA.forEach(function(d) {
                var sys = (typeof DRUG_NAV !== 'undefined' && DRUG_NAV[d.ci]) ? DRUG_NAV[d.ci] : null;
                idx.push({ type:'drug', icon: sys ? sys.icon : '💊', title:d.name,
                    sub: (sys ? sys.cls : 'Drug Classification') + ' · ' + d.synonyms.slice(0,3).join(', '),
                    color:'#7c3aed',
                    keywords: d.name.toLowerCase()+' '+d.synonyms.join(' ').toLowerCase()+' drug',
                    action:function(ci,si){ return function(){ showPage('drugClassification'); setTimeout(function(){ showDrugClassDetail(ci, si); }, 350); }; }(d.ci, d.si) });
            });
        }

        // 9. Individual Drug Info Cards (from DRUG_INFO_DB)
        if (typeof DRUG_INFO_DB !== 'undefined' && typeof DRUG_NAV !== 'undefined') {
            // Build a lookup: drug name → class icon + class name
            var _drugClassMap = {};
            DRUG_NAV.forEach(function(cls) {
                // Extract all drug names from rootChildren recursively
                function _walkNode(node) {
                    if (node.drugs) {
                        node.drugs.forEach(function(d) {
                            if (!_drugClassMap[d]) _drugClassMap[d] = { icon: cls.icon, cls: cls.cls };
                        });
                    }
                    if (node.children) node.children.forEach(_walkNode);
                }
                if (cls.detail) {
                    Object.keys(cls.detail).forEach(function(subKey) {
                        var sub = cls.detail[subKey];
                        if (sub.rootChildren) sub.rootChildren.forEach(_walkNode);
                    });
                }
            });

            Object.keys(DRUG_INFO_DB).forEach(function(drugName) {
                var info    = DRUG_INFO_DB[drugName];
                var mapped  = _drugClassMap[drugName];
                var icon    = mapped ? mapped.icon : '💊';
                var clsName = mapped ? mapped.cls  : 'Drug Classification';
                var keywords = drugName.toLowerCase();
                if (info.class)       keywords += ' ' + info.class.toLowerCase();
                if (info.indications) keywords += ' ' + info.indications.join(' ').toLowerCase();
                keywords += ' drug info card pharmacology';

                idx.push({
                    type: 'druginfo',
                    icon: icon,
                    title: drugName,
                    sub: clsName + ' · MOA · Side Effects · Dose',
                    color: '#7c3aed',
                    keywords: keywords,
                    action: (function(n, c) {
                        return function() {
                            showPage('drugClassification');
                            setTimeout(function() { showDrugInfo(n, c); }, 350);
                        };
                    })(drugName, clsName)
                });
            });
        }

        // 10. Pages
        var pages = [
            { icon:'🕐', title:'Calculation History', sub:'Page', color:'#f59e0b', keywords:'history calculations past results', action:function(){ showPage('history'); } },
            { icon:'⚙️', title:'Settings', sub:'Page', color:'#6b7280', keywords:'settings theme dark light sound preferences', action:function(){ toggleSidebar(); } },
            { icon:'ℹ️', title:'About MedCalc Pro', sub:'Page', color:'#6366f1', keywords:'about version info credits', action:function(){ showPage('about'); } },
        ];
        pages.forEach(function(p) {
            idx.push({ type:'page', icon:p.icon, title:p.title, sub:p.sub, color:p.color, keywords:p.keywords, action:p.action });
        });

        return idx;
    }

    var _homeIdx = null;
    function homeSearchGetIdx() {
        if (!_homeIdx) _homeIdx = homeSearchBuildIndex();
        return _homeIdx;
    }
    // Reset home index cache whenever called (picks up SYNONYM_DATA after it loads)
    function homeSearchResetIdx() { _homeIdx = null; }

    function homeSearch(val) {
        var clearBtn = document.getElementById('homeSearchClearBtn');
        if (clearBtn) clearBtn.style.display = val ? 'block' : 'none';

        var drop = document.getElementById('homeSearchDrop');
        homeSearchIdx = -1;
        if (!val.trim()) { drop.style.display = 'none'; return; }

        var q = val.trim().toLowerCase();
        var idx = homeSearchGetIdx();

        // Score each item
        var scored = idx.map(function(item) {
            var score = 0;
            var kw = item.keywords;
            var titleL = item.title.toLowerCase();
            if (titleL === q)                score += 50;
            else if (titleL.startsWith(q))   score += 20;
            else if (titleL.includes(q))     score += 12;
            if (kw.startsWith(q))            score += 10;
            else if (kw.includes(q))         score += 8;
            // word-by-word partial match
            q.split(' ').forEach(function(w) {
                if (w.length > 1 && kw.includes(w)) score += 3;
            });
            // boost synonyms that match via synonym keywords (not just title)
            if (item.type === 'synonym' && score > 0) score += 4;
            // boost drug info cards — direct drug name matches should surface prominently
            if (item.type === 'druginfo' && score > 0) score += 6;
            return { item:item, score:score };
        }).filter(function(x){ return x.score > 0; })
          .sort(function(a,b){ return b.score - a.score; });

        if (scored.length === 0) {
            drop.innerHTML = '<div style="padding:1.2rem;text-align:center;font-size:0.82rem;color:var(--text-secondary);">No results for "<strong>' + val + '</strong>"</div>';
            drop.style.display = 'block';
            return;
        }

        // Group by type
        var groups = {};
        var typeLabels = { calc:'Calculators', lab:'Lab Values', unit:'Unit Converter',
                           mnemonic:'Mnemonics', glossary:'Medical Glossary',
                           synonym:'Diseases & Synonyms', drug:'Drug Classification', druginfo:'Drug Info Cards', disease:'Disease Navigator', page:'Pages' };
        scored.forEach(function(x) {
            var t = x.item.type;
            if (!groups[t]) groups[t] = [];
            if (groups[t].length < 5) groups[t].push(x.item);
        });

        var esc = function(s){ return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;'); };
        var hi  = function(text, q) {
            var re = new RegExp('(' + q.replace(/[.*+?^${}()|[\]\\]/g,'\\$&') + ')', 'gi');
            return esc(text).replace(re, '<mark style="background:rgba(16,185,129,0.18);color:#059669;border-radius:3px;padding:0 1px;font-weight:700;">$1</mark>');
        };

        var html = '';
        var itemCount = 0;
        var typeOrder = ['calc', 'druginfo', 'synonym', 'drug', 'lab', 'unit', 'mnemonic', 'glossary', 'disease', 'page'];
        typeOrder.forEach(function(t) {
            if (!groups[t]) return;
            html += '<div style="padding:0.4rem 0.9rem 0.2rem;font-size:0.65rem;font-weight:700;text-transform:uppercase;letter-spacing:0.07em;color:var(--text-secondary);background:var(--background);">' + typeLabels[t] + '</div>';
            groups[t].forEach(function(item) {
                html += '<div class="hs-item" data-idx="' + itemCount + '" onmousedown="homeSearchSelect(' + itemCount + ')" style="display:flex;align-items:center;gap:0.65rem;padding:0.6rem 0.9rem;cursor:pointer;transition:background 0.15s;">';
                html += '<div style="width:34px;height:34px;border-radius:9px;background:' + item.color + '20;display:flex;align-items:center;justify-content:center;font-size:1rem;flex-shrink:0;">' + item.icon + '</div>';
                html += '<div style="flex:1;min-width:0;">';
                html += '<div style="font-size:0.83rem;font-weight:600;color:var(--text-primary);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">' + hi(item.title, q) + '</div>';
                html += '<div style="font-size:0.7rem;color:var(--text-secondary);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">' + esc(item.sub) + '</div>';
                html += '</div>';
                html += '<span style="font-size:0.75rem;color:var(--text-secondary);">›</span>';
                html += '</div>';
                itemCount++;
            });
        });

        window._homeSearchItems = [];
        typeOrder.forEach(function(t){ if (groups[t]) groups[t].forEach(function(item){ window._homeSearchItems.push(item); }); });

        drop.innerHTML = html;
        drop.style.display = 'block';

        // Hover styles
        drop.querySelectorAll('.hs-item').forEach(function(el) {
            el.addEventListener('mouseover', function(){ el.style.background='var(--background)'; });
            el.addEventListener('mouseout',  function(){ el.style.background=''; });
        });
    }

    function homeSearchSelect(idx) {
        var items = window._homeSearchItems;
        if (!items || !items[idx]) return;
        homeSearchClear();
        items[idx].action();
    }

    function homeSearchKey(e) {
        var items = window._homeSearchItems || [];
        var els   = document.querySelectorAll('#homeSearchDrop .hs-item');
        if (!els.length) return;
        if (e.key === 'ArrowDown') {
            e.preventDefault();
            homeSearchIdx = Math.min(homeSearchIdx + 1, els.length - 1);
        } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            homeSearchIdx = Math.max(homeSearchIdx - 1, 0);
        } else if (e.key === 'Enter' && homeSearchIdx >= 0) {
            e.preventDefault();
            homeSearchSelect(homeSearchIdx);
            return;
        } else if (e.key === 'Escape') {
            homeSearchClear(); return;
        }
        els.forEach(function(el, i) {
            el.style.background = i === homeSearchIdx ? 'var(--background)' : '';
        });
    }

    function homeSearchClear() {
        var inp = document.getElementById('homeSearchInput');
        var drop = document.getElementById('homeSearchDrop');
        var btn  = document.getElementById('homeSearchClearBtn');
        if (inp)  inp.value = '';
        if (drop) drop.style.display = 'none';
        if (btn)  btn.style.display  = 'none';
        homeSearchIdx = -1;
        window._homeSearchItems = [];
    }

    function homeSearchClose() {
        var drop = document.getElementById('homeSearchDrop');
        if (drop) drop.style.display = 'none';
    }

    // ════ Pharm D Notes ══════════════════════════════════

    // ── Pharm D Notes — PDF.js Viewer ───────────────────────────────
    var LN_PDF_MAP = {
        // ── Gastrointestinal System ───────────────────────────────────
        'peptic-ulcer':    { title: 'Peptic Ulcer Disease',                pdf: 'pharmd-notes/4th year/pharmacotherapeutics iii/gastrointestinal system/peptic ulcer disease.pdf' },
        'gerd':            { title: 'Gastro Esophageal Reflux Disease',    pdf: 'pharmd-notes/4th year/pharmacotherapeutics iii/gastrointestinal system/gastro esophageal reflux disease.pdf' },
        'ibd':             { title: 'Inflammatory Bowel Disease',           pdf: 'pharmd-notes/4th year/pharmacotherapeutics iii/gastrointestinal system/inflammatory bowel disease.pdf' },
        'alcoholic-liver': { title: 'Alcoholic Liver Disease',             pdf: 'pharmd-notes/4th year/pharmacotherapeutics iii/gastrointestinal system/alcoholic liver disease.pdf' },
        'viral-hepatitis': { title: 'Viral Hepatitis Including Jaundice',  pdf: 'pharmd-notes/4th year/pharmacotherapeutics iii/gastrointestinal system/viral hepatitis including jaundice.pdf' },
        'drug-liver':      { title: 'Drug Induced Liver Disorders',        pdf: 'pharmd-notes/4th year/pharmacotherapeutics iii/gastrointestinal system/drug induced liver disorders.pdf' },

        // ── Haematological System ─────────────────────────────────────
        'anaemias':        { title: 'Anaemias',                            pdf: 'pharmd-notes/4th year/pharmacotherapeutics iii/haematological system/anaemias.pdf' },
        'vte':             { title: 'Venous Thromboembolism',              pdf: 'pharmd-notes/4th year/pharmacotherapeutics iii/haematological system/venous thromboembolism.pdf' },
        'drug-blood':      { title: 'Drug Induced Blood Disorders',        pdf: 'pharmd-notes/4th year/pharmacotherapeutics iii/haematological system/drug induced blood disorders.pdf' },

        // ── Nervous System ────────────────────────────────────────────
        'epilepsy':        { title: 'Epilepsy',                            pdf: 'pharmd-notes/4th year/pharmacotherapeutics iii/nervous system/epilepsy.pdf' },
        'parkinsonism':    { title: 'Parkinsonism',                        pdf: 'pharmd-notes/4th year/pharmacotherapeutics iii/nervous system/parkinsonism.pdf' },
        'stroke':          { title: 'Stroke',                              pdf: 'pharmd-notes/4th year/pharmacotherapeutics iii/nervous system/stroke.pdf' },
        'alzheimers':      { title: "Alzheimer's Disease",                 pdf: 'pharmd-notes/4th year/pharmacotherapeutics iii/nervous system/alzheimers disease.pdf' },

        // ── Psychiatry Disorders ──────────────────────────────────────
        'schizophrenia':       { title: 'Schizophrenia',                  pdf: 'pharmd-notes/4th year/pharmacotherapeutics iii/psychiatry disorders/schizophrenia.pdf' },
        'affective-disorders': { title: 'Affective Disorders',            pdf: 'pharmd-notes/4th year/pharmacotherapeutics iii/psychiatry disorders/affective disorders.pdf' },
        'anxiety-disorders':   { title: 'Anxiety Disorders',              pdf: 'pharmd-notes/4th year/pharmacotherapeutics iii/psychiatry disorders/anxiety disorders.pdf' },
        'sleep-disorders':     { title: 'Sleep Disorders',                pdf: 'pharmd-notes/4th year/pharmacotherapeutics iii/psychiatry disorders/sleep disorders.pdf' },
        'ocd':                 { title: 'Obsessive Compulsive Disorder',  pdf: 'pharmd-notes/4th year/pharmacotherapeutics iii/psychiatry disorders/obsessive compulsive disorder.pdf' },

        // ── Pain Management ───────────────────────────────────────────
        'pain-pathways':   { title: 'Pain Pathways',                       pdf: 'pharmd-notes/4th year/pharmacotherapeutics iii/pain management/pain pathways.pdf' },
        'neuralgias':      { title: 'Neuralgias',                          pdf: 'pharmd-notes/4th year/pharmacotherapeutics iii/pain management/neuralgias.pdf' },
        'headaches':       { title: 'Headaches',                           pdf: 'pharmd-notes/4th year/pharmacotherapeutics iii/pain management/headaches.pdf' },

        // ── Evidence Based Medicine ───────────────────────────────────
        'ebm':             { title: 'Evidence Based Medicine',             pdf: 'pharmd-notes/4th year/pharmacotherapeutics iii/evidence based medicine/evidence based medicine.pdf' },

        // ── Hospital Organisation & Functions ─────────────────────────
        'hp-org-functions':       { title: 'Hospital Organisation and Functions',                          pdf: 'pharmd-notes/4th year/hospital pharmacy/hospital organisation and functions/hospital organisation and functions.pdf' },

        // ── Hospital Pharmacy Organisation & Management ───────────────
        'hp-org-struct':          { title: 'Organisational Structure, Staff, Infrastructure & Workload Statistics', pdf: 'pharmd-notes/4th year/hospital pharmacy/hospital pharmacy organisation and management/organisational structure staff infrastructure workload statistics.pdf' },
        'hp-materials-finance':   { title: 'Management of Materials and Finance',                          pdf: 'pharmd-notes/4th year/hospital pharmacy/hospital pharmacy organisation and management/management of materials and finance.pdf' },
        'hp-roles-responsibilities': { title: 'Roles and Responsibilities of Hospital Pharmacist',        pdf: 'pharmd-notes/4th year/hospital pharmacy/hospital pharmacy organisation and management/roles and responsibilities of hospital pharmacist.pdf' },

        // ── Budget Preparation & Implementation ───────────────────────
        'hp-budget':              { title: 'Budget Preparation and Implementation',                        pdf: 'pharmd-notes/4th year/hospital pharmacy/budget preparation and implementation/budget preparation and implementation.pdf' },

        // ── Hospital Drug Policy ──────────────────────────────────────
        'hp-ptc':                 { title: 'Pharmacy and Therapeutic Committee (PTC)',                     pdf: 'pharmd-notes/4th year/hospital pharmacy/hospital drug policy/pharmacy and therapeutic committee ptc.pdf' },
        'hp-formulary':           { title: 'Hospital Formulary',                                           pdf: 'pharmd-notes/4th year/hospital pharmacy/hospital drug policy/hospital formulary.pdf' },
        'hp-infection-committee': { title: 'Infection Committee',                                          pdf: 'pharmd-notes/4th year/hospital pharmacy/hospital drug policy/infection committee.pdf' },
        'hp-research-ethics':     { title: 'Research and Ethical Committee',                               pdf: 'pharmd-notes/4th year/hospital pharmacy/hospital drug policy/research and ethical committee.pdf' },
        'hp-therapeutic-guidelines': { title: 'Developing Therapeutic Guidelines',                        pdf: 'pharmd-notes/4th year/hospital pharmacy/hospital drug policy/developing therapeutic guidelines.pdf' },
        'hp-newsletter':          { title: 'Hospital Pharmacy Communication Newsletter',                   pdf: 'pharmd-notes/4th year/hospital pharmacy/hospital drug policy/hospital pharmacy communication newsletter.pdf' },

        // ── Hospital Pharmacy Services ────────────────────────────────
        'hp-procurement':         { title: 'Procurement and Warehousing of Drugs and Pharmaceuticals',    pdf: 'pharmd-notes/4th year/hospital pharmacy/hospital pharmacy services/procurement and warehousing of drugs and pharmaceuticals.pdf' },
        'hp-inventory-def':       { title: 'Inventory Control Definition',                                 pdf: 'pharmd-notes/4th year/hospital pharmacy/hospital pharmacy services/inventory control definition.pdf' },
        'hp-abc':                 { title: 'ABC Analysis',                                                 pdf: 'pharmd-notes/4th year/hospital pharmacy/hospital pharmacy services/abc analysis.pdf' },
        'hp-ved':                 { title: 'VED Analysis',                                                 pdf: 'pharmd-notes/4th year/hospital pharmacy/hospital pharmacy services/ved analysis.pdf' },
        'hp-eoq':                 { title: 'Economic Order Quantity (EOQ)',                                pdf: 'pharmd-notes/4th year/hospital pharmacy/hospital pharmacy services/economic order quantity eoq.pdf' },
        'hp-lead-time':           { title: 'Lead Time',                                                    pdf: 'pharmd-notes/4th year/hospital pharmacy/hospital pharmacy services/lead time.pdf' },
        'hp-safety-stock':        { title: 'Safety Stock',                                                 pdf: 'pharmd-notes/4th year/hospital pharmacy/hospital pharmacy services/safety stock.pdf' },
        'hp-drug-distribution':   { title: 'Drug Distribution in Hospital',                               pdf: 'pharmd-notes/4th year/hospital pharmacy/hospital pharmacy services/drug distribution in hospital.pdf' },
        'hp-individual-prescription': { title: 'Individual Prescription Method',                          pdf: 'pharmd-notes/4th year/hospital pharmacy/hospital pharmacy services/individual prescription method.pdf' },
        'hp-floor-stock':         { title: 'Floor Stock Method',                                           pdf: 'pharmd-notes/4th year/hospital pharmacy/hospital pharmacy services/floor stock method.pdf' },
        'hp-unit-dose':           { title: 'Unit Dose Drug Distribution Method',                           pdf: 'pharmd-notes/4th year/hospital pharmacy/hospital pharmacy services/unit dose drug distribution method.pdf' },
        'hp-narcotics':           { title: 'Distribution of Narcotics and Controlled Substances',          pdf: 'pharmd-notes/4th year/hospital pharmacy/hospital pharmacy services/distribution of narcotics and controlled substances.pdf' },
        'hp-cssd':                { title: 'Central Sterile Supply Services — Role of Pharmacist',         pdf: 'pharmd-notes/4th year/hospital pharmacy/hospital pharmacy services/central sterile supply services role of pharmacist.pdf' },

        // ── Manufacture of Pharmaceutical Preparations ────────────────
        'hp-sterile':             { title: 'Sterile Formulations — Large & Small Volume Parenterals',      pdf: 'pharmd-notes/4th year/hospital pharmacy/manufacture of pharmaceutical preparations/sterile formulations large and small volume parenterals.pdf' },
        'hp-ointments':           { title: 'Manufacture of Ointments',                                     pdf: 'pharmd-notes/4th year/hospital pharmacy/manufacture of pharmaceutical preparations/manufacture of ointments.pdf' },
        'hp-liquids':             { title: 'Manufacture of Liquids',                                       pdf: 'pharmd-notes/4th year/hospital pharmacy/manufacture of pharmaceutical preparations/manufacture of liquids.pdf' },
        'hp-creams':              { title: 'Manufacture of Creams',                                        pdf: 'pharmd-notes/4th year/hospital pharmacy/manufacture of pharmaceutical preparations/manufacture of creams.pdf' },
        'hp-tablets':             { title: 'Manufacture of Tablets',                                       pdf: 'pharmd-notes/4th year/hospital pharmacy/manufacture of pharmaceutical preparations/manufacture of tablets.pdf' },
        'hp-granules':            { title: 'Manufacture of Granules',                                      pdf: 'pharmd-notes/4th year/hospital pharmacy/manufacture of pharmaceutical preparations/manufacture of granules.pdf' },
        'hp-capsules':            { title: 'Manufacture of Capsules',                                      pdf: 'pharmd-notes/4th year/hospital pharmacy/manufacture of pharmaceutical preparations/manufacture of capsules.pdf' },
        'hp-powders':             { title: 'Manufacture of Powders',                                       pdf: 'pharmd-notes/4th year/hospital pharmacy/manufacture of pharmaceutical preparations/manufacture of powders.pdf' },
        'hp-tpn':                 { title: 'Total Parenteral Nutrition (TPN)',                             pdf: 'pharmd-notes/4th year/hospital pharmacy/manufacture of pharmaceutical preparations/total parenteral nutrition.pdf' },

        // ── Continuing Professional Development ───────────────────────
        'hp-education-training':  { title: 'Education and Training',                                       pdf: 'pharmd-notes/4th year/hospital pharmacy/continuing professional development programs/education and training.pdf' },

        // ── Radio Pharmaceuticals ─────────────────────────────────────
        'hp-radio':               { title: 'Radio Pharmaceuticals — Handling and Packaging',               pdf: 'pharmd-notes/4th year/hospital pharmacy/radio pharmaceuticals/radio pharmaceuticals handling and packaging.pdf' },

        // ── Professional Relations & Practices ────────────────────────
        'hp-pro-relations':       { title: 'Professional Relations and Practices of Hospital Pharmacist',  pdf: 'pharmd-notes/4th year/hospital pharmacy/professional relations and practices/professional relations and practices of hospital pharmacist.pdf' },

        // ── Clinical Pharmacy — Unit 1: Basics ───────────────────────────
        'cp-definition':              { title: 'Definition of Clinical Pharmacy',                              pdf: 'pharmd-notes/4th year/clinical pharmacy/unit 1 - basics/definition of clinical pharmacy.pdf' },
        'cp-development':             { title: 'Development of Clinical Pharmacy',                             pdf: 'pharmd-notes/4th year/clinical pharmacy/unit 1 - basics/development of clinical pharmacy.pdf' },
        'cp-scope':                   { title: 'Scope of Clinical Pharmacy',                                   pdf: 'pharmd-notes/4th year/clinical pharmacy/unit 1 - basics/scope of clinical pharmacy.pdf' },

        // ── Clinical Pharmacy — Unit 2: Pharmacist Activities ────────────
        'cp-drug-therapy-monitoring': { title: 'Drug Therapy Monitoring',                                      pdf: 'pharmd-notes/4th year/clinical pharmacy/unit 2 - activities/drug therapy monitoring.pdf' },
        'cp-ward-rounds':             { title: 'Ward Round Participation',                                     pdf: 'pharmd-notes/4th year/clinical pharmacy/unit 2 - activities/ward round participation.pdf' },
        'cp-adr-management':          { title: 'Adverse Drug Reaction (ADR) Management',                      pdf: 'pharmd-notes/4th year/clinical pharmacy/unit 2 - activities/adverse drug reaction management.pdf' },
        'cp-drug-poison-info':        { title: 'Drug and Poison Information Services',                        pdf: 'pharmd-notes/4th year/clinical pharmacy/unit 2 - activities/drug and poison information services.pdf' },
        'cp-medication-history':      { title: 'Medication History',                                           pdf: 'pharmd-notes/4th year/clinical pharmacy/unit 2 - activities/medication history.pdf' },
        'cp-patient-counseling':      { title: 'Patient Counseling',                                           pdf: 'pharmd-notes/4th year/clinical pharmacy/unit 2 - activities/patient counseling.pdf' },
        'cp-due':                     { title: 'Drug Utilization Evaluation (DUE)',                            pdf: 'pharmd-notes/4th year/clinical pharmacy/unit 2 - activities/drug utilization evaluation due.pdf' },
        'cp-dur':                     { title: 'Drug Utilization Review (DUR)',                                pdf: 'pharmd-notes/4th year/clinical pharmacy/unit 2 - activities/drug utilization review dur.pdf' },
        'cp-quality-assurance':       { title: 'Quality Assurance of Clinical Pharmacy Services',             pdf: 'pharmd-notes/4th year/clinical pharmacy/unit 2 - activities/quality assurance of clinical pharmacy services.pdf' },

        // ── Clinical Pharmacy — Unit 3: Patient Data Analysis ────────────
        'cp-case-history':            { title: 'Patient Case History',                                         pdf: 'pharmd-notes/4th year/clinical pharmacy/unit 3 - patient data/patient case history.pdf' },
        'cp-eval-drug-therapy':       { title: 'Evaluation of Drug Therapy',                                  pdf: 'pharmd-notes/4th year/clinical pharmacy/unit 3 - patient data/evaluation of drug therapy.pdf' },
        'cp-abbreviations':           { title: 'Common Medical Abbreviations and Clinical Terminologies',     pdf: 'pharmd-notes/4th year/clinical pharmacy/unit 3 - patient data/common medical abbreviations and clinical terminologies.pdf' },

        // ── Clinical Pharmacy — Unit 4: Lab Tests ────────────────────────
        'cp-lab-interpretation':      { title: 'Interpretation of Lab Results',                               pdf: 'pharmd-notes/4th year/clinical pharmacy/unit 4 - lab tests/interpretation of lab results.pdf' },
        'cp-haematological-tests':    { title: 'Haematological Tests',                                        pdf: 'pharmd-notes/4th year/clinical pharmacy/unit 4 - lab tests/haematological tests.pdf' },
        'cp-lft':                     { title: 'Liver Function Tests (LFT)',                                  pdf: 'pharmd-notes/4th year/clinical pharmacy/unit 4 - lab tests/liver function tests.pdf' },
        'cp-rft':                     { title: 'Renal Function Tests (RFT)',                                  pdf: 'pharmd-notes/4th year/clinical pharmacy/unit 4 - lab tests/renal function tests.pdf' },
        'cp-thyroid-tests':           { title: 'Thyroid Function Tests',                                      pdf: 'pharmd-notes/4th year/clinical pharmacy/unit 4 - lab tests/thyroid function tests.pdf' },
        'cp-cardiac-tests':           { title: 'Cardiac-Related Tests',                                       pdf: 'pharmd-notes/4th year/clinical pharmacy/unit 4 - lab tests/cardiac related tests.pdf' },
        'cp-fluid-electrolytes':      { title: 'Fluid and Electrolyte Balance',                               pdf: 'pharmd-notes/4th year/clinical pharmacy/unit 4 - lab tests/fluid and electrolyte balance.pdf' },
        'cp-microbiology-culture':    { title: 'Microbiological Culture Sensitivity Tests',                   pdf: 'pharmd-notes/4th year/clinical pharmacy/unit 4 - lab tests/microbiological culture sensitivity tests.pdf' },
        'cp-pulmonary-tests':         { title: 'Pulmonary Function Tests',                                    pdf: 'pharmd-notes/4th year/clinical pharmacy/unit 4 - lab tests/pulmonary function tests.pdf' },

        // ── Clinical Pharmacy — Unit 5: Drug & Poison Information ────────
        'cp-drug-info-resources':     { title: 'Drug Information Resources',                                  pdf: 'pharmd-notes/4th year/clinical pharmacy/unit 5 - drug and poison info/drug information resources.pdf' },
        'cp-di-systematic-approach':  { title: 'Systematic Approach to Answering Drug Information Queries',  pdf: 'pharmd-notes/4th year/clinical pharmacy/unit 5 - drug and poison info/systematic approach to answering drug information queries.pdf' },
        'cp-di-critical-eval':        { title: 'Critical Evaluation of Drug Literature',                     pdf: 'pharmd-notes/4th year/clinical pharmacy/unit 5 - drug and poison info/critical evaluation of drug literature.pdf' },
        'cp-di-reports':              { title: 'Preparation of Written and Verbal Reports',                   pdf: 'pharmd-notes/4th year/clinical pharmacy/unit 5 - drug and poison info/preparation of written and verbal reports.pdf' },
        'cp-dic-establishment':       { title: 'Establishment of Drug Information Center',                    pdf: 'pharmd-notes/4th year/clinical pharmacy/unit 5 - drug and poison info/establishment of drug information center.pdf' },
        'cp-poison-info':             { title: 'Poison Information and Resources',                            pdf: 'pharmd-notes/4th year/clinical pharmacy/unit 5 - drug and poison info/poison information and resources.pdf' },

        // ── Clinical Pharmacy — Unit 6: Pharmacovigilance ────────────────
        'cp-pv-scope':                { title: 'Scope, Definition and Aims of Pharmacovigilance',             pdf: 'pharmd-notes/4th year/clinical pharmacy/unit 6 - pharmacovigilance/scope definition and aims of pharmacovigilance.pdf' },
        'cp-adr-classification':      { title: 'ADR Classification and Mechanisms',                          pdf: 'pharmd-notes/4th year/clinical pharmacy/unit 6 - pharmacovigilance/adr classification and mechanisms.pdf' },
        'cp-adr-predisposing':        { title: 'Predisposing Factors for ADRs',                              pdf: 'pharmd-notes/4th year/clinical pharmacy/unit 6 - pharmacovigilance/predisposing factors for adrs.pdf' },
        'cp-causality-assessment':    { title: 'Causality Assessment Scales',                                 pdf: 'pharmd-notes/4th year/clinical pharmacy/unit 6 - pharmacovigilance/causality assessment scales.pdf' },
        'cp-adr-reporting':           { title: 'Reporting, Evaluation, Monitoring, Prevention and Management of ADRs', pdf: 'pharmd-notes/4th year/clinical pharmacy/unit 6 - pharmacovigilance/reporting evaluation monitoring prevention and management of adrs.pdf' },
        'cp-pharmacist-adr-role':     { title: 'Role of Pharmacist in ADR Management',                       pdf: 'pharmd-notes/4th year/clinical pharmacy/unit 6 - pharmacovigilance/role of pharmacist in adr management.pdf' },

        // ── Clinical Pharmacy — Unit 7: Communication Skills ─────────────
        'cp-counseling-techniques':   { title: 'Patient Counseling Techniques',                               pdf: 'pharmd-notes/4th year/clinical pharmacy/unit 7 - communication/patient counseling techniques.pdf' },
        'cp-med-history-interview':   { title: 'Medication History Interview',                                pdf: 'pharmd-notes/4th year/clinical pharmacy/unit 7 - communication/medication history interview.pdf' },
        'cp-case-presentation':       { title: 'Case Presentation Skills',                                    pdf: 'pharmd-notes/4th year/clinical pharmacy/unit 7 - communication/case presentation skills.pdf' },

        // ── Clinical Pharmacy — Unit 8: Pharmaceutical Care ──────────────
        'cp-pharm-care-concepts':     { title: 'Concepts of Pharmaceutical Care',                             pdf: 'pharmd-notes/4th year/clinical pharmacy/unit 8 - pharmaceutical care/concepts of pharmaceutical care.pdf' },

        // ── Clinical Pharmacy — Unit 9: Medication Errors ────────────────
        'cp-med-error-types':         { title: 'Types of Medication Errors',                                  pdf: 'pharmd-notes/4th year/clinical pharmacy/unit 9 - medication errors/types of medication errors.pdf' },
        'cp-med-error-prevention':    { title: 'Prevention and Management of Medication Errors',              pdf: 'pharmd-notes/4th year/clinical pharmacy/unit 9 - medication errors/prevention and management of medication errors.pdf' },

        // ── Clinical Pharmacy — Unit 10: Biomedical Literature Evaluation ─
        'cp-biomedical-lit-eval':     { title: 'Critical Evaluation of Biomedical Literature',                pdf: 'pharmd-notes/4th year/clinical pharmacy/unit 10 - literature evaluation/critical evaluation of biomedical literature.pdf' },

        // ── Biostatistics & Research Methodology — Unit 1: Research Methodology ─
        'bs-study-designs':              { title: 'Study Designs and Methodology Design',                          pdf: 'pharmd-notes/4th year/biostatistics and research methodology/unit 1 - research methodology/study designs and methodology design.pdf' },
        'bs-sample-size':                { title: 'Sample Size Determination and Power of Study',                  pdf: 'pharmd-notes/4th year/biostatistics and research methodology/unit 1 - research methodology/sample size determination and power of study.pdf' },
        'bs-data-presentation':          { title: 'Data Presentation, Report Writing and Interpretation',          pdf: 'pharmd-notes/4th year/biostatistics and research methodology/unit 1 - research methodology/data presentation report writing and interpretation.pdf' },

        // ── Biostatistics & Research Methodology — Unit 2: Biostatistics ──
        'bs-intro-distributions':        { title: 'Introduction and Data Distributions',                           pdf: 'pharmd-notes/4th year/biostatistics and research methodology/unit 2 - biostatistics/introduction and data distributions.pdf' },
        'bs-central-tendency':           { title: 'Central Tendency — Mean, Median, Mode',                        pdf: 'pharmd-notes/4th year/biostatistics and research methodology/unit 2 - biostatistics/central tendency mean median mode.pdf' },
        'bs-dispersion':                 { title: 'Dispersion — Range, Variance, SD, CV, SE',                     pdf: 'pharmd-notes/4th year/biostatistics and research methodology/unit 2 - biostatistics/dispersion range variance standard deviation coefficient of variation standard error.pdf' },

        // ── Biostatistics & Research Methodology — Unit 3: Data Graphics ──
        'bs-graph-construction':         { title: 'Graph Construction and Labeling',                               pdf: 'pharmd-notes/4th year/biostatistics and research methodology/unit 3 - data graphics/graph construction and labeling histogram pie chart scatter plot semilog plots.pdf' },

        // ── Biostatistics & Research Methodology — Unit 4: Hypothesis Testing
        'bs-hypothesis-testing':         { title: 'Hypothesis Testing',                                            pdf: 'pharmd-notes/4th year/biostatistics and research methodology/unit 4 - hypothesis testing and statistics/hypothesis testing null hypothesis p-value significance power confidence intervals.pdf' },
        'bs-parametric-tests':           { title: 'Parametric Tests — t-test, Chi-square, ANOVA',                 pdf: 'pharmd-notes/4th year/biostatistics and research methodology/unit 4 - hypothesis testing and statistics/parametric tests t-test chi-square anova.pdf' },
        'bs-nonparametric-tests':        { title: 'Non-Parametric Tests',                                         pdf: 'pharmd-notes/4th year/biostatistics and research methodology/unit 4 - hypothesis testing and statistics/non-parametric tests sign test wilcoxon tests mann-whitney kruskal-wallis.pdf' },
        'bs-regression-correlation':     { title: 'Regression and Correlation — Pearson, Spearman',               pdf: 'pharmd-notes/4th year/biostatistics and research methodology/unit 4 - hypothesis testing and statistics/regression and correlation pearson spearman.pdf' },
        'bs-statistical-software':       { title: 'Statistical Software — SPSS, Epi Info, SAS',                   pdf: 'pharmd-notes/4th year/biostatistics and research methodology/unit 4 - hypothesis testing and statistics/statistical software spss epi info sas.pdf' },

        // ── Biostatistics & Research Methodology — Unit 5: Epidemiology ───
        'bs-epidemiology':               { title: 'Incidence, Prevalence, Relative Risk and Attributable Risk',   pdf: 'pharmd-notes/4th year/biostatistics and research methodology/unit 5 - epidemiology/incidence prevalence relative risk attributable risk.pdf' },

        // ── Biostatistics & Research Methodology — Unit 6: Computer Apps ──
        'bs-hospital-pharmacy-systems':  { title: 'Hospital Pharmacy Systems',                                     pdf: 'pharmd-notes/4th year/biostatistics and research methodology/unit 6 - computer applications in pharmacy/hospital pharmacy systems records order entry iv admixture inventory reports.pdf' },
        'bs-community-pharmacy-systems': { title: 'Community Pharmacy Systems',                                    pdf: 'pharmd-notes/4th year/biostatistics and research methodology/unit 6 - computer applications in pharmacy/community pharmacy systems dispensing pharmaceutical care accounting.pdf' },
        'bs-drug-info-systems':          { title: 'Drug Information Systems',                                      pdf: 'pharmd-notes/4th year/biostatistics and research methodology/unit 6 - computer applications in pharmacy/drug information systems retrieval storage literature search.pdf' },

        // ── Biopharmaceutics & Pharmacokinetics — Unit 1: Basics ─────────
        'bp-intro-biopharmaceutics':    { title: 'Introduction to Biopharmaceutics',                              pdf: 'pharmd-notes/4th year/biopharmaceutics and pharmacokinetics/unit 1 - biopharmaceutics basics/introduction to biopharmaceutics.pdf' },
        'bp-absorption-gi':             { title: 'Absorption of Drugs from Gastrointestinal Tract',               pdf: 'pharmd-notes/4th year/biopharmaceutics and pharmacokinetics/unit 1 - biopharmaceutics basics/absorption of drugs from gastrointestinal tract.pdf' },
        'bp-drug-distribution':         { title: 'Drug Distribution',                                             pdf: 'pharmd-notes/4th year/biopharmaceutics and pharmacokinetics/unit 1 - biopharmaceutics basics/drug distribution.pdf' },
        'bp-drug-elimination':          { title: 'Drug Elimination',                                              pdf: 'pharmd-notes/4th year/biopharmaceutics and pharmacokinetics/unit 1 - biopharmaceutics basics/drug elimination.pdf' },

        // ── Biopharmaceutics & Pharmacokinetics — Unit 2: PK Fundamentals ─
        'bp-intro-pk':                  { title: 'Introduction to Pharmacokinetics',                              pdf: 'pharmd-notes/4th year/biopharmaceutics and pharmacokinetics/unit 2 - pharmacokinetics fundamentals/introduction to pharmacokinetics.pdf' },
        'bp-mathematical-model':        { title: 'Mathematical Model',                                            pdf: 'pharmd-notes/4th year/biopharmaceutics and pharmacokinetics/unit 2 - pharmacokinetics fundamentals/mathematical model.pdf' },
        'bp-drug-levels-blood':         { title: 'Drug Levels in Blood',                                          pdf: 'pharmd-notes/4th year/biopharmaceutics and pharmacokinetics/unit 2 - pharmacokinetics fundamentals/drug levels in blood.pdf' },
        'bp-pk-models':                 { title: 'Pharmacokinetic Models',                                        pdf: 'pharmd-notes/4th year/biopharmaceutics and pharmacokinetics/unit 2 - pharmacokinetics fundamentals/pharmacokinetic models.pdf' },
        'bp-compartment-models':        { title: 'Compartment Models',                                            pdf: 'pharmd-notes/4th year/biopharmaceutics and pharmacokinetics/unit 2 - pharmacokinetics fundamentals/compartment models.pdf' },
        'bp-pk-study':                  { title: 'Pharmacokinetic Study',                                         pdf: 'pharmd-notes/4th year/biopharmaceutics and pharmacokinetics/unit 2 - pharmacokinetics fundamentals/pharmacokinetic study.pdf' },

        // ── Biopharmaceutics & Pharmacokinetics — Unit 3: One Compartment ─
        'bp-one-compartment-open':      { title: 'One Compartment Open Model',                                    pdf: 'pharmd-notes/4th year/biopharmaceutics and pharmacokinetics/unit 3 - one compartment model/one compartment open model.pdf' },
        'bp-iv-injection':              { title: 'Intravenous Injection',                                         pdf: 'pharmd-notes/4th year/biopharmaceutics and pharmacokinetics/unit 3 - one compartment model/intravenous injection.pdf' },
        'bp-iv-infusion':               { title: 'Intravenous Infusion',                                          pdf: 'pharmd-notes/4th year/biopharmaceutics and pharmacokinetics/unit 3 - one compartment model/intravenous infusion.pdf' },

        // ── Biopharmaceutics & Pharmacokinetics — Unit 4: Multicompartment ─
        'bp-multicompartment-models':   { title: 'Multicompartment Models',                                       pdf: 'pharmd-notes/4th year/biopharmaceutics and pharmacokinetics/unit 4 - multicompartment models/multicompartment models.pdf' },
        'bp-two-compartment-open':      { title: 'Two Compartment Open Model',                                    pdf: 'pharmd-notes/4th year/biopharmaceutics and pharmacokinetics/unit 4 - multicompartment models/two compartment open model.pdf' },
        'bp-mc-iv-bolus':               { title: 'IV Bolus',                                                      pdf: 'pharmd-notes/4th year/biopharmaceutics and pharmacokinetics/unit 4 - multicompartment models/iv bolus.pdf' },
        'bp-mc-iv-infusion':            { title: 'IV Infusion',                                                    pdf: 'pharmd-notes/4th year/biopharmaceutics and pharmacokinetics/unit 4 - multicompartment models/iv infusion.pdf' },
        'bp-mc-oral':                   { title: 'Oral Administration',                                           pdf: 'pharmd-notes/4th year/biopharmaceutics and pharmacokinetics/unit 4 - multicompartment models/oral administration.pdf' },

        // ── Biopharmaceutics & Pharmacokinetics — Unit 5: Dosage Regimens ─
        'bp-multiple-dosage-regimens':  { title: 'Multiple Dosage Regimens',                                      pdf: 'pharmd-notes/4th year/biopharmaceutics and pharmacokinetics/unit 5 - dosage regimens/multiple dosage regimens.pdf' },
        'bp-repetitive-iv-injections':  { title: 'Repetitive Intravenous Injections',                             pdf: 'pharmd-notes/4th year/biopharmaceutics and pharmacokinetics/unit 5 - dosage regimens/repetitive intravenous injections.pdf' },
        'bp-one-comp-extravascular':    { title: 'One Compartment Open Model — Repetitive Extravascular Dosing',  pdf: 'pharmd-notes/4th year/biopharmaceutics and pharmacokinetics/unit 5 - dosage regimens/one compartment open model repetitive extravascular dosing.pdf' },
        'bp-one-comp-multiple-dose':    { title: 'One Compartment Open Model — Multiple Dose Regimen',            pdf: 'pharmd-notes/4th year/biopharmaceutics and pharmacokinetics/unit 5 - dosage regimens/one compartment open model multiple dose regimen.pdf' },
        'bp-two-comp-multiple-dose':    { title: 'Two Compartment Open Model',                                    pdf: 'pharmd-notes/4th year/biopharmaceutics and pharmacokinetics/unit 5 - dosage regimens/two compartment open model.pdf' },

        // ── Biopharmaceutics & Pharmacokinetics — Unit 6: Nonlinear PK ───
        'bp-nonlinear-pk-intro':        { title: 'Nonlinear Pharmacokinetics Introduction',                       pdf: 'pharmd-notes/4th year/biopharmaceutics and pharmacokinetics/unit 6 - nonlinear pharmacokinetics/nonlinear pharmacokinetics introduction.pdf' },
        'bp-nonlinearity-factors':      { title: 'Factors Causing Non-Linearity',                                 pdf: 'pharmd-notes/4th year/biopharmaceutics and pharmacokinetics/unit 6 - nonlinear pharmacokinetics/factors causing non-linearity.pdf' },
        'bp-michaelis-menten':          { title: 'Michaelis-Menten Method of Estimating Parameters',              pdf: 'pharmd-notes/4th year/biopharmaceutics and pharmacokinetics/unit 6 - nonlinear pharmacokinetics/michaelis-menten method of estimating parameters.pdf' },

        // ── Biopharmaceutics & Pharmacokinetics — Unit 7: Noncompartmental ─
        'bp-statistical-moment':        { title: 'Statistical Moment Theory',                                     pdf: 'pharmd-notes/4th year/biopharmaceutics and pharmacokinetics/unit 7 - noncompartmental pharmacokinetics/statistical moment theory.pdf' },
        'bp-mrt':                       { title: 'Mean Residence Time (MRT) for Various Compartment Models',      pdf: 'pharmd-notes/4th year/biopharmaceutics and pharmacokinetics/unit 7 - noncompartmental pharmacokinetics/mean residence time mrt for various compartment models.pdf' },
        'bp-physiological-pk-model':    { title: 'Physiological Pharmacokinetic Model',                           pdf: 'pharmd-notes/4th year/biopharmaceutics and pharmacokinetics/unit 7 - noncompartmental pharmacokinetics/physiological pharmacokinetic model.pdf' },

        // ── Biopharmaceutics & Pharmacokinetics — Unit 8: Bioavailability ─
        'bp-intro-bioavailability':     { title: 'Introduction to Bioavailability and Bioequivalence',            pdf: 'pharmd-notes/4th year/biopharmaceutics and pharmacokinetics/unit 8 - bioavailability and bioequivalence/introduction to bioavailability and bioequivalence.pdf' },
        'bp-bioavailability-protocol':  { title: 'Bioavailability Study Protocol',                                pdf: 'pharmd-notes/4th year/biopharmaceutics and pharmacokinetics/unit 8 - bioavailability and bioequivalence/bioavailability study protocol.pdf' },
        'bp-bioavailability-assessment':{ title: 'Methods of Assessment of Bioavailability',                      pdf: 'pharmd-notes/4th year/biopharmaceutics and pharmacokinetics/unit 8 - bioavailability and bioequivalence/methods of assessment of bioavailability.pdf' },

        // ── Clinical Toxicology — Unit 1: General Principles ─────────────
        'ct-general-principles':           { title: 'General Principles Involved in the Management of Poisoning', pdf: 'pharmd-notes/4th year/clinical toxicology/unit 1 - general principles of poisoning/general principles involved in the management of poisoning.pdf' },
        'ct-intro-clinical-tox':           { title: 'Introduction of Clinical Toxicology',                        pdf: 'pharmd-notes/4th year/clinical toxicology/unit 1 - general principles of poisoning/introduction of clinical toxicology.pdf' },
        'ct-management-general':           { title: 'Management of Poisoning (General Principles)',               pdf: 'pharmd-notes/4th year/clinical toxicology/unit 1 - general principles of poisoning/management of poisoning general principles.pdf' },

        // ── Clinical Toxicology — Unit 2: Antidotes ──────────────────────
        'ct-antidotes-clinical':           { title: 'Antidotes and Their Clinical Applications',                  pdf: 'pharmd-notes/4th year/clinical toxicology/unit 2 - antidotes/antidotes and their clinical applications.pdf' },
        'ct-nac-atropine-mesna':           { title: 'N-Acetyl Cysteine, Atropine, Mesna etc.',                   pdf: 'pharmd-notes/4th year/clinical toxicology/unit 2 - antidotes/n-acetyl cysteine atropine mesna etc.pdf' },

        // ── Clinical Toxicology — Unit 3: Supportive Care ────────────────
        'ct-supportive-care':              { title: 'Supportive Care in Clinical Toxicology',                     pdf: 'pharmd-notes/4th year/clinical toxicology/unit 3 - supportive care/supportive care in clinical toxicology.pdf' },
        'ct-abc':                          { title: 'Airway, Breathing, Circulation (ABC)',                       pdf: 'pharmd-notes/4th year/clinical toxicology/unit 3 - supportive care/airway breathing circulation abc.pdf' },

        // ── Clinical Toxicology — Unit 4: Gut Decontamination ────────────
        'ct-gut-decontamination-methods':  { title: 'Methods of Gut Decontamination',                             pdf: 'pharmd-notes/4th year/clinical toxicology/unit 4 - gut decontamination/methods of gut decontamination.pdf' },
        'ct-decontamination-agents':       { title: 'Use of Different Agents During Decontamination',             pdf: 'pharmd-notes/4th year/clinical toxicology/unit 4 - gut decontamination/use of different agents during decontamination.pdf' },

        // ── Clinical Toxicology — Unit 5: Elimination Enhancement ────────
        'ct-elimination-methods':          { title: 'Methods of Elimination Enhancement',                         pdf: 'pharmd-notes/4th year/clinical toxicology/unit 5 - elimination enhancement/methods of elimination enhancement.pdf' },
        'ct-elimination-agents':           { title: 'Agents Used During Elimination Enhancement',                 pdf: 'pharmd-notes/4th year/clinical toxicology/unit 5 - elimination enhancement/agents used during elimination enhancement.pdf' },

        // ── Clinical Toxicology — Unit 6: Toxicokinetics ─────────────────
        'ct-toxicokinetics-adme':          { title: 'Absorption, Distribution, Metabolism, Elimination of Toxins', pdf: 'pharmd-notes/4th year/clinical toxicology/unit 6 - toxicokinetics/absorption distribution metabolism elimination of toxins.pdf' },
        'ct-toxicokinetics-factors':       { title: 'Factors Affecting Toxicokinetics',                           pdf: 'pharmd-notes/4th year/clinical toxicology/unit 6 - toxicokinetics/factors affecting toxicokinetics.pdf' },

        // ── Clinical Toxicology — Unit 7: Acute Poisoning ────────────────
        'ct-acute-poisoning-general':      { title: 'Clinical Symptoms and Management of Acute Poisoning',        pdf: 'pharmd-notes/4th year/clinical toxicology/unit 7 - acute poisoning management/clinical symptoms and management of acute poisoning.pdf' },
        'ct-pesticide-poisoning':          { title: 'Pesticide Poisoning',                                        pdf: 'pharmd-notes/4th year/clinical toxicology/unit 7 - acute poisoning management/pesticide poisoning organophosphorus carbamates organochlorines pyrethroids.pdf' },
        'ct-opiates-overdose':             { title: 'Opiates Overdose',                                           pdf: 'pharmd-notes/4th year/clinical toxicology/unit 7 - acute poisoning management/opiates overdose.pdf' },
        'ct-antidepressants-poisoning':    { title: 'Antidepressants',                                            pdf: 'pharmd-notes/4th year/clinical toxicology/unit 7 - acute poisoning management/antidepressants.pdf' },
        'ct-barbiturates-benzodiazepines': { title: 'Barbiturates and Benzodiazepines',                           pdf: 'pharmd-notes/4th year/clinical toxicology/unit 7 - acute poisoning management/barbiturates and benzodiazepines.pdf' },
        'ct-alcohols':                     { title: 'Alcohols — Ethanol and Methanol',                            pdf: 'pharmd-notes/4th year/clinical toxicology/unit 7 - acute poisoning management/alcohols ethanol methanol.pdf' },
        'ct-paracetamol-salicylates':      { title: 'Paracetamol and Salicylates',                                pdf: 'pharmd-notes/4th year/clinical toxicology/unit 7 - acute poisoning management/paracetamol and salicylates.pdf' },
        'ct-nsaids-poisoning':             { title: 'NSAIDs',                                                     pdf: 'pharmd-notes/4th year/clinical toxicology/unit 7 - acute poisoning management/nsaids.pdf' },
        'ct-hydrocarbons':                 { title: 'Hydrocarbons — Petroleum Products and PEG',                  pdf: 'pharmd-notes/4th year/clinical toxicology/unit 7 - acute poisoning management/hydrocarbons petroleum products peg.pdf' },
        'ct-caustics':                     { title: 'Caustics — Inorganic Acids and Alkali',                      pdf: 'pharmd-notes/4th year/clinical toxicology/unit 7 - acute poisoning management/caustics inorganic acids and alkali.pdf' },
        'ct-radiation-poisoning':          { title: 'Radiation Poisoning',                                        pdf: 'pharmd-notes/4th year/clinical toxicology/unit 7 - acute poisoning management/radiation poisoning.pdf' },

        // ── Clinical Toxicology — Unit 8: Chronic Poisoning ──────────────
        'ct-chronic-poisoning-general':    { title: 'Clinical Symptoms and Management of Chronic Poisoning',      pdf: 'pharmd-notes/4th year/clinical toxicology/unit 8 - chronic poisoning/clinical symptoms and management of chronic poisoning.pdf' },
        'ct-heavy-metals':                 { title: 'Heavy Metals — Arsenic, Lead, Mercury, Iron, Copper',        pdf: 'pharmd-notes/4th year/clinical toxicology/unit 8 - chronic poisoning/heavy metals arsenic lead mercury iron copper.pdf' },

        // ── Clinical Toxicology — Unit 9: Snake Bite ─────────────────────
        'ct-venomous-snake-bites':         { title: 'Venomous Snake Bites',                                       pdf: 'pharmd-notes/4th year/clinical toxicology/unit 9 - snake bite/venomous snake bites.pdf' },
        'ct-snake-families':               { title: 'Families of Venomous Snakes',                                pdf: 'pharmd-notes/4th year/clinical toxicology/unit 9 - snake bite/families of venomous snakes.pdf' },
        'ct-venom-effects':                { title: 'Clinical Effects of Venom',                                  pdf: 'pharmd-notes/4th year/clinical toxicology/unit 9 - snake bite/clinical effects of venom.pdf' },
        'ct-snakebite-management':         { title: 'General Management, First Aid and Complications',            pdf: 'pharmd-notes/4th year/clinical toxicology/unit 9 - snake bite/general management first aid complications.pdf' },

        // ── Clinical Toxicology — Unit 10: Plant Poisoning ───────────────
        'ct-mushroom-poisoning':           { title: 'Mushroom Poisoning',                                         pdf: 'pharmd-notes/4th year/clinical toxicology/unit 10 - plant poisoning/mushroom poisoning.pdf' },
        'ct-mycotoxins':                   { title: 'Mycotoxins',                                                 pdf: 'pharmd-notes/4th year/clinical toxicology/unit 10 - plant poisoning/mycotoxins.pdf' },

        // ── Clinical Toxicology — Unit 11: Food Poisoning ────────────────
        'ct-food-poisoning-types':         { title: 'Types of Food Poisoning',                                    pdf: 'pharmd-notes/4th year/clinical toxicology/unit 11 - food poisoning/types of food poisoning.pdf' },
        'ct-food-poisoning-organisms':     { title: 'Organisms Involved and Management',                          pdf: 'pharmd-notes/4th year/clinical toxicology/unit 11 - food poisoning/organisms involved and management.pdf' },

        // ── Clinical Toxicology — Unit 12: Envenomation ──────────────────
        'ct-envenomation-principles':      { title: 'General Principles of Envenomation',                         pdf: 'pharmd-notes/4th year/clinical toxicology/unit 12 - envenomation/general principles of envenomation.pdf' },
        'ct-arthropod-bites':              { title: 'Arthropod Bites and Stings',                                 pdf: 'pharmd-notes/4th year/clinical toxicology/unit 12 - envenomation/arthropod bites and stings.pdf' },

        '_end': null  // sentinel — do not remove
    };

    function lnYearClick(year) {
        if (year === 4) { showPage('lnYear4'); }
        else { appState.showNotification('Year ' + year + ' notes are coming soon!', 'success'); }
    }

    function lnComingSoon() {
        appState.showNotification('This subject is coming soon!', 'success');
    }

    // ── PDF.js state ──────────────────────────────────────────────────
    var _lnPdfDoc     = null;
    var _lnRendered   = {};
    var _lnScrollObs  = null;
    var _lnTotalPages = 0;
    var _lnPdfjsReady = false;
    var _lnDpr        = window.devicePixelRatio || 1;

    // Preload PDF.js on page load so it's ready when user taps
    (function() {
        if (typeof pdfjsLib !== 'undefined') { _lnPdfjsReady = true; return; }
        var s = document.createElement('script');
        s.src = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js';
        s.onload = function() {
            pdfjsLib.GlobalWorkerOptions.workerSrc =
                'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
            _lnPdfjsReady = true;
        };
        document.head.appendChild(s);
    })();

    function lnOpenPdf(topicId) {
        var topic = LN_PDF_MAP[topicId];
        if (!topic) return;

        var base = window.location.origin + window.location.pathname.replace(/\/[^/]*$/, '/');
        var url  = base + topic.pdf.split('/').map(encodeURIComponent).join('/');

        // Show modal
        var modal = document.getElementById('lnPdfModal');
        var sheet = document.getElementById('lnPdfSheet');
        modal.style.display = 'flex';
        requestAnimationFrame(function() {
            requestAnimationFrame(function() { sheet.style.transform = 'translateY(0)'; });
        });

        document.getElementById('lnPdfTitle').textContent = topic.title;
        document.getElementById('lnPageCounter').textContent = 'Loading…';
        document.getElementById('lnProgressBar').style.width = '0%';

        var body = document.getElementById('lnPdfBody');
        body.innerHTML = '<div style="display:flex;align-items:center;justify-content:center;height:200px;gap:0.75rem;">'
            + '<div style="width:24px;height:24px;border:3px solid rgba(14,165,233,0.3);border-top-color:#0ea5e9;border-radius:50%;animation:spin 0.8s linear infinite;"></div>'
            + '<span style="color:#475569;font-size:0.8rem;">Loading PDF…</span></div>';

        _lnRendered   = {};
        _lnTotalPages = 0;

        // Android back button — handled by main popstate via _closeTopOverlay
        history.pushState({ lnPdf: true }, '');

        var go = function() {
            var task = pdfjsLib.getDocument({ url: url });
            task.onProgress = function(d) {
                if (d.total) document.getElementById('lnProgressBar').style.width = Math.round(d.loaded / d.total * 85) + '%';
            };
            task.promise.then(function(pdf) {
                _lnPdfDoc     = pdf;
                _lnTotalPages = pdf.numPages;
                document.getElementById('lnPageCounter').textContent = pdf.numPages + ' pages';
                document.getElementById('lnProgressBar').style.width = '100%';
                setTimeout(function() { document.getElementById('lnProgressBar').style.opacity = '0'; }, 500);

                body.innerHTML = '';
                var container = document.createElement('div');
                container.style.cssText = 'padding:10px 0 20px;';
                body.appendChild(container);

                // Placeholders for all pages
                for (var i = 1; i <= pdf.numPages; i++) {
                    var wrap = document.createElement('div');
                    wrap.className = 'ln-pg';
                    wrap.setAttribute('data-page', i);
                    wrap.style.cssText = 'margin:8px auto;width:calc(100% - 20px);max-width:720px;'
                        + 'min-height:' + Math.round(720 * 1.414) + 'px;'
                        + 'background:#262830;border-radius:6px;display:flex;align-items:center;justify-content:center;';
                    wrap.innerHTML = '<span style="color:#2d3748;font-size:0.65rem;letter-spacing:0.08em;">PAGE ' + i + '</span>';
                    container.appendChild(wrap);
                }

                // Lazy render only visible pages
                if (_lnScrollObs) _lnScrollObs.disconnect();
                _lnScrollObs = new IntersectionObserver(function(entries) {
                    entries.forEach(function(e) {
                        if (e.isIntersecting) {
                            var n = parseInt(e.target.getAttribute('data-page'));
                            if (!_lnRendered[n]) _lnRenderPage(n, e.target);
                        }
                    });
                }, { root: body, rootMargin: '400px', threshold: 0 });
                container.querySelectorAll('.ln-pg').forEach(function(el) { _lnScrollObs.observe(el); });

                // Scroll = update progress
                body.addEventListener('scroll', function() {
                    var pgs = body.querySelectorAll('.ln-pg');
                    var mid = body.scrollTop + body.clientHeight / 2;
                    var cur = 1;
                    pgs.forEach(function(p) { if (p.offsetTop <= mid) cur = parseInt(p.getAttribute('data-page')); });
                    var bar = document.getElementById('lnProgressBar');
                    bar.style.opacity = '1';
                    bar.style.width = Math.round(cur / _lnTotalPages * 100) + '%';
                }, { passive: true });

            }).catch(function() {
                body.innerHTML = '<div style="display:flex;flex-direction:column;align-items:center;justify-content:center;height:100%;gap:1rem;padding:2rem;">'
                    + '<div style="font-size:2.5rem;">⚠️</div>'
                    + '<p style="color:#94a3b8;font-size:0.8rem;text-align:center;">Could not load PDF.<br>Check the file exists in your repo.</p>'
                    + '<p style="color:#475569;font-size:0.7rem;word-break:break-all;text-align:center;">' + url + '</p></div>';
            });
        };

        if (_lnPdfjsReady) { go(); }
        else {
            var waited = 0;
            var poll = setInterval(function() {
                if (_lnPdfjsReady) { clearInterval(poll); go(); }
                else if ((waited += 100) > 8000) { clearInterval(poll); }
            }, 100);
        }
    }

    function _lnRenderPage(num, wrap) {
        if (_lnRendered[num] || !_lnPdfDoc) return;
        _lnRendered[num] = true;
        _lnPdfDoc.getPage(num).then(function(page) {
            var vp     = page.getViewport({ scale: 2.0 * _lnDpr });
            var canvas = document.createElement('canvas');
            var ctx    = canvas.getContext('2d');
            canvas.width  = vp.width;
            canvas.height = vp.height;
            canvas.style.cssText = 'display:block;width:100%;height:auto;opacity:0;transition:opacity 0.3s;';
            wrap.innerHTML = '';
            wrap.style.cssText = 'margin:8px auto;width:calc(100% - 20px);max-width:720px;'
                + 'background:#fff;border-radius:6px;overflow:hidden;box-shadow:0 4px 20px rgba(0,0,0,0.5);min-height:unset;';
            wrap.appendChild(canvas);
            page.render({ canvasContext: ctx, viewport: vp }).promise.then(function() {
                requestAnimationFrame(function() { canvas.style.opacity = '1'; });
            });
        });
    }

    function closeLnPdf() {
        var sheet = document.getElementById('lnPdfSheet');
        var modal = document.getElementById('lnPdfModal');
        sheet.style.transform = 'translateY(100%)';
        setTimeout(function() {
            modal.style.display = 'none';
            document.getElementById('lnPdfBody').innerHTML = '';
            var bar = document.getElementById('lnProgressBar');
            bar.style.width = '0%'; bar.style.opacity = '1';
        }, 400);
        if (_lnScrollObs) { _lnScrollObs.disconnect(); _lnScrollObs = null; }
        _lnPdfDoc = null; _lnRendered = {};
    }


// interactions.js - standalone interactions checker (drugs.com/Lexicomp-style UI)
(function () {
  const selected = [];

  function byId(id) { return document.getElementById(id); }
  function esc(s) { return String(s || '').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;'); }
  function norm(s) { return String(s || '').trim().toLowerCase(); }
  function uniq(arr) { return [...new Set(arr.filter(Boolean))]; }
  function getMeds() { return (typeof medications !== 'undefined' && Array.isArray(medications)) ? medications : []; }

  function medKey(med) { return norm(med.name) + '||' + norm(med.active); }
  function isSelected(med) { const k = medKey(med); return selected.some(x => medKey(x) === k); }

  function openInteractionsPage(pushState) {
    const searchSection = document.querySelector('.search-section');
    const results = document.querySelector('.results-container');
    const detail = byId('medication-detail');
    const ic = byId('interactions-checker');
    const af = byId('active-filters');
    if (searchSection) searchSection.classList.add('hidden');
    if (results) results.classList.add('hidden');
    if (detail) detail.classList.add('hidden');
    if (af) af.classList.add('hidden');
    if (ic) ic.classList.remove('hidden');
    hideSuggestionsBox();
    if (pushState) window.history.pushState({view:'interactions'}, document.title);
    window.scrollTo({top:0, behavior:'smooth'});
  }

  function closeInteractionsPage() {
    const ic = byId('interactions-checker');
    if (ic) ic.classList.add('hidden');
    if (typeof showHomePage === 'function') showHomePage();
  }

  function hideSuggestionsBox() {
    const box = byId('ic-suggestions');
    if (box) { box.innerHTML = ''; box.classList.add('hidden'); }
  }

  function getWebData() {
    return (window.INTERACTIONS_WEB_DATA && window.INTERACTIONS_WEB_DATA.drugs) ? window.INTERACTIONS_WEB_DATA.drugs : {};
  }
  function webKeyForMed(med) {
    const active = norm(med.active).replace(/[^a-z0-9]+/g, ' ').trim();
    const map = getWebData();
    for (const k of Object.keys(map)) {
      const nk = norm(k).replace(/[^a-z0-9]+/g, ' ').trim();
      if (!nk) continue;
      if (active === nk || active.includes(nk) || nk.includes(active)) return k;
    }
    if (active.includes('metformin') && map['METFORMIN HYDROCHLORIDE']) return 'METFORMIN HYDROCHLORIDE';
    return '';
  }
  function getWebEntry(med) { const k = webKeyForMed(med); const map = getWebData(); return k && map[k] ? map[k] : null; }

  function severityRank(sev) { return ({major:3, moderate:2, minor:1, unknown:0})[sev] || 0; }
  function severityLabel(sev) { return ({major:'Major', moderate:'Moderate', minor:'Minor', unknown:'Unknown'})[sev] || 'Unknown'; }

  function renderSuggestions(query) {
    const box = byId('ic-suggestions');
    if (!box) return;
    const q = norm(query);
    if (q.length < 2) { hideSuggestionsBox(); return; }
    const meds = getMeds();
    const matches = [];
    const seen = new Set();
    for (const m of meds) {
      const name = norm(m.name);
      const active = norm(m.active);
      if (!name && !active) continue;
      if (name.includes(q) || active.includes(q)) {
        const k = medKey(m);
        if (seen.has(k) || isSelected(m)) continue;
        seen.add(k);
        matches.push(m);
        if (matches.length >= 12) break;
      }
    }
    if (!matches.length) {
      box.innerHTML = '<div class="ic-empty" style="padding:12px 14px;">No matching medications found.</div>';
      box.classList.remove('hidden');
      return;
    }
    box.innerHTML = matches.map(m => {
      const web = getWebEntry(m);
      return '<button type="button" class="ic-suggestion" data-key="' + esc(medKey(m)) + '">' +
        '<div><div class="ic-suggestion-name">' + esc(m.name) + '</div>' +
        '<div class="ic-suggestion-meta">' + esc(m.active || '-') + '</div></div>' +
        '<span class="ic-suggestion-badge">' + (web ? 'Web data' : esc(m.roF || '')) + '</span>' +
      '</button>';
    }).join('');
    box.querySelectorAll('.ic-suggestion').forEach(btn => {
      btn.addEventListener('click', () => {
        const key = btn.getAttribute('data-key');
        const med = matches.find(x => medKey(x) === key);
        if (med) addMedication(med);
        const input = byId('ic-search-input');
        if (input) { input.value = ''; input.focus(); }
        hideSuggestionsBox();
      });
    });
    box.classList.remove('hidden');
  }

  function addMedication(med) {
    if (!med || isSelected(med)) return;
    selected.push(med);
    renderSelected();
    renderIdleOrResults();
  }
  function removeMedication(key) {
    const idx = selected.findIndex(x => medKey(x) === key);
    if (idx >= 0) selected.splice(idx, 1);
    renderSelected();
    renderIdleOrResults();
  }
  function clearAll() { selected.length = 0; renderSelected(); renderIdleOrResults(); }

  function renderSelected() {
    const wrap = byId('ic-selected');
    if (!wrap) return;
    if (!selected.length) { wrap.innerHTML = '<p class="muted-empty">No medications selected yet.</p>'; return; }
    wrap.innerHTML = selected.map(m => {
      const web = getWebEntry(m);
      return '<span class="ic-pill">' +
        '<span>' + esc(m.name) + (m.active ? ' <small>(' + esc(m.active) + ')</small>' : '') + (web ? ' <small class="ic-web-dot">● web</small>' : '') + '</span>' +
        '<button type="button" class="ic-pill-remove" aria-label="Remove ' + esc(m.name) + '" data-remove="' + esc(medKey(m)) + '"><i class="fas fa-xmark"></i></button>' +
      '</span>';
    }).join('');
    wrap.querySelectorAll('[data-remove]').forEach(btn => btn.addEventListener('click', () => removeMedication(btn.getAttribute('data-remove'))));
  }

  function collectTexts(med, field) {
    const web = getWebEntry(med);
    if (web && window.INTERACTIONS_WEB_DATA) {
      if (field === 'interactions') return (web.interactions || []).map(x => ({text: String(x.text || '').trim(), severity: x.severity || 'unknown', source: x.source || web.source || ''})).filter(x=>x.text);
      if (field === 'labs') return (web.labs || []).map(x => ({text: String(x.text || '').trim(), source: x.source || web.source || ''})).filter(x=>x.text);
    }
    const v = med[field];
    const arr = Array.isArray(v) ? v : (typeof v === 'string' && v.trim() ? [v] : []);
    if (field === 'interactions') return arr.map(t => ({text:String(t||'').trim(), severity:'unknown', source:''})).filter(x=>x.text);
    return arr.map(t => ({text:String(t||'').trim(), source:''})).filter(x=>x.text);
  }

  function findCrossMatches() {
    const findings = [];
    for (let i = 0; i < selected.length; i++) {
      for (let j = 0; j < selected.length; j++) {
        if (i === j) continue;
        const a = selected[i];
        const b = selected[j];
        const bActive = norm(b.active);
        const bName = norm(b.name);
        const bKey = norm(webKeyForMed(b) || bActive).replace(' hydrochloride','');
        const hay = collectTexts(a, 'interactions');
        hay.forEach(item => {
          const t = norm(item.text);
          let matched = false; let why = '';
          const candidates = uniq([bActive, bKey, bName]).filter(Boolean);
          for (const cand of candidates) { if (cand.length >= 3 && t.includes(norm(cand))) { matched = true; why = cand; break; } }
          if (!matched && bActive) {
            const tokens = bActive.split(/[^a-z0-9]+/).filter(x => x.length >= 4 && !['hydrochloride','sodium','calcium','magnesium'].includes(x));
            const hit = tokens.find(tok => t.includes(tok));
            if (hit) { matched = true; why = hit; }
          }
          if (matched) findings.push({ from:a, to:b, text:item.text, why, severity:item.severity || 'unknown', source:item.source || (getWebEntry(a) ? getWebEntry(a).source : '') });
        });
      }
    }
    const seen = new Set();
    return findings.filter(f => { const k = medKey(f.from)+'|'+medKey(f.to)+'|'+norm(f.text); if(seen.has(k)) return false; seen.add(k); return true; })
      .sort((a,b)=>severityRank(b.severity)-severityRank(a.severity));
  }

  function highlightText(text, terms) {
    let safe = esc(text);
    const uniqTerms = uniq(terms.map(t => String(t || '').trim()).filter(t => t.length >= 3)).sort((a,b)=>b.length-a.length);
    uniqTerms.forEach(term => {
      const re = new RegExp('(' + term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')', 'ig');
      safe = safe.replace(re, '<span class="ic-match">$1</span>');
    });
    return safe;
  }

  function renderIdleOrResults() {
    const wrap = byId('ic-results');
    if (!wrap) return;
    if (selected.length < 2) {
      wrap.innerHTML = '<div class="detail-card"><div class="empty-state compact">' +
        '<div class="empty-icon"><i class="fas fa-flask-vial"></i></div>' +
        '<p class="empty-title">' + (selected.length === 0 ? 'Add at least 2 medications' : 'Add one more medication') + '</p>' +
        '<p class="empty-sub">Select medications then press <strong>Check interactions</strong>.</p>' +
        '</div></div>';
      return;
    }
    wrap.innerHTML = '<div class="detail-card"><div class="ic-ready">' +
      '<div><p class="empty-title" style="margin-bottom:4px;">Ready to check</p><p class="empty-sub">' + selected.length + ' medications selected.</p></div>' +
      '<button id="ic-check-btn" type="button" class="back-button ic-check-btn"><i class="fas fa-bolt" aria-hidden="true"></i> Check interactions</button>' +
      '</div></div>';
    const btn = byId('ic-check-btn');
    if (btn) btn.addEventListener('click', renderResults);
  }

  function renderResults() {
    const wrap = byId('ic-results');
    if (!wrap) return;
    if (selected.length < 2) { renderIdleOrResults(); return; }

    const cross = findCrossMatches();
    const counts = {major:0,moderate:0,minor:0,unknown:0};
    cross.forEach(f => { counts[f.severity] = (counts[f.severity]||0)+1; });

    const labs = [];
    const seenLab = new Set();
    selected.forEach(med => {
      const web = getWebEntry(med);
      const items = web ? (web.labs || []) : collectTexts(med, 'importantInvestigations').concat(collectTexts(med, 'monitor'));
      items.forEach(it => {
        const text = typeof it === 'string' ? it : it.text;
        const source = (typeof it === 'object' && it.source) ? it.source : (web ? web.source : med.name);
        const k = norm(text); if(!k || seenLab.has(k)) return; seenLab.add(k);
        labs.push({text, source, medName: med.name + (med.active ? ' ('+med.active+')' : '')});
      });
    });

    let html = '';
    html += '<div class="detail-card"><h3><i class="fas fa-shield-halved"></i> Interaction results</h3>';
    html += '<div class="ic-summary">';
    html += '<div class="ic-sum-box major"><b>' + counts.major + '</b><span>Major</span></div>';
    html += '<div class="ic-sum-box moderate"><b>' + counts.moderate + '</b><span>Moderate</span></div>';
    html += '<div class="ic-sum-box minor"><b>' + counts.minor + '</b><span>Minor</span></div>';
    html += '<div class="ic-sum-box total"><b>' + cross.length + '</b><span>Total matches</span></div>';
    html += '</div>';
    html += '<p class="ic-note">Sources: openFDA drug labels (internet) for supported drugs; local drug data for others. Always verify clinically.</p>';
    html += '</div>';

    html += '<div class="detail-card"><h3><i class="fas fa-triangle-exclamation"></i> Interactions found</h3>';
    if (!cross.length) {
      html += '<div class="ic-alert ok"><div class="ic-alert-title">No direct match found between selected drugs</div><div class="ic-alert-body">No selected drug name/active ingredient was found inside another selected drug\'s interaction data. This does not prove there is no interaction.</div></div>';
    } else {
      cross.forEach(f => {
        const sev = f.severity || 'unknown';
        html += '<div class="ic-result severity-' + esc(sev) + '">' +
          '<div class="ic-result-top">' +
            '<div class="ic-result-pair">' + esc((f.from.active || f.from.name)) + ' + ' + esc((f.to.active || f.to.name)) + '</div>' +
            '<span class="ic-sev ic-sev-' + esc(sev) + '">' + esc(severityLabel(sev)) + '</span>' +
          '</div>' +
          '<div class="ic-result-body">' +
            '<div class="ic-result-row"><span class="ic-result-label">Interaction</span><div class="ic-result-text">' + highlightText(f.text, [f.why, f.to.name, f.to.active, f.from.name, f.from.active]) + '</div></div>' +
            '<div class="ic-result-row"><span class="ic-result-label">Applies to</span><div class="ic-result-text">' + esc(f.from.name) + ' ↔ ' + esc(f.to.name) + '</div></div>' +
            (f.source ? '<div class="ic-result-row"><span class="ic-result-label">Source</span><div class="ic-result-text ic-lab-source">' + esc(f.source) + '</div></div>' : '') +
          '</div>' +
        '</div>';
      });
    }
    html += '</div>';

    html += '<div class="detail-card"><h3><i class="fas fa-flask"></i> Periodic labs &amp; monitoring</h3>';
    if (!labs.length) {
      html += '<p class="ic-empty">No periodic labs/monitoring items found for the selected medications.</p>';
    } else {
      labs.forEach(item => {
        html += '<div class="ic-lab-item">' +
          '<div class="ic-lab-icon"><i class="fas fa-vial"></i></div>' +
          '<div><div class="ic-lab-name">' + esc(item.text) + '</div>' +
          '<div class="ic-lab-source">' + esc(item.medName) + (item.source ? ' — ' + esc(item.source) : '') + '</div></div>' +
        '</div>';
      });
    }
    html += '</div>';

    html += '<div class="detail-card"><h3><i class="fas fa-list"></i> Full interaction data by drug</h3><div class="ic-grid">';
    selected.forEach(med => {
      const web = getWebEntry(med);
      const interactions = collectTexts(med, 'interactions');
      html += '<div class="ic-drug-card">' +
        '<div class="ic-drug-name">' + esc(med.name) + '</div>' +
        '<div class="ic-drug-active">' + esc(med.active || '-') + (web ? ' <span class="ic-suggestion-badge">• Internet data</span>' : '') + '</div>' +
        (web ? '<div class="ic-lab-source" style="margin-bottom:8px;">' + esc(web.source) + '</div>' : '') +
        '<div class="ic-section-title">Interactions / warnings</div>';
      if (interactions.length) {
        html += '<ul class="ic-list">' + interactions.slice(0,12).map(it => '<li>' + esc(it.text) + '</li>').join('') + '</ul>';
      } else {
        html += '<p class="ic-empty">No interaction data listed.</p>';
      }
      html += '</div>';
    });
    html += '</div></div>';

    wrap.innerHTML = html;
  }

  function initInteractionsChecker() {
    const navBtn = byId('interactions-nav-btn');
    const backBtn = byId('interactions-back');
    const input = byId('ic-search-input');
    const clearBtn = byId('ic-clear');

    if (navBtn) navBtn.addEventListener('click', () => openInteractionsPage(true));
    if (backBtn) backBtn.addEventListener('click', () => {
      if (window.history.state && window.history.state.view === 'interactions') window.history.back();
      else { closeInteractionsPage(); window.history.replaceState({view:'home'}, document.title); }
    });
    if (input) {
      let t;
      input.addEventListener('input', () => { clearTimeout(t); const val = input.value; t = setTimeout(() => renderSuggestions(val), 120); });
      input.addEventListener('keydown', (e) => { if (e.key === 'Escape') hideSuggestionsBox(); });
    }
    if (clearBtn) clearBtn.addEventListener('click', clearAll);
    document.addEventListener('click', (e) => {
      const box = byId('ic-suggestions'); const wrap = document.querySelector('.ic-search-wrap');
      if (box && wrap && !wrap.contains(e.target) && e.target !== input) hideSuggestionsBox();
    });
    window.addEventListener('popstate', () => {
      const state = window.history.state || {view:'home'};
      const ic = byId('interactions-checker');
      if (state.view === 'interactions') openInteractionsPage(false);
      else { if (ic) ic.classList.add('hidden'); }
    });

    renderSelected();
    renderIdleOrResults();
  }

  window.initInteractionsChecker = initInteractionsChecker;
  window.openInteractionsPage = openInteractionsPage;
})();

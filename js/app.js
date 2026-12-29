// NeuroICU Resident Companion — Core SPA Controller (Zero-build, Offline-ready, Zero-PHI)
(function () {
  const { svg } = window.NICU_ICONS;
  const { fmt, escapeHtml } = window.NICU_UNITS;
  const DOMAINS = window.NICU_DOMAINS;
  const CHAPTERS = window.NICU_CHAPTERS;
  const DRUGS = window.NICU_DRUGS;
  const REF = window.NICU_REF;
  const QUIZ = window.NICU_QUIZ;
  const CALCS = window.NICU_CALCS;

  const STORAGE_KEY = 'neuroicu_companion_prefs_v1';

  function loadPrefs() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
    } catch {
      return {};
    }
  }

  const saved = loadPrefs();
  const appState = {
    view: 'home', // 'home' | 'protocol' | 'calculators' | 'drugs' | 'toolkit' | 'quiz'
    chapterId: 'ch4-ais',
    chapterTab: 'checklist', // 'checklist' | 'tnk' | 'flowchart' | 'protocols' | 'differentials' | 'evidence'
    calcId: 'tnk',
    drugsTab: 'antihypertensives', // 'antihypertensives' | 'vasopressors' | 'bp_targets' | 'reversals' | 'toxicities'
    drugsFilter: '',
    toolkitTab: 'rounding', // 'rounding' | 'exam' | 'localization' | 'diagnostics' | 'dnc'
    quizDomain: 'all',
    quizIndex: 0,
    quizAnswers: saved.quizAnswers || {},
    unitSystem: saved.unitSystem === 'US' ? 'US' : 'SI', // Default SI units
    theme: saved.theme === 'dark' ? 'dark' : 'light',
    checked: saved.checked || {}, // checklist ticks (zero PHI; purely task state)
    csfCalc: { rbc: 14000, wbc: 45, proteinSi: 0.85, proteinUs: 85 },
    mobileNavOpen: false,
    searchOpen: false,
    searchQuery: '',
    toast: ''
  };

  let toastTimer = null;

  function persist() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        unitSystem: appState.unitSystem,
        theme: appState.theme,
        checked: appState.checked,
        quizAnswers: appState.quizAnswers
      }));
    } catch { /* ignore storage quota */ }
  }

  function applyTheme() {
    document.documentElement.setAttribute('data-theme', appState.theme);
  }

  function showToast(msg) {
    appState.toast = msg;
    renderToast();
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      appState.toast = '';
      renderToast();
    }, 2200);
  }

  function renderToast() {
    let el = document.getElementById('nicu-toast');
    if (!appState.toast) {
      if (el) el.remove();
      return;
    }
    if (!el) {
      el = document.createElement('div');
      el.id = 'nicu-toast';
      el.className = 'toast';
      document.body.appendChild(el);
    }
    el.textContent = appState.toast;
  }

  function u(str) {
    return escapeHtml(fmt(str, appState.unitSystem));
  }

  function getChapter(id) {
    return CHAPTERS.find((c) => c.id === id) || CHAPTERS[0];
  }

  function chapterCheckProgress(ch) {
    let done = 0;
    ch.checklist.forEach((_, idx) => {
      if (appState.checked[`${ch.id}:${idx}`]) done++;
    });
    return { done, total: ch.checklist.length };
  }

  // ---------- RENDERERS ----------

  function renderSidebar() {
    return `
      <div class="sidebar-scrim ${appState.mobileNavOpen ? 'open' : ''}" data-action="close-drawer"></div>
      <aside class="sidebar ${appState.mobileNavOpen ? 'open' : ''}" aria-label="Primary Navigation">
        <div class="sidebar-brand">
          <div class="brand-mark">${svg('activity', 20)}</div>
          <div>
            <div class="brand-title">NeuroICU Companion</div>
            <div class="brand-sub">Resident Clinical Handbook</div>
          </div>
        </div>
        <div class="sidebar-scroll">
          <div class="nav-section-label">Workspace</div>
          <button type="button" class="nav-btn ${appState.view === 'home' ? 'active' : ''}" data-nav="home">${svg('home', 16)}<span class="nav-btn-text">STAT Hub &amp; Overview</span></button>
          <button type="button" class="nav-btn ${appState.view === 'calculators' ? 'active' : ''}" data-nav="calculators">${svg('calculator', 16)}<span class="nav-btn-text">Bedside Calculators (9)</span></button>
          <button type="button" class="nav-btn ${appState.view === 'drugs' ? 'active' : ''}" data-nav="drugs">${svg('pill', 16)}<span class="nav-btn-text">Drugs, BP &amp; Reversal</span></button>
          <button type="button" class="nav-btn ${appState.view === 'toolkit' ? 'active' : ''}" data-nav="toolkit">${svg('stethoscope', 16)}<span class="nav-btn-text">Rounds, Exam &amp; Ref</span></button>
          <button type="button" class="nav-btn ${appState.view === 'quiz' ? 'active' : ''}" data-nav="quiz">${svg('graduation', 16)}<span class="nav-btn-text">On-Call Quiz (${QUIZ.length})</span></button>
          <a class="nav-btn" href="./cardiac-pocus.html" style="text-decoration:none">${svg('activity', 16)}<span class="nav-btn-text">Cardiac POCUS (draft)</span></a>
          <a class="nav-btn" href="./prognosticator.html" style="text-decoration:none">${svg('brain', 16)}<span class="nav-btn-text">Prognosticator (draft)</span></a>

          <div class="nav-section-label">16 Emergency Protocols</div>
          ${CHAPTERS.map((ch) => `
            <button type="button" class="nav-btn ${appState.view === 'protocol' && appState.chapterId === ch.id ? 'active' : ''}" data-open-chapter="${ch.id}">
              <span class="nav-ch-num">${ch.number}</span>
              <span class="nav-btn-text">${escapeHtml(ch.shortTitle)}</span>
            </button>
          `).join('')}
        </div>
        <div class="sidebar-footer">
          <strong>Zero-PHI Local Mode</strong> · Units: <strong>${appState.unitSystem}</strong> · Works Offline
        </div>
      </aside>
    `;
  }

  function renderTopbar() {
    return `
      <header class="topbar">
        <div class="topbar-left">
          <button type="button" class="mobile-menu-btn" data-action="toggle-drawer" aria-label="Menu">${svg('menu', 18)}</button>
          <button type="button" class="search-trigger" data-action="open-search">
            ${svg('search', 16)}
            <span>Search protocols, TNK, drugs, TCD, trials…</span>
            <span class="search-kbd">Ctrl K</span>
          </button>
        </div>
        <div class="topbar-right">
          <div class="unit-toggle" role="group" aria-label="Unit System">
            <button type="button" class="unit-btn ${appState.unitSystem === 'SI' ? 'active' : ''}" data-action="set-unit" data-val="SI" title="SI Units (mmol/L, g/L)">SI</button>
            <button type="button" class="unit-btn ${appState.unitSystem === 'US' ? 'active' : ''}" data-action="set-unit" data-val="US" title="US Units (mg/dL, g/dL)">US</button>
          </div>
          <button type="button" class="icon-btn" data-action="toggle-theme" title="Toggle Night Shift Dark Mode" aria-label="Toggle Dark Mode">
            ${svg(appState.theme === 'dark' ? 'sun' : 'moon', 17)}
          </button>
        </div>
      </header>
    `;
  }

  function renderHome() {
    const statChapters = CHAPTERS.filter((c) => c.statShortcut);
    const quizDone = Object.keys(appState.quizAnswers).length;
    const quizCorrect = Object.entries(appState.quizAnswers).filter(([qid, ans]) => {
      const q = QUIZ.find((x) => x.id === qid);
      return q && q.answer === ans;
    }).length;

    return `
      <section class="hero-banner">
        <div>
          <h1>Neuroscience ICU Resident Companion</h1>
          <p>High-yield neurocritical care protocols, hyperacute Tenecteplase dosing, interactive bedside calculators, pharmacotherapy reference, and EBM on-call quiz — built for junior residents on shift.</p>
          <div class="hero-meta">
            <span class="hero-pill">16 ENLS / NCS-Aligned Chapters</span>
            <span class="hero-pill">Default SI Units (${appState.unitSystem === 'SI' ? 'mmol/L Active' : 'US mg/dL Active'})</span>
            <span class="hero-pill">Offline PWA · Zero PHI</span>
          </div>
        </div>
        <div class="btn-row">
          <button type="button" class="btn-primary" data-open-chapter="ch4-ais" data-tab="tnk">${svg('syringe', 16)} TNK Stroke Calculator</button>
          <button type="button" class="btn-ghost-sm" style="background:rgba(255,255,255,0.12);color:#fff;border-color:rgba(255,255,255,0.28)" data-nav="quiz">${svg('graduation', 16)} On-Call Quiz (${quizDone}/${QUIZ.length})</button>
        </div>
      </section>

      <div class="section-heading">
        <h2>${svg('zap', 17)} STAT Emergency Quick-Launch</h2>
        <button type="button" class="link-btn" data-nav="calculators">All 9 Bedside Calculators &rarr;</button>
      </div>
      <div class="stat-grid">
        <button type="button" class="stat-card tnk-featured" data-open-chapter="ch4-ais" data-tab="tnk">
          <span class="stat-badge">${svg('syringe', 12)} TNK BOLUS</span>
          <strong>Tenecteplase Calculator</strong>
          <span class="muted-xs">0.25 mg/kg (max 25 mg) · NS line · 5–10s push</span>
        </button>
        ${statChapters.map((ch) => `
          <button type="button" class="stat-card" data-open-chapter="${ch.id}">
            <span class="stat-badge">${svg('alert', 12)} ${escapeHtml(ch.statBadge || 'STAT')}</span>
            <strong>${escapeHtml(ch.shortTitle)}</strong>
            <span class="muted-xs">${u(ch.keyTargets[0])}</span>
          </button>
        `).join('')}
      </div>

      <div class="section-heading">
        <h2>${svg('calculator', 17)} Fast Bedside Tools</h2>
        <span class="muted-xs">${quizDone > 0 ? `Quiz Score: ${quizCorrect}/${quizDone} (${Math.round((quizCorrect / quizDone) * 100)}%)` : 'No patient data stored'}</span>
      </div>
      <div class="quick-pills">
        ${CALCS.CALC_LIST.map((c) => `
          <button type="button" class="btn-ghost-sm" data-open-calc="${c.id}">
            ${svg(c.icon, 14)} ${escapeHtml(c.short)}
          </button>
        `).join('')}
      </div>

      <div class="section-heading mt-4">
        <h2>${svg('book', 17)} All 16 Clinical Protocols by Domain</h2>
        <button type="button" class="link-btn" data-nav="toolkit">Rounds &amp; FAST HUGS BID &rarr;</button>
      </div>
      ${DOMAINS.map((dom) => {
        const list = CHAPTERS.filter((c) => c.domain === dom.id);
        return `
          <div class="domain-block">
            <div class="domain-title"><span class="domain-dot dot-${dom.accent}"></span> ${escapeHtml(dom.title)}</div>
            <div class="chapter-grid">
              ${list.map((ch) => {
                const prog = chapterCheckProgress(ch);
                return `
                  <button type="button" class="chapter-card" data-open-chapter="${ch.id}">
                    <div class="ch-top">
                      <span class="ch-tag">Chapter ${ch.number}</span>
                      ${prog.done > 0 ? `<span class="ch-progress-mini">${prog.done}/${prog.total} ticked</span>` : ch.hasTnkModule ? `<span class="badge tone-rose">Includes TNK Calc</span>` : ''}
                    </div>
                    <div class="ch-card-title">${escapeHtml(ch.title)}</div>
                    <div class="ch-card-sub">${u(ch.subtitle)}</div>
                  </button>
                `;
              }).join('')}
            </div>
          </div>
        `;
      }).join('')}
    `;
  }

  function renderProtocol() {
    const ch = getChapter(appState.chapterId);
    const prog = chapterCheckProgress(ch);
    const idx = CHAPTERS.findIndex((c) => c.id === ch.id);
    const prevCh = idx > 0 ? CHAPTERS[idx - 1] : null;
    const nextCh = idx < CHAPTERS.length - 1 ? CHAPTERS[idx + 1] : null;

    const tabs = [
      { id: 'checklist', label: `Checklist (${prog.done}/${prog.total})`, icon: 'clipboard' },
      ...(ch.hasTnkModule ? [{ id: 'tnk', label: 'TNK Dosing & Admin', icon: 'syringe', hot: true }] : []),
      { id: 'flowchart', label: 'Decision Flowchart', icon: 'activity' },
      { id: 'protocols', label: 'Protocols & Pearls', icon: 'book' },
      { id: 'differentials', label: 'Red-Flag Differentials', icon: 'alert' },
      { id: 'evidence', label: `Landmark EBM (${ch.evidence.length})`, icon: 'flask' }
    ];

    if (!tabs.some((t) => t.id === appState.chapterTab)) {
      appState.chapterTab = 'checklist';
    }

    let bodyHtml = '';
    if (appState.chapterTab === 'checklist') {
      bodyHtml = `
        <div class="card mt-3">
          <div class="panel-header-row">
            <div>
              <h3>First-Hour &amp; Shift Action Checklist</h3>
              <p class="muted-sm">Interactive bedside checklist — ticks persist locally with zero patient data</p>
            </div>
            ${prog.done > 0 ? `<button type="button" class="btn-ghost-sm" data-action="reset-chapter-checks" data-val="${ch.id}">${svg('refresh', 14)} Reset Patient</button>` : ''}
          </div>
          <div class="mt-3">
            ${ch.checklist.map((item, i) => {
              const key = `${ch.id}:${i}`;
              const isDone = !!appState.checked[key];
              return `
                <label class="checklist-item ${isDone ? 'done' : ''}">
                  <input type="checkbox" ${isDone ? 'checked' : ''} data-action="toggle-check" data-val="${key}" />
                  <div>
                    <div class="cl-phase">${u(item.phase)}</div>
                    <div class="cl-action">${u(item.action)}</div>
                    <div class="cl-goal">Target / Goal: ${u(item.goal)}</div>
                  </div>
                </label>
              `;
            }).join('')}
          </div>
        </div>
      `;
    } else if (appState.chapterTab === 'tnk' && ch.hasTnkModule) {
      bodyHtml = `<div class="mt-3">${CALCS.renderTnkCalculator(appState.unitSystem, true)}</div>`;
    } else if (appState.chapterTab === 'flowchart') {
      bodyHtml = `
        <div class="card mt-3">
          <h3 style="text-align:center">${u(ch.flowchart.title)}</h3>
          <p class="muted-sm mt-1" style="text-align:center">Stepwise clinical decision triage</p>
          <div class="flowchart-wrap mt-4">
            ${ch.flowchart.steps.map((st, i) => `
              <div class="flow-node">
                <div class="flow-step-tag">${u(st.step)}</div>
                <div class="flow-cond">${u(st.condition)}</div>
                <div class="flow-act">${u(st.action)}</div>
              </div>
              ${i < ch.flowchart.steps.length - 1 ? `<div class="flow-arrow">${svg('arrowDown', 18)}</div>` : ''}
            `).join('')}
          </div>
        </div>
      `;
    } else if (appState.chapterTab === 'protocols') {
      bodyHtml = `
        <div class="card mt-3">
          ${ch.protocols.map((sec) => `
            <div class="proto-block">
              <h4>${u(sec.heading)}</h4>
              <ul class="clin-list">
                ${sec.bullets.map((b) => `<li>${u(b)}</li>`).join('')}
              </ul>
            </div>
          `).join('')}
        </div>
      `;
    } else if (appState.chapterTab === 'differentials') {
      bodyHtml = `
        <div class="card mt-3">
          <h3>Red-Flag Differentials, Mimics &amp; Complications</h3>
          <p class="muted-sm mt-1">Must-not-miss diagnoses and immediate confirmatory steps</p>
          <div class="table-wrap mt-3">
            <table class="clin-table">
              <thead><tr><th>Condition / Red Flag</th><th>Clinical &amp; Diagnostic Clues</th><th>Urgent Action / Confirmation</th></tr></thead>
              <tbody>
                ${ch.differentials.map((d) => `
                  <tr>
                    <td><strong>${u(d.condition)}</strong></td>
                    <td>${u(d.features)}</td>
                    <td><strong>${u(d.action)}</strong></td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>
      `;
    } else if (appState.chapterTab === 'evidence') {
      bodyHtml = `
        <div class="card mt-3">
          <h3>Landmark Evidence &amp; Clinical Practice Guidelines</h3>
          <p class="muted-sm mt-1">Key trials underpinning resident neurocritical care decisions</p>
          <div class="mt-3">
            ${ch.evidence.map((ev) => `
              <div class="ebm-card">
                <div class="ebm-head">
                  <strong>${u(ev.trial)}</strong>
                  <span class="ebm-cite">${u(ev.citation)}</span>
                </div>
                <p>${u(ev.finding)}</p>
              </div>
            `).join('')}
          </div>
        </div>
      `;
    }

    return `
      <div class="proto-header">
        <div class="proto-breadcrumb">
          <div class="btn-row">
            <button type="button" class="btn-ghost-sm" data-nav="home">${svg('chevronLeft', 14)} Hub</button>
            <span class="badge tone-sky">Chapter ${ch.number} of 16</span>
          </div>
          <div class="btn-row">
            ${prevCh ? `<button type="button" class="btn-ghost-sm" data-open-chapter="${prevCh.id}">${svg('chevronLeft', 14)} Ch ${prevCh.number}</button>` : ''}
            ${nextCh ? `<button type="button" class="btn-ghost-sm" data-open-chapter="${nextCh.id}">Ch ${nextCh.number} ${svg('chevronRight', 14)}</button>` : ''}
          </div>
        </div>
        <h1>${escapeHtml(ch.title)}</h1>
        <p class="proto-summary">${u(ch.summary)}</p>
        <div class="target-pills">
          ${ch.keyTargets.map((t) => `<span class="target-pill">${u(t)}</span>`).join('')}
        </div>
        ${ch.relatedCalculators && ch.relatedCalculators.length ? `
          <div class="related-calcs">
            <span class="muted-xs" style="font-weight:700">RELATED TOOLS:</span>
            ${ch.relatedCalculators.map((cid) => {
              const meta = CALCS.CALC_LIST.find((x) => x.id === cid);
              if (!meta) return '';
              if (cid === 'tnk' && ch.hasTnkModule) {
                return `<button type="button" class="calc-jump-btn" data-action="set-ch-tab" data-val="tnk">${svg('syringe', 14)} Open TNK Weight Calculator</button>`;
              }
              return `<button type="button" class="calc-jump-btn" data-open-calc="${cid}">${svg(meta.icon, 14)} ${escapeHtml(meta.short)}</button>`;
            }).join('')}
          </div>
        ` : ''}
      </div>

      ${ch.criticalAlerts.map((al) => `
        <div class="alert-banner alert-danger mt-3">
          <div class="alert-icon">${svg('alert', 20)}</div>
          <div>
            <div class="alert-title">${u(al.title)}</div>
            <p>${u(al.text)}</p>
          </div>
        </div>
      `).join('')}

      <div class="tab-bar" role="tablist">
        ${tabs.map((t) => `
          <button type="button" class="tab-btn ${appState.chapterTab === t.id ? 'active' : ''} ${t.hot ? 'tab-tnk-hot' : ''}" data-action="set-ch-tab" data-val="${t.id}">
            ${svg(t.icon, 15)} ${t.label}
          </button>
        `).join('')}
      </div>

      ${bodyHtml}
    `;
  }

  function renderCalculators() {
    return `
      <div class="panel-header-row">
        <div>
          <h1>Bedside Clinical Calculators &amp; Grading Scores</h1>
          <p class="muted-sm mt-1">Instant auto-calculating scores and capped weight-based dosing (SI/US synced)</p>
        </div>
      </div>
      <div class="tab-bar mt-3">
        ${CALCS.CALC_LIST.map((c) => `
          <button type="button" class="tab-btn ${appState.calcId === c.id ? 'active' : ''} ${c.id === 'tnk' ? 'tab-tnk-hot' : ''}" data-open-calc="${c.id}">
            ${svg(c.icon, 15)} ${escapeHtml(c.short)}
          </button>
        `).join('')}
      </div>
      <div class="mt-3">
        ${CALCS.render(appState.calcId, appState.unitSystem)}
      </div>
    `;
  }

  function renderDrugs() {
    const q = appState.drugsFilter.trim().toLowerCase();
    const tabs = [
      { id: 'antihypertensives', label: 'IV Antihypertensives (8)', icon: 'heart' },
      { id: 'vasopressors', label: 'Vasopressors & Inotropes (5)', icon: 'activity' },
      { id: 'bp_targets', label: 'BP Target Matrix', icon: 'shield' },
      { id: 'reversals', label: 'Anticoag & tPA Reversal', icon: 'droplet' },
      { id: 'toxicities', label: 'High-Alert Toxicities', icon: 'alert' }
    ];

    let body = '';
    if (appState.drugsTab === 'antihypertensives') {
      const list = DRUGS.antihypertensives.filter((d) => !q || JSON.stringify(d).toLowerCase().includes(q));
      body = `
        <div class="drug-grid mt-3">
          ${list.map((d) => `
            <div class="drug-card">
              <div class="panel-header-row">
                <strong>${escapeHtml(d.name)}</strong>
                <span class="badge tone-${d.badgeTone}">${escapeHtml(d.badge)}</span>
              </div>
              <div class="muted-xs">${escapeHtml(d.moa)}</div>
              <div class="drug-specs">
                <div><span class="spec-lbl">Initial Dose</span><span class="mono">${escapeHtml(d.initialDose)}</span></div>
                <div><span class="spec-lbl">Max Dose</span><span class="mono">${escapeHtml(d.maxDose)}</span></div>
                <div><span class="spec-lbl">Titration</span>${escapeHtml(d.titration)}</div>
                <div><span class="spec-lbl">Onset / Duration</span>${escapeHtml(d.onset)} / ${escapeHtml(d.duration)}</div>
              </div>
              <div class="muted-xs"><strong>Metabolism:</strong> ${escapeHtml(d.metabolism)}</div>
              <p class="muted-sm">${escapeHtml(d.notes)}</p>
            </div>
          `).join('')}
        </div>
      `;
    } else if (appState.drugsTab === 'vasopressors') {
      const list = DRUGS.vasopressors.filter((d) => !q || JSON.stringify(d).toLowerCase().includes(q));
      body = `
        <div class="drug-grid mt-3">
          ${list.map((d) => `
            <div class="drug-card">
              <div class="panel-header-row">
                <strong>${escapeHtml(d.name)}</strong>
                <span class="badge tone-${d.badgeTone}">${escapeHtml(d.badge)}</span>
              </div>
              <div class="muted-xs">${escapeHtml(d.moa)} · <span class="mono"><strong>${escapeHtml(d.dose)}</strong></span></div>
              <div class="drug-specs">
                <div><span class="spec-lbl">Heart Rate</span>${escapeHtml(d.hr)}</div>
                <div><span class="spec-lbl">SVR</span>${escapeHtml(d.svr)}</div>
                <div><span class="spec-lbl">Systolic / Diastolic</span>${escapeHtml(d.systolic)} / ${escapeHtml(d.diastolic)}</div>
                <div><span class="spec-lbl">PVR</span>${escapeHtml(d.pvr)}</div>
              </div>
              <p class="muted-sm"><strong>NICU Use:</strong> ${escapeHtml(d.indications)}</p>
              <div class="mini-alert amber"><strong>Cautions:</strong> ${escapeHtml(d.adverse)}</div>
            </div>
          `).join('')}
        </div>
        <div class="card mt-4">
          <h3>Drug of Choice by Shock / Perfusion Etiology</h3>
          <div class="table-wrap mt-3">
            <table class="clin-table">
              <thead><tr><th>Clinical Scenario</th><th>First-Line Agent</th><th>Second-Line / Adjunct</th></tr></thead>
              <tbody>
                ${DRUGS.shockDoc.map((r) => `
                  <tr><td><strong>${escapeHtml(r.condition)}</strong></td><td class="calc-cell"><strong>${escapeHtml(r.firstLine)}</strong></td><td>${escapeHtml(r.secondLine)}</td></tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>
      `;
    } else if (appState.drugsTab === 'bp_targets') {
      const list = DRUGS.bpTargets.filter((r) => !q || JSON.stringify(r).toLowerCase().includes(q));
      body = `
        <div class="card mt-3">
          <h3>Condition-Specific Blood Pressure Targets in NeuroICU</h3>
          <div class="table-wrap mt-3">
            <table class="clin-table">
              <thead><tr><th>Condition / Phase</th><th>Target BP / MAP</th><th>Preferred Agents</th><th>Critical Pearl</th></tr></thead>
              <tbody>
                ${list.map((r) => `
                  <tr>
                    <td><strong>${escapeHtml(r.condition)}</strong></td>
                    <td class="mono calc-cell"><strong>${escapeHtml(r.target)}</strong></td>
                    <td>${escapeHtml(r.agents)}</td>
                    <td class="muted-xs">${escapeHtml(r.note)}</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>
      `;
    } else if (appState.drugsTab === 'reversals') {
      const list = DRUGS.reversals.filter((r) => !q || JSON.stringify(r).toLowerCase().includes(q));
      body = `
        <div class="mt-3" style="display:flex;flex-direction:column;gap:0.85rem">
          ${list.map((r) => `
            <div class="card">
              <div class="panel-header-row">
                <h4>${escapeHtml(r.agent)}</h4>
                <span class="badge tone-rose">${u(r.target)}</span>
              </div>
              <ul class="clin-list mt-2">
                ${r.protocol.map((p) => `<li>${u(p)}</li>`).join('')}
              </ul>
            </div>
          `).join('')}
        </div>
      `;
    } else if (appState.drugsTab === 'toxicities') {
      body = `
        <div class="mt-3" style="display:flex;flex-direction:column;gap:0.85rem">
          ${DRUGS.toxicities.map((t) => `
            <div class="card" style="border-left:4px solid var(--rose)">
              <h4>${escapeHtml(t.name)}</h4>
              <div class="muted-xs mt-1"><strong>Trigger:</strong> ${escapeHtml(t.trigger)}</div>
              <p class="mt-2"><strong>Presentation:</strong> ${escapeHtml(t.presentation)}</p>
              <div class="mini-alert rose mt-2"><strong>Immediate Resident Action:</strong> ${escapeHtml(t.action)}</div>
            </div>
          `).join('')}
        </div>
      `;
    }

    return `
      <div class="panel-header-row">
        <div>
          <h1>NICU Pharmacotherapy, BP Targets &amp; Reversal</h1>
          <p class="muted-sm mt-1">Continuous arterial line monitoring is mandatory for all continuous vasoactive drips</p>
        </div>
        <button type="button" class="btn-primary" data-open-calc="drugs">${svg('calculator', 15)} Weight-Based Drug Calc</button>
      </div>
      <div class="tab-bar mt-3">
        ${tabs.map((t) => `
          <button type="button" class="tab-btn ${appState.drugsTab === t.id ? 'active' : ''}" data-action="set-drugs-tab" data-val="${t.id}">
            ${svg(t.icon, 15)} ${t.label}
          </button>
        `).join('')}
      </div>
      <div class="mt-3">
        <input type="text" class="text-input" placeholder="Filter agents, anticoagulants, or conditions…" value="${escapeHtml(appState.drugsFilter)}" data-bind-app="drugsFilter" />
      </div>
      ${body}
    `;
  }

  function renderToolkit() {
    const tabs = [
      { id: 'rounding', label: 'Rounds & FAST HUGS BID', icon: 'clipboard' },
      { id: 'exam', label: 'NICU Neuro Exam', icon: 'stethoscope' },
      { id: 'localization', label: 'Stroke & Cord Atlas', icon: 'brain' },
      { id: 'diagnostics', label: 'TCD, CSF, Imaging & PbtO₂', icon: 'activity' },
      { id: 'dnc', label: 'Brain Death (DNC) Checklist', icon: 'shield' }
    ];

    let body = '';
    if (appState.toolkitTab === 'rounding') {
      const doneCount = REF.fastHugsBid.filter((f) => appState.checked[`fhb:${f.key}`]).length;
      body = `
        <div class="calc-grid-2 mt-3">
          <div class="card">
            <h3>Systems-Based ICU Presentation</h3>
            <p class="muted-sm mt-1">Structured problem-oriented template for morning rounds</p>
            <div class="mt-3" style="display:flex;flex-direction:column;gap:0.65rem">
              ${REF.roundingSystems.map((r) => `
                <div class="sub-card">
                  <div class="cl-phase">${escapeHtml(r.system)}</div>
                  <p class="muted-sm mt-1">${u(r.items)}</p>
                </div>
              `).join('')}
            </div>
          </div>
          <div class="card">
            <div class="panel-header-row">
              <div>
                <h3>FAST HUGS BID Bundle (${doneCount}/${REF.fastHugsBid.length})</h3>
                <p class="muted-sm mt-1">Daily ICU quality &amp; safety checklist</p>
              </div>
              ${doneCount > 0 ? `<button type="button" class="btn-ghost-sm" data-action="reset-fhb">${svg('refresh', 14)} Reset</button>` : ''}
            </div>
            <div class="mt-3">
              ${REF.fastHugsBid.map((f) => {
                const key = `fhb:${f.key}`;
                const done = !!appState.checked[key];
                return `
                  <label class="checklist-item ${done ? 'done' : ''}">
                    <input type="checkbox" ${done ? 'checked' : ''} data-action="toggle-check" data-val="${key}" />
                    <div>
                      <div class="cl-phase">${escapeHtml(f.title)}</div>
                      <div class="cl-action" style="font-size:0.84rem">${u(f.detail)}</div>
                    </div>
                  </label>
                `;
              }).join('')}
            </div>
          </div>
        </div>
      `;
    } else if (appState.toolkitTab === 'exam') {
      body = `
        <div class="mt-3" style="display:flex;flex-direction:column;gap:0.85rem">
          ${REF.neuroExam.map((sec) => `
            <div class="card">
              <h3 style="color:var(--primary-text)">${escapeHtml(sec.section)}</h3>
              <ul class="clin-list mt-2">
                ${sec.points.map((p) => `<li>${u(p)}</li>`).join('')}
              </ul>
            </div>
          `).join('')}
        </div>
      `;
    } else if (appState.toolkitTab === 'localization') {
      body = `
        <div class="card mt-3">
          <h3>Classic Cerebral &amp; Brainstem Stroke Syndromes</h3>
          <div class="table-wrap mt-3">
            <table class="clin-table">
              <thead><tr><th>Syndrome / Artery</th><th>Anatomic Territory</th><th>Key Clinical Features</th></tr></thead>
              <tbody>
                ${REF.strokeSyndromes.map((s) => `
                  <tr><td><strong>${escapeHtml(s.name)}</strong></td><td class="muted-xs">${escapeHtml(s.anatomy)}</td><td>${escapeHtml(s.features)}</td></tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>
        <div class="card mt-4">
          <h3>Spinal Cord Localization Syndromes</h3>
          <div class="table-wrap mt-3">
            <table class="clin-table">
              <thead><tr><th>Cord Syndrome / Level</th><th>Hallmark Neurological Findings</th></tr></thead>
              <tbody>
                ${REF.cordSyndromes.map((s) => `
                  <tr><td><strong>${escapeHtml(s.name)}</strong></td><td>${escapeHtml(s.features)}</td></tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>
      `;
    } else if (appState.toolkitTab === 'diagnostics') {
      const csf = appState.csfCalc;
      const rbc = Math.max(0, parseFloat(csf.rbc) || 0);
      const wbc = Math.max(0, parseFloat(csf.wbc) || 0);
      const corrWbc = Math.max(0, Math.round((wbc - rbc / 700) * 10) / 10);
      const protObs = appState.unitSystem === 'SI' ? (parseFloat(csf.proteinSi) || 0) : (parseFloat(csf.proteinUs) || 0);
      const protDeduct = appState.unitSystem === 'SI' ? (rbc / 1000) * 0.01 : (rbc / 1000) * 1;
      const corrProt = Math.max(0, Math.round((protObs - protDeduct) * 100) / 100);

      body = `
        <div class="card mt-3">
          <div class="panel-header-row">
            <div>
              <h3>Transcranial Doppler (TCD) Full Vessel Reference</h3>
              <p class="muted-sm">Standard diagnostic velocities, acoustic windows, depths &amp; flow directions</p>
            </div>
            <button type="button" class="btn-ghost-sm" data-open-calc="tcd">${svg('calculator', 14)} Open TCD Calculator</button>
          </div>
          <div class="table-wrap mt-3">
            <table class="clin-table">
              <thead><tr><th>Artery</th><th>Normal MFV (cm/s)</th><th>Vasospasm (cm/s)</th><th>Window</th><th>Depth</th><th>Flow</th><th>Carotid Comp.</th></tr></thead>
              <tbody>
                ${REF.tcdVessels.map((v) => `
                  <tr><td><strong>${escapeHtml(v.artery)}</strong></td><td class="mono">${escapeHtml(v.normalMfv)}</td><td class="mono calc-cell"><strong>${escapeHtml(v.vasospasm)}</strong></td><td>${escapeHtml(v.window)}</td><td class="mono">${escapeHtml(v.depth)}</td><td>${escapeHtml(v.flow)}</td><td class="muted-xs">${escapeHtml(v.carotidComp)}</td></tr>
                `).join('')}
              </tbody>
            </table>
          </div>
          <h4 class="mt-4">Clinical Exam + TCD Action Matrix (aSAH)</h4>
          <div class="table-wrap mt-2">
            <table class="clin-table">
              <thead><tr><th>Neuro Exam</th><th>TCD Result</th><th>Recommended Action</th></tr></thead>
              <tbody>
                ${REF.tcdActionMatrix.map((m) => `<tr><td><strong>${escapeHtml(m.exam)}</strong></td><td>${escapeHtml(m.tcd)}</td><td>${escapeHtml(m.action)}</td></tr>`).join('')}
              </tbody>
            </table>
          </div>
        </div>

        <div class="card mt-4">
          <h3>CSF Analysis Patterns &amp; Traumatic Tap Corrector</h3>
          <div class="table-wrap mt-3">
            <table class="clin-table">
              <thead><tr><th>Etiology</th><th>Opening Pressure</th><th>WBC (/µL)</th><th>Protein</th><th>Glucose</th><th>Diagnostic Pearl</th></tr></thead>
              <tbody>
                ${REF.csfPatterns.map((p) => `
                  <tr><td><strong>${escapeHtml(p.etiology)}</strong></td><td>${escapeHtml(p.op)}</td><td class="mono">${escapeHtml(p.wbc)}</td><td class="mono">${u(p.protein)}</td><td class="mono">${u(p.glucose)}</td><td class="muted-xs">${u(p.pearl)}</td></tr>
                `).join('')}
              </tbody>
            </table>
          </div>
          <div class="sub-card mt-3">
            <h4>Interactive Traumatic Tap Corrector (Normal Serum CBC Assumed)</h4>
            <p class="muted-xs">${u('Subtracts 1 WBC per 700 RBCs and {{0.01 g/L|1 mg/dL}} protein per 1,000 RBCs')}</p>
            <div class="calc-grid-3 mt-3">
              <div><label class="field-label">CSF RBCs (/µL)</label><input type="text" inputmode="decimal" class="num-input" value="${csf.rbc}" data-bind-csf="rbc" /></div>
              <div><label class="field-label">Observed CSF WBC (/µL)</label><input type="text" inputmode="decimal" class="num-input" value="${csf.wbc}" data-bind-csf="wbc" /></div>
              <div><label class="field-label">Observed Protein (${appState.unitSystem === 'SI' ? 'g/L' : 'mg/dL'})</label><input type="text" inputmode="decimal" step="0.05" class="num-input" value="${appState.unitSystem === 'SI' ? csf.proteinSi : csf.proteinUs}" data-bind-csf="${appState.unitSystem === 'SI' ? 'proteinSi' : 'proteinUs'}" /></div>
            </div>
            <div class="summary-strip mt-3">
              <div class="strip-box"><span class="result-kicker">CORRECTED CSF WBC</span><strong class="mono">${corrWbc} /µL</strong><span class="muted-xs">${corrWbc > 5 ? 'True pleocytosis remains!' : 'Within normal range (≤ 5)'}</span></div>
              <div class="strip-box"><span class="result-kicker">CORRECTED CSF PROTEIN</span><strong class="mono">${corrProt} ${appState.unitSystem === 'SI' ? 'g/L' : 'mg/dL'}</strong></div>
            </div>
          </div>
        </div>

        <div class="calc-grid-2 mt-4">
          <div class="card">
            <h3>Combined ICP + PbtO₂ Management Matrix</h3>
            <div class="mt-3" style="display:flex;flex-direction:column;gap:0.65rem">
              ${REF.icpPbto2Matrix.map((m) => `
                <div class="mini-alert ${m.tone}">
                  <strong>${escapeHtml(m.scenario)} (${escapeHtml(m.status)}):</strong> ${u(m.actions)}
                </div>
              `).join('')}
            </div>
          </div>
          <div class="card">
            <h3>3% Hypertonic Saline Infusion Sliding Scale</h3>
            <p class="muted-xs mt-1">Check Serum Na⁺ every 4–6h (or q2h if titrating rapidly)</p>
            <div class="table-wrap mt-3">
              <table class="clin-table">
                <thead><tr><th>Serum Na⁺</th><th>If ICP ≥ 20–22 mmHg</th><th>If ICP Controlled</th></tr></thead>
                <tbody>
                  ${REF.htsSlidingScale.map((h) => `<tr><td class="mono"><strong>${escapeHtml(h.na)}</strong></td><td>${escapeHtml(h.icpHigh)}</td><td class="muted-xs">${escapeHtml(h.icpNormal)}</td></tr>`).join('')}
                </tbody>
              </table>
            </div>
            <h4 class="mt-4">Post-ROSC cEEG Prognostic Categories</h4>
            <div class="mt-2" style="display:flex;flex-direction:column;gap:0.45rem">
              ${REF.postRoscEeg.map((e) => `<div class="mini-alert ${e.tone}"><strong>${escapeHtml(e.category)}:</strong> ${escapeHtml(e.patterns)}</div>`).join('')}
            </div>
          </div>
        </div>

        <div class="card mt-4">
          <h3>Neuroradiology Pocket Card: Blood Aging, Hounsfield Units &amp; Contrast Prep</h3>
          <div class="table-wrap mt-3">
            <table class="clin-table">
              <thead><tr><th>Hemorrhage Stage</th><th>Hemoglobin State</th><th>MRI T1</th><th>MRI T2</th><th>CT Density</th></tr></thead>
              <tbody>
                ${REF.bloodAging.map((b) => `<tr><td><strong>${escapeHtml(b.stage)}</strong></td><td class="muted-xs">${escapeHtml(b.state)}</td><td>${escapeHtml(b.t1)}</td><td>${escapeHtml(b.t2)}</td><td>${escapeHtml(b.ct)}</td></tr>`).join('')}
              </tbody>
            </table>
          </div>
          <div class="calc-grid-2 mt-4">
            <div class="sub-card">
              <h4>CT Hounsfield Units (HU)</h4>
              <div class="quick-pills mt-2">
                ${REF.hounsfieldUnits.map((h) => `<span class="target-pill">${escapeHtml(h.tissue)}: ${escapeHtml(h.hu)}</span>`).join('')}
              </div>
              <h4 class="mt-3">Systematic Head CT Check</h4>
              <ul class="clin-list mt-1">
                <li><strong>Blood:</strong> Extra-axial (EDH/SDH), SAH cisterns, intraparenchymal, IVH.</li>
                <li><strong>Cisterns &amp; Shift:</strong> Basal/ambient cistern patency, septum/pineal midline shift, hydrocephalus.</li>
                <li><strong>Early Stroke:</strong> Hyperdense MCA/basilar, insular ribbon/lentiform obscuration, sulcal effacement (window 40/40).</li>
                <li><strong>Bone &amp; Air:</strong> Skull fractures, pneumocephalus, sinus opacification.</li>
              </ul>
            </div>
            <div class="sub-card">
              <h4>Contrast Allergy Steroid Premedication</h4>
              <div class="mt-2" style="display:flex;flex-direction:column;gap:0.55rem">
                ${REF.contrastPrep.map((c) => `<div><div class="cl-phase">${escapeHtml(c.mode)}</div><p class="muted-sm">${escapeHtml(c.regimen)}</p></div>`).join('')}
              </div>
            </div>
          </div>
        </div>
      `;
    } else if (appState.toolkitTab === 'dnc') {
      const done = REF.dncChecklist.filter((d) => appState.checked[d.id]).length;
      body = `
        <div class="card mt-3">
          <div class="panel-header-row">
            <div>
              <h3>Death by Neurologic Criteria (Brain Death) Verification Checklist (${done}/${REF.dncChecklist.length})</h3>
              <p class="muted-sm mt-1">Aligned with AAN / AAP / CNS / SCCM Consensus Guidelines — follow institutional legal statutes for number of examiners &amp; observation intervals</p>
            </div>
            ${done > 0 ? `<button type="button" class="btn-ghost-sm" data-action="reset-dnc">${svg('refresh', 14)} Reset Checklist</button>` : ''}
          </div>
          <div class="alert-banner alert-danger mt-3">
            <div class="alert-icon">${svg('alert', 20)}</div>
            <div>
              <div class="alert-title">ALL 5 PREREQUISITES MUST BE SATISFIED BEFORE EXAMINING</div>
              <p>Confirm core temp ≥ 36.0°C, SBP ≥ 100 mmHg, TOF 4/4 twitches (no residual NMB), ≥ 5 half-lives sedative washout, and exclusion of severe metabolic/endocrine confounders.</p>
            </div>
          </div>
          <div class="mt-3">
            ${REF.dncChecklist.map((item) => {
              const isDone = !!appState.checked[item.id];
              return `
                <label class="checklist-item ${isDone ? 'done' : ''}">
                  <input type="checkbox" ${isDone ? 'checked' : ''} data-action="toggle-check" data-val="${item.id}" />
                  <div>
                    <div class="cl-phase">${escapeHtml(item.step)}</div>
                    <div class="cl-action">${escapeHtml(item.item)}</div>
                  </div>
                </label>
              `;
            }).join('')}
          </div>
        </div>
      `;
    }

    return `
      <div>
        <h1>Rounds, Neuro Exam &amp; Diagnostics Toolkit</h1>
        <p class="muted-sm mt-1">Bedside templates, neuro-localization atlas, TCD/CSF/imaging references &amp; DNC checklist</p>
      </div>
      <div class="tab-bar mt-3">
        ${tabs.map((t) => `
          <button type="button" class="tab-btn ${appState.toolkitTab === t.id ? 'active' : ''}" data-action="set-toolkit-tab" data-val="${t.id}">
            ${svg(t.icon, 15)} ${t.label}
          </button>
        `).join('')}
      </div>
      ${body}
    `;
  }

  function renderQuiz() {
    const filtered = QUIZ.filter((q) => {
      if (appState.quizDomain === 'all') return true;
      if (appState.quizDomain === 'missed') {
        return appState.quizAnswers[q.id] !== undefined && appState.quizAnswers[q.id] !== q.answer;
      }
      return q.domain === appState.quizDomain;
    });

    if (appState.quizIndex >= filtered.length) appState.quizIndex = 0;
    const totalAnswered = Object.keys(appState.quizAnswers).length;
    const totalCorrect = Object.entries(appState.quizAnswers).filter(([qid, ans]) => {
      const q = QUIZ.find((x) => x.id === qid);
      return q && q.answer === ans;
    }).length;
    const missedCount = totalAnswered - totalCorrect;
    const current = filtered[appState.quizIndex];

    return `
      <div class="panel-header-row">
        <div>
          <h1>Module E: On-Call Knowledge Check</h1>
          <p class="muted-sm mt-1">High-yield clinical vignettes drawn directly from your 16 NICU protocols &amp; landmark trials</p>
        </div>
        <div class="btn-row">
          <span class="score-pill tone-sky mono">Score: ${totalCorrect} / ${totalAnswered} ${totalAnswered ? `(${Math.round((totalCorrect / totalAnswered) * 100)}%)` : ''}</span>
          ${totalAnswered > 0 ? `<button type="button" class="btn-ghost-sm" data-action="reset-quiz">${svg('refresh', 14)} Reset Quiz</button>` : ''}
        </div>
      </div>

      <div class="quick-pills mt-3">
        <button type="button" class="pill-opt ${appState.quizDomain === 'all' ? 'active' : ''}" data-action="quiz-filter" data-val="all">All (${QUIZ.length})</button>
        ${DOMAINS.map((d) => {
          const cnt = QUIZ.filter((q) => q.domain === d.id).length;
          return `<button type="button" class="pill-opt ${appState.quizDomain === d.id ? 'active' : ''}" data-action="quiz-filter" data-val="${d.id}">${escapeHtml(d.shortTitle)} (${cnt})</button>`;
        }).join('')}
        <button type="button" class="pill-opt ${appState.quizDomain === 'missed' ? 'active' : ''}" data-action="quiz-filter" data-val="missed">Review Missed (${missedCount})</button>
      </div>

      ${!current ? `
        <div class="card mt-4" style="text-align:center;padding:2rem">
          <h3>No questions in this filter</h3>
          <p class="muted-sm mt-2">${appState.quizDomain === 'missed' ? 'Great work — zero missed questions right now!' : 'Select another domain above.'}</p>
          <button type="button" class="btn-primary mt-3" data-action="quiz-filter" data-val="all">Show All ${QUIZ.length} Questions</button>
        </div>
      ` : (() => {
        const chosen = appState.quizAnswers[current.id];
        const answered = chosen !== undefined;
        const isRight = chosen === current.answer;
        const linkedCh = getChapter(current.chapterId);
        const letters = ['A', 'B', 'C', 'D'];

        return `
          <div class="card mt-4">
            <div class="panel-header-row">
              <span class="badge tone-sky mono">Question ${appState.quizIndex + 1} of ${filtered.length}</span>
              <span class="badge tone-slate">Chapter ${linkedCh.number}: ${escapeHtml(linkedCh.shortTitle)}</span>
            </div>
            <p class="mt-3" style="font-size:1.02rem;font-weight:600;line-height:1.6">${u(current.stem)}</p>

            <div class="mt-4" style="display:flex;flex-direction:column;gap:0.55rem">
              ${current.options.map((opt, idx) => {
                let cls = '';
                if (answered) {
                  if (idx === current.answer) cls = 'correct';
                  else if (idx === chosen) cls = 'wrong';
                }
                return `
                  <button type="button" class="quiz-opt ${cls}" ${answered ? 'disabled' : ''} data-action="quiz-answer" data-qid="${current.id}" data-val="${idx}">
                    <span class="quiz-letter">${letters[idx]}</span>
                    <span>${u(opt)}</span>
                  </button>
                `;
              }).join('')}
            </div>

            ${answered ? `
              <div class="alert-banner ${isRight ? 'alert-ok' : 'alert-danger'} mt-4">
                <div class="alert-icon">${svg(isRight ? 'checkCircle' : 'alert', 20)}</div>
                <div>
                  <div class="alert-title">${isRight ? 'Correct Clinical Decision!' : `Incorrect — Correct Answer is ${letters[current.answer]}`}</div>
                  <p>${u(current.explanation)}</p>
                  <div class="mt-2">
                    <button type="button" class="btn-ghost-sm" data-open-chapter="${linkedCh.id}">Review Chapter ${linkedCh.number}: ${escapeHtml(linkedCh.shortTitle)} &rarr;</button>
                  </div>
                </div>
              </div>
            ` : ''}

            <div class="panel-header-row mt-4" style="padding-top:0.85rem;border-top:1px solid var(--border)">
              <button type="button" class="btn-ghost-sm" ${appState.quizIndex === 0 ? 'disabled' : ''} data-action="quiz-step" data-val="-1">${svg('chevronLeft', 15)} Previous</button>
              <div class="quick-pills" style="justify-content:center">
                ${filtered.slice(0, 12).map((q, i) => {
                  const ans = appState.quizAnswers[q.id];
                  const stateCls = ans === undefined ? '' : ans === q.answer ? 'tone-emerald' : 'tone-rose';
                  return `<button type="button" class="pill-opt ${i === appState.quizIndex ? 'active' : stateCls}" data-action="quiz-jump" data-val="${i}">${i + 1}</button>`;
                }).join('')}
                ${filtered.length > 12 ? `<span class="muted-xs">… (${filtered.length})</span>` : ''}
              </div>
              <button type="button" class="btn-primary" data-action="quiz-step" data-val="1">${appState.quizIndex === filtered.length - 1 ? 'Wrap to Q1' : 'Next'} ${svg('chevronRight', 15)}</button>
            </div>
          </div>
        `;
      })()}
    `;
  }

  function buildSearchResults(query) {
    const q = query.trim().toLowerCase();
    const results = [];

    if (!q) {
      return [
        { type: 'STAT', title: 'Tenecteplase (TNK) Weight Calculator & Admin Guide', sub: '0.25 mg/kg (max 25 mg) · Single bolus · 0.9% NaCl line', action: 'open-tnk' },
        { type: 'Calc', title: 'NIHSS Interactive Stroke Scale (0–42)', sub: '11-item bedside scorer with LVO prompt', action: 'calc', id: 'nihss' },
        { type: 'Chapter', title: 'Chapter 3: Elevated ICP & Herniation Crisis', sub: 'Tiers 0–3, 3% / 23.4% HTS, Mannitol, EVD', action: 'chapter', id: 'ch3-icp' },
        { type: 'Chapter', title: 'Chapter 7: Status Epilepticus Timed Escalation', sub: '0–5–20–40 min, ESETT loads, burst suppression', action: 'chapter', id: 'ch7-se' },
        { type: 'Drugs', title: 'Anticoagulation & Thrombolytic Reversal Protocols', sub: 'Warfarin 4F-PCC, Dabigatran, Factor Xa, tPA/TNK bleed', action: 'drugs', id: 'reversals' },
        { type: 'Calc', title: 'TCD & Lindegaard Ratio Interpreter', sub: 'MCA/eICA vasospasm severity & action matrix', action: 'calc', id: 'tcd' }
      ];
    }

    // Search calculators
    CALCS.CALC_LIST.forEach((c) => {
      if (`${c.name} ${c.short} ${c.badge}`.toLowerCase().includes(q)) {
        results.push({ type: 'Calculator', title: c.name, sub: c.badge, action: 'calc', id: c.id });
      }
    });

    // Search chapters (title, alerts, checklist, differentials, evidence)
    CHAPTERS.forEach((ch) => {
      const blob = JSON.stringify(ch).toLowerCase();
      if (blob.includes(q)) {
        results.push({ type: `Ch ${ch.number}`, title: ch.title, sub: fmt(ch.subtitle, appState.unitSystem), action: 'chapter', id: ch.id });
      }
    });

    // Search drugs
    DRUGS.antihypertensives.forEach((d) => {
      if (JSON.stringify(d).toLowerCase().includes(q)) {
        results.push({ type: 'IV Anti-HTN', title: d.name, sub: `${d.initialDose} (max ${d.maxDose})`, action: 'drugs', id: 'antihypertensives' });
      }
    });
    DRUGS.vasopressors.forEach((d) => {
      if (JSON.stringify(d).toLowerCase().includes(q)) {
        results.push({ type: 'Vasopressor', title: d.name, sub: d.dose, action: 'drugs', id: 'vasopressors' });
      }
    });
    DRUGS.reversals.forEach((r) => {
      if (JSON.stringify(r).toLowerCase().includes(q)) {
        results.push({ type: 'Reversal', title: r.agent, sub: fmt(r.target, appState.unitSystem), action: 'drugs', id: 'reversals' });
      }
    });
    DRUGS.toxicities.forEach((t) => {
      if (JSON.stringify(t).toLowerCase().includes(q)) {
        results.push({ type: 'Toxicity', title: t.name, sub: t.trigger, action: 'drugs', id: 'toxicities' });
      }
    });
    REF.strokeSyndromes.forEach((s) => {
      if (JSON.stringify(s).toLowerCase().includes(q)) {
        results.push({ type: 'Localization', title: s.name, sub: s.features, action: 'toolkit', id: 'localization' });
      }
    });

    return results.slice(0, 16);
  }

  function renderSearchModal() {
    if (!appState.searchOpen) return '';
    const hits = buildSearchResults(appState.searchQuery);
    return `
      <div class="modal-backdrop" data-action="close-search-bg">
        <div class="modal-box" role="dialog" aria-label="Global Search">
          <div class="modal-search-bar">
            ${svg('search', 18)}
            <input id="global-search-input" type="text" placeholder="Search chapters, TNK, PRIS, Lindegaard, ESETT, reversal, syndromes…" value="${escapeHtml(appState.searchQuery)}" />
            <button type="button" class="icon-btn" data-action="close-search" aria-label="Close">${svg('x', 16)}</button>
          </div>
          <div class="modal-results">
            ${hits.length === 0 ? `<div class="muted-sm" style="padding:1.25rem;text-align:center">No matches for "${escapeHtml(appState.searchQuery)}". Try "TNK", "ICP", "ESETT", "PRIS", "TCD", or "Warfarin".</div>` : hits.map((h) => `
              <button type="button" class="search-row" data-search-act="${h.action}" data-search-id="${h.id || ''}">
                <div>
                  <div style="font-weight:700;font-size:0.9rem">${escapeHtml(h.title)}</div>
                  <div class="muted-xs">${escapeHtml(h.sub)}</div>
                </div>
                <span class="badge tone-sky">${escapeHtml(h.type)}</span>
              </button>
            `).join('')}
          </div>
        </div>
      </div>
    `;
  }

  function renderBottomNav() {
    const items = [
      { id: 'home', label: 'STAT Hub', icon: 'home' },
      { id: 'protocol', label: 'Protocols', icon: 'book' },
      { id: 'calculators', label: 'Calc', icon: 'calculator' },
      { id: 'drugs', label: 'Drugs', icon: 'pill' },
      { id: 'quiz', label: 'Quiz', icon: 'graduation' }
    ];
    return `
      <nav class="bottom-nav" style="grid-template-columns:repeat(7,minmax(0,1fr))" aria-label="Mobile Navigation">
        ${items.map((it) => `
          <button type="button" class="bnav-btn ${appState.view === it.id ? 'active' : ''}" data-nav="${it.id}">
            ${svg(it.icon, 19)}
            <span>${it.label}</span>
          </button>
        `).join('')}
        <a class="bnav-btn" href="./cardiac-pocus.html" style="text-decoration:none">
          ${svg('activity', 19)}
          <span>POCUS</span>
        </a>
        <a class="bnav-btn" href="./prognosticator.html" style="text-decoration:none">
          ${svg('brain', 19)}
          <span>Prognosis</span>
        </a>
      </nav>
    `;
  }

  function renderMainContent() {
    switch (appState.view) {
      case 'protocol': return renderProtocol();
      case 'calculators': return renderCalculators();
      case 'drugs': return renderDrugs();
      case 'toolkit': return renderToolkit();
      case 'quiz': return renderQuiz();
      default: return renderHome();
    }
  }

  function render(preserveInputFocus = false) {
    let focusMeta = null;
    if (preserveInputFocus && document.activeElement && document.activeElement.tagName === 'INPUT') {
      const el = document.activeElement;
      focusMeta = {
        id: el.id,
        bind: el.getAttribute('data-bind'),
        bindApp: el.getAttribute('data-bind-app'),
        bindCsf: el.getAttribute('data-bind-csf'),
        start: el.selectionStart,
        end: el.selectionEnd
      };
    }

    const root = document.getElementById('app');
    root.innerHTML = `
      <div class="app-shell">
        ${renderSidebar()}
        <div class="main-wrap">
          ${renderTopbar()}
          <main class="content">
            ${renderMainContent()}
            <footer class="disclaimer-bar">
              ${svg('info', 16)}
              <span><strong>Clinical Reference Disclaimer:</strong> Institution-neutral educational &amp; shift-support handbook for Neuroscience ICU residents. Verify all medication doses, contraindications, and legal Brain Death procedures against institutional formulary/policy and confirm clinical plans with your Neurocritical Care attending.</span>
            </footer>
          </main>
        </div>
        ${renderBottomNav()}
        ${renderSearchModal()}
      </div>
    `;

    if (appState.searchOpen) {
      const inp = document.getElementById('global-search-input');
      if (inp) {
        inp.focus();
        inp.setSelectionRange(inp.value.length, inp.value.length);
      }
    } else if (focusMeta) {
      let target = null;
      if (focusMeta.id) target = document.getElementById(focusMeta.id);
      else if (focusMeta.bind) target = root.querySelector(`[data-bind="${focusMeta.bind}"]`);
      else if (focusMeta.bindApp) target = root.querySelector(`[data-bind-app="${focusMeta.bindApp}"]`);
      else if (focusMeta.bindCsf) target = root.querySelector(`[data-bind-csf="${focusMeta.bindCsf}"]`);
      if (target) {
        target.focus();
        try {
          const posStart = typeof focusMeta.start === 'number' ? focusMeta.start : target.value.length;
          const posEnd = typeof focusMeta.end === 'number' ? focusMeta.end : posStart;
          target.setSelectionRange(posStart, posEnd);
        } catch { /* ignore inputs without selection API */ }
      }
    }
  }

  // ---------- EVENTS ----------

  function setNestedCalcState(path, val) {
    const [group, key] = path.split('.');
    if (CALCS.state[group]) {
      CALCS.state[group][key] = val;
    }
  }

  document.addEventListener('click', (e) => {
    const btn = e.target.closest('button, [data-action], [data-nav], [data-open-chapter], [data-open-calc], [data-copy], [data-search-act]');
    if (!btn) return;

    // Copy to clipboard
    if (btn.hasAttribute('data-copy')) {
      const txt = btn.getAttribute('data-copy');
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(txt).then(() => showToast('Copied summary to clipboard'));
      } else {
        const ta = document.createElement('textarea');
        ta.value = txt;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        ta.remove();
        showToast('Copied summary to clipboard');
      }
      return;
    }

    // Navigation
    if (btn.hasAttribute('data-nav')) {
      const target = btn.getAttribute('data-nav');
      appState.view = target;
      appState.mobileNavOpen = false;
      window.scrollTo({ top: 0, behavior: 'instant' });
      render();
      return;
    }

    if (btn.hasAttribute('data-open-chapter')) {
      appState.view = 'protocol';
      appState.chapterId = btn.getAttribute('data-open-chapter');
      appState.chapterTab = btn.getAttribute('data-tab') || 'checklist';
      appState.mobileNavOpen = false;
      window.scrollTo({ top: 0, behavior: 'instant' });
      render();
      return;
    }

    if (btn.hasAttribute('data-open-calc')) {
      appState.view = 'calculators';
      appState.calcId = btn.getAttribute('data-open-calc');
      appState.mobileNavOpen = false;
      window.scrollTo({ top: 0, behavior: 'instant' });
      render();
      return;
    }

    if (btn.hasAttribute('data-search-act')) {
      const act = btn.getAttribute('data-search-act');
      const id = btn.getAttribute('data-search-id');
      appState.searchOpen = false;
      appState.searchQuery = '';
      if (act === 'open-tnk') {
        appState.view = 'protocol';
        appState.chapterId = 'ch4-ais';
        appState.chapterTab = 'tnk';
      } else if (act === 'chapter') {
        appState.view = 'protocol';
        appState.chapterId = id;
        appState.chapterTab = 'checklist';
      } else if (act === 'calc') {
        appState.view = 'calculators';
        appState.calcId = id;
      } else if (act === 'drugs') {
        appState.view = 'drugs';
        appState.drugsTab = id;
      } else if (act === 'toolkit') {
        appState.view = 'toolkit';
        appState.toolkitTab = id;
      }
      window.scrollTo({ top: 0, behavior: 'instant' });
      render();
      return;
    }

    const action = btn.getAttribute('data-action');
    if (!action) return;

    switch (action) {
      case 'toggle-drawer':
        appState.mobileNavOpen = !appState.mobileNavOpen;
        render();
        break;
      case 'close-drawer':
        appState.mobileNavOpen = false;
        render();
        break;
      case 'open-search':
        appState.searchOpen = true;
        render();
        break;
      case 'close-search':
        appState.searchOpen = false;
        appState.searchQuery = '';
        render();
        break;
      case 'close-search-bg':
        if (e.target === btn) {
          appState.searchOpen = false;
          appState.searchQuery = '';
          render();
        }
        break;
      case 'set-unit':
        appState.unitSystem = btn.getAttribute('data-val');
        persist();
        showToast(`Switched to ${appState.unitSystem} units (${appState.unitSystem === 'SI' ? 'mmol/L, g/L' : 'mg/dL, g/dL'})`);
        render();
        break;
      case 'toggle-theme':
        appState.theme = appState.theme === 'dark' ? 'light' : 'dark';
        applyTheme();
        persist();
        render();
        break;
      case 'set-ch-tab':
        appState.chapterTab = btn.getAttribute('data-val');
        render();
        break;
      case 'set-drugs-tab':
        appState.drugsTab = btn.getAttribute('data-val');
        render();
        break;
      case 'set-toolkit-tab':
        appState.toolkitTab = btn.getAttribute('data-val');
        render();
        break;
      case 'reset-chapter-checks': {
        const chId = btn.getAttribute('data-val');
        Object.keys(appState.checked).forEach((k) => {
          if (k.startsWith(`${chId}:`)) delete appState.checked[k];
        });
        persist();
        showToast('Chapter checklist reset');
        render();
        break;
      }
      case 'reset-fhb':
        Object.keys(appState.checked).forEach((k) => {
          if (k.startsWith('fhb:')) delete appState.checked[k];
        });
        persist();
        render();
        break;
      case 'reset-dnc':
        Object.keys(appState.checked).forEach((k) => {
          if (k.startsWith('dnc-')) delete appState.checked[k];
        });
        persist();
        render();
        break;

      // Calculator button actions
      case 'tnk-unit':
        CALCS.state.tnk.unit = btn.getAttribute('data-val');
        render();
        break;
      case 'tnk-preset':
        CALCS.state.tnk.unit = 'kg';
        CALCS.state.tnk.weight = Number(btn.getAttribute('data-val'));
        render();
        break;
      case 'tnk-vial':
        CALCS.state.tnk.vial = Number(btn.getAttribute('data-val'));
        render();
        break;
      case 'tnk-reset-gates':
        CALCS.state.tnk.gates = {};
        render();
        break;
      case 'set-state': {
        const path = btn.getAttribute('data-path');
        const raw = btn.getAttribute('data-val');
        const parsed = isNaN(Number(raw)) || raw === '' ? raw : Number(raw);
        setNestedCalcState(path, parsed);
        render();
        break;
      }
      case 'toggle-01': {
        const path = btn.getAttribute('data-path');
        const [g, k] = path.split('.');
        CALCS.state[g][k] = CALCS.state[g][k] ? 0 : 1;
        render();
        break;
      }
      case 'set-nihss': {
        const key = btn.getAttribute('data-key');
        const raw = btn.getAttribute('data-val');
        CALCS.state.nihss[key] = raw === 'UN' ? 'UN' : Number(raw);
        render();
        break;
      }
      case 'reset-nihss':
        Object.keys(CALCS.state.nihss).forEach((k) => { CALCS.state.nihss[k] = 0; });
        showToast('NIHSS reset to 0');
        render();
        break;

      // Quiz actions
      case 'quiz-filter':
        appState.quizDomain = btn.getAttribute('data-val');
        appState.quizIndex = 0;
        render();
        break;
      case 'quiz-answer': {
        const qid = btn.getAttribute('data-qid');
        const val = Number(btn.getAttribute('data-val'));
        appState.quizAnswers[qid] = val;
        persist();
        render();
        break;
      }
      case 'quiz-step': {
        const delta = Number(btn.getAttribute('data-val'));
        const filtered = QUIZ.filter((q) => {
          if (appState.quizDomain === 'all') return true;
          if (appState.quizDomain === 'missed') return appState.quizAnswers[q.id] !== undefined && appState.quizAnswers[q.id] !== q.answer;
          return q.domain === appState.quizDomain;
        });
        if (filtered.length > 0) {
          appState.quizIndex = (appState.quizIndex + delta + filtered.length) % filtered.length;
        }
        render();
        break;
      }
      case 'quiz-jump':
        appState.quizIndex = Number(btn.getAttribute('data-val'));
        render();
        break;
      case 'reset-quiz':
        appState.quizAnswers = {};
        appState.quizIndex = 0;
        persist();
        showToast('Quiz progress reset');
        render();
        break;
    }
  });

  document.addEventListener('change', (e) => {
    const el = e.target;
    const action = el.getAttribute('data-action');
    if (action === 'toggle-check') {
      const key = el.getAttribute('data-val');
      if (el.checked) appState.checked[key] = true;
      else delete appState.checked[key];
      persist();
      render();
    } else if (action === 'tnk-gate') {
      const key = el.getAttribute('data-val');
      CALCS.state.tnk.gates[key] = el.checked;
      render();
    } else if (action === 'tnk-toggle-rtpa') {
      CALCS.state.tnk.showAlteplase = el.checked;
      render();
    } else if (action === 'gcs-intubated') {
      CALCS.state.gcs.intubated = el.checked;
      render();
    } else if (action === 'toggle-bool') {
      const [g, k] = el.getAttribute('data-path').split('.');
      CALCS.state[g][k] = el.checked;
      render();
    }
  });

  document.addEventListener('input', (e) => {
    const el = e.target;
    if (el.id === 'global-search-input') {
      appState.searchQuery = el.value;
      render(true);
      return;
    }
    if (el.hasAttribute('data-bind')) {
      setNestedCalcState(el.getAttribute('data-bind'), el.value);
      render(true);
      return;
    }
    if (el.hasAttribute('data-bind-app')) {
      appState[el.getAttribute('data-bind-app')] = el.value;
      render(true);
      return;
    }
    if (el.hasAttribute('data-bind-csf')) {
      appState.csfCalc[el.getAttribute('data-bind-csf')] = el.value;
      render(true);
    }
  });

  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      appState.searchOpen = !appState.searchOpen;
      render();
    } else if (e.key === '/' && !appState.searchOpen && document.activeElement.tagName !== 'INPUT') {
      e.preventDefault();
      appState.searchOpen = true;
      render();
    } else if (e.key === 'Escape' && appState.searchOpen) {
      appState.searchOpen = false;
      appState.searchQuery = '';
      render();
    }
  });

  // Register offline Service Worker cleanly when hosted over HTTPS or localhost (never error on file://)
  if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    });
  }

  applyTheme();
  render();
})();

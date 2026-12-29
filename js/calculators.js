// All 9 Interactive Bedside Calculators (including dedicated Hyperacute Stroke TNK Calculator)
window.NICU_CALCS = (function () {
  const { svg } = window.NICU_ICONS;
  const { fmt } = window.NICU_UNITS;

  const CALC_LIST = [
    { id: 'tnk', name: 'Tenecteplase (TNK) Stroke', short: 'TNK Dosing', badge: 'STAT Stroke', tone: 'rose', icon: 'syringe' },
    { id: 'nihss', name: 'NIHSS Stroke Scale', short: 'NIHSS (0–42)', badge: '11-Item', tone: 'rose', icon: 'activity' },
    { id: 'gcs_four', name: 'GCS & FOUR Score', short: 'GCS / FOUR', badge: 'Coma', tone: 'amber', icon: 'brain' },
    { id: 'ich', name: 'ICH Volume (ABC/2) & Score', short: 'ICH Score', badge: 'Hemorrhage', tone: 'rose', icon: 'droplet' },
    { id: 'asah', name: 'aSAH Grading Suite', short: 'aSAH Grades', badge: 'H&H/WFNS/mF', tone: 'amber', icon: 'shield' },
    { id: 'tcd', name: 'TCD & Lindegaard Ratio', short: 'TCD / LR', badge: 'Vasospasm', tone: 'sky', icon: 'activity' },
    { id: 'cpp_osm', name: 'CPP & Osmolal Gap', short: 'CPP / Osm', badge: 'ICP / Na⁺', tone: 'sky', icon: 'flask' },
    { id: 'nm_resp', name: 'Neuromuscular 20/30/40', short: '20/30/40 Rule', badge: 'GBS / MG', tone: 'emerald', icon: 'stethoscope' },
    { id: 'drugs', name: 'Weight-Based NICU Drugs', short: 'NICU Drugs', badge: 'All Meds', tone: 'violet', icon: 'pill' }
  ];

  // Shared calculator state (strictly client-side ephemeral; never persisted with PHI)
  const state = {
    tnk: { weight: 72, unit: 'kg', vial: 50, showAlteplase: false, gates: {} },
    gcs: { eye: 4, verbal: 5, motor: 6, intubated: false },
    four: { eye: 4, motor: 4, brainstem: 4, resp: 4 },
    nihss: {
      '1a': 0, '1b': 0, '1c': 0, '2': 0, '3': 0, '4': 0,
      '5a': 0, '5b': 0, '6a': 0, '6b': 0, '7': 0, '8': 0, '9': 0, '10': 0, '11': 0
    },
    ich: { a: 4.0, b: 3.0, slices: 6, thicknessMm: 5, gcsBand: 0, ivh: 0, infra: 0, age80: 0, lobar: false, cerebellar: false },
    asah: { hh: 2, wfns: 2, mfisher: 3 },
    tcd: { mca: 155, ica: 38, basilar: '' },
    cpp: { sbp: 140, dbp: 75, manualMap: '', icp: 18, na: 146, glucoseSi: 8.5, ureaSi: 6.2, glucoseUs: 153, bunUs: 17, measuredOsm: 312 },
    nm: { weight: 70, vcMl: 1600, nif: -34, mep: 45, sbc: 22 },
    drugs: { weight: 70, inr: '2-4' }
  };

  function roundTo(n, decimals = 2) {
    const f = Math.pow(10, decimals);
    return Math.round(n * f) / f;
  }

  function getTnkTier(kg) {
    if (kg < 60) return { band: '< 60 kg', dose: 15.0, vol: 3.0, idx: 0 };
    if (kg < 70) return { band: '60 to < 70 kg', dose: 17.5, vol: 3.5, idx: 1 };
    if (kg < 80) return { band: '70 to < 80 kg', dose: 20.0, vol: 4.0, idx: 2 };
    if (kg < 90) return { band: '80 to < 90 kg', dose: 22.5, vol: 4.5, idx: 3 };
    return { band: '≥ 90 kg (Max)', dose: 25.0, vol: 5.0, idx: 4 };
  }

  function renderTnkCalculator(unitSystem, compactEmbed = false) {
    const s = state.tnk;
    const rawW = parseFloat(s.weight) || 0;
    const kg = s.unit === 'lb' ? rawW / 2.20462 : rawW;
    const valid = kg >= 25 && kg <= 250;

    const tier = getTnkTier(kg);
    const exactDose = Math.min(25, roundTo(kg * 0.25, 2));
    const exactVol = roundTo(exactDose / 5, 2);
    const vialVol = s.vial === 25 ? 5.0 : 10.0;
    const tierWaste = Math.max(0, roundTo(vialVol - tier.vol, 2));
    const exactWaste = Math.max(0, roundTo(vialVol - exactVol, 2));

    // Alteplase comparison (0.9 mg/kg, max 90 mg; 10% bolus, 90% over 60m)
    const rtpaTotal = Math.min(90, roundTo(kg * 0.9, 1));
    const rtpaBolus = roundTo(rtpaTotal * 0.1, 1);
    const rtpaInfusion = roundTo(rtpaTotal - rtpaBolus, 1);

    const gatesList = [
      { id: 'ct', text: 'NCCT Head reviewed — NO acute intracranial hemorrhage' },
      { id: 'lkw', text: 'Last Known Well (LKW) confirmed < 4.5 hours (or imaging-selected extended window)' },
      { id: 'bp', text: 'Blood Pressure < 185/110 mmHg (stabilized before bolus)' },
      { id: 'glu', text: fmt('Capillary glucose checked (excluded hypoglycemia < {{3.3 mmol/L|60 mg/dL}})', unitSystem) },
      { id: 'coag', text: 'No DOAC within 48h, no therapeutic LMWH < 24h, INR ≤ 1.7, Platelets ≥ 100 × 10⁹/L' },
      { id: 'ais_dose', text: 'DOUBLE-CHECKED: Using AIS 0.25 mg/kg (MAX 25 mg) — NOT ACS/STEMI 0.5 mg/kg dose!' },
      { id: 'saline', text: 'Dedicated IV line flushed with 0.9% Normal Saline (NO Dextrose / D5W in line!)' }
    ];
    const checkedCount = gatesList.filter((g) => s.gates[g.id]).length;

    const tiersTable = [
      { band: '< 60 kg', dose: '15.0 mg*', vol: '3.0 mL*', idx: 0 },
      { band: '60 to < 70 kg', dose: '17.5 mg', vol: '3.5 mL', idx: 1 },
      { band: '70 to < 80 kg', dose: '20.0 mg', vol: '4.0 mL', idx: 2 },
      { band: '80 to < 90 kg', dose: '22.5 mg', vol: '4.5 mL', idx: 3 },
      { band: '≥ 90 kg', dose: '25.0 mg (MAX)', vol: '5.0 mL (MAX)', idx: 4 }
    ];

    const summaryText = valid
      ? `AIS Tenecteplase (0.25 mg/kg, max 25 mg; 5 mg/mL) for ${roundTo(kg, 1)} kg: Tiered Dose ${tier.dose.toFixed(1)} mg (${tier.vol.toFixed(1)} mL) | Exact 0.25 mg/kg: ${exactDose.toFixed(2)} mg (${exactVol.toFixed(2)} mL). Single IV bolus over 5–10 sec via 0.9% NaCl-flushed line (NO D5W).`
      : '';

    return `
      <div class="calc-card tnk-module" data-calc="tnk">
        <div class="alert-banner alert-danger">
          <div class="alert-icon">${svg('alert', 20)}</div>
          <div>
            <div class="alert-title">CRITICAL STROKE SAFETY: AIS Dose = 0.25 mg/kg (MAX 25 mg) — NOT Cardiac STEMI Dose!</div>
            <p>Never use the ACS/STEMI 0.5 mg/kg (max 50 mg) chart. Reconstitute to <strong>5 mg/mL</strong> (gently swirl — <strong>do NOT shake</strong>), flush IV line with <strong>0.9% NaCl</strong> before & after (precipitates in D5W), push over <strong>5–10 seconds</strong>, and discard unused vial volume immediately.</p>
          </div>
        </div>

        <div class="calc-grid-2 mt-4">
          <div class="input-panel">
            <div class="panel-header-row">
              <h4>Patient Weight & Vial Setup</h4>
              <div class="segmented-sm">
                <button type="button" class="seg-btn ${s.unit === 'kg' ? 'active' : ''}" data-action="tnk-unit" data-val="kg">kg</button>
                <button type="button" class="seg-btn ${s.unit === 'lb' ? 'active' : ''}" data-action="tnk-unit" data-val="lb">lb</button>
              </div>
            </div>
            <label class="field-label" for="tnk-weight-input">Patient Weight (${s.unit})</label>
            <div class="input-row">
              <input id="tnk-weight-input" type="text" inputmode="decimal" step="0.5" min="25" max="550" class="num-input big-num" value="${s.weight}" data-bind="tnk.weight" />
              <span class="input-suffix">${s.unit}</span>
            </div>
            ${s.unit === 'lb' && valid ? `<div class="muted-xs mt-1">Converted weight: <strong>${roundTo(kg, 1)} kg</strong></div>` : ''}
            <div class="quick-pills mt-2">
              ${[50, 60, 70, 80, 90, 100].map((w) => `<button type="button" class="chip-btn" data-action="tnk-preset" data-val="${w}">${w} kg</button>`).join('')}
            </div>

            <div class="mt-4">
              <div class="field-label">Vial Strength Available (Reconstituted to 5 mg/mL)</div>
              <div class="segmented-full">
                <button type="button" class="seg-btn ${s.vial === 50 ? 'active' : ''}" data-action="tnk-vial" data-val="50">50 mg Vial (+10 mL SWFI = 5 mg/mL)</button>
                <button type="button" class="seg-btn ${s.vial === 25 ? 'active' : ''}" data-action="tnk-vial" data-val="25">25 mg Stroke Vial (+5 mL SWFI = 5 mg/mL)</button>
              </div>
            </div>

            <label class="toggle-inline mt-4">
              <input type="checkbox" ${s.showAlteplase ? 'checked' : ''} data-action="tnk-toggle-rtpa" />
              <span>Also show Alteplase (rtPA 0.9 mg/kg) fallback calculation</span>
            </label>
          </div>

          <div class="result-panel">
            ${!valid ? `<div class="empty-calc">Enter a valid adult weight (25–250 kg) to calculate Tenecteplase dose and volume.</div>` : `
              <div class="tnk-hero-result">
                <div class="result-kicker">STANDARD WEIGHT-TIERED AIS DOSE (${tier.band})</div>
                <div class="tnk-numbers">
                  <div class="tnk-stat primary">
                    <span class="stat-val mono">${tier.dose.toFixed(1)} mg</span>
                    <span class="stat-lbl">IV Bolus (5–10 sec)</span>
                  </div>
                  <div class="tnk-stat accent">
                    <span class="stat-val mono">${tier.vol.toFixed(1)} mL</span>
                    <span class="stat-lbl">Draw at 5 mg/mL</span>
                  </div>
                  <div class="tnk-stat warn">
                    <span class="stat-val mono">${tierWaste.toFixed(1)} mL</span>
                    <span class="stat-lbl">Waste (${s.vial} mg vial)</span>
                  </div>
                </div>
                ${kg < 54 ? `<div class="mini-alert amber mt-2"><strong>Low-Weight Caution (${roundTo(kg, 1)} kg):</strong> Weight-tiered kits list 15 mg for &lt; 60 kg, which exceeds 0.25 mg/kg below 60 kg. Verify if your local protocol uses exact 0.25 mg/kg (<strong>${exactDose.toFixed(2)} mg / ${exactVol.toFixed(2)} mL</strong>) for low-weight patients.</div>` : ''}
                ${kg >= 90 ? `<div class="mini-alert sky mt-2"><strong>Hard Dose Ceiling Reached:</strong> Capped at <strong>25.0 mg (5.0 mL)</strong> for all patients ≥ 90 kg.</div>` : ''}
              </div>

              <div class="exact-box mt-3">
                <div>
                  <span class="muted-xs">EXACT 0.25 mg/kg CALCULATION (Capped 25 mg)</span>
                  <div class="exact-line mono"><strong>${exactDose.toFixed(2)} mg</strong> &rarr; <strong>${exactVol.toFixed(2)} mL</strong> <span class="muted-xs">(Waste ${exactWaste.toFixed(2)} mL from ${s.vial} mg vial)</span></div>
                </div>
                <button type="button" class="btn-ghost-sm" data-copy="${window.NICU_UNITS.escapeHtml(summaryText)}">${svg('copy', 14)} Copy</button>
              </div>

              ${s.showAlteplase ? `
                <div class="rtpa-compare mt-3">
                  <div class="result-kicker">ALTEPLASE (rtPA) FALLBACK (0.9 mg/kg, MAX 90 mg)</div>
                  <div class="rtpa-grid mono">
                    <div><span>Total Dose:</span> <strong>${rtpaTotal.toFixed(1)} mg</strong></div>
                    <div><span>10% IV Bolus (1 min):</span> <strong>${rtpaBolus.toFixed(1)} mg</strong></div>
                    <div><span>90% Infusion (60 min):</span> <strong>${rtpaInfusion.toFixed(1)} mg</strong></div>
                  </div>
                </div>
              ` : ''}
            `}
          </div>
        </div>

        <div class="calc-grid-2 mt-4">
          <div class="sub-card">
            <h4>Standard Weight-Tiered AIS Dosing Table (5 mg/mL)</h4>
            <div class="table-wrap">
              <table class="clin-table">
                <thead><tr><th>Weight Range</th><th>Target Dose</th><th>Volume (5 mg/mL)</th></tr></thead>
                <tbody>
                  ${tiersTable.map((r) => `
                    <tr class="${valid && tier.idx === r.idx ? 'row-highlight' : ''}">
                      <td><strong>${r.band}</strong></td>
                      <td class="mono">${r.dose}</td>
                      <td class="mono">${r.vol}</td>
                    </tr>
                  `).join('')}
                </tbody>
              </table>
            </div>
            <p class="muted-xs mt-2">*For patients &lt; 60 kg (especially &lt; 50–55 kg), confirm local institutional preference between the 15 mg floor tier vs. exact 0.25 mg/kg weight-based dosing.</p>
          </div>

          <div class="sub-card">
            <div class="panel-header-row">
              <h4>Pre-Administration Safety Gate (${checkedCount}/${gatesList.length})</h4>
              ${checkedCount > 0 ? `<button type="button" class="link-btn" data-action="tnk-reset-gates">Reset</button>` : ''}
            </div>
            <div class="gate-list">
              ${gatesList.map((g) => `
                <label class="gate-item ${s.gates[g.id] ? 'checked' : ''} ${g.id === 'ais_dose' || g.id === 'saline' ? 'gate-critical' : ''}">
                  <input type="checkbox" ${s.gates[g.id] ? 'checked' : ''} data-action="tnk-gate" data-val="${g.id}" />
                  <span>${g.text}</span>
                </label>
              `).join('')}
            </div>
          </div>
        </div>

        <div class="sub-card mt-4">
          <h4>Bedside Tenecteplase Administration & Post-Bolus Protocol</h4>
          <div class="step-cards-4">
            <div class="mini-step">
              <span class="step-num">1. Reconstitute</span>
              <p>Add <strong>10 mL SWFI</strong> to 50 mg vial (or <strong>5 mL SWFI</strong> to 25 mg stroke vial) &rarr; <strong>5 mg/mL</strong>. Swirl gently until clear. <strong>NEVER shake</strong> (causes foaming/denaturation).</p>
            </div>
            <div class="mini-step">
              <span class="step-num">2. Flush Line (NS)</span>
              <p>Ensure dedicated peripheral IV (18G ideal). <strong>Strictly incompatible with Dextrose (D5W)</strong> — flush thoroughly with <strong>0.9% NaCl</strong> before and after push.</p>
            </div>
            <div class="mini-step">
              <span class="step-num">3. Push &amp; Discard</span>
              <p>Administer exact syringe volume as a <strong>single IV bolus over 5–10 seconds</strong>. Immediately waste remaining drug in vial to prevent accidental double-dosing.</p>
            </div>
            <div class="mini-step">
              <span class="step-num">4. Post-TNK Care (24h)</span>
              <p>Keep <strong>BP &lt; 180/105</strong> (post-EVT SBP 120–150, <strong>avoid &lt; 120</strong>). Checks q15m &times; 2h &rarr; q30m &times; 6h &rarr; q1h &times; 16h. <strong>No antithrombotics &times; 24h</strong> until repeat CT clears bleed.</p>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function renderGcsFour() {
    const g = state.gcs;
    const f = state.four;
    const gcsTotal = g.intubated ? g.eye + 1 + g.motor : g.eye + g.verbal + g.motor;
    const gcsLabel = g.intubated ? `${gcsTotal}T (E${g.eye} V1T M${g.motor})` : `${gcsTotal} / 15 (E${g.eye} V${g.verbal} M${g.motor})`;
    const fourTotal = f.eye + f.motor + f.brainstem + f.resp;
    const fourLabel = `${fourTotal} / 16 (E${f.eye} M${f.motor} B${f.brainstem} R${f.resp})`;

    return `
      <div class="calc-grid-2">
        <div class="calc-card">
          <div class="panel-header-row">
            <div>
              <h3>Glasgow Coma Scale (GCS)</h3>
              <p class="muted-sm">Standard arousal &amp; trauma grading (3–15)</p>
            </div>
            <div class="score-pill ${gcsTotal <= 8 ? 'tone-rose' : gcsTotal <= 12 ? 'tone-amber' : 'tone-emerald'} mono">${gcsLabel}</div>
          </div>
          ${gcsTotal <= 8 ? `<div class="mini-alert rose mt-2"><strong>GCS ≤ 8:</strong> High risk of airway compromise — prepare for controlled intubation and evaluate ICP/CT immediately.</div>` : ''}
          <label class="toggle-inline mt-3">
            <input type="checkbox" ${g.intubated ? 'checked' : ''} data-action="gcs-intubated" />
            <span>Patient is Intubated (Verbal scored 1T)</span>
          </label>
          <div class="radio-group mt-3">
            <div class="field-label">Eye Opening (1–4)</div>
            ${[
              [4, '4 — Spontaneous'], [3, '3 — To speech / voice'], [2, '2 — To pressure / pain'], [1, '1 — None']
            ].map(([v, lbl]) => `<button type="button" class="opt-btn ${g.eye === v ? 'active' : ''}" data-action="set-state" data-path="gcs.eye" data-val="${v}">${lbl}</button>`).join('')}
          </div>
          <div class="radio-group mt-3 ${g.intubated ? 'disabled-block' : ''}">
            <div class="field-label">Verbal Response (1–5)</div>
            ${[
              [5, '5 — Oriented'], [4, '4 — Confused conversation'], [3, '3 — Inappropriate words'], [2, '2 — Incomprehensible sounds'], [1, '1 — None']
            ].map(([v, lbl]) => `<button type="button" class="opt-btn ${!g.intubated && g.verbal === v ? 'active' : ''}" data-action="set-state" data-path="gcs.verbal" data-val="${v}">${lbl}</button>`).join('')}
          </div>
          <div class="radio-group mt-3">
            <div class="field-label">Best Motor Response (1–6)</div>
            ${[
              [6, '6 — Obeys commands'], [5, '5 — Localizes pain'], [4, '4 — Normal flexion / withdrawal'], [3, '3 — Abnormal flexion (Decorticate)'], [2, '2 — Extension (Decerebrate)'], [1, '1 — None']
            ].map(([v, lbl]) => `<button type="button" class="opt-btn ${g.motor === v ? 'active' : ''}" data-action="set-state" data-path="gcs.motor" data-val="${v}">${lbl}</button>`).join('')}
          </div>
          <div class="mt-3 flex-end">
            <button type="button" class="btn-ghost-sm" data-copy="GCS ${gcsLabel}">${svg('copy', 14)} Copy GCS</button>
          </div>
        </div>

        <div class="calc-card">
          <div class="panel-header-row">
            <div>
              <h3>FOUR Score (0–16)</h3>
              <p class="muted-sm">Superior to GCS in intubated patients &amp; detects brainstem herniation / locked-in</p>
            </div>
            <div class="score-pill ${fourTotal <= 4 ? 'tone-rose' : fourTotal <= 10 ? 'tone-amber' : 'tone-emerald'} mono">${fourLabel}</div>
          </div>
          ${f.brainstem <= 2 ? `<div class="mini-alert rose mt-2"><strong>Brainstem Reflex Loss (B${f.brainstem}):</strong> Urgent evaluation for herniation, brainstem lesion, or Brain Death prerequisites if B0 + R0.</div>` : ''}
          <div class="radio-group mt-3">
            <div class="field-label">Eye Response (E0–E4)</div>
            ${[
              [4, '4 — Eyelids open, tracking, or blinking to command'],
              [3, '3 — Eyelids open but not tracking'],
              [2, '2 — Closed, opens to loud voice'],
              [1, '1 — Closed, opens to pain'],
              [0, '0 — Remains closed with pain']
            ].map(([v, lbl]) => `<button type="button" class="opt-btn ${f.eye === v ? 'active' : ''}" data-action="set-state" data-path="four.eye" data-val="${v}">${lbl}</button>`).join('')}
          </div>
          <div class="radio-group mt-3">
            <div class="field-label">Motor Response (M0–M4)</div>
            ${[
              [4, '4 — Thumbs-up, fist, or peace sign'],
              [3, '3 — Localizing to pain'],
              [2, '2 — Flexion response to pain'],
              [1, '1 — Extension response to pain'],
              [0, '0 — No response to pain or generalized myoclonus status']
            ].map(([v, lbl]) => `<button type="button" class="opt-btn ${f.motor === v ? 'active' : ''}" data-action="set-state" data-path="four.motor" data-val="${v}">${lbl}</button>`).join('')}
          </div>
          <div class="radio-group mt-3">
            <div class="field-label">Brainstem Reflexes (B0–B4)</div>
            ${[
              [4, '4 — Pupil and corneal reflexes present'],
              [3, '3 — One pupil wide and fixed'],
              [2, '2 — Pupil OR corneal reflexes absent'],
              [1, '1 — Pupil AND corneal reflexes absent'],
              [0, '0 — Absent pupil, corneal, AND cough reflex']
            ].map(([v, lbl]) => `<button type="button" class="opt-btn ${f.brainstem === v ? 'active' : ''}" data-action="set-state" data-path="four.brainstem" data-val="${v}">${lbl}</button>`).join('')}
          </div>
          <div class="radio-group mt-3">
            <div class="field-label">Respiration (R0–R4)</div>
            ${[
              [4, '4 — Not intubated, regular breathing pattern'],
              [3, '3 — Not intubated, Cheyne-Stokes breathing'],
              [2, '2 — Not intubated, irregular breathing'],
              [1, '1 — Intubated, breathing above ventilator rate'],
              [0, '0 — Intubated, breathing at vent rate OR apnea']
            ].map(([v, lbl]) => `<button type="button" class="opt-btn ${f.resp === v ? 'active' : ''}" data-action="set-state" data-path="four.resp" data-val="${v}">${lbl}</button>`).join('')}
          </div>
          <div class="mt-3 flex-end">
            <button type="button" class="btn-ghost-sm" data-copy="FOUR Score ${fourLabel}">${svg('copy', 14)} Copy FOUR</button>
          </div>
        </div>
      </div>
    `;
  }

  function renderNihss() {
    const items = [
      { k: '1a', title: '1a. Level of Consciousness', opts: [[0, '0 Alert'], [1, '1 Drowsy'], [2, '2 Stuporous'], [3, '3 Comatose']] },
      { k: '1b', title: '1b. LOC Questions (Month & Age)', opts: [[0, '0 Both correct'], [1, '1 One correct'], [2, '2 Neither correct']] },
      { k: '1c', title: '1c. LOC Commands (Open/close eyes, grip)', opts: [[0, '0 Both correct'], [1, '1 One correct'], [2, '2 Neither correct']] },
      { k: '2', title: '2. Best Gaze (Horizontal)', opts: [[0, '0 Normal'], [1, '1 Partial gaze palsy'], [2, '2 Forced deviation']] },
      { k: '3', title: '3. Visual Fields', opts: [[0, '0 No visual loss'], [1, '1 Partial hemianopia'], [2, '2 Complete hemianopia'], [3, '3 Bilateral / blind']] },
      { k: '4', title: '4. Facial Palsy', opts: [[0, '0 Normal'], [1, '1 Minor asymmetry'], [2, '2 Partial (lower face)'], [3, '3 Complete']] },
      { k: '5a', title: '5a. Motor Left Arm (90° sit / 45° supine × 10s)', opts: [[0, '0 No drift'], [1, '1 Drift'], [2, '2 Some effort vs gravity'], [3, '3 No effort vs gravity'], [4, '4 No movement'], ['UN', 'UN Amputation/fusion']] },
      { k: '5b', title: '5b. Motor Right Arm (90° sit / 45° supine × 10s)', opts: [[0, '0 No drift'], [1, '1 Drift'], [2, '2 Some effort vs gravity'], [3, '3 No effort vs gravity'], [4, '4 No movement'], ['UN', 'UN Amputation/fusion']] },
      { k: '6a', title: '6a. Motor Left Leg (30° supine × 5s)', opts: [[0, '0 No drift'], [1, '1 Drift'], [2, '2 Some effort vs gravity'], [3, '3 No effort vs gravity'], [4, '4 No movement'], ['UN', 'UN Amputation/fusion']] },
      { k: '6b', title: '6b. Motor Right Leg (30° supine × 5s)', opts: [[0, '0 No drift'], [1, '1 Drift'], [2, '2 Some effort vs gravity'], [3, '3 No effort vs gravity'], [4, '4 No movement'], ['UN', 'UN Amputation/fusion']] },
      { k: '7', title: '7. Limb Ataxia (FNF / HKS)', opts: [[0, '0 Absent'], [1, '1 Present in 1 limb'], [2, '2 Present in 2+ limbs']] },
      { k: '8', title: '8. Sensory (Pinprick)', opts: [[0, '0 Normal'], [1, '1 Mild–mod loss'], [2, '2 Severe / total loss']] },
      { k: '9', title: '9. Best Language', opts: [[0, '0 No aphasia'], [1, '1 Mild–mod aphasia'], [2, '2 Severe aphasia'], [3, '3 Mute / global']] },
      { k: '10', title: '10. Dysarthria', opts: [[0, '0 Normal'], [1, '1 Mild–mod slurring'], [2, '2 Severe / unintelligible'], ['UN', 'UN Intubated/barrier']] },
      { k: '11', title: '11. Extinction & Inattention (Neglect)', opts: [[0, '0 No neglect'], [1, '1 Partial neglect (1 modality)'], [2, '2 Profound / hemi-inattention']] }
    ];

    const total = items.reduce((sum, it) => {
      const v = state.nihss[it.k];
      return sum + (typeof v === 'number' ? v : 0);
    }, 0);

    let sev = 'No stroke symptoms';
    let tone = 'emerald';
    if (total >= 21) { sev = 'Severe Stroke'; tone = 'rose'; }
    else if (total >= 16) { sev = 'Moderate-to-Severe Stroke'; tone = 'rose'; }
    else if (total >= 5) { sev = 'Moderate Stroke'; tone = 'amber'; }
    else if (total >= 1) { sev = 'Minor Stroke'; tone = 'sky'; }

    const breakdown = items.filter((it) => state.nihss[it.k] !== 0).map((it) => `${it.k}:${state.nihss[it.k]}`).join(', ');
    const copyStr = `NIHSS Total: ${total}/42 (${sev})${breakdown ? ' — ' + breakdown : ' — All 0'}`;

    return `
      <div class="calc-card">
        <div class="sticky-score-bar">
          <div>
            <div class="result-kicker">NIH STROKE SCALE (0–42)</div>
            <div class="score-big-row">
              <span class="score-pill tone-${tone} mono">NIHSS ${total}</span>
              <span class="sev-text">${sev}</span>
            </div>
          </div>
          <div class="btn-row">
            <button type="button" class="btn-ghost-sm" data-copy="${window.NICU_UNITS.escapeHtml(copyStr)}">${svg('copy', 14)} Copy Score</button>
            <button type="button" class="btn-ghost-sm" data-action="reset-nihss">${svg('refresh', 14)} Reset</button>
          </div>
        </div>
        ${total >= 6 ? `<div class="mini-alert rose mt-3"><strong>NIHSS ≥ 6 (High LVO Probability):</strong> Ensure STAT CTA Head/Neck (± CTP) for Endovascular Thrombectomy (EVT) triage in addition to IV Tenecteplase screening.</div>` : `<div class="mini-alert sky mt-3"><strong>Note:</strong> Even with NIHSS &lt; 6, screen for disabling deficits (aphasia, hemianopia, neglect, dominant hand weakness, or posterior circulation 5 D's) when evaluating IVT/EVT eligibility.</div>`}
        <div class="nihss-grid mt-4">
          ${items.map((it) => `
            <div class="nihss-item">
              <div class="nihss-title">${it.title}</div>
              <div class="nihss-opts">
                ${it.opts.map(([v, lbl]) => `
                  <button type="button" class="pill-opt ${state.nihss[it.k] === v ? 'active' : ''}" data-action="set-nihss" data-key="${it.k}" data-val="${v}">${lbl}</button>
                `).join('')}
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  }

  function renderIch() {
    const s = state.ich;
    const a = parseFloat(s.a) || 0;
    const b = parseFloat(s.b) || 0;
    const slices = parseFloat(s.slices) || 0;
    const thickCm = (parseFloat(s.thicknessMm) || 5) / 10;
    const c = slices * thickCm;
    const vol = roundTo((a * b * c) / 2, 1);
    const volPt = vol >= 30 ? 1 : 0;
    const score = Number(s.gcsBand) + volPt + Number(s.ivh) + Number(s.infra) + Number(s.age80);
    const mortMap = { 0: '0%', 1: '13%', 2: '26%', 3: '72%', 4: '97%', 5: '100%', 6: '100%' };
    const tone = score >= 3 ? 'rose' : score >= 2 ? 'amber' : 'emerald';
    const copyStr = `ICH Volume (ABC/2): ${vol} mL (${a}x${b}x${roundTo(c, 1)} cm / 2) | ICH Score: ${score}/6 (Est. 30-day mortality ${mortMap[score]} — use cautiously, avoid early nihilism).`;

    return `
      <div class="calc-grid-2">
        <div class="calc-card">
          <h3>1. ICH Hematoma Volume (ABC / 2)</h3>
          <p class="muted-sm">Auto-feeds the ≥ 30 mL criterion in the ICH Score</p>
          <div class="form-grid-2 mt-3">
            <div>
              <label class="field-label">A: Greatest Diameter (cm)</label>
              <input type="text" inputmode="decimal" step="0.1" min="0" class="num-input" value="${s.a}" data-bind="ich.a" />
            </div>
            <div>
              <label class="field-label">B: Perpendicular Diameter (cm)</label>
              <input type="text" inputmode="decimal" step="0.1" min="0" class="num-input" value="${s.b}" data-bind="ich.b" />
            </div>
            <div>
              <label class="field-label">Number of CT Slices with Bleed</label>
              <input type="text" inputmode="decimal" step="0.5" min="0" class="num-input" value="${s.slices}" data-bind="ich.slices" />
            </div>
            <div>
              <label class="field-label">CT Slice Thickness (mm)</label>
              <input type="text" inputmode="decimal" step="0.5" min="0.5" class="num-input" value="${s.thicknessMm}" data-bind="ich.thicknessMm" />
            </div>
          </div>
          <div class="calc-highlight mt-4">
            <div>
              <span class="result-kicker">CALCULATED VOLUME (A &times; B &times; C / 2)</span>
              <div class="big-stat mono">${vol} mL <span class="muted-sm">(C = ${roundTo(c, 2)} cm)</span></div>
            </div>
            <span class="badge ${vol >= 30 ? 'tone-rose' : 'tone-emerald'}">${vol >= 30 ? '≥ 30 mL (+1 pt)' : '< 30 mL (0 pt)'}</span>
          </div>
          <div class="mt-3">
            <label class="toggle-inline">
              <input type="checkbox" ${s.cerebellar ? 'checked' : ''} data-action="toggle-bool" data-path="ich.cerebellar" />
              <span>Cerebellar location (diameter &gt; 3 cm, hydrocephalus, or brainstem compression)</span>
            </label>
            <label class="toggle-inline mt-2">
              <input type="checkbox" ${s.lobar ? 'checked' : ''} data-action="toggle-bool" data-path="ich.lobar" />
              <span>Supratentorial Lobar ICH (30–80 mL, presenting &lt; 24h)</span>
            </label>
          </div>
          ${s.cerebellar ? `<div class="mini-alert rose mt-3"><strong>STAT Neurosurgery Flag:</strong> Cerebellar ICH &gt; 3 cm with neurologic deterioration, brainstem compression, or hydrocephalus requires emergent open decompression (± EVD).</div>` : ''}
          ${s.lobar && vol >= 30 && vol <= 80 ? `<div class="mini-alert sky mt-3"><strong>ENRICH Trial Candidate (NEJM 2024):</strong> Early minimally invasive trans-sulcal parafascicular evacuation (&lt; 24h) improves 180-day functional outcomes in 30–80 mL lobar ICH.</div>` : ''}
        </div>

        <div class="calc-card">
          <div class="panel-header-row">
            <div>
              <h3>2. ICH Score (Hemphill, 0–6)</h3>
              <p class="muted-sm">Risk stratification — NOT for early DNR/withdrawal decisions</p>
            </div>
            <div class="score-pill tone-${tone} mono">${score} / 6</div>
          </div>
          <div class="calc-highlight mt-3">
            <div>
              <span class="result-kicker">HISTORICAL 30-DAY MORTALITY ESTIMATE</span>
              <div class="big-stat mono">${mortMap[score]}</div>
            </div>
            <button type="button" class="btn-ghost-sm" data-copy="${window.NICU_UNITS.escapeHtml(copyStr)}">${svg('copy', 14)} Copy</button>
          </div>
          <div class="radio-group mt-3">
            <div class="field-label">Presenting GCS</div>
            ${[[0, '13–15 (0 pts)'], [1, '5–12 (+1 pt)'], [2, '3–4 (+2 pts)']].map(([v, lbl]) => `
              <button type="button" class="opt-btn ${Number(s.gcsBand) === v ? 'active' : ''}" data-action="set-state" data-path="ich.gcsBand" data-val="${v}">${lbl}</button>
            `).join('')}
          </div>
          <div class="toggle-cards mt-3">
            <button type="button" class="opt-btn ${Number(s.ivh) === 1 ? 'active' : ''}" data-action="toggle-01" data-path="ich.ivh">Intraventricular Hemorrhage (IVH): <strong>${s.ivh ? 'YES (+1)' : 'NO (0)'}</strong></button>
            <button type="button" class="opt-btn ${Number(s.infra) === 1 ? 'active' : ''}" data-action="toggle-01" data-path="ich.infra">Infratentorial Origin: <strong>${s.infra ? 'YES (+1)' : 'NO (0)'}</strong></button>
            <button type="button" class="opt-btn ${Number(s.age80) === 1 ? 'active' : ''}" data-action="toggle-01" data-path="ich.age80">Age ≥ 80 Years: <strong>${s.age80 ? 'YES (+1)' : 'NO (0)'}</strong></button>
          </div>
          <div class="mini-alert amber mt-3"><strong>Clinical Caution:</strong> Avoid early "self-fulfilling prophecy" limitation of care in the first 24–48h based solely on baseline ICH Score.</div>
        </div>
      </div>
    `;
  }

  function renderAsah() {
    const s = state.asah;
    const hhData = [
      [1, 'Grade I', 'Asymptomatic or mild headache, slight nuchal rigidity', '< 5–10%'],
      [2, 'Grade II', 'Moderate–severe headache, nuchal rigidity, no deficit except CN palsy', '10–15%'],
      [3, 'Grade III', 'Drowsy, confused, or mild focal neurological deficit', '20–30%'],
      [4, 'Grade IV', 'Stupor, moderate–severe hemiparesis, early decerebrate rigidity', '60–70%'],
      [5, 'Grade V', 'Deep coma, decerebrate posturing, moribund appearance', '> 80%']
    ];
    const wfnsData = [
      [1, 'Grade I', 'GCS 15, no motor deficit'],
      [2, 'Grade II', 'GCS 13–14, no motor deficit'],
      [3, 'Grade III', 'GCS 13–14, WITH motor deficit'],
      [4, 'Grade IV', 'GCS 7–12, ± motor deficit'],
      [5, 'Grade V', 'GCS 3–6, ± motor deficit']
    ];
    const mfData = [
      [0, 'Grade 0', 'No SAH or IVH on CT', '0%'],
      [1, 'Grade 1', 'Thin (< 1 mm) focal/diffuse SAH, NO IVH', '24%'],
      [2, 'Grade 2', 'Thin (< 1 mm) focal/diffuse SAH, WITH IVH', '33%'],
      [3, 'Grade 3', 'Thick (≥ 1 mm) focal/diffuse SAH, NO IVH', '33%'],
      [4, 'Grade 4', 'Thick (≥ 1 mm) focal/diffuse SAH, WITH IVH', '40%']
    ];

    const hhSel = hhData.find((x) => x[0] === s.hh);
    const wfnsSel = wfnsData.find((x) => x[0] === s.wfns);
    const mfSel = mfData.find((x) => x[0] === s.mfisher);
    const copyStr = `aSAH Grading — Hunt & Hess ${hhSel[1]} (est. mortality ${hhSel[3]}), WFNS ${wfnsSel[1]}, Modified Fisher ${mfSel[1]} (symptomatic vasospasm risk ${mfSel[3]}).`;

    return `
      <div class="calc-card">
        <div class="panel-header-row">
          <div>
            <h3>Aneurysmal SAH Severity &amp; Vasospasm Risk Suite</h3>
            <p class="muted-sm">Document Hunt &amp; Hess, WFNS, and Modified Fisher on every aSAH admission</p>
          </div>
          <button type="button" class="btn-ghost-sm" data-copy="${window.NICU_UNITS.escapeHtml(copyStr)}">${svg('copy', 14)} Copy Summary</button>
        </div>
        <div class="summary-strip mt-3">
          <div class="strip-box"><span class="result-kicker">HUNT &amp; HESS</span><strong class="mono">${hhSel[1]}</strong><span class="muted-xs">Mortality ${hhSel[3]}</span></div>
          <div class="strip-box"><span class="result-kicker">WFNS GRADE</span><strong class="mono">${wfnsSel[1]}</strong><span class="muted-xs">${wfnsSel[2]}</span></div>
          <div class="strip-box ${s.mfisher >= 3 ? 'strip-warn' : ''}"><span class="result-kicker">MODIFIED FISHER</span><strong class="mono">${mfSel[1]}</strong><span class="muted-xs">Vasospasm Risk ${mfSel[3]}</span></div>
        </div>
        <div class="calc-grid-3 mt-4">
          <div class="radio-group">
            <div class="field-label">Hunt &amp; Hess Scale</div>
            ${hhData.map(([v, g, desc, m]) => `
              <button type="button" class="opt-btn ${s.hh === v ? 'active' : ''}" data-action="set-state" data-path="asah.hh" data-val="${v}"><strong>${g}</strong> (${m}): ${desc}</button>
            `).join('')}
          </div>
          <div class="radio-group">
            <div class="field-label">WFNS Scale</div>
            ${wfnsData.map(([v, g, desc]) => `
              <button type="button" class="opt-btn ${s.wfns === v ? 'active' : ''}" data-action="set-state" data-path="asah.wfns" data-val="${v}"><strong>${g}</strong>: ${desc}</button>
            `).join('')}
          </div>
          <div class="radio-group">
            <div class="field-label">Modified Fisher Scale (CT)</div>
            ${mfData.map(([v, g, desc, risk]) => `
              <button type="button" class="opt-btn ${s.mfisher === v ? 'active' : ''}" data-action="set-state" data-path="asah.mfisher" data-val="${v}"><strong>${g}</strong> (Vasospasm ${risk}): ${desc}</button>
            `).join('')}
          </div>
        </div>
      </div>
    `;
  }

  function renderTcd() {
    const s = state.tcd;
    const mca = parseFloat(s.mca) || 0;
    const ica = parseFloat(s.ica) || 0;
    const bas = parseFloat(s.basilar);
    const lr = mca > 0 && ica > 0 ? roundTo(mca / ica, 2) : null;

    let mcaGrade = 'Enter MCA & eICA velocities';
    let mcaDetail = '';
    let tone = 'slate';
    if (lr !== null) {
      if (mca < 120 && lr < 3) {
        mcaGrade = 'Normal / No MCA Vasospasm';
        mcaDetail = 'Continue Nimodipine 60 mg q4h, strict euvolemia, and daily TCD surveillance.';
        tone = 'emerald';
      } else if (mca >= 120 && lr < 3) {
        mcaGrade = 'Hyperemia (or Mild Vasospasm)';
        mcaDetail = 'Elevated MCA velocity with Lindegaard Ratio < 3 suggests hyperdynamic flow / hyperemia rather than isolated focal vasospasm. Correlate clinically and trend daily.';
        tone = 'sky';
      } else if (mca >= 200 || lr > 6) {
        mcaGrade = 'SEVERE MCA Vasospasm (> 50% Angio Stenosis)';
        mcaDetail = 'High DCI risk! Perform immediate neuro exam. If symptomatic or comatose → Induced Hypertension (Norepinephrine) + STAT CTA/DSA for intra-arterial vasodilator / angioplasty.';
        tone = 'rose';
      } else if (mca >= 140 || (lr >= 3 && lr <= 6)) {
        mcaGrade = 'MODERATE MCA Vasospasm (25–50% Stenosis)';
        mcaDetail = 'Heightened bedside neuro exams, confirm strict euvolemia, consider CTA/CTP; initiate Induced Hypertension immediately if any focal deficit or GCS drop emerges.';
        tone = 'amber';
      } else {
        mcaGrade = 'Mild MCA Vasospasm (~25% Stenosis)';
        mcaDetail = 'Maintain euvolemia, Nimodipine, and close serial exams + daily TCD.';
        tone = 'amber';
      }
    }

    let basGrade = '';
    if (!isNaN(bas) && bas > 0) {
      if (bas > 120) basGrade = 'Severe Basilar Vasospasm (> 120 cm/s; > 50% stenosis)';
      else if (bas >= 90) basGrade = 'Moderate Basilar Vasospasm (90–120 cm/s; 25–50% stenosis)';
      else basGrade = 'Normal Basilar Velocity (< 90 cm/s)';
    }

    const copyStr = lr !== null
      ? `TCD: MCA MFV ${mca} cm/s, eICA MFV ${ica} cm/s → Lindegaard Ratio ${lr} (${mcaGrade})${basGrade ? ` | Basilar ${bas} cm/s (${basGrade})` : ''}.`
      : '';

    return `
      <div class="calc-card">
        <h3>Transcranial Doppler (TCD) &amp; Lindegaard Ratio Interpreter</h3>
        <p class="muted-sm">Differentiates true cerebral vasospasm (LR &gt; 3) from systemic hyperemia (LR &lt; 3) in aSAH</p>
        <div class="calc-grid-2 mt-4">
          <div class="input-panel">
            <label class="field-label">Ipsilateral MCA (M1) Mean Flow Velocity (cm/s)</label>
            <input type="text" inputmode="decimal" min="0" step="1" class="num-input big-num" value="${s.mca}" data-bind="tcd.mca" />
            <label class="field-label mt-3">Ipsilateral Extracranial ICA (eICA) MFV (cm/s)</label>
            <input type="text" inputmode="decimal" min="0" step="1" class="num-input big-num" value="${s.ica}" data-bind="tcd.ica" />
            <label class="field-label mt-3">Basilar Artery MFV (cm/s — optional)</label>
            <input type="text" inputmode="decimal" min="0" step="1" class="num-input" placeholder="e.g. 95" value="${s.basilar}" data-bind="tcd.basilar" />
          </div>
          <div class="result-panel">
            <div class="calc-highlight">
              <div>
                <span class="result-kicker">LINDEGAARD RATIO (MCA / eICA)</span>
                <div class="big-stat mono">${lr !== null ? lr.toFixed(2) : '—'}</div>
              </div>
              <span class="badge tone-${tone}">${mcaGrade}</span>
            </div>
            ${mcaDetail ? `<p class="mt-3">${mcaDetail}</p>` : ''}
            ${basGrade ? `<div class="mini-alert ${bas > 120 ? 'rose' : bas >= 90 ? 'amber' : 'emerald'} mt-3"><strong>Basilar Assessment:</strong> ${basGrade}</div>` : ''}
            ${copyStr ? `<div class="mt-3 flex-end"><button type="button" class="btn-ghost-sm" data-copy="${window.NICU_UNITS.escapeHtml(copyStr)}">${svg('copy', 14)} Copy TCD</button></div>` : ''}
          </div>
        </div>
        <div class="table-wrap mt-4">
          <table class="clin-table">
            <thead><tr><th>MCA Vasospasm Degree</th><th>Mean Velocity (cm/s)</th><th>Lindegaard Ratio</th><th>Angiographic Correlation</th></tr></thead>
            <tbody>
              <tr><td>Normal</td><td class="mono">40–80 (&lt; 120)</td><td class="mono">&lt; 3</td><td>Normal</td></tr>
              <tr><td>Mild</td><td class="mono">120–140</td><td class="mono">~3</td><td>~25% stenosis</td></tr>
              <tr><td>Moderate</td><td class="mono">140–200</td><td class="mono">3 – 6</td><td>25–50% stenosis</td></tr>
              <tr><td><strong>Severe</strong></td><td class="mono"><strong>&gt; 200</strong></td><td class="mono"><strong>&gt; 6</strong></td><td><strong>&gt; 50% stenosis</strong></td></tr>
            </tbody>
          </table>
        </div>
      </div>
    `;
  }

  function renderCppOsm(unitSystem) {
    const s = state.cpp;
    const sbp = parseFloat(s.sbp) || 0;
    const dbp = parseFloat(s.dbp) || 0;
    const calcMap = roundTo(dbp + (sbp - dbp) / 3, 1);
    const activeMap = s.manualMap !== '' && !isNaN(parseFloat(s.manualMap)) ? parseFloat(s.manualMap) : calcMap;
    const icp = parseFloat(s.icp);
    const cpp = !isNaN(icp) ? roundTo(activeMap - icp, 1) : null;

    const na = parseFloat(s.na) || 0;
    const measOsm = parseFloat(s.measuredOsm) || 0;
    let calcOsm = 0;
    let formulaText = '';
    if (unitSystem === 'SI') {
      const glu = parseFloat(s.glucoseSi) || 0;
      const urea = parseFloat(s.ureaSi) || 0;
      calcOsm = roundTo(2 * na + glu + urea, 1);
      formulaText = 'SI Formula: 2 × Na⁺ (mmol/L) + Glucose (mmol/L) + Urea (mmol/L)';
    } else {
      const glu = parseFloat(s.glucoseUs) || 0;
      const bun = parseFloat(s.bunUs) || 0;
      calcOsm = roundTo(2 * na + glu / 18 + bun / 2.8, 1);
      formulaText = 'US Formula: 2 × Na⁺ (mEq/L) + Glucose (mg/dL)/18 + BUN (mg/dL)/2.8';
    }
    const osmGap = measOsm > 0 ? roundTo(measOsm - calcOsm, 1) : null;
    const holdMannitol = (measOsm > 320) || (osmGap !== null && osmGap > 20);
    const holdHts = na > 155;

    return `
      <div class="calc-grid-2">
        <div class="calc-card">
          <h3>1. Cerebral Perfusion Pressure (CPP = MAP − ICP)</h3>
          <div class="form-grid-2 mt-3">
            <div>
              <label class="field-label">Systolic BP (mmHg)</label>
              <input type="text" inputmode="decimal" class="num-input" value="${s.sbp}" data-bind="cpp.sbp" />
            </div>
            <div>
              <label class="field-label">Diastolic BP (mmHg)</label>
              <input type="text" inputmode="decimal" class="num-input" value="${s.dbp}" data-bind="cpp.dbp" />
            </div>
            <div>
              <label class="field-label">OR Direct A-Line MAP (optional)</label>
              <input type="text" inputmode="decimal" class="num-input" placeholder="Auto: ${calcMap}" value="${s.manualMap}" data-bind="cpp.manualMap" />
            </div>
            <div>
              <label class="field-label">ICP (mmHg)</label>
              <input type="text" inputmode="decimal" class="num-input" value="${s.icp}" data-bind="cpp.icp" />
            </div>
          </div>
          <div class="calc-highlight mt-4">
            <div>
              <span class="result-kicker">MAP ${activeMap} − ICP ${icp}</span>
              <div class="big-stat mono">CPP = ${cpp !== null ? cpp : '—'} mmHg</div>
            </div>
            <span class="badge ${cpp < 60 ? 'tone-rose' : cpp <= 70 ? 'tone-emerald' : 'tone-sky'}">${cpp < 60 ? 'LOW CPP (< 60)' : cpp <= 70 ? 'Target (60–70)' : 'Elevated (> 70)'}</span>
          </div>
          ${icp >= 22 ? `<div class="mini-alert rose mt-3"><strong>ICP ≥ 22 mmHg:</strong> Initiate Tier 0–1 ICP escalation (check transducer, HOB 30°, osmotherapy, EVD drainage).</div>` : ''}
          ${cpp !== null && cpp < 60 ? `<div class="mini-alert rose mt-2"><strong>Cerebral Hypoperfusion Risk:</strong> Lower ICP and/or augment MAP with isotonic fluids + Norepinephrine to restore CPP 60–70 mmHg.</div>` : ''}
        </div>

        <div class="calc-card">
          <div class="panel-header-row">
            <h3>2. Osmolality &amp; Osmolal Gap</h3>
            <span class="badge tone-sky">${unitSystem === 'SI' ? 'SI Units (mmol/L)' : 'US Units (mg/dL)'}</span>
          </div>
          <p class="muted-xs mt-1">${formulaText}</p>
          <div class="form-grid-2 mt-3">
            <div>
              <label class="field-label">Serum Na⁺ (${unitSystem === 'SI' ? 'mmol/L' : 'mEq/L'})</label>
              <input type="text" inputmode="decimal" step="0.5" class="num-input" value="${s.na}" data-bind="cpp.na" />
            </div>
            <div>
              <label class="field-label">Serum Glucose (${unitSystem === 'SI' ? 'mmol/L' : 'mg/dL'})</label>
              <input type="text" inputmode="decimal" step="0.1" class="num-input" value="${unitSystem === 'SI' ? s.glucoseSi : s.glucoseUs}" data-bind="${unitSystem === 'SI' ? 'cpp.glucoseSi' : 'cpp.glucoseUs'}" />
            </div>
            <div>
              <label class="field-label">${unitSystem === 'SI' ? 'Serum Urea (mmol/L)' : 'Serum BUN (mg/dL)'}</label>
              <input type="text" inputmode="decimal" step="0.1" class="num-input" value="${unitSystem === 'SI' ? s.ureaSi : s.bunUs}" data-bind="${unitSystem === 'SI' ? 'cpp.ureaSi' : 'cpp.bunUs'}" />
            </div>
            <div>
              <label class="field-label">Measured Serum Osmolality (mOsm/kg)</label>
              <input type="text" inputmode="decimal" step="1" class="num-input" value="${s.measuredOsm}" data-bind="cpp.measuredOsm" />
            </div>
          </div>
          <div class="summary-strip mt-4">
            <div class="strip-box"><span class="result-kicker">CALCULATED OSM</span><strong class="mono">${calcOsm} mOsm/kg</strong></div>
            <div class="strip-box ${osmGap > 20 ? 'strip-danger' : ''}"><span class="result-kicker">OSMOLAL GAP</span><strong class="mono">${osmGap !== null ? osmGap : '—'}</strong></div>
          </div>
          ${holdMannitol ? `<div class="mini-alert rose mt-3"><strong>HOLD MANNITOL:</strong> Measured Osmolality &gt; 320 mOsm/kg or Osmolal Gap &gt; 20 indicates mannitol accumulation and high AKI risk. Switch to 3% Hypertonic Saline if osmotherapy is still required.</div>` : `<div class="mini-alert emerald mt-3"><strong>Mannitol Osmolar Safety Cleared:</strong> Posm ≤ 320 and Osmolal Gap ≤ 20 (verify euvolemia &amp; renal function).</div>`}
          ${holdHts ? `<div class="mini-alert amber mt-2"><strong>Hypernatremia Alert (Na⁺ &gt; 155 mmol/L):</strong> Hold further Hypertonic Saline boluses / titrate down per sliding scale and notify NICU senior.</div>` : ''}
        </div>
      </div>
    `;
  }

  function renderNmResp() {
    const s = state.nm;
    const w = parseFloat(s.weight) || 70;
    const vcMl = parseFloat(s.vcMl) || 0;
    const vcPerKg = w > 0 ? roundTo(vcMl / w, 1) : 0;
    const nif = parseFloat(s.nif); // e.g. -25 (less negative than -30 is worse)
    const mep = parseFloat(s.mep);
    const sbc = parseFloat(s.sbc);

    const vcFail = vcPerKg > 0 && vcPerKg < 20;
    const nifFail = !isNaN(nif) && Math.abs(nif) < 30;
    const mepFail = !isNaN(mep) && mep < 40;
    const sbcFail = !isNaN(sbc) && sbc < 20;
    const anyFail = vcFail || nifFail || mepFail || sbcFail;

    return `
      <div class="calc-card">
        <h3>Neuromuscular Respiratory Failure Triage ("20 / 30 / 40 Rule")</h3>
        <p class="muted-sm">For Guillain-Barré Syndrome (GBS), Myasthenic Crisis, and High Cervical SCI — intubate BEFORE SpO₂/ABG deteriorates</p>
        <div class="calc-grid-2 mt-4">
          <div class="form-grid-2">
            <div>
              <label class="field-label">Ideal Body Weight (kg)</label>
              <input type="text" inputmode="decimal" class="num-input" value="${s.weight}" data-bind="nm.weight" />
            </div>
            <div>
              <label class="field-label">Bedside Vital Capacity (mL)</label>
              <input type="text" inputmode="decimal" step="50" class="num-input" value="${s.vcMl}" data-bind="nm.vcMl" />
            </div>
            <div>
              <label class="field-label">NIF / MIP (cmH₂O, e.g. -28)</label>
              <input type="text" inputmode="decimal" step="1" class="num-input" value="${s.nif}" data-bind="nm.nif" />
            </div>
            <div>
              <label class="field-label">MEP (cmH₂O, e.g. 42)</label>
              <input type="text" inputmode="decimal" step="1" class="num-input" value="${s.mep}" data-bind="nm.mep" />
            </div>
            <div>
              <label class="field-label">Single-Breath Count (1–30)</label>
              <input type="text" inputmode="decimal" step="1" class="num-input" value="${s.sbc}" data-bind="nm.sbc" />
            </div>
          </div>

          <div class="result-panel">
            <div class="alert-banner ${anyFail ? 'alert-danger' : 'alert-ok'}">
              <div class="alert-icon">${svg(anyFail ? 'alert' : 'checkCircle', 20)}</div>
              <div>
                <div class="alert-title">${anyFail ? 'THRESHOLD BREACHED — PREPARE FOR ELECTIVE INTUBATION' : 'Above Thresholds — Continue Close q2–4h Serial Monitoring'}</div>
                <p>${anyFail ? 'One or more 20/30/40 thresholds breached. Do NOT wait for hypoxemia or hypercapnia! Avoid Succinylcholine (hyperkalemic arrest risk). No BiPAP in GBS.' : 'Re-measure VC/NIF/SBC q2–4h. Intubate early if > 30% drop from baseline, bulbar aspiration, or clinical fatigue develops.'}</p>
              </div>
            </div>
            <div class="metrics-list mt-3">
              <div class="metric-row ${vcFail ? 'breach' : 'ok'}"><span>Vital Capacity (Target ≥ 20 mL/kg)</span><strong class="mono">${vcPerKg} mL/kg ${vcFail ? '⚠ < 20' : '✓'}</strong></div>
              <div class="metric-row ${nifFail ? 'breach' : 'ok'}"><span>NIF / MIP (Target ≤ -30 cmH₂O)</span><strong class="mono">-${Math.abs(nif)} cmH₂O ${nifFail ? '⚠ Worse than -30' : '✓'}</strong></div>
              <div class="metric-row ${mepFail ? 'breach' : 'ok'}"><span>MEP (Target ≥ 40 cmH₂O)</span><strong class="mono">${mep} cmH₂O ${mepFail ? '⚠ < 40' : '✓'}</strong></div>
              <div class="metric-row ${sbcFail ? 'breach' : 'ok'}"><span>Single-Breath Count (Target ≥ 20; est. VC ${sbc * 100} mL)</span><strong class="mono">${sbc} ${sbcFail ? '⚠ < 20' : '✓'}</strong></div>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function renderWeightDrugs() {
    const s = state.drugs;
    const kg = Math.max(1, parseFloat(s.weight) || 70);
    const pccKg = Math.min(100, kg);
    const pccRate = s.inr === '2-4' ? 25 : s.inr === '4-6' ? 35 : 50;
    const pccDose = Math.round(pccKg * pccRate);
    const tnkTier = getTnkTier(kg);
    const tnkExact = Math.min(25, roundTo(kg * 0.25, 2));
    const rtpa = Math.min(90, roundTo(kg * 0.9, 1));

    const rows = [
      { cat: 'Hyperacute Stroke', drug: 'Tenecteplase (TNK) — AIS', rule: '0.25 mg/kg IV single bolus (MAX 25 mg)', calc: `Tiered: ${tnkTier.dose.toFixed(1)} mg (${tnkTier.vol.toFixed(1)} mL) | Exact: ${tnkExact} mg`, note: '5–10 sec push; 0.9% NaCl line ONLY (NO D5W!)' },
      { cat: 'Hyperacute Stroke', drug: 'Alteplase (rtPA) — Fallback', rule: '0.9 mg/kg (MAX 90 mg)', calc: `${rtpa} mg (${roundTo(rtpa * 0.1, 1)} mg bolus + ${roundTo(rtpa * 0.9, 1)} mg/60m)`, note: '10% IVP over 1m, 90% over 60m' },
      { cat: 'Status Epilepticus', drug: 'Lorazepam (Stage 2)', rule: '0.1 mg/kg IV (MAX 4 mg/dose)', calc: `${Math.min(4, roundTo(kg * 0.1, 1))} mg IV over 2 min`, note: 'Repeat ×1 at 5 min if still seizing' },
      { cat: 'Status Epilepticus', drug: 'Levetiracetam (Stage 3)', rule: '60 mg/kg IV (MAX 4,500 mg)', calc: `${Math.min(4500, Math.round(kg * 60))} mg IV over 10–15 min`, note: 'ESETT trial full load' },
      { cat: 'Status Epilepticus', drug: 'Valproate Sodium (Stage 3)', rule: '40 mg/kg IV (MAX 3,000 mg)', calc: `${Math.min(3000, Math.round(kg * 40))} mg IV over 10 min`, note: 'Avoid in pregnancy / liver / mitochondrial disease' },
      { cat: 'Status Epilepticus', drug: 'Fosphenytoin (Stage 3)', rule: '20 mg PE/kg IV (MAX 1,500 mg PE)', calc: `${Math.min(1500, Math.round(kg * 20))} mg PE IV (≤ 150 mg PE/min)`, note: 'Continuous ECG/BP monitoring required' },
      { cat: 'Status Epilepticus', drug: 'Ketamine SRSE Load', rule: '1–2 mg/kg IV (weight cap 100 kg)', calc: `${Math.round(Math.min(100, kg) * 1)}–${Math.round(Math.min(100, kg) * 2)} mg IV load`, note: 'Infusion 0.5–5 mg/kg/hr (max 10 mg/kg/hr) on cEEG' },
      { cat: 'ICP / Osmotherapy', drug: '20% Mannitol Bolus', rule: '0.5–1.0 g/kg IV (MAX 150 g)', calc: `${Math.min(150, Math.round(kg * 0.5))}–${Math.min(150, Math.round(kg * 1.0))} g IV via filter`, note: 'Hold if Posm > 320 or Osm Gap > 20; replace UOP 1:1' },
      { cat: 'Anticoag Reversal', drug: `4-Factor PCC (Warfarin INR ${s.inr})`, rule: `${pccRate} U/kg (weight cap 100 kg, max 5,000 U)`, calc: `${pccDose} units IV + Vit K 10 mg IV`, note: 'Use heparin-free aPCC (FEIBA 50 U/kg) if HIT!' },
      { cat: 'Anticoag Reversal', drug: '4-Factor PCC (Factor Xa / DOAC)', rule: '50 U/kg (weight cap 100 kg, max 5,000 U)', calc: `${Math.round(pccKg * 50)} units IV`, note: 'Consider for ICH; evidence limited, thrombotic risk. Follow local protocol' },
      { cat: 'Thrombolytic Bleed', drug: 'Tranexamic Acid (TXA)', rule: '10–15 mg/kg IV (MAX 2,000 mg)', calc: `${Math.min(2000, Math.round(kg * 10))}–${Math.min(2000, Math.round(kg * 15))} mg IV over 20m`, note: 'Adjunct if Cryoprecipitate delayed/unavailable' },
      { cat: 'Neuroinfection', drug: 'Dexamethasone (Meningitis)', rule: '0.15 mg/kg IV q6h (MAX 10 mg)', calc: `${Math.min(10, roundTo(kg * 0.15, 1))} mg IV BEFORE/WITH 1st Abx`, note: 'Continue q6h × 4d if S. pneumoniae confirmed' },
      { cat: 'Neuroinfection', drug: 'Vancomycin (Meningitis)', rule: 'Load 25 mg/kg (max 3g) → 15–20 mg/kg q8–12h', calc: `Load ${Math.min(3000, Math.round(kg * 25))} mg → ${Math.round(kg * 15)}–${Math.round(kg * 20)} mg`, note: 'Adjust to renal function & AUC/trough' },
      { cat: 'Neuroinfection', drug: 'Acyclovir (HSV Encephalitis)', rule: '10 mg/kg IV q8h (IBW if obese)', calc: `${Math.round(kg * 10)} mg IV q8h`, note: 'Ensure robust hydration (crystal nephropathy risk)' },
      { cat: 'Neuromuscular', drug: 'IVIg (GBS / MG Crisis)', rule: '0.4 g/kg/day IV × 5 days', calc: `${roundTo(kg * 0.4, 1)} g/day × 5 days (Total ${roundTo(kg * 2.0, 1)} g)`, note: 'Use IBW/adjusted BW if obese; premedicate PRN' }
    ];

    return `
      <div class="calc-card">
        <div class="panel-header-row">
          <div>
            <h3>Weight-Based NICU Emergency Drug Dosing Calculator</h3>
            <p class="muted-sm">Automatically applies clinical maximum dose ceilings — always double-check against institutional formulary &amp; renal/hepatic function</p>
          </div>
        </div>
        <div class="weight-bar mt-3">
          <div>
            <label class="field-label">Patient Weight (kg)</label>
            <input type="text" inputmode="decimal" step="1" min="20" max="250" class="num-input big-num" value="${s.weight}" data-bind="drugs.weight" />
          </div>
          <div>
            <label class="field-label">Warfarin Baseline INR (for 4F-PCC)</label>
            <div class="segmented-sm mt-1">
              <button type="button" class="seg-btn ${s.inr === '2-4' ? 'active' : ''}" data-action="set-state" data-path="drugs.inr" data-val="2-4">INR 2–4 (25 U/kg)</button>
              <button type="button" class="seg-btn ${s.inr === '4-6' ? 'active' : ''}" data-action="set-state" data-path="drugs.inr" data-val="4-6">INR 4–6 (35 U/kg)</button>
              <button type="button" class="seg-btn ${s.inr === '>6' ? 'active' : ''}" data-action="set-state" data-path="drugs.inr" data-val=">6">INR &gt; 6 (50 U/kg)</button>
            </div>
          </div>
        </div>
        <div class="table-wrap mt-4">
          <table class="clin-table">
            <thead><tr><th>Indication</th><th>Drug</th><th>Dosing Rule</th><th>Calculated Dose (${kg} kg)</th><th>Clinical Pearl</th></tr></thead>
            <tbody>
              ${rows.map((r) => `
                <tr>
                  <td><span class="badge tone-slate">${r.cat}</span></td>
                  <td><strong>${r.drug}</strong></td>
                  <td class="muted-xs">${r.rule}</td>
                  <td class="mono calc-cell"><strong>${r.calc}</strong></td>
                  <td class="muted-xs">${r.note}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;
  }

  function render(calcId, unitSystem) {
    switch (calcId) {
      case 'tnk': return renderTnkCalculator(unitSystem);
      case 'gcs_four': return renderGcsFour();
      case 'nihss': return renderNihss();
      case 'ich': return renderIch();
      case 'asah': return renderAsah();
      case 'tcd': return renderTcd();
      case 'cpp_osm': return renderCppOsm(unitSystem);
      case 'nm_resp': return renderNmResp();
      case 'drugs': return renderWeightDrugs();
      default: return renderTnkCalculator(unitSystem);
    }
  }

  return { CALC_LIST, state, render, renderTnkCalculator };
})();

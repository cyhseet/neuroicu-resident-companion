// Complete 16-Chapter Institution-Neutral Neuroscience ICU Clinical Dataset
// Synthesized from ENLS/NCS-aligned handbooks with SI-default ({{SI|US}}) unit tags
window.NICU_DOMAINS = [
  { id: 'resuscitation', title: 'Resuscitation, Airway & ICP', shortTitle: 'Resus & ICP', accent: 'sky' },
  { id: 'cerebrovascular', title: 'Cerebrovascular Emergencies', shortTitle: 'Stroke & Bleeds', accent: 'rose' },
  { id: 'seizures_coma', title: 'Seizures & Coma', shortTitle: 'Seizures & Coma', accent: 'amber' },
  { id: 'trauma_postarrest', title: 'Neuro-Trauma & Post-Arrest', shortTitle: 'Trauma & ROSC', accent: 'violet' },
  { id: 'neuro_med_monitoring', title: 'Neuro-ID, Neuromuscular, Immune & Monitoring', shortTitle: 'ID, NM & Mon', accent: 'emerald' }
];

window.NICU_CHAPTERS = [
  {
    id: 'ch1-resuscitation',
    number: 1,
    domain: 'resuscitation',
    title: 'Initial Evaluation, Resuscitation (CABs) & Resident Duties',
    shortTitle: 'Initial Eval & CABs',
    subtitle: 'Preventing secondary brain injury & structured NICU care',
    statShortcut: false,
    summary: 'Neurocritical care prioritizes Circulation, Airway, and Breathing (CABs) to preserve cerebral perfusion and eliminate secondary insults: hypoxia, hypotension, hypoglycemia, and hyperthermia. Standardized systems-based rounding and daily care bundles reduce iatrogenic harm.',
    keyTargets: [
      'SpO₂ ≥ 94%',
      'PaCO₂ 35–45 mmHg',
      'MAP ≥ 80 mmHg (or etiology-specific)',
      'Glucose {{7.8–10.0 mmol/L|140–180 mg/dL}}',
      'Temp 36.0–37.5°C'
    ],
    criticalAlerts: [
      {
        title: 'MANDATE: Fingerstick Glucose BEFORE Neuroimaging',
        text: 'Bedside capillary glucose MUST precede CT dispatch in any patient with acute altered mental status or focal deficits. Severe hypoglycemia (< {{3.3 mmol/L|60 mg/dL}}) mimics acute ischemic stroke and causes rapid irreversible injury if delayed.'
      }
    ],
    checklist: [
      { phase: 'Primary CABs (0–5 min)', action: 'Assess airway patency & reflexes (intubate if GCS ≤ 8), apply continuous SpO₂ (target ≥ 94%), establish 2 large-bore IVs, monitor continuous BP/HR.', goal: 'Prevent secondary hypoxic/ischemic brain injury' },
      { phase: 'STAT Capillary Glucose', action: 'Check bedside glucose immediately. If < {{3.3 mmol/L|60 mg/dL}} (or < {{3.9 mmol/L|70 mg/dL}} symptomatic), give 50 mL D50W IV + Thiamine 500 mg IV (if malnutrition/alcohol risk).', goal: 'Eliminate reversible metabolic stroke/coma mimic' },
      { phase: 'Baseline Neuro Exam', action: 'Document GCS, FOUR score, pupil size/reactivity (and NPi if available), brainstem reflexes, and focal motor exam BEFORE sedatives or paralytics.', goal: 'Establish unconfounded baseline' },
      { phase: 'Urgent Neuroimaging', action: 'Obtain STAT Non-Contrast Head CT (NCCT) ± CTA/CTP once airway, perfusion, and glucose are addressed.', goal: 'Exclude hemorrhage, mass effect, herniation, or LVO' },
      { phase: 'Systems-Based Rounds', action: 'Present daily by system: Problem List, Neuro, Cardio, Pulm, Renal/Fluids, Heme/Coags, ID, GI/Nutrition/Endocrine.', goal: 'Structured problem-oriented ICU management' },
      { phase: 'Daily Care Bundle', action: 'Complete FAST HUGS BID daily: Feeding, Analgesia, Sedation, Thromboembolism, HOB 30°, Ulcer, Glucose, SBT, Bowel, Indwelling lines, Delirium.', goal: 'Prevent ICU complications (VAP, DVT, CLABSI, delirium)' }
    ],
    flowchart: {
      title: 'Undifferentiated Acute Deterioration / Altered Mental Status in NICU',
      steps: [
        { step: 'Step 1', condition: 'Unresponsive or Acute GCS Drop in NICU', action: 'Assess CABs, oxygenate (SpO₂ ≥ 94%), establish IV access, check STAT Fingerstick Glucose & Core Temp.' },
        { step: 'Step 2', condition: 'Glucose < {{3.9 mmol/L|70 mg/dL}} (or < {{3.3 mmol/L|60 mg/dL}})?', action: 'Administer 50 mL D50W IV STAT (+ Thiamine 500 mg IV if at risk) and re-examine immediately.' },
        { step: 'Step 3', condition: 'Glucose Normal or Deficit Persists', action: 'Perform focused neuro exam: Pupils (NPi), Corneal, Oculocephalic (if C-spine clear), Gag, Motor symmetry.' },
        { step: 'Step 4', condition: 'Focal Deficit, Anisocoria, or Cushing Triad?', action: 'YES → STAT NCCT Head ± CTA Head/Neck; initiate Tier 1 ICP crisis protocol if herniation signs present.' },
        { step: 'Step 5', condition: 'Non-Focal Exam & Negative NCCT?', action: 'Check ABG, electrolytes (Na+), serum ammonia, toxicology, drug clearance (TOF), and order STAT cEEG to rule out NCSE.' }
      ]
    },
    protocols: [
      {
        heading: 'Core Secondary Injury Prevention Targets',
        bullets: [
          'Avoid hypotension (SBP < 90–100 mmHg) and hypoxia (PaO₂ < 60 mmHg / SpO₂ < 90%), both of which sharply increase mortality in acute brain injury.',
          'Maintain strict normothermia (36.0–37.5°C); aggressively treat fever (> 37.8°C) and investigate infectious vs. central causes.',
          'Glycemic control: Target {{7.8–10.0 mmol/L|140–180 mg/dL}}; avoid strict hypoglycemia (< {{3.9 mmol/L|70 mg/dL}}) and wide glycemic swings.',
          'Elevate Head of Bed (HOB) ≥ 30° with head midline unless perfusion-dependent ischemic stroke or hemodynamic instability dictates flat positioning.'
        ]
      },
      {
        heading: 'Resident Handover & Rounding Discipline',
        bullets: [
          'Always verify baseline neuro exam and EVD/ICP settings at shift start with the bedside ICU nurse.',
          'Check MAR for recent sedatives, antihypertensives, vasopressors, and osmotherapy boluses before interpreting exam changes.',
          'Review indwelling lines (central, arterial, Foley, EVD) daily and remove non-essential devices promptly.'
        ]
      }
    ],
    differentials: [
      { condition: 'Severe Hypoglycemia', features: 'Diaphoresis, tremor, coma, or focal hemiparesis mimicking acute MCA stroke', action: 'STAT capillary glucose; 50 mL D50W IV immediately' },
      { condition: 'Opioid / Sedative Toxicity', features: 'Pinpoint pupils, bradypnea, flaccid coma, suppressed brainstem reflexes', action: 'Naloxone 0.4–2 mg IV trial; check ABG and MAR' },
      { condition: 'Non-Convulsive Status Epilepticus (NCSE)', features: 'Unexplained coma, subtle eye fluttering/nystagmus, automatisms, fluctuating GCS', action: 'STAT 30-min or continuous EEG (cEEG)' },
      { condition: 'Acute Intracranial Catastrophe', features: 'Sudden GCS collapse, new anisocoria, Cushing triad, new focal deficit', action: 'STAT NCCT Head + urgent Neurosurgery / NeuroICU escalation' }
    ],
    evidence: [
      { trial: 'Dedicated Neurocritical Care Co-Management Meta-Analysis', citation: 'Pham et al., JAMA Neurol 2022', finding: 'Dedicated NeuroICU care significantly reduces mortality (OR 0.62) and improves functional survival across TBI, ICH, and SAH compared to general medical-surgical ICUs.' },
      { trial: 'Sepsis-3 Guidelines', citation: 'Singer et al., JAMA 2016', finding: 'qSOFA (RR ≥ 22, altered mentation, SBP ≤ 100 mmHg) flags occult systemic sepsis in neurocritically ill patients, prompting rapid lactate measurement and empiric antimicrobials.' }
    ],
    relatedCalculators: ['gcs_four', 'cpp_osm']
  },

  {
    id: 'ch2-airway',
    number: 2,
    domain: 'resuscitation',
    title: 'Airway, Mechanical Ventilation & Sedation (ENLS ABC)',
    shortTitle: 'Airway, Vent & Sedation',
    subtitle: 'ICP-safe intubation, lung-protective ventilation & neuro-check analgosedation',
    statShortcut: false,
    summary: 'Airway and ventilation management directly governs cerebral blood flow via PaO₂ and PaCO₂. Hypoxemia (PaO₂ < 60 mmHg) and hypotension (SBP < 90 mmHg) double TBI mortality, while hypercapnia causes cerebral vasodilation and acute ICP surges.',
    keyTargets: [
      'TV 6–8 mL/kg IBW',
      'PEEP 5–10 cmH₂O',
      'PaCO₂ 35–45 mmHg',
      'PaO₂ 80–100 mmHg (SpO₂ 94–98%)',
      'RASS -1 to 0 (light sedation)'
    ],
    criticalAlerts: [
      {
        title: 'AVOID Succinylcholine in Denervation / Neuromuscular Disease / Subacute SCI',
        text: 'Never use Succinylcholine in GBS, Myasthenia Gravis, subacute SCI (> 48h), severe burns, or prolonged immobility due to lethal hyperkalemic cardiac arrest. Use Rocuronium 1.2 mg/kg IV instead.'
      },
      {
        title: 'Document Neuro Exam BEFORE Paralytics & Sedatives',
        text: 'Record pupils, brainstem reflexes, GCS/FOUR, and motor symmetry prior to RSI whenever safe to do so.'
      }
    ],
    checklist: [
      { phase: 'Pre-Intubation Prep', action: 'Pre-oxygenate with 100% FiO₂; document baseline neuro exam; draw ICP-blunting RSI meds (Fentanyl 2 mcg/kg ± Lidocaine 1.5 mg/kg, Propofol/Etomidate, Rocuronium or Succinylcholine if no contraindication).', goal: 'Prevent peri-intubation hypoxia, hypotension & ICP spike' },
      { phase: 'Ventilator Setup', action: 'Volume Control: TV 6–8 mL/kg IBW, PEEP 5 cmH₂O, RR 12–16/min, FiO₂ titrated to SpO₂ 94–98% (avoid hyperoxia). Check ABG 15–30 min post-intubation.', goal: 'Maintain normocapnia (PaCO₂ 35–45 mmHg) & avoid ARDS' },
      { phase: 'Early VAP Prophylaxis', action: 'In comatose acute brain-injured patients (GCS < 12) requiring intubation, consider single-dose IV Ceftriaxone 2 g within 12h of intubation (PROPHY-VAP protocol).', goal: 'Significantly reduce early Ventilator-Associated Pneumonia' },
      { phase: 'Analgosedation', action: 'Analgesia-first with short-acting Fentanyl (25–100 mcg/hr) + Propofol (5–50 mcg/kg/min) or Dexmedetomidine (0.2–1.4 mcg/kg/hr). Minimize benzodiazepines.', goal: 'Allow frequent, reliable neurological assessments' },
      { phase: 'Extubation Readiness', action: 'Pass daily Spontaneous Breathing Trial (SBT) + verify adequate cough, gag, manageable secretions (suction < q2h), and airway protection — GCS alone is not an absolute barrier if reflexes are strong.', goal: 'Prevent extubation failure & re-intubation' }
    ],
    flowchart: {
      title: 'Airway Protection & Ventilation Algorithm in Acute Brain Injury',
      steps: [
        { step: 'Step 1', condition: 'GCS ≤ 8 OR Loss of Cough/Gag/Pooling Secretions OR Hypoxia/Hypercapnia OR VC < 20 mL/kg?', action: 'Proceed to controlled Rapid Sequence Intubation (RSI) with hemodynamic support ready (Norepinephrine/Phenylephrine).' },
        { step: 'Step 2', condition: 'RSI Medication Selection', action: 'Pre-treat with Fentanyl (2 mcg/kg IV) ± Lidocaine (1.5 mg/kg IV) to blunt laryngoscopy ICP rise. Induce with Etomidate (0.3 mg/kg) if hypotensive or Propofol (1–2 mg/kg) if normo/hypertensive. Paralyze with Rocuronium (1.2 mg/kg) or Succinylcholine (1.5 mg/kg — check contraindications).' },
        { step: 'Step 3', condition: 'Post-Intubation Ventilator Settings', action: 'Set TV 6–8 mL/kg IBW, PEEP 5 cmH₂O, target PaO₂ 80–100 mmHg and PaCO₂ 35–45 mmHg. Confirm ETT depth on CXR and ensure loose neck ties (avoid jugular venous obstruction).' },
        { step: 'Step 4', condition: 'Acute ICP Crisis / Impending Herniation?', action: 'Temporary short-term hyperventilation (PaCO₂ 30–35 mmHg, or 26–30 mmHg brief bridge) ONLY while enacting osmotherapy/EVD/surgical decompression. Avoid prolonged hyperventilation (causes cerebral ischemia).' }
      ]
    },
    protocols: [
      {
        heading: 'Indications for Intubation in NeuroICU',
        bullets: [
          'Airway protection failure: GCS ≤ 8, absent gag/cough, inability to clear bulbar secretions, active emesis.',
          'Gas exchange failure: PaO₂ < 60 mmHg on supplemental O₂, PaCO₂ > 50 mmHg with pH < 7.25.',
          'Imminent neuromuscular respiratory failure: VC < 20 mL/kg, NIF worse than -30 cmH₂O, MEP < 40 cmH₂O (intubate BEFORE ABG worsens).',
          'Procedural/neurologic protection: Refractory status epilepticus, severe ICP crisis, severe agitation preventing urgent CT/procedures.'
        ]
      },
      {
        heading: 'Sedation Safety Pearls',
        bullets: [
          'Keep Propofol < 50 mcg/kg/min (< 4–5 mg/kg/hr) and check daily CK, triglycerides, and lactate after 24–48h to monitor for Propofol Infusion Syndrome (PRIS).',
          'Perform daily sedation vacations (unless active ICP crisis, status epilepticus, or TTM neuromuscular blockade) to assess true neurological trajectory.'
        ]
      }
    ],
    differentials: [
      { condition: 'Neurogenic Pulmonary Edema', features: 'Pink frothy sputum, acute bilateral pulmonary infiltrates post-SAH/TBI/ICH without cardiogenic overload', action: 'Titrate PEEP & FiO₂ cautiously (monitor ICP), obtain TTE/ECHO, gentle diuresis if euvolemic' },
      { condition: 'Central Hypoventilation', features: 'Apneustic, ataxic, or Cheyne-Stokes respirations from pontine/medullary lesions', action: 'Secure airway; do not rush early extubation until brainstem edema resolves' },
      { condition: 'Ventilator Dyssynchrony', features: 'Patient fighting ventilator, elevated peak airway pressures, coughing causing ICP spikes', action: 'Rule out tube kink/secretions/pneumothorax; bolus Fentanyl 50 mcg IV, optimize vent trigger/mode' },
      { condition: 'Aspiration Pneumonitis', features: 'Fever, hypoxemia, focal infiltrate following emesis, seizure, or bulbar palsy', action: 'CXR, respiratory cultures, supportive oxygenation; antibiotics if secondary bacterial infection' }
    ],
    evidence: [
      { trial: 'PROPHY-VAP Trial', citation: 'Dahyot-Fizelier et al., Lancet Respir Med 2024', finding: 'In comatose brain-injured patients (GCS < 12) requiring mechanical ventilation, a single dose of IV Ceftriaxone 2 g within 12 hours of intubation significantly reduced early VAP.' },
      { trial: 'ESICM Mechanical Ventilation in Acute Brain Injury Guidelines', citation: 'Robba et al., Intensive Care Med 2020', finding: 'Recommends lung-protective ventilation (TV 6–8 mL/kg IBW); PEEP up to 10 cmH₂O is generally safe and does not impair cerebral venous outflow when euvolemic.' },
      { trial: 'ED-SED Study', citation: 'Stephens et al., Crit Care Med 2019', finding: 'Early deep sedation in mechanically ventilated patients is independently associated with higher mortality and prolonged ventilation; short-acting light sedation is preferred.' }
    ],
    relatedCalculators: ['nm_resp', 'gcs_four']
  },

  {
    id: 'ch3-icp',
    number: 3,
    domain: 'resuscitation',
    title: 'Elevated Intracranial Pressure (ICP) & Herniation Syndromes',
    shortTitle: 'Elevated ICP & Herniation',
    subtitle: 'Tiered 0–3 management algorithm, osmotherapy & herniation rescue',
    statShortcut: true,
    statBadge: 'ICP CRISIS',
    summary: 'Normal ICP is 5–15 mmHg. Sustained ICP ≥ 22 mmHg compromises Cerebral Perfusion Pressure (CPP = MAP − ICP) and drives brain herniation. Management follows a rapid tiered escalation from baseline venous-outflow optimization through hyperosmolar therapy, CSF diversion, and refractory salvage.',
    keyTargets: [
      'ICP < 22 mmHg',
      'CPP 60–70 mmHg',
      'Serum Na⁺ 145–155 mmol/L (high ICP)',
      'Serum Osmolality < 320 mOsm/kg',
      'Osmolal Gap < 20'
    ],
    criticalAlerts: [
      {
        title: 'ACUTE HERNIATION CRISIS (Dilated Fixed Pupil / Posturing / Rapid Coma)',
        text: 'Immediately administer 23.4% NaCl 30 mL IV over 10 min (central line preferred; emergent peripheral if crisis) OR 3% NaCl 250 mL IV over 15 min OR 20% Mannitol 1 g/kg IV, briefly hyperventilate to PaCO₂ 28–32 mmHg, elevate HOB 30° midline, and call Neurosurgery STAT.'
      },
      {
        title: 'Hold Mannitol if Serum Osmolality > 320 mOsm/kg or Osmolal Gap > 20',
        text: 'Accumulated mannitol precipitates acute tubular necrosis and rebound edema. Replete urine output 1:1 with isotonic crystalloids to prevent hypotension and CPP drop.'
      }
    ],
    checklist: [
      { phase: 'Verify True ICP', action: 'Confirm EVD/ICP transducer is leveled at the external auditory meatus (tragus), zeroed properly, and waveform has normal P1–P2–P3 morphology.', goal: 'Exclude artifactual transducer reading' },
      { phase: 'Tier 0 (Baseline)', action: 'HOB elevated ≥ 30°, head strictly midline, loosen cervical collar/ETT ties, treat fever (> 37.5°C), maintain euvolemia (isotonic fluids only), PaCO₂ 35–45 mmHg, adequate analgosedation.', goal: 'Optimize cerebral venous outflow & reduce CMRO₂' },
      { phase: 'Tier 1 (ICP ≥ 22 > 5 min)', action: 'Give 3% Hypertonic Saline 250 mL IV over 15–30 min OR 20% Mannitol 0.5–1.0 g/kg IV (via filter). If EVD present, open to drain 5–10 mL CSF at 10–15 cmH₂O above tragus.', goal: 'Reduce brain parenchyma & CSF compartment volume' },
      { phase: 'Tier 2 (Escalation)', action: 'Repeat 3% HTS or 23.4% HTS 30 mL bolus (target Na⁺ 145–155 mmol/L, check q4–6h); brief hyperventilation (PaCO₂ 30–35 mmHg bridge); trial short-acting NMB if vent dyssynchrony; repeat STAT NCCT for surgical mass.', goal: 'Control persistent ICP surges while identifying surgical lesions' },
      { phase: 'Tier 3 (Refractory Salvage)', action: 'Pentobarbital coma (load 10 mg/kg over 30 min → 1–2 mg/kg/hr titrated to cEEG burst suppression) OR Decompressive Craniectomy (multidisciplinary goals-of-care discussion per RESCUEicp).', goal: 'Salvage medically refractory intracranial hypertension' }
    ],
    flowchart: {
      title: 'Tiered Management of Acute ICP Elevation (ICP ≥ 22 mmHg)',
      steps: [
        { step: 'Step 1 (Verify)', condition: 'Sustained ICP ≥ 22 mmHg for > 5 minutes', action: 'Check transducer level at tragus and waveform. Inspect patient immediately (pupils, motor exam, vent dyssynchrony, fever, bladder distension).' },
        { step: 'Step 2 (Tier 0)', condition: 'Optimize Universal Baseline Measures', action: 'HOB ≥ 30°, head midline, loosen neck ties/C-collar, treat fever, deepen analgosedation (Propofol/Fentanyl), ensure normocapnia (PaCO₂ 35–45 mmHg) & euvolemia.' },
        { step: 'Step 3 (Tier 1)', condition: 'ICP Remains ≥ 22 mmHg', action: 'Bolus 3% NaCl 250 mL IV (over 15–30m) OR 20% Mannitol 0.5–1 g/kg IV. Open EVD to drain CSF (5–10 mL aliquots or continuous at 10–15 cmH₂O).' },
        { step: 'Step 4 (Tier 2)', condition: 'Refractory ICP or Acute Pupil Dilation', action: 'Bolus 23.4% NaCl 30 mL IV (over 10m) + STAT NCCT Head to rule out expanding hematoma/hydrocephalus + short-term hyperventilation (PaCO₂ 28–32 mmHg bridge) ± NMB trial.' },
        { step: 'Step 5 (Tier 3)', condition: 'Medically Refractory ICP', action: 'Pentobarbital coma (cEEG burst suppression) OR Surgical Decompressive Craniectomy (frame expected survival vs. severe disability trade-off with family per RESCUEicp).' }
      ]
    },
    protocols: [
      {
        heading: 'Monro-Kellie Doctrine & Compartment Interventions',
        bullets: [
          'Fixed cranial vault contains brain parenchyma (~80%), CSF (~10%), and blood (~10%). Rate of volume rise matters more than absolute volume.',
          'CSF drainage (EVD) → lowers CSF volume; Osmotherapy (HTS/Mannitol) → draws parenchymal water; Hyperventilation → reduces CBV via vasoconstriction (transient, risk of ischemia); Barbiturates/Sedation → lowers CMRO₂ & coupled CBF; Craniectomy → expands cranial vault.'
        ]
      },
      {
        heading: 'Hyperosmolar Therapy Comparison',
        bullets: [
          '3% Hypertonic Saline (HTS): 250 mL bolus over 15–30 min or continuous infusion (30–100 mL/hr per sliding scale). Preferred in hypotension/hypovolemia or AKI. Monitor Na⁺ q4–6h; hold if Na⁺ > 155–160 mmol/L.',
          '23.4% NaCl ("Bullet"): 30 mL IV over 10 min via central line (emergent peripheral allowed in active herniation crisis while securing central access).',
          '20% Mannitol: 0.5–1.0 g/kg IV bolus (max 150 g) via inline filter. Peak 1h, duration 4–6h. Causes osmotic diuresis — replace urine output 1:1 with 0.9% NaCl. Hold if Posm > 320 mOsm/kg or Osmolal Gap > 20.'
        ]
      }
    ],
    differentials: [
      { condition: 'Uncal (Lateral Transtentorial) Herniation', features: 'Ipsilateral fixed dilated pupil (CN III), contralateral (or ipsilateral Kernohan notch) hemiparesis, rapid GCS drop', action: 'STAT 23.4% or 3% HTS / Mannitol, brief hyperventilation, STAT NCCT + Neurosurgery' },
      { condition: 'Central Transtentorial Herniation', features: 'Bilateral miosis → mid-position fixed pupils, Cheyne-Stokes → apneustic breathing, decorticate → decerebrate posturing', action: 'Tier 1–2 osmotherapy, airway protection, STAT NCCT Head' },
      { condition: 'Tonsillar (Foramen Magnum) Herniation', features: 'Occipital headache, neck stiffness, downbeat nystagmus, Cushing triad, sudden respiratory arrest & flaccid quadriplegia', action: 'Immediate intubation, osmotherapy, emergent posterior fossa decompression / EVD' },
      { condition: 'Obstructive Hydrocephalus / CVT', features: 'Enlarged temporal horns/ventricles (4th ventricle compression) or bilateral hemorrhagic venous infarcts', action: 'Emergent EVD for hydrocephalus; CTV/MRV + systemic anticoagulation for CVT' }
    ],
    evidence: [
      { trial: 'BTF Severe TBI Guidelines (4th Ed.)', citation: 'Carney et al., Neurosurgery 2017', finding: 'Sets ICP treatment threshold at 22 mmHg (above which mortality rises) and recommends targeting CPP 60–70 mmHg.' },
      { trial: 'NCS Hyperosmolar Therapy Guidelines', citation: 'Cook et al., Neurocrit Care 2020', finding: 'Suggests hypertonic saline over mannitol for initial ICP management in ICH, TBI, and AIS due to sustained ICP reduction and lower AKI risk.' },
      { trial: 'RESCUEicp Trial', citation: 'Hutchinson et al., NEJM 2016', finding: 'Decompressive craniectomy for refractory ICP (>25 mmHg) in TBI significantly reduced mortality (26.9% vs. 48.9% at 6 mo) but increased vegetative state and severe disability — must be framed as life-saving rescue during family counseling.' }
    ],
    relatedCalculators: ['cpp_osm', 'drugs', 'gcs_four']
  },

  {
    id: 'ch4-ais',
    number: 4,
    domain: 'cerebrovascular',
    title: 'Acute Ischemic Stroke (AIS) & Hyperacute Tenecteplase Protocol',
    shortTitle: 'Acute Ischemic Stroke',
    subtitle: 'Code Stroke, TNK (0.25 mg/kg) administration & calculator, EVT & post-reperfusion BP',
    statShortcut: true,
    statBadge: 'CODE STROKE',
    hasTnkModule: true,
    summary: 'Time is brain (~1.9 million neurons lost per minute in LVO). Rapid triage for IV Thrombolysis (Tenecteplase 0.25 mg/kg preferred single bolus within 4.5h) and Endovascular Thrombectomy (up to 24h, including large-core strokes) saves ischemic penumbra. Strict post-reperfusion BP stewardship prevents hemorrhagic transformation and hypoperfusion.',
    keyTargets: [
      'Door-to-CT < 20–25 min',
      'Door-to-Needle < 45 min',
      'Pre-IVT BP < 185/110 mmHg',
      'Post-IVT BP < 180/105 × 24h',
      'Post-EVT SBP 120–150 (NEVER < 120)'
    ],
    criticalAlerts: [
      {
        title: 'TENECTEPLASE (TNK) SAFETY: AIS Dose is 0.25 mg/kg (MAX 25 mg) — NOT ACS Dose!',
        text: 'Never use the STEMI/ACS 0.5 mg/kg (max 50 mg) dosing table! AIS TNK dose is strictly 0.25 mg/kg (max 25 mg = 5.0 mL at 5 mg/mL) given as a single 5–10 sec IV bolus via a 0.9% NaCl-flushed line (strictly INCOMPATIBLE with Dextrose/D5W).'
      },
      {
        title: 'POST-EVT BP WARNING: Avoid Intensive Lowering (SBP < 120 mmHg)',
        text: 'Per ENCHANTED-2, OPTIMAL-BP, and BEST-II trials, lowering SBP < 120 mmHg after successful mechanical thrombectomy causes hypoperfusion, neurological deterioration, and worse functional outcomes. Target SBP 120–150 mmHg.'
      }
    ],
    checklist: [
      { phase: '0–10 min (Arrival)', action: 'Establish exact Last Known Well (LKW — for wake-up stroke, time last seen normal before sleep). Check ABCs, STAT capillary glucose (rule out < {{3.3 mmol/L|60 mg/dL}}), place 18G IV in AC fossa, draw CBC/Coags/Type & Screen, score NIHSS.', goal: 'Verify LKW, exclude hypoglycemia mimic, prepare CTA access' },
      { phase: '0–20 min (Imaging)', action: 'STAT Non-Contrast Head CT (exclude ICH, score ASPECTS) + CTA Head & Neck (identify LVO: ICA, M1, proximal M2, Basilar) ± CT Perfusion (for 4.5–24h mismatch).', goal: 'Door-to-imaging < 20–25 min' },
      { phase: '0–45 min (IV Thrombolysis)', action: 'If LKW < 4.5h and no contraindications: ensure BP < 185/110 mmHg (Labetalol/Nicardipine), flush line with 0.9% NaCl, administer Tenecteplase 0.25 mg/kg IV single bolus over 5–10 sec (max 25 mg) [or Alteplase 0.9 mg/kg, max 90 mg].', goal: 'Door-to-needle < 45 min; do NOT wait for CTA to start IVT if eligible' },
      { phase: '0–60 min (EVT Activation)', action: 'If CTA demonstrates LVO (0–6h, or 6–24h with DAWN/DEFUSE-3 mismatch, or large core ASPECTS 3–5 per SELECT-2): activate Interventional Neuroradiology STAT. Do NOT delay EVT waiting for IVT response.', goal: 'Door-to-groin puncture < 60 min' },
      { phase: 'Post-Reperfusion (24h)', action: 'Neuro & BP checks q15m × 2h → q30m × 6h → q1h × 16h. Maintain BP < 180/105 (post-EVT SBP 120–150). NO antiplatelets/anticoagulants/chemical DVT ppx × 24h; avoid NGT/Foley/central lines if possible; repeat NCCT at 24h.', goal: 'Prevent symptomatic hemorrhagic transformation' },
      { phase: 'Malignant MCA Watch', action: 'For large MCA infarct (> 50% territory or DWI > 145 mL), monitor closely for malignant edema over 24–72h; early Neurosurgery consult for decompressive hemicraniectomy (< 48h).', goal: 'Reduce malignant MCA mortality from 71% to 22%' }
    ],
    flowchart: {
      title: 'Hyperacute Ischemic Stroke Reperfusion Algorithm',
      steps: [
        { step: 'Step 1', condition: 'Acute Focal Neurological Deficit (LKW < 24h)', action: 'Activate Code Stroke → STAT Capillary Glucose + Baseline NIHSS + 18G IV + STAT NCCT Head + CTA Head/Neck (± CTP).' },
        { step: 'Step 2', condition: 'Does NCCT Show Intracranial Hemorrhage?', action: 'YES → Switch immediately to Spontaneous ICH Protocol (Chapter 5). NO → Screen IVT & EVT eligibility.' },
        { step: 'Step 3', condition: 'LKW < 4.5 Hours & No IVT Contraindications?', action: 'Ensure BP < 185/110 mmHg → Give IV Tenecteplase 0.25 mg/kg (max 25 mg) single bolus over 5–10s via NS-flushed line (use TNK Calculator tab).' },
        { step: 'Step 4', condition: 'CTA Shows Large Vessel Occlusion (ICA, M1, Proximal M2, Basilar)?', action: 'YES (0–6h, 6–24h with mismatch, or large core ASPECTS 3–5) → STAT transfer to Angio Suite for Endovascular Thrombectomy (EVT).' },
        { step: 'Step 5', condition: 'Post-Reperfusion vs. Non-Reperfused BP Goals', action: 'Post-IVT: BP < 180/105 × 24h. Post-EVT: SBP 120–150 mmHg (AVOID < 120 mmHg). Non-reperfused: Permissive HTN up to 220/120 mmHg × 24–48h + Aspirin + High-intensity Statin.' }
      ]
    },
    protocols: [
      {
        heading: 'Tenecteplase (TNK) Preparation & Administration Protocol (AIS)',
        bullets: [
          'Target Dose: 0.25 mg/kg IV single bolus over 5–10 seconds; HARD MAXIMUM 25 mg (5.0 mL at 5 mg/mL).',
          'Standard Weight-Tiered Dosing (5 mg/mL concentration): < 60 kg → 15 mg (3.0 mL) [or exact 0.25 mg/kg per local protocol for very low weight]; 60–69.9 kg → 17.5 mg (3.5 mL); 70–79.9 kg → 20.0 mg (4.0 mL); 80–89.9 kg → 22.5 mg (4.5 mL); ≥ 90 kg → 25.0 mg (5.0 mL).',
          'Reconstitution: Add 10 mL Sterile Water for Injection to a 50 mg vial (or 5 mL SWFI to a 25 mg stroke-specific vial) → final concentration 5 mg/mL. Gently swirl to dissolve — DO NOT SHAKE (prevents foaming/protein denaturation).',
          'Line Compatibility: STRICTLY INCOMPATIBLE with Dextrose (D5W) — precipitates immediately. Flush dedicated IV line with 0.9% Normal Saline BEFORE and AFTER the 5–10 sec push.',
          'Waste Safety: Immediately discard unused volume from a 50 mg vial so it cannot be inadvertently re-administered (never give ACS/STEMI 0.5 mg/kg dose).'
        ]
      },
      {
        heading: 'Key IV Thrombolysis Contraindications to Screen',
        bullets: [
          'Absolute: Acute ICH on CT, prior history of ICH, suspected SAH, ischemic stroke or severe head trauma or intracranial/intraspinal surgery within 3 months, GI/GU hemorrhage within 21 days, intra-axial neoplasm, aortic arch dissection, infective endocarditis.',
          'Coagulopathy/Labs: Platelets < 100 × 10⁹/L, INR > 1.7, aPTT > 40 s, therapeutic LMWH within 24h, DOAC (Apixaban/Rivaroxaban/Dabigatran) within 48h (unless normal specific assay or Idarucizumab reversal for Dabigatran per protocol). Note: Do NOT delay IVT waiting for coags/platelets if no clinical suspicion of coagulopathy or anticoagulant use.',
          'Relative / Caution: BP persistently > 185/110 despite IV antihypertensives, glucose < {{2.8 mmol/L|50 mg/dL}} or > {{22.2 mmol/L|400 mg/dL}}, major surgery within 14 days, arterial puncture at non-compressible site within 7 days.'
        ]
      },
      {
        heading: 'Post-Thrombolysis Hemorrhage & Orolingual Angioedema Management',
        bullets: [
          'Suspected Symptomatic ICH (new severe headache, nausea/vomiting, acute HTN, NIHSS drop ≥ 4): Stop infusion if ongoing (rtPA), STAT NCCT Head, draw CBC/coags/fibrinogen/Type & Cross, target SBP < 140–160 mmHg, administer Cryoprecipitate 10 units IV (recheck fibrinogen; re-dose if < {{1.5–2.0 g/L|150–200 mg/dL}}), ± Tranexamic acid 10–15 mg/kg IV (max 1–2 g) if cryo delayed/unavailable, STAT Neurosurgery consult.',
          'Orolingual Angioedema (higher risk with ACE inhibitors): Assess airway early (low threshold for awake fiberoptic intubation if tongue base/larynx involved). Give IV Methylprednisolone 125 mg + Diphenhydramine 50 mg + Famotidine 20 mg ± IM/nebulized Epinephrine.'
        ]
      },
      {
        heading: 'Cerebellar Stroke & Posterior Fossa Swelling',
        bullets: [
          'Monitor closely for brainstem compression or 4th ventricle obliteration / obstructive hydrocephalus (drowsiness, CN VI/VII palsy, Babinski, impaired upgaze) peaking at days 2–5.',
          'Urgent suboccipital decompressive craniectomy ± EVD is life-saving if symptomatic brainstem compression or hydrocephalus develops.'
        ]
      }
    ],
    differentials: [
      { condition: 'Hypoglycemia', features: 'Acute focal hemiparesis/aphasia, diaphoresis, insulin/sulfonylurea history', action: 'Capillary glucose < {{3.3 mmol/L|60 mg/dL}}; reverses rapidly with D50W IV' },
      { condition: 'Post-Ictal Todd Paresis', features: 'Focal weakness/aphasia following unwitnessed seizure; resolves over hours', action: 'No LVO on CTA; EEG shows post-ictal slowing' },
      { condition: 'Hemiplegic / Complex Migraine', features: 'Gradual spreading sensory/visual aura, headache history, normal NCCT/CTA/CTP', action: 'Normal diffusion-weighted MRI rules out infarction' },
      { condition: 'Functional / Conversion Weakness', features: 'Non-anatomical deficit, Hoover sign positive, normal gaze & reflexes', action: 'Detailed exam & normal neuroimaging (MRI DWI)' }
    ],
    evidence: [
      { trial: 'AcT Trial & 2026 AHA/ASA AIS Guidelines', citation: 'Menon et al., Lancet 2022; AHA/ASA 2026', finding: 'Tenecteplase 0.25 mg/kg single IV bolus is non-inferior to Alteplase 0.9 mg/kg with faster workflow and superior ease of inter-facility/EVT transfer.' },
      { trial: 'DAWN & DEFUSE-3 Trials', citation: 'Nogueira / Albers et al., NEJM 2018', finding: 'Extended mechanical thrombectomy window for anterior circulation LVO up to 16–24 hours from LKW using clinical-core or perfusion mismatch.' },
      { trial: 'SELECT-2, ANGEL-ASPECT & RESCUE-Japan LIMIT', citation: 'NEJM 2022–2023', finding: 'Endovascular thrombectomy significantly improves functional outcomes even in large ischemic core strokes (ASPECTS 3–5, core 50–100 mL).' },
      { trial: 'ENCHANTED-2, OPTIMAL-BP & BEST-II', citation: 'Lancet 2022; JAMA 2023', finding: 'Intensive BP lowering (SBP < 120 mmHg) after successful EVT worsens functional disability and causes neurological deterioration.' },
      { trial: 'DECIMAL / DESTINY / HAMLET Pooled Analysis', citation: 'Vahedi et al., Lancet Neurol 2007', finding: 'Decompressive hemicraniectomy within 48h for malignant MCA infarction (age ≤ 60) reduces mortality from 71% to 22% (NNT = 2).' }
    ],
    relatedCalculators: ['tnk', 'nihss', 'drugs']
  },

  {
    id: 'ch5-ich',
    number: 5,
    domain: 'cerebrovascular',
    title: 'Spontaneous Intracerebral Hemorrhage (ICH)',
    shortTitle: 'Intracerebral Hemorrhage',
    subtitle: 'Rapid SBP control (130–150), anticoagulation reversal & early surgical triage',
    statShortcut: true,
    statBadge: 'ICH REVERSAL',
    summary: 'Spontaneous ICH carries a 30–50% 30-day mortality, with early hematoma expansion occurring in up to 38% within the first hours. Bundle-of-care management combines immediate anticoagulation reversal, smooth SBP control (130–150 mmHg), and prompt neurosurgical screening (cerebellar > 3 cm or early lobar MIPS).',
    keyTargets: [
      'SBP 130–150 mmHg (Avoid < 120)',
      'INR < 1.3–1.4 within 30 min',
      'Platelets > 100 × 10⁹/L if surgery',
      'Glucose {{7.8–10.0 mmol/L|140–180 mg/dL}}',
      'Normothermia (< 37.5°C)'
    ],
    criticalAlerts: [
      {
        title: 'DO NOT Transfuse Platelets for Antiplatelet-Associated Spontaneous ICH',
        text: 'Per the PATCH trial, platelet transfusion in non-surgical spontaneous ICH on aspirin/clopidogrel INCREASES mortality and disability. Reserve platelet transfusion only for severe thrombocytopenia or emergency neurosurgical intervention.'
      },
      {
        title: 'Avoid Overshoot Hypotension (SBP < 120 mmHg)',
        text: 'Per ATACH-2, ultra-aggressive SBP reduction (< 120 mmHg) increases acute kidney injury and ischemic complications without functional benefit. Target smooth titration to SBP 130–150 mmHg.'
      }
    ],
    checklist: [
      { phase: 'Primary CABs & Imaging', action: 'Protect airway (intubate if GCS ≤ 8); review STAT NCCT Head; calculate hematoma volume (ABC/2) and ICH Score (0–6); obtain CTA Head/Neck to detect Spot Sign, AVM, or aneurysm.', goal: 'Quantify severity & identify active expansion/vascular source' },
      { phase: 'Smooth BP Lowering', action: 'Start IV Nicardipine (5–15 mg/hr) or Clevidipine (1–21 mg/hr) immediately; place radial arterial line; target SBP 130–150 mmHg within 1h while avoiding drops > 60 mmHg or SBP < 120.', goal: 'Prevent early hematoma expansion' },
      { phase: 'STAT Coagulopathy Reversal', action: 'Warfarin: 4F-PCC 25–50 U/kg + Vit K 10 mg IV. Dabigatran: Idarucizumab 5 g IV. Apixaban/Rivaroxaban/Edoxaban: consider 4F-PCC 50 U/kg (per local protocol). Heparin: Protamine.', goal: 'Achieve hemostasis / INR < 1.3 within 30 minutes' },
      { phase: 'Neurosurgical Triage', action: 'STAT Neurosurgery consult for: (1) Cerebellar ICH > 3 cm, brainstem compression, or hydrocephalus; (2) IVH/hydrocephalus needing EVD; (3) Lobar ICH (30–80 mL) eligible for early Minimally Invasive Parafascicular Surgery (< 24h per ENRICH).', goal: 'Prevent brainstem herniation & improve lobar outcomes' },
      { phase: 'ICU Supportive Bundle', action: 'Repeat NCCT at 6h & 24h (or sooner if neuro decline). No prophylactic AEDs (treat clinical/EEG seizures only). Mechanical SCDs on admission; start chemical DVT ppx after 24–48h once CT stability confirmed.', goal: 'Prevent secondary complications & rebleeding' }
    ],
    flowchart: {
      title: 'Spontaneous ICH Emergency Triage & Bundle Algorithm',
      steps: [
        { step: 'Step 1', condition: 'NCCT Confirms Spontaneous ICH', action: 'Calculate ICH Volume (ABC/2) & ICH Score (avoid early self-fulfilling nihilism). Obtain STAT CTA Head/Neck for Spot Sign / AVM / Aneurysm.' },
        { step: 'Step 2', condition: 'Immediate Smooth BP Lowering', action: 'Start Nicardipine (5–15 mg/hr) or Clevidipine infusion → Target SBP 130–150 mmHg (AVOID < 120 mmHg). Place arterial line.' },
        { step: 'Step 3', condition: 'Active Anticoagulant Use?', action: 'Warfarin → 4F-PCC (25–50 U/kg) + Vit K 10 mg IV. Dabigatran → Idarucizumab 5 g IV. Factor Xa inhibitor → consider 4F-PCC 50 U/kg (per local protocol). UFH → Protamine. (NO routine platelets for antiplatelets!)' },
        { step: 'Step 4', condition: 'Surgical / EVD Indications?', action: 'Cerebellar > 3 cm or brainstem compression → STAT open evacuation. Hydrocephalus/IVH → STAT EVD. Lobar 30–80 mL (< 24h) → Consult for early minimally invasive evacuation (ENRICH).' }
      ]
    },
    protocols: [
      {
        heading: 'Etiologic Workup & Imaging Clues',
        bullets: [
          'Deep hemorrhage (basal ganglia, thalamus, pons, cerebellum) + HTN history → Hypertensive arteriolosclerosis.',
          'Superficial lobar hemorrhage in older adults (> 60y) → Cerebral Amyloid Angiopathy (order MRI SWI/GRE for cortical microbleeds; avoid long-term anticoagulation).',
          'Young patient (< 45–50y), lobar location, or atypical calcifications/vessels → Obtain CTA/MRA and Digital Subtraction Angiography (DSA) to exclude AVM, dural AVF, or cavernous malformation.',
          'CTA Spot Sign (bright contrast extravasation within clot) → Strong predictor of active bleeding and rapid expansion; mandates tight SBP control and early repeat CT.'
        ]
      }
    ],
    differentials: [
      { condition: 'CTA Spot Sign (Active Expansion)', features: 'Foci of contrast extravasation inside hematoma on CTA', action: 'Aggressive smooth BP control (130–150 mmHg), rapid reversal, early 6h repeat NCCT' },
      { condition: 'Arteriovenous Malformation (AVM)', features: 'Lobar/atypical ICH in patient < 45–50y, prominent draining veins on CTA', action: 'STAT Digital Subtraction Angiography (DSA) + Neurovascular consult' },
      { condition: 'Cerebral Amyloid Angiopathy (CAA)', features: 'Recurrent superficial lobar bleeds in elderly, lobar microbleeds/superficial siderosis on SWI', action: 'Strict BP control; avoid long-term anticoagulation/antiplatelets when possible' },
      { condition: 'Hemorrhagic Venous Infarct (CVT)', features: 'Bilateral/parasagittal lobar hemorrhage crossing arterial territories, headache, seizures', action: 'STAT CTV/MRV; systemic therapeutic anticoagulation (heparin) despite hemorrhage' }
    ],
    evidence: [
      { trial: 'INTERACT-2 & ATACH-2 Trials', citation: 'NEJM 2013 & 2016', finding: 'Rapid SBP lowering to 130–150 mmHg is safe and reduces hematoma expansion; ATACH-2 proved targeting < 120 mmHg increases renal adverse events without clinical benefit.' },
      { trial: 'ENRICH Trial', citation: 'Pradilla et al., NEJM 2024', finding: 'Early minimally invasive trans-sulcal parafascicular hematoma evacuation within 24 hours significantly improved 180-day functional outcomes (utility-weighted mRS) and reduced ICU LOS specifically in LOBAR ICH.' },
      { trial: 'PATCH Trial', citation: 'Baharoglu et al., Lancet 2016', finding: 'Platelet transfusion in antiplatelet-associated spontaneous ICH increased death or dependence (OR 2.05) and is contraindicated outside neurosurgical necessity.' },
      { trial: 'MISTIE III & STICH II', citation: 'Lancet 2013 & 2019', finding: 'Routine early open craniotomy for supratentorial ICH did not improve overall outcomes; MISTIE III showed safe clot reduction with minimally invasive catheter lysis when residual clot < 15 mL achieved.' }
    ],
    relatedCalculators: ['ich', 'drugs', 'gcs_four']
  },

  {
    id: 'ch6-asah',
    number: 6,
    domain: 'cerebrovascular',
    title: 'Aneurysmal Subarachnoid Hemorrhage (aSAH)',
    shortTitle: 'Subarachnoid Hemorrhage',
    subtitle: 'Rebleed prevention, early securing (<24h), Nimodipine & DCI/vasospasm management',
    statShortcut: false,
    summary: 'Aneurysmal SAH presents with sudden thunderclap headache and risks catastrophic early rebleeding (first 24–72h), acute hydrocephalus, and Delayed Cerebral Ischemia (DCI, peak days 3–14). Secure the aneurysm within 24 hours, give oral Nimodipine for 21 days, and maintain strict euvolemia.',
    keyTargets: [
      'Pre-Securing SBP < 160 mmHg',
      'Secure Aneurysm < 24h',
      'Nimodipine 60 mg q4h × 21d',
      'Strict Euvolemia (0.9% NaCl)',
      'DCI Rescue: Induced HTN (MAP > 100)'
    ],
    criticalAlerts: [
      {
        title: 'PROPHYLACTIC "TRIPLE-H" (Hypervolemia/Hemodilution) IS OBSOLETE & HARMFUL',
        text: 'Per AHA/ASA 2023 aSAH Guidelines, prophylactic hypervolemia increases pulmonary edema, heart failure, and mortality without preventing DCI. Maintain strict EUVOLEMIA and reserve INDUCED HYPERTENSION strictly for symptomatic DCI after aneurysm securing.'
      },
      {
        title: 'EVD Caution Before Aneurysm Securing',
        text: 'Avoid excessive rapid CSF drainage prior to aneurysm obliteration (typically set EVD pop-off at 15–20 cmH₂O above tragus) because abrupt transmural pressure shifts can precipitate aneurysmal re-rupture.'
      }
    ],
    checklist: [
      { phase: 'Diagnosis & Grading', action: 'Confirm SAH on STAT NCCT (>98% sensitive <6h; if negative & high suspicion → LP for xanthochromia). Grade Hunt & Hess (1–5), WFNS (1–5), and Modified Fisher (0–4). Obtain STAT CTA / DSA.', goal: 'Confirm aneurysmal source & stratify vasospasm risk' },
      { phase: 'Pre-Securing Rebleed Prevention', action: 'Target SBP < 160 mmHg via Nicardipine drip; place arterial line; quiet room, analgesia (minimize sedation), stool softeners, anti-emetics; reverse any coagulopathy; hold chemical DVT ppx until secured.', goal: 'Prevent fatal aneurysmal re-rupture' },
      { phase: 'Hydrocephalus / EVD', action: 'Emergent EVD placement for symptomatic acute hydrocephalus or GCS ≤ 8; keep EVD leveled at 15–20 cmH₂O until aneurysm secured.', goal: 'Relieve obstructive hydrocephalus safely' },
      { phase: 'Early Securing (< 24h)', action: 'Coordinate Neurovascular / Neurosurgery team for endovascular coiling (preferred when equally amenable per ISAT) or surgical clipping within 24 hours.', goal: 'Eliminate rebleeding risk & allow safe DCI therapy' },
      { phase: 'DCI Prophylaxis (Days 1–21)', action: 'Start enteral Nimodipine 60 mg PO/NGT q4h × 21 days (split to 30 mg q2h if BP drops). Maintain strict euvolemia (0.9% NaCl), normal Na⁺ (135–145 mmol/L; watch for CSW/SIADH), and normothermia.', goal: 'Prevent microvascular ischemia & improve functional outcome' },
      { phase: 'DCI Surveillance (Days 3–14)', action: 'Hourly neuro exams + daily TCD monitoring (MCA MFV & Lindegaard Ratio). For new focal deficit or GCS drop: rule out hydrocephalus/rebleed/seizure → initiate Norepinephrine induced HTN (target SBP 160–180 / MAP 100–115) + CTA/DSA for intra-arterial vasodilator/angioplasty.', goal: 'Reverse Delayed Cerebral Ischemia before infarction' }
    ],
    flowchart: {
      title: 'Aneurysmal SAH Acute Triage & Vasospasm/DCI Pathway',
      steps: [
        { step: 'Step 1', condition: 'Thunderclap Headache / NCCT Confirms SAH (or +LP Xanthochromia)', action: 'Grade Hunt & Hess, WFNS, Modified Fisher. Obtain STAT CTA Head/Neck and Digital Subtraction Angiography (DSA).' },
        { step: 'Step 2', condition: 'Pre-Securing Stabilization', action: 'Target SBP < 160 mmHg (Nicardipine). Place EVD (set 15–20 cmH₂O) if symptomatic hydrocephalus or GCS ≤ 8. Reverse anticoagulants.' },
        { step: 'Step 3', condition: 'Aneurysm Obliteration (< 24 Hours)', action: 'Perform Endovascular Coiling or Surgical Clipping within 24h. Post-securing: start chemical DVT ppx (24h post-op) and liberalize BP.' },
        { step: 'Step 4', condition: 'Days 1–21 Prophylaxis & Daily Surveillance', action: 'Nimodipine 60 mg PO/NG q4h × 21d + strict euvolemia (0.9% NaCl) + daily TCD (MCA MFV > 120 cm/s or Lindegaard Ratio > 3 flags vasospasm).' },
        { step: 'Step 5', condition: 'Symptomatic DCI (New Focal Deficit / GCS Drop, Days 3–14)?', action: 'Exclude hydrocephalus/rebleed/seizure → Induce Hypertension with Norepinephrine (titrate stepwise until deficit reverses, MAP 100–115) + CTA/DSA for intra-arterial verapamil/milrinone or balloon angioplasty.' }
      ]
    },
    protocols: [
      {
        heading: 'Hyponatremia in aSAH: Cerebral Salt Wasting (CSW) vs. SIADH',
        bullets: [
          'NEVER fluid-restrict an aSAH patient! Fluid restriction causes hypovolemia and triggers catastrophic DCI/vasospasm.',
          'Treat hyponatremia (Na⁺ < 135 mmol/L) with isotonic saline (0.9% NaCl), oral salt tablets, 3% NaCl infusion if severe/symptomatic, and consider Fludrocortisone 0.1–0.3 mg/day for refractory CSW.'
        ]
      },
      {
        heading: 'Angiogram-Negative Perimesencephalic SAH (PM-SAH)',
        bullets: [
          'Blood strictly anterior to midbrain/interpeduncular cistern without frank IVH or lateral Sylvian extension, plus negative high-quality DSA.',
          'Manage as aSAH until DSA is negative; once confirmed PM-SAH, prognosis is excellent with minimal rebleed/vasospasm risk and earlier step-down.'
        ]
      }
    ],
    differentials: [
      { condition: 'Aneurysmal Rebleeding', features: 'Sudden headache surge, abrupt GCS collapse, new blown pupil, sudden bloody EVD spike', action: 'STAT NCCT Head, strict SBP < 140–160, expedite emergent coiling/clipping' },
      { condition: 'Acute Obstructive Hydrocephalus', features: 'Progressive lethargy, impaired upgaze (Parinaud), enlarged temporal horns on CT', action: 'STAT EVD insertion (set 15–20 cmH₂O pre-securing)' },
      { condition: 'Delayed Cerebral Ischemia (DCI)', features: 'New focal weakness/aphasia or GCS drop days 3–14; TCD MCA MFV > 120 cm/s or Lindegaard > 3', action: 'Induced HTN (Norepinephrine) + CTA/DSA + IA vasodilator therapy' },
      { condition: 'RCVS / Perimesencephalic SAH / CVT', features: 'Recurrent thunderclap HA with "string-of-beads" CTA (RCVS); focal midbrain cistern blood & negative DSA (PM-SAH)', action: 'Stop vasoactive/serotonergic agents & give Verapamil (RCVS); CTV/MRV for CVT' }
    ],
    evidence: [
      { trial: 'ISAT Trial', citation: 'Molyneux et al., Lancet 2002', finding: 'Endovascular coiling of ruptured aneurysms amenable to both modalities achieved superior 1-year disability-free survival (23.5% vs. 30.6% death/dependency) compared to clipping.' },
      { trial: 'AHA/ASA aSAH Guidelines', citation: 'Hoh et al., Stroke 2023', finding: 'Enteral Nimodipine (60 mg q4h × 21d) is Class 1A recommended to improve neurologic outcomes; prophylactic hypervolemia (Triple-H) is harmful and replaced by euvolemia + reactive induced hypertension.' }
    ],
    relatedCalculators: ['asah', 'tcd', 'drugs']
  },

  {
    id: 'ch7-se',
    number: 7,
    domain: 'seizures_coma',
    title: 'Status Epilepticus (SE) & Continuous EEG',
    shortTitle: 'Status Epilepticus',
    subtitle: 'Timed 4-stage escalation (0–5–20–40 min), ESETT dosing & refractory anesthetics',
    statShortcut: true,
    statBadge: 'STATUS EPIL.',
    summary: 'Status Epilepticus is continuous seizure activity ≥ 5 min (T1) or recurrent seizures without baseline recovery; beyond 30 min (T2), irreversible neuronal damage accelerates. Underdosing first-line benzodiazepines is the #1 preventable resident error. Refractory SE (> 40 min) requires intubation, cEEG, and continuous anesthetic infusions.',
    keyTargets: [
      'Stage 2 BZD at 5 min (Full Dose!)',
      'Stage 3 IV AED by 20 min',
      'Stage 4 Anesthetic + cEEG by 40 min',
      'Burst Suppression × 24–48h (RSE)'
    ],
    criticalAlerts: [
      {
        title: 'DO NOT UNDERDOSE FIRST-LINE BENZODIAZEPINES',
        text: 'Give full-dose IV Lorazepam 0.1 mg/kg (4 mg IV push over 2 min) OR IM Midazolam 10 mg (> 40 kg) if no IV access. Repeat IV Lorazepam 4 mg once after 5 min if seizing persists. Subtherapeutic doses prolong status and drive GABA receptor internalization.'
      },
      {
        title: 'Always Rule Out Non-Convulsive Status Epilepticus (NCSE)',
        text: '20–50% of patients whose clinical convulsions stop remain in electrographic status epilepticus. If mental status does not return toward baseline within 20–30 min, order STAT continuous EEG.'
      }
    ],
    checklist: [
      { phase: 'Stage 1 (0–5 min): Stabilize', action: 'Note exact seizure onset time. Support ABCs/O₂, place 2 IVs, check STAT capillary glucose (if < {{3.3 mmol/L|60 mg/dL}} → Thiamine 100–500 mg IV + 50 mL D50W). Send CBC, CMP, Mg, Ca, Phos, AED levels, tox, ABG, lactate.', goal: 'Stabilize & reverse metabolic precipitants' },
      { phase: 'Stage 2 (5–20 min): First-Line BZD', action: 'Lorazepam 4 mg IV (0.1 mg/kg, max 4 mg) over 2 min [may repeat ×1 at 5 min] OR Midazolam 10 mg IM (if no IV) OR Diazepam 10 mg IV.', goal: 'Rapidly terminate convulsive activity' },
      { phase: 'Stage 3 (20–40 min): Second-Line AED', action: 'Choose ONE full IV load (ESETT equivalent efficacy ~50%): Levetiracetam 60 mg/kg (max 4.5 g) OR Valproate 40 mg/kg (max 3 g — avoid in pregnancy/liver/mitochondrial disease) OR Fosphenytoin 20 mg PE/kg (max 1.5 g PE — cardiac monitor).', goal: 'Achieve sustained non-sedating seizure control' },
      { phase: 'Stage 4 (> 40 min): Refractory SE', action: 'Intubate airway; start continuous anesthetic: Midazolam (0.2 mg/kg load → 0.05–2 mg/kg/hr) OR Propofol (1–2 mg/kg load → 2–10 mg/kg/hr [max ~50 mcg/kg/min to avoid PRIS]) OR Pentobarbital (10 mg/kg load → 1–3 mg/kg/hr). Hook up STAT cEEG.', goal: 'Seizure suppression or cEEG burst suppression × 24–48h' },
      { phase: 'Super-Refractory SE (> 24h)', action: 'Add adjunctive NMDA antagonist Ketamine (1–2 mg/kg IV load [max 5 mg/kg] → 0.5–5 mg/kg/hr, max 10 mg/kg/hr) alongside GABAergic anesthetic; investigate autoimmune/NORSE etiology (LP, MRI, autoimmune antibodies, pulse steroids + IVIg/PLEX).', goal: 'Overcome GABA-A downregulation & treat underlying cause' }
    ],
    flowchart: {
      title: 'Status Epilepticus Timed Escalation Algorithm',
      steps: [
        { step: '0–5 min (Stage 1)', condition: 'Seizure Onset / Stabilization', action: 'ABCs, O₂, cardiac monitor, 2 IV lines, STAT glucose (Thiamine + D50W if < {{3.3 mmol/L|60 mg/dL}}), draw labs/AED levels.' },
        { step: '5–20 min (Stage 2)', condition: 'Seizure ≥ 5 min (Early SE)', action: 'FULL-DOSE Benzodiazepine: Lorazepam 4 mg IV over 2 min (repeat ×1 at 5 min) OR Midazolam 10 mg IM (no IV).' },
        { step: '20–40 min (Stage 3)', condition: 'Established SE (BZD-Refractory)', action: 'Infuse ONE second-line IV AED: Levetiracetam 60 mg/kg (max 4.5 g) OR Valproate 40 mg/kg (max 3 g) OR Fosphenytoin 20 mg PE/kg (max 1.5 g PE).' },
        { step: '> 40 min (Stage 4)', condition: 'Refractory SE (RSE)', action: 'Intubate + STAT cEEG + Continuous Anesthetic: Midazolam (0.2–2 mg/kg/hr) OR Propofol (2–10 mg/kg/hr) OR Pentobarbital → Target cEEG burst suppression 24–48h.' },
        { step: '> 24h (SRSE)', condition: 'Super-Refractory SE', action: 'Add Ketamine infusion (1–2 mg/kg load → 0.5–5 mg/kg/hr); work up NORSE/autoimmune encephalitis (MRI, LP, immunotherapy).' }
      ]
    },
    protocols: [
      {
        heading: 'Indications for Continuous EEG (cEEG) in NICU',
        bullets: [
          'Recent clinical seizure/SE without return to baseline consciousness within 20–30 min.',
          'Unexplained coma or fluctuating mental status in at-risk brain injury (aSAH, TBI, ICH, post-ROSC, encephalitis, brain tumor).',
          'Subtle motor phenomena (nystagmus, eyelid twitching, facial/limb myoclonus, unexplained gaze deviation).',
          'Titration of continuous anesthetic infusions (burst suppression) or paralytic administration preventing clinical exam.'
        ]
      },
      {
        heading: 'Ketamine Protocol Pearl for Super-Refractory SE',
        bullets: [
          'Prolonged SE downregulates GABA-A receptors and upregulates excitatory NMDA receptors, creating resistance to benzodiazepines/propofol.',
          'Ketamine dosing: Load 1–2 mg/kg IV (capped at 100 kg dosing weight, may repeat to max 5 mg/kg total load), then 0.5–5 mg/kg/hr (max 10 mg/kg/hr) under cEEG and telemetry. Hemodynamically favorable (avoids hypotension); avoid in acute unstable coronary ischemia.'
        ]
      }
    ],
    differentials: [
      { condition: 'Psychogenic Non-Epileptic Seizures (PNES)', features: 'Forcefully closed eyes resisting opening, side-to-side head shaking, pelvic thrusting, waxing-waning course, normal EEG', action: 'Video cEEG confirmation; avoid unnecessary intubation & toxic anesthetic loads' },
      { condition: 'Non-Convulsive Status Epilepticus (NCSE)', features: 'Coma/delirium with subtle ocular twitching, nystagmus, automatisms, or zero motor signs', action: 'STAT cEEG; escalate through AEDs (avoid aggressive anesthetics in focal NCSE when possible)' },
      { condition: 'NORSE / FIRES / Autoimmune Encephalitis', features: 'New-onset refractory SE in previously healthy patient often post-febrile prodrome (anti-NMDAR, LGI1, etc.)', action: 'MRI, LP, serum/CSF autoimmune panel; early pulse Methylprednisolone + IVIg/PLEX ± Anakinra/Tocilizumab' },
      { condition: 'Severe Toxic-Metabolic Trigger', features: 'Severe hyponatremia (< 115–120 mmol/L), hypoglycemia, cefepime neurotoxicity, INH/alcohol withdrawal', action: 'Targeted correction (e.g., 3% NaCl for hyponatremic seizures; Pyridoxine for INH; stop Cefepime)' }
    ],
    evidence: [
      { trial: 'ESETT Trial', citation: 'Kapur et al., NEJM 2019', finding: 'Levetiracetam (60 mg/kg), Valproate (40 mg/kg), and Fosphenytoin (20 mg PE/kg) showed equivalent ~50% seizure cessation and comparable safety as second-line agents in BZD-refractory SE.' },
      { trial: 'RAMPART Trial', citation: 'Silbergleit et al., NEJM 2012', finding: 'Pre-hospital IM Midazolam (10 mg) was at least as effective and faster to deliver than IV Lorazepam (4 mg) when IV access was not yet established.' }
    ],
    relatedCalculators: ['drugs', 'gcs_four']
  },

  {
    id: 'ch8-coma',
    number: 8,
    domain: 'seizures_coma',
    title: 'Coma & Altered Mental Status (ENLS Coma)',
    shortTitle: 'Coma & Altered Mentation',
    subtitle: 'Systematic brainstem localization, FOUR score & structural vs. metabolic triage',
    statShortcut: false,
    summary: 'Coma reflects dysfunction of EITHER bilateral cerebral hemispheres OR the brainstem Ascending Reticular Activating System (ARAS). A rapid, systematic brainstem reflex examination separates focal structural emergencies (herniation, basilar occlusion) from diffuse toxic-metabolic states and NCSE.',
    keyTargets: [
      'STAT Glucose < {{3.3 mmol/L|60 mg/dL}} → D50W',
      'Use FOUR Score in intubated pts',
      'NPi > 3.0 normal (< 3.0 abnormal)',
      'Clear C-spine before Doll\'s Eyes'
    ],
    criticalAlerts: [
      {
        title: 'NEVER Perform Oculocephalic ("Doll\'s Eyes") Reflex Without C-Spine Clearance',
        text: 'In trauma or uncleared cervical spine, omit oculocephalic head turning and perform Oculovestibular (Cold Caloric) testing after verifying intact tympanic membranes.'
      },
      {
        title: 'Don\'t Miss Locked-In Syndrome or Basilar Artery Occlusion!',
        text: 'Always check vertical eye movements and blinking to command in quadriplegic "comatose" patients. Coma with cranial nerve palsies and quadriparesis warrants STAT CTA Head/Neck to rule out acute basilar artery thrombosis (EVT-treatable!).'
      }
    ],
    checklist: [
      { phase: 'Stabilization & Reversals', action: 'Assess airway protection (intubate if GCS ≤ 8); STAT capillary glucose, SpO₂, BP, core temp. If unknown etiology: Thiamine 500 mg IV + D50W 50 mL (if glucose low/unknown) + Naloxone 0.4–2 mg IV.', goal: 'Reverse immediate life-threatening metabolic/toxic causes' },
      { phase: 'Brainstem Reflex Exam', action: 'Test systematically: Pupillary light (CN II/III, NPi), Corneal (CN V/VII), Oculocephalic (CN III/VI/VIII — C-spine clear!) or Cold Calorics (50 mL ice water), Gag (CN IX/X), Cough (CN X).', goal: 'Localize brainstem vs. bihemispheric dysfunction' },
      { phase: 'Motor & Respiratory Pattern', action: 'Assess response to central noxious stimulus (purposeful vs. decorticate [above red nucleus] vs. decerebrate [midbrain/pons] vs. flaccid) and breathing pattern (Cheyne-Stokes, apneustic, ataxic).', goal: 'Score FOUR Score (0–16) & detect herniation progression' },
      { phase: 'Emergent Neuroimaging', action: 'Obtain STAT NCCT Head; add CTA Head/Neck if brainstem signs, focal deficit, or sudden coma (rule out basilar artery occlusion).', goal: 'Identify surgical mass, ICH, hydrocephalus, or LVO' },
      { phase: 'Lab & EEG Workup', action: 'Send CBC, CMP, ABG, lactate, ammonia, TSH, cortisol, troponin, serum/urine tox, blood cultures. If NCCT negative and coma unexplained → STAT cEEG (rule out NCSE) ± LP (rule out CNS infection).', goal: 'Establish definitive diagnosis in non-structural coma' }
    ],
    flowchart: {
      title: 'Systematic Approach to the Unresponsive Patient in NICU',
      steps: [
        { step: 'Step 1', condition: 'Patient Unresponsive / Comatose', action: 'Secure CABs (intubate if GCS ≤ 8) + STAT Capillary Glucose + Core Temp + empiric Thiamine/D50W/Naloxone as indicated.' },
        { step: 'Step 2', condition: 'Systematic Brainstem & Motor Exam (FOUR Score)', action: 'Evaluate Pupils (size, symmetry, NPi), Corneals, Gaze/Calorics, Gag/Cough, Motor response, and check vertical gaze (rule out Locked-In).' },
        { step: 'Step 3', condition: 'Asymmetric, Focal, or Absent Brainstem Reflexes?', action: 'YES → STAT NCCT Head + CTA Head/Neck (rule out uncal herniation, ICH, pontine bleed, basilar artery occlusion).' },
        { step: 'Step 4', condition: 'Symmetric / Non-Focal Exam & Negative NCCT?', action: 'Check ABG, electrolytes (Na⁺/Ca²⁺), ammonia, TSH, cortisol, tox screen, sedative clearance (TOF), STAT cEEG (rule out NCSE), and LP if febrile/meningismus.' }
      ]
    },
    protocols: [
      {
        heading: 'Pupillary Clues in Coma',
        bullets: [
          'Unilateral fixed dilated pupil (> 5 mm, NPi = 0): Ipsilateral CN III compression → Uncal herniation or PComm aneurysm rupture.',
          'Pinpoint reactive pupils (< 2 mm): Pontine hemorrhage/ischemia OR opioid overdose / cholinergic toxicity.',
          'Mid-position (4–6 mm) fixed pupils: Midbrain / central transtentorial lesion.',
          'Bilateral fixed dilated pupils: Severe diffuse anoxia, hypothermia, or anticholinergic/sympathomimetic toxicity (exclude topical mydriatics!).',
          'Symmetric sluggish/reactive pupils with preserved eye movements: Classic toxic-metabolic encephalopathy.'
        ]
      }
    ],
    differentials: [
      { condition: 'Basilar Artery Occlusion', features: 'Sudden coma, quadriplegia, skew deviation/CN palsies, pinpoint pupils or locked-in state', action: 'STAT CTA Head/Neck → Emergent Endovascular Thrombectomy (EVT)' },
      { condition: 'Pontine Hemorrhage', features: 'Pinpoint reactive pupils, absent horizontal gaze/calorics, ocular bobbing, quadriparesis, hyperthermia', action: 'STAT NCCT Head, BP control, airway protection' },
      { condition: 'Toxic-Metabolic Encephalopathy', features: 'Symmetric sluggish pupils, asterixis/myoclonus, preserved brainstem reflexes, abnormal labs', action: 'Correct Na⁺/Ca²⁺/glucose, lactulose/rifaximin for hyperammonemia, specific antidotes' },
      { condition: 'Locked-In Syndrome (Coma Mimic)', features: 'Ventral pontine lesion; quadriplegia & aphonia with PRESERVED consciousness and vertical eye movements/blinking', action: 'Test blinking/vertical gaze to command; STAT MRI Brain + CTA' }
    ],
    evidence: [
      { trial: 'AAN Disorders of Consciousness Guidelines', citation: 'Giacino et al., Neurology 2018', finding: 'Recommends standardized validated behavioral rating scales (FOUR Score, CRS-R) over GCS alone and cautions against premature neuroprognostication.' },
      { trial: 'FOUR Score Validation Study', citation: 'Wijdicks et al., Ann Neurol 2005', finding: 'Evaluates Eye, Motor, Brainstem, and Respiration (0–16); outperforms GCS in intubated ICU patients and detects early brainstem herniation and locked-in syndrome.' }
    ],
    relatedCalculators: ['gcs_four', 'cpp_osm']
  },

  {
    id: 'ch9-tbi',
    number: 9,
    domain: 'trauma_postarrest',
    title: 'Traumatic Brain Injury (TBI)',
    shortTitle: 'Traumatic Brain Injury',
    subtitle: 'BTF resuscitation targets, surgical mass cutoffs, 7-day Keppra & CRASH-3',
    statShortcut: false,
    summary: 'Severe TBI (GCS ≤ 8) care follows Brain Trauma Foundation (BTF) guidelines to prevent secondary ischemic injury from hypotension and hypoxia. Maintain age-stratified SBP targets, normoxia, CPP 60–70 mmHg, and prompt surgical evacuation of space-occupying hematomas.',
    keyTargets: [
      'SBP ≥ 100 (50–69y) / ≥ 110 (15–49 or ≥ 70y)',
      'ICP < 22 mmHg | CPP 60–70 mmHg',
      'SpO₂ ≥ 94% | PaCO₂ 35–45 mmHg',
      'Levetiracetam × 7 days ONLY',
      'Platelets > 100 × 10⁹/L | INR < 1.4'
    ],
    criticalAlerts: [
      {
        title: 'CORTICOSTEROIDS ARE STRONGLY CONTRAINDICATED IN TBI',
        text: 'Per the CRASH-1 trial (Lancet 2004), high-dose corticosteroids significantly INCREASE 14-day mortality (21.1% vs. 17.9%) in acute TBI. Never administer steroids for traumatic cerebral edema.'
      },
      {
        title: 'Avoid Hypotonic Fluids & Prophylactic Hypothermia',
        text: 'Use isotonic crystalloids (0.9% NaCl) only; avoid hypotonic fluids/D5W which worsen edema. Per the POLAR trial, early prophylactic hypothermia does not improve outcomes and increases infections.'
      }
    ],
    checklist: [
      { phase: 'Primary Trauma & C-Spine', action: 'Maintain rigid cervical collar until clinical/CT clearance. Intubate if GCS ≤ 8. Document post-resuscitation GCS/FOUR and pupils BEFORE paralytics/sedation.', goal: 'Protect airway & cervical spine; capture true baseline' },
      { phase: 'Hemodynamic & O₂ Targets', action: 'Infuse 0.9% NaCl (avoid hypotonic fluids) + Norepinephrine to maintain SBP ≥ 100 (age 50–69) or ≥ 110 (age 15–49 or ≥ 70). Target PaO₂ ≥ 80 mmHg (SpO₂ ≥ 94%) and PaCO₂ 35–45 mmHg.', goal: 'Eliminate hypotension/hypoxia (double TBI mortality)' },
      { phase: 'STAT CT & Surgical Triage', action: 'Obtain NCCT Head + CT C-Spine. STAT Neurosurgery for: EDH > 30 mL (or thickness > 15 mm / shift > 5 mm), SDH thickness > 10 mm or shift > 5 mm or GCS drop ≥ 2, or posterior fossa mass effect.', goal: 'Emergent evacuation of surgical lesions' },
      { phase: 'ICP Monitoring & Reversal', action: 'Insert ICP monitor/EVD if GCS 3–8 + abnormal CT (or normal CT + ≥ 2 of: age > 40, SBP < 90, motor posturing). Reverse anticoagulants immediately (target INR < 1.4, Plt > 100 × 10⁹/L, Hgb > {{70–90 g/L|7–9 g/dL}}).', goal: 'Maintain ICP < 22 mmHg & CPP 60–70 mmHg' },
      { phase: 'Seizure Prophylaxis & TXA', action: 'Start Levetiracetam 500–1000 mg IV q12h for 7 DAYS ONLY (stop at Day 7 if no seizures). Consider TXA 1 g IV load + 1 g over 8h within 3h of injury for mild-to-moderate TBI (GCS 9–15, CRASH-3).', goal: 'Prevent early post-traumatic seizures & reduce head-injury death' }
    ],
    flowchart: {
      title: 'Severe TBI Resuscitation & Neurosurgical Triage Algorithm',
      steps: [
        { step: 'Step 1', condition: 'Severe TBI Presentation (GCS ≤ 8)', action: 'C-spine immobilization + ICP-safe RSI intubation + isotonic 0.9% NaCl resuscitation + age-stratified SBP target (≥ 100–110 mmHg).' },
        { step: 'Step 2', condition: 'STAT NCCT Head + CT C-Spine', action: 'Identify EDH, SDH, contusions, traumatic SAH, midline shift, basal cistern effacement. Reverse any coagulopathy STAT.' },
        { step: 'Step 3', condition: 'Surgical Mass Lesion Present?', action: 'EDH > 30 mL / > 15 mm OR SDH > 10 mm / shift > 5 mm OR GCS drop ≥ 2 → STAT Emergent Craniotomy / Evacuation.' },
        { step: 'Step 4', condition: 'Non-Surgical CT + GCS ≤ 8', action: 'Place ICP Monitor / EVD (± PbtO₂ monitor). Target ICP < 22, CPP 60–70, PbtO₂ > 20 mmHg. Start 7-day Levetiracetam prophylaxis (NO steroids!).' }
      ]
    },
    protocols: [
      {
        heading: 'BTF Surgical Evacuation Thresholds at a Glance',
        bullets: [
          'Epidural Hematoma (EDH): Volume > 30 mL regardless of GCS, OR thickness > 15 mm, OR midline shift > 5 mm.',
          'Acute Subdural Hematoma (SDH): Thickness > 10 mm OR midline shift > 5 mm regardless of GCS; OR GCS drop ≥ 2 points / asymmetric pupils / ICP > 20 mmHg.',
          'Parenchymal Contusions: Frontal/temporal contusion > 20 mL with shift ≥ 5 mm or cisternal compression (GCS 6–8), OR any lesion > 50 mL.'
        ]
      }
    ],
    differentials: [
      { condition: 'Epidural Hematoma (EDH)', features: 'Biconvex/lenticular hyperdensity, respects suture lines (middle meningeal artery), classic "lucid interval"', action: 'Emergent craniotomy if > 30 mL, > 15 mm, or shift > 5 mm' },
      { condition: 'Subdural Hematoma (SDH)', features: 'Crescentic hyperdensity crossing suture lines (bridging veins), often severe underlying parenchymal injury', action: 'Emergent evacuation if thickness > 10 mm, shift > 5 mm, or GCS drop ≥ 2' },
      { condition: 'Diffuse Axonal Injury (DAI)', features: 'Profound coma out of proportion to initial NCCT; punctate microhemorrhages at gray-white junction/corpus callosum/brainstem on MRI SWI', action: 'Non-surgical; multimodal ICP/PbtO₂ monitoring & supportive neuro-ICU care' },
      { condition: 'Traumatic SAH & Carotid/Vertebral Dissection', features: 'Sulcal blood or unexplained focal deficit/Horner syndrome after high-energy neck trauma', action: 'CTA Head/Neck (Denver criteria) to screen for blunt cerebrovascular injury (BCVI)' }
    ],
    evidence: [
      { trial: 'CRASH-1 Trial', citation: 'Roberts et al., Lancet 2004', finding: 'High-dose methylprednisolone significantly increased 14-day mortality (21.1% vs. 17.9%) in acute TBI — corticosteroids are contraindicated.' },
      { trial: 'CRASH-3 Trial', citation: 'Lancet 2019', finding: 'Tranexamic acid (1 g IV bolus + 1 g over 8h) given within 3 hours of injury significantly reduced head-injury deaths in mild-to-moderate TBI (GCS 9–15).' },
      { trial: 'POLAR Trial', citation: 'Cooper et al., JAMA 2018', finding: 'Early sustained prophylactic hypothermia (33°C) did not improve 6-month neurological outcomes in severe TBI and increased pneumonia rates.' }
    ],
    relatedCalculators: ['gcs_four', 'cpp_osm', 'drugs']
  },

  {
    id: 'ch10-sci',
    number: 10,
    domain: 'trauma_postarrest',
    title: 'Traumatic Spinal Cord Injury (SCI) & Acute Cord Compression',
    shortTitle: 'Spinal Cord Injury',
    subtitle: 'MAP 85–90 × 7d, neurogenic vs. spinal shock & emergent cord compression',
    statShortcut: false,
    summary: 'Acute spinal cord injury causes secondary vascular ischemia and loss of sympathetic tone in cervical/high-thoracic lesions (T6 and above), producing neurogenic shock. Maintaining MAP 85–90 mmHg for 7 days and early surgical decompression preserve spinal cord perfusion.',
    keyTargets: [
      'MAP 85–90 mmHg × 7 Days',
      'Spinal Immobilization / Log-Roll',
      'Full ASIA Motor/Sensory Exam',
      'No High-Dose Steroids (Traumatic SCI)',
      'DVT Ppx within 48–72h'
    ],
    criticalAlerts: [
      {
        title: 'NO High-Dose Methylprednisolone in Acute Traumatic SCI',
        text: 'Per AANS/CNS guidelines re-evaluating NASCIS II/III, high-dose methylprednisolone is NOT recommended for acute traumatic SCI due to high rates of sepsis, pneumonia, and GI bleeding without consistent long-term motor benefit. (Contrast: high-dose IV Dexamethasone IS indicated for neoplastic cord compression!)'
      },
      {
        title: 'High Cervical Lesions (C3–C5): Watch Diaphragm & Phrenic Nerve',
        text: 'Monitor serial VC/NIF closely in cervical SCI; diaphragmatic fatigue can cause sudden respiratory arrest. Avoid Succinylcholine > 48h post-SCI.'
      }
    ],
    checklist: [
      { phase: 'Immobilization & Airway', action: 'Maintain rigid cervical collar and strict log-roll precautions until stability confirmed. Assess respiratory mechanics (C3–C5 phrenic nerve risk; serial VC/NIF).', goal: 'Prevent secondary mechanical cord injury & respiratory arrest' },
      { phase: 'MAP Augmentation (7 Days)', action: 'Place radial arterial line; resuscitate with isotonic crystalloids; start Norepinephrine (preferred for alpha + beta-1 support in bradycardia) to maintain MAP 85–90 mmHg × 7 days.', goal: 'Preserve spinal cord perfusion & limit secondary ischemia' },
      { phase: 'ASIA Exam & Localization', action: 'Perform complete ASIA motor/sensory exam (C2–S4/5), sensory level, perianal sensation, rectal tone, and bulbocavernosus reflex to establish Neurological Level of Injury (NLI).', goal: 'Establish accurate baseline & track progression' },
      { phase: 'STAT Spine Imaging', action: 'Obtain urgent MRI Spine (gold standard for cord edema, hematoma, ligamentous injury, abscess, metastasis) ± CT Spine for bony architecture.', goal: 'Guide urgent decompression & stabilization' },
      { phase: 'Non-Traumatic Etiologies', action: 'Neoplastic cord compression → STAT Dexamethasone 10–20 mg IV + Spine/Rad-Onc consult. Spinal epidural abscess → Vancomycin + Cefepime + STAT surgery. Epidural hematoma → STAT anticoagulation reversal + surgery.', goal: 'Targeted emergent rescue for non-traumatic compression' }
    ],
    flowchart: {
      title: 'Acute Spinal Cord Injury & Neurogenic Shock Algorithm',
      steps: [
        { step: 'Step 1', condition: 'Acute Trauma / Motor-Sensory Level / Saddle Anesthesia', action: 'Enforce full spinal motion restriction (rigid C-collar + log-roll). Assess airway/ventilation (especially C3–C5).' },
        { step: 'Step 2', condition: 'Hypotension (SBP < 90) + Bradycardia (HR < 60) + Warm Skin?', action: 'Neurogenic Shock (lesion ≥ T6): Give isotonic crystalloid bolus + start Norepinephrine infusion targeting MAP 85–90 mmHg (+ Atropine if symptomatic bradycardia).' },
        { step: 'Step 3', condition: 'Baseline ASIA Exam & STAT Imaging', action: 'Document complete ASIA motor/sensory exam + rectal tone. Obtain STAT MRI Spine (+ CT Spine for trauma).' },
        { step: 'Step 4', condition: 'Cord Compression / Instability Identified?', action: 'STAT Spine Surgery consult for early decompression/stabilization. Maintain MAP 85–90 mmHg × 7 days; initiate DVT prophylaxis within 48–72h. (No steroids for traumatic SCI; Dexamethasone 10–20 mg IV if neoplastic.)' }
      ]
    },
    protocols: [
      {
        heading: 'Three Critical Syndromes Residents Must Distinguish',
        bullets: [
          'Neurogenic Shock: Hemodynamic phenomenon (lesions ≥ T6) from unopposed vagal tone → Hypotension + Bradycardia + Warm dry skin. Treat with fluids + Norepinephrine (± Phenylephrine/Dopamine/Atropine).',
          'Spinal Shock: Neurologic phenomenon → transient flaccid paralysis and loss of all reflexes below the level of injury; resolves over days–weeks (return of bulbocavernosus reflex marks resolution).',
          'Autonomic Dysreflexia: Medical emergency in lesions ≥ T6 → noxious stimulus below lesion (full bladder, impacted bowel) triggers massive sympathetic surge → Severe HTN + pounding headache + bradycardia + flushing above lesion. Action: Sit patient upright IMMEDIATELY, loosen clothing, check/flush Foley or disimpact bowel, give rapid-acting antihypertensive (Nitropaste/Hydralazine/Nicardipine) if SBP remains dangerous.'
        ]
      }
    ],
    differentials: [
      { condition: 'Neurogenic vs. Hemorrhagic Shock', features: 'Neurogenic = hypotension + bradycardia + warm extremities; Hemorrhagic = hypotension + tachycardia + cool clammy skin', action: 'Always exclude occult thoracic/abdominal/pelvic bleeding in trauma before attributing shock solely to SCI' },
      { condition: 'Malignant Epidural Cord Compression', features: 'Known cancer, severe progressive back pain, symmetric leg weakness, sensory level, bowel/bladder dysfunction', action: 'STAT Dexamethasone 10–20 mg IV, urgent MRI whole spine, Spine Surgery & Radiation Oncology' },
      { condition: 'Spinal Epidural Abscess (SEA)', features: 'Back pain, fever, focal percussion tenderness, elevated ESR/CRP, IVDU/bacteremia risk', action: 'STAT MRI Spine with contrast, empiric Vancomycin + Cefepime, urgent surgical decompression' },
      { condition: 'Spinal Epidural Hematoma', features: 'Sudden knife-like back pain, rapid paraplegia post-anticoagulation, LP, or epidural catheter', action: 'STAT MRI Spine, immediate anticoagulation reversal, emergent surgical evacuation' }
    ],
    evidence: [
      { trial: 'AANS/CNS Acute Cervical SCI Guidelines', citation: 'Walters et al., Neurosurgery 2013', finding: 'Recommends maintaining MAP 85–90 mmHg for the first 7 days post-SCI to optimize cord perfusion; advises AGAINST high-dose methylprednisolone due to infection/sepsis harm.' }
    ],
    relatedCalculators: ['nm_resp', 'drugs']
  },

  {
    id: 'ch11-rosc',
    number: 11,
    domain: 'trauma_postarrest',
    title: 'Hypoxic-Ischemic Brain Injury & Post-Cardiac Arrest (Post-ROSC)',
    shortTitle: 'Post-ROSC & TTM',
    subtitle: 'Fever prevention, shivering ladder & ≥72h multimodal prognostication (ERC-ESICM 2025)',
    statShortcut: false,
    summary: 'Comatose post-ROSC survivors suffer ischemia-reperfusion brain injury. ERC-ESICM 2025 advises active fever prevention (≤ 37.5°C) for 36–72 hours, not routine hypothermia. In TTM-2, cooling to 33°C gave no better outcome than fever prevention. Formal neuroprognostication must ALWAYS be multimodal and delayed until ≥ 72 hours post-ROSC (and after sedative washout/normothermia).',
    keyTargets: [
      'Temp ≤ 37.5°C × 36–72h',
      'No active rewarming at 32–36°C',
      'MAP > 60–65 mmHg',
      'PaO₂ 75–100 | PaCO₂ 35–45 mmHg',
      'Prognosticate ONLY ≥ 72h Post-ROSC'
    ],
    criticalAlerts: [
      {
        title: 'NEVER Prognosticate Before 72 Hours Post-ROSC & Normothermia',
        text: 'Residual sedation, paralytics, and hypothermia confound early clinical exams. Never recommend withdrawal of life-sustaining therapy based on a single test or prior to ≥ 72 hours post-ROSC (or ≥ 24h post-rewarming, whichever is later).'
      },
      {
        title: 'Watch Potassium Shifts During Cooling & Rewarming',
        text: 'If a patient is cooled or arrives cold: hypothermia drives intracellular K⁺ shift (hypokalemia); rewarming causes K⁺ efflux and dangerous hyperkalemia! Avoid aggressive K⁺ repletion just prior to rewarming and check K⁺ q6h.'
      }
    ],
    checklist: [
      { phase: 'Immediate Post-ROSC', action: 'Obtain 12-lead ECG. Activate Cath Lab if ST elevation or high suspicion of coronary occlusion; otherwise angiography can be delayed. STAT NCCT Head (exclude primary ICH/SAH), consider whole-body CT for a non-coronary cause, and arterial/central access. Avoid dextrose-containing maintenance IVF unless hypoglycemic.', goal: 'Identify reversible cardiac/neurologic cause of arrest' },
      { phase: 'Temperature Control', action: 'Actively prevent fever: keep core temperature ≤ 37.5°C for 36–72h while comatose, with a feedback cooling device if needed. No routine hypothermia. Do not actively rewarm mild hypothermia (32–36°C). No routine prehospital cold IV fluid boluses.', goal: 'Eliminate fever-driven secondary neuronal death' },
      { phase: 'Shivering Ladder (BSAS)', action: 'Monitor Bedside Shivering Assessment Scale: Step 1 Acetaminophen 650 mg q4–6h + skin counter-warming (towels/gloves); Step 2 Buspirone 30 mg q8h + IV Magnesium (target 1.2–1.6 mmol/L); Step 3 Dexmedetomidine/Propofol/Fentanyl/Meperidine; Step 4 NMB only as a last resort, not routinely (Cisatracurium, check TOF).', goal: 'Prevent shivering-induced metabolic surge & hyperthermia' },
      { phase: 'Ventilation & Hemodynamics', action: 'Avoid hyperoxia (titrate FiO₂ to PaO₂ 75–100 mmHg / SpO₂ 94–98%) and hypocapnia (PaCO₂ 35–45 mmHg). Maintain MAP > 60–65 mmHg (individualise higher if chronic hypertension or poor perfusion) with Norepinephrine (± Dobutamine for post-arrest myocardial stunning).', goal: 'Optimize cerebral O₂ delivery without reperfusion toxicity' },
      { phase: 'cEEG & Myoclonus', action: 'Apply cEEG within 2–4h to detect non-convulsive seizures or post-anoxic status myoclonus (note exact onset time from ROSC; treat electrographic seizures with Levetiracetam or Valproate first, alongside sedatives). No seizure prophylaxis. If myoclonus with a benign EEG background, consider a wake-up trial days after arrest.', goal: 'Detect & treat post-anoxic seizures' },
      { phase: 'Multimodal Prognostication (≥ 72h)', action: 'At ≥ 72h post-ROSC, if not awake and GCS motor < 6 (2021 used ≤ 3), off sedatives/NMBs and normothermic: integrate (1) Pupillary/corneal exam (NPi), (2) cEEG pattern (Highly Malignant vs. Benign), (3) Bilateral median nerve SSEP (N20), (4) Serum NSE at 48h and/or 72h (> 60 mcg/L, ensure no hemolysis), (5) status myoclonus ≤ 72h, (6) MRI DWI/CT gray-white loss. Repeat CT at 72–96h if the first was normal.', goal: 'Accurate, ethical, multimodal prognostication (≥ 2 concordant poor indicators)' }
    ],
    flowchart: {
      title: 'Post-ROSC Neuro-ICU & Multimodal Prognostication Pathway',
      steps: [
        { step: 'Step 1', condition: 'Comatose Patient Post-ROSC', action: '12-lead ECG (PCI if STEMI) + STAT NCCT Head (rule out ICH/SAH) + start fever prevention (≤ 37.5°C).' },
        { step: 'Step 2', condition: '0–72 Hours Stabilization', action: 'MAP > 60–65, PaO₂ 75–100, PaCO₂ 35–45, glucose {{4.4–10.0 mmol/L|80–180 mg/dL}}, treat shivering via ladder, apply cEEG for seizures/myoclonus.' },
        { step: 'Step 3', condition: 'Fever Prevention', action: 'Keep ≤ 37.5°C for 36–72h while comatose. Do not actively rewarm mild hypothermia (32–36°C). If your unit did cool the patient, rewarm slowly and monitor K⁺ & hypotension.' },
        { step: 'Step 4', condition: '≥ 72 Hours Post-ROSC (Sedatives Cleared & Normothermic)', action: 'Awake/following? → Good prognosis. No brainstem reflexes at all? → Evaluate Brain Death (Ch 16). Not awake, GCS motor < 6? → Multimodal panel (Exam + SSEP N20 + cEEG + NSE + myoclonus + CT/MRI). ≥ 2 poor-outcome signs = poor outcome likely. Otherwise look for favourable signs; if unclear or conflicting = indeterminate, keep observing and re-evaluate.'
        },
        { step: 'Step 5', condition: 'Treatment Decisions', action: 'Decide on life-sustaining treatment separately from the neurological prognosis. Consider age, comorbidity, organ function and patient preferences; give the family time; consider organ donation.' }
      ]
    },
    protocols: [
      {
        heading: 'Poor-Outcome Signs (ERC-ESICM 2025: ≥ 2 Needed, Concluded at ≥ 72h)',
        bullets: [
          'Clinical Exam: Bilaterally absent pupillary light reflexes (NPi = 0) and corneal reflexes at ≥ 72h without residual sedation/paralytics.',
          'SSEP: Bilaterally absent cortical N20 waves at ≥ 24h (highly specific, robust to sedatives).',
          'cEEG: Highly malignant pattern at > 24h (suppressed background < 10 µV with/without continuous periodic discharges, or burst-suppression). Absent reactivity alone is not a poor-outcome sign.',
          'Status Myoclonus: Continuous, generalized, ≥ 30 min, within 72h of ROSC. Record EEG to look for a benign background.',
          'Biomarker & Imaging: Serum NSE > 60 mcg/L at 48h and/or 72h (verify non-hemolyzed specimen!) and diffuse anoxic injury on MRI DWI/ADC or marked loss of gray-white differentiation on CT.'
        ]
      },
      {
        heading: 'Favourable Signs (New in ERC-ESICM 2025)',
        bullets: [
          'GCS motor 4 or 5 at 72–96h.',
          'NSE < 17 mcg/L at 24–72h.',
          'Continuous EEG background without discharges within 72h.',
          'No diffusion restriction on MRI at days 2–7.',
          'If favourable and poor signs conflict, treat the outcome as uncertain and keep observing.'
        ]
      }
    ],
    differentials: [
      { condition: 'Residual Sedation / Hypothermia Clearance Delay', features: 'Absent motor/brainstem exam early post-ROSC after fentanyl/midazolam/propofol or renal/hepatic dysfunction', action: 'Allow washout (≥ 5 half-lives), verify TOF 4/4, delay prognostication ≥ 72h' },
      { condition: 'Post-Anoxic Status Epilepticus / Myoclonus', features: 'Continuous rhythmic myoclonus or electrographic seizures mimicking deep unresponsiveness', action: 'STAT cEEG; treat with Levetiracetam, Valproate, Propofol, or Clonazepam' },
      { condition: 'Primary Neurologic Arrest Precipitant', features: 'Catastrophic SAH, massive ICH, or basilar stroke causing secondary respiratory/cardiac arrest', action: 'STAT NCCT Head immediately post-ROSC; Neurosurgery consult' },
      { condition: 'False-Positive Elevated NSE', features: 'Elevated serum NSE without concordant exam/EEG/MRI findings', action: 'Check hemolysis index (RBCs release NSE) and screen for neuroendocrine/SCLC tumors' }
    ],
    evidence: [
      { trial: 'TTM-2 Trial', citation: 'Dankiewicz et al., NEJM 2021', finding: 'Targeted hypothermia (33°C) did not lower 6-month mortality (50% vs. 48%) or improve functional outcomes compared to targeted normothermia with active fever treatment (≤ 37.5°C).' },
      { trial: 'ERC-ESICM Post-Resuscitation Care Guidelines 2025', citation: 'Nolan et al., Intensive Care Med 2025;51:2213–2288', finding: 'Assess at ≥ 72h if not awake with GCS motor < 6 (was ≤ 3 in 2021). Poor outcome likely with ≥ 2 poor-outcome signs. Adds favourable signs and an explicit indeterminate group. Fever prevention ≤ 37.5°C for 36–72h; MAP > 60–65 mmHg.' }
    ],
    relatedCalculators: ['gcs_four']
  },

  {
    id: 'ch12-neuroinf',
    number: 12,
    domain: 'neuro_med_monitoring',
    title: 'Neuroinfectious Emergencies',
    shortTitle: 'Neuroinfections',
    subtitle: 'Empiric meningitis/encephalitis therapy, Dexamethasone timing & CSF patterns',
    statShortcut: false,
    summary: 'Acute bacterial meningitis and herpes simplex encephalitis (HSE) are rapidly fatal. Every hour of antibiotic delay increases mortality. Draw blood cultures and give IV Dexamethasone + empiric antimicrobials IMMEDIATELY — NEVER delay treatment while awaiting CT or Lumbar Puncture.',
    keyTargets: [
      'Antibiotics + Dex STAT (< 30–60 min)',
      'Dex 10 mg IV BEFORE/WITH 1st Abx',
      'Add Ampicillin if > 50y / Immunocomp.',
      'Add Acyclovir 10 mg/kg q8h if Encephalitis'
    ],
    criticalAlerts: [
      {
        title: 'NEVER DELAY ANTIBIOTICS FOR CT SCAN OR LUMBAR PUNCTURE',
        text: 'If Head CT is required prior to LP (focal deficit, new seizure, GCS < 10, papilledema, immunocompromised), draw blood cultures and administer Dexamethasone + empiric antibiotics IMMEDIATELY BEFORE transport to CT.'
      },
      {
        title: 'Dexamethasone Timing Matters',
        text: 'Administer Dexamethasone 10 mg IV (0.15 mg/kg) 15–20 minutes BEFORE or CONCURRENTLY with the first antibiotic dose to blunt bacteriolysis-induced meningeal inflammation (continue q6h × 4 days if S. pneumoniae confirmed).'
      }
    ],
    checklist: [
      { phase: 'Immediate Recognition', action: 'Evaluate for fever, headache, meningismus, altered mentation (classic triad present in < 50%!). Institute droplet precautions immediately for suspected N. meningitidis (24h of effective therapy).', goal: 'Early suspicion & staff safety' },
      { phase: 'Screen CT-Before-LP Criteria', action: 'Check for ANY of: focal neurologic deficit, new-onset seizure, GCS < 10, papilledema, immunocompromised state, or known CNS mass. If ANY present → draw blood cultures → give Dex + Abx → CT → LP.', goal: 'Prevent LP-induced herniation WITHOUT delaying antibiotics' },
      { phase: 'Empiric Community Meningitis', action: 'Dexamethasone 10 mg IV + Vancomycin 15–20 mg/kg IV q8–12h (load 25–30 mg/kg if severe) + Ceftriaxone 2 g IV q12h. ADD Ampicillin 2 g IV q4h if age > 50, immunocompromised, or pregnant (Listeria).', goal: 'Cover S. pneumoniae, N. meningitidis, H. influenzae & Listeria' },
      { phase: 'Post-Neurosurgery / EVD / Encephalitis', action: 'Healthcare-associated / post-op / EVD ventriculitis: Vancomycin + Cefepime 2 g IV q8h (or Meropenem 2 g IV q8h) for Pseudomonas/GNR. Suspected viral encephalitis (confusion, temporal signs, seizures): ADD Acyclovir 10 mg/kg IV q8h.', goal: 'Cover nosocomial pathogens & HSV-1 encephalitis' },
      { phase: 'Lumbar Puncture & CSF Panel', action: 'Measure opening pressure (lateral decubitus, legs straight). Send Tubes 1 & 4 cell count/diff, CSF protein & glucose (with paired serum glucose!), Gram stain, bacterial culture, BioFire ME PCR, HSV 1/2 PCR, ± Cryptococcal Ag / AFB / GeneXpert.', goal: 'Microbiologic confirmation & targeted de-escalation' }
    ],
    flowchart: {
      title: 'Emergency Triage for Suspected CNS Infection',
      steps: [
        { step: 'Step 1', condition: 'Suspected Meningitis / Encephalitis (Fever + Headache / Stiff Neck / AMS)', action: 'Establish IV access, draw 2 sets Blood Cultures, institute droplet precautions.' },
        { step: 'Step 2', condition: 'Any CT-Before-LP Indication? (Focal deficit, Seizure, GCS < 10, Papilledema, Immunocompromised)', action: 'NO → Immediate LP → Immediately give Dexamethasone 10 mg IV + Empiric Antibiotics. YES → Give Dexamethasone 10 mg IV + Empiric Antibiotics FIRST → STAT NCCT Head → LP if no mass effect.' },
        { step: 'Step 3', condition: 'Select Empiric Regimen', action: 'Community: Vancomycin + Ceftriaxone (+ Ampicillin if > 50y/immunocomp.). Post-Neurosurgery/EVD: Vancomycin + Cefepime or Meropenem.' },
        { step: 'Step 4', condition: 'Encephalopathy, Temporal Lobe Signs, Seizures, or CSF RBCs/Lymphs?', action: 'ADD IV Acyclovir 10 mg/kg q8h immediately for HSV Encephalitis (ensure good hydration to prevent crystal nephropathy) + MRI Brain.' }
      ]
    },
    protocols: [
      {
        heading: 'Classic CSF Pattern Quick-Guide',
        bullets: [
          'Bacterial Meningitis: High opening pressure, WBC > 1000 (PMNs > 80%), Protein > {{1.5 g/L|150 mg/dL}}, Glucose < {{2.2 mmol/L|40 mg/dL}} (CSF/Serum ratio < 0.4).',
          'Viral / HSV Encephalitis: WBC 50–500 (lymphocytes), elevated RBCs (hemorrhagic temporal necrosis in HSE), normal glucose, mildly elevated protein. MRI shows asymmetric medial temporal/insular FLAIR/DWI hyperintensity.',
          'TB / Fungal Meningitis: Subacute, cranial nerve palsies, WBC 100–500 (lymphocytes), very high protein (> {{2.0 g/L|200 mg/dL}}), markedly low glucose (< {{1.1 mmol/L|20 mg/dL}}). Send Cryptococcal Ag, AFB smear/culture, GeneXpert MTB/RIF.'
        ]
      }
    ],
    differentials: [
      { condition: 'Acute Bacterial Meningitis', features: 'Rapid fever/neck stiffness/AMS; CSF PMN > 1000, glucose < {{2.2 mmol/L|40 mg/dL}}', action: 'Dexamethasone + Vancomycin + Ceftriaxone (± Ampicillin)' },
      { condition: 'Herpes Simplex Encephalitis (HSE)', features: 'Fever, confusion, personality change, aphasia/seizures, temporal lobe edema/hemorrhage, CSF RBCs', action: 'IV Acyclovir 10 mg/kg q8h × 14–21d; CSF HSV-1/2 PCR; MRI Brain' },
      { condition: 'TB / Cryptococcal Meningitis', features: 'Subacute course, basilar meningitis with CN palsies, very low CSF glucose, high opening pressure', action: 'Crypto Ag (Amphotericin B + Flucytosine, therapeutic LPs for high OP); Anti-TB + steroids' },
      { condition: 'Brain Abscess', features: 'Ring-enhancing lesion with restricted diffusion on DWI, focal deficit, fever, headache', action: 'Vancomycin + Ceftriaxone/Cefepime + Metronidazole; Neurosurgery aspiration (avoid LP!)' }
    ],
    evidence: [
      { trial: 'European Dexamethasone in Bacterial Meningitis Trial', citation: 'de Gans & van de Beek, NEJM 2002', finding: 'Adjunctive Dexamethasone (10 mg IV q6h × 4d) started before or with the first antibiotic dose cut mortality in half (7% vs. 15%) and reduced severe neurological sequelae in pneumococcal meningitis.' },
      { trial: 'IDSA Bacterial Meningitis & Healthcare-Associated Ventriculitis Guidelines', citation: 'Tunkel et al., Clin Infect Dis 2004 & 2017', finding: 'Establishes Vancomycin + Ceftriaxone (+ Ampicillin if > 50y/immunocompromised) for community meningitis and Vancomycin + anti-pseudomonal beta-lactam for post-neurosurgical/EVD infections.' }
    ],
    relatedCalculators: ['drugs']
  },

  {
    id: 'ch13-neuromuscular',
    number: 13,
    domain: 'neuro_med_monitoring',
    title: 'Acute Non-Traumatic Weakness & Neuromuscular Emergencies',
    shortTitle: 'Neuromuscular Crisis',
    subtitle: '20/30/40 rule, GBS vs. Myasthenic Crisis, early airway protection & immunotherapy',
    statShortcut: true,
    statBadge: 'NM CRISIS',
    summary: 'Guillain-Barré Syndrome (GBS) and Myasthenia Gravis (MG) crisis cause insidious diaphragmatic failure. Pulse oximetry and ABGs stay deceptively NORMAL until sudden respiratory arrest! Track bedside Vital Capacity (VC), NIF, MEP, and Single-Breath Count every 2–4 hours.',
    keyTargets: [
      'Intubate if VC < 20 mL/kg',
      'Intubate if NIF worse than -30 cmH₂O',
      'Intubate if MEP < 40 cmH₂O',
      'Single-Breath Count < 20 = Danger',
      'GBS: IVIg or PLEX (NO Steroids!)'
    ],
    criticalAlerts: [
      {
        title: 'NEVER Give Succinylcholine — Lethal Hyperkalemic Arrest Risk!',
        text: 'Denervated or neuromuscular-junction-disrupted muscle upregulates extrajunctional ACh receptors. Succinylcholine triggers massive potassium efflux and cardiac arrest. Use Rocuronium (reduced dose in MG) or non-paralytic awake/sedated intubation.'
      },
      {
        title: 'DO NOT Wait for Hypoxemia or Hypercapnia on ABG to Intubate!',
        text: 'SpO₂ and PaCO₂ remain normal until diaphragmatic exhaustion occurs, followed by abrupt arrest. Intubate electively once 20/30/40 thresholds or bulbar failure appear. Also: DO NOT give steroids in GBS (ineffective).'
      }
    ],
    checklist: [
      { phase: 'Bedside Respiratory Screen (q2–4h)', action: 'Measure Vital Capacity (VC), Negative Inspiratory Force (NIF), MEP, and Single-Breath Count (count aloud 1–30 in one breath; × 100 mL ≈ estimated VC). Watch for poor lip seal in facial diplegia.', goal: 'Detect diaphragmatic fatigue early (20/30/40 Rule)' },
      { phase: 'Airway & Intubation Strategy', action: 'Electively intubate if VC < 20 mL/kg, NIF worse than -30 cmH₂O, MEP < 40 cmH₂O, Single-Breath Count < 20, rapid trend downward, or bulbar aspiration. BiPAP may bridge select MG crises (NO role in GBS!). AVOID Succinylcholine.', goal: 'Safe controlled intubation before arrest' },
      { phase: 'GBS Workup & Therapy', action: 'Confirm ascending weakness + areflexia; LP (cytoalbuminologic dissociation — may be normal in first 48h), NCS/EMG, MRI spine if sensory level. Treat with IVIg 0.4 g/kg/day × 5d OR PLEX (5 sessions qOD). NO corticosteroids!', goal: 'Hasten motor recovery & monitor dysautonomia' },
      { phase: 'MG Crisis Workup & Therapy', action: 'Identify & treat trigger (infection #1; eliminate offending drugs: aminoglycosides, fluoroquinolones, macrolides, Mg²⁺, beta-blockers). Start PLEX (faster onset) or IVIg 0.4 g/kg/d × 5d. HOLD Pyridostigmine (Mestinon) while intubated!', goal: 'Clear pathogenic antibodies & reduce airway secretions' },
      { phase: 'Autonomic & ICU Support', action: 'In GBS: expect labile BP/HR and arrhythmias — avoid overtreating BP spikes (use ultra-short agents) and prepare pacing if severe bradycardia/asystole. Start DVT ppx, neuropathic pain control (Gabapentin), and early PT/OT.', goal: 'Prevent dysautonomic arrest & ICU complications' }
    ],
    flowchart: {
      title: 'Neuromuscular Respiratory Failure Triage Algorithm',
      steps: [
        { step: 'Step 1', condition: 'Acute Ascending Flaccid Weakness OR Fatigable Bulbar/Ptosis Weakness', action: 'Initiate q2–4h serial bedside pulmonary mechanics: Vital Capacity (VC), NIF, MEP, Single-Breath Count, and cough/swallow check.' },
        { step: 'Step 2', condition: 'VC < 20 mL/kg OR NIF worse than -30 cmH₂O OR MEP < 40 OR Single-Breath Count < 20 OR Bulbar Failure?', action: 'YES → Elective Intubation in NICU (AVOID Succinylcholine!). In mild MG crisis without hypercapnia/aspiration, trial BiPAP briefly with close ICU monitoring (NEVER BiPAP in GBS).' },
        { step: 'Step 3', condition: 'Differentiate GBS vs. MG Crisis vs. Cord/Electrolyte', action: 'GBS (ascending, areflexia, LP ↑protein/normal WBC) → IVIg 0.4 g/kg/d × 5d OR PLEX (NO steroids!). MG Crisis (fatigable ptosis/bulbar, preserved reflexes) → PLEX or IVIg + HOLD Mestinon on vent + treat infection + review offending meds.' }
      ]
    },
    protocols: [
      {
        heading: 'Medications That Worsen Myasthenia Gravis (Avoid!)',
        bullets: [
          'Antibiotics: Aminoglycosides (Gentamicin), Fluoroquinolones (Ciprofloxacin/Levofloxacin), Macrolides (Azithromycin/Erythromycin), Telithromycin.',
          'Cardiovascular/Electrolytes: IV Magnesium Sulfate (potently blocks NMJ!), Beta-blockers, Procainamide, Quinidine.',
          'Other: High-dose corticosteroids can cause transient paradoxical worsening (days 5–10) — initiate only once airway is secure or alongside PLEX/IVIg. Restart Mestinon at ½ dose 1 day prior to extubation.'
        ]
      }
    ],
    differentials: [
      { condition: 'Guillain-Barré Syndrome (GBS)', features: 'Post-infectious ascending flaccid paralysis, areflexia, facial diplegia, autonomic instability, CSF ↑protein/normal WBC', action: 'IVIg 0.4 g/kg/d × 5d or PLEX; serial VC/NIF; NO steroids; telemetry for dysautonomia' },
      { condition: 'Myasthenic Crisis', features: 'Fatigable ptosis, diplopia, nasal/staccato speech, neck flexor weakness, preserved DTRs; triggered by infection/drugs', action: 'PLEX or IVIg; HOLD Mestinon while intubated; eliminate exacerbating drugs' },
      { condition: 'Cholinergic Crisis (Mestinon Overdose)', features: 'Weakness + fasciculations + SLUDGE (salivation, lacrimation, diaphoresis, miosis, bradycardia)', action: 'Hold Mestinon, support airway, Atropine for severe muscarinic toxicity' },
      { condition: 'Severe Electrolyte Paralysis / Myelitis', features: 'Acute flaccid weakness with K⁺ < 2.0 mmol/L (periodic paralysis) OR sensory level + bowel/bladder retention (cord)', action: 'STAT BMP/K⁺/ECG; STAT MRI Spine if any sensory level or sphincter involvement' }
    ],
    evidence: [
      { trial: 'Cochrane Review: Immunotherapy in GBS', citation: 'Hughes et al., Cochrane Database Syst Rev 2016', finding: 'IVIg and Plasma Exchange (PLEX) have equivalent efficacy in hastening recovery; corticosteroids alone are ineffective and not recommended.' },
      { trial: 'MGFA International Consensus Guidelines', citation: 'Sanders / Narayanaswami et al., Neurology 2016 & 2021', finding: 'Recommends early PLEX or IVIg for myasthenic crisis (PLEX often has slightly faster clinical response); holding anticholinesterases during ventilation reduces secretions and suctioning.' }
    ],
    relatedCalculators: ['nm_resp', 'drugs']
  },

  {
    id: 'ch14-demyelinating',
    number: 14,
    domain: 'neuro_med_monitoring',
    title: 'Emergent Management of CNS Demyelinating Disorders',
    shortTitle: 'CNS Demyelinating Crises',
    subtitle: 'NMOSD, MOGAD, ADEM, Tumefactive MS — Pulse steroids & early rescue PLEX',
    statShortcut: false,
    summary: 'Fulminant CNS demyelinating crises (NMOSD, MOGAD, ADEM, Tumefactive MS) can mimic acute stroke, glioblastoma, or infectious meningoencephalitis. First-line therapy is high-dose IV Methylprednisolone (1 g daily × 3–5d), with early escalation to Plasma Exchange (PLEX) for steroid-refractory deficits or severe NMOSD.',
    keyTargets: [
      'Pulse Methylprednisolone 1 g IV × 3–5d',
      'Draw AQP4-IgG & MOG-IgG BEFORE PLEX!',
      'Rescue PLEX 5–7 sessions qOD if refractory',
      'Monitor glucose & GI ppx on steroids'
    ],
    criticalAlerts: [
      {
        title: 'MANDATE: Draw Serum AQP4-IgG & MOG-IgG BEFORE Starting PLEX',
        text: 'Plasma exchange clears circulating pathogenic autoantibodies and causes false-negative cell-based assays! Always draw and send serum AQP4-IgG (NMO-IgG) and MOG-IgG BEFORE the first exchange session.'
      },
      {
        title: 'NMOSD Disease-Modifying Trap',
        text: 'Standard Multiple Sclerosis therapies (Beta-interferons, Fingolimod, Natalizumab) can SEVERELY EXACERBATE NMOSD. Accurate serological differentiation is essential.'
      }
    ],
    checklist: [
      { phase: 'STAT MRI Brain & Spine', action: 'Obtain MRI Brain, Cervical, and Thoracic Spine with & without gadolinium contrast (look for LETM ≥ 3 vertebral segments, optic nerve/chiasm enhancement, open-ring tumefactive lesions).', goal: 'Characterize lesion distribution & exclude neoplasm/abscess' },
      { phase: 'Serologies BEFORE PLEX', action: 'Draw serum AQP4-IgG and MOG-IgG cell-based assays BEFORE any PLEX or IVIg. Also check infectious screen (HIV, RPR, viral hepatitis, TB/QuantiFERON) prior to heavy immunosuppression.', goal: 'Preserve diagnostic antibody sensitivity' },
      { phase: 'Lumbar Puncture', action: 'Send CSF cell count, protein, glucose, paired serum+CSF oligoclonal bands (OCBs), IgG index, cytology, and viral PCRs (rule out HSV/VZV/JC virus).', goal: 'Exclude CNS infection & support demyelinating profile' },
      { phase: 'First-Line Pulse Steroids', action: 'Start Methylprednisolone 1000 mg IV daily over 1h for 3–5 consecutive days. Add GI stress ulcer prophylaxis (PPI), monitor capillary glucose q6h (insulin sliding scale), BP, and electrolytes.', goal: 'Rapidly suppress acute CNS inflammation' },
      { phase: 'Early Rescue PLEX (Day 3–5)', action: 'If severe motor/visual/brainstem deficit fails to respond by Day 3–5 — OR immediately as adjunct in severe AQP4+ NMOSD — initiate PLEX (5–7 exchanges every other day). For tumefactive mass effect, manage ICP (HTS) ± Neurosurgery.', goal: 'Clear pathogenic antibodies & prevent permanent disability' }
    ],
    flowchart: {
      title: 'Acute CNS Demyelinating Crisis Escalation Protocol',
      steps: [
        { step: 'Step 1', condition: 'Acute Severe Optic Neuritis, LETM (≥ 3 segments), Encephalopathy, or Tumefactive Mass', action: 'STAT MRI Brain & Whole Spine with contrast + Draw serum AQP4-IgG & MOG-IgG (BEFORE PLEX!) + LP (exclude infection).' },
        { step: 'Step 2', condition: 'First-Line Immunotherapy', action: 'Administer IV Methylprednisolone 1000 mg daily × 5 days (+ PPI, glucose monitoring).' },
        { step: 'Step 3', condition: 'Reassess at Day 3–5: Severe Refractory Deficit or Known/Suspected NMOSD?', action: 'YES → Initiate Rescue Plasma Exchange (PLEX, 5–7 sessions qOD) promptly (delay worsens permanent disability).' },
        { step: 'Step 4', condition: 'Tumefactive Lesion with Herniation / Refractory Edema?', action: 'Hypertonic Saline osmotherapy + Neurosurgery consult for decompression/biopsy if neoplasm cannot be excluded.' }
      ]
    },
    protocols: [
      {
        heading: 'Differentiating NMOSD, MOGAD, ADEM & Tumefactive MS',
        bullets: [
          'NMOSD (AQP4-IgG+): Longitudinally Extensive Transverse Myelitis (LETM ≥ 3 segments), severe bilateral/chiasmal optic neuritis, area postrema syndrome (intractable hiccups/vomiting). High permanent disability per attack — low threshold for early PLEX.',
          'MOGAD (MOG-IgG+): Bilateral optic neuritis with optic disc swelling, conus medullaris myelitis, cortical encephalitis ("FLAMES"). Markedly steroid-responsive but prone to early rebound — requires slow oral prednisone taper (> 3 months).',
          'ADEM: Post-viral/post-vaccine multifocal encephalopathy with altered mental status (often younger patients); responds well to pulse steroids ± IVIg/PLEX.',
          'Tumefactive MS: Solitary demyelinating mass > 2 cm mimicking high-grade glioma, classically displaying an "open-ring" contrast enhancement pattern facing gray matter.'
        ]
      }
    ],
    differentials: [
      { condition: 'NMOSD (AQP4-IgG+)', features: 'LETM ≥ 3 segments, area postrema vomiting/hiccups, severe optic neuritis, poor recovery without aggressive therapy', action: 'IV Methylprednisolone 1 g × 5d + Early Rescue PLEX; avoid MS drugs (Fingolimod/IFN-β)' },
      { condition: 'MOGAD (MOG-IgG+)', features: 'Bilateral optic neuritis with disc edema, conus myelitis, fluffy T2 lesions, steroid-responsive', action: 'IV Methylprednisolone 1 g × 5d followed by prolonged slow oral prednisone taper' },
      { condition: 'Tumefactive MS vs. Glioma/Lymphoma', features: 'Large (> 2 cm) mass with perilesional edema; open-ring enhancement favors demyelination', action: 'Avoid steroids BEFORE biopsy ONLY if primary CNS lymphoma is leading differential; otherwise pulse steroids + serial MRI' },
      { condition: 'Infectious Myelitis / ADEM Mimics', features: 'HSV/VZV/Enterovirus myelitis, neurosarcoidosis, CNS vasculitis, spinal dural AVF', action: 'CSF viral PCRs, ACE, autoimmune/vasculitis panel, spinal angiography if dural AVF suspected' }
    ],
    evidence: [
      { trial: 'EAN / CMSC Acute Demyelinating Crisis Guidelines', citation: 'Eur J Neurol / Int J MS Care', finding: 'Recommends early escalation to Plasma Exchange (PLEX) in steroid-refractory demyelinating crises, especially NMOSD where shorter time-to-PLEX strongly predicts functional recovery.' },
      { trial: 'International MOGAD Diagnostic Criteria & Taper Studies', citation: 'Banwell et al., Lancet Neurol 2023', finding: 'Validates live cell-based MOG-IgG assays and highlights rapid steroid responsiveness coupled with high relapse risk if oral steroids are tapered too quickly.' }
    ],
    relatedCalculators: ['drugs']
  },

  {
    id: 'ch15-pharm',
    number: 15,
    domain: 'neuro_med_monitoring',
    title: 'Critical Care Pharmacotherapy & Hemodynamic Titration',
    shortTitle: 'Pharmacotherapy & Drips',
    subtitle: 'Vasoactive infusions, osmotherapy safety, reversal protocols & toxicity watch',
    statShortcut: false,
    summary: 'Neurocritical care pharmacotherapy demands tight hemodynamic precision to protect cerebral autoregulation while avoiding drug-induced organ injury (PRIS, HIT, Mannitol AKI, DRESS). Continuous intra-arterial BP monitoring is mandatory for all continuous vasoactive drips.',
    keyTargets: [
      'Arterial line for ALL vasoactive drips',
      'Serum Na⁺ q4–6h on HTS (Max 155–160)',
      'Serum Osm < 320 | Osm Gap < 20',
      'Propofol < 50 mcg/kg/min (PRIS watch)'
    ],
    criticalAlerts: [
      {
        title: 'PROPOFOL INFUSION SYNDROME (PRIS) — Fatal if Missed',
        text: 'Risk rises sharply at doses > 50 mcg/kg/min (> 4–5 mg/kg/hr) for > 24–48h: unexplained lactic acidosis, rhabdomyolysis (↑CK), hyperkalemia, lipemia, Brugada-like ECG, cardiac failure. STOP Propofol STAT and switch sedation!'
      },
      {
        title: 'AVOID Nitroprusside & Hydralazine in Acute Intracranial Hypertension',
        text: 'Nitroprusside and Nitroglycerin cause cerebral venodilation and raise ICP (plus cyanide toxicity risk); Hydralazine has unpredictable precipitous hypotension. Prefer titratable Nicardipine, Clevidipine, or Labetalol.'
      }
    ],
    checklist: [
      { phase: 'Vasoactive Monitoring', action: 'Place radial arterial line for any continuous antihypertensive (Nicardipine/Clevidipine/Labetalol) or vasopressor (Norepinephrine/Phenylephrine/Vasopressin). Use central line for prolonged pressors/23.4% NaCl.', goal: 'Beat-to-beat BP titration without overshoot' },
      { phase: 'First-Line Antihypertensives', action: 'Nicardipine: start 5 mg/hr, titrate +2.5 mg/hr q5–15m (max 15 mg/hr). Clevidipine: start 1–2 mg/hr, double q90s (usual max 21 mg/hr, label max 32 mg/hr; lipid emulsion). Labetalol: 10–20 mg IV bolus q10m or 1–2 mg/min drip (max 300 mg/d).', goal: 'Smooth, predictable cerebral-safe BP control' },
      { phase: 'First-Line Vasopressors', action: 'Norepinephrine (0.01–3.0 mcg/kg/min): first-line for TBI CPP augmentation, aSAH DCI induced HTN, SCI MAP 85–90, septic shock. Phenylephrine (0.5–9 mcg/kg/min): pure α1 option when tachyarrhythmias occur (watch reflex bradycardia).', goal: 'Maintain target CPP / MAP without cerebral ischemia' },
      { phase: 'Osmotherapy Lab Safety', action: 'Measure serum Na⁺ and osmolality q4–6h during HTS or Mannitol therapy. Hold HTS if Na⁺ > 155–160 mmol/L; hold Mannitol if Posm > 320 mOsm/kg or Osmolal Gap > 20.', goal: 'Prevent AKI, rebound edema & osmotic demyelination' },
      { phase: 'Daily Toxicity Screening', action: 'Propofol > 24h → daily CK, triglycerides, lactate. Heparin/LMWH days 5–10 → watch platelet drop > 50% (HIT → 4Ts score, stop ALL heparin, start Argatroban). Phenytoin/Carbamazepine → watch rash/fever/eosinophilia (DRESS).', goal: 'Early recognition & reversal of lethal ICU drug toxicities' }
    ],
    flowchart: {
      title: 'Continuous Infusion Titration & Toxicity Surveillance Algorithm',
      steps: [
        { step: 'Step 1', condition: 'Continuous Antihypertensive or Vasopressor Required', action: 'Place Radial Arterial Line (and Central Venous Line for sustained pressors/concentrated HTS).' },
        { step: 'Step 2', condition: 'Select First-Line Titratable Agent', action: 'Hypertension (ICH, AIS, aSAH) → Nicardipine 5–15 mg/hr or Clevidipine 1–21 mg/hr. Hypotension / Induced HTN (TBI, SCI, DCI) → Norepinephrine 0.02–0.5+ mcg/kg/min.' },
        { step: 'Step 3', condition: 'Patient Receiving Osmotherapy (HTS / Mannitol)', action: 'Check Na⁺ & Osmolality q4–6h. Na⁺ > 155–160 mmol/L → Hold HTS. Posm > 320 or Osm Gap > 20 → Hold Mannitol & switch to HTS.' },
        { step: 'Step 4', condition: 'Daily ICU Drug Toxicity Check', action: 'Propofol > 24–48h → Check CK/TG/Lactate (stop STAT if PRIS). Plt drop > 50% on Heparin → Stop all Heparin, draw anti-PF4, start Argatroban.' }
      ]
    },
    protocols: [
      {
        heading: 'Quick Link to Full Pharmacotherapy & Reversal Hub',
        bullets: [
          'Use the dedicated Drugs & Reversal tab for interactive comparisons of all 8 IV antihypertensives, 5 vasopressors/inotropes, Condition-Specific BP Target Matrix, and complete Anticoagulation/Thrombolytic reversal protocols.',
          'Use the Weight-Based NICU Drug Calculator for rapid capped dosing of TNK, Alteplase, SE loads, 4F-PCC, Mannitol, Acyclovir, and IVIg.'
        ]
      }
    ],
    differentials: [
      { condition: 'Propofol Infusion Syndrome (PRIS)', features: 'Propofol > 50 mcg/kg/min > 48h → unexplained lactic acidosis, rhabdomyolysis (↑CK), hyperkalemia, lipemia, cardiac failure', action: 'STOP Propofol STAT; switch to Midazolam/Dexmedetomidine; aggressive cardiac/renal support' },
      { condition: 'Heparin-Induced Thrombocytopenia (HIT)', features: 'Platelet drop > 50% at days 5–10 of UFH/LMWH + paradoxical arterial/venous thrombosis', action: 'STOP ALL heparin/flushes STAT; calculate 4Ts score, draw anti-PF4 Ab; start Argatroban or Bivalirudin' },
      { condition: 'Mannitol-Induced AKI', features: 'Rising creatinine, hyperkalemia, Osmolality > 320 mOsm/kg or Osmolal Gap > 20', action: 'Hold Mannitol immediately, maintain euvolemia, switch to 3% HTS if osmotherapy still needed' },
      { condition: 'AED Hypersensitivity / DRESS', features: 'Morbilliform rash, fever, eosinophilia, transaminitis, lymphadenopathy (Phenytoin, Carbamazepine, Lamotrigine)', action: 'Discontinue offending aromatic AED immediately; switch to Levetiracetam/Lacosamide; steroids for severe DRESS' }
    ],
    evidence: [
      { trial: 'NCS Hyperosmolar Pharmacotherapy Guidelines', citation: 'Cook et al., Neurocrit Care 2020', finding: 'Defines osmolal gap (< 20) over absolute serum osmolality as the preferred indicator of mannitol clearance and mandates arterial line monitoring for continuous vasoactive drips.' },
      { trial: 'PRIS Clinical Consensus', citation: 'Krajčová et al., Crit Care 2015', finding: 'Recommends capping prolonged Propofol infusions < 50 mcg/kg/min (4 mg/kg/hr) and screening daily lactate, CK, and triglycerides beyond 24–48 hours.' }
    ],
    relatedCalculators: ['drugs', 'cpp_osm', 'tnk']
  },

  {
    id: 'ch16-monitoring',
    number: 16,
    domain: 'neuro_med_monitoring',
    title: 'Neuromonitoring, Brain Death (DNC) & Prognostication',
    shortTitle: 'Neuromonitoring & DNC',
    subtitle: 'ICP, PbtO₂, SjvO₂, NPi, TCD, cEEG & 4-step Death by Neurologic Criteria',
    statShortcut: true,
    statBadge: 'BRAIN DEATH',
    summary: 'Multimodal neuromonitoring detects occult cerebral hypoxia and secondary ischemia before irreversible herniation. Declaration of Death by Neurologic Criteria (DNC / Brain Death) demands strict fulfillment of ALL prerequisites, a complete brainstem reflex examination, and a formal apnea test.',
    keyTargets: [
      'ICP < 22 | CPP 60–70 mmHg',
      'PbtO₂ > 20 mmHg (< 15 = Hypoxia)',
      'SjvO₂ 55–75% | NPi > 3.0',
      'DNC Prereq: Temp ≥ 36°C, SBP ≥ 100',
      'Apnea Positive: PaCO₂ ≥ 60 (+20 b/l)'
    ],
    criticalAlerts: [
      {
        title: 'BRAIN DEATH (DNC) PREREQUISITES ARE ABSOLUTE',
        text: 'NEVER perform a DNC exam unless ALL prerequisites are met: (1) Known irreversible catastrophic brain etiology, (2) Core temp ≥ 36.0°C, (3) SBP ≥ 100 mmHg (MAP ≥ 60–70), (4) Complete clearance of sedatives/paralytics (≥ 5 half-lives + TOF 4/4 twitch), (5) Exclusion of severe metabolic/endocrine/acid-base confounders.'
      },
      {
        title: 'Abort Apnea Test Immediately If Unstable',
        text: 'Terminate apnea testing if SBP < 90 mmHg, SpO₂ < 85% for > 30 sec, or unstable cardiac arrhythmia develops — draw ABG first (if PaCO₂ already ≥ 60 and +20 above baseline, test is still positive!), reconnect ventilator, and proceed to ancillary testing if inconclusive.'
      }
    ],
    checklist: [
      { phase: 'Multimodal Targets', action: 'Monitor invasively/non-invasively as indicated: EVD/ICP (< 22 mmHg), CPP (60–70 mmHg), PbtO₂ (> 20 mmHg; < 15 = tissue hypoxia), SjvO₂ (55–75%), Microdialysis (L/P ratio < 25), Quantitative Pupillometry (NPi > 3 normal), TCD, cEEG.', goal: 'Detect occult cerebral hypoxia & ischemia early' },
      { phase: 'DNC Step 1: Prerequisites', action: 'Confirm irreversible cause on neuroimaging; normalize Temp ≥ 36.0°C and SBP ≥ 100 mmHg; confirm clearance of sedatives/opioids/barbiturates (≥ 5 half-lives or undetectable levels) and NMBs (TOF 4/4); rule out severe Na⁺/glucose/hepatic/thyroid derangements.', goal: 'Eliminate all reversible coma mimics' },
      { phase: 'DNC Step 2: Clinical Exam', action: 'Confirm complete coma (no motor response in any limb to supraorbital/nailbed pain — spinal reflexes do NOT exclude DNC) AND absence of ALL brainstem reflexes: Pupillary (CN II/III), Corneal (CN V/VII), Oculocephalic & Cold Calorics (CN III/VI/VIII), Gag (CN IX/X), Cough (CN X).', goal: 'Confirm total absence of brain & brainstem function' },
      { phase: 'DNC Step 3: Apnea Test', action: 'Pre-oxygenate 100% FiO₂ × 10 min (target baseline PaCO₂ 35–45 mmHg, PaO₂ > 200). Disconnect ventilator, place O₂ cannula at carina (6 L/min), observe chest/abdomen 8–10 min for ANY respiratory effort, draw repeat ABG.', goal: 'Positive if ZERO respiratory effort AND PaCO₂ ≥ 60 mmHg (and ≥ 20 mmHg above baseline)' },
      { phase: 'DNC Step 4: Ancillary Testing', action: 'Perform ONLY if clinical exam or apnea test cannot be completed safely (e.g., severe facial trauma, refractory hypoxemia, inability to clear drugs): 4-vessel DSA (no intracranial flow), Radionuclide SPECT/scintigraphy, or TCD (reverberating/systolic spikes).', goal: 'Confirm absent cerebral blood flow when clinical/apnea exam incomplete' }
    ],
    flowchart: {
      title: 'Death by Neurologic Criteria (Brain Death) 4-Step Protocol',
      steps: [
        { step: 'Step 1 (Prerequisites)', condition: 'Confirm Irreversible Etiology & Exclude Confounders', action: 'Neuroimaging explains coma; Temp ≥ 36.0°C; SBP ≥ 100 mmHg; Sedatives cleared (≥ 5 t½); NMB cleared (TOF 4/4); No severe metabolic/endocrine derangements.' },
        { step: 'Step 2 (Clinical Exam)', condition: 'Complete Coma & Brainstem Reflex Assessment', action: 'Zero motor response to central noxious stimuli + Absent Pupils (fixed 4–9 mm), Corneals, Oculocephalic, Cold Calorics (50 mL ice water each ear), Gag, and Tracheal Cough.' },
        { step: 'Step 3 (Apnea Test)', condition: 'Hemodynamically Stable for Apnea Test?', action: 'Pre-O₂ 100% × 10m (PaCO₂ 35–45) → Disconnect vent + 6 L/min O₂ at carina × 8–10m → Draw ABG. ZERO breathing + PaCO₂ ≥ 60 (and +20 above baseline) = DNC Confirmed (Time of Death = ABG/test completion).' },
        { step: 'Step 4 (Ancillary)', condition: 'Exam Incomplete or Apnea Test Aborted / Invalid?', action: 'Perform validated Ancillary Blood Flow Study (4-vessel DSA, Radionuclide scan, or TCD) showing complete absence of intracranial circulation.' }
      ]
    },
    protocols: [
      {
        heading: 'PbtO₂ Hypoxia Rescue Protocol (PbtO₂ < 15–20 mmHg)',
        bullets: [
          'Check probe position/FiO₂ challenge first (PbtO₂ should rise with 100% FiO₂ test; if not, probe may be malpositioned or in infarcted core).',
          'Stepwise interventions: Optimize HOB/neck position → Treat ICP if > 22 → Increase CPP up to 70 mmHg (fluids/pressor) → Increase FiO₂/PEEP (target PaO₂ > 100) → Treat fever/seizures (cEEG) → Transfuse PRBC if Hgb < {{90–100 g/L|9–10 g/dL}}.'
        ]
      },
      {
        heading: 'Quantitative Pupillometry (NPi) Reference',
        bullets: [
          'NPi 3.0–5.0: Normal brisk pupillary reactivity.',
          'NPi < 3.0 (or inter-eye difference ≥ 0.7): Abnormal sluggish reactivity — early non-invasive warning of rising ICP or impending transtentorial herniation.',
          'NPi = 0: Non-reactive pupil (fixed/absent light reflex).'
        ]
      }
    ],
    differentials: [
      { condition: 'Residual Neuromuscular Blockade', features: 'Recent Rocuronium/Cisatracurium/Vecuronium mimicking absent motor/respiratory effort', action: 'Check peripheral nerve stimulator — MUST confirm Train-of-Four (TOF) 4/4 twitches before DNC exam' },
      { condition: 'Hypothermia (< 36.0°C)', features: 'Core temp < 36°C blunts brainstem reflexes and slows drug metabolism', action: 'Actively rewarm to core temp ≥ 36.0°C before initiating DNC evaluation' },
      { condition: 'Sedative / Barbiturate Accumulation', features: 'Pentobarbital, Midazolam, Propofol, or Opioids lingering in renal/hepatic failure or obesity', action: 'Wait ≥ 5 elimination half-lives (check drug levels if barbiturate) or use ancillary blood-flow study' },
      { condition: 'Spinal Reflexes (Lazarus Sign, Triple Flexion)', features: 'Brief stereotyped limb/trunk movements mediated purely by spinal cord arcs', action: 'Do NOT preclude DNC diagnosis — explain clearly to staff/family; verify true absence of cerebral motor response' }
    ],
    evidence: [
      { trial: 'AAN / AAP / CNS / SCCM Pediatric & Adult Brain Death Consensus Guidelines', citation: 'Greer et al., Neurology 2023', finding: 'Unifies adult and pediatric DNC determination: mandates strict prerequisite checklist (Temp ≥ 36°C, SBP ≥ 100), full brainstem exam, formal apnea test (PaCO₂ ≥ 60 & +20), and restricts ancillary testing to incomplete exams.' },
      { trial: 'NCS Multimodality Monitoring Consensus & BOOST-2', citation: 'Le Roux et al., Neurocrit Care 2014; Crit Care Med 2017', finding: 'Combining PbtO₂ + ICP monitoring significantly reduces brain tissue hypoxia burden and shows a trend toward improved survival/functional outcomes in severe TBI.' }
    ],
    relatedCalculators: ['tcd', 'cpp_osm', 'gcs_four']
  }
];

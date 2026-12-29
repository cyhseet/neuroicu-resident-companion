// Pharmacotherapy, BP Targets, Anticoagulation Reversal, Toxicities & Weight-Based Drug Dataset
window.NICU_DRUGS = {
  antihypertensives: [
    {
      name: 'Nicardipine',
      badge: '1st-Line NICU',
      badgeTone: 'emerald',
      moa: 'Dihydropyridine CCB (Arterial vasodilator)',
      initialDose: '5 mg/hr IV infusion',
      titration: 'Increase by 2.5 mg/hr q5–15 min',
      maxDose: '15 mg/hr',
      onset: '5–10 min',
      duration: '4–6 hours',
      metabolism: 'Hepatic',
      notes: 'Drug of choice in AIS (pre/post-IVT/EVT), spontaneous ICH, aSAH, and hypertensive encephalopathy. Smooth titration without affecting cardiac preload or raising ICP. Central line preferred for prolonged infusion (peripheral OK ≤ 12h).'
    },
    {
      name: 'Clevidipine',
      badge: 'Ultra-Short 1st-Line',
      badgeTone: 'emerald',
      moa: 'Ultra-short Dihydropyridine CCB (Arterial)',
      initialDose: '1–2 mg/hr IV infusion',
      titration: 'Double q90 sec until near target, then adjust by 1–2 mg/hr q5–10 min',
      maxDose: '21 mg/hr (FDA label max 32 mg/hr)',
      onset: '1–2 min',
      duration: '5–15 min',
      metabolism: 'Blood/RBC esterases',
      notes: 'Ultra-rapid offset makes it ideal for tight BP targets (ICH, AIS, post-EVT). Delivered in lipid emulsion — check soy/egg allergy, monitor serum triglycerides during prolonged infusions, max continuous use 96h.'
    },
    {
      name: 'Labetalol',
      badge: '1st-Line Bolus / Drip',
      badgeTone: 'sky',
      moa: 'Combined α₁ and non-selective β-blocker (Arterial)',
      initialDose: '10–20 mg IV bolus over 2 min',
      titration: 'Repeat 20–80 mg q10 min OR drip 1–2 mg/min',
      maxDose: '8 mg/min (300 mg/24h bolus cap)',
      onset: '2–5 min',
      duration: '2–4 hours',
      metabolism: 'Hepatic',
      notes: 'Great for rapid initial BP control (pre-IVT, ICH, aSAH) without elevating ICP. Avoid in bradycardia, heart block, decompensated heart failure, and severe reactive airway disease/asthma.'
    },
    {
      name: 'Esmolol',
      badge: 'Tachycardia / Aortic',
      badgeTone: 'sky',
      moa: 'Cardioselective β₁-blocker (↓CO & HR)',
      initialDose: '500 mcg/kg IV load over 1 min, then 25–50 mcg/kg/min',
      titration: 'Titrate by 25–50 mcg/kg/min q4–10 min',
      maxDose: '300 mcg/kg/min',
      onset: '1 min',
      duration: '10–20 min',
      metabolism: 'RBC esterases',
      notes: 'Ultra-short β-blocker ideal for severe tachycardia, sympathetic storming (PSH), or aortic dissection alongside vasodilator. Avoid in bradycardia, AV block, and decompensated HF.'
    },
    {
      name: 'Enalaprilat',
      badge: 'Adjunct IVP',
      badgeTone: 'slate',
      moa: 'IV ACE Inhibitor (Arterial/Venous)',
      initialDose: '0.625–1.25 mg IV over 5 min',
      titration: 'Repeat q6h PRN',
      maxDose: '5 mg q6h',
      onset: '15 min',
      duration: '6 hours',
      metabolism: 'Renal',
      notes: 'Longer duration and slower onset; sometimes used when β-blockers are contraindicated, but avoid in acute kidney injury, hyperkalemia, pregnancy, or when rapid reversibility is needed.'
    },
    {
      name: 'Hydralazine',
      badge: 'Caution — Variable',
      badgeTone: 'amber',
      moa: 'Direct arterial vasodilator',
      initialDose: '10–20 mg IV bolus',
      titration: 'q4–6h PRN (avoid frequent stacking)',
      maxDose: '20 mg/dose',
      onset: '10–20 min',
      duration: '3–6 hours',
      metabolism: 'Hepatic',
      notes: 'Unpredictable hypotensive drops and reflex tachycardia; can elevate ICP via cerebral vasodilation. Avoid in acute stroke, ICH, and elevated ICP crises.'
    },
    {
      name: 'Nitroglycerine',
      badge: 'Avoid in High ICP',
      badgeTone: 'rose',
      moa: 'Nitrate (Predominantly venous dilator)',
      initialDose: '5 mcg/min IV infusion',
      titration: 'Titrate by 5–20 mcg/min q3–5 min',
      maxDose: '400 mcg/min',
      onset: '2–5 min',
      duration: '5–15 min',
      metabolism: 'Hepatic',
      notes: 'Avoid in elevated ICP / acute neuro emergencies (cerebral venodilation increases ICP). Reserve for acute coronary ischemia or cardiogenic pulmonary edema; tachyphylaxis develops within 24h.'
    },
    {
      name: 'Sodium Nitroprusside',
      badge: 'Avoid in High ICP',
      badgeTone: 'rose',
      moa: 'Direct arterial & venous nitrate vasodilator',
      initialDose: '0.25–0.5 mcg/kg/min IV infusion',
      titration: 'Titrate carefully q2–5 min',
      maxDose: '5 mcg/kg/min (short duration only)',
      onset: '< 1 min',
      duration: '1–2 min',
      metabolism: 'RBC / Renal (thiocyanate)',
      notes: 'Avoid in NeuroICU whenever possible: raises ICP via cerebral vasodilation, causes coronary steal, tachyphylaxis, and cyanide/thiocyanate toxicity (especially in renal impairment or > 48h).'
    }
  ],

  vasopressors: [
    {
      name: 'Norepinephrine',
      badge: '1st-Line NICU Pressor',
      badgeTone: 'emerald',
      dose: '0.01–3.0 mcg/kg/min (typical 0.02–0.5)',
      moa: 'Potent α₁ + β₁ agonist (α > β)',
      hr: 'Minimal ↑ / Neutral',
      systolic: 'Neutral / Slight ↑',
      diastolic: '↑',
      svr: '↑↑ Significant',
      pvr: 'Minimal ↑',
      indications: 'First-line vasopressor for TBI CPP augmentation, aSAH DCI induced HTN, SCI MAP 85–90, septic shock, post-ROSC shock, and neurogenic shock.',
      adverse: 'Reflex bradycardia, peripheral/digital ischemia, extravasation necrosis (central line preferred).'
    },
    {
      name: 'Phenylephrine',
      badge: 'Pure α₁ / Tachyarrhythmia',
      badgeTone: 'sky',
      dose: '0.5–9.0 mcg/kg/min (typical 0.5–3)',
      moa: 'Pure α₁ adrenergic agonist',
      hr: '↓ Reflex bradycardia',
      systolic: 'No direct effect',
      diastolic: 'No direct effect',
      svr: '↑↑ Significant',
      pvr: 'No effect',
      indications: 'Anesthesia/sedation-induced hypotension, DCI induced HTN or neurogenic shock when severe tachyarrhythmia precludes β₁ stimulation.',
      adverse: 'Reflex bradycardia (avoid in bradycardic neurogenic shock!), splanchnic/peripheral vasoconstriction, ↓CO in cardiac dysfunction.'
    },
    {
      name: 'Vasopressin',
      badge: '2nd-Line Adjunct',
      badgeTone: 'sky',
      dose: '0.03–0.04 units/min (fixed rate)',
      moa: 'V₁ (vascular smooth muscle) & V₂ (renal) agonist',
      hr: 'No effect',
      systolic: 'No effect',
      diastolic: 'No effect',
      svr: '↑↑ Significant',
      pvr: 'Minimal / Neutral',
      indications: 'Second-line catecholamine-sparing pressor in refractory vasodilatory/septic shock; preserves efficacy in severe acidemia.',
      adverse: 'Digital/mesenteric/cardiac ischemia, hyponatremia (V₂ antidiuretic effect — monitor Na⁺ in NICU!).'
    },
    {
      name: 'Milrinone',
      badge: 'Inodilator / Refractory DCI',
      badgeTone: 'violet',
      dose: '50 mcg/kg load (often omitted if hypotensive), 0.375–0.75 mcg/kg/min',
      moa: 'PDE-3 inhibitor (↑cAMP)',
      hr: 'Neutral / Slight ↑',
      systolic: '↑↑ Inotropy',
      diastolic: '↑ Lusitropy',
      svr: '↓↓ Vasodilation',
      pvr: '↓↓ Pulmonary vasodilation',
      indications: 'Cardiogenic shock / neurogenic stunned myocardium with low CO; adjunctive IV/IA vasodilator in refractory aSAH vasospasm.',
      adverse: 'Significant hypotension (often requires concurrent pressor), arrhythmias / Torsades, renally cleared (adjust in AKI).'
    },
    {
      name: 'Dopamine',
      badge: '2nd-Line Bradycardia',
      badgeTone: 'amber',
      dose: '5–20 mcg/kg/min',
      moa: 'Dose-dependent D₁ → β₁ → α₁ agonist',
      hr: '↑↑ Tachycardia',
      systolic: '↑ Inotropy',
      diastolic: 'No effect',
      svr: '↑ (at > 10 mcg/kg/min)',
      pvr: '↑',
      indications: 'Symptomatic refractory bradycardia or neurogenic shock when chronotropy is specifically required alongside MAP support.',
      adverse: 'High risk of tachyarrhythmias (AF/VT), myocardial ischemia, tissue ischemia at high doses. Inferior to Norepinephrine in septic/cardiogenic shock.'
    }
  ],

  shockDoc: [
    { condition: 'NeuroICU Perfusion (TBI CPP / aSAH DCI / SCI)', firstLine: 'Norepinephrine', secondLine: 'Phenylephrine (if tachyarrhythmic) / Dopamine (if severe bradycardia in SCI)' },
    { condition: 'Neurogenic Shock (SCI ≥ T6)', firstLine: 'Norepinephrine (α + β₁)', secondLine: 'Phenylephrine (if HR adequate) or Dopamine + Atropine for bradycardia' },
    { condition: 'Septic / Vasodilatory Shock', firstLine: 'Norepinephrine', secondLine: 'Vasopressin (0.03–0.04 U/min) → Epinephrine' },
    { condition: 'Cardiogenic Shock / Stunned Myocardium', firstLine: 'Norepinephrine + Dobutamine', secondLine: 'Milrinone (if BP tolerates) / Mechanical support' },
    { condition: 'Anaphylactic Shock', firstLine: 'Epinephrine', secondLine: 'Vasopressin / Norepinephrine' },
    { condition: 'Sedation-Induced Transient Hypotension', firstLine: 'Phenylephrine or Norepinephrine', secondLine: 'Reduce sedative rate / isotonic fluid bolus' }
  ],

  bpTargets: [
    { condition: 'AIS — Pre-IV Thrombolysis (TNK / rtPA)', target: '< 185/110 mmHg', agents: 'Labetalol 10–20 mg IVP, Nicardipine 5–15 mg/hr, Clevidipine', note: 'Must stabilize < 185/110 BEFORE giving TNK/Alteplase.' },
    { condition: 'AIS — Post-IV Thrombolysis (First 24h)', target: '< 180/105 mmHg', agents: 'Nicardipine, Clevidipine, Labetalol', note: 'Check q15m × 2h, q30m × 6h, q1h × 16h.' },
    { condition: 'AIS — Post-EVT (TICI 2b/3 Recanalization)', target: 'SBP 120–150 mmHg', agents: 'Nicardipine, Clevidipine', note: 'AVOID SBP < 120 mmHg (ENCHANTED-2 / OPTIMAL-BP / BEST-II harm!).' },
    { condition: 'AIS — Non-Reperfused (Permissive HTN)', target: '< 220/120 mmHg', agents: 'Hold antihypertensives × 24–48h', note: 'Lower only by ~15% if ≥ 220/120 or acute end-organ ischemia (MI/dissection).' },
    { condition: 'Spontaneous ICH (Acute)', target: 'SBP 130–150 mmHg', agents: 'Nicardipine, Clevidipine', note: 'Smooth rapid lowering within 1h; AVOID overshoot < 120 mmHg (ATACH-2).' },
    { condition: 'aSAH — Pre-Securing Aneurysm', target: 'SBP < 160 mmHg', agents: 'Nicardipine, Clevidipine, Labetalol', note: 'Prevent rebleed while avoiding precipitous hypotension.' },
    { condition: 'aSAH — Post-Securing Symptomatic DCI', target: 'Induced HTN (MAP 100–115 / SBP 160–180)', agents: 'Norepinephrine', note: 'Titrate stepwise to neurological exam reversal + maintain euvolemia.' },
    { condition: 'Severe TBI (BTF Guidelines)', target: 'SBP ≥ 100 (50–69y) | ≥ 110 (15–49 or ≥ 70y)', agents: '0.9% NaCl + Norepinephrine', note: 'Target CPP 60–70 mmHg once ICP monitored.' },
    { condition: 'Acute Traumatic Spinal Cord Injury', target: 'MAP 85–90 mmHg × 7 days', agents: 'Norepinephrine (or Dopamine if bradycardic)', note: 'Preserves spinal cord perfusion and limits secondary ischemia.' },
    { condition: 'Post-ROSC / Hypoxic-Ischemic Injury', target: 'MAP > 60–65 mmHg', agents: 'Norepinephrine (± Dobutamine)', note: 'ERC-ESICM 2025. Individualise higher if chronic hypertension or poor perfusion.' }
  ],

  reversals: [
    {
      agent: 'Warfarin (Vitamin K Antagonist)',
      target: 'INR < 1.3–1.4 within 30 min',
      protocol: [
        '4-Factor PCC (weight capped at 100 kg; max 5,000 units): INR 2–4 → 25 U/kg (max 2,500 U); INR 4–6 → 35 U/kg (max 3,500 U); INR > 6 → 50 U/kg (max 5,000 U).',
        'PLUS Vitamin K 10 mg IV slow infusion over 20–30 min (prevents INR rebound at 6–12h).',
        'Recheck INR 15–60 min post-PCC and q6h × 24–48h. If repeat INR still ≥ 1.4, avoid repeat PCC (thrombosis/DIC risk) — consider FFP.',
        'HIT / Heparin Allergy Alert: Standard 4F-PCC contains trace heparin — use heparin-free aPCC (FEIBA 50 U/kg, max 5,000 U) instead!'
      ]
    },
    {
      agent: 'Dabigatran (Direct Thrombin Inhibitor)',
      target: 'Immediate reversal (Normal TT rules out drug)',
      protocol: [
        'Idarucizumab 5 g IV total (administered as two consecutive 2.5 g / 50 mL boluses within 15 min).',
        'If ingestion < 2 hours ago: consider Activated Charcoal 50 g PO/NG.',
        'If Idarucizumab unavailable: 4F-PCC or aPCC 50 U/kg IV (max 5,000 U). Consider hemodialysis for severe refractory bleeding (dabigatran is dialyzable).',
        'Check aPTT/Thrombin Time at 6–12h if rebleeding occurs (idarucizumab half-life is shorter than dabigatran).'
      ]
    },
    {
      agent: 'Apixaban / Rivaroxaban / Edoxaban (Factor Xa Inhibitors)',
      target: 'Immediate hemostasis (Anti-Xa assay if available)',
      protocol: [
        'Consider 4-Factor PCC 50 U/kg IV (capped at 100 kg, max 5,000 U; or fixed 2,000–4,000 U per local protocol), or activated PCC. Evidence is limited and both carry thrombotic risk.',
        'Andexanet alfa is no longer advised here: it left the US market in December 2025 over thrombotic safety concerns, and the 2026 AHA/ASA ICH guideline does not include it. ANNEXA-I found better hemostasis but more thrombotic events. If it is still stocked locally, discuss with Hematology first.',
        'If ingestion < 2–6 hours ago: consider Activated Charcoal 50 g PO/NG. Do NOT give FFP.'
      ]
    },
    {
      agent: 'Unfractionated Heparin (UFH)',
      target: 'Normalize aPTT (check 5–15 min post-dose)',
      protocol: [
        'Stop Heparin infusion immediately.',
        'Protamine Sulfate IV slow infusion (max 50 mg per 10 min — rapid push causes anaphylaxis/hypotension):',
        'Time since infusion: Immediate → 1.0 mg per 100 U heparin; 30–60 min → 0.5–0.75 mg per 100 U; > 2 hours → 0.25–0.375 mg per 100 U.'
      ]
    },
    {
      agent: 'Low-Molecular-Weight Heparin (Enoxaparin / LMWH)',
      target: 'Partial reversal (~60% anti-Xa neutralization)',
      protocol: [
        'Last dose < 8 hours ago: Protamine 1 mg IV per 1 mg Enoxaparin (max 50 mg slow IV over 10 min).',
        'Last dose 8–12 hours ago: Protamine 0.5 mg IV per 1 mg Enoxaparin (max 50 mg).',
        'Last dose > 12 hours ago: Protamine has minimal utility. For Dalteparin/Tinzaparin: 1 mg Protamine per 100 anti-Xa units.'
      ]
    },
    {
      agent: 'Thrombolytics (Tenecteplase / Alteplase) Hemorrhage',
      target: 'Fibrinogen > {{1.5–2.0 g/L|150–200 mg/dL}} & BP control',
      protocol: [
        'Stop thrombolytic infusion if ongoing; obtain STAT NCCT Head; send CBC, PT/INR, aPTT, fibrinogen, Type & Cross.',
        'Administer Cryoprecipitate 10 units IV STAT (recheck fibrinogen after infusion; give additional cryo if < {{1.5–2.0 g/L|150–200 mg/dL}}).',
        'If Cryoprecipitate unavailable/delayed: Tranexamic acid (TXA) 10–15 mg/kg IV (max 1–2 g) over 20 min OR Aminocaproic acid 4–5 g IV over 1h.',
        'Revise BP target (typically SBP < 140–160 mmHg) and consult Neurosurgery STAT.'
      ]
    },
    {
      agent: 'Antiplatelets (Aspirin / Clopidogrel / Ticagrelor)',
      target: 'Avoid routine platelet transfusion (PATCH Trial!)',
      protocol: [
        'Spontaneous non-surgical ICH: DO NOT transfuse platelets (PATCH trial showed increased mortality & disability).',
        'Emergency Neurosurgery / Craniotomy planned: Consider Desmopressin (DDAVP) 0.3–0.4 mcg/kg IV over 30 min ± 1 unit apheresis platelets (note: platelets are ineffective for Ticagrelor due to circulating reversible inhibitor).'
      ]
    },
    {
      agent: 'Fondaparinux (Pentasaccharide)',
      target: 'Hemostasis in life-threatening bleed',
      protocol: [
        'Protamine is INEFFECTIVE for Fondaparinux.',
        'Administer Activated PCC (aPCC / FEIBA) 20 U/kg IV (or rFVIIa 90 mcg/kg IV if aPCC unavailable).'
      ]
    }
  ],

  toxicities: [
    {
      name: 'Propofol Infusion Syndrome (PRIS)',
      trigger: 'Propofol > 50 mcg/kg/min (> 4–5 mg/kg/hr) for > 24–48h (especially with catecholamines/steroids)',
      presentation: 'Unexplained high-anion-gap lactic acidosis, rhabdomyolysis (↑CK, myoglobinuria), hyperkalemia, hypertriglyceridemia, hepatomegaly, Brugada-like ECG changes, refractory bradycardia/cardiac failure.',
      action: 'STOP Propofol STAT; transition to Midazolam/Dexmedetomidine/Opioids; monitor daily CK, triglycerides, and lactate on any infusion > 24h; aggressive hemodynamic/RRT support.'
    },
    {
      name: 'Heparin-Induced Thrombocytopenia (HIT)',
      trigger: 'UFH (higher risk) or LMWH exposure — typically days 5–10 (or < 24h if recent prior exposure)',
      presentation: 'Platelet fall > 50% from baseline (nadir typically 20–100 × 10⁹/L) with paradoxical arterial or venous thrombosis (DVT, PE, ischemic stroke, limb ischemia).',
      action: 'STOP ALL heparin (including line flushes and heparin-coated catheters) immediately; calculate 4Ts score; send anti-PF4 ELISA / SRA; start non-heparin anticoagulant (Argatroban or Bivalirudin). Avoid Warfarin until platelets recover > 150 × 10⁹/L.'
    },
    {
      name: 'Mannitol-Induced AKI & Osmolar Toxicity',
      trigger: 'Repeated Mannitol boluses when Serum Osmolality > 320 mOsm/kg or Osmolal Gap > 20',
      presentation: 'Oliguric acute tubular necrosis, intravascular hypovolemia/hypotension (lowering CPP), hyperkalemia, and rebound cerebral edema if extravasated across damaged BBB.',
      action: 'Check Osmolality & Osmolal Gap before repeat doses; hold Mannitol if Posm > 320 or Osm Gap > 20; replace urine output 1:1 with 0.9% NaCl; switch to 3% Hypertonic Saline.'
    },
    {
      name: 'AED Hypersensitivity / DRESS Syndrome',
      trigger: 'Aromatic anticonvulsants (Phenytoin, Fosphenytoin, Carbamazepine, Lamotrigine, Phenobarbital) — typically 2–6 weeks after initiation',
      presentation: 'Fever, widespread morbilliform rash/facial edema, eosinophilia, transaminitis, acute kidney injury, lymphadenopathy (watch also for SJS/TEN mucosal involvement).',
      action: 'Discontinue offending AED immediately; switch to non-aromatic agent (Levetiracetam, Lacosamide, Valproate); systemic corticosteroids for severe organ involvement.'
    }
  ]
};

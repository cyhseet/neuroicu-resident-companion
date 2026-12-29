// Module E: High-Yield On-Call Knowledge Check (24 Clinical Vignettes mapped to Chapters & Landmark Trials)
window.NICU_QUIZ = [
  {
    id: 'q1',
    domain: 'cerebrovascular',
    chapterId: 'ch4-ais',
    stem: 'A 94 kg man presents 90 minutes after acute left MCA syndrome (NIHSS 14). NCCT shows no hemorrhage and BP is 172/96 mmHg. You decide to administer IV Tenecteplase (TNK) from a standard 50 mg vial reconstituted to 5 mg/mL. What is the correct dose, volume, and IV line precaution?',
    options: [
      '23.5 mg (4.7 mL) over 60 minutes via D5W carrier line',
      '25.0 mg (5.0 mL) single IV bolus over 5–10 sec via 0.9% NaCl-flushed line',
      '47.0 mg (9.4 mL) single IV bolus over 5–10 sec via 0.9% NaCl-flushed line',
      '15.0 mg (3.0 mL) bolus followed by 10 mg infusion over 30 minutes'
    ],
    answer: 1,
    explanation: 'For Acute Ischemic Stroke, Tenecteplase is dosed at 0.25 mg/kg with a HARD MAXIMUM of 25 mg (5.0 mL at 5 mg/mL) for any patient ≥ 90 kg, given as a single 5–10 second IV bolus. NEVER use the ACS/STEMI 0.5 mg/kg (max 50 mg) table! TNK precipitates in Dextrose (D5W), so the line MUST be flushed with 0.9% NaCl before and after administration.'
  },
  {
    id: 'q2',
    domain: 'cerebrovascular',
    chapterId: 'ch4-ais',
    stem: 'A 67-year-old woman undergoes successful endovascular thrombectomy (TICI 3 recanalization) for right M1 occlusion. In the NeuroICU, what is the safest post-EVT systolic blood pressure target?',
    options: [
      'Intensive lowering to SBP 95–115 mmHg to prevent reperfusion hemorrhage',
      'SBP 120–150 mmHg (strictly avoiding SBP < 120 mmHg)',
      'Permissive hypertension up to SBP 220/120 mmHg',
      'Start Sodium Nitroprusside to keep MAP < 70 mmHg'
    ],
    answer: 1,
    explanation: 'Per ENCHANTED-2, OPTIMAL-BP, and BEST-II trials, intensive BP lowering to SBP < 120 mmHg after successful EVT causes cerebral hypoperfusion and significantly worsens neurological outcomes. Maintain BP < 180/105 mmHg overall, targeting post-EVT SBP 120–150 mmHg.'
  },
  {
    id: 'q3',
    domain: 'resuscitation',
    chapterId: 'ch1-resuscitation',
    stem: 'You are called STAT to a ward for a 72-year-old patient with sudden stupor and right hemiparesis. CT scanner is waiting. What bedside check MUST explicitly precede transport to CT?',
    options: [
      'Serum Ammonia level',
      'Bedside capillary fingerstick glucose',
      'Quantitative pupillometry (NPi)',
      '12-lead ECG'
    ],
    answer: 1,
    explanation: 'Bedside fingerstick capillary glucose MUST precede neuroimaging in every acute alteration of consciousness or stroke activation. Severe hypoglycemia (< {{3.3 mmol/L|60 mg/dL}}) mimics focal ischemic stroke and rapidly causes irreversible brain injury if delayed.'
  },
  {
    id: 'q4',
    domain: 'resuscitation',
    chapterId: 'ch2-airway',
    stem: 'A 54-year-old man with severe TBI (GCS 6) is intubated in the ED and admitted to the NeuroICU. Based on the PROPHY-VAP trial, which early intervention reduces early Ventilator-Associated Pneumonia?',
    options: [
      '7-day course of Piperacillin-Tazobactam',
      'Single dose of IV Ceftriaxone 2 g within 12 hours of intubation',
      'High-dose IV Methylprednisolone for 48 hours',
      'Routine prophylactic Vancomycin + Meropenem for 5 days'
    ],
    answer: 1,
    explanation: 'The PROPHY-VAP trial (Lancet Respir Med 2024) showed that in comatose acute brain-injured patients (GCS < 12) requiring mechanical ventilation, a single dose of IV Ceftriaxone 2 g within 12 hours of intubation significantly reduces early VAP.'
  },
  {
    id: 'q5',
    domain: 'resuscitation',
    chapterId: 'ch3-icp',
    stem: 'A TBI patient with an EVD has sustained ICP 28 mmHg for 8 minutes despite HOB 30°, midline head, PaCO₂ 38 mmHg, and adequate sedation. He has AKI (Cr rising) and his measured serum osmolality is 328 mOsm/kg with an osmolal gap of 24. What is the best next osmotherapy step?',
    options: [
      'Administer 20% Mannitol 1 g/kg IV bolus',
      'Administer 3% Hypertonic Saline 250 mL IV bolus (and open EVD to drain CSF)',
      'Hyperventilate continuously to PaCO₂ 22 mmHg for 12 hours',
      'Give IV Dexamethasone 10 mg bolus'
    ],
    answer: 1,
    explanation: 'Mannitol is contraindicated when Serum Osmolality > 320 mOsm/kg or Osmolal Gap > 20 (especially in AKI) due to nephrotoxicity and rebound edema. Hypertonic saline (3% NaCl 250 mL bolus or 23.4% NaCl 30 mL) plus EVD CSF drainage is preferred. Steroids are harmful in TBI (CRASH-1), and prolonged severe hyperventilation causes ischemia.'
  },
  {
    id: 'q6',
    domain: 'resuscitation',
    chapterId: 'ch3-icp',
    stem: 'When counseling a family about decompressive craniectomy for medically refractory ICP in severe TBI based on the RESCUEicp trial, how should you frame the expected outcome?',
    options: [
      'It lowers mortality AND guarantees independent functional recovery in most survivors',
      'It has no effect on mortality compared with barbiturate coma',
      'It significantly reduces mortality, but increases survival with severe disability or vegetative state — frame as life-saving rescue aligned with goals of care',
      'It should only be performed before Tier 1 osmotherapy is attempted'
    ],
    answer: 2,
    explanation: 'RESCUEicp (NEJM 2016) demonstrated a major mortality reduction with decompressive craniectomy for refractory ICP in severe TBI, accompanied by higher rates of vegetative state and severe disability. It must be presented as a life-saving rescue intervention requiring goals-of-care alignment.'
  },
  {
    id: 'q7',
    domain: 'cerebrovascular',
    chapterId: 'ch5-ich',
    stem: 'A 71-year-old woman taking daily Aspirin + Clopidogrel presents with a 22 mL deep basal ganglia ICH (GCS 14, non-surgical). Her platelets are 240 × 10⁹/L and BP is 196/104 mmHg. What is the most appropriate management?',
    options: [
      'Transfuse 2 units apheresis platelets and lower SBP to < 110 mmHg',
      'Start Nicardipine targeting SBP 130–150 mmHg and DO NOT transfuse platelets',
      'Start Nitroprusside targeting SBP < 110 mmHg and start prophylactic Phenytoin',
      'Give 4-Factor PCC 50 U/kg and Vitamin K 10 mg IV'
    ],
    answer: 1,
    explanation: 'Per INTERACT-2 and ATACH-2, target smooth SBP reduction to 130–150 mmHg (avoiding < 120 mmHg) with Nicardipine/Clevidipine. Per the PATCH trial (Lancet 2016), platelet transfusion in non-surgical antiplatelet-associated spontaneous ICH INCREASES death and disability.'
  },
  {
    id: 'q8',
    domain: 'cerebrovascular',
    chapterId: 'ch5-ich',
    stem: 'Based on the landmark ENRICH trial (NEJM 2024), which spontaneous ICH patient population derives the clearest 180-day functional benefit from early (< 24h) minimally invasive trans-sulcal parafascicular evacuation?',
    options: [
      'Pontine hemorrhage > 5 mL',
      'Supratentorial LOBAR hemorrhage (30–80 mL)',
      'Small (< 10 mL) thalamic hemorrhage with GCS 15',
      'Pure intraventricular hemorrhage without parenchymal clot'
    ],
    answer: 1,
    explanation: 'The ENRICH trial (NEJM 2024) demonstrated that early minimally invasive parafascicular evacuation within 24h significantly improved 180-day utility-weighted mRS and reduced ICU length of stay specifically for supratentorial LOBAR hemorrhages (30–80 mL).'
  },
  {
    id: 'q9',
    domain: 'cerebrovascular',
    chapterId: 'ch5-ich',
    stem: 'A patient on Warfarin (INR 5.2, weight 80 kg) presents with an acute 35 mL ICH. He has a documented history of Heparin-Induced Thrombocytopenia (HIT). What is the safest rapid reversal strategy?',
    options: [
      'Standard Kcentra (4F-PCC) 35 U/kg + Vitamin K 10 mg IV',
      'Heparin-free aPCC (FEIBA) 50 U/kg + Vitamin K 10 mg IV',
      'Vitamin K 10 mg PO alone and recheck INR in 12 hours',
      'Idarucizumab 5 g IV'
    ],
    answer: 1,
    explanation: 'Standard 4-Factor PCC (Kcentra) contains trace heparin and is contraindicated in HIT/heparin allergy! Use heparin-free activated PCC (FEIBA 50 U/kg, max 5,000 U) plus slow IV Vitamin K 10 mg.'
  },
  {
    id: 'q10',
    domain: 'cerebrovascular',
    chapterId: 'ch6-asah',
    stem: 'On post-bleed Day 6 after endovascular coiling of a ruptured AComm aneurysm, a patient develops new right arm weakness and aphasia. CT excludes hydrocephalus/rebleed. Daily TCD shows Left MCA MFV 190 cm/s and extracranial ICA MFV 35 cm/s (Lindegaard Ratio = 5.4). What is the correct immediate management?',
    options: [
      'Start Triple-H therapy with aggressive fluid loading to CVP > 14 and hemodilution',
      'Discontinue Nimodipine and restrict IV fluids to prevent cerebral edema',
      'Maintain strict euvolemia and initiate Norepinephrine for Induced Hypertension (titrate MAP 100–115 / SBP 160–180) + arrange urgent CTA/DSA for IA vasodilator',
      'Lower SBP < 140 mmHg with Nicardipine'
    ],
    answer: 2,
    explanation: 'Lindegaard Ratio 5.4 (range 3–6) with MFV 190 cm/s confirms moderate-to-severe vasospasm with symptomatic Delayed Cerebral Ischemia (DCI). Prophylactic hypervolemia/Triple-H is obsolete and harmful (AHA/ASA 2023). Treat with strict euvolemia + induced hypertension via Norepinephrine + urgent CTA/DSA for intra-arterial vasodilator/angioplasty.'
  },
  {
    id: 'q11',
    domain: 'seizures_coma',
    chapterId: 'ch7-se',
    stem: 'A 75 kg patient has been having generalized tonic-clonic seizures for 18 minutes despite two 4 mg IV doses of Lorazepam. Based on the ESETT trial, which of the following is an appropriate evidence-based Stage 3 loading dose?',
    options: [
      'IV Levetiracetam 500 mg over 15 minutes',
      'IV Levetiracetam 4,500 mg (60 mg/kg) OR Valproate 3,000 mg (40 mg/kg) OR Fosphenytoin 1,500 mg PE (20 mg PE/kg)',
      'Oral Phenytoin 300 mg via NGT',
      'Repeat Lorazepam 1 mg IV every 20 minutes'
    ],
    answer: 1,
    explanation: 'The ESETT trial (NEJM 2019) proved that full weight-based IV loads of Levetiracetam (60 mg/kg, max 4.5 g), Valproate (40 mg/kg, max 3 g), and Fosphenytoin (20 mg PE/kg, max 1.5 g PE) achieve equivalent ~50% seizure cessation. Underdosing Keppra (e.g., 500–1000 mg) is a common error in established status epilepticus.'
  },
  {
    id: 'q12',
    domain: 'seizures_coma',
    chapterId: 'ch7-se',
    stem: 'After receiving Lorazepam and Levetiracetam for convulsive status epilepticus, a patient\'s visible jerking stops, but 30 minutes later he remains unresponsive with subtle rhythmic eyelid fluttering. What is the highest-priority next step?',
    options: [
      'Assume post-ictal sedation and re-examine in 6 hours',
      'Order STAT Continuous EEG (cEEG) to evaluate for Non-Convulsive Status Epilepticus (NCSE)',
      'Administer Flumazenil 0.5 mg IV immediately',
      'Discharge to general medicine floor'
    ],
    answer: 1,
    explanation: '20–50% of patients treated for convulsive SE transition into electrographic/non-convulsive status epilepticus (NCSE). Failure to return toward baseline or subtle ocular/facial twitching mandates STAT cEEG. Never give Flumazenil to a seizing patient (precipitates intractable seizures).'
  },
  {
    id: 'q13',
    domain: 'seizures_coma',
    chapterId: 'ch8-coma',
    stem: 'A 60-year-old man presents with acute coma, pinpoint reactive pupils, absent horizontal oculocephalic reflexes, and quadriplegia. On careful exam, he blinks twice to command and moves his eyes vertically. What is the diagnosis and emergent test?',
    options: [
      'Opioid overdose — observe after Naloxone only',
      'Ventral pontine lesion / Locked-In Syndrome (suspected Basilar Artery Occlusion) — STAT CTA Head/Neck ± MRI Brain for emergent EVT',
      'Psychogenic coma — reassure family',
      'Uncal herniation — immediate right temporal lobectomy'
    ],
    answer: 1,
    explanation: 'Preserved consciousness with vertical eye movements/blinking plus quadriplegia and horizontal gaze loss is classic Locked-In Syndrome from ventral pontine ischemia (acute Basilar Artery Occlusion). Immediate CTA Head/Neck and urgent EVT evaluation can be life-saving.'
  },
  {
    id: 'q14',
    domain: 'trauma_postarrest',
    chapterId: 'ch9-tbi',
    stem: 'A 28-year-old man sustains severe TBI (GCS 7, bifrontal contusions on NCCT). Which combination of BTF/EBM interventions is CORRECT?',
    options: [
      'SBP ≥ 110 mmHg, CPP 60–70 mmHg, Levetiracetam for 7 days ONLY, NO corticosteroids',
      'SBP ≥ 90 mmHg, Dexamethasone 10 mg IV q6h, prophylactic cooling to 33°C × 72h',
      'SBP ≥ 100 mmHg, Levetiracetam lifelong, 0.45% hypotonic saline maintenance',
      'High-dose Methylprednisolone + Mannitol even if ICP is 10 mmHg'
    ],
    answer: 0,
    explanation: 'BTF guidelines recommend SBP ≥ 110 mmHg for ages 15–49 (≥ 100 for 50–69), CPP 60–70 mmHg, and 7-day seizure prophylaxis only. Corticosteroids increase mortality (CRASH-1) and prophylactic hypothermia showed no benefit with higher pneumonia risk (POLAR).'
  },
  {
    id: 'q15',
    domain: 'trauma_postarrest',
    chapterId: 'ch10-sci',
    stem: 'A 35-year-old cyclist suffers an acute C6 fracture-dislocation with complete paraplegia. BP is 78/46 mmHg, HR is 48 bpm, and extremities are warm and dry. After ruling out occult hemorrhage, what are the correct hemodynamic target and steroid decision?',
    options: [
      'Target MAP 65 mmHg for 24h and start high-dose Methylprednisolone bolus + 24h drip',
      'Target MAP 85–90 mmHg for 7 days with Norepinephrine and DO NOT give high-dose Methylprednisolone',
      'Give Phenylephrine alone targeting SBP 100 mmHg and start Dexamethasone 20 mg IV',
      'Restrict fluids and wait for spinal shock to resolve'
    ],
    answer: 1,
    explanation: 'This is Neurogenic Shock (lesion ≥ T6: hypotension + bradycardia + warm skin). AANS/CNS guidelines recommend maintaining MAP 85–90 mmHg for 7 days (Norepinephrine provides both α₁ vasoconstriction and β₁ chronotropy) and advise AGAINST high-dose methylprednisolone in acute traumatic SCI due to sepsis/infection harm.'
  },
  {
    id: 'q16',
    domain: 'trauma_postarrest',
    chapterId: 'ch11-rosc',
    stem: 'A 59-year-old man remains comatose 18 hours after out-of-hospital cardiac arrest (ROSC achieved in 14 min). He is on Fentanyl and Propofol and his temperature is 36.8°C. His family asks if he will wake up because his pupils are sluggish and he does not move to pain. What is the right clinical response?',
    options: [
      'Declare poor prognosis now based on absent motor response at 18h',
      'Maintain strict fever prevention (≤ 37.5°C per TTM-2), initiate cEEG, and defer formal multimodal neuroprognostication until ≥ 72 hours post-ROSC after sedative washout',
      'Cool aggressively to 31°C for 48 hours as 33°C is proven far superior to normothermia',
      'Order Brain Death apnea test immediately while Propofol is still running'
    ],
    answer: 1,
    explanation: 'Per TTM-2 (NEJM 2021), strict normothermia with active fever prevention (≤ 37.5°C) yields equivalent survival/outcomes to 33°C hypothermia. ERC-ESICM 2025: assess at ≥ 72h post-ROSC, off confounders, if not awake with GCS motor < 6. Poor outcome is likely only with ≥ 2 poor-outcome signs (exam, SSEP N20, EEG, NSE, status myoclonus, CT/MRI).'
  },
  {
    id: 'q17',
    domain: 'neuro_med_monitoring',
    chapterId: 'ch12-neuroinf',
    stem: 'A 62-year-old man presents with fever 39.2°C, stiff neck, confusion (GCS 9), and new left arm weakness. You suspect acute bacterial meningitis. What is the exact sequence of actions?',
    options: [
      'Perform immediate LP first, then send for CT, then give antibiotics once CSF Gram stain returns',
      'Send for NCCT Head first; hold all antibiotics and steroids until after LP so CSF culture stays positive',
      'Draw blood cultures → Give IV Dexamethasone 10 mg + Vancomycin + Ceftriaxone + Ampicillin IMMEDIATELY → STAT NCCT Head → LP if safe',
      'Give Ceftriaxone alone after CT scan; Dexamethasone is only given after CSF confirms S. pneumoniae'
    ],
    answer: 2,
    explanation: 'GCS < 10 and focal weakness mandate CT BEFORE LP — but NEVER delay antibiotics! Draw blood cultures, immediately give Dexamethasone 10 mg IV before/with the first dose of Vancomycin + Ceftriaxone + Ampicillin (age > 50 covers Listeria), then obtain CT followed by LP.'
  },
  {
    id: 'q18',
    domain: 'neuro_med_monitoring',
    chapterId: 'ch13-neuromuscular',
    stem: 'A 44-year-old man with ascending weakness and areflexia (suspected Guillain-Barré Syndrome) has SpO₂ 99% on room air and normal ABG. Bedside spirometry shows Vital Capacity fell from 32 to 17 mL/kg and NIF is -24 cmH₂O; he can only count to 15 in a single breath. What is the correct action?',
    options: [
      'Continue observation since SpO₂ and ABG are completely normal',
      'Start BiPAP overnight and administer IV Methylprednisolone 1 g daily × 5d',
      'Perform elective controlled intubation NOW avoiding Succinylcholine, and initiate IVIg 0.4 g/kg/d × 5d or PLEX (NO steroids)',
      'Intubate using Succinylcholine 1.5 mg/kg IV and wait for EMG before treating'
    ],
    answer: 2,
    explanation: 'He violates the 20/30/40 rule (VC < 20 mL/kg, NIF worse than -30 cmH₂O, Single-Breath Count < 20). Pulse oximetry and ABGs stay normal until abrupt diaphragmatic arrest! Electively intubate (NO BiPAP in GBS; NEVER Succinylcholine due to lethal hyperkalemia) and treat with IVIg or PLEX (steroids are ineffective in GBS).'
  },
  {
    id: 'q19',
    domain: 'neuro_med_monitoring',
    chapterId: 'ch13-neuromuscular',
    stem: 'A woman in Myasthenic Crisis is intubated and started on Plasma Exchange (PLEX). What should you do with her home Pyridostigmine (Mestinon) while she is mechanically ventilated?',
    options: [
      'Double the dose via NGT to speed weaning',
      'Hold Pyridostigmine while intubated to reduce excessive airway secretions, and restart at half-dose ~1 day before extubation',
      'Add IV Magnesium Sulfate 2 g daily for neuromuscular stabilization',
      'Start Ciprofloxacin empirically for pneumonia'
    ],
    answer: 1,
    explanation: 'Holding anticholinesterases (Mestinon) while mechanically ventilated prevents copious cholinergic airway secretions and mucus plugging. Avoid Magnesium and Fluoroquinolones (both severely exacerbate myasthenic weakness!).'
  },
  {
    id: 'q20',
    domain: 'neuro_med_monitoring',
    chapterId: 'ch14-demyelinating',
    stem: 'A 31-year-old woman presents with acute severe bilateral visual loss and 5-segment longitudinally extensive transverse myelitis (LETM) on MRI. After 3 days of IV Methylprednisolone 1 g/day, she remains paraplegic and you plan urgent rescue Plasma Exchange (PLEX). What critical blood test MUST be drawn BEFORE the first PLEX session?',
    options: [
      'Serum Neuron-Specific Enolase (NSE)',
      'Serum Aquaporin-4 IgG (AQP4-IgG) and MOG-IgG cell-based assays',
      'Serum Anti-PF4 antibody',
      'Serum Ammonia and Lactate'
    ],
    answer: 1,
    explanation: 'PLEX removes circulating pathogenic IgG antibodies and can cause false-negative serological results. Always draw serum AQP4-IgG and MOG-IgG BEFORE starting PLEX — crucial because standard MS drugs worsen NMOSD and MOGAD requires a prolonged steroid taper.'
  },
  {
    id: 'q21',
    domain: 'neuro_med_monitoring',
    chapterId: 'ch15-pharm',
    stem: 'A patient with refractory status epilepticus has been on Propofol 75 mcg/kg/min for 52 hours. Labs suddenly reveal lactate 7.4 mmol/L, K⁺ 6.1 mmol/L, CK 18,500 U/L, lipemic serum, and new right precordial ST-elevation (Brugada-like). What is the diagnosis and immediate action?',
    options: [
      'Neuroleptic Malignant Syndrome — give Dantrolene and continue Propofol',
      'Propofol Infusion Syndrome (PRIS) — STOP Propofol IMMEDIATELY, switch sedation to Midazolam/Ketamine, and treat hyperkalemia/acidosis',
      'Heparin-Induced Thrombocytopenia — start Argatroban',
      'Normal response to burst suppression — recheck labs tomorrow'
    ],
    answer: 1,
    explanation: 'High-dose prolonged Propofol (> 50 mcg/kg/min for > 24–48h) causes fatal Propofol Infusion Syndrome (PRIS): lactic acidosis, rhabdomyolysis, hyperkalemia, lipemia, Brugada-like ECG, and cardiac collapse. Stop Propofol STAT!'
  },
  {
    id: 'q22',
    domain: 'neuro_med_monitoring',
    chapterId: 'ch16-monitoring',
    stem: 'You are preparing to evaluate a patient with catastrophic ICH for Death by Neurologic Criteria (Brain Death). His core temperature is 34.8°C, BP is 118/72 on Norepinephrine, and Cisatracurium was stopped 2 hours ago (TOF shows 1/4 twitches). Can you perform the Brain Death examination now?',
    options: [
      'Yes — vasopressors are allowed and 2 hours is sufficient',
      'No — MUST rewarm core temperature to ≥ 36.0°C AND confirm complete neuromuscular blockade clearance (TOF 4/4 twitches) BEFORE testing',
      'Yes — proceed directly to the Apnea Test and skip brainstem reflexes',
      'No — vasopressors are an absolute contraindication to Brain Death testing'
    ],
    answer: 1,
    explanation: 'Vasopressors ARE permitted to maintain SBP ≥ 100 mmHg, but core temperature MUST be ≥ 36.0°C and paralytics MUST be fully cleared (confirmed by Train-of-Four 4/4 twitches) before initiating any clinical DNC examination.'
  },
  {
    id: 'q23',
    domain: 'neuro_med_monitoring',
    chapterId: 'ch16-monitoring',
    stem: 'During a formal Apnea Test for Brain Death determination (baseline PaCO₂ 40 mmHg), the patient shows zero chest or abdominal respiratory effort over 9 minutes on 6 L/min tracheal O₂. Repeat ABG shows PaCO₂ 64 mmHg (pH 7.22). How do you interpret this test?',
    options: [
      'Inconclusive — PaCO₂ must reach ≥ 80 mmHg',
      'Negative — repeat after 24 hours',
      'Positive (supports Death by Neurologic Criteria: absent respiratory effort with PaCO₂ ≥ 60 mmHg AND ≥ 20 mmHg rise above baseline)',
      'Invalid — mandatory 4-vessel angiogram required even when clinical exam & apnea test are complete'
    ],
    answer: 2,
    explanation: 'Per AAN/AAP/CNS/SCCM 2023 Brain Death Guidelines, an apnea test is POSITIVE when there is zero respiratory movement AND post-test PaCO₂ is ≥ 60 mmHg AND ≥ 20 mmHg above baseline (here 64 ≥ 60 and +24 ≥ 20). Ancillary testing is required ONLY when clinical exam or apnea testing cannot be completed safely.'
  },
  {
    id: 'q24',
    domain: 'cerebrovascular',
    chapterId: 'ch4-ais',
    stem: 'A patient develops sudden severe headache, vomiting, and a 6-point worsening on NIHSS 4 hours after receiving IV Tenecteplase for AIS. STAT NCCT shows a new 25 mL parenchymal hemorrhage. Fibrinogen returns at {{1.1 g/L|110 mg/dL}}. What is the targeted hemostatic reversal therapy?',
    options: [
      'Vitamin K 10 mg IV + Protamine 50 mg IV',
      'Cryoprecipitate 10 units IV STAT (target fibrinogen > {{1.5–2.0 g/L|150–200 mg/dL}}) ± Tranexamic Acid if delayed + tighten BP control + STAT Neurosurgery',
      'Idarucizumab 5 g IV',
      'Observation only since TNK has a short half-life'
    ],
    answer: 1,
    explanation: 'Post-thrombolysis symptomatic ICH causes profound hypofibrinogenemia. Immediately obtain STAT NCCT, check fibrinogen/coags, administer Cryoprecipitate 10 units IV (re-dose if fibrinogen remains < {{1.5–2.0 g/L|150–200 mg/dL}}), consider TXA 10–15 mg/kg IV if cryo unavailable/delayed, lower BP target, and consult Neurosurgery.'
  }
];

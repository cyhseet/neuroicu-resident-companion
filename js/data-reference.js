// Rounds, Neuro Exam, Localization Atlas & Diagnostics Reference Dataset
window.NICU_REF = {
  roundingSystems: [
    { system: 'Problem List & One-Liner', items: 'Age/sex, primary neuro diagnosis, procedure/post-op day, active complications (e.g., "68M L MCA AIS s/p TNK + EVT, Day 1, monitoring for malignant edema").' },
    { system: 'Neurological', items: 'GCS / FOUR score, pupillary size/reactivity & NPi, cranial nerves, focal motor exam, ICP/CPP trends, EVD level & hourly CSF output, PbtO₂/TCD/cEEG findings, analgosedation plan & RASS.' },
    { system: 'Cardiovascular', items: 'HR/rhythm, etiology-specific BP target (SBP/MAP goals), antihypertensive or vasopressor drips & titration trend, volume status, arterial line waveform.' },
    { system: 'Pulmonary', items: 'Vent mode & settings (TV 6–8 mL/kg IBW, PEEP, FiO₂), ABG (PaO₂ 80–100, PaCO₂ 35–45), secretions/suction frequency, daily SBT & extubation/trach readiness.' },
    { system: 'Renal / Fluids / Electrolytes', items: 'Hourly urine output, 24h fluid balance (strict euvolemia goal), serum Na⁺ (135–145 or 145–155 if high ICP), K⁺/Mg²⁺/PO₄³⁻ repletion, serum osmolality & osmolal gap if on osmotherapy.' },
    { system: 'Hematology / Coagulation', items: 'Hb ({{g/L|g/dL}}), Platelets, INR/aPTT/Fibrinogen, anticoagulation reversal status, chemical vs. mechanical DVT prophylaxis, HIT surveillance if on heparin.' },
    { system: 'Infectious Disease', items: 'Temp curve (strict normothermia < 37.5°C), WBC/CRP/procalcitonin, blood/sputum/urine/CSF cultures, antibiotic day count & de-escalation, line/Foley/EVD duration.' },
    { system: 'GI / Nutrition / Endocrine', items: 'Enteral nutrition initiation (< 24–48h) & caloric goal, swallow screen/NPO status, bowel regimen, capillary glucose (target {{7.8–10.0 mmol/L|140–180 mg/dL}}), stress ulcer prophylaxis.' }
  ],

  fastHugsBid: [
    { key: 'F', title: 'Feeding', detail: 'Start enteral nutrition within 24–48h if hemodynamically stable; keep NPO until formal swallow screen in stroke/bulbar weakness.' },
    { key: 'A', title: 'Analgesia', detail: 'Analgesia-first using short-acting opioids (e.g., Fentanyl) to minimize exam interference.' },
    { key: 'S', title: 'Sedation', detail: 'Light sedation (Propofol / Dexmedetomidine; target RASS -1 to 0); avoid benzodiazepines unless SE/withdrawal; daily sedation vacation if ICP stable.' },
    { key: 'T', title: 'Thromboembolism Prophylaxis', detail: 'SCDs on admission; start chemical DVT ppx (UFH/LMWH) at 24–48h once hemorrhage stability or aneurysm securing is confirmed.' },
    { key: 'H', title: 'Head of Bed ≥ 30°', detail: 'HOB ≥ 30° & head midline to promote jugular venous drainage and lower ICP (keep flat only if perfusion-dependent ischemic stroke).' },
    { key: 'U', title: 'Ulcer Prophylaxis', detail: 'PPI or H2RA if mechanically ventilated > 48h, coagulopathy, GI bleed history, or high-dose pulse steroids.' },
    { key: 'G', title: 'Glycemic Control', detail: 'Target {{7.8–10.0 mmol/L|140–180 mg/dL}}; strictly avoid hypoglycemia (< {{3.9 mmol/L|70 mg/dL}}) and wide swings.' },
    { key: 'S2', title: 'Spontaneous Breathing Trial (SBT)', detail: 'Daily ventilator weaning & extubation screen (assess cough, gag, secretions < q2h, airway protection).' },
    { key: 'B', title: 'Bowel Care', detail: 'Proactive stool softeners/laxatives to prevent constipation and Valsalva-induced ICP spikes (critical in aSAH/ICH).' },
    { key: 'I', title: 'Indwelling Line Review', detail: 'Daily check to remove unnecessary central lines, femoral lines (< 48h), arterial lines, urinary catheters, and EVD weaning plan.' },
    { key: 'D', title: 'Delirium Screen', detail: 'CAM-ICU or ICDSC every shift; treat reversible triggers (infection, Na⁺, hypoxia, urinary retention, medications, sleep disruption).' }
  ],

  neuroExam: [
    {
      section: '1. Mental Status & Arousal',
      points: [
        'Arousal & Attention: Alert / drowsy / stuporous / comatose; eyes open to voice vs. sternal rub vs. central pain; spell WORLD backwards, count 20 → 1, digit span (normal ≥ 7).',
        'Language: Fluency, naming (high- & low-frequency objects), repetition ("No ifs, ands, or buts"), comprehension (1-step, 2-step, midline & appendicular commands).',
        'Memory, Visuospatial & Executive: 3-object recall, clock drawing / line bisection / double simultaneous extinction (neglect), animal fluency (> 20/min normal), oral trails, go/no-go.'
      ]
    },
    {
      section: '2. Cranial Nerves & Brainstem Reflexes',
      points: [
        'CN II/III (Pupils & Vision): Size (mm), symmetry, direct/consensual reactivity, NPi (normal > 3.0), ptosis, visual acuity, 4-quadrant visual fields / blink to threat, fundoscopy (papilledema, retinal hemorrhage).',
        'CN III/IV/VI (Eye Movements): Conjugate gaze, gaze preference ("looks toward hemispheric infarct, away from seizure or pontine lesion"), vertical gaze (locked-in / Parinaud), skew deviation.',
        'CN V/VII: Facial sensation (V1–V3), Corneal reflex (afferent V1 → efferent VII), upper vs. lower facial symmetry (forehead spared in UMN; entire hemiface weak in LMN).',
        'CN VIII (Vestibular/Brainstem): Oculocephalic ("Doll\'s eyes" — ONLY if C-spine cleared!) and Oculovestibular (Cold calorics: 50 mL ice water after verifying intact TM → slow phase toward cold ear, fast nystagmus away [COWS]).',
        'CN IX/X/XI/XII: Palate elevation, Gag reflex, Tracheal Cough reflex (CN X), SCM/trapezius strength, tongue midline/bulk/fasciculations.'
      ]
    },
    {
      section: '3. Motor, Tone & Abnormal Movements',
      points: [
        'Inspect bulk (atrophy, fasciculations) and involuntary movements (myoclonus, tremor, dystonia, asterixis, subtle ictal twitching).',
        'Tone: Flaccid (acute shock/LMN), spastic/clasp-knife (UMN), rigid/lead-pipe/cogwheeling (extrapyramidal).',
        'Strength: Pronator drift (sensitive UMN sign), MRC 0–5 grading across myotomes; in coma assess best motor response to central noxious stimuli (localizing vs. withdrawal vs. decorticate flexion vs. decerebrate extension).'
      ]
    },
    {
      section: '4. Sensory, Cerebellar, Reflexes & Gait',
      points: [
        'Sensory: Spinothalamic (pain/temp), Dorsal columns (vibration/proprioception/light touch), truncal sensory level & perianal/saddle sensation (if cord lesion suspected), double simultaneous extinction.',
        'Cerebellar: Finger-nose-finger, heel-knee-shin, rapid alternating movements, truncal ataxia/titubation, nystagmus.',
        'Reflexes: DTRs 0–4+ (3+ = spread beyond tendon; 4+ = clonus), plantar response (Babinski), Hoffman sign, jaw jerk, frontal release signs (grasp, glabellar, palmomental).'
      ]
    }
  ],

  strokeSyndromes: [
    { name: 'ACA Territory', anatomy: 'Medial frontal & parietal lobes', features: 'Contralateral leg > arm weakness/sensory loss, abulia, akinetic mutism, urinary incontinence, grasp reflex.' },
    { name: 'Recurrent Artery of Heubner (A1)', anatomy: 'Anteroinferior caudate, putamen, anterior limb internal capsule', features: 'Contralateral face & arm weakness (sparing leg) ± abulia.' },
    { name: 'MCA — Superior M2 Division', anatomy: 'Frontal operculum & superior parietal/precentral cortex', features: 'Contralateral face & arm > leg weakness/numbness; Broca (expressive) aphasia (dominant) or hemineglect (non-dominant).' },
    { name: 'MCA — Inferior M2 Division', anatomy: 'Superior temporal & inferior parietal cortex', features: 'Contralateral homonymous hemianopia / superior quadrantanopia; Wernicke (receptive) aphasia (dominant) or constructional apraxia/neglect (non-dominant); minimal hemiparesis.' },
    { name: 'Gerstmann Syndrome', anatomy: 'Dominant inferior parietal lobe (angular gyrus)', features: 'Agraphia, acalculia, finger agnosia, left-right disorientation.' },
    { name: 'Unilateral PCA Territory', anatomy: 'Occipital lobe, inferomedial temporal lobe, posterior thalamus', features: 'Contralateral homonymous hemianopia with macular sparing ± alexia without agraphia (dominant + splenium of corpus callosum).' },
    { name: 'Balint Syndrome (Bilateral PCA)', anatomy: 'Bilateral parieto-occipital watershed', features: 'Optic ataxia, ocular apraxia, simultanagnosia.' },
    { name: 'Dejerine-Roussy (Thalamic)', anatomy: 'Ventral posterolateral (VPL) thalamus (PCA penetrators)', features: 'Contralateral hemisensory loss followed by severe burning contralateral hemibody pain.' },
    { name: 'Weber Syndrome', anatomy: 'Ventral midbrain (cerebral peduncle + CN III fascicle)', features: 'Ipsilateral CN III palsy (down-and-out + ptosis + dilated pupil) + contralateral hemiparesis.' },
    { name: 'Claude / Benedikt Syndrome', anatomy: 'Midbrain tegmentum (CN III + red nucleus ± medial lemniscus)', features: 'Ipsilateral CN III palsy + contralateral ataxia/rubral tremor (Claude) + contralateral hemisensory loss/chorea (Benedikt).' },
    { name: 'Millard-Gubler Syndrome', anatomy: 'Ventral caudal pons (basis pontis + CN VI & VII)', features: 'Ipsilateral CN VI (abduction) & LMN CN VII palsy + contralateral hemiparesis.' },
    { name: 'Foville Syndrome', anatomy: 'Caudal pontine tegmentum (PPRF + CN VI/VII + CST)', features: 'Ipsilateral horizontal gaze palsy (PPRF) & LMN facial palsy + contralateral hemiparesis.' },
    { name: 'Locked-In Syndrome', anatomy: 'Bilateral ventral pons (basilar artery occlusion)', features: 'Quadriplegia, aphonia, bilateral CN VI/horizontal gaze palsy with PRESERVED consciousness & vertical eye movements/blinking.' },
    { name: 'Wallenberg (Lateral Medullary)', anatomy: 'Lateral medulla (Vertebral > PICA)', features: 'Ipsilateral facial pain/temp loss (CN V), ipsilateral Horner syndrome, ipsilateral ataxia, vertigo/nystagmus, dysphagia/hoarseness (CN IX/X) + contralateral body pain/temp loss.' },
    { name: 'Dejerine (Medial Medullary)', anatomy: 'Medial medulla (Anterior spinal artery)', features: 'Ipsilateral tongue deviation/weakness (CN XII) + contralateral hemiparesis + contralateral vibration/proprioception loss (medial lemniscus).' }
  ],

  cordSyndromes: [
    { name: 'Craniocervical Junction', features: 'Neck pain, head tilt, downbeat nystagmus, UMN quadriparesis, respiratory compromise.' },
    { name: 'Cervical Cord Lesion', features: 'Neck pain, LMN weakness in UE at lesion level + bilateral UMN weakness below, sensory level, bowel/bladder dysfunction; C3–C5 risks phrenic/diaphragm failure.' },
    { name: 'Thoracic Cord Lesion', features: 'Back pain, band-like radicular signs, spastic paraparesis, truncal sensory level, bowel/bladder retention.' },
    { name: 'Anterior Cord Syndrome', features: 'Loss of motor (CST) + pain/temperature (spinothalamic) + bowel/bladder below lesion, with SPARED vibration/proprioception (dorsal columns). Classic for anterior spinal artery ischemia.' },
    { name: 'Central Cord Syndrome', features: 'Upper extremity weakness >> lower extremity weakness (cape-like suspended pain/temp loss), intact dorsal columns; classic in elderly hyperextension injury.' },
    { name: 'Brown-Séquard (Hemisection)', features: 'Ipsilateral UMN weakness & vibration/proprioception loss below lesion + contralateral pain/temperature loss (1–2 levels below).' },
    { name: 'Conus Medullaris Syndrome', features: 'Early symmetric saddle anesthesia, abrupt severe areflexic bowel/bladder/sexual dysfunction, minimal or symmetric leg weakness (L1–L2 vertebral level).' },
    { name: 'Cauda Equina Syndrome', features: 'Severe low back & asymmetric radicular leg pain, asymmetric flaccid/areflexic paraparesis, saddle anesthesia, late urinary retention (neurosurgical emergency!).' }
  ],

  tcdVessels: [
    { artery: 'MCA (M1)', normalMfv: '40–80 (avg 65)', vasospasm: '> 120', window: 'Transtemporal', depth: '30–60 mm', flow: 'Towards', carotidComp: 'Diminish' },
    { artery: 'ACA / MCA Bifurcation', normalMfv: '—', vasospasm: '—', window: 'Transtemporal', depth: '55–65 mm', flow: 'Bidirectional', carotidComp: '—' },
    { artery: 'ACA (A1)', normalMfv: '35–60 (avg 50)', vasospasm: '> 110', window: 'Transtemporal', depth: '60–80 mm', flow: 'Away', carotidComp: 'Diminish' },
    { artery: 'PCA (P1 / P2)', normalMfv: '30–55 (avg 40)', vasospasm: '> 80', window: 'Transtemporal', depth: '60–70 mm', flow: 'P1 Towards / P2 Away', carotidComp: 'No change' },
    { artery: 'Extracranial ICA (eICA)', normalMfv: '37 (normal ref)', vasospasm: 'Lindegaard denom.', window: 'Submandibular', depth: '35–70 mm', flow: 'Away', carotidComp: '—' },
    { artery: 'Terminal ICA (tICA)', normalMfv: '55–65 (avg 60)', vasospasm: '> 120', window: 'Transtemporal', depth: '55–65 mm', flow: 'Towards', carotidComp: 'Obliteration' },
    { artery: 'Ophthalmic Artery', normalMfv: '20', vasospasm: '> 50', window: 'Transorbital', depth: '40–60 mm', flow: 'Towards', carotidComp: 'Obliteration' },
    { artery: 'Carotid Siphon', normalMfv: '55', vasospasm: '> 110', window: 'Transorbital', depth: '55–70 mm', flow: 'Away / Towards', carotidComp: 'Obliteration' },
    { artery: 'Vertebral Artery', normalMfv: '25–50 (avg 40)', vasospasm: '> 80', window: 'Suboccipital', depth: '60–90 mm', flow: 'Away', carotidComp: '—' },
    { artery: 'Basilar Artery', normalMfv: '25–60 (avg 40)', vasospasm: '> 90 (Mod 90–120; Sev > 120)', window: 'Suboccipital', depth: '80–120 mm', flow: 'Away', carotidComp: '—' }
  ],

  tcdActionMatrix: [
    { exam: 'Normal', tcd: 'Normal', action: 'Continue routine surveillance (Nimodipine, euvolemia, daily TCD).' },
    { exam: 'Normal', tcd: 'Abnormal (↑MFV / LR > 3)', action: 'Obtain CTA + CT Perfusion; heighten bedside neuro exam vigilance.' },
    { exam: 'Deteriorating', tcd: 'Normal', action: 'Exclude hydrocephalus/rebleed/seizure → Trial Induced HTN + CTA/CTP (distal/microvascular DCI).' },
    { exam: 'Deteriorating', tcd: 'Abnormal', action: 'STAT Induced HTN (Norepinephrine) + urgent Cerebral Angiogram (DSA) for IA vasodilator / angioplasty.' },
    { exam: 'Comatose', tcd: 'Normal', action: 'Consider surveillance CTA/CTP & continuous EEG (cEEG) to detect silent DCI or NCSE.' },
    { exam: 'Comatose', tcd: 'Abnormal', action: 'STAT NCCT Head + urgent DSA / CTA + cEEG.' }
  ],

  csfPatterns: [
    { etiology: 'Normal Adult CSF', op: '10–18 cmH₂O (up to 25 obese)', wbc: '0–5 (Lymphs)', protein: '{{0.15–0.45 g/L|15–45 mg/dL}}', glucose: '≥ 60% serum (> {{2.5 mmol/L|45 mg/dL}})', pearl: 'Measure OP in lateral decubitus with legs extended; process within 4h to avoid cell lysis.' },
    { etiology: 'Acute Bacterial Meningitis', op: 'Markedly ↑ (> 25–30)', wbc: '> 1,000 (> 80% PMNs)', protein: '> {{1.5 g/L|150 mg/dL}}', glucose: '< {{2.2 mmol/L|40 mg/dL}} (ratio < 0.4)', pearl: 'Gram stain + bacterial culture + BioFire ME PCR. Do NOT delay antibiotics for LP.' },
    { etiology: 'Viral / HSV Encephalitis', op: 'Normal – Mild ↑', wbc: '50–500 (Lymphs)', protein: 'Mild ↑ ({{0.5–1.5 g/L|50–150 mg/dL}})', glucose: 'Normal', pearl: 'HSV-1 encephalitis often shows elevated RBCs (hemorrhagic temporal necrosis); send HSV-1/2 PCR.' },
    { etiology: 'TB / Fungal Meningitis', op: 'Very High (esp. Crypto)', wbc: '100–500 (Lymphs)', protein: 'Very High (> {{2.0 g/L|200 mg/dL}})', glucose: 'Markedly Low (< {{1.1 mmol/L|20 mg/dL}})', pearl: 'Send Cryptococcal Ag (fast & sensitive), AFB smear/culture, GeneXpert MTB/RIF, fungal culture.' },
    { etiology: 'Guillain-Barré (GBS)', op: 'Normal', wbc: '< 5–10 (Normal)', protein: 'Elevated (> {{0.55–1.0 g/L|55–100 mg/dL}})', glucose: 'Normal', pearl: 'Classic cytoalbuminologic dissociation; may be normal in first 48h of symptoms.' },
    { etiology: 'SAH (CT-Negative)', op: 'Elevated', wbc: 'Mildly ↑ (blood ratio)', protein: '↑ (+{{0.01 g/L|1 mg/dL}} per 1,000 RBC)', glucose: 'Normal', pearl: 'Non-clearing RBCs from Tube 1 → Tube 4 + spectrophotometer Xanthochromia (peaks ≥ 12h post-bleed).' }
  ],

  bloodAging: [
    { stage: 'Hyperacute (< 24h)', state: 'Oxyhemoglobin', t1: 'Isointense', t2: 'Bright (Hyperintense)', ct: 'Bright (Hyperdense)' },
    { stage: 'Acute (1–3 days)', state: 'Deoxyhemoglobin', t1: 'Isointense / Dark', t2: 'Dark (Hypointense)', ct: 'Bright (Hyperdense)' },
    { stage: 'Early Subacute (3–7 days)', state: 'Intracellular Methemoglobin', t1: 'Bright (Hyperintense)', t2: 'Dark (Hypointense)', ct: 'Less bright' },
    { stage: 'Late Subacute (1 wk – 1 mo)', state: 'Extracellular Methemoglobin', t1: 'Bright (Hyperintense)', t2: 'Bright (Hyperintense)', ct: 'Iso- to Hypodense' },
    { stage: 'Chronic (> 1 mo)', state: 'Hemosiderin / Ferritin', t1: 'Dark (Hypointense)', t2: 'Dark (SWI Blooming)', ct: 'Dark (Hypodense)' }
  ],

  hounsfieldUnits: [
    { tissue: 'Air', hu: '-1000 HU' },
    { tissue: 'Fat / Adipose', hu: '-100 HU' },
    { tissue: 'CSF / Water', hu: '0 HU' },
    { tissue: 'White Matter', hu: '25–30 HU' },
    { tissue: 'Gray Matter', hu: '35–40 HU' },
    { tissue: 'Tumor (typical)', hu: '30–60 HU' },
    { tissue: 'Acute Blood', hu: '60–85 HU' },
    { tissue: 'Calcium', hu: '~100+ HU' },
    { tissue: 'Cortical Bone', hu: '+1000 HU' }
  ],

  contrastPrep: [
    { mode: 'Standard / Slow Prep (Elective)', regimen: 'Prednisone 50 mg PO at 13h, 7h, and 1h (or 12h & 2h) pre-CT + Diphenhydramine 50 mg PO/IV 1h pre-CT.' },
    { mode: 'Rapid Prep (Urgent ~4–5h)', regimen: 'IV Methylprednisolone 40 mg (or Hydrocortisone 200 mg IV) at 4h pre-CT + Diphenhydramine 50 mg IV 1h pre-CT.' },
    { mode: 'Emergent / STAT Prep (Code Stroke / Life-Threatening)', regimen: 'IV Hydrocortisone 200 mg STAT + Diphenhydramine 50 mg IV STAT (do NOT delay life-saving emergent CTA/DSA in severe anaphylaxis-free prior mild reactions; prepare airway/epinephrine if severe prior reaction).' }
  ],

  icpPbto2Matrix: [
    { scenario: 'Type A: ICP < 22 & PbtO₂ > 20', status: 'Normal Physiology', tone: 'emerald', actions: 'Maintain Tier 0 neuroprotective baseline (HOB 30°, midline, normothermia, normocapnia, euvolemia).' },
    { scenario: 'Type B: High ICP (≥ 22) & Normal PbtO₂ (> 20)', status: 'Intracranial Hypertension', tone: 'amber', actions: 'Tier 1: HOB/neck check, fever/pain/sedation, PaCO₂ 35–45, EVD drainage, 3% HTS or Mannitol. Tier 2: PaCO₂ 30–35 bridge, repeat CT, surgical lesion check. Tier 3: Craniectomy, barbiturate coma, NMB.' },
    { scenario: 'Type C: Normal ICP (< 22) & Low PbtO₂ (< 20)', status: 'Isolated Brain Hypoxia', tone: 'sky', actions: 'Tier 1: Verify probe with FiO₂ test; boost CPP to 70 mmHg (fluids/pressor); raise FiO₂/PEEP; cEEG for occult seizures; treat fever. Tier 2: Transfuse PRBC for Hb > {{90–100 g/L|9–10 g/dL}}; drain CSF to ICP < 10; allow PaCO₂ 40–45.' },
    { scenario: 'Type D: High ICP (≥ 22) & Low PbtO₂ (< 20)', status: 'Critical Dual Crisis', tone: 'rose', actions: 'Simultaneously treat ICP (HTS/Mannitol, EVD, sedation, surgical check) AND restore O₂ delivery (increase FiO₂/PEEP, optimize CPP up to 70, transfuse if anemic, rule out seizures on cEEG). Escalate early to Tier 3 if refractory.' }
  ],

  htsSlidingScale: [
    { na: '< 140 mmol/L', icpHigh: 'Increase 3% NaCl rate by +20 mL/hr (max 100 mL/hr)', icpNormal: 'Continue current rate' },
    { na: '141–150 mmol/L', icpHigh: 'Increase 3% NaCl rate by +10 mL/hr (max 100 mL/hr)', icpNormal: 'Continue current rate' },
    { na: '151–155 (160) mmol/L', icpHigh: 'Increase by +5 mL/hr (verify target ceiling with attending; max 100 mL/hr)', icpNormal: 'Continue current rate; monitor Na⁺ q4h' },
    { na: '> 155–160 mmol/L', icpHigh: 'STOP 3% NaCl infusion immediately; recheck Na⁺ in 2h; notify NICU Senior/Attending', icpNormal: 'STOP 3% NaCl infusion; recheck Na⁺ in 2h' }
  ],

  dncChecklist: [
    { id: 'dnc-1', step: '1. Prerequisite', item: 'Established irreversible, catastrophic etiology of coma confirmed on neuroimaging.' },
    { id: 'dnc-2', step: '1. Prerequisite', item: 'Core temperature normalized ≥ 36.0°C.' },
    { id: 'dnc-3', step: '1. Prerequisite', item: 'Systolic Blood Pressure ≥ 100 mmHg (or MAP ≥ 60–70 mmHg; vasopressors permitted).' },
    { id: 'dnc-4', step: '1. Prerequisite', item: 'Complete clearance of sedatives, opioids, alcohol, & paralytics (≥ 5 half-lives; Train-of-Four 4/4 twitches verified).' },
    { id: 'dnc-5', step: '1. Prerequisite', item: 'Severe metabolic, acid-base, electrolyte, hepatic, & endocrine confounders excluded.' },
    { id: 'dnc-6', step: '2. Clinical Exam', item: 'Deep coma: ZERO cerebral motor response in all 4 limbs to central noxious stimuli (supraorbital / TMJ / nailbed).' },
    { id: 'dnc-7', step: '2. Clinical Exam', item: 'Absent Pupillary Light Reflex bilaterally (mid-position/dilated 4–9 mm, fixed, NPi = 0).' },
    { id: 'dnc-8', step: '2. Clinical Exam', item: 'Absent Corneal Reflexes bilaterally (CN V/VII).' },
    { id: 'dnc-9', step: '2. Clinical Exam', item: 'Absent Oculocephalic (if C-spine clear) AND Oculovestibular (50 mL ice water each ear, intact TM) reflexes.' },
    { id: 'dnc-10', step: '2. Clinical Exam', item: 'Absent Gag Reflex (CN IX/X) AND absent Tracheal Cough Reflex on deep suctioning (CN X).' },
    { id: 'dnc-11', step: '3. Apnea Test', item: 'Pre-oxygenated 100% FiO₂ × 10 min (baseline PaCO₂ 35–45 mmHg, PaO₂ > 200), disconnected with 6 L/min O₂ at carina × 8–10 min: ZERO respiratory effort AND post-test PaCO₂ ≥ 60 mmHg (and ≥ 20 mmHg above baseline).' },
    { id: 'dnc-12', step: '4. Ancillary (Only if Needed)', item: 'If any clinical reflex or apnea test could not be completed safely: confirmed absent intracranial blood flow on 4-vessel DSA, Radionuclide SPECT, or TCD.' }
  ],

  postRoscEeg: [
    { category: 'Highly Malignant EEG', tone: 'rose', patterns: 'Suppressed background (< 10 µV) without discharges; suppressed background with continuous periodic discharges; burst-suppression background (≥ 50% suppression) with or without discharges.' },
    { category: 'Malignant EEG', tone: 'amber', patterns: 'Abundant periodic/rhythmic discharges; unequivocal electrographic seizures; discontinuous or low-voltage (< 20 µV) background; reversed AP gradient; absent background reactivity to noxious/auditory stimuli.' },
    { category: 'Benign EEG', tone: 'emerald', patterns: 'Absence of all malignant features above — continuous, normal-voltage, reactive background (strongly favors neurological recovery).' }
  ]
};

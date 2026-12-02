# NeuroICU Resident Companion

An institution-neutral, zero-build, offline-ready web application for junior residents and medical officers rotating through the **Neuroscience Intensive Care Unit (NeuroICU)**.

## Key Features
- **Default SI Units (`mmol/L`, `g/L`)** with 1-click toggle to US units (`mg/dL`, `g/dL`) across protocols, diagnostic references, and calculators.
- **16 ENLS / NCS-Aligned Emergency Protocols**, each organized into:
  - Interactive First-Hour & Shift Checklists
  - Visual Stepwise Decision Flowcharts
  - Clinical Targets, Protocols & Critical Safety Banners
  - Red-Flag Differentials & Mimics
  - Landmark Evidence-Based Medicine (EBM) Trial Summaries (AcT, DAWN/DEFUSE-3, SELECT-2, ENCHANTED-2/OPTIMAL-BP/BEST-II, INTERACT-2/ATACH-2, PATCH, ENRICH, ISAT, ESETT, RAMPART, RESCUEicp, CRASH-1/3, TTM-2, PROPHY-VAP, AAN Brain Death 2023)
- **Hyperacute Stroke Tenecteplase (TNK) Module & Weight-Based Calculator**:
  - Dedicated `0.25 mg/kg` (max `25 mg`, `5 mg/mL`) AIS dosing calculator showing both standard weight-tiered stroke doses and exact weight calculations, vial waste tracking (`50 mg` vs. `25 mg` vials), optional Alteplase (`0.9 mg/kg`) fallback comparison, 7-item Pre-Administration Safety Gate, reconstitution & `0.9% NaCl` line compatibility instructions, and post-TNK ICH / angioedema management.
- **9 Interactive Bedside Calculators:** Tenecteplase (TNK), 11-item NIHSS, GCS & FOUR Score, ICH Volume (`ABC/2`) & ICH Score, aSAH Grading Suite (Hunt & Hess / WFNS / Modified Fisher), TCD & Lindegaard Ratio, CPP & SI/US Osmolal Gap, Neuromuscular 20/30/40 Rule, and Weight-Based NICU Emergency Drugs.
- **Pharmacotherapy & Reversal Deck:** 8 IV Antihypertensives, 5 Vasopressors/Inotropes + Shock DOC, Condition-Specific BP Target Matrix, Anticoagulation & Thrombolytic Reversal, and High-Alert Toxicity Watch (PRIS, HIT, Mannitol AKI, DRESS).
- **Rounds, Exam & Diagnostics Toolkit:** Systems-based ICU rounding template, interactive FAST HUGS BID bundle, structured Neuro Exam, Stroke & Spinal Cord Localization Atlas, full TCD Vessel Reference, CSF Pattern Guide + Interactive Traumatic Tap Corrector, MRI/CT Blood Aging & Contrast Allergy Prep, Combined ICP/PbtO₂ Matrix, 3% HTS Sliding Scale, and 4-Step Brain Death (DNC) Checklist.
- **Module E — On-Call Knowledge Check:** 24 clinical vignette questions mapped to chapters and landmark trials with instant EBM rationales and score tracking.
- **Zero-PHI & Offline Capable:** Works both offline directly via `index.html` and as an installable PWA when hosted over HTTPS (e.g., GitHub Pages).

## Running Locally
Simply open `index.html` in any modern desktop or mobile browser — no build step or Node.js required.

## Deploying Live via GitHub Pages
1. Push this repository to GitHub (e.g., `nicu-resident-companion`).
2. In your GitHub repository, go to **Settings → Pages**.
3. Under **Build and deployment → Source**, choose **Deploy from a branch**, select branch **`main`** and folder **`/ (root)`**, and click **Save**.
4. Within ~30–60 seconds, your app will be live at `https://<your-username>.github.io/<repo-name>/` and installable onto residents' phones ("Add to Home Screen").

---
*Clinical Disclaimer: Educational and shift-reference tool for junior residents. Always verify medication dosing, contraindications, and legal Brain Death procedures against institutional formulary/policy and confirm clinical plans with your Neurocritical Care attending.*

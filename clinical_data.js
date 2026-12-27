// clinical_data.js — top-20 + batches 21-50, 51-80, 81-110, 111-140,
// 141-170, 171-200, 201-230, 231-260, 261-290, 291-320, 321-350,
// 351-380, 381-410, 411-440, 441-470, 471-500, 501-530, 531-560,
// 561-590, 591-620, 621-650, 651-680, 681-710, 711-740, 741-770,
// 771-900, 901-1000, 1001-1100, 1101-1130, 1131-1160 and 1161-1190
// (2026-12-27). Batch 1161-1190 added 30 new exact actives. 1203 keys.
const clinicalData = {
  "AGOMELATINE": {
    "halfLife": "1-2 hours",
    "sideEffects": [
      "Nausea",
      "dizziness",
      "insomnia",
      "headache",
      "anxiety",
      "liver enzyme increases"
    ],
    "interactions": [
      "Strong CYP1A2 inhibitors (e.g., Fluvoxamine)",
      "Alcohol"
    ],
    "monitor": [
      "Liver function",
      "mood changes",
      "sleep patterns"
    ],
    "importantInvestigations": [
      "Liver Function Tests (LFTs) - Baseline and periodic"
    ]
  },
  "ALPRAZOLAM": {
    "halfLife": "6-12 hours",
    "sideEffects": [
      "Sedation",
      "dizziness",
      "fatigue",
      "ataxia",
      "memory impairment",
      "dependence"
    ],
    "interactions": [
      "Alcohol",
      "Opioids",
      "Other CNS depressants",
      "CYP3A4 inhibitors (e.g., Ketoconazole)"
    ],
    "monitor": [
      "Sedation",
      "dizziness",
      "cognitive impairment",
      "risk of dependence",
      "withdrawal symptoms"
    ],
    "importantInvestigations": [
      "None routine",
      "caution in hepatic impairment"
    ]
  },
  "AMANTADINE": {
    "halfLife": "12-17 hours",
    "sideEffects": [
      "Nausea",
      "dizziness",
      "insomnia",
      "livedo reticularis",
      "ankle edema",
      "anticholinergic effects"
    ],
    "interactions": [
      "Anticholinergic drugs",
      "CNS stimulants",
      "Memantine"
    ],
    "monitor": [
      "Neuropsychiatric effects (confusion, hallucinations)",
      "orthostatic hypotension",
      "livedo reticularis",
      "edema"
    ],
    "importantInvestigations": [
      "Renal function (dose adjustment needed)",
      "None routine for CNS use"
    ]
  },
  "AMISULPRIDE": {
    "halfLife": "12 hours",
    "sideEffects": [
      "Weight gain",
      "hyperprolactinemia",
      "insomnia",
      "anxiety",
      "extrapyramidal symptoms (at high doses)"
    ],
    "interactions": [
      "Other CNS depressants",
      "Levodopa",
      "Drugs that prolong QTc (e.g., Erythromycin)"
    ],
    "monitor": [
      "Extrapyramidal symptoms (EPS)",
      "akathisia",
      "sedation",
      "prolactin-related effects (galactorrhea, gynecomastia)"
    ],
    "importantInvestigations": [
      "Prolactin level",
      "ECG (QTc interval)"
    ]
  },
  "AMITRIPTYLINE": {
    "halfLife": "7-20 hours",
    "sideEffects": [
      "Sedation",
      "dry mouth",
      "constipation",
      "blurred vision",
      "orthostatic hypotension",
      "weight gain"
    ],
    "interactions": [
      "MAOIs",
      "SSRIs",
      "Anticholinergics",
      "CNS depressants",
      "Drugs that prolong QTc"
    ],
    "monitor": [
      "Sedation",
      "orthostatic hypotension",
      "anticholinergic effects (dry mouth, constipation, urinary retention)",
      "cardiac conduction (monitor for QT prolongation clinically)"
    ],
    "importantInvestigations": [
      "ECG (QTc interval at higher doses)",
      "baseline in cardiac disease"
    ]
  },
  "ARIPIPRAZOLE": {
    "halfLife": "75 hours",
    "sideEffects": [
      "Akathisia",
      "headache",
      "insomnia",
      "weight gain (less than others)",
      "nausea",
      "restlessness"
    ],
    "interactions": [
      "CYP3A4 inducers/inhibitors (e.g., Carbamazepine/Ketoconazole)",
      "CYP2D6 inhibitors (e.g., Fluoxetine)"
    ],
    "monitor": [
      "Extrapyramidal symptoms (EPS)",
      "akathisia",
      "restlessness",
      "activation of psychosis",
      "sedation",
      "weight gain"
    ],
    "importantInvestigations": [
      "Fasting Blood Glucose",
      "Lipids (baseline and periodic)"
    ]
  },
  "ARMODAFINIL": {
    "halfLife": "10-20 hours",
    "sideEffects": [
      "Headache",
      "nausea",
      "anxiety",
      "insomnia",
      "dizziness",
      "dry mouth"
    ],
    "interactions": [
      "CYP3A4 inducers/inhibitors (e.g., Carbamazepine/Ketoconazole)",
      "Hormonal Contraceptives (reduced efficacy)"
    ],
    "monitor": [
      "Sleep patterns",
      "alertness",
      "psychiatric symptoms (anxiety, agitation, mania)",
      "skin reactions"
    ],
    "importantInvestigations": [
      "None routine"
    ]
  },
  "ASENAPINE": {
    "halfLife": "24 hours",
    "sideEffects": [
      "Sedation",
      "dizziness",
      "akathisia",
      "oral hypoesthesia (numbness)",
      "weight gain",
      "EPS"
    ],
    "interactions": [
      "CYP1A2 inhibitors (e.g., Fluvoxamine)",
      "CNS depressants",
      "Hypertension drugs"
    ],
    "monitor": [
      "Sedation",
      "EPS",
      "weight gain",
      "oral hypoesthesia (numbness after sublingual use)",
      "dysphagia"
    ],
    "importantInvestigations": [
      "Fasting Blood Glucose",
      "Lipids (baseline and periodic)"
    ]
  },
  "ATOMOXETINE": {
    "halfLife": "5.2 hours",
    "sideEffects": [
      "Decreased appetite",
      "insomnia",
      "dry mouth",
      "nausea",
      "fatigue",
      "increased heart rate/BP"
    ],
    "interactions": [
      "MAOIs",
      "Albuterol",
      "CYP2D6 inhibitors (e.g., Paroxetine, Fluoxetine)"
    ],
    "monitor": [
      "Symptoms of ADHD",
      "mood changes (suicidal ideation)",
      "blood pressure",
      "heart rate",
      "liver toxicity signs"
    ],
    "importantInvestigations": [
      "Heart rate and blood pressure (baseline and periodic)"
    ]
  },
  "BENZTROPINE": {
    "halfLife": "18-36 hours",
    "sideEffects": [
      "Dry mouth",
      "blurred vision",
      "constipation",
      "urinary retention",
      "confusion (in elderly)"
    ],
    "interactions": [
      "Other anticholinergics",
      "CNS depressants"
    ],
    "monitor": [
      "Anticholinergic side effects (dry mouth, blurred vision, constipation, urinary retention)",
      "confusion",
      "tachycardia"
    ],
    "importantInvestigations": [
      "None routine",
      "caution in glaucoma",
      "prostate issues"
    ]
  },
  "BIPERIDENE": {
    "halfLife": "~20 hours",
    "sideEffects": [
      "Dry mouth",
      "blurred vision",
      "constipation",
      "urinary retention",
      "dizziness",
      "confusion"
    ],
    "interactions": [
      "Other anticholinergics",
      "CNS depressants"
    ],
    "monitor": [
      "Anticholinergic effects",
      "sedation",
      "confusion",
      "tachycardia",
      "EPS improvement"
    ],
    "importantInvestigations": [
      "None routine",
      "caution in glaucoma",
      "prostate issues"
    ]
  },
  "BREXPIPRAZOLE": {
    "halfLife": "91 hours",
    "sideEffects": [
      "Weight gain",
      "akathisia",
      "headache",
      "insomnia",
      "anxiety"
    ],
    "interactions": [
      "CYP3A4/2D6 inducers/inhibitors (e.g., Carbamazepine/Paroxetine)"
    ],
    "monitor": [
      "EPS",
      "akathisia",
      "sedation",
      "weight gain",
      "mood stabilization"
    ],
    "importantInvestigations": [
      "Fasting Blood Glucose",
      "Lipids (baseline and periodic)"
    ]
  },
  "BUPROPION": {
    "halfLife": "21 hours",
    "sideEffects": [
      "Insomnia",
      "dry mouth",
      "headache",
      "nausea",
      "tremor",
      "anxiety",
      "lowers seizure threshold"
    ],
    "interactions": [
      "MAOIs",
      "drugs that lower seizure threshold",
      "CYP2D6 substrates (e.g., Tamoxifen)"
    ],
    "monitor": [
      "Seizure threshold (seizure activity)",
      "insomnia",
      "agitation",
      "mood changes",
      "suicidal ideation"
    ],
    "importantInvestigations": [
      "None routine for mental health use"
    ]
  },
  "CARBAMAZEPINE": {
    "halfLife": "\"Initial: 25-65 hours\", \"With repeated doses: 12-17 hours (due to auto-induction)\"",
    "sideEffects": [
      "\"Dizziness\"",
      "\"Drowsiness (somnolence)\"",
      "\"Nausea and Vomiting\"",
      "\"Diplopia (double vision)\"",
      "\"Blurred vision\"",
      "\"Ataxia (unsteady gait)\"",
      "\"Headache\""
    ],
    "interactions": [
      "\"DOACs (apixaban, rivaroxaban)\"",
      "\"statins\"",
      "\"warfarin\"",
      "\"many antidepressants\"",
      "\"birth control pills (can cause failure)\"",
      "\"(auto-induction)",
      "meaning the dose often needs to be increased after the first few weeks of treatment.\"",
      "\"Drugs that increase its levels: macrolide antibiotics (erythromycin)",
      "azole antifungals (fluconazole)\""
    ],
    "monitor": [
      "Seizure frequency",
      "duration",
      "and intensity",
      "\"Reduction in trigeminal neuralgia pain episodes\"",
      "\"Mood stability in bipolar disorder\"",
      "\"Visual disturbances (blurred vision, double vision)\"",
      "\"Signs of hyponatremia: headache",
      "confusion",
      "lethargy",
      "nausea\"",
      "\"Fever",
      "sore throat",
      "mouth ulcers (signs of agranulocytosis)\"",
      "\"Skin rash (potential sign of serious reaction like SJS/TEN)\"",
      "\"Easy bruising or bleeding (sign of aplastic anemia)\"",
      "\"Jaundice (yellow skin/eyes)",
      "dark urine (sign of hepatotoxicity)\""
    ],
    "importantInvestigations": [
      "\"CBC (for blood cell counts)\"",
      "\"Liver Function Tests (LFTs)\"",
      "\"Sodium Level (for hyponatremia)\"",
      "\"Carbamazepine Trough Level (therapeutic range 4-12 mcg/mL)\"",
      "\"Pregnancy Test (teratogenic)\""
    ]
  },
  "CARBIDOPA/LEVODOPA": {
    "halfLife": "1-3 hours",
    "sideEffects": [
      "Nausea",
      "dizziness",
      "orthostatic hypotension",
      "dyskinesias",
      "confusion"
    ],
    "interactions": [
      "MAOIs",
      "Antipsychotics",
      "Iron supplements",
      "High-protein meals"
    ],
    "monitor": [
      "Motor fluctuations (on/off periods)",
      "dyskinesias",
      "hallucinations",
      "orthostatic hypotension",
      "impulse control disorders"
    ],
    "importantInvestigations": [
      "None routine",
      "monitor for symptoms of dyskinesia"
    ]
  },
  "CARIPRAZINE": {
    "halfLife": "2-4 days",
    "sideEffects": [
      "Akathisia",
      "insomnia",
      "headache",
      "constipation",
      "nausea",
      "restlessness"
    ],
    "interactions": [
      "Strong CYP3A4 inhibitors/inducers (e.g., Ketoconazole/Carbamazepine)"
    ],
    "monitor": [
      "EPS",
      "akathisia",
      "sedation",
      "mood changes",
      "weight gain",
      "QT interval (clinical monitoring for arrhythmia symptoms)"
    ],
    "importantInvestigations": [
      "Fasting Blood Glucose",
      "Lipids (baseline and periodic)"
    ]
  },
  "CHLORDIAZEPOXIDE + CLIDINIUM BROMIDE": {
    "halfLife": "5-30 hours",
    "sideEffects": [
      "Sedation",
      "dizziness",
      "dry mouth",
      "blurred vision",
      "constipation",
      "dependence"
    ],
    "interactions": [
      "Alcohol",
      "Opioids",
      "Other CNS depressants",
      "Other anticholinergics"
    ],
    "monitor": [
      "Sedation",
      "cognitive impairment",
      "anticholinergic effects",
      "dependence risk",
      "constipation"
    ],
    "importantInvestigations": [
      "None routine",
      "caution in elderly"
    ]
  },
  "CHLORPROMAZINE": {
    "halfLife": "8-30 hours",
    "sideEffects": [
      "Sedation",
      "orthostatic hypotension",
      "anticholinergic effects",
      "EPS",
      "tardive dyskinesia"
    ],
    "interactions": [
      "CNS depressants",
      "Levodopa",
      "Drugs that prolong QTc"
    ],
    "monitor": [
      "EPS",
      "sedation",
      "orthostatic hypotension",
      "photosensitivity",
      "skin reactions"
    ],
    "importantInvestigations": [
      "ECG (QTc interval)",
      "Prolactin level (if symptomatic)"
    ]
  },
  "CITALOPRAM": {
    "halfLife": "33 hours",
    "sideEffects": [
      "Nausea",
      "insomnia",
      "somnolence",
      "dry mouth",
      "diarrhea",
      "increased sweating"
    ],
    "interactions": [
      "MAOIs",
      "drugs that prolong QTc (e.g., Pimozide)",
      "CYP2C19 inhibitors"
    ],
    "monitor": [
      "QT prolongation (symptoms: palpitations, syncope)",
      "mood changes",
      "suicidal ideation",
      "serotonin syndrome"
    ],
    "importantInvestigations": [
      "ECG (QTc interval, esp. with high dose or cardiac risk)"
    ]
  },
  "CLOMIPRAMINE": {
    "halfLife": "30-60 hours",
    "sideEffects": [
      "Sedation",
      "dry mouth",
      "constipation",
      "blurred vision",
      "orthostatic hypotension",
      "weight gain"
    ],
    "interactions": [
      "MAOIs",
      "SSRIs",
      "Anticholinergics",
      "CNS depressants",
      "Drugs that prolong QTc"
    ],
    "monitor": [
      "Sedation",
      "anticholinergic effects",
      "mood changes",
      "suicidal ideation",
      "seizure threshold"
    ],
    "importantInvestigations": [
      "ECG (QTc interval at higher doses)",
      "baseline in cardiac disease"
    ]
  },
  "CLONAZEPAM": {
    "halfLife": "18-50 hours",
    "sideEffects": [
      "Sedation",
      "dizziness",
      "fatigue",
      "ataxia",
      "coordination problems",
      "dependence"
    ],
    "interactions": [
      "Alcohol",
      "Opioids",
      "Other CNS depressants"
    ],
    "monitor": [
      "Sedation",
      "ataxia",
      "cognitive impairment",
      "dependence",
      "withdrawal symptoms"
    ],
    "importantInvestigations": [
      "None routine",
      "caution in hepatic impairment"
    ]
  },
  "CLOZAPINE": {
    "halfLife": "12 hours",
    "sideEffects": [
      "Sedation",
      "sialorrhea (excess saliva)",
      "weight gain",
      "tachycardia",
      "constipation",
      "agranulocytosis"
    ],
    "interactions": [
      "Bone marrow suppressants",
      "CNS depressants",
      "CYP1A2/2D6 inhibitors/inducers"
    ],
    "monitor": [
      "Fever",
      "sore throat",
      "lethargy (signs of agranulocytosis)",
      "sedation",
      "sialorrhea",
      "seizures",
      "constipation",
      "metabolic changes"
    ],
    "importantInvestigations": [
      "Absolute Neutrophil Count (ANC) - Weekly then monthly",
      "Weight",
      "ECG",
      "LFTs"
    ]
  },
  "DESVENLAFAXINE": {
    "halfLife": "11 hours",
    "sideEffects": [
      "Nausea",
      "headache",
      "dry mouth",
      "insomnia",
      "hyperhidrosis (sweating)",
      "constipation"
    ],
    "interactions": [
      "MAOIs",
      "Serotonergic drugs (risk of serotonin syndrome)",
      "NSAIDs/Aspirin (bleeding risk)"
    ],
    "monitor": [
      "Blood pressure",
      "mood changes",
      "suicidal ideation",
      "serotonin syndrome",
      "withdrawal symptoms"
    ],
    "importantInvestigations": [
      "Blood pressure (baseline and periodic)"
    ]
  },
  "DIVALPROEX": {
    "halfLife": "9-16 hours",
    "sideEffects": [
      "Nausea",
      "sedation",
      "tremor",
      "weight gain",
      "hair loss",
      "thrombocytopenia",
      "liver toxicity"
    ],
    "interactions": [
      "Other CNS depressants",
      "Lamotrigine",
      "Aspirin/Warfarin",
      "CYP2C9/UGT inhibitors"
    ],
    "monitor": [
      "Sedation",
      "tremor",
      "weight gain",
      "hair loss",
      "pancreatitis symptoms (abdominal pain)",
      "hepatotoxicity signs"
    ],
    "importantInvestigations": [
      "LFTs",
      "CBC (platelets)",
      "Valproic Acid level (trough)"
    ]
  },
  "DONEPEZIL": {
    "halfLife": "70 hours",
    "sideEffects": [
      "Nausea",
      "diarrhea",
      "insomnia",
      "vomiting",
      "muscle cramps",
      "fatigue"
    ],
    "interactions": [
      "Anticholinergics",
      "Cholinergic agents",
      "CYP2D6/3A4 inhibitors (e.g., Ketoconazole)"
    ],
    "monitor": [
      "GI tolerability (nausea, vomiting)",
      "bradycardia",
      "syncope",
      "sleep disturbances",
      "muscle cramps"
    ],
    "importantInvestigations": [
      "None routine",
      "monitor for weight loss",
      "bradycardia"
    ]
  },
  "DULOXETINE": {
    "halfLife": "12 hours",
    "sideEffects": [
      "Nausea",
      "dry mouth",
      "fatigue",
      "insomnia",
      "constipation",
      "dizziness",
      "increased sweating"
    ],
    "interactions": [
      "MAOIs",
      "Serotonergic drugs",
      "NSAIDs/Aspirin (bleeding risk)",
      "CYP1A2 inhibitors (e.g., Fluvoxamine)"
    ],
    "monitor": [
      "Blood pressure",
      "mood changes",
      "suicidal ideation",
      "serotonin syndrome",
      "withdrawal symptoms"
    ],
    "importantInvestigations": [
      "Blood pressure (baseline and periodic)",
      "LFTs"
    ]
  },
  "ESCITALOPRAM": {
    "halfLife": "27-32 hours",
    "sideEffects": [
      "Nausea",
      "insomnia",
      "somnolence",
      "increased sweating",
      "fatigue",
      "ejaculation disorder"
    ],
    "interactions": [
      "MAOIs",
      "drugs that prolong QTc (e.g., Pimozide)",
      "Serotonergic drugs"
    ],
    "monitor": [
      "Mood changes",
      "suicidal ideation",
      "QT prolongation (palpitations, dizziness)",
      "serotonin syndrome"
    ],
    "importantInvestigations": [
      "None routine for standard doses"
    ]
  },
  "FLUMAZENIL": {
    "halfLife": "Terminal half-life is 40 to 80 minutes (Initial distribution half-life: 4 to 11 minutes)",
    "sideEffects": [
      "\"Nausea\"",
      "\"vomiting\"",
      "\"dizziness\"",
      "\"increased sweating\"",
      "\"headache\"",
      "\"agitation/anxiety\"",
      "\"pain at injection site\"",
      "\"seizures (especially in physically dependent patients or mixed overdose)\""
    ],
    "interactions": [
      "\"Benzodiazepines (reverses effect)\"",
      "\"Cyclic Antidepressants (Increased risk of seizures and arrhythmias, use is generally contraindicated in suspected overdose)\"",
      "\"Other drugs that can cause seizures or arrhythmias (e.g., chloral hydrate, carbamazepine)\""
    ],
    "monitor": [
      "\"Resedation and recurrence of respiratory depression (due to Flumazenil's shorter half-life compared to many benzodiazepines)\"",
      "\"Level of consciousness/sedation (e.g., Glasgow Coma Scale)\"",
      "\"Vital signs (especially respiratory rate, blood pressure, and heart rate)\"",
      "\"Signs of precipitated benzodiazepine withdrawal/seizures\""
    ],
    "importantInvestigations": [
      "\"Close monitoring until risk of resedation has passed (typically 1-2 hours, or longer for large benzodiazepine doses)\"",
      "\"ECG (to rule out QRS prolongation from co-ingested tricyclic antidepressants before use in overdose)\""
    ]
  },
  "FLUOXETINE": {
    "halfLife": "1-3 days",
    "sideEffects": [
      "Nausea",
      "headache",
      "insomnia",
      "anxiety",
      "nervousness",
      "sexual dysfunction",
      "fatigue"
    ],
    "interactions": [
      "MAOIs",
      "Serotonergic drugs",
      "CYP2D6 substrates (e.g., Tamoxifen, Codeine)",
      "Triptans"
    ],
    "monitor": [
      "Mood changes",
      "suicidal ideation",
      "activation (insomnia, agitation)",
      "serotonin syndrome",
      "weight changes"
    ],
    "importantInvestigations": [
      "None routine for standard doses"
    ]
  },
  "FLUPENTIXOL": {
    "halfLife": "~19 days",
    "sideEffects": [
      "Extrapyramidal symptoms (EPS)",
      "akathisia",
      "insomnia",
      "sedation",
      "anticholinergic effects"
    ],
    "interactions": [
      "Levodopa",
      "CNS depressants",
      "Drugs that prolong QTc"
    ],
    "monitor": [
      "EPS",
      "akathisia",
      "sedation",
      "depression activation",
      "withdrawal symptoms"
    ],
    "importantInvestigations": [
      "ECG (QTc interval)",
      "Prolactin level (if symptomatic)"
    ]
  },
  "FLUVOXAMINE": {
    "halfLife": "15 hours",
    "sideEffects": [
      "Nausea",
      "somnolence",
      "headache",
      "insomnia",
      "dizziness",
      "sexual dysfunction",
      "asthenia"
    ],
    "interactions": [
      "MAOIs",
      "Serotonergic drugs",
      "Strong CYP1A2/2C19/3A4 inhibitor (many interactions: Theophylline, Clozapine, Warfarin)"
    ],
    "monitor": [
      "Sedation",
      "GI upset",
      "insomnia",
      "mood changes",
      "serotonin syndrome"
    ],
    "importantInvestigations": [
      "None routine for standard doses"
    ]
  },
  "GABAPENTIN": {
    "halfLife": "5–7 hours",
    "sideEffects": [
      "Dizziness",
      "Somnolence (drowsiness)",
      "Fatigue",
      "Ataxia (loss of coordination)",
      "Peripheral edema",
      "Nystagmus",
      "Weight gain",
      "Headache"
    ],
    "interactions": [
      "Antacids containing aluminum or magnesium reduce gabapentin absorption (separate dosing by 2 hours)",
      "Morphine and other opioids increase CNS depression (dizziness, sedation)",
      "Prolonged-release opioids (e.g., oxycodone, hydrocodone) have a higher risk of respiratory depression",
      "Cimetidine may reduce renal clearance of gabapentin",
      "Diuretics (e.g., hydrochlorothiazide) may increase gabapentin concentration."
    ],
    "monitor": [
      "CNS depression (drowsiness, dizziness, impaired coordination) – especially when initiating or increasing dose",
      "Mood changes (depression, anxiety, suicidal ideation) – per FDA black box warning for antiepileptics",
      "Signs of hypersensitivity (rash, fever, lymphadenopathy)",
      "Peripheral edema – monitor for swelling in extremities",
      "Respiratory depression – especially when combined with CNS depressants (opioids, benzodiazepines)",
      "Weight gain and appetite changes",
      "Withdrawal symptoms (insomnia, nausea, headache, anxiety) – avoid abrupt discontinuation."
    ],
    "importantInvestigations": [
      "Renal function tests (serum creatinine, eGFR) – Gabapentin is renally excreted",
      "dose adjustment needed in renal impairment",
      "Liver function tests (LFTs) – Rare hepatotoxicity",
      "baseline and periodic monitoring in long-term use",
      "Electrolytes – Occasionally monitored due to edema or fluid retention."
    ]
  },
  "HALOPERIDOL": {
    "halfLife": "3 weeks",
    "sideEffects": [
      "Extrapyramidal symptoms (EPS)",
      "sedation",
      "restlessness (akathisia)",
      "hyperprolactinemia",
      "QTc prolongation"
    ],
    "interactions": [
      "CNS depressants",
      "Levodopa",
      "Drugs that prolong QTc (e.g., Amiodarone)",
      "CYP3A4/2D6 inhibitors"
    ],
    "monitor": [
      "EPS",
      "sedation",
      "QT prolongation (palpitations, syncope)",
      "neuroleptic malignant syndrome (NMS)"
    ],
    "importantInvestigations": [
      "ECG (QTc interval)",
      "Prolactin level (if symptomatic)"
    ]
  },
  "LAMOTRIGINE": {
    "halfLife": "14-18 hours",
    "sideEffects": [
      "Dizziness",
      "headache",
      "diplopia (double vision)",
      "ataxia",
      "nausea",
      "rash (SJS/TEN risk)"
    ],
    "interactions": [
      "Valproate (increases lamotrigine level)",
      "Carbamazepine/Phenytoin (decrease level)",
      "Hormonal Contraceptives (may decrease level)"
    ],
    "monitor": [
      "Rash (especially early signs of SJS/TEN)",
      "mood changes",
      "coordination"
    ],
    "importantInvestigations": [
      "None routine",
      "monitor for rash meticulously"
    ]
  },
  "LITHIUM": {
    "halfLife": "24-36 hours",
    "sideEffects": [
      "Nausea",
      "diarrhea",
      "tremor",
      "polyuria",
      "polydipsia",
      "weight gain",
      "hypothyroidism"
    ],
    "interactions": [
      "NSAIDs",
      "ACEi/ARBs",
      "Diuretics (can increase levels and toxicity)",
      "Theophylline",
      "Caffeine (can decrease levels)"
    ],
    "monitor": [
      "Thirst",
      "polyuria",
      "tremor",
      "weight gain",
      "cognitive dulling",
      "diarrhea",
      "vomiting"
    ],
    "importantInvestigations": [
      "Lithium level",
      "Renal function (Cr)",
      "Thyroid Function Tests (TSH)",
      "Electrolytes",
      "ECG (if indicated)"
    ]
  },
  "LURASIDONE": {
    "halfLife": "18 hours",
    "sideEffects": [
      "Somnolethepsy (sleepiness)",
      "akathisia",
      "nausea",
      "parkinsonism",
      "restlessness"
    ],
    "interactions": [
      "Strong CYP3A4 inhibitors/inducers (e.g., Ketoconazole/Rifampin)",
      "Grapefruit juice"
    ],
    "monitor": [
      "Sedation",
      "EPS",
      "weight gain",
      "mood changes",
      "QT prolongation symptoms"
    ],
    "importantInvestigations": [
      "Fasting Blood Glucose",
      "Lipids (baseline and periodic)"
    ]
  },
  "MELATONIN": {
    "halfLife": "20-50 min",
    "sideEffects": [
      "Headache",
      "dizziness",
      "nausea",
      "drowsiness"
    ],
    "interactions": [
      "Anticoagulants (e.g., Warfarin)",
      "CNS depressants",
      "Fluvoxamine (increases levels)",
      "Nifedipine"
    ],
    "monitor": [
      "Drowsiness",
      "sleep quality",
      "morning grogginess",
      "dream changes"
    ],
    "importantInvestigations": [
      "None routine"
    ]
  },
  "MEMANTINE": {
    "halfLife": "60-80 hours",
    "sideEffects": [
      "Dizziness",
      "headache",
      "constipation",
      "confusion",
      "hypertension",
      "vomiting"
    ],
    "interactions": [
      "Urinary alkalinizers (e.g., Carbonic Anhydrase Inhibitors)",
      "NMDA antagonists (e.g., Amantadine, Dextromethorphan)"
    ],
    "monitor": [
      "Cognitive function",
      "behavioral changes",
      "dizziness",
      "headache"
    ],
    "importantInvestigations": [
      "None routine",
      "caution in severe renal impairment"
    ]
  },
  "MIDAZOLAM": {
    "halfLife": "1.5-2.5 hours",
    "sideEffects": [
      "Respiratory depression",
      "sedation",
      "hypotension",
      "paradoxical reactions (agitation)"
    ],
    "interactions": [
      "CNS depressants (alcohol, opioids, other sedatives)",
      "CYP3A4 inhibitors (e.g., ketoconazole)"
    ],
    "monitor": [
      "Sedation level",
      "respiratory depression",
      "airway patency",
      "recovery time"
    ],
    "importantInvestigations": [
      "Monitor for respiratory depression",
      "especially with IV use."
    ]
  },
  "MIRTAZAPINE": {
    "halfLife": "20-40 hours",
    "sideEffects": [
      "Sedation",
      "weight gain",
      "increased appetite",
      "dry mouth",
      "dizziness"
    ],
    "interactions": [
      "CNS depressants (alcohol, benzodiazepines)",
      "MAOIs (contraindicated)"
    ],
    "monitor": [
      "Sedation",
      "weight gain",
      "appetite",
      "mood changes",
      "suicidal ideation"
    ],
    "importantInvestigations": [
      "Monitor weight and cholesterol. Sedation is often dose-limiting."
    ]
  },
  "MODAFINIL": {
    "halfLife": "12-15 hours",
    "sideEffects": [
      "Headache",
      "nausea",
      "nervousness",
      "insomnia",
      "anxiety"
    ],
    "interactions": [
      "CYP3A4 inducers/ inhibitors (e.g., carbamazepine, ketoconazole)",
      "hormonal contraceptives (reduced efficacy)"
    ],
    "monitor": [
      "Sleep patterns",
      "blood pressure",
      "psychiatric symptoms (anxiety, mania)",
      "rash"
    ],
    "importantInvestigations": [
      "Monitor for signs of misuse or abuse. Reduces efficacy of birth control."
    ]
  },
  "NALTREXONE": {
    "halfLife": "4 hours",
    "sideEffects": [
      "Nausea",
      "headache",
      "dizziness",
      "insomnia",
      "anxiety"
    ],
    "interactions": [
      "Opioid analgesics (will block effect)",
      "hepatotoxic drugs"
    ],
    "monitor": [
      "Psychosocial functioning",
      "craving reduction",
      "opioid withdrawal if used in detox"
    ],
    "importantInvestigations": [
      "Patient must be opioid-free before initiation to avoid precipitated withdrawal."
    ]
  },
  "OLANZAPINE": {
    "halfLife": "21-54 hours",
    "sideEffects": [
      "Weight gain",
      "sedation",
      "hyperlipidemia",
      "hyperglycemia",
      "dizziness"
    ],
    "interactions": [
      "CNS depressants",
      "antihypertensives (risk of hypotension)",
      "CYP1A2 inhibitors (e.g., fluvoxamine)"
    ],
    "monitor": [
      "Sedation",
      "weight gain",
      "EPS",
      "metabolic changes",
      "orthostatic hypotension"
    ],
    "importantInvestigations": [
      "Monitor weight",
      "blood glucose",
      "and lipids regularly."
    ]
  },
  "OXCARBAZEPINE": {
    "halfLife": "8-10 hours",
    "sideEffects": [
      "Dizziness",
      "drowsiness",
      "diplopia",
      "fatigue",
      "hyponatremia",
      "headache"
    ],
    "interactions": [
      "CYP3A4 substrates (e.g., hormonal contraceptives - reduced efficacy)",
      "other CNS depressants"
    ],
    "monitor": [
      "Dizziness",
      "ataxia",
      "hyponatremia symptoms (headache, confusion)",
      "rash"
    ],
    "importantInvestigations": [
      "Monitor serum sodium levels",
      "especially early in therapy."
    ]
  },
  "PALIPERIDONE": {
    "halfLife": "23 hours",
    "sideEffects": [
      "Extrapyramidal symptoms",
      "tachycardia",
      "weight gain",
      "hyperprolactinemia",
      "sedation"
    ],
    "interactions": [
      "Other CNS depressants",
      "drugs that prolong QT interval",
      "levodopa (antagonizes effect)"
    ],
    "monitor": [
      "Sedation",
      "EPS",
      "akathisia",
      "weight gain",
      "mood stabilization"
    ],
    "importantInvestigations": [
      "Do not crush or chew tablet (ER formulation). Monitor for EPS."
    ]
  },
  "PAROXETINE": {
    "halfLife": "21 hours",
    "sideEffects": [
      "Nausea",
      "somnolence",
      "sweating",
      "sexual dysfunction",
      "asthenia",
      "insomnia"
    ],
    "interactions": [
      "MAOIs (contraindicated)",
      "serotonergic drugs",
      "NSAIDs/aspirin (increased bleed risk)",
      "CYP2D6 substrates"
    ],
    "monitor": [
      "Sedation",
      "mood changes",
      "suicidal ideation",
      "sexual dysfunction",
      "withdrawal symptoms"
    ],
    "importantInvestigations": [
      "Strong CYP2D6 inhibitor. Has more anticholinergic effects than other SSRIs."
    ]
  },
  "PHENYTOIN": {
    "halfLife": "6-24 hours",
    "sideEffects": [
      "Nystagmus",
      "ataxia",
      "slurred speech",
      "diplopia",
      "gingival hyperplasia",
      "rash"
    ],
    "interactions": [
      "CYP450 inducers (affects many drugs)",
      "warfarin",
      "oral contraceptives (reduced efficacy)",
      "CNS depressants"
    ],
    "monitor": [
      "Nystagmus",
      "ataxia",
      "gingival hyperplasia",
      "rash",
      "coarsening of facial features"
    ],
    "importantInvestigations": [
      "Therapeutic drug monitoring required. Highly protein-bound."
    ]
  },
  "PIMOZIDE": {
    "halfLife": "50–60 hours",
    "sideEffects": [
      "Sedation",
      "extrapyramidal symptoms (EPS)",
      "QTc prolongation",
      "weight gain",
      "dry mouth",
      "constipation"
    ],
    "interactions": [
      "CYP3A4 inhibitors (e.g., ketoconazole, erythromycin)",
      "CYP1A2 inhibitors",
      "other QTc-prolonging drugs (e.g., amiodarone, citalopram)",
      "CNS depressants"
    ],
    "monitor": [
      "QTc interval",
      "EPS",
      "sedation",
      "signs of infection (agranulocytosis)",
      "cardiac symptoms (palpitations, syncope)"
    ],
    "importantInvestigations": [
      "ECG (QTc interval) – baseline and periodically",
      "especially with dose changes or risk factors",
      "CBC (rare agranulocytosis)"
    ]
  },
  "PIRACETAM": {
    "halfLife": "5-6 hours",
    "sideEffects": [
      "Nervousness",
      "insomnia",
      "weight gain",
      "depression",
      "hyperkinesia",
      "drowsiness"
    ],
    "interactions": [
      "Anticoagulants/antiplatelets (increased risk of bleeding)",
      "thyroid hormones"
    ],
    "monitor": [
      "Neurocognitive function",
      "agitation",
      "nervousness",
      "insomnia"
    ],
    "importantInvestigations": [
      "Monitor for CNS side effects. Use with caution in those with bleeding risk."
    ]
  },
  "PRAMIPEXOL": {
    "halfLife": "8-12 hours",
    "sideEffects": [
      "Nausea",
      "dizziness",
      "somnolence",
      "insomnia",
      "constipation",
      "impulse control disorders"
    ],
    "interactions": [
      "Antipsychotics (may diminish effect)",
      "other CNS depressants",
      "drugs excreted renally"
    ],
    "monitor": [
      "Sleep attacks",
      "impulse control disorders (gambling, hypersexuality)",
      "orthostatic hypotension",
      "nausea"
    ],
    "importantInvestigations": [
      "Warn about potential for impulsive behaviors (gambling, shopping, etc.). Titrate slowly."
    ]
  },
  "QUETIAPINE": {
    "halfLife": "6 hours",
    "sideEffects": [
      "Sedation",
      "dry mouth",
      "dizziness",
      "weight gain",
      "constipation",
      "orthostatic hypotension"
    ],
    "interactions": [
      "CNS depressants",
      "CYP3A4 inhibitors/inducers (e.g., ketoconazole, carbamazepine)",
      "antihypertensives"
    ],
    "monitor": [
      "Sedation",
      "orthostatic hypotension",
      "weight gain",
      "metabolic changes",
      "cataracts (long-term)"
    ],
    "importantInvestigations": [
      "Do not crush or chew. Monitor weight",
      "blood glucose",
      "lipids. Higher QTc risk than IR."
    ]
  },
  "RISPERIDONE": {
    "halfLife": "3-20 hours",
    "sideEffects": [
      "Extrapyramidal symptoms",
      "hyperprolactinemia",
      "weight gain",
      "sedation",
      "orthostatic hypotension"
    ],
    "interactions": [
      "CNS depressants",
      "drugs that prolong QT interval",
      "levodopa (antagonizes effect)",
      "CYP2D6 inhibitors"
    ],
    "monitor": [
      "Sedation",
      "EPS",
      "akathisia",
      "weight gain",
      "prolactin elevation symptoms"
    ],
    "importantInvestigations": [
      "Monitor for EPS and akathisia. Dose-dependent EPS risk."
    ]
  },
  "SERTRALINE": {
    "halfLife": "26 hours",
    "sideEffects": [
      "Nausea",
      "diarrhea",
      "insomnia",
      "sexual dysfunction",
      "headache",
      "dry mouth"
    ],
    "interactions": [
      "MAOIs (contraindicated)",
      "serotonergic drugs",
      "NSAIDs/aspirin (increased bleed risk)",
      "CYP2D6 substrates"
    ],
    "monitor": [
      "Mood changes",
      "suicidal ideation",
      "GI symptoms",
      "activation",
      "withdrawal"
    ],
    "importantInvestigations": [
      "Can be more activating than other SSRIs. Usually taken in the morning."
    ]
  },
  "SULPIRIDE": {
    "halfLife": "6-15 hours",
    "sideEffects": [
      "Extrapyramidal symptoms",
      "hyperprolactinemia",
      "weight gain",
      "insomnia",
      "agitation"
    ],
    "interactions": [
      "Other CNS depressants",
      "levodopa (antagonizes effect)",
      "antihypertensives"
    ],
    "monitor": [
      "EPS",
      "akathisia",
      "sedation",
      "prolactin-related effects"
    ],
    "importantInvestigations": [
      "Monitor for EPS. Higher risk of hyperprolactinemia compared to some other antipsychotics."
    ]
  },
  "TOPIRAMATE": {
    "halfLife": "21 hours",
    "sideEffects": [
      "Paresthesia",
      "weight loss",
      "cognitive impairment",
      "fatigue",
      "nausea",
      "taste alteration"
    ],
    "interactions": [
      "Other CNS depressants",
      "carbonic anhydrase inhibitors (increased kidney stone risk)",
      "oral contraceptives (reduced efficacy)"
    ],
    "monitor": [
      "Cognitive effects (word-finding difficulty)",
      "paresthesia",
      "weight loss",
      "glaucoma symptoms (eye pain, vision changes)"
    ],
    "importantInvestigations": [
      "Monitor for cognitive slowing and word-finding difficulty. Encourage hydration."
    ]
  },
  "TRAZODONE": {
    "halfLife": "5-9 hours",
    "sideEffects": [
      "Sedation",
      "dizziness",
      "orthostatic hypotension",
      "dry mouth",
      "nausea",
      "headache"
    ],
    "interactions": [
      "CNS depressants",
      "MAOIs (contraindicated)",
      "CYP3A4 inhibitors (e.g., ketoconazole)"
    ],
    "monitor": [
      "Sedation",
      "orthostatic hypotension",
      "priapism (rare)",
      "dizziness"
    ],
    "importantInvestigations": [
      "Risk of priapism (rare but serious). Often used off-label for insomnia at lower doses."
    ]
  },
  "TRIFLUPERAZINE": {
    "halfLife": "8 hours",
    "sideEffects": [
      "Extrapyramidal symptoms",
      "sedation",
      "anticholinergic effects (dry mouth, blurred vision)",
      "orthostatic hypotension"
    ],
    "interactions": [
      "CNS depressants",
      "anticholinergics",
      "levodopa (antagonizes effect)"
    ],
    "monitor": [
      "EPS",
      "akathisia",
      "sedation",
      "tardive dyskinesia",
      "photosensitivity"
    ],
    "importantInvestigations": [
      "Higher potency typical antipsychotic. Monitor closely for EPS and akathisia."
    ]
  },
  "VALPROIC ACID": {
    "halfLife": "9-16 hours",
    "sideEffects": [
      "Nausea",
      "sedation",
      "tremor",
      "weight gain",
      "hair loss",
      "thrombocytopenia",
      "hepatotoxicity"
    ],
    "interactions": [
      "Other CNS depressants",
      "lamotrigine (increases risk of SJS)",
      "aspirin/warfarin (increased bleeding risk)"
    ],
    "monitor": [
      "Tremor",
      "weight gain",
      "hair loss",
      "encephalopathy signs (lethargy, confusion)"
    ],
    "importantInvestigations": [
      "Monitor CBC",
      "LFTs",
      "and valproic acid levels. High risk of neural tube defects in pregnancy."
    ]
  },
  "VENLAFAXINE": {
    "halfLife": "11 hours",
    "sideEffects": [
      "Nausea",
      "headache",
      "insomnia",
      "hypertension",
      "sweating",
      "sexual dysfunction",
      "dizziness"
    ],
    "interactions": [
      "MAOIs (contraindicated)",
      "serotonergic drugs",
      "NSAIDs/aspirin (increased bleed risk)"
    ],
    "monitor": [
      "Blood pressure",
      "mood changes",
      "suicidal ideation",
      "withdrawal symptoms",
      "serotonin syndrome"
    ],
    "importantInvestigations": [
      "Monitor blood pressure",
      "especially at higher doses (>150mg/day). Can be difficult to discontinue."
    ]
  },
  "VILAZODONE": {
    "halfLife": "25 hours",
    "sideEffects": [
      "Diarrhea",
      "nausea",
      "insomnia",
      "vomiting",
      "dizziness"
    ],
    "interactions": [
      "MAOIs (contraindicated)",
      "serotonergic drugs",
      "NSAIDs/aspirin (increased bleed risk)"
    ],
    "monitor": [
      "GI symptoms (diarrhea, nausea)",
      "mood changes",
      "sexual dysfunction",
      "activation"
    ],
    "importantInvestigations": [
      "Must be taken with food to ensure adequate absorption."
    ]
  },
  "VORTIOXETINE": {
    "halfLife": "66 hours",
    "sideEffects": [
      "Nausea",
      "constipation",
      "vomiting",
      "sexual dysfunction",
      "dizziness",
      "flushing"
    ],
    "interactions": [
      "MAOIs (contraindicated)",
      "serotonergic drugs",
      "NSAIDs/aspirin (increased bleed risk)"
    ],
    "monitor": [
      "GI symptoms",
      "mood changes",
      "cognitive function",
      "sexual dysfunction"
    ],
    "importantInvestigations": [
      "May have a lower incidence of sexual dysfunction compared to some SSRIs/SNRIs."
    ]
  },
  "ZOPICLONE": {
    "halfLife": "5 hours",
    "sideEffects": [
      "Bitter metallic taste",
      "dry mouth",
      "drowsiness",
      "headache",
      "dizziness",
      "rebound insomnia"
    ],
    "interactions": [
      "CNS depressants (alcohol, opioids, other sedatives)"
    ],
    "monitor": [
      "Sedation",
      "confusion",
      "ataxia",
      "dependence",
      "withdrawal"
    ],
    "importantInvestigations": [
      "Risk of tolerance and dependence. Avoid alcohol. Can cause complex sleep behaviors."
    ]
  },
  "ZUCLOPENTHIXOL DECANOATE": {
    "halfLife": "20 hours",
    "sideEffects": [
      "Extrapyramidal symptoms",
      "sedation",
      "dizziness",
      "orthostatic hypotension"
    ],
    "interactions": [
      "CNS depressants",
      "levodopa (antagonizes effect)",
      "guanethidine"
    ],
    "monitor": [
      "EPS",
      "sedation",
      "akathisia",
      "injection site reactions",
      "clinical stability"
    ],
    "importantInvestigations": [
      "Used for rapid tranquilization in acute agitation. Short-acting depot formulation."
    ]
  },
  "BUSPIRONE": {
    "halfLife": "2–3 hours",
    "sideEffects": [
      "Dizziness",
      "headache",
      "nausea",
      "nervousness",
      "lightheadedness",
      "drowsiness",
      "fatigue"
    ],
    "interactions": [
      "MAOIs",
      "CYP3A4 inhibitors (e.g., erythromycin, ketoconazole)",
      "CYP3A4 inducers",
      "grapefruit juice",
      "other CNS-active medications"
    ],
    "monitor": [
      "Anxiety symptoms and therapeutic response",
      "dizziness",
      "drowsiness",
      "nausea",
      "serotonergic symptoms when combined with serotonergic drugs"
    ],
    "importantInvestigations": [
      "None routine for mental health use"
    ]
  },
  "CABERGOLINE": {
    "halfLife": "63–69 hours",
    "sideEffects": [
      "Nausea and vomiting",
      "headache",
      "dizziness",
      "orthostatic hypotension",
      "somnolence",
      "impulse control disorders (e.g., pathological gambling, hypersexuality, compulsive buying)",
      "exacerbation of psychosis or mania"
    ],
    "interactions": [
      "Dopamine antagonists (e.g., typical/atypical antipsychotics, metoclopramide - mutually antagonize therapeutic effects)",
      "Macrolide antibiotics (e.g., erythromycin - increases cabergoline plasma levels)",
      "Other ergot alkaloids",
      "Blood pressure lowering medications (additive risk of orthostatic hypotension)"
    ],
    "monitor": [
      "Serum prolactin levels",
      "blood pressure (for orthostatic hypotension)",
      "behavioral changes, mood changes, or emergence of compulsive urges",
      "worsening or emergence of psychotic symptoms (hallucinations, delusions)",
      "cardiac valvulopathy (via echocardiogram)",
      "signs of systemic fibrosis (pulmonary, pericardial, retroperitoneal)"
    ],
    "importantInvestigations": [
      "Used in psychiatry off-label to reverse antipsychotic-induced hyperprolactinemia and SSRI-induced sexual dysfunction. Requires baseline and annual echocardiogram for long-term therapy to rule out valvular fibrosis. Baseline chest X-ray, serum creatinine, and ESR to screen for fibrotic disorders. Regular clinical psychiatric screening for impulse control disorders and manic/psychotic exacerbations is mandatory."
    ]
  },
  "ZUCLOPENTHIXOL ACETATE": {
    "halfLife": "~20 hours",
    "sideEffects": [
      "Extrapyramidal symptoms",
      "sedation",
      "dizziness",
      "orthostatic hypotension"
    ],
    "interactions": [
      "CNS depressants",
      "levodopa (antagonizes effect)",
      "guanethidine"
    ],
    "monitor": [
      "EPS",
      "sedation",
      "akathisia",
      "injection site reactions",
      "clinical stability"
    ],
    "importantInvestigations": [
      "Used for rapid tranquilization in acute agitation. Short-acting depot formulation."
    ]
  },
  "AMOXICILLIN + CLAVULANIC ACID": {
    "halfLife": "Amoxicillin ~1.4 hours; clavulanate ~1.1 hours (oral suspension)",
    "sideEffects": [
      "Coughing",
      "Vomiting",
      "Contact dermatitis (diaper rash)",
      "Fever",
      "Upper respiratory tract infection",
      "Diarrhea",
      "Protocol-defined diarrhea (3+ watery stools/day or 2/day for 2 days)"
    ],
    "interactions": [
      "Probenecid (increases amoxicillin levels; not recommended)",
      "Oral anticoagulants (increased prothrombin time/INR; monitor)",
      "Allopurinol (increased rash risk)",
      "Oral contraceptives (may reduce efficacy)"
    ],
    "monitor": [
      "Renal function (dose adjustment in renal impairment)",
      "Prothrombin time/INR with anticoagulants",
      "Rash/hypersensitivity; stop for severe skin reaction",
      "Gastrointestinal symptoms (diarrhea, colitis)"
    ],
    "importantInvestigations": [
      "Liver function tests (hepatic dysfunction)",
      "Prothrombin time/INR (anticoagulant use)",
      "Renal function"
    ]
  },
  "CHOLECALCIFEROL(VITAMIN D3)": {
    "halfLife": "2-3 weeks (25-hydroxyvitamin D); cholecalciferol conversion is saturable",
    "sideEffects": [
      "Hypercalcemia (excess intake)",
      "Nausea",
      "Vomiting",
      "Constipation",
      "Polyuria",
      "Weakness",
      "Renal stones"
    ],
    "interactions": [
      "Thiazide diuretics (increased hypercalcemia risk)",
      "Digoxin (hypercalcemia may increase toxicity)",
      "Phenytoin/Carbamazepine (altered vitamin D metabolism)",
      "Orlistat/Cholestyramine (reduced absorption)"
    ],
    "monitor": [
      "Serum calcium (especially with thiazides or excess intake)",
      "Renal function",
      "Signs of hypercalcemia",
      "Vitamin D level if long-term/high dose"
    ],
    "importantInvestigations": [
      "Serum calcium and albumin",
      "25-hydroxyvitamin D",
      "Renal function/calcium stones"
    ]
  },
  "DICLOFENAC SODIUM": {
    "halfLife": "~2 hours (oral); 36-79 hours (topical solution/gel)",
    "sideEffects": [
      "Abdominal pain",
      "Constipation",
      "Diarrhea",
      "Dyspepsia",
      "Heartburn",
      "Nausea",
      "Vomiting",
      "GI ulcers",
      "Dizziness",
      "Edema",
      "Elevated liver enzymes",
      "Rash",
      "Application-site reactions (dryness, exfoliation, erythema, pruritus)"
    ],
    "interactions": [
      "Anticoagulants/antiplatelets (bleeding risk)",
      "SSRIs/SNRIs (bleeding risk)",
      "ACE inhibitors/ARBs/beta-blockers (reduced antihypertensive effect; renal function)",
      "Diuretics (reduced natriuretic effect; renal failure)",
      "Aspirin (GI bleeding/antiplatelet interaction)"
    ],
    "monitor": [
      "Blood pressure",
      "Renal function (renal/hepatic impairment, heart failure, dehydration)",
      "Signs of GI bleeding/ulceration",
      "Liver function (hepatotoxicity)",
      "Skin reactions (topical)"
    ],
    "importantInvestigations": [
      "Renal function (BUN/creatinine)",
      "Liver function tests",
      "CBC/bleeding time if indicated",
      "Urinalysis if renal issues"
    ]
  },
  "AZITHROMYCIN": {
    "halfLife": "68-72 hours (terminal; tissue persistence)",
    "sideEffects": [
      "Diarrhea",
      "Nausea",
      "Abdominal pain",
      "Vomiting",
      "Rash",
      "Headache",
      "Clostridioides difficile-associated diarrhea"
    ],
    "interactions": [
      "Nelfinavir (monitor liver/hearing)",
      "Warfarin (monitor PT/INR)",
      "Other macrolides/digoxin/colchicine/phenytoin (monitor; potential interactions)"
    ],
    "monitor": [
      "QT interval/ECG (risk factors)",
      "Prothrombin time/INR with warfarin",
      "Liver function (hepatotoxicity)",
      "Signs of hypersensitivity/DRESS",
      "Diarrhea/C. difficile"
    ],
    "importantInvestigations": [
      "ECG/QTc (if risk factors)",
      "Prothrombin time/INR (warfarin)",
      "Liver function tests"
    ]
  },
  "PREGABALIN": {
    "halfLife": "~6 hours (6.3 hours normal renal function; 3-6 hours pediatric)",
    "sideEffects": [
      "Dizziness",
      "Somnolence",
      "Dry mouth",
      "Edema",
      "Blurred vision",
      "Weight gain",
      "Abnormal thinking/concentration"
    ],
    "interactions": [
      "CNS depressants/opioids/ethanol (additive sedation/respiratory depression)",
      "Other antiepileptics (no pharmacokinetic interaction; monitor)",
      "Alcohol (additive CNS effects)"
    ],
    "monitor": [
      "Sedation/dizziness/driving",
      "Respiratory depression with CNS depressants/respiratory impairment",
      "Peripheral edema",
      "Weight/edema with thiazolidinediones",
      "Suicidal behavior/ideation"
    ],
    "importantInvestigations": [
      "Renal function (dose adjustment)",
      "None routine; monitor CNS/respiratory status"
    ]
  },
  "PARACETAMOL(ACETAMINOPHEN)": {
    "halfLife": "2-3 hours (up to 4-5 hours in liver impairment)",
    "sideEffects": [
      "Nausea",
      "Vomiting",
      "Abdominal pain",
      "Rash",
      "Transient increases in liver enzymes",
      "Liver injury (overdose)"
    ],
    "interactions": [
      "Warfarin (high-dose/long-term may increase INR)",
      "Alcohol (hepatotoxicity risk)",
      "Isoniazid (increased hepatotoxicity risk)",
      "Carbamazepine/Phenytoin/Rifampin (enzyme induction; hepatotoxicity)"
    ],
    "monitor": [
      "Liver function (overdose, liver disease, chronic alcohol use)",
      "INR with warfarin",
      "Signs of hepatotoxicity"
    ],
    "importantInvestigations": [
      "Liver function tests (AST/ALT/bilirubin) if overdose or liver disease",
      "INR if warfarin"
    ]
  },
  "ROSUVASTATIN": {
    "halfLife": "~19 hours",
    "sideEffects": [
      "Headache",
      "Nausea",
      "Myalgia",
      "Asthenia",
      "Constipation",
      "Abdominal pain",
      "Dizziness",
      "Proteinuria/hematuria (transient)"
    ],
    "interactions": [
      "Cyclosporine/gemfibrozil (increased myopathy risk; max 5 mg/10 mg)",
      "Antacids (take 2 hours before)",
      "Warfarin (monitor INR)",
      "CYP2C9/OATP1B1/BCRP inhibitors (increased exposure)"
    ],
    "monitor": [
      "CK/myopathy symptoms",
      "Renal function/proteinuria/hematuria",
      "INR with warfarin",
      "Lipid panel/HbA1c/fasting glucose"
    ],
    "importantInvestigations": [
      "Creatine kinase (if myopathy symptoms)",
      "Renal function/urinalysis",
      "INR (warfarin)",
      "Liver function tests"
    ]
  },
  "CEFTRIAXONE": {
    "halfLife": "5.8-8.7 hours (adults); 4.3-4.6 hours (pediatric meningitis)",
    "sideEffects": [
      "Injection-site pain/phlebitis",
      "Rash",
      "Pruritus",
      "Diarrhea/loose stools",
      "Nausea/vomiting",
      "Eosinophilia",
      "Thrombocytosis",
      "Leukopenia",
      "AST/ALT elevations",
      "BUN/creatinine elevations",
      "Headache/dizziness"
    ],
    "interactions": [
      "Calcium-containing solutions (avoid mixing; precipitation risk)"
    ],
    "monitor": [
      "Hypersensitivity/rash",
      "Injection-site reactions",
      "Renal/hepatic function if indicated",
      "Coagulation/prothrombin time if indicated"
    ],
    "importantInvestigations": [
      "Renal function (BUN/creatinine)",
      "Liver function tests (AST/ALT)",
      "Prothrombin time/INR if bleeding risk"
    ]
  },
  "ESOMEPRAZOLE": {
    "halfLife": "~1-1.5 hours",
    "sideEffects": [
      "Headache",
      "Diarrhea",
      "Nausea",
      "Flatulence",
      "Abdominal pain",
      "Constipation",
      "Dry mouth"
    ],
    "interactions": [
      "Rilpivirine (contraindicated)",
      "Atazanavir/Nelfinavir/Saquinavir (avoid/monitor)",
      "Warfarin (monitor INR)",
      "Methotrexate (high-dose; monitor)",
      "St. John's Wort/Rifampin (avoid; decreased esomeprazole)"
    ],
    "monitor": [
      "Magnesium/calcium (long-term/high risk)",
      "INR with warfarin",
      "Methotrexate levels/toxicity (high-dose)",
      "CgA before neuroendocrine tumor testing (stop 14 days)"
    ],
    "importantInvestigations": [
      "Serum magnesium/calcium (long-term)",
      "INR (warfarin)",
      "Serum chromogranin A (before testing)"
    ]
  },
  "LEVOFLOXACIN": {
    "halfLife": "~6-8 hours (7.6 hours in elderly)",
    "sideEffects": [
      "Nausea",
      "Headache",
      "Diarrhea",
      "Insomnia",
      "Constipation",
      "Dizziness",
      "Dyspnea",
      "Rash",
      "Pruritus",
      "Edema"
    ],
    "interactions": [
      "Multivalent cations/antacids/sucralfate/iron/zinc (separate 2 hours)",
      "Warfarin (monitor PT/INR)",
      "Antidiabetic agents (monitor glucose)",
      "Tizanidine (contraindicated)",
      "Theophylline (avoid/monitor)",
      "QT-prolonging drugs (avoid/monitor)"
    ],
    "monitor": [
      "Blood glucose (diabetics)",
      "Prothrombin time/INR (warfarin)",
      "QT interval (risk factors)",
      "Tendon/neurologic/photosensitivity symptoms",
      "Serum theophylline (if used)"
    ],
    "importantInvestigations": [
      "Prothrombin time/INR",
      "Blood glucose",
      "ECG/QTc if risk factors",
      "Serum theophylline if used"
    ]
  },
  "IBUPROFEN": {
    "halfLife": "1.8-2.0 hours",
    "sideEffects": [
      "Gastrointestinal pain/discomfort",
      "Heartburn",
      "Nausea",
      "Diarrhea",
      "Constipation",
      "Dizziness",
      "Rash",
      "Edema"
    ],
    "interactions": [
      "ACE inhibitors (reduced antihypertensive effect)",
      "Aspirin (antiplatelet interference; GI bleeding)",
      "Diuretics (reduced natriuretic effect; renal failure)",
      "Anticoagulants/antiplatelets/SSRIs (bleeding risk)"
    ],
    "monitor": [
      "Blood pressure",
      "Renal function/hydration",
      "GI bleeding/ulcer symptoms",
      "Signs of renal failure with diuretics"
    ],
    "importantInvestigations": [
      "Renal function (BUN/creatinine)",
      "Liver function tests if indicated",
      "CBC/bleeding time if indicated"
    ]
  },
  "VITAMIN C": {
    "halfLife": "~2-3 hours (ascorbic acid)",
    "sideEffects": [
      "Diarrhea",
      "Abdominal cramps",
      "Nausea",
      "Rash",
      "Acidosis with high doses",
      "Kidney stones (high doses in susceptible patients)"
    ],
    "interactions": [
      "Iron supplements (increased iron absorption)",
      "Warfarin (high doses may reduce effect)",
      "Chemotherapy/radiotherapy (theoretical antioxidant interactions; consult)"
    ],
    "monitor": [
      "GI symptoms with high doses",
      "Kidney stone risk (high doses/susceptible)",
      "Vitamin C level if needed"
    ],
    "importantInvestigations": [
      "None routine",
      "Urinalysis/renal function if high-dose stones"
    ]
  },
  "ETORICOXIB": {
    "halfLife": "~21 hours",
    "sideEffects": [
      "Headache",
      "Abdominal pain",
      "Diarrhea",
      "Dyspepsia",
      "Edema",
      "Hypertension",
      "Rash",
      "Dizziness"
    ],
    "interactions": [
      "Anticoagulants/antiplatelets (bleeding risk)",
      "Other NSAIDs (GI/renal risk; avoid)",
      "Lithium (increased lithium levels)",
      "Methotrexate (increased methotrexate toxicity)",
      "ACE inhibitors/ARBs/diuretics (reduced effect/renal risk)"
    ],
    "monitor": [
      "Blood pressure",
      "Edema/heart failure",
      "Renal function",
      "GI bleeding/ulcer symptoms",
      "Liver function"
    ],
    "importantInvestigations": [
      "Renal function (BUN/creatinine)",
      "Liver function tests",
      "CBC/bleeding time if indicated"
    ]
  },
  "ATORVASTATIN": {
    "halfLife": "~14 hours (inhibitory activity 20-30 hours)",
    "sideEffects": [
      "Headache",
      "Nausea",
      "Myalgia",
      "AST/ALT elevations",
      "Constipation",
      "Diarrhea",
      "Rash",
      "Back pain"
    ],
    "interactions": [
      "Rifampin (may reduce atorvastatin; give together)",
      "Oral contraceptives (increased norethindrone levels)",
      "Cyclosporine/gemfibrozil (increased myopathy risk)",
      "CYP3A4 inhibitors (increased exposure)"
    ],
    "monitor": [
      "CK/myopathy symptoms",
      "Liver function tests",
      "INR with warfarin",
      "Lipid panel/HbA1c/glucose"
    ],
    "importantInvestigations": [
      "Creatine kinase (if myopathy symptoms)",
      "Liver function tests",
      "INR (warfarin)"
    ]
  },
  "LEVETIRACETAM": {
    "halfLife": "7 ± 1 hours",
    "sideEffects": [
      "Somnolence",
      "Asthenia",
      "Infection",
      "Dizziness",
      "Fatigue",
      "Aggression",
      "Irritability",
      "Nasal congestion",
      "Decreased appetite"
    ],
    "interactions": [
      "No significant pharmacokinetic interactions with carbamazepine, valproic acid, topiramate, or lamotrigine"
    ],
    "monitor": [
      "Psychiatric/behavioral signs",
      "Suicidal ideation",
      "Somnolence/fatigue/driving",
      "Ataxia/gait/incoordination",
      "Serious rash/DRESS"
    ],
    "importantInvestigations": [
      "None routine",
      "Renal function (dose adjustment in renal impairment)"
    ]
  },
  "POVIDONE- IODINE": {
    "halfLife": "Not applicable (topical antiseptic; negligible systemic absorption)",
    "sideEffects": [
      "Application-site irritation/contact dermatitis",
      "Rare: methemoglobinemia (infants/large areas)",
      "Rare: thyroid dysfunction (prolonged/large mucosal use)",
      "Rare: renal impairment (prolonged/large use)"
    ],
    "interactions": [
      "Antithyroid drugs/thyroid hormone (altered thyroid function)",
      "No significant systemic interactions with topical use; iodine load may affect thyroid tests"
    ],
    "monitor": [
      "Application-site reactions",
      "Thyroid function with prolonged/large-area use",
      "Methemoglobinemia in infants/vulnerable patients",
      "Renal function with prolonged/large-area use"
    ],
    "importantInvestigations": [
      "Thyroid function tests (prolonged/large-area use)",
      "Methemoglobin level if suspected",
      "Renal function if prolonged/large-area use"
    ]
  },
  "KETOPROFEN": {
    "halfLife": "~2.1 hours (immediate-release); 5.4 hours (extended-release)",
    "sideEffects": [
      "Dyspepsia",
      "Abdominal pain",
      "Nausea",
      "Diarrhea",
      "Headache",
      "Dizziness",
      "Drowsiness",
      "Rash",
      "Edema"
    ],
    "interactions": [
      "ACE inhibitors (reduced antihypertensive effect)",
      "Aspirin (protein binding/clearance; GI bleeding)",
      "Diuretics (reduced natriuretic effect; renal failure)",
      "Digoxin (monitor levels/effects)"
    ],
    "monitor": [
      "Blood pressure",
      "Renal function/hydration",
      "GI bleeding/ulcer symptoms",
      "Digoxin levels/effects if used"
    ],
    "importantInvestigations": [
      "Renal function (BUN/creatinine)",
      "Liver function tests if indicated",
      "Digoxin levels if used"
    ]
  },
  "CIPROFLOXACIN": {
    "halfLife": "~4 hours (normal renal function)",
    "sideEffects": [
      "Nausea",
      "Diarrhea",
      "Abnormal liver function tests",
      "Vomiting",
      "Rash",
      "Headache",
      "Dizziness",
      "Insomnia",
      "Restlessness",
      "Tendonitis/tendon rupture (serious)"
    ],
    "interactions": [
      "Tizanidine (contraindicated)",
      "Theophylline (avoid/monitor levels)",
      "QT-prolonging drugs (avoid/monitor)",
      "Oral antidiabetics (monitor glucose)",
      "Phenytoin (monitor levels)",
      "Warfarin (monitor PT/INR)"
    ],
    "monitor": [
      "Blood glucose (diabetics)",
      "Prothrombin time/INR (warfarin)",
      "QT interval (risk factors)",
      "Tendon/neurologic/CNS symptoms",
      "Serum theophylline/phenytoin levels if used"
    ],
    "importantInvestigations": [
      "Prothrombin time/INR",
      "Blood glucose",
      "ECG/QTc if risk factors",
      "Theophylline/phenytoin levels if used"
    ]
  },
  "GLUCOSE (DEXTROSE)": {
    "halfLife": "Not specified (parenteral glucose is rapidly metabolized)",
    "sideEffects": [
      "Hyperglycemia",
      "Hypersensitivity",
      "Infection (systemic/injection site)",
      "Vein thrombosis/phlebitis",
      "Electrolyte imbalance/fluid overload"
    ],
    "interactions": [
      "Drugs affecting glycemic control (monitor glucose)",
      "Drugs affecting fluid/electrolyte balance (diuretics, antiepileptics) (monitor)"
    ],
    "monitor": [
      "Blood glucose",
      "Fluid balance/electrolytes/acid-base",
      "Sodium (hyponatremia risk)",
      "Infection/vein irritation",
      "Liver function/ammonia in parenteral nutrition"
    ],
    "importantInvestigations": [
      "Blood glucose",
      "Serum electrolytes/acid-base",
      "Sodium",
      "Liver function/ammonia (parenteral nutrition)"
    ]
  },
  "AMOXICILLIN": {
    "halfLife": "1-1.5 hours",
    "sideEffects": [
      "Diarrhea",
      "Nausea",
      "Rash",
      "Vomiting",
      "Abdominal pain",
      "Candidiasis"
    ],
    "interactions": [
      "Probenecid (increases amoxicillin levels)",
      "Oral anticoagulants (monitor INR)",
      "Allopurinol (increased rash risk)",
      "Oral contraceptives (may reduce efficacy)"
    ],
    "monitor": [
      "Renal function",
      "Liver function",
      "Rash/hypersensitivity",
      "Gastrointestinal symptoms"
    ],
    "importantInvestigations": [
      "Liver function tests",
      "Renal function",
      "Prothrombin time/INR if anticoagulated"
    ]
  },
  "ACETAMINOPHEN": {
    "halfLife": "2-3 hours (up to 4-5 hours in liver impairment)",
    "sideEffects": [
      "Nausea",
      "Vomiting",
      "Abdominal pain",
      "Rash",
      "Transient increases in liver enzymes",
      "Liver injury (overdose)"
    ],
    "interactions": [
      "Warfarin (high-dose/long-term may increase INR)",
      "Alcohol (hepatotoxicity risk)",
      "Isoniazid (increased hepatotoxicity risk)",
      "Carbamazepine/Phenytoin/Rifampin (enzyme induction; hepatotoxicity)"
    ],
    "monitor": [
      "Liver function (overdose, liver disease, chronic alcohol use)",
      "INR with warfarin",
      "Signs of hepatotoxicity"
    ],
    "importantInvestigations": [
      "Liver function tests (AST/ALT/bilirubin) if overdose or liver disease",
      "INR if warfarin"
    ]
  },
  "VITAMIN D3": {
    "halfLife": "2-3 weeks (25-hydroxyvitamin D); cholecalciferol conversion is saturable",
    "sideEffects": [
      "Hypercalcemia (excess intake)",
      "Nausea",
      "Vomiting",
      "Constipation",
      "Polyuria",
      "Weakness",
      "Renal stones"
    ],
    "interactions": [
      "Thiazide diuretics (increased hypercalcemia risk)",
      "Digoxin (hypercalcemia may increase toxicity)",
      "Phenytoin/Carbamazepine (altered vitamin D metabolism)",
      "Orlistat/Cholestyramine (reduced absorption)"
    ],
    "monitor": [
      "Serum calcium (especially with thiazides or excess intake)",
      "Renal function",
      "Signs of hypercalcemia",
      "Vitamin D level if long-term/high dose"
    ],
    "importantInvestigations": [
      "Serum calcium and albumin",
      "25-hydroxyvitamin D",
      "Renal function/calcium stones"
    ]
  },
  "CHOLECALCIFEROL": {
    "halfLife": "2-3 weeks (25-hydroxyvitamin D); cholecalciferol conversion is saturable",
    "sideEffects": [
      "Hypercalcemia (excess intake)",
      "Nausea",
      "Vomiting",
      "Constipation",
      "Polyuria",
      "Weakness",
      "Renal stones"
    ],
    "interactions": [
      "Thiazide diuretics (increased hypercalcemia risk)",
      "Digoxin (hypercalcemia may increase toxicity)",
      "Phenytoin/Carbamazepine (altered vitamin D metabolism)",
      "Orlistat/Cholestyramine (reduced absorption)"
    ],
    "monitor": [
      "Serum calcium (especially with thiazides or excess intake)",
      "Renal function",
      "Signs of hypercalcemia",
      "Vitamin D level if long-term/high dose"
    ],
    "importantInvestigations": [
      "Serum calcium and albumin",
      "25-hydroxyvitamin D",
      "Renal function/calcium stones"
    ]
  },
  "CHOLECALCIFEROL (VITAMIN D3)": {
    "halfLife": "2-3 weeks (25-hydroxyvitamin D); cholecalciferol conversion is saturable",
    "sideEffects": [
      "Hypercalcemia (excess intake)",
      "Nausea",
      "Vomiting",
      "Constipation",
      "Polyuria",
      "Weakness",
      "Renal stones"
    ],
    "interactions": [
      "Thiazide diuretics (increased hypercalcemia risk)",
      "Digoxin (hypercalcemia may increase toxicity)",
      "Phenytoin/Carbamazepine (altered vitamin D metabolism)",
      "Orlistat/Cholestyramine (reduced absorption)"
    ],
    "monitor": [
      "Serum calcium (especially with thiazides or excess intake)",
      "Renal function",
      "Signs of hypercalcemia",
      "Vitamin D level if long-term/high dose"
    ],
    "importantInvestigations": [
      "Serum calcium and albumin",
      "25-hydroxyvitamin D",
      "Renal function/calcium stones"
    ]
  },
  "VITAMIN D": {
    "halfLife": "2-3 weeks (25-hydroxyvitamin D); cholecalciferol conversion is saturable",
    "sideEffects": [
      "Hypercalcemia (excess intake)",
      "Nausea",
      "Vomiting",
      "Constipation",
      "Polyuria",
      "Weakness",
      "Renal stones"
    ],
    "interactions": [
      "Thiazide diuretics (increased hypercalcemia risk)",
      "Digoxin (hypercalcemia may increase toxicity)",
      "Phenytoin/Carbamazepine (altered vitamin D metabolism)",
      "Orlistat/Cholestyramine (reduced absorption)"
    ],
    "monitor": [
      "Serum calcium (especially with thiazides or excess intake)",
      "Renal function",
      "Signs of hypercalcemia",
      "Vitamin D level if long-term/high dose"
    ],
    "importantInvestigations": [
      "Serum calcium and albumin",
      "25-hydroxyvitamin D",
      "Renal function/calcium stones"
    ]
  },
  "POVIDONE-IODINE": {
    "halfLife": "Not applicable (topical antiseptic; negligible systemic absorption)",
    "sideEffects": [
      "Application-site irritation/contact dermatitis",
      "Rare: methemoglobinemia (infants/large areas)",
      "Rare: thyroid dysfunction (prolonged/large mucosal use)",
      "Rare: renal impairment (prolonged/large use)"
    ],
    "interactions": [
      "Antithyroid drugs/thyroid hormone (altered thyroid function)",
      "No significant systemic interactions with topical use; iodine load may affect thyroid tests"
    ],
    "monitor": [
      "Application-site reactions",
      "Thyroid function with prolonged/large-area use",
      "Methemoglobinemia in infants/vulnerable patients",
      "Renal function with prolonged/large-area use"
    ],
    "importantInvestigations": [
      "Thyroid function tests (prolonged/large-area use)",
      "Methemoglobin level if suspected",
      "Renal function if prolonged/large-area use"
    ]
  },
  "GLUCOSE": {
    "halfLife": "Not specified (parenteral glucose is rapidly metabolized)",
    "sideEffects": [
      "Hyperglycemia",
      "Hypersensitivity",
      "Infection (systemic/injection site)",
      "Vein thrombosis/phlebitis",
      "Electrolyte imbalance/fluid overload"
    ],
    "interactions": [
      "Drugs affecting glycemic control (monitor glucose)",
      "Drugs affecting fluid/electrolyte balance (diuretics, antiepileptics) (monitor)"
    ],
    "monitor": [
      "Blood glucose",
      "Fluid balance/electrolytes/acid-base",
      "Sodium (hyponatremia risk)",
      "Infection/vein irritation",
      "Liver function/ammonia in parenteral nutrition"
    ],
    "importantInvestigations": [
      "Blood glucose",
      "Serum electrolytes/acid-base",
      "Sodium",
      "Liver function/ammonia (parenteral nutrition)"
    ]
  },
  "DEXTROSE": {
    "halfLife": "Not specified (parenteral glucose is rapidly metabolized)",
    "sideEffects": [
      "Hyperglycemia",
      "Hypersensitivity",
      "Infection (systemic/injection site)",
      "Vein thrombosis/phlebitis",
      "Electrolyte imbalance/fluid overload"
    ],
    "interactions": [
      "Drugs affecting glycemic control (monitor glucose)",
      "Drugs affecting fluid/electrolyte balance (diuretics, antiepileptics) (monitor)"
    ],
    "monitor": [
      "Blood glucose",
      "Fluid balance/electrolytes/acid-base",
      "Sodium (hyponatremia risk)",
      "Infection/vein irritation",
      "Liver function/ammonia in parenteral nutrition"
    ],
    "importantInvestigations": [
      "Blood glucose",
      "Serum electrolytes/acid-base",
      "Sodium",
      "Liver function/ammonia (parenteral nutrition)"
    ]
  },
  "SILDENAFIL": {
    "halfLife": "4-5 hours",
    "sideEffects": [
      "Headache",
      "Flushing",
      "Nasal congestion",
      "Dyspepsia",
      "Back pain",
      "Muscle aches",
      "Visual disturbances"
    ],
    "interactions": [
      "Nitrates (contraindicated)",
      "Alpha-blockers (hypotension)",
      "CYP3A4 inhibitors (increased levels)",
      "Other PDE5 inhibitors/ED drugs"
    ],
    "monitor": [
      "Blood pressure (especially with alpha-blockers)",
      "Hypotension/dizziness",
      "Visual disturbances",
      "Hepatic/renal function if indicated"
    ],
    "importantInvestigations": [
      "Blood pressure",
      "ECG/cardiac evaluation if cardiac risk",
      "Liver/renal function if indicated"
    ]
  },
  "MOXIFLOXACIN": {
    "halfLife": "12-16 hours (11.5-15.6 h)",
    "sideEffects": [
      "Nausea",
      "Diarrhea",
      "Headache",
      "Dizziness",
      "Rash",
      "QT prolongation",
      "Tendon disorders",
      "Hypoglycemia"
    ],
    "interactions": [
      "Antacids/multivalent cations (separate dosing)",
      "Warfarin (monitor INR)",
      "NSAIDs (seizure risk)",
      "Other QT-prolonging drugs"
    ],
    "monitor": [
      "ECG/QTc (risk factors)",
      "Blood glucose (diabetics)",
      "Tendon/neurologic/CNS symptoms",
      "Photosensitivity"
    ],
    "importantInvestigations": [
      "ECG/QTc",
      "Blood glucose",
      "INR with warfarin"
    ]
  },
  "DICLOFENAC POTASSIUM": {
    "halfLife": "~1-2 hours (terminal half-life ~1.9 h)",
    "sideEffects": [
      "Abdominal pain",
      "Constipation",
      "Diarrhea",
      "Dyspepsia",
      "Heartburn",
      "Nausea",
      "Vomiting",
      "Dizziness",
      "Edema",
      "Rash"
    ],
    "interactions": [
      "Anticoagulants/antiplatelets (bleeding)",
      "SSRIs/SNRIs (bleeding)",
      "ACE inhibitors/ARBs/beta-blockers (reduced effect/renal)",
      "Diuretics (renal failure)",
      "Aspirin (GI/antiplatelet)"
    ],
    "monitor": [
      "Blood pressure",
      "Renal function",
      "GI bleeding/ulcer symptoms",
      "Liver function",
      "Edema/heart failure"
    ],
    "importantInvestigations": [
      "Renal function (BUN/creatinine)",
      "Liver function tests",
      "CBC/bleeding time if indicated"
    ]
  },
  "SODIUM CHLORIDE": {
    "halfLife": "Not applicable (parenteral electrolyte; rapid distribution/metabolism)",
    "sideEffects": [
      "Infection at injection site",
      "Venous thrombosis/phlebitis",
      "Extravasation",
      "Hypervolemia/fluid overload",
      "Electrolyte imbalance"
    ],
    "interactions": [
      "Drugs affecting fluid/electrolyte balance (diuretics, corticosteroids) (monitor)",
      "Other sodium-containing products (hypernatremia risk)"
    ],
    "monitor": [
      "Sodium/potassium/renal function",
      "Fluid balance/volume status",
      "Blood pressure",
      "Injection site/infection"
    ],
    "importantInvestigations": [
      "Serum sodium/potassium",
      "Renal function",
      "Fluid/electrolyte panel"
    ]
  },
  "TADALAFIL": {
    "halfLife": "17.5 hours",
    "sideEffects": [
      "Headache",
      "Flushing",
      "Nasal congestion",
      "Dyspepsia",
      "Back pain",
      "Muscle aches",
      "Visual disturbances"
    ],
    "interactions": [
      "Nitrates (contraindicated)",
      "Alpha-blockers (hypotension)",
      "CYP3A4 inhibitors (increased levels)",
      "Other PDE5 inhibitors/ED drugs"
    ],
    "monitor": [
      "Blood pressure (alpha-blockers)",
      "Hypotension/dizziness",
      "Visual/hearing changes",
      "Hepatic/renal function if indicated"
    ],
    "importantInvestigations": [
      "Blood pressure",
      "ECG/cardiac evaluation if cardiac risk",
      "Liver/renal function if indicated"
    ]
  },
  "PANTOPRAZOLE": {
    "halfLife": "~1 hour (plasma); duration longer",
    "sideEffects": [
      "Headache",
      "Diarrhea",
      "Nausea",
      "Abdominal pain",
      "Vomiting",
      "Flatulence",
      "Constipation"
    ],
    "interactions": [
      "Warfarin (monitor INR)",
      "Methotrexate (high-dose; monitor)",
      "Rilpivirine (contraindicated)",
      "Clopidogrel (may reduce activation)"
    ],
    "monitor": [
      "Magnesium/calcium (long-term/high risk)",
      "INR with warfarin",
      "Methotrexate levels/toxicity (high-dose)",
      "CgA before neuroendocrine tumor testing"
    ],
    "importantInvestigations": [
      "Serum magnesium/calcium (long-term)",
      "INR (warfarin)",
      "Serum chromogranin A (before testing)"
    ]
  },
  "EZETIMIBE + SIMVASTATIN": {
    "halfLife": "Ezetimibe ~22 h; simvastatin ~2 h (inhibitory ~3 h)",
    "sideEffects": [
      "Headache",
      "Myalgia",
      "Nausea",
      "Diarrhea",
      "Abdominal pain",
      "AST/ALT elevations",
      "Muscle pain/weakness"
    ],
    "interactions": [
      "Cyclosporine/gemfibrozil (increased myopathy risk)",
      "Warfarin (monitor INR)",
      "Fibrates/niacin (myopathy risk)",
      "CYP3A4 inhibitors (increased simvastatin exposure)"
    ],
    "monitor": [
      "CK/myopathy symptoms",
      "Liver function tests",
      "INR with warfarin",
      "Lipid panel"
    ],
    "importantInvestigations": [
      "Creatine kinase (if myopathy)",
      "Liver function tests",
      "INR (warfarin)"
    ]
  },
  "GLIMEPIRIDE": {
    "halfLife": "~5-9 hours",
    "sideEffects": [
      "Hypoglycemia",
      "Weight gain",
      "Nausea",
      "Dizziness",
      "Headache",
      "Rash",
      "Urticaria"
    ],
    "interactions": [
      "Fluconazole (increased levels)",
      "CYP2C9 inhibitors (increased levels)",
      "Beta-blockers/NSAIDs (altered hypoglycemia)",
      "Alcohol (hypoglycemia)"
    ],
    "monitor": [
      "Blood glucose/HbA1c",
      "Hypoglycemia symptoms",
      "Weight",
      "Renal/hepatic function (dose adjustment)"
    ],
    "importantInvestigations": [
      "Blood glucose/HbA1c",
      "Renal/liver function if indicated"
    ]
  },
  "IRON": {
    "halfLife": "Not applicable (iron stores; serum iron reflects recent intake)",
    "sideEffects": [
      "Nausea",
      "Vomiting",
      "Abdominal pain",
      "Constipation",
      "Diarrhea",
      "Dark stools",
      "Metallic taste"
    ],
    "interactions": [
      "Tetracycline/quinolone antibiotics (reduce absorption)",
      "Levothyroxine (reduce absorption)",
      "Calcium/antacids/PPIs (reduce absorption)",
      "Vitamin C (increases absorption)"
    ],
    "monitor": [
      "Hemoglobin/ferritin/iron studies",
      "GI symptoms",
      "Constipation/dark stools",
      "Iron overload risk in repeated transfusions"
    ],
    "importantInvestigations": [
      "CBC/ferritin/transferrin saturation",
      "Liver function (iron overload)"
    ]
  },
  "MONTELUKAST": {
    "halfLife": "2.5-3 hours (active metabolite longer)",
    "sideEffects": [
      "Headache",
      "Nausea",
      "Diarrhea",
      "Abdominal pain",
      "Dizziness",
      "Fatigue",
      "Neuropsychiatric events (nightmares, insomnia, irritability, suicidality)"
    ],
    "interactions": [
      "Rifampin/Phenytoin (decreased montelukast exposure)",
      "No significant interactions with common asthma drugs; monitor neuropsychiatric effects"
    ],
    "monitor": [
      "Neuropsychiatric symptoms (mood/sleep/behavior)",
      "Asthma/COPD control",
      "Liver function if indicated"
    ],
    "importantInvestigations": [
      "None routine",
      "Liver function if indicated"
    ]
  },
  "CEFOTAXIME": {
    "halfLife": "~1-1.5 hours (desacetyl metabolite ~2-3 hours)",
    "sideEffects": [
      "Injection-site pain/phlebitis",
      "Diarrhea",
      "Nausea",
      "Rash",
      "Eosinophilia",
      "Leukopenia",
      "Thrombocytopenia",
      "AST/ALT elevations"
    ],
    "interactions": [
      "Warfarin (monitor INR)",
      "Probenecid (increased levels)",
      "Methotrexate (high-dose; monitor)"
    ],
    "monitor": [
      "Hypersensitivity/rash",
      "Coagulation/INR with warfarin",
      "Renal/hepatic function if indicated",
      "Injection-site reactions"
    ],
    "importantInvestigations": [
      "INR with warfarin",
      "Renal function",
      "Liver function tests"
    ]
  },
  "GENTAMICIN": {
    "halfLife": "2-3 hours (prolonged in renal impairment)",
    "sideEffects": [
      "Nephrotoxicity",
      "Ototoxicity (vestibular/auditory)",
      "Neurotoxicity",
      "Rash",
      "Nausea",
      "Hypotension",
      "Agranulocytosis"
    ],
    "interactions": [
      "Neuromuscular blocking agents (prolonged blockade)",
      "Other nephro/ototoxic drugs (diuretics, vancomycin) (additive)",
      "Anticoagulants (bleeding)"
    ],
    "monitor": [
      "Renal function",
      "Audiometry/vestibular symptoms",
      "Serum levels (if therapeutic monitoring)",
      "Neuromuscular function"
    ],
    "importantInvestigations": [
      "Serum gentamicin levels/trough",
      "Renal function (BUN/creatinine)",
      "CBC/platelets"
    ]
  },
  "ALPHA AMYLASE": {
    "halfLife": "Not applicable (pancreatic enzyme; inactivated in GI tract)",
    "sideEffects": [
      "Nausea",
      "Vomiting",
      "Abdominal pain",
      "Diarrhea",
      "Constipation",
      "Perianal irritation"
    ],
    "interactions": [
      "Antacids/PPIs (may affect enzyme activity)",
      "Acarbose (additive GI effects)"
    ],
    "monitor": [
      "GI symptoms/steatorrhea",
      "Weight/nutrition"
    ],
    "importantInvestigations": [
      "Fecal elastase/pancreatic function if indicated",
      "Fat-soluble vitamin levels if malabsorption"
    ]
  },
  "RIVAROXABAN": {
    "halfLife": "5-9 hours",
    "sideEffects": [
      "Bleeding",
      "Nausea",
      "Diarrhea",
      "Abdominal pain",
      "Headache",
      "Dizziness",
      "Liver enzyme elevations"
    ],
    "interactions": [
      "Strong CYP3A4/P-gp inhibitors (increased levels; avoid/reduce)",
      "Strong CYP3A4/P-gp inducers (decreased efficacy)",
      "Antiplatelets/NSAIDs/SSRIs (bleeding)"
    ],
    "monitor": [
      "Bleeding signs",
      "Renal function (dose adjustment)",
      "Liver function"
    ],
    "importantInvestigations": [
      "Renal function (CrCl)",
      "Liver function tests",
      "CBC/platelets if bleeding"
    ]
  },
  "FLUCONAZOLE": {
    "halfLife": "~30 hours",
    "sideEffects": [
      "Nausea",
      "Vomiting",
      "Diarrhea",
      "Abdominal pain",
      "Headache",
      "Rash",
      "Liver enzyme elevations",
      "Serious skin reactions"
    ],
    "interactions": [
      "Warfarin (monitor INR)",
      "CYP2C9/3A4 inhibitors/inducers (altered levels)",
      "Sulfonylureas (hypoglycemia)"
    ],
    "monitor": [
      "Liver function tests",
      "INR with warfarin",
      "Blood glucose with sulfonylureas"
    ],
    "importantInvestigations": [
      "Liver function tests",
      "INR (warfarin)",
      "Blood glucose (sulfonylureas)"
    ]
  },
  "OMEPRAZOLE": {
    "halfLife": "~0.5-1 hour (plasma); duration longer",
    "sideEffects": [
      "Headache",
      "Diarrhea",
      "Nausea",
      "Abdominal pain",
      "Flatulence",
      "Constipation",
      "Vomiting"
    ],
    "interactions": [
      "Rilpivirine (contraindicated)",
      "Atazanavir/nelfinavir/saquinavir (avoid/monitor)",
      "Warfarin (monitor INR)",
      "Methotrexate (high-dose; monitor)",
      "Clopidogrel (may reduce activation)"
    ],
    "monitor": [
      "Magnesium/calcium (long-term/high risk)",
      "INR with warfarin",
      "Methotrexate levels/toxicity (high-dose)",
      "CgA before testing"
    ],
    "importantInvestigations": [
      "Serum magnesium/calcium (long-term)",
      "INR (warfarin)",
      "Serum chromogranin A (before testing)"
    ]
  },
  "SODIUM HYALURONATE": {
    "halfLife": "Not applicable (topical/ophthalmic/joint lubricant; negligible systemic)",
    "sideEffects": [
      "Injection-site pain/swelling/redness",
      "Transient joint pain/stiffness",
      "Local irritation",
      "Rare: allergic reaction"
    ],
    "interactions": [
      "No significant systemic interactions with topical/ophthalmic use",
      "Anticoagulants/antiplatelets (bleeding risk with joint injection)"
    ],
    "monitor": [
      "Injection-site reactions",
      "Joint pain/swelling",
      "Allergic reactions"
    ],
    "importantInvestigations": [
      "None routine",
      "Joint fluid/imaging if persistent"
    ]
  },
  "VARDENAFIL": {
    "halfLife": "~4-5 hours",
    "sideEffects": [
      "Headache",
      "Flushing",
      "Nasal congestion",
      "Dyspepsia",
      "Back pain",
      "Muscle aches",
      "Visual disturbances"
    ],
    "interactions": [
      "Nitrates (contraindicated)",
      "Alpha-blockers (hypotension)",
      "CYP3A4 inhibitors (increased levels)",
      "Other PDE5 inhibitors/ED drugs"
    ],
    "monitor": [
      "Blood pressure (alpha-blockers)",
      "Hypotension/dizziness",
      "Visual/hearing changes",
      "Hepatic/renal function if indicated"
    ],
    "importantInvestigations": [
      "Blood pressure",
      "ECG/cardiac evaluation if cardiac risk",
      "Liver/renal function if indicated"
    ]
  },
  "RANITIDINE": {
    "halfLife": "~2-3 hours",
    "sideEffects": [
      "Headache",
      "Constipation",
      "Diarrhea",
      "Dizziness",
      "Rash",
      "Insomnia"
    ],
    "interactions": [
      "Drugs requiring gastric acid (ketoconazole/itraconazole/atazanavir) (reduced absorption)",
      "Theophylline (increased levels)",
      "Warfarin (monitor INR)"
    ],
    "monitor": [
      "GI symptoms",
      "Headache/dizziness",
      "Liver function if long-term"
    ],
    "importantInvestigations": [
      "None routine",
      "Liver function if long-term"
    ]
  },
  "VONOPRAZAN": {
    "halfLife": "~7 hours",
    "sideEffects": [
      "Headache",
      "Diarrhea",
      "Nausea",
      "Abdominal pain",
      "Constipation",
      "Flatulence",
      "Vomiting"
    ],
    "interactions": [
      "Rilpivirine (contraindicated)",
      "Atazanavir/nelfinavir (avoid/monitor)",
      "Warfarin (monitor INR)",
      "Methotrexate (high-dose; monitor)"
    ],
    "monitor": [
      "Magnesium/calcium (long-term/high risk)",
      "INR with warfarin",
      "Methotrexate levels/toxicity (high-dose)",
      "CgA before testing"
    ],
    "importantInvestigations": [
      "Serum magnesium/calcium (long-term)",
      "INR (warfarin)",
      "Serum chromogranin A (before testing)"
    ]
  },
  "CEFALEXIN": {
    "halfLife": "~1-1.5 hours",
    "sideEffects": [
      "Diarrhea",
      "Nausea",
      "Vomiting",
      "Abdominal pain",
      "Rash",
      "Pruritus",
      "Eosinophilia",
      "Leukopenia/thrombocytopenia"
    ],
    "interactions": [
      "Warfarin (monitor INR)",
      "Probenecid (decreased levels)",
      "Methotrexate (high-dose; monitor)"
    ],
    "monitor": [
      "Hypersensitivity/rash",
      "GI symptoms",
      "Renal/hepatic function if indicated",
      "Coagulation/INR with warfarin"
    ],
    "importantInvestigations": [
      "INR with warfarin",
      "Renal function",
      "CBC if indicated"
    ]
  },
  "FEXOFENADINE": {
    "halfLife": "~14 hours",
    "sideEffects": [
      "Headache",
      "Drowsiness/fatigue",
      "Dry mouth",
      "Nausea",
      "Dizziness",
      "Cough"
    ],
    "interactions": [
      "Rifampin/erythromycin/ketoconazole (increased fexofenadine levels)",
      "Fruit juices/antacids (reduced absorption)"
    ],
    "monitor": [
      "Drowsiness/dizziness",
      "Dry mouth",
      "GI symptoms"
    ],
    "importantInvestigations": [
      "None routine"
    ]
  },
  "METRONIDAZOLE": {
    "halfLife": "~6-9 hours",
    "sideEffects": [
      "Nausea",
      "Metallic taste",
      "Diarrhea",
      "Headache",
      "Dizziness",
      "Rash",
      "Disulfiram-like reaction with alcohol",
      "Peripheral neuropathy (long-term)"
    ],
    "interactions": [
      "Alcohol (disulfiram-like reaction)",
      "Warfarin (monitor INR)",
      "Phenytoin (decreased levels)"
    ],
    "monitor": [
      "GI symptoms/metallic taste",
      "Neuropsychiatric/peripheral neuropathy (long-term)",
      "INR with warfarin",
      "Disulfiram-like reaction"
    ],
    "importantInvestigations": [
      "INR with warfarin",
      "Liver function if long-term"
    ]
  },
  "ONDANSETRON": {
    "halfLife": "~4 hours",
    "sideEffects": [
      "Headache",
      "Constipation",
      "Fatigue",
      "Diarrhea",
      "Dizziness",
      "Rash",
      "QT prolongation"
    ],
    "interactions": [
      "Drugs that prolong QT (additive risk)",
      "Apomorphine (contraindicated)"
    ],
    "monitor": [
      "QT interval/ECG (risk factors)",
      "Constipation/headache"
    ],
    "importantInvestigations": [
      "ECG/QTc if risk factors"
    ]
  },
  "LACTOFERRIN": {
    "halfLife": "Not well established (oral protein supplement)",
    "sideEffects": [
      "Nausea",
      "Constipation",
      "Dark stools",
      "Diarrhea",
      "Abdominal pain",
      "Metallic taste"
    ],
    "interactions": [
      "Tetracycline/quinolone antibiotics (possible absorption interaction)",
      "Antacids/iron supplements (separate dosing if GI effects)"
    ],
    "monitor": [
      "GI symptoms/constipation",
      "Dark stools",
      "Iron studies if supplementing iron"
    ],
    "importantInvestigations": [
      "None routine",
      "Ferritin/iron studies if iron deficiency is being evaluated"
    ]
  },
  "CEFADROXIL": {
    "halfLife": "~1.5-2 hours",
    "sideEffects": [
      "Diarrhea",
      "Nausea",
      "Vomiting",
      "Abdominal pain",
      "Rash",
      "Pruritus",
      "Eosinophilia",
      "Leukopenia/thrombocytopenia"
    ],
    "interactions": [
      "Warfarin (monitor INR)",
      "Probenecid (decreased levels)",
      "Methotrexate (high-dose; monitor)"
    ],
    "monitor": [
      "Hypersensitivity/rash",
      "GI symptoms",
      "Renal/hepatic function if indicated",
      "Coagulation/INR with warfarin"
    ],
    "importantInvestigations": [
      "INR with warfarin",
      "Renal function",
      "CBC if indicated"
    ]
  },
  "CLINDAMYCIN": {
    "halfLife": "~2-4 hours",
    "sideEffects": [
      "Diarrhea (including C. difficile)",
      "Nausea",
      "Vomiting",
      "Abdominal pain",
      "Rash",
      "Pruritus",
      "Metallic taste",
      "Esophagitis (capsules)"
    ],
    "interactions": [
      "Neuromuscular blocking agents (prolonged blockade)",
      "Antibiotics that alter gut flora (additive diarrhea/C. difficile risk)"
    ],
    "monitor": [
      "GI symptoms/diarrhea",
      "Hypersensitivity/rash",
      "Renal/hepatic function if indicated",
      "Esophageal symptoms (capsules)"
    ],
    "importantInvestigations": [
      "CBC if prolonged use",
      "LFTs/renal function if indicated",
      "Stool testing if severe diarrhea"
    ]
  },
  "DESLORATADINE": {
    "halfLife": "~27 hours",
    "sideEffects": [
      "Headache",
      "Fatigue",
      "Dry mouth",
      "Nausea",
      "Dizziness",
      "Pharyngitis"
    ],
    "interactions": [
      "Ketoconazole/erythromycin (CYP3A4 inhibitors; increased levels)",
      "Rifampin (CYP3A4 inducer; decreased exposure)"
    ],
    "monitor": [
      "Drowsiness/dizziness",
      "Dry mouth",
      "Liver function if long-term/high dose"
    ],
    "importantInvestigations": [
      "None routine",
      "Liver function if indicated"
    ]
  },
  "MULTIVITAMINS + MINERALS": {
    "halfLife": "Not applicable (nutritional supplement)",
    "sideEffects": [
      "Nausea",
      "Constipation",
      "Diarrhea",
      "Abdominal pain",
      "Headache",
      "Metallic taste",
      "Hypervitaminosis with chronic overuse"
    ],
    "interactions": [
      "Levothyroxine (absorption can be affected)",
      "Tetracycline/quinolone antibiotics (chelation)",
      "Iron/calcium/antacids (absorption interactions)"
    ],
    "monitor": [
      "GI symptoms/constipation",
      "Vitamin/mineral levels if long-term/high dose",
      "Neurologic symptoms (B12 deficiency)"
    ],
    "importantInvestigations": [
      "None routine",
      "Serum vitamin/mineral levels if indicated"
    ]
  },
  "METHOTREXATE": {
    "halfLife": "~3-6 hours (leucovorin rescue longer)",
    "sideEffects": [
      "Nausea",
      "Mouth ulcers",
      "Fatigue",
      "Diarrhea",
      "Hair loss",
      "Liver enzyme elevations",
      "Bone marrow suppression",
      "Pulmonary toxicity",
      "Photosensitivity"
    ],
    "interactions": [
      "NSAIDs/aspirin (reduced clearance/bleeding)",
      "Trimethoprim/sulfamethoxazole (marrow toxicity)",
      "Penicillins (reduced clearance)",
      "PPIs (methotrexate toxicity)",
      "Alcohol (liver toxicity)"
    ],
    "monitor": [
      "CBC/liver/renal function",
      "Mucositis/mouth ulcers",
      "Pulmonary symptoms",
      "Folate levels if indicated"
    ],
    "importantInvestigations": [
      "CBC",
      "Liver function tests",
      "Renal function",
      "Chest imaging if pulmonary symptoms"
    ]
  },
  "PREDNISOLONE": {
    "halfLife": "~2-3 hours (biological effect longer)",
    "sideEffects": [
      "Increased appetite",
      "Weight gain",
      "Insomnia",
      "Mood changes",
      "Hyperglycemia",
      "Fluid retention",
      "Hypertension",
      "Acne",
      "Thinning skin"
    ],
    "interactions": [
      "NSAIDs (GI/bleeding)",
      "CYP3A4 inhibitors (increased steroid levels)",
      "Diabetes medications (hyperglycemia)",
      "Live vaccines (avoid)"
    ],
    "monitor": [
      "Blood glucose",
      "Blood pressure/weight",
      "GI symptoms",
      "Infection signs",
      "Bone health (long-term)"
    ],
    "importantInvestigations": [
      "Glucose/HbA1c",
      "Blood pressure/weight",
      "Liver/renal function if indicated",
      "Bone density (long-term)"
    ]
  },
  "AMPICILLIN + SULBACTAM": {
    "halfLife": "Ampicillin ~1-2 h; sulbactam ~1-2 h",
    "sideEffects": [
      "Diarrhea",
      "Nausea",
      "Rash",
      "Pruritus",
      "Injection-site reactions",
      "C. difficile",
      "Allergy/anaphylaxis"
    ],
    "interactions": [
      "Methotrexate (increased levels)",
      "Allopurinol (rash risk)",
      "Probenecid (increased ampicillin levels)"
    ],
    "monitor": [
      "Hypersensitivity/rash",
      "GI symptoms",
      "Renal/hepatic function if indicated",
      "Injection-site reactions"
    ],
    "importantInvestigations": [
      "Renal function",
      "Liver function tests",
      "CBC if indicated"
    ]
  },
  "LIDOCAINE": {
    "halfLife": "~1.5-2 hours",
    "sideEffects": [
      "Metallic taste",
      "Dizziness",
      "Drowsiness",
      "Confusion",
      "Seizures (high levels)",
      "Bradycardia/hypotension",
      "Numbness/tingling",
      "Allergic reactions"
    ],
    "interactions": [
      "Beta-blockers/amlodipine (hypotension/bradycardia)",
      "Cimetidine (increased levels)",
      "Other local anesthetics/sympathomimetics (additive effects)"
    ],
    "monitor": [
      "Blood pressure/heart rate/ECG",
      "Neurologic symptoms/seizures",
      "Infusion site",
      "Serum levels if high dose"
    ],
    "importantInvestigations": [
      "ECG",
      "Blood pressure/heart rate",
      "Serum levels if indicated"
    ]
  },
  "PACLITAXEL": {
    "halfLife": "~30 hours (variable; rapid initial clearance)",
    "sideEffects": [
      "Myelosuppression/neutropenia",
      "Peripheral neuropathy",
      "Alopecia",
      "Nausea/vomiting",
      "Hypersensitivity/infusion reactions",
      "Arthralgia/myalgia",
      "Diarrhea"
    ],
    "interactions": [
      "CYP2C8/CYP3A4 inhibitors (increased exposure)",
      "Other myelosuppressive/neurotoxic drugs (additive)",
      "Live vaccines (avoid)"
    ],
    "monitor": [
      "CBC/neutrophils",
      "Neurotoxicity/sensory symptoms",
      "Infusion reactions",
      "Liver function"
    ],
    "importantInvestigations": [
      "CBC",
      "Liver function tests",
      "Neuro assessment"
    ]
  },
  "LINEZOLID": {
    "halfLife": "~4-6 hours",
    "sideEffects": [
      "Headache",
      "Nausea",
      "Diarrhea",
      "Insomnia",
      "Dizziness",
      "Thrombocytopenia",
      "Peripheral/optic neuropathy (long-term)",
      "Serotonin syndrome",
      "Lactic acidosis"
    ],
    "interactions": [
      "Serotonergic drugs (SSRIs/SNRIs/triptans/meperidine) (serotonin syndrome)",
      "MAOIs (contraindicated)",
      "Norepinephrine/tyramine (hypertensive crisis)",
      "Warfarin (monitor INR)"
    ],
    "monitor": [
      "CBC/platelets",
      "Serotonergic/neurologic symptoms",
      "Blood pressure",
      "Lactic acidosis symptoms"
    ],
    "importantInvestigations": [
      "CBC",
      "INR with warfarin",
      "Blood pressure",
      "Lactic acid if symptoms"
    ]
  },
  "SALBUTAMOL": {
    "halfLife": "~4-6 hours",
    "sideEffects": [
      "Tremor",
      "Nervousness",
      "Headache",
      "Tachycardia/palpitations",
      "Hypotension",
      "Hyperglycemia",
      "Muscle cramps",
      "Throat irritation"
    ],
    "interactions": [
      "Beta-blockers (reduced bronchodilation/bradycardia)",
      "Other sympathomimetics (additive tachycardia)",
      "Digoxin (arrhythmia)",
      "Diuretics (hypokalemia)"
    ],
    "monitor": [
      "Heart rate/blood pressure",
      "Tremor/tachycardia",
      "Blood glucose",
      "Potassium"
    ],
    "importantInvestigations": [
      "Heart rate/blood pressure",
      "ECG if arrhythmia",
      "Glucose/potassium if indicated"
    ]
  },
  "METFORMIN HYDROCHLORIDE": {
    "halfLife": "~6 hours (renal clearance)",
    "sideEffects": [
      "Diarrhea",
      "Nausea",
      "Abdominal pain",
      "Metallic taste",
      "Bloating",
      "Lactic acidosis (rare)",
      "Vitamin B12 deficiency (long-term)"
    ],
    "interactions": [
      "Iodinated contrast (lactic acidosis risk)",
      "Alcohol (lactic acidosis)",
      "Carbonic anhydrase inhibitors (metabolic acidosis)",
      "Cimetidine (increased metformin levels)"
    ],
    "monitor": [
      "Renal function",
      "GI symptoms",
      "Vitamin B12 (long-term)",
      "Lactic acidosis symptoms"
    ],
    "importantInvestigations": [
      "eGFR/renal function",
      "Vitamin B12",
      "Lactic acid if symptoms"
    ]
  },
  "MICONAZOLE": {
    "halfLife": "~24 hours (oral/IV; topical negligible)",
    "sideEffects": [
      "Nausea",
      "Vomiting",
      "Abdominal pain",
      "Diarrhea",
      "Rash",
      "Liver enzyme elevations",
      "Local irritation"
    ],
    "interactions": [
      "Warfarin (monitor INR)",
      "CYP2C9/3A4 substrates (increased levels; e.g., statins, sildenafil, tacrolimus)",
      "Other hepatotoxic drugs (additive liver risk)"
    ],
    "monitor": [
      "Liver function tests",
      "INR with warfarin",
      "GI symptoms",
      "Local skin reaction"
    ],
    "importantInvestigations": [
      "Liver function tests",
      "INR (warfarin)",
      "Other drug levels if relevant"
    ]
  },
  "MELOXICAM": {
    "halfLife": "~20 hours",
    "sideEffects": [
      "Abdominal pain",
      "Nausea",
      "Diarrhea",
      "Dyspepsia",
      "Headache",
      "Dizziness",
      "Edema",
      "Rash",
      "GI bleeding/ulcer"
    ],
    "interactions": [
      "Anticoagulants/antiplatelets (bleeding)",
      "SSRIs/SNRIs (bleeding)",
      "ACE inhibitors/ARBs/diuretics (renal failure)",
      "Lithium (increased levels)",
      "Methotrexate (increased toxicity)"
    ],
    "monitor": [
      "Blood pressure",
      "Renal function",
      "GI symptoms",
      "Liver function",
      "Edema/heart failure"
    ],
    "importantInvestigations": [
      "Renal function",
      "Liver function tests",
      "CBC/bleeding if indicated"
    ]
  },
  "CEFTAZIDIME": {
    "halfLife": "~1.5-2 hours (prolonged in renal impairment)",
    "sideEffects": [
      "Injection-site pain/phlebitis",
      "Diarrhea",
      "Nausea",
      "Rash",
      "Eosinophilia",
      "Leukopenia",
      "Thrombocytopenia",
      "AST/ALT elevations",
      "C. difficile"
    ],
    "interactions": [
      "Warfarin (monitor INR)",
      "Probenecid (increased levels)",
      "Methotrexate (high-dose; monitor)"
    ],
    "monitor": [
      "Hypersensitivity/rash",
      "INR with warfarin",
      "Renal/hepatic function",
      "Injection-site reactions"
    ],
    "importantInvestigations": [
      "INR with warfarin",
      "Renal function",
      "Liver function tests"
    ]
  },
  "CITICOLINE": {
    "halfLife": "Not well established (parenteral; rapidly metabolized)",
    "sideEffects": [
      "Headache",
      "Insomnia",
      "Dizziness",
      "GI upset",
      "Rash",
      "Injection-site reactions"
    ],
    "interactions": [
      "No significant interactions with common drugs; monitor GI/headache",
      "Levodopa (possible additive effect; monitor)"
    ],
    "monitor": [
      "GI symptoms/headache",
      "Injection-site reactions",
      "Dizziness/insomnia"
    ],
    "importantInvestigations": [
      "None routine"
    ]
  },
  "HYDROCHLOROTHIAZIDE + VALSARTAN": {
    "halfLife": "HCTZ ~6-15 h; valsartan ~6 h (effective 24 h)",
    "sideEffects": [
      "Dizziness",
      "Hypotension",
      "Hyperkalemia (valsartan)",
      "Hyperuricemia/gout (HCTZ)",
      "Hyperglycemia",
      "Photosensitivity",
      "Headache",
      "Fatigue"
    ],
    "interactions": [
      "NSAIDs (reduced effect/renal failure)",
      "Lithium (increased lithium levels)",
      "Other antihypertensives (additive hypotension)",
      "Potassium-sparing diuretics/ACEi/ARB (hyperkalemia)"
    ],
    "monitor": [
      "Blood pressure/heart rate",
      "Electrolytes (K/Na)",
      "Renal function",
      "Uric acid/glucose if indicated",
      "Edema"
    ],
    "importantInvestigations": [
      "BMP/K/Na",
      "Renal function",
      "Uric acid/glucose if indicated"
    ]
  },
  "MOISTURIZING TOPICAL": {
    "halfLife": "Not applicable (topical)",
    "sideEffects": [
      "Local irritation",
      "Dryness",
      "Redness",
      "Burning/itching",
      "Allergic contact dermatitis"
    ],
    "interactions": [
      "No significant systemic interactions; avoid occlusive dressings on broken skin"
    ],
    "monitor": [
      "Local skin reaction"
    ],
    "importantInvestigations": [
      "None routine; patch test if allergic"
    ]
  },
  "PIROXICAM": {
    "halfLife": "~30-50 hours",
    "sideEffects": [
      "Abdominal pain",
      "Nausea",
      "Dyspepsia",
      "Diarrhea",
      "Headache",
      "Dizziness",
      "Edema",
      "Rash",
      "GI bleeding/ulcer"
    ],
    "interactions": [
      "Anticoagulants/antiplatelets (bleeding)",
      "SSRIs/SNRIs (bleeding)",
      "ACE inhibitors/ARBs/diuretics (renal failure)",
      "Lithium (increased levels)",
      "Methotrexate (increased toxicity)"
    ],
    "monitor": [
      "Blood pressure",
      "Renal function",
      "GI symptoms",
      "Liver function",
      "Edema/heart failure"
    ],
    "importantInvestigations": [
      "Renal function",
      "Liver function tests",
      "CBC/bleeding if indicated"
    ]
  },
  "ACYCLOVIR": {
    "halfLife": "~2-3 hours (renal clearance)",
    "sideEffects": [
      "Nausea",
      "Diarrhea",
      "Headache",
      "Fatigue",
      "Rash",
      "Nephrotoxicity (IV)",
      "Confusion/tremor (neurotoxicity)",
      "Injection-site reactions"
    ],
    "interactions": [
      "Probenecid (increased levels)",
      "Nephrotoxic drugs (additive renal risk)",
      "Mycophenolate (possible increased exposure)"
    ],
    "monitor": [
      "Renal function",
      "Neuropsychiatric symptoms",
      "Injection site"
    ],
    "importantInvestigations": [
      "Renal function",
      "CBC if indicated"
    ]
  },
  "AMOXICILLIN + FLUCLOXACILLIN": {
    "halfLife": "Amoxicillin ~1-2 h; flucloxacillin ~0.5-1 h",
    "sideEffects": [
      "Diarrhea",
      "Nausea",
      "Rash",
      "Allergic reactions",
      "C. difficile",
      "Cholestatic hepatitis (flucloxacillin)",
      "Injection-site reactions"
    ],
    "interactions": [
      "Methotrexate (increased levels)",
      "Allopurinol (rash risk)",
      "Probenecid (increased levels)",
      "Other hepatotoxic drugs (additive liver risk)"
    ],
    "monitor": [
      "Hypersensitivity/rash",
      "GI symptoms",
      "Liver function (flucloxacillin)",
      "Renal function"
    ],
    "importantInvestigations": [
      "Liver function tests",
      "Renal function",
      "CBC if indicated"
    ]
  },
  "AMPICILLIN": {
    "halfLife": "~1-2 hours",
    "sideEffects": [
      "Diarrhea",
      "Nausea",
      "Rash",
      "Allergy/anaphylaxis",
      "C. difficile",
      "Yeast infection"
    ],
    "interactions": [
      "Methotrexate (increased levels)",
      "Allopurinol (rash risk)",
      "Probenecid (increased levels)"
    ],
    "monitor": [
      "Hypersensitivity/rash",
      "GI symptoms",
      "Renal/hepatic function"
    ],
    "importantInvestigations": [
      "Renal function",
      "Liver function tests",
      "CBC if indicated"
    ]
  },
  "PANTHENOL": {
    "halfLife": "Not applicable (topical/provitamin B5; rapidly metabolized)",
    "sideEffects": [
      "Local irritation",
      "Redness",
      "Burning",
      "Itching",
      "Allergic contact dermatitis"
    ],
    "interactions": [
      "No significant systemic interactions; avoid contact with broken skin/eyes"
    ],
    "monitor": [
      "Local skin reaction"
    ],
    "importantInvestigations": [
      "None routine"
    ]
  },
  "TERBINAFINE": {
    "halfLife": "~20-24 hours",
    "sideEffects": [
      "Headache",
      "Nausea",
      "Diarrhea",
      "Rash",
      "Liver enzyme elevations",
      "Dysgeusia",
      "Pruritus"
    ],
    "interactions": [
      "Warfarin (monitor INR)",
      "CYP2D6 inhibitors/ substrates (altered levels)",
      "Other hepatotoxic drugs (additive liver risk)"
    ],
    "monitor": [
      "Liver function tests",
      "Rash/skin",
      "GI symptoms"
    ],
    "importantInvestigations": [
      "Liver function tests",
      "INR (warfarin)"
    ]
  },
  "ACETYLCYSTEINE": {
    "halfLife": "~2-6 hours (variable)",
    "sideEffects": [
      "Nausea",
      "Vomiting",
      "Bronchospasm (inhalation)",
      "Rash",
      "Febrile reactions",
      "Hypotension (IV)"
    ],
    "interactions": [
      "Activated charcoal (reduces absorption)",
      "Other mucolytics (additive effects)",
      "Nitrates (possible hypotension)"
    ],
    "monitor": [
      "Airway/breathing (inhalation)",
      "Blood pressure/heart rate (IV)",
      "GI symptoms"
    ],
    "importantInvestigations": [
      "None routine",
      "ABG/chest imaging if indicated"
    ]
  },
  "AMLODIPINE + VALSARTAN": {
    "halfLife": "Amlodipine ~30-50 h; valsartan ~6 h",
    "sideEffects": [
      "Dizziness",
      "Hypotension",
      "Edema",
      "Hyperkalemia (valsartan)",
      "Headache",
      "Fatigue",
      "Angioedema (rare)"
    ],
    "interactions": [
      "NSAIDs (reduced effect/renal failure)",
      "Lithium (increased lithium levels)",
      "Potassium-sparing diuretics/ACEi/ARB (hyperkalemia)",
      "Other antihypertensives (additive hypotension)"
    ],
    "monitor": [
      "Blood pressure/heart rate",
      "Electrolytes",
      "Renal function",
      "Edema"
    ],
    "importantInvestigations": [
      "BMP/K/Cr",
      "Renal function"
    ]
  },
  "CEFDINIR": {
    "halfLife": "~1-2 hours",
    "sideEffects": [
      "Diarrhea",
      "Nausea",
      "Rash",
      "Eosinophilia",
      "Leukopenia",
      "C. difficile",
      "Headache"
    ],
    "interactions": [
      "Warfarin (monitor INR)",
      "Probenecid (decreased levels)",
      "Methotrexate (high-dose; monitor)"
    ],
    "monitor": [
      "Hypersensitivity/rash",
      "GI symptoms",
      "Renal/hepatic function"
    ],
    "importantInvestigations": [
      "INR with warfarin",
      "Renal function"
    ]
  },
  "LEVOCETIRIZINE": {
    "halfLife": "~7-9 hours",
    "sideEffects": [
      "Drowsiness",
      "Fatigue",
      "Dry mouth",
      "Headache",
      "Nausea",
      "Pharyngitis"
    ],
    "interactions": [
      "Alcohol/CNS depressants (additive drowsiness)",
      "Rifampin (decreased exposure)"
    ],
    "monitor": [
      "Drowsiness/dizziness",
      "Dry mouth"
    ],
    "importantInvestigations": [
      "None routine"
    ]
  },
  "MILK FORMULA STAGE 1": {
    "halfLife": "Not applicable (food/product)",
    "sideEffects": [
      "Allergic reaction",
      "GI upset",
      "Constipation",
      "Diarrhea",
      "Spitting up",
      "Rash"
    ],
    "interactions": [
      "Not applicable; follow preparation and storage instructions",
      "Consult pediatrician if preterm, allergic, or intolerance is suspected"
    ],
    "monitor": [
      "Weight/growth",
      "GI symptoms",
      "Allergic reactions"
    ],
    "importantInvestigations": [
      "None routine",
      "Allergy evaluation if indicated"
    ]
  },
  "RAMIPRIL": {
    "halfLife": "~5-10 hours (active metabolite longer)",
    "sideEffects": [
      "Dry cough",
      "Dizziness",
      "Hypotension",
      "Hyperkalemia",
      "Angioedema",
      "Fatigue",
      "Nausea"
    ],
    "interactions": [
      "NSAIDs (reduced effect/renal failure)",
      "Potassium supplements/K-sparing diuretics (hyperkalemia)",
      "Lithium (increased levels)",
      "Aliskiren (avoid in diabetes/renal impairment)"
    ],
    "monitor": [
      "Blood pressure/K/renal function",
      "Angioedema",
      "Cough"
    ],
    "importantInvestigations": [
      "BMP/K/Cr",
      "Blood pressure"
    ]
  },
  "BISOPROLOL FUMARATE": {
    "halfLife": "~10-12 hours",
    "sideEffects": [
      "Fatigue",
      "Dizziness",
      "Bradycardia",
      "Hypotension",
      "Cold extremities",
      "Shortness of breath"
    ],
    "interactions": [
      "Other beta-blockers/antihypertensives (additive effects)",
      "Calcium channel blockers (bradycardia/hypotension)",
      "Digoxin (bradycardia)",
      "CYP2D6 inhibitors (increased levels)"
    ],
    "monitor": [
      "Heart rate/blood pressure",
      "Bradycardia/hypotension",
      "Respiratory status"
    ],
    "importantInvestigations": [
      "Heart rate/blood pressure",
      "ECG if indicated"
    ]
  },
  "DAPOXETINE": {
    "halfLife": "~3-4 hours",
    "sideEffects": [
      "Nausea",
      "Diarrhea",
      "Headache",
      "Dizziness",
      "Insomnia",
      "Syncope",
      "Orthostatic hypotension"
    ],
    "interactions": [
      "MAOIs (contraindicated)",
      "Serotonergic drugs (serotonin syndrome)",
      "NSAIDs/anticoagulants (bleeding risk)",
      "Alpha-blockers/antihypertensives (hypotension)"
    ],
    "monitor": [
      "Syncope/orthostatic hypotension",
      "Cardiac/QT symptoms",
      "GI symptoms",
      "Serotonergic/neurologic symptoms"
    ],
    "importantInvestigations": [
      "ECG/QTc if risk factors",
      "Orthostatic blood pressure"
    ]
  },
  "FEBUXOSTAT": {
    "halfLife": "~5-8 hours",
    "sideEffects": [
      "Nausea",
      "Joint pain",
      "Rash",
      "Liver enzyme elevations",
      "Gout flare",
      "Headache"
    ],
    "interactions": [
      "Azathioprine/6-mercaptopurine (contraindicated/reduce)",
      "Other immunosuppressants (monitor)",
      "Other xanthine oxidase inhibitors (avoid combination)"
    ],
    "monitor": [
      "Liver function tests",
      "Gout symptoms",
      "Cardiovascular risk",
      "Renal function"
    ],
    "importantInvestigations": [
      "Liver function tests",
      "Uric acid",
      "Renal function"
    ]
  },
  "FUSIDIC ACID": {
    "halfLife": "~8-10 hours",
    "sideEffects": [
      "Nausea",
      "Vomiting",
      "Abdominal pain",
      "Diarrhea",
      "Rash",
      "Liver enzyme elevations",
      "Eosinophilia"
    ],
    "interactions": [
      "Warfarin (monitor INR)",
      "Other hepatotoxic drugs (additive liver risk)",
      "Rifampin (altered levels)"
    ],
    "monitor": [
      "Liver function tests",
      "INR with warfarin",
      "GI symptoms"
    ],
    "importantInvestigations": [
      "Liver function tests",
      "INR (warfarin)"
    ]
  },
  "AMLODIPINE": {
    "halfLife": "~30-50 hours",
    "sideEffects": [
      "Edema",
      "Dizziness",
      "Flushing",
      "Headache",
      "Fatigue",
      "Palpitations"
    ],
    "interactions": [
      "CYP3A4 inhibitors (increased levels)",
      "Other antihypertensives (additive hypotension)",
      "Grapefruit juice (increased levels)"
    ],
    "monitor": [
      "Blood pressure/edema",
      "Heart rate"
    ],
    "importantInvestigations": [
      "Blood pressure",
      "Renal function if indicated"
    ]
  },
  "CLARITHROMYCIN": {
    "halfLife": "~3-4 hours (active metabolite longer)",
    "sideEffects": [
      "Nausea",
      "Vomiting",
      "Diarrhea",
      "Abdominal pain",
      "Headache",
      "Rash",
      "Dysgeusia",
      "Liver enzyme elevations",
      "QT prolongation"
    ],
    "interactions": [
      "Warfarin (monitor INR)",
      "CYP3A4 substrates (increased levels; statins, digoxin, midazolam)",
      "Rifampin (decreased clarithromycin exposure)",
      "Other QT-prolonging drugs"
    ],
    "monitor": [
      "Liver function tests",
      "QT/ECG if risk factors",
      "GI symptoms"
    ],
    "importantInvestigations": [
      "Liver function tests",
      "ECG/QTc if risk factors"
    ]
  },
  "DOMPERIDONE": {
    "halfLife": "~4-6 hours",
    "sideEffects": [
      "Dry mouth",
      "Diarrhea",
      "Headache",
      "Dizziness",
      "Palpitations/QT prolongation",
      "Hyperprolactinemia"
    ],
    "interactions": [
      "QT-prolonging drugs (additive risk)",
      "CYP3A4 inhibitors (increased levels)",
      "Anticholinergics (reduced effect)"
    ],
    "monitor": [
      "QT/ECG",
      "Cardiac symptoms",
      "Endocrine symptoms"
    ],
    "importantInvestigations": [
      "ECG/QTc if risk factors"
    ]
  },
  "EMPAGLIFLOZIN + METFORMIN": {
    "halfLife": "Empagliflozin ~12 h; metformin ~6 h",
    "sideEffects": [
      "Genital mycotic infections",
      "Urinary tract infection",
      "Polyuria/dehydration",
      "Hypotension",
      "Nausea",
      "Diarrhea",
      "Lactic acidosis (rare)"
    ],
    "interactions": [
      "Insulin/sulfonylureas (hypoglycemia)",
      "Diuretics (volume depletion)",
      "Iodinated contrast (renal/acidosis risk)",
      "Carbonic anhydrase inhibitors (acidosis risk)"
    ],
    "monitor": [
      "Glucose/HbA1c",
      "Renal function",
      "Volume status/UTI symptoms",
      "Potassium/renal function"
    ],
    "importantInvestigations": [
      "eGFR/renal function",
      "Glucose/HbA1c",
      "Ketones if symptoms"
    ]
  },
  "HAEMODIALYSIS SOLUTION": {
    "halfLife": "Not applicable (dialysate; electrolytes/osmolarity adjusted during dialysis)",
    "sideEffects": [
      "Hypotension/dizziness",
      "Cramping",
      "Nausea",
      "Headache",
      "Electrolyte imbalance",
      "Access/infection complications"
    ],
    "interactions": [
      "Drugs affecting electrolytes/volume (monitor)",
      "Other dialysis/electrolyte products (additive effects)"
    ],
    "monitor": [
      "Electrolytes/K/Na/Ca/Mg",
      "Blood pressure/volume status",
      "Access/infection"
    ],
    "importantInvestigations": [
      "BMP/K/Na/Ca/Mg",
      "Blood pressure/volume status"
    ]
  },
  "ALFACALCIDOL": {
    "halfLife": "Not well established (prodrug; converted to calcitriol)",
    "sideEffects": [
      "Hypercalcemia",
      "Nausea",
      "Vomiting",
      "Constipation",
      "Polyuria",
      "Fatigue",
      "Renal impairment"
    ],
    "interactions": [
      "Thiazides (hypercalcemia)",
      "Calcium supplements/vitamin D (hypercalcemia)",
      "Digoxin (hypercalcemia arrhythmia risk)"
    ],
    "monitor": [
      "Calcium/renal function",
      "Hypercalcemia symptoms"
    ],
    "importantInvestigations": [
      "Calcium/renal function"
    ]
  },
  "GELATIN (COLLAGEN) HYDROLYSATE + VITAMIN C": {
    "halfLife": "Not applicable (nutritional supplement)",
    "sideEffects": [
      "GI upset",
      "Nausea",
      "Diarrhea",
      "Constipation",
      "Allergic reaction"
    ],
    "interactions": [
      "No significant interactions with common drugs; separate from antacids/iron if GI effects"
    ],
    "monitor": [
      "GI symptoms",
      "Vitamin C status if indicated"
    ],
    "importantInvestigations": [
      "None routine"
    ]
  },
  "IVY LEAVES": {
    "halfLife": "Not well established (herbal extract)",
    "sideEffects": [
      "GI upset",
      "Nausea",
      "Diarrhea",
      "Allergic rash",
      "Dizziness"
    ],
    "interactions": [
      "No well-established interactions with common drugs; monitor GI/allergic reactions"
    ],
    "monitor": [
      "GI symptoms",
      "Allergic reactions"
    ],
    "importantInvestigations": [
      "None routine"
    ]
  },
  "METFORMIN HYDROCHLORIDE + VILDAGLIPTIN": {
    "halfLife": "Metformin ~6 h; vildagliptin ~2-3 h",
    "sideEffects": [
      "Diarrhea",
      "Nausea",
      "Headache",
      "Dizziness",
      "Hypoglycemia (with sulfonylurea/insulin)",
      "Nasopharyngitis"
    ],
    "interactions": [
      "Insulin/sulfonylureas (hypoglycemia)",
      "Iodinated contrast (metformin lactic acidosis risk)",
      "Strong CYP3A4 inhibitors (altered vildagliptin levels)"
    ],
    "monitor": [
      "Glucose/HbA1c",
      "Renal function",
      "GI symptoms"
    ],
    "importantInvestigations": [
      "eGFR/renal function",
      "Glucose/HbA1c"
    ]
  },
  "MILK FORMULA STAGE 2": {
    "halfLife": "Not applicable (food/product)",
    "sideEffects": [
      "Allergic reaction",
      "GI upset",
      "Constipation",
      "Diarrhea",
      "Spitting up",
      "Rash"
    ],
    "interactions": [
      "Not applicable; follow preparation and storage instructions",
      "Consult pediatrician if preterm, allergic, or intolerance is suspected"
    ],
    "monitor": [
      "Weight/growth",
      "GI symptoms",
      "Allergic reactions"
    ],
    "importantInvestigations": [
      "None routine",
      "Allergy evaluation if indicated"
    ]
  },
  "MULTIVITAMINS": {
    "halfLife": "Not applicable (nutritional supplement)",
    "sideEffects": [
      "Nausea",
      "Constipation",
      "Diarrhea",
      "Abdominal pain",
      "Headache",
      "Metallic taste",
      "Hypervitaminosis with chronic overuse"
    ],
    "interactions": [
      "Levothyroxine (absorption can be affected)",
      "Tetracycline/quinolone antibiotics (chelation)",
      "Iron/calcium/antacids (absorption interactions)"
    ],
    "monitor": [
      "GI symptoms/constipation",
      "Vitamin/mineral levels if long-term/high dose",
      "Neurologic symptoms (B12 deficiency)"
    ],
    "importantInvestigations": [
      "None routine",
      "Serum vitamin/mineral levels if indicated"
    ]
  },
  "NITAZOXANIDE": {
    "halfLife": "~3-6 hours (variable)",
    "sideEffects": [
      "Nausea",
      "Vomiting",
      "Abdominal pain",
      "Diarrhea",
      "Headache",
      "Yellow discoloration of urine/eyes"
    ],
    "interactions": [
      "Warfarin (monitor INR)",
      "Other hepatotoxic drugs (additive liver risk)"
    ],
    "monitor": [
      "GI symptoms",
      "Liver function if long-term"
    ],
    "importantInvestigations": [
      "Liver function if long-term",
      "None routine"
    ]
  },
  "CEPHRADINE": {
    "halfLife": "~1-2 hours",
    "sideEffects": [
      "Diarrhea",
      "Nausea",
      "Rash",
      "Pruritus",
      "Eosinophilia",
      "Leukopenia/thrombocytopenia"
    ],
    "interactions": [
      "Warfarin (monitor INR)",
      "Probenecid (decreased levels)",
      "Methotrexate (high-dose; monitor)"
    ],
    "monitor": [
      "Hypersensitivity/rash",
      "GI symptoms",
      "INR with warfarin",
      "Renal/hepatic function"
    ],
    "importantInvestigations": [
      "INR with warfarin",
      "Renal function",
      "CBC if indicated"
    ]
  },
  "OMEPRAZOLE + SODIUM BICARBONATE": {
    "halfLife": "Omeprazole ~0.5-1 h (plasma); sodium bicarbonate immediate",
    "sideEffects": [
      "Headache",
      "Diarrhea",
      "Nausea",
      "Abdominal pain",
      "Flatulence",
      "Constipation",
      "Vomiting"
    ],
    "interactions": [
      "Rilpivirine (contraindicated)",
      "Atazanavir/nelfinavir (avoid/monitor)",
      "Warfarin (monitor INR)",
      "Methotrexate (high-dose; monitor)"
    ],
    "monitor": [
      "Magnesium/calcium (long-term/high risk)",
      "INR with warfarin",
      "Methotrexate levels/toxicity (high-dose)",
      "CgA before testing"
    ],
    "importantInvestigations": [
      "Serum magnesium/calcium (long-term)",
      "INR (warfarin)",
      "Serum chromogranin A (before testing)"
    ]
  },
  "AMLODIPINE + OLMESARTAN + HYDROCHLOROTHIAZIDE": {
    "halfLife": "Amlodipine ~30-50 h; olmesartan ~13 h; HCTZ ~6-15 h",
    "sideEffects": [
      "Dizziness",
      "Hypotension",
      "Edema",
      "Hyperkalemia (olmesartan)",
      "Hyperuricemia/gout (HCTZ)",
      "Hyperglycemia",
      "Photosensitivity",
      "Fatigue"
    ],
    "interactions": [
      "NSAIDs (reduced effect/renal failure)",
      "Lithium (increased lithium levels)",
      "Potassium-sparing diuretics/ACEi/ARB (hyperkalemia)",
      "Other antihypertensives (additive hypotension)"
    ],
    "monitor": [
      "Blood pressure/heart rate",
      "Electrolytes (K/Na)",
      "Renal function",
      "Uric acid/glucose if indicated",
      "Edema"
    ],
    "importantInvestigations": [
      "BMP/K/Na/Cr",
      "Renal function",
      "Uric acid/glucose if indicated"
    ]
  },
  "APIXABAN": {
    "halfLife": "~12 hours",
    "sideEffects": [
      "Bleeding",
      "Nausea",
      "Diarrhea",
      "Abdominal pain",
      "Headache",
      "Dizziness",
      "Liver enzyme elevations"
    ],
    "interactions": [
      "Strong CYP3A4/P-gp inhibitors (increased levels; avoid/reduce)",
      "Strong CYP3A4/P-gp inducers (decreased efficacy)",
      "Antiplatelets/NSAIDs/SSRIs (bleeding)"
    ],
    "monitor": [
      "Bleeding signs",
      "Renal function (dose adjustment)",
      "Liver function"
    ],
    "importantInvestigations": [
      "Renal function (CrCl)",
      "Liver function tests",
      "CBC/platelets if bleeding"
    ]
  },
  "CANDESARTAN CILEXETIL": {
    "halfLife": "~9 hours (prodrug; active candesartan ~9 h)",
    "sideEffects": [
      "Dizziness",
      "Hypotension",
      "Hyperkalemia",
      "Headache",
      "Fatigue",
      "Angioedema (rare)"
    ],
    "interactions": [
      "Potassium supplements/K-sparing diuretics/ACEi (hyperkalemia)",
      "NSAIDs (reduced effect/renal failure)",
      "Lithium (increased levels)",
      "Aliskiren (avoid in diabetes/renal impairment)"
    ],
    "monitor": [
      "Blood pressure/K/renal function",
      "Angioedema"
    ],
    "importantInvestigations": [
      "BMP/K/Cr",
      "Blood pressure"
    ]
  },
  "CEFEPIME": {
    "halfLife": "~2 hours (prolonged in renal impairment)",
    "sideEffects": [
      "Diarrhea",
      "Nausea",
      "Rash",
      "Injection-site pain/phlebitis",
      "Eosinophilia",
      "Leukopenia",
      "Thrombocytopenia",
      "C. difficile",
      "Neurotoxicity (renal impairment)"
    ],
    "interactions": [
      "Warfarin (monitor INR)",
      "Probenecid (increased levels)",
      "Methotrexate (high-dose; monitor)"
    ],
    "monitor": [
      "Hypersensitivity/rash",
      "INR with warfarin",
      "Renal function",
      "Neuro symptoms"
    ],
    "importantInvestigations": [
      "INR with warfarin",
      "Renal function",
      "CBC if indicated"
    ]
  },
  "CETIRIZINE": {
    "halfLife": "~8-10 hours",
    "sideEffects": [
      "Drowsiness",
      "Fatigue",
      "Dry mouth",
      "Headache",
      "Nausea",
      "Pharyngitis"
    ],
    "interactions": [
      "Alcohol/CNS depressants (additive drowsiness)",
      "Rifampin (decreased exposure)"
    ],
    "monitor": [
      "Drowsiness/dizziness",
      "Dry mouth"
    ],
    "importantInvestigations": [
      "None routine"
    ]
  },
  "EMPAGLIFLOZIN": {
    "halfLife": "~12 hours",
    "sideEffects": [
      "Genital mycotic infections",
      "Urinary tract infection",
      "Polyuria/dehydration",
      "Hypotension",
      "Nausea",
      "Dyslipidemia (rare)",
      "Lactic acidosis (rare)"
    ],
    "interactions": [
      "Insulin/sulfonylureas (hypoglycemia)",
      "Diuretics (volume depletion)",
      "Iodinated contrast (renal/acidosis risk)",
      "Carbonic anhydrase inhibitors (acidosis risk)"
    ],
    "monitor": [
      "Glucose/HbA1c",
      "Renal function",
      "Volume status/UTI symptoms",
      "Potassium/renal function"
    ],
    "importantInvestigations": [
      "eGFR/renal function",
      "Glucose/HbA1c",
      "Ketones if symptoms"
    ]
  },
  "MINOXIDIL": {
    "halfLife": "~3-4 hours (active metabolite longer)",
    "sideEffects": [
      "Local irritation/itching/redness (topical)",
      "Unwanted facial hair (topical)",
      "Tachycardia/palpitations",
      "Dizziness",
      "Fluid retention/edema",
      "Hypotension (oral)"
    ],
    "interactions": [
      "Other vasodilators/antihypertensives (additive hypotension)",
      "Sympathomimetics (additive tachycardia)"
    ],
    "monitor": [
      "Blood pressure/heart rate",
      "Edema/fluid retention",
      "Local skin reaction"
    ],
    "importantInvestigations": [
      "Blood pressure/heart rate",
      "Edema assessment"
    ]
  },
  "VALSARTAN": {
    "halfLife": "~6 hours",
    "sideEffects": [
      "Dizziness",
      "Hypotension",
      "Hyperkalemia",
      "Headache",
      "Fatigue",
      "Angioedema (rare)"
    ],
    "interactions": [
      "Potassium supplements/K-sparing diuretics/ACEi (hyperkalemia)",
      "NSAIDs (reduced effect/renal failure)",
      "Lithium (increased levels)",
      "Aliskiren (avoid in diabetes/renal impairment)"
    ],
    "monitor": [
      "Blood pressure/K/renal function",
      "Angioedema"
    ],
    "importantInvestigations": [
      "BMP/K/Cr",
      "Blood pressure"
    ]
  },
  "BETAHISTINE": {
    "halfLife": "~3-4 hours",
    "sideEffects": [
      "GI upset",
      "Nausea",
      "Headache",
      "Dizziness",
      "Rash",
      "Insomnia"
    ],
    "interactions": [
      "Antihistamines (reduced effect)",
      "Other vestibular/dizziness drugs (additive symptoms)"
    ],
    "monitor": [
      "GI symptoms",
      "Dizziness/orthostasis",
      "Allergic reactions"
    ],
    "importantInvestigations": [
      "None routine"
    ]
  },
  "CEFUROXIME": {
    "halfLife": "~1-1.5 hours (prolonged in renal impairment)",
    "sideEffects": [
      "Diarrhea",
      "Nausea",
      "Rash",
      "Injection-site pain/phlebitis",
      "Eosinophilia",
      "Leukopenia",
      "C. difficile"
    ],
    "interactions": [
      "Warfarin (monitor INR)",
      "Probenecid (decreased levels)",
      "Methotrexate (high-dose; monitor)"
    ],
    "monitor": [
      "Hypersensitivity/rash",
      "INR with warfarin",
      "Renal/hepatic function"
    ],
    "importantInvestigations": [
      "INR with warfarin",
      "Renal function",
      "CBC if indicated"
    ]
  },
  "FAMOTIDINE": {
    "halfLife": "~2.5-3 hours",
    "sideEffects": [
      "Headache",
      "Dizziness",
      "Constipation",
      "Diarrhea",
      "Nausea",
      "Rash",
      "Confusion (elderly/renal impairment)"
    ],
    "interactions": [
      "Drugs requiring gastric acid (ketoconazole/itraconazole/atazanavir) (reduced absorption)",
      "Other H2 blockers? (avoid duplicate therapy)"
    ],
    "monitor": [
      "GI symptoms",
      "Headache/dizziness",
      "Renal function if high-dose/elderly"
    ],
    "importantInvestigations": [
      "None routine",
      "Liver/renal function if indicated"
    ]
  },
  "LORATADINE": {
    "halfLife": "~8-10 hours (active metabolite longer)",
    "sideEffects": [
      "Drowsiness",
      "Fatigue",
      "Dry mouth",
      "Headache",
      "Nausea",
      "Pharyngitis"
    ],
    "interactions": [
      "Alcohol/CNS depressants (additive drowsiness)",
      "Rifampin (decreased exposure)"
    ],
    "monitor": [
      "Drowsiness/dizziness",
      "Dry mouth"
    ],
    "importantInvestigations": [
      "None routine"
    ]
  },
  "NIFUROXAZIDE": {
    "halfLife": "~3-4 hours (variable)",
    "sideEffects": [
      "Nausea",
      "Vomiting",
      "Abdominal pain",
      "Diarrhea",
      "Headache",
      "Rash",
      "Allergic reactions"
    ],
    "interactions": [
      "No significant interactions with common drugs; monitor GI/allergic reactions"
    ],
    "monitor": [
      "GI symptoms",
      "Allergic reactions",
      "Liver function if long-term"
    ],
    "importantInvestigations": [
      "None routine",
      "Liver function if long-term"
    ]
  },
  "OFLOXACIN": {
    "halfLife": "~5-8 hours",
    "sideEffects": [
      "Nausea",
      "Diarrhea",
      "Abdominal pain",
      "Headache",
      "Dizziness",
      "Rash",
      "QT prolongation",
      "Tendon disorders",
      "CNS effects"
    ],
    "interactions": [
      "Antacids/multivalent cations (separate dosing)",
      "Warfarin (monitor INR)",
      "NSAIDs (seizure risk)",
      "Other QT-prolonging drugs"
    ],
    "monitor": [
      "ECG/QTc if risk factors",
      "Tendon/CNS symptoms",
      "INR with warfarin"
    ],
    "importantInvestigations": [
      "ECG/QTc if risk factors",
      "INR (warfarin)",
      "Renal function"
    ]
  },
  "RIFAXIMIN": {
    "halfLife": "Not well established (largely non-absorbed; minimal systemic half-life)",
    "sideEffects": [
      "Nausea",
      "Vomiting",
      "Abdominal pain",
      "Diarrhea",
      "Flatulence",
      "Rash",
      "Allergic reactions"
    ],
    "interactions": [
      "No significant systemic interactions (largely non-absorbed); monitor GI/allergic reactions"
    ],
    "monitor": [
      "GI symptoms",
      "Allergic reactions"
    ],
    "importantInvestigations": [
      "None routine"
    ]
  },
  "CEFIXIME": {
    "halfLife": "~3-6 hours (prolonged in renal impairment)",
    "sideEffects": [
      "Diarrhea",
      "Nausea",
      "Rash",
      "Headache",
      "Eosinophilia",
      "Leukopenia",
      "C. difficile"
    ],
    "interactions": [
      "Warfarin (monitor INR)",
      "Probenecid (decreased levels)",
      "Methotrexate (high-dose; monitor)"
    ],
    "monitor": [
      "Hypersensitivity/rash",
      "INR with warfarin",
      "Renal/hepatic function"
    ],
    "importantInvestigations": [
      "INR with warfarin",
      "Renal function",
      "CBC if indicated"
    ]
  },
  "DAPAGLIFLOZIN": {
    "halfLife": "~12-13 hours",
    "sideEffects": [
      "Genital mycotic infections",
      "Urinary tract infection",
      "Polyuria/dehydration",
      "Hypotension",
      "Nausea",
      "Dyslipidemia (rare)",
      "Lactic acidosis (rare)"
    ],
    "interactions": [
      "Insulin/sulfonylureas (hypoglycemia)",
      "Diuretics (volume depletion)",
      "Iodinated contrast (renal/acidosis risk)",
      "Carbonic anhydrase inhibitors (acidosis risk)"
    ],
    "monitor": [
      "Glucose/HbA1c",
      "Renal function",
      "Volume status/UTI symptoms",
      "Potassium/renal function"
    ],
    "importantInvestigations": [
      "eGFR/renal function",
      "Glucose/HbA1c",
      "Ketones if symptoms"
    ]
  },
  "IMMUNOGLOBULIN": {
    "halfLife": "~21-24 days (IgG; varies)",
    "sideEffects": [
      "Headache",
      "Fever",
      "Fatigue",
      "Nausea",
      "Vomiting",
      "Rash",
      "Anaphylaxis (rare)",
      "Renal dysfunction (high-dose/hemoconcentration)"
    ],
    "interactions": [
      "Live vaccines (reduced response)",
      "Other immunoglobulin/plasma products (monitor)"
    ],
    "monitor": [
      "Blood pressure/heart rate",
      "Renal function",
      "Infusion reactions",
      "Blood viscosity (high-dose)"
    ],
    "importantInvestigations": [
      "Renal function",
      "CBC/platelets if indicated"
    ]
  },
  "LORNOXICAM": {
    "halfLife": "~3-4 hours",
    "sideEffects": [
      "Abdominal pain",
      "Nausea",
      "Dyspepsia",
      "Diarrhea",
      "Headache",
      "Dizziness",
      "Edema",
      "Rash",
      "GI bleeding/ulcer"
    ],
    "interactions": [
      "Anticoagulants/antiplatelets (bleeding)",
      "SSRIs/SNRIs (bleeding)",
      "ACE inhibitors/ARBs/diuretics (renal failure)",
      "Lithium (increased levels)",
      "Methotrexate (increased toxicity)"
    ],
    "monitor": [
      "Blood pressure",
      "Renal function",
      "GI symptoms",
      "Liver function",
      "Edema/heart failure"
    ],
    "importantInvestigations": [
      "Renal function",
      "Liver function tests",
      "CBC/bleeding if indicated"
    ]
  },
  "MANNITOL": {
    "halfLife": "~2-3 hours (renal clearance; variable)",
    "sideEffects": [
      "Dehydration/thirst",
      "Nausea",
      "Vomiting",
      "Headache",
      "Back pain",
      "Chills",
      "Electrolyte imbalance",
      "Renal impairment (high-dose/osmotic)"
    ],
    "interactions": [
      "Drugs affecting renal function/electrolytes (monitor)",
      "Other osmotically active products (additive effects)"
    ],
    "monitor": [
      "Renal function",
      "Electrolytes",
      "Fluid balance/weight",
      "Blood pressure"
    ],
    "importantInvestigations": [
      "BMP/K/Na/Cr/osmolality",
      "Renal function"
    ]
  },
  "MIROGABALIN": {
    "halfLife": "~1.5-2 hours (variable)",
    "sideEffects": [
      "Dizziness",
      "Somnolence",
      "Fatigue",
      "Headache",
      "Ataxia",
      "Visual disturbance",
      "Weight gain"
    ],
    "interactions": [
      "CNS depressants/alcohol (additive sedation)",
      "Other anticonvulsants (additive dizziness)",
      "CYP3A4 inhibitors (increased levels)"
    ],
    "monitor": [
      "Dizziness/sedation",
      "Gait/ataxia",
      "Weight",
      "Mood/suicidal symptoms"
    ],
    "importantInvestigations": [
      "None routine"
    ]
  },
  "TRAMADOL": {
    "halfLife": "~6 hours (active metabolite longer)",
    "sideEffects": [
      "Nausea",
      "Dizziness",
      "Drowsiness",
      "Constipation",
      "Headache",
      "Sweating",
      "Serotonin syndrome",
      "Seizures (risk)",
      "Respiratory depression (high dose)"
    ],
    "interactions": [
      "SSRIs/SNRIs/MAOIs/triptans (serotonin syndrome)",
      "Benzodiazepines/CNS depressants (additive sedation/respiratory depression)",
      "NSAIDs/anticoagulants (bleeding/INR effects)"
    ],
    "monitor": [
      "CNS/respiratory depression",
      "Seizure risk",
      "Serotonin symptoms",
      "GI/constipation"
    ],
    "importantInvestigations": [
      "None routine",
      "ECG/renal function if indicated"
    ]
  },
  "CARVEDILOL": {
    "halfLife": "~7-10 hours (active metabolites longer)",
    "sideEffects": [
      "Fatigue",
      "Dizziness",
      "Bradycardia",
      "Hypotension",
      "Orthostasis",
      "Cold extremities",
      "Fluid retention/edema",
      "Shortness of breath"
    ],
    "interactions": [
      "Other beta-blockers/antihypertensives (additive effects)",
      "Calcium channel blockers (bradycardia/hypotension)",
      "Digoxin (bradycardia)",
      "CYP2D6 inhibitors (increased levels)"
    ],
    "monitor": [
      "Heart rate/blood pressure",
      "Bradycardia/hypotension/orthostasis",
      "Respiratory status",
      "Edema"
    ],
    "importantInvestigations": [
      "Heart rate/blood pressure",
      "ECG if indicated"
    ]
  },
  "CILOSTAZOL": {
    "halfLife": "~11-13 hours (active metabolite longer)",
    "sideEffects": [
      "Headache",
      "Diarrhea",
      "Rash",
      "Palpitations",
      "Tachycardia",
      "Edema",
      "Bleeding risk (platelet inhibition)",
      "Liver enzyme elevations"
    ],
    "interactions": [
      "Anticoagulants/antiplatelets (bleeding)",
      "Other antiplatelets/NSAIDs (bleeding)",
      "CYP2C19 inhibitors (increased levels)"
    ],
    "monitor": [
      "Bleeding signs",
      "Heart rate/palpitations",
      "Liver function",
      "Edema"
    ],
    "importantInvestigations": [
      "CBC/platelets if bleeding",
      "Liver function tests",
      "ECG if palpitations"
    ]
  },
  "CLOTRIMAZOLE": {
    "halfLife": "~24 hours (oral/IV; topical negligible)",
    "sideEffects": [
      "Local irritation/itching/redness (topical)",
      "Nausea",
      "Abdominal pain",
      "Rash",
      "Headache",
      "Liver enzyme elevations (oral/IV)"
    ],
    "interactions": [
      "Warfarin (monitor INR)",
      "CYP2C9/3A4 substrates (increased levels; statins, sildenafil, tacrolimus)",
      "Other hepatotoxic drugs (additive liver risk)"
    ],
    "monitor": [
      "Local skin reaction",
      "Liver function (oral/IV)",
      "INR with warfarin"
    ],
    "importantInvestigations": [
      "Liver function tests (oral/IV)",
      "INR (warfarin)"
    ]
  },
  "FUROSEMIDE": {
    "halfLife": "~1.5-2 hours (effect longer; variable in renal impairment)",
    "sideEffects": [
      "Dehydration",
      "Thirst",
      "Dizziness",
      "Hypotension",
      "Electrolyte imbalance (hypokalemia/hyponatremia/hypomagnesemia)",
      "Hyperglycemia",
      "Hyperuricemia",
      "Ototoxicity (high-dose/rapid IV)",
      "Rash"
    ],
    "interactions": [
      "Other diuretics/antihypertensives (additive hypotension/electrolytes)",
      "Lithium (increased lithium levels)",
      "NSAIDs (reduced effect/renal failure)",
      "Aminoglycosides/ototoxic drugs (ototoxicity)",
      "Corticosteroids (electrolyte effects)"
    ],
    "monitor": [
      "Blood pressure",
      "Electrolytes/K/Na/Mg",
      "Renal function",
      "Volume/weight",
      "Hearing/ototoxicity if high-dose"
    ],
    "importantInvestigations": [
      "BMP/K/Na/Mg/Cr",
      "Blood pressure/weight"
    ]
  },
  "MOMETASONE FUROATE": {
    "halfLife": "Not well established (topical; depot effect)",
    "sideEffects": [
      "Local irritation",
      "Burning",
      "Dryness",
      "Acne",
      "Folliculitis",
      "Allergic contact dermatitis"
    ],
    "interactions": [
      "No significant systemic interactions with topical use; avoid occlusive dressings/broken skin"
    ],
    "monitor": [
      "Local skin reaction"
    ],
    "importantInvestigations": [
      "None routine"
    ]
  },
  "TORSEMIDE": {
    "halfLife": "~3-4 hours",
    "sideEffects": [
      "Dehydration",
      "Dizziness",
      "Hypotension",
      "Electrolyte imbalance",
      "Hyperglycemia",
      "Hyperuricemia",
      "Ototoxicity (high-dose)",
      "Rash"
    ],
    "interactions": [
      "Other diuretics/antihypertensives (additive effects)",
      "Lithium (increased lithium levels)",
      "NSAIDs (reduced effect/renal failure)",
      "Aminoglycosides/ototoxic drugs (ototoxicity)"
    ],
    "monitor": [
      "Blood pressure",
      "Electrolytes/K/Na/Mg",
      "Renal function",
      "Volume/weight",
      "Hearing/ototoxicity if high-dose"
    ],
    "importantInvestigations": [
      "BMP/K/Na/Mg/Cr",
      "Blood pressure/weight"
    ]
  },
  "VITAMIN K1": {
    "halfLife": "~1-2 hours (variable)",
    "sideEffects": [
      "Injection-site pain/swelling",
      "Rash",
      "Flushing",
      "Rare anaphylaxis"
    ],
    "interactions": [
      "Warfarin (antagonizes effect; monitor INR)",
      "Other anticoagulants (monitor bleeding)"
    ],
    "monitor": [
      "INR with warfarin",
      "Bleeding signs"
    ],
    "importantInvestigations": [
      "INR (warfarin)"
    ]
  },
  "AMIKACIN": {
    "halfLife": "~2-3 hours (prolonged in renal impairment)",
    "sideEffects": [
      "Nephrotoxicity",
      "Ototoxicity (vestibular/auditory)",
      "Neuromuscular blockade",
      "Rash",
      "Nausea",
      "Agranulocytosis"
    ],
    "interactions": [
      "Neuromuscular blocking agents (prolonged blockade)",
      "Other nephro/ototoxic drugs (diuretics, vancomycin) (additive)",
      "Anticoagulants (bleeding)"
    ],
    "monitor": [
      "Renal function",
      "Audiometry/vestibular symptoms",
      "Serum levels (if therapeutic monitoring)",
      "Neuromuscular function"
    ],
    "importantInvestigations": [
      "Serum amikacin levels/trough",
      "Renal function (BUN/creatinine)",
      "CBC/platelets"
    ]
  },
  "BUDESONIDE": {
    "halfLife": "~2-3 hours (inhaled/oral; variable)",
    "sideEffects": [
      "Oral candidiasis",
      "Throat irritation",
      "Easy bruising",
      "Dysphoria",
      "Hyperactivity (children)",
      "Adrenal suppression (long-term/high-dose)"
    ],
    "interactions": [
      "CYP3A4 inhibitors (increased levels)",
      "Other corticosteroids (additive effects)",
      "Live vaccines (avoid)"
    ],
    "monitor": [
      "Oral candidiasis",
      "Adrenal symptoms",
      "Growth (children)",
      "Blood glucose"
    ],
    "importantInvestigations": [
      "Blood glucose",
      "Adrenal function if long-term",
      "Growth assessment (children)"
    ]
  },
  "CLOPIDOGREL": {
    "halfLife": "~6 hours (prodrug; active metabolite longer)",
    "sideEffects": [
      "Bleeding",
      "Bruising",
      "Nosebleeds",
      "GI bleeding",
      "Rash",
      "Neutropenia",
      "TTP/HUS (rare)"
    ],
    "interactions": [
      "Omeprazole/esomeprazole (reduced activation)",
      "NSAIDs/anticoagulants (bleeding)",
      "CYP2C19 inhibitors (reduced activation)",
      "SSRIs (bleeding)"
    ],
    "monitor": [
      "Bleeding signs",
      "CBC",
      "GI symptoms"
    ],
    "importantInvestigations": [
      "CBC/platelets",
      "Bleeding/INR if indicated"
    ]
  },
  "RIBAVIRIN": {
    "halfLife": "~1-2 hours (cellular retention longer)",
    "sideEffects": [
      "Anemia",
      "Fatigue",
      "Headache",
      "Nausea",
      "Cough",
      "Rash",
      "Teratogenic (pregnancy)"
    ],
    "interactions": [
      "Other drugs causing anemia (additive)",
      "Rifampin (altered levels)"
    ],
    "monitor": [
      "Hemoglobin/ANC",
      "Pulmonary symptoms",
      "Pregnancy testing/contraception"
    ],
    "importantInvestigations": [
      "CBC/hemoglobin",
      "Pregnancy test",
      "Liver function tests"
    ]
  },
  "THIOTIC ACID(ALPHA LIPOIC ACID)": {
    "halfLife": "~30 minutes (variable)",
    "sideEffects": [
      "Nausea",
      "GI upset",
      "Rash",
      "Hypoglycemia (with diabetes medications)",
      "Insulin autoimmune syndrome (rare)"
    ],
    "interactions": [
      "Diabetes medications (hypoglycemia)",
      "Other antioxidants (unknown/additive)"
    ],
    "monitor": [
      "GI symptoms",
      "Blood glucose",
      "Allergic reactions"
    ],
    "importantInvestigations": [
      "Blood glucose",
      "None routine"
    ]
  },
  "ACETYLSALICYLIC ACID": {
    "halfLife": "~15-20 minutes (salicylate longer)",
    "sideEffects": [
      "GI irritation/bleeding",
      "Ulcer",
      "Tinnitus",
      "Rash",
      "Allergy/anaphylaxis",
      "Bleeding"
    ],
    "interactions": [
      "Anticoagulants/antiplatelets/SSRIs (bleeding)",
      "Methotrexate (reduced clearance)",
      "Other NSAIDs (GI/antiplatelet)",
      "Alcohol (GI irritation)"
    ],
    "monitor": [
      "GI symptoms/bleeding",
      "Tinnitus",
      "INR if on warfarin"
    ],
    "importantInvestigations": [
      "CBC/bleeding",
      "Renal function",
      "Liver function tests"
    ]
  },
  "AMBROXOL": {
    "halfLife": "~5-10 hours (variable)",
    "sideEffects": [
      "Nausea",
      "Stomach upset",
      "Diarrhea",
      "Rash",
      "Drowsiness (rare)"
    ],
    "interactions": [
      "No significant interactions with common drugs; monitor GI/allergic reactions"
    ],
    "monitor": [
      "GI symptoms",
      "Respiratory/sputum"
    ],
    "importantInvestigations": [
      "None routine"
    ]
  },
  "AMLODIPINE + PERINDOPRIL": {
    "halfLife": "Amlodipine ~30-50 h; perindopril ~3-10 h (active metabolite longer)",
    "sideEffects": [
      "Dizziness",
      "Hypotension",
      "Edema",
      "Dry cough (perindopril)",
      "Hyperkalemia",
      "Fatigue"
    ],
    "interactions": [
      "NSAIDs (reduced effect/renal failure)",
      "Potassium supplements/K-sparing diuretics (hyperkalemia)",
      "Lithium (increased levels)",
      "Other antihypertensives (additive hypotension)"
    ],
    "monitor": [
      "Blood pressure",
      "Potassium/renal function",
      "Cough",
      "Edema"
    ],
    "importantInvestigations": [
      "BMP/K/Cr",
      "Blood pressure"
    ]
  },
  "IRBESARTAN": {
    "halfLife": "~9-11 hours",
    "sideEffects": [
      "Dizziness",
      "Hypotension",
      "Hyperkalemia",
      "Headache",
      "Fatigue",
      "Angioedema (rare)"
    ],
    "interactions": [
      "Potassium supplements/K-sparing diuretics/ACEi (hyperkalemia)",
      "NSAIDs (reduced effect/renal failure)",
      "Lithium (increased levels)",
      "Aliskiren (avoid in diabetes/renal impairment)"
    ],
    "monitor": [
      "Blood pressure/K/renal function",
      "Angioedema"
    ],
    "importantInvestigations": [
      "BMP/K/Cr",
      "Blood pressure"
    ]
  },
  "KETOTIFEN": {
    "halfLife": "~10-14 hours (variable)",
    "sideEffects": [
      "Drowsiness",
      "Dry mouth",
      "Dizziness",
      "Headache",
      "Nausea",
      "Blurred vision"
    ],
    "interactions": [
      "Alcohol/CNS depressants (additive drowsiness)",
      "Other antihistamines (additive effects)"
    ],
    "monitor": [
      "Drowsiness/dizziness",
      "Dry mouth"
    ],
    "importantInvestigations": [
      "None routine"
    ]
  },
  "LACOSAMIDE": {
    "halfLife": "~8-12 hours",
    "sideEffects": [
      "Dizziness",
      "Somnolence",
      "Ataxia",
      "Headache",
      "Nausea",
      "PR interval prolongation",
      "Suicidal thoughts"
    ],
    "interactions": [
      "CNS depressants (additive sedation)",
      "Other antiepileptics (additive dizziness)",
      "Drugs prolonging PR interval"
    ],
    "monitor": [
      "Dizziness/sedation",
      "Gait/ataxia",
      "Cardiac/PR interval",
      "Mood"
    ],
    "importantInvestigations": [
      "ECG/PR if risk factors",
      "Clinical assessment"
    ]
  },
  "MILK FORMULA STAGE 3": {
    "halfLife": "Not applicable (food/product)",
    "sideEffects": [
      "Allergic reaction",
      "GI upset",
      "Constipation",
      "Diarrhea",
      "Spitting up",
      "Rash"
    ],
    "interactions": [
      "Not applicable; follow preparation and storage instructions",
      "Consult pediatrician if preterm, allergic, or intolerance is suspected"
    ],
    "monitor": [
      "Weight/growth",
      "GI symptoms",
      "Allergic reactions"
    ],
    "importantInvestigations": [
      "None routine",
      "Allergy evaluation if indicated"
    ]
  },
  "REPAGLINIDE": {
    "halfLife": "~1 hour",
    "sideEffects": [
      "Hypoglycemia",
      "Weight gain",
      "Nausea",
      "Dizziness",
      "Headache"
    ],
    "interactions": [
      "CYP2C8/3A4 inhibitors (increased hypoglycemia)",
      "CYP2C8 inducers (decreased exposure)",
      "Other hypoglycemics (hypoglycemia)"
    ],
    "monitor": [
      "Blood glucose/hypoglycemia",
      "Weight"
    ],
    "importantInvestigations": [
      "Blood glucose/HbA1c",
      "Renal/hepatic function if indicated"
    ]
  },
  "SOOTHING TOPICAL": {
    "halfLife": "Not applicable (topical)",
    "sideEffects": [
      "Local irritation",
      "Dryness",
      "Redness",
      "Burning/itching",
      "Allergic contact dermatitis"
    ],
    "interactions": [
      "No significant systemic interactions; avoid occlusive dressings on broken skin"
    ],
    "monitor": [
      "Local skin reaction"
    ],
    "importantInvestigations": [
      "None routine; patch test if allergic"
    ]
  },
  "SUCRALOSE": {
    "halfLife": "Not applicable (sweetener; poorly absorbed)",
    "sideEffects": [
      "Bloating",
      "Diarrhea (high-dose)",
      "Allergic reaction (rare)"
    ],
    "interactions": [
      "No significant interactions with common drugs"
    ],
    "monitor": [
      "GI symptoms"
    ],
    "importantInvestigations": [
      "None routine"
    ]
  },
  "ZINC": {
    "halfLife": "Not applicable (mineral; physiologic)",
    "sideEffects": [
      "Nausea",
      "Vomiting",
      "Abdominal pain",
      "Metallic taste",
      "Headache",
      "Copper deficiency (long-term high-dose)"
    ],
    "interactions": [
      "Tetracycline/quinolone antibiotics (chelation)",
      "Calcium/iron/antacids (absorption interactions)"
    ],
    "monitor": [
      "GI symptoms",
      "Copper levels if long-term high-dose"
    ],
    "importantInvestigations": [
      "Copper/CBC if deficiency",
      "None routine"
    ]
  },
  "CEFOPERAZONE": {
    "halfLife": "~1-2 hours (prolonged in renal impairment)",
    "sideEffects": [
      "Diarrhea",
      "Nausea",
      "Rash",
      "Injection-site pain/phlebitis",
      "Eosinophilia",
      "Leukopenia",
      "C. difficile",
      "Hypoprothrombinemia/bleeding"
    ],
    "interactions": [
      "Warfarin (INR/bleeding)",
      "Probenecid (increased levels)",
      "Methotrexate (high-dose; monitor)"
    ],
    "monitor": [
      "INR/bleeding",
      "Hypersensitivity/rash",
      "Renal/hepatic function",
      "Injection-site reactions"
    ],
    "importantInvestigations": [
      "INR with warfarin",
      "Renal/hepatic function",
      "CBC if indicated"
    ]
  },
  "COD LIVER OIL": {
    "halfLife": "Not applicable (oil/supplement)",
    "sideEffects": [
      "GI upset",
      "Fishy aftertaste",
      "Nausea",
      "Diarrhea",
      "Bleeding risk (high-dose)",
      "Allergic reactions"
    ],
    "interactions": [
      "Anticoagulants/antiplatelets (bleeding risk at high-dose)",
      "Vitamin A/D supplements (additive hypervitaminosis risk)"
    ],
    "monitor": [
      "GI symptoms",
      "Bleeding signs",
      "Vitamin A/D levels if high-dose"
    ],
    "importantInvestigations": [
      "None routine",
      "Vitamin A/D if high-dose"
    ]
  },
  "LOSARTAN POTASSIUM": {
    "halfLife": "~6-9 hours (active metabolite longer)",
    "sideEffects": [
      "Dizziness",
      "Hypotension",
      "Hyperkalemia",
      "Headache",
      "Fatigue",
      "Angioedema (rare)"
    ],
    "interactions": [
      "Potassium supplements/K-sparing diuretics/ACEi (hyperkalemia)",
      "NSAIDs (reduced effect/renal failure)",
      "Lithium (increased levels)",
      "Aliskiren (avoid in diabetes/renal impairment)"
    ],
    "monitor": [
      "Blood pressure/K/renal function",
      "Angioedema"
    ],
    "importantInvestigations": [
      "BMP/K/Cr",
      "Blood pressure"
    ]
  },
  "METOCLOPRAMIDE": {
    "halfLife": "~4-6 hours",
    "sideEffects": [
      "Drowsiness",
      "Restlessness/akathisia",
      "Diarrhea",
      "Headache",
      "Fatigue",
      "EPS/tardive dyskinesia (long-term)",
      "Hyperprolactinemia"
    ],
    "interactions": [
      "Antipsychotics/antidepressants (EPS/serotonin effects)",
      "Anticholinergics (reduced effect)",
      "Alcohol/CNS depressants (additive sedation)",
      "CYP2D6 inhibitors (increased levels)"
    ],
    "monitor": [
      "EPS/akathisia",
      "Sedation",
      "GI symptoms",
      "Prolactin symptoms"
    ],
    "importantInvestigations": [
      "None routine",
      "ECG if cardiac symptoms"
    ]
  },
  "PROGESTERONE": {
    "halfLife": "~20-30 minutes (hepatic; metabolites longer)",
    "sideEffects": [
      "Drowsiness/dizziness",
      "Nausea",
      "Breast tenderness",
      "Bloating",
      "Mood changes",
      "Breakthrough bleeding"
    ],
    "interactions": [
      "CYP3A4 inducers (decreased levels)",
      "CYP3A4 inhibitors (increased levels)",
      "Other hormonal therapies (monitor)"
    ],
    "monitor": [
      "Sedation",
      "Bleeding/breast symptoms",
      "Pregnancy status"
    ],
    "importantInvestigations": [
      "None routine",
      "Hormone levels if indicated"
    ]
  },
  "VITAMIN C + ZINC": {
    "halfLife": "Not applicable (vitamin/mineral)",
    "sideEffects": [
      "GI upset",
      "Nausea",
      "Diarrhea",
      "Constipation",
      "Metallic taste",
      "Headache"
    ],
    "interactions": [
      "Tetracycline/quinolone antibiotics (chelation)",
      "Iron/calcium/antacids (absorption interactions)",
      "Vitamin C may increase iron absorption"
    ],
    "monitor": [
      "GI symptoms",
      "Iron/copper status if indicated"
    ],
    "importantInvestigations": [
      "None routine",
      "Iron/copper levels if indicated"
    ]
  },
  "ATORVASTATIN + EZETIMIBE": {
    "halfLife": "Atorvastatin ~14 h (active ~2 h); ezetimibe ~22 h",
    "sideEffects": [
      "Headache",
      "Myalgia",
      "Nausea",
      "Diarrhea",
      "AST/ALT elevations",
      "Muscle pain/weakness",
      "Rhabdomyolysis (rare)"
    ],
    "interactions": [
      "Cyclosporine/gemfibrozil (increased myopathy risk)",
      "Warfarin (monitor INR)",
      "Fibrates/niacin (myopathy risk)",
      "CYP3A4 inhibitors (increased atorvastatin exposure)"
    ],
    "monitor": [
      "CK/myopathy symptoms",
      "Liver function tests",
      "INR with warfarin",
      "Lipid panel"
    ],
    "importantInvestigations": [
      "Creatine kinase (if myopathy)",
      "Liver function tests",
      "INR (warfarin)"
    ]
  },
  "CHLORAMPHENICOL": {
    "halfLife": "~3-6 hours (dose-dependent)",
    "sideEffects": [
      "Bone marrow suppression",
      "Aplastic anemia (rare)",
      "Gray baby syndrome (neonates)",
      "Nausea",
      "Diarrhea",
      "Rash",
      "Allergic reactions"
    ],
    "interactions": [
      "Other bone marrow suppressants (additive)",
      "Warfarin (INR effects)",
      "Mycophenolate (altered levels)"
    ],
    "monitor": [
      "CBC/differential",
      "Signs of marrow suppression",
      "Hypersensitivity/rash"
    ],
    "importantInvestigations": [
      "CBC/differential",
      "Liver function tests"
    ]
  },
  "THIOCTIC ACID(ALPHA LIPOIC ACID)": {
    "halfLife": "~30 minutes (variable)",
    "sideEffects": [
      "Nausea",
      "GI upset",
      "Rash",
      "Hypoglycemia (with diabetes medications)",
      "Insulin autoimmune syndrome (rare)"
    ],
    "interactions": [
      "Diabetes medications (hypoglycemia)",
      "Other antioxidants (unknown/additive)"
    ],
    "monitor": [
      "GI symptoms",
      "Blood glucose",
      "Allergic reactions"
    ],
    "importantInvestigations": [
      "Blood glucose",
      "None routine"
    ]
  },
  "EZETIMIBE + ROSUVASTATIN": {
    "halfLife": "Ezetimibe ~22 h; rosuvastatin ~19 h (active metabolites; variable)",
    "sideEffects": [
      "Headache",
      "Myalgia",
      "Muscle pain/weakness",
      "Nausea",
      "Diarrhea",
      "AST/ALT elevations",
      "Rhabdomyolysis (rare)"
    ],
    "interactions": [
      "Fibrates/niacin/cyclosporine (increased myopathy risk)",
      "Warfarin (monitor INR)",
      "CYP3A4 inhibitors (increased rosuvastatin exposure)"
    ],
    "monitor": [
      "CK/myopathy symptoms",
      "Liver function tests",
      "INR with warfarin",
      "Lipid panel"
    ],
    "importantInvestigations": [
      "Creatine kinase (if myopathy)",
      "Liver function tests",
      "INR (warfarin)"
    ]
  },
  "GINKGO BILOBA": {
    "halfLife": "~4-6 hours (extract; variable)",
    "sideEffects": [
      "Headache",
      "Dizziness",
      "GI upset",
      "Palpitations",
      "Rash",
      "Bleeding risk (high-dose/with anticoagulants)",
      "Seizures (rare)"
    ],
    "interactions": [
      "Anticoagulants/antiplatelets (bleeding)",
      "CYP inducers/inhibitors (variable effects)",
      "Anticonvulsants (monitor efficacy)"
    ],
    "monitor": [
      "Bleeding/bruising",
      "GI symptoms",
      "Seizure threshold if risk",
      "Headache/dizziness"
    ],
    "importantInvestigations": [
      "INR/bleeding if anticoagulated",
      "None routine"
    ]
  },
  "GLIBENCLAMIDE(GLYBURIDE) + METFORMIN": {
    "halfLife": "Glibenclamide ~1-2 h (active metabolite longer); metformin ~6 h (renal)",
    "sideEffects": [
      "Hypoglycemia",
      "Weight gain",
      "Nausea",
      "Diarrhea",
      "Metallic taste",
      "Lactic acidosis (rare, metformin)",
      "Vitamin B12 deficiency (long-term metformin)"
    ],
    "interactions": [
      "Other hypoglycemics (hypoglycemia)",
      "Corticosteroids/thiazides/thyroid (hyperglycemia)",
      "CYP2C9 inhibitors (increased glibenclamide levels)",
      "Contrast/renal impairment (metformin lactic acidosis risk)"
    ],
    "monitor": [
      "Blood glucose/hypoglycemia",
      "Renal function",
      "Vitamin B12 if long-term",
      "Weight"
    ],
    "importantInvestigations": [
      "Blood glucose/HbA1c",
      "Renal function",
      "Vitamin B12 if indicated"
    ]
  },
  "HYDROCHLOROTHIAZIDE + IRBESARTAN": {
    "halfLife": "HCTZ ~6-15 h; irbesartan ~9-11 h",
    "sideEffects": [
      "Dizziness",
      "Hypotension",
      "Hyperkalemia (irbesartan) / hypokalemia (HCTZ)",
      "Hyperglycemia",
      "Hyperuricemia",
      "Photosensitivity",
      "Fatigue"
    ],
    "interactions": [
      "NSAIDs (reduced effect/renal failure)",
      "Lithium (increased lithium levels)",
      "Potassium supplements/K-sparing diuretics/ACEi (hyperkalemia)",
      "Other antihypertensives (additive hypotension)"
    ],
    "monitor": [
      "Blood pressure",
      "Electrolytes/K/Na",
      "Renal function",
      "Glucose/uric acid"
    ],
    "importantInvestigations": [
      "BMP/K/Na/Cr",
      "Blood pressure",
      "Glucose/uric acid if indicated"
    ]
  },
  "L-CARNITINE": {
    "halfLife": "~1 hour (variable)",
    "sideEffects": [
      "Nausea",
      "Vomiting",
      "Stomach upset",
      "Diarrhea",
      "Fishy odor (oral)",
      "Abdominal cramps"
    ],
    "interactions": [
      "No significant interactions with common drugs",
      "Warfarin (monitor INR if reported)"
    ],
    "monitor": [
      "GI symptoms",
      "Warfarin/INR if applicable"
    ],
    "importantInvestigations": [
      "None routine",
      "Carnitine levels if indicated"
    ]
  },
  "VITAMIN D3 + VITAMIN K2": {
    "halfLife": "Cholecalciferol 2-3 weeks (25-OH-D); K2 ~1-2 h (variable)",
    "sideEffects": [
      "Hypercalcemia (excess D)",
      "Nausea",
      "Constipation",
      "Polyuria",
      "Weakness"
    ],
    "interactions": [
      "Thiazide diuretics (increased hypercalcemia risk)",
      "Digoxin (hypercalcemia may increase toxicity)",
      "Warfarin (K2 may affect INR)",
      "Orlistat/cholestyramine (reduced absorption)"
    ],
    "monitor": [
      "Serum calcium",
      "INR with warfarin",
      "Vitamin D/K2 if indicated"
    ],
    "importantInvestigations": [
      "Calcium/albumin",
      "25-hydroxyvitamin D",
      "INR (warfarin)"
    ]
  },
  "BISOPROLOL FUMARATE + HYDROCHLOROTHIAZIDE": {
    "halfLife": "Bisoprolol ~9-12 h; HCTZ ~6-15 h",
    "sideEffects": [
      "Bradycardia",
      "Hypotension",
      "Dizziness",
      "Fatigue",
      "Cold extremities",
      "GI upset",
      "Hyperglycemia"
    ],
    "interactions": [
      "Other antihypertensives/CNS depressants (additive hypotension/bradycardia)",
      "Digoxin (bradycardia)",
      "Calcium channel blockers (bradycardia)",
      "NSAIDs (reduced effect)"
    ],
    "monitor": [
      "Heart rate/blood pressure",
      "Dizziness/fatigue",
      "Electrolytes/K/Na",
      "Renal function"
    ],
    "importantInvestigations": [
      "HR/BP",
      "BMP/K/Na/Cr"
    ]
  },
  "CALCIUM CHLORIDE + POTASSIUM CHLORIDE + SODIUM CHLORIDE": {
    "halfLife": "Not applicable (IV electrolyte solutions; infusion-rate dependent)",
    "sideEffects": [
      "Infusion-site pain/phlebitis",
      "Hyperkalemia/arrhythmia (potassium)",
      "Hypercalcemia (calcium)",
      "Sodium/fluid overload",
      "Nausea/vomiting"
    ],
    "interactions": [
      "Other potassium/calcium/sodium products (additive)",
      "Digoxin (electrolyte effects)",
      "Succinylcholine/neuromuscular blockers (potassium effects)"
    ],
    "monitor": [
      "Serum K/Ca/Na",
      "ECG/arrhythmias",
      "Volume status",
      "Infusion site"
    ],
    "importantInvestigations": [
      "BMP/K/Ca/Na",
      "ECG if indicated"
    ]
  },
  "CHLORPHENIRAMINE + PARACETAMOL(ACETAMINOPHEN) + PSEUDOEPHEDRINE": {
    "halfLife": "Chlorpheniramine ~12-43 h (variable); paracetamol ~2-3 h; pseudoephedrine ~4-6 h",
    "sideEffects": [
      "Drowsiness",
      "Dry mouth",
      "Blurred vision",
      "Nausea",
      "Rash",
      "Insomnia",
      "Palpitations",
      "Increased blood pressure"
    ],
    "interactions": [
      "Alcohol/CNS depressants (additive drowsiness)",
      "MAOIs (hypertensive crisis with pseudoephedrine)",
      "Other decongestants/antihistamines (additive effects)",
      "Warfarin/anticoagulants (paracetamol high-dose/INR monitor)"
    ],
    "monitor": [
      "Drowsiness/dry mouth",
      "Blood pressure/heart rate",
      "Liver symptoms",
      "Urinary retention"
    ],
    "importantInvestigations": [
      "None routine",
      "Liver function tests if liver symptoms"
    ]
  },
  "DOXAZOSIN": {
    "halfLife": "~20 h",
    "sideEffects": [
      "Dizziness",
      "Hypotension",
      "First-dose syncope",
      "Edema",
      "Fatigue",
      "Nasal congestion",
      "Priapism (rare)"
    ],
    "interactions": [
      "Other antihypertensives/CNS depressants (additive hypotension)",
      "PDE5 inhibitors (hypotension)",
      "Alcohol",
      "Cyclosporine (increased levels)"
    ],
    "monitor": [
      "Blood pressure/heart rate",
      "Dizziness/syncope",
      "Edema"
    ],
    "importantInvestigations": [
      "BP/HR",
      "None routine"
    ]
  },
  "FIRMING TOPICAL": {
    "halfLife": "Not applicable (topical)",
    "sideEffects": [
      "Local irritation",
      "Dryness",
      "Redness",
      "Burning/itching",
      "Allergic contact dermatitis"
    ],
    "interactions": [
      "No significant systemic interactions; avoid occlusive dressings on broken skin"
    ],
    "monitor": [
      "Local skin reaction"
    ],
    "importantInvestigations": [
      "None routine; patch test if allergic"
    ]
  },
  "INDOMETHACIN": {
    "halfLife": "~2 h (active metabolite longer)",
    "sideEffects": [
      "GI pain/ulcer/bleeding",
      "Nausea",
      "Diarrhea",
      "Headache",
      "Dizziness",
      "Edema",
      "Hypertension",
      "Rash"
    ],
    "interactions": [
      "Anticoagulants/antiplatelets/SSRIs (bleeding)",
      "ACEi/ARBs/diuretics (renal/antihypertensive)",
      "Methotrexate (increased levels)",
      "Lithium (increased levels)"
    ],
    "monitor": [
      "GI symptoms/bleeding",
      "Blood pressure/renal function",
      "Edema",
      "Headache/vision"
    ],
    "importantInvestigations": [
      "Renal function",
      "Liver function tests",
      "CBC/bleeding if indicated"
    ]
  },
  "ISOTRETINOIN": {
    "halfLife": "~21 h (active metabolite; variable)",
    "sideEffects": [
      "Dry lips/mucosa/skin",
      "Photosensitivity",
      "Elevated triglycerides/LFTs",
      "Musculoskeletal pain",
      "Hair loss",
      "Vision changes",
      "Intracranial hypertension (rare)",
      "Teratogenic"
    ],
    "interactions": [
      "Tetracyclines (intracranial hypertension)",
      "Vitamin A supplements (additive effects)",
      "Prothrombin inhibitors/INR monitor"
    ],
    "monitor": [
      "Lipids/liver function",
      "Skin/mucosa",
      "Mood/vision",
      "Pregnancy prevention"
    ],
    "importantInvestigations": [
      "Lipids",
      "Liver function tests",
      "Pregnancy test"
    ]
  },
  "LANSOPRAZOLE": {
    "halfLife": "~1-2 h (metabolite longer)",
    "sideEffects": [
      "Headache",
      "Diarrhea",
      "Nausea",
      "Abdominal pain",
      "Flatulence",
      "Rash"
    ],
    "interactions": [
      "Clopidogrel (monitor efficacy)",
      "Warfarin (INR)",
      "High-dose methotrexate (monitor)"
    ],
    "monitor": [
      "GI symptoms",
      "Vitamin B12/magnesium if long-term",
      "C. difficile symptoms"
    ],
    "importantInvestigations": [
      "None routine",
      "Vitamin B12/magnesium if long-term"
    ]
  },
  "LEVOTHYROXINE": {
    "halfLife": "~7 days (T4)",
    "sideEffects": [
      "Palpitations",
      "Tachycardia",
      "Tremor",
      "Anxiety",
      "Insomnia",
      "Weight loss"
    ],
    "interactions": [
      "Calcium/iron/antacids (reduced absorption)",
      "PPIs (reduced absorption)",
      "Warfarin (INR)",
      "Amiodarone/thyroid hormones (altered levels)"
    ],
    "monitor": [
      "TSH/free T4",
      "Heart rate/blood pressure",
      "Symptoms"
    ],
    "importantInvestigations": [
      "TSH/free T4",
      "Lipids if indicated"
    ]
  },
  "PALMITOYLETHANOLAMIDE(PEA)": {
    "halfLife": "~1-2 hours (variable)",
    "sideEffects": [
      "GI upset",
      "Nausea",
      "Diarrhea",
      "Headache",
      "Dizziness",
      "Rash"
    ],
    "interactions": [
      "No significant interactions with common drugs"
    ],
    "monitor": [
      "GI symptoms",
      "Allergic reactions"
    ],
    "importantInvestigations": [
      "None routine"
    ]
  },
  "SIMVASTATIN": {
    "halfLife": "~2-3 h (active metabolite longer)",
    "sideEffects": [
      "Myalgia",
      "Muscle pain/weakness",
      "Rhabdomyolysis (rare)",
      "Headache",
      "Nausea",
      "Diarrhea",
      "AST/ALT elevations"
    ],
    "interactions": [
      "CYP3A4 inhibitors (increased levels/myopathy)",
      "Gemfibrozil/fibrates/niacin (myopathy)",
      "Cyclosporine",
      "Warfarin (INR)"
    ],
    "monitor": [
      "CK/myopathy symptoms",
      "Liver function tests",
      "INR with warfarin",
      "Lipid panel"
    ],
    "importantInvestigations": [
      "Creatine kinase (if myopathy)",
      "Liver function tests",
      "INR (warfarin)"
    ]
  },
  "SODIUM VALPROATE": {
    "halfLife": "~9-16 h",
    "sideEffects": [
      "Nausea",
      "GI upset",
      "Tremor",
      "Drowsiness",
      "Weight gain",
      "Hair loss",
      "Thrombocytopenia",
      "Hepatotoxicity/pancreatitis (rare)",
      "Teratogenic"
    ],
    "interactions": [
      "Other AEDs (additive sedation/liver effects)",
      "Carbapenems (reduced levels)",
      "Warfarin (INR)"
    ],
    "monitor": [
      "Liver function tests",
      "CBC/platelets",
      "Ammonia if hyperammonemia symptoms",
      "Pregnancy status"
    ],
    "importantInvestigations": [
      "Liver function tests",
      "CBC",
      "Ammonia if symptoms"
    ]
  },
  "TACROLIMUS": {
    "halfLife": "~12 h (variable)",
    "sideEffects": [
      "Tremor",
      "Headache",
      "Hypertension",
      "Hyperglycemia",
      "Nephrotoxicity",
      "Neurotoxicity",
      "Infection",
      "Alopecia",
      "Diarrhea"
    ],
    "interactions": [
      "CYP3A4 inhibitors/inducers (level changes)",
      "Nephrotoxic drugs",
      "Magnesium/PPIs (reduced absorption)"
    ],
    "monitor": [
      "Trough levels",
      "Renal function",
      "Blood pressure/glucose",
      "Potassium"
    ],
    "importantInvestigations": [
      "Tacrolimus trough",
      "Renal function",
      "Glucose/potassium"
    ]
  },
  "TOBRAMYCIN": {
    "halfLife": "~2-3 h (prolonged in renal impairment)",
    "sideEffects": [
      "Nephrotoxicity",
      "Ototoxicity (vestibular/auditory)",
      "Neuromuscular blockade",
      "Rash",
      "Nausea"
    ],
    "interactions": [
      "Neuromuscular blocking agents",
      "Other nephro/ototoxic drugs",
      "Anticoagulants"
    ],
    "monitor": [
      "Renal function",
      "Audiometry/vestibular symptoms",
      "Serum levels",
      "Neuromuscular function"
    ],
    "importantInvestigations": [
      "Serum tobramycin levels/trough",
      "Renal function",
      "CBC/audiometry"
    ]
  },
  "VITAMIN B1 + VITAMIN B6 + VITAMIN B12": {
    "halfLife": "Not applicable (vitamins; physiologic)",
    "sideEffects": [
      "Rare allergic rash",
      "Nausea",
      "Headache",
      "Neuropathy (high-dose/long-term B6)"
    ],
    "interactions": [
      "No significant interactions with common drugs"
    ],
    "monitor": [
      "Allergic reactions",
      "GI symptoms"
    ],
    "importantInvestigations": [
      "None routine"
    ]
  },
  "AGAR": {
    "halfLife": "Not applicable (food/supplement)",
    "sideEffects": [
      "Bloating",
      "Diarrhea",
      "Constipation",
      "Allergic reaction"
    ],
    "interactions": [
      "May bind some drugs; separate administration by about 2 hours"
    ],
    "monitor": [
      "GI symptoms",
      "Drug absorption if applicable"
    ],
    "importantInvestigations": [
      "None routine"
    ]
  },
  "BETAMETHASONE": {
    "halfLife": "~36-54 h",
    "sideEffects": [
      "Hyperglycemia",
      "Hypertension",
      "Fluid retention",
      "Weight gain",
      "Skin thinning/easy bruising",
      "Mood changes",
      "Adrenal suppression (long-term)"
    ],
    "interactions": [
      "NSAIDs/aspirin (GI bleeding)",
      "CYP3A4 inhibitors (increased levels)",
      "Live vaccines (avoid)"
    ],
    "monitor": [
      "Glucose/blood pressure/weight",
      "Infection",
      "Skin",
      "Adrenal symptoms"
    ],
    "importantInvestigations": [
      "Glucose",
      "Blood pressure",
      "Adrenal function if long-term"
    ]
  },
  "CEFACLOR": {
    "halfLife": "~0.5-1 h",
    "sideEffects": [
      "Diarrhea",
      "Nausea",
      "Rash",
      "C. difficile",
      "Eosinophilia",
      "Leukopenia",
      "Allergic reactions"
    ],
    "interactions": [
      "Probenecid (increased levels)",
      "Warfarin (INR)",
      "Methotrexate (monitor)"
    ],
    "monitor": [
      "Rash/hypersensitivity",
      "GI symptoms",
      "CBC if indicated"
    ],
    "importantInvestigations": [
      "CBC if indicated",
      "None routine"
    ]
  },
  "DAPAGLIFLOZIN + METFORMIN": {
    "halfLife": "Dapagliflozin ~12-13 h; metformin ~6 h (renal)",
    "sideEffects": [
      "Genital mycotic infections",
      "Urinary tract infections",
      "Polyuria/dehydration",
      "Hypoglycemia (with other drugs)",
      "GI upset",
      "Lactic acidosis (rare, metformin)",
      "Vitamin B12 deficiency (long-term metformin)"
    ],
    "interactions": [
      "Other hypoglycemics (hypoglycemia)",
      "Diuretics/NSAIDs (renal/volume)",
      "Alcohol (lactic acidosis)",
      "Contrast/renal impairment"
    ],
    "monitor": [
      "Blood glucose/hypoglycemia",
      "Renal function",
      "Volume/blood pressure",
      "Genital/UTI symptoms",
      "Vitamin B12 if long-term"
    ],
    "importantInvestigations": [
      "Blood glucose/HbA1c",
      "Renal function",
      "Vitamin B12 if indicated"
    ]
  },
  "FENTANYL": {
    "halfLife": "~3-7 h",
    "sideEffects": [
      "Respiratory depression",
      "Sedation",
      "Nausea",
      "Constipation",
      "Pruritus",
      "Hypotension",
      "Bradycardia",
      "Dependency/withdrawal"
    ],
    "interactions": [
      "CNS depressants/alcohol/benzodiazepines (respiratory depression)",
      "Other opioids",
      "Antihypertensives"
    ],
    "monitor": [
      "Respiratory rate/oxygen saturation",
      "Sedation",
      "Blood pressure/heart rate",
      "Pain"
    ],
    "importantInvestigations": [
      "None routine",
      "Capnography/oxygen if indicated"
    ]
  },
  "FLUTICASONE PROPIONATE": {
    "halfLife": "~1.5-3 h (inhaled; systemic exposure variable)",
    "sideEffects": [
      "Oral candidiasis",
      "Throat irritation",
      "Cough",
      "Nosebleed",
      "Easy bruising",
      "Adrenal suppression (high-dose/long-term)"
    ],
    "interactions": [
      "CYP3A4 inhibitors (increased systemic exposure)",
      "Other corticosteroids (additive)",
      "Live vaccines (avoid)"
    ],
    "monitor": [
      "Oral candidiasis",
      "Bruising",
      "Adrenal symptoms",
      "Growth (children)"
    ],
    "importantInvestigations": [
      "None routine",
      "Glucose/adrenal function if high-dose"
    ]
  },
  "FOLIC ACID": {
    "halfLife": "~3-6 h (variable)",
    "sideEffects": [
      "Rare allergic rash",
      "GI upset"
    ],
    "interactions": [
      "Phenytoin (may reduce seizure control)",
      "Methotrexate (antagonist/high-dose monitor)",
      "Sulfasalazine (reduced absorption)"
    ],
    "monitor": [
      "GI symptoms",
      "Seizure control if on phenytoin"
    ],
    "importantInvestigations": [
      "None routine",
      "CBC/folate if indicated"
    ]
  },
  "HYDROCHLOROTHIAZIDE + LOSARTAN": {
    "halfLife": "HCTZ ~6-15 h; losartan ~6-9 h (active metabolite longer)",
    "sideEffects": [
      "Dizziness",
      "Hypotension",
      "Hyperkalemia (losartan) / hypokalemia (HCTZ)",
      "Hyperglycemia",
      "Hyperuricemia",
      "Photosensitivity",
      "Fatigue"
    ],
    "interactions": [
      "NSAIDs (reduced effect/renal failure)",
      "Lithium (increased lithium levels)",
      "Potassium supplements/K-sparing diuretics/ACEi (hyperkalemia)",
      "Other antihypertensives (additive hypotension)"
    ],
    "monitor": [
      "Blood pressure",
      "Electrolytes/K/Na",
      "Renal function",
      "Glucose/uric acid"
    ],
    "importantInvestigations": [
      "BMP/K/Na/Cr",
      "Blood pressure",
      "Glucose/uric acid if indicated"
    ]
  },
  "HYOSCIN-N-BUTYLBROMID": {
    "halfLife": "~2-3 hours (variable)",
    "sideEffects": [
      "Dry mouth",
      "Constipation",
      "Blurred vision",
      "Urinary retention",
      "Tachycardia",
      "Heat intolerance"
    ],
    "interactions": [
      "Other anticholinergics (additive effects)",
      "CNS depressants (additive drowsiness)",
      "MAOIs (avoid/monitor)"
    ],
    "monitor": [
      "Dry mouth/constipation/urinary retention",
      "Heart rate",
      "Vision"
    ],
    "importantInvestigations": [
      "None routine",
      "ECG if arrhythmia"
    ]
  },
  "KETOROLAC TROMETHAMINE": {
    "halfLife": "~4-6 hours",
    "sideEffects": [
      "GI pain/ulcer/bleeding",
      "Nausea",
      "Diarrhea",
      "Dizziness",
      "Drowsiness",
      "Edema",
      "Hypertension",
      "Renal impairment",
      "Rash"
    ],
    "interactions": [
      "Anticoagulants/antiplatelets/SSRIs (bleeding)",
      "Other NSAIDs/aspirin (GI/renal)",
      "ACEi/ARBs/diuretics (renal/antihypertensive)",
      "Lithium/methotrexate (increased levels)"
    ],
    "monitor": [
      "GI symptoms/bleeding",
      "Blood pressure/renal function",
      "Edema",
      "Urine output"
    ],
    "importantInvestigations": [
      "Renal function",
      "Liver function tests",
      "CBC/bleeding if indicated"
    ]
  },
  "ORLISTAT": {
    "halfLife": "Not applicable (gastric/intestinal lipase inhibitor; not systemically absorbed)",
    "sideEffects": [
      "Oily spotting",
      "Flatus with discharge",
      "Loose stools",
      "Fecal urgency",
      "Abdominal pain",
      "Diarrhea"
    ],
    "interactions": [
      "Fat-soluble vitamins (reduced absorption)",
      "Cyclosporine (increased levels)",
      "Levothyroxine/antiepileptics (reduced absorption)"
    ],
    "monitor": [
      "GI symptoms",
      "Fat-soluble vitamin levels if long-term",
      "Adherence"
    ],
    "importantInvestigations": [
      "None routine",
      "Vitamins A/D/E/K if long-term"
    ]
  },
  "PIOGLITAZONE": {
    "halfLife": "~3-7 h (active metabolites; variable)",
    "sideEffects": [
      "Weight gain",
      "Edema",
      "Heart failure/fluid retention",
      "Hypoglycemia (with insulin/sulfonylurea)",
      "Fracture risk",
      "Bladder cancer (long-term)",
      "Headache",
      "Upper respiratory infection"
    ],
    "interactions": [
      "Insulin/sulfonylureas (hypoglycemia)",
      "CYP2C8 inducers (decreased exposure)",
      "Ketoconazole/warfarin (monitor levels/INR)"
    ],
    "monitor": [
      "Weight/edema/heart failure",
      "Blood glucose",
      "Liver function",
      "Bladder symptoms"
    ],
    "importantInvestigations": [
      "Blood glucose/HbA1c",
      "Liver function tests",
      "Weight/edema assessment"
    ]
  },
  "RABEPRAZOLE SODIUM": {
    "halfLife": "~1-2 h (metabolite longer)",
    "sideEffects": [
      "Headache",
      "Diarrhea",
      "Nausea",
      "Abdominal pain",
      "Flatulence",
      "Rash"
    ],
    "interactions": [
      "Clopidogrel (monitor efficacy)",
      "Warfarin (INR)",
      "High-dose methotrexate (monitor)"
    ],
    "monitor": [
      "GI symptoms",
      "Vitamin B12/magnesium if long-term",
      "C. difficile symptoms"
    ],
    "importantInvestigations": [
      "None routine",
      "Vitamin B12/magnesium if long-term"
    ]
  },
  "RIVASTIGMINE": {
    "halfLife": "~2 hours",
    "sideEffects": [
      "Nausea",
      "Vomiting",
      "Diarrhea",
      "Anorexia",
      "Weight loss",
      "Dizziness",
      "Headache",
      "Muscle cramps"
    ],
    "interactions": [
      "Anticholinergics (reduced effect)",
      "Beta-blockers/other cholinergic drugs (bradycardia)",
      "NSAIDs (GI bleeding)"
    ],
    "monitor": [
      "GI symptoms",
      "Weight",
      "Heart rate/blood pressure",
      "Bradycardia"
    ],
    "importantInvestigations": [
      "None routine",
      "ECG if bradycardia"
    ]
  },
  "SOFOSBUVIR": {
    "halfLife": "~1 hour (variable)",
    "sideEffects": [
      "Fatigue",
      "Headache",
      "Nausea",
      "Insomnia",
      "Rash",
      "Anemia (with ribavirin)"
    ],
    "interactions": [
      "CYP inducers (variable effects)",
      "Other antiviral/ribavirin combinations (monitor blood counts)"
    ],
    "monitor": [
      "Hemoglobin/ANC (with ribavirin)",
      "Liver function",
      "Renal function"
    ],
    "importantInvestigations": [
      "CBC",
      "Liver function tests",
      "HCV RNA/viral response if indicated"
    ]
  },
  "SOLIFENACIN SUCCINATE": {
    "halfLife": "~45-68 hours",
    "sideEffects": [
      "Dry mouth",
      "Constipation",
      "Blurred vision",
      "Urinary retention",
      "Dizziness",
      "Headache"
    ],
    "interactions": [
      "Other anticholinergics (additive effects)",
      "CYP3A4 inhibitors (increased levels)",
      "CNS depressants (additive drowsiness)"
    ],
    "monitor": [
      "Dry mouth/constipation/urinary retention",
      "Vision",
      "Heart rate"
    ],
    "importantInvestigations": [
      "None routine",
      "ECG if risk factors"
    ]
  },
  "SULPHAMETHOXAZOLE + TRIMETHOPRIM": {
    "halfLife": "Sulfamethoxazole ~9-12 h; trimethoprim ~8-12 h",
    "sideEffects": [
      "Rash",
      "Nausea",
      "Diarrhea",
      "C. difficile",
      "SJS/TEN (rare)",
      "Hyperkalemia (trimethoprim)",
      "Megaloblastic anemia",
      "Crystalluria"
    ],
    "interactions": [
      "Warfarin (INR)",
      "Methotrexate (marrow suppression)",
      "Phenytoin (altered levels)",
      "Other sulfonamides (allergy)"
    ],
    "monitor": [
      "Rash/hypersensitivity",
      "CBC/platelets",
      "Potassium",
      "Renal function"
    ],
    "importantInvestigations": [
      "CBC",
      "Renal function",
      "Liver function tests"
    ]
  },
  "SUNBLOCK": {
    "halfLife": "Not applicable (topical)",
    "sideEffects": [
      "Local irritation",
      "Dryness",
      "Redness",
      "Burning/itching",
      "Allergic contact dermatitis",
      "Stinging"
    ],
    "interactions": [
      "No significant systemic interactions; avoid eyes/broken skin"
    ],
    "monitor": [
      "Local skin reaction"
    ],
    "importantInvestigations": [
      "None routine; patch test if allergic"
    ]
  },
  "THEOPHYLLINE": {
    "halfLife": "~3-9 hours (variable)",
    "sideEffects": [
      "Nausea",
      "Vomiting",
      "Stomach pain",
      "Insomnia",
      "Tremor",
      "Palpitations",
      "Tachycardia",
      "Seizures (toxicity)"
    ],
    "interactions": [
      "CYP1A2 inhibitors (increased levels)",
      "Smoking/inducers (decreased levels)",
      "Cimetidine/fluoroquinolones/beta-blockers",
      "Digoxin"
    ],
    "monitor": [
      "Serum levels",
      "Heart rate/blood pressure",
      "GI symptoms",
      "Seizures"
    ],
    "importantInvestigations": [
      "Serum theophylline levels",
      "ECG",
      "Electrolytes if toxicity"
    ]
  },
  "ALENDRONATE": {
    "halfLife": "~15 hours (plasma; bone retention much longer)",
    "sideEffects": [
      "Esophageal irritation/ulcer",
      "Bone/joint pain",
      "Musculoskeletal pain",
      "Headache",
      "Nausea"
    ],
    "interactions": [
      "Calcium/antacids/iron (reduced absorption)",
      "Other oral drugs (take on empty stomach/separate)",
      "NSAIDs/aspirin (GI irritation)"
    ],
    "monitor": [
      "GI symptoms/esophageal pain",
      "Bone pain",
      "Adherence"
    ],
    "importantInvestigations": [
      "None routine",
      "Calcium/vitamin D if indicated"
    ]
  },
  "ATENOLOL": {
    "halfLife": "~6-7 hours",
    "sideEffects": [
      "Bradycardia",
      "Hypotension",
      "Dizziness",
      "Fatigue",
      "Cold extremities",
      "Dyspnea/bronchospasm",
      "Erectile dysfunction"
    ],
    "interactions": [
      "Other antihypertensives/CNS depressants (additive)",
      "Calcium channel blockers/digoxin (bradycardia)",
      "Lithium (increased levels)",
      "Insulin/diabetes (mask hypoglycemia)"
    ],
    "monitor": [
      "Heart rate/blood pressure",
      "Dizziness/fatigue",
      "Dyspnea"
    ],
    "importantInvestigations": [
      "HR/BP",
      "None routine",
      "ECG if arrhythmia"
    ]
  },
  "CARBOPLATIN": {
    "halfLife": "~1-3 hours (clearance-dependent)",
    "sideEffects": [
      "Myelosuppression/anemia",
      "Thrombocytopenia/neutropenia",
      "Nausea/vomiting",
      "Alopecia",
      "Fatigue",
      "Hypersensitivity/infusion reactions",
      "Ototoxicity (rare)"
    ],
    "interactions": [
      "Other myelosuppressive drugs (additive)",
      "Radiation (additive toxicity)",
      "Warfarin (monitor INR)"
    ],
    "monitor": [
      "CBC/differential",
      "GI symptoms",
      "Hypersensitivity/infusion reactions",
      "Renal function"
    ],
    "importantInvestigations": [
      "CBC",
      "Renal function",
      "Liver function tests"
    ]
  },
  "ENTECAVIR": {
    "halfLife": "~5 hours",
    "sideEffects": [
      "Fatigue",
      "Headache",
      "Nausea",
      "Dizziness",
      "Diarrhea",
      "Lactic acidosis/hepatotoxicity (rare)"
    ],
    "interactions": [
      "Other nucleoside analogs (additive effects)",
      "Alcohol (liver)"
    ],
    "monitor": [
      "HBV DNA/ALT",
      "Renal function",
      "Lactic acidosis symptoms"
    ],
    "importantInvestigations": [
      "HBV DNA",
      "ALT",
      "Renal function"
    ]
  },
  "GLICLAZIDE": {
    "halfLife": "~1-2 h (active metabolite longer)",
    "sideEffects": [
      "Hypoglycemia",
      "Weight gain",
      "Nausea",
      "Diarrhea",
      "Dizziness",
      "Rash"
    ],
    "interactions": [
      "Other hypoglycemics (hypoglycemia)",
      "Alcohol",
      "Corticosteroids/thiazides (hyperglycemia)",
      "CYP2C9 inhibitors (increased levels)"
    ],
    "monitor": [
      "Blood glucose/hypoglycemia",
      "Weight",
      "GI symptoms"
    ],
    "importantInvestigations": [
      "Blood glucose/HbA1c",
      "Renal function if indicated"
    ]
  },
  "HYPERTONIC SEAWATER": {
    "halfLife": "Not applicable (saline solution)",
    "sideEffects": [
      "Local stinging/irritation",
      "Nasal dryness",
      "Rare allergic reaction"
    ],
    "interactions": [
      "No significant systemic interactions"
    ],
    "monitor": [
      "Local symptoms"
    ],
    "importantInvestigations": [
      "None routine"
    ]
  },
  "ITRACONAZOLE": {
    "halfLife": "~21 h (variable)",
    "sideEffects": [
      "Nausea",
      "Abdominal pain",
      "Diarrhea",
      "Headache",
      "Rash",
      "Liver toxicity",
      "Heart failure/fluid retention",
      "QT prolongation"
    ],
    "interactions": [
      "CYP3A4 substrates (increased levels)",
      "CYP3A4 inducers (decreased levels)",
      "Warfarin/digoxin/statins (monitor levels/INR)"
    ],
    "monitor": [
      "Liver function tests",
      "Heart rhythm/QT",
      "Heart failure symptoms"
    ],
    "importantInvestigations": [
      "Liver function tests",
      "ECG/QT if risk"
    ]
  },
  "KETOCONAZOLE": {
    "halfLife": "~2-3 h (systemic)",
    "sideEffects": [
      "Nausea",
      "Abdominal pain",
      "Liver toxicity",
      "Gynecomastia",
      "Rash",
      "Headache"
    ],
    "interactions": [
      "CYP3A4 substrates (increased levels)",
      "CYP3A4 inducers (decreased levels)",
      "Warfarin/statins/digoxin (monitor)"
    ],
    "monitor": [
      "Liver function tests",
      "Testosterone/gynecomastia symptoms",
      "Heart rhythm/QT if risk"
    ],
    "importantInvestigations": [
      "Liver function tests",
      "ECG/QT if risk"
    ]
  },
  "MEBEVERINE": {
    "halfLife": "~2-4 hours (variable)",
    "sideEffects": [
      "Dizziness",
      "Drowsiness",
      "Nausea",
      "Diarrhea",
      "Constipation",
      "Rash"
    ],
    "interactions": [
      "No significant interactions with common drugs"
    ],
    "monitor": [
      "GI symptoms",
      "Dizziness"
    ],
    "importantInvestigations": [
      "None routine"
    ]
  },
  "MEROPENEM": {
    "halfLife": "~1 hour",
    "sideEffects": [
      "Diarrhea",
      "Nausea",
      "Rash",
      "C. difficile",
      "Seizures/seizure risk",
      "Hypersensitivity",
      "Thrombophlebitis"
    ],
    "interactions": [
      "Valproate (reduced valproate levels)",
      "Probenecid (increased levels)",
      "Other antibiotics (additive effects)"
    ],
    "monitor": [
      "GI/C. difficile symptoms",
      "Seizures/neurological status",
      "Rash/hypersensitivity",
      "Renal function"
    ],
    "importantInvestigations": [
      "None routine",
      "Renal function"
    ]
  },
  "OLMESARTAN": {
    "halfLife": "~13 h",
    "sideEffects": [
      "Dizziness",
      "Hypotension",
      "Hyperkalemia",
      "Headache",
      "Fatigue",
      "Angioedema (rare)",
      "Diarrhea"
    ],
    "interactions": [
      "Potassium supplements/K-sparing diuretics/ACEi (hyperkalemia)",
      "NSAIDs (reduced effect/renal failure)",
      "Lithium (increased levels)",
      "Aliskiren (avoid in diabetes/renal impairment)"
    ],
    "monitor": [
      "Blood pressure/K/renal function",
      "Angioedema"
    ],
    "importantInvestigations": [
      "BMP/K/Cr",
      "Blood pressure"
    ]
  },
  "SCAR THERAPY": {
    "halfLife": "Not applicable (topical/device)",
    "sideEffects": [
      "Local irritation",
      "Dryness",
      "Redness",
      "Itching",
      "Allergic contact dermatitis"
    ],
    "interactions": [
      "No significant systemic interactions; avoid broken skin if irritated"
    ],
    "monitor": [
      "Local skin reaction"
    ],
    "importantInvestigations": [
      "None routine; patch test if allergic"
    ]
  },
  "TIOCONAZOLE": {
    "halfLife": "Low systemic exposure (topical)",
    "sideEffects": [
      "Local irritation",
      "Burning",
      "Itching",
      "Redness",
      "Rash"
    ],
    "interactions": [
      "No significant systemic interactions for topical use"
    ],
    "monitor": [
      "Local skin reaction"
    ],
    "importantInvestigations": [
      "None routine; patch test if allergic"
    ]
  },
  "URSODEOXYCHOLIC ACID": {
    "halfLife": "~10 hours (variable)",
    "sideEffects": [
      "Diarrhea",
      "Nausea",
      "Abdominal pain",
      "Constipation",
      "Reflux"
    ],
    "interactions": [
      "Aluminum antacids (reduced absorption)",
      "Cholestyramine/colestipol (reduced absorption)",
      "Ciprofloxacin (monitor)"
    ],
    "monitor": [
      "GI symptoms",
      "Liver enzymes",
      "Pruritus"
    ],
    "importantInvestigations": [
      "Liver function tests",
      "Bilirubin"
    ]
  },
  "VERAPAMIL": {
    "halfLife": "~3-7 hours",
    "sideEffects": [
      "Constipation",
      "Bradycardia",
      "Hypotension",
      "Dizziness",
      "Edema",
      "Headache",
      "Nausea",
      "Heart block"
    ],
    "interactions": [
      "CYP3A4 inhibitors/inducers (level changes)",
      "Beta-blockers/other CCBs/digoxin (bradycardia)",
      "Simvastatin (increased levels)",
      "Tacrolimus/cyclosporine/lithium (monitor)"
    ],
    "monitor": [
      "Heart rate/blood pressure",
      "Constipation",
      "Edema",
      "Heart block"
    ],
    "importantInvestigations": [
      "HR/BP",
      "ECG/PR/HR",
      "Renal/hepatic function"
    ]
  },
  "AMLODIPINE + ATORVASTATIN": {
    "halfLife": "Amlodipine ~30-50 h; atorvastatin ~14 h (active ~2 h)",
    "sideEffects": [
      "Dizziness",
      "Edema",
      "Flushing",
      "Headache",
      "Myalgia",
      "Muscle pain/weakness",
      "AST/ALT elevations",
      "Rhabdomyolysis (rare)"
    ],
    "interactions": [
      "CYP3A4 inhibitors (increased atorvastatin exposure)",
      "Other antihypertensives (additive hypotension)",
      "NSAIDs (renal/antihypertensive)"
    ],
    "monitor": [
      "Blood pressure/edema",
      "CK/myopathy symptoms",
      "Liver function tests",
      "Lipid panel"
    ],
    "importantInvestigations": [
      "Creatine kinase (if myopathy)",
      "Liver function tests",
      "Lipid panel"
    ]
  },
  "BRIVARACETAM": {
    "halfLife": "~8-10 hours",
    "sideEffects": [
      "Somnolence",
      "Fatigue",
      "Dizziness",
      "Headache",
      "Nausea",
      "Irritability",
      "Coordination problems"
    ],
    "interactions": [
      "CNS depressants (additive sedation)",
      "Other antiepileptics (additive effects)",
      "Sympathomimetics (monitor)"
    ],
    "monitor": [
      "Sedation/irritability",
      "Seizure control",
      "Coordination"
    ],
    "importantInvestigations": [
      "None routine",
      "Clinical assessment"
    ]
  },
  "CAFFEINE + PARACETAMOL(ACETAMINOPHEN)": {
    "halfLife": "Caffeine ~3-7 h; paracetamol ~2-3 h",
    "sideEffects": [
      "Insomnia",
      "Nervousness",
      "Tachycardia",
      "Nausea",
      "Rash"
    ],
    "interactions": [
      "Other stimulants/CNS depressants (variable effects)",
      "Warfarin/anticoagulants (paracetamol high-dose/INR monitor)"
    ],
    "monitor": [
      "Sleep",
      "Heart rate/BP",
      "Liver symptoms"
    ],
    "importantInvestigations": [
      "None routine",
      "Liver function tests if liver symptoms"
    ]
  },
  "CALCIUM": {
    "halfLife": "Not applicable (mineral/electrolyte; supplemental)",
    "sideEffects": [
      "Constipation",
      "Nausea",
      "Abdominal pain",
      "Hypercalcemia (excess)",
      "Kidney stones"
    ],
    "interactions": [
      "Tetracyclines/quinolones (chelation)",
      "Iron/levothyroxine/antacids (reduced absorption)",
      "Thiazides (hypercalcemia)"
    ],
    "monitor": [
      "GI symptoms",
      "Calcium levels if high-dose",
      "Kidney stones"
    ],
    "importantInvestigations": [
      "Serum calcium/albumin",
      "Renal function if indicated"
    ]
  },
  "CLOBETASOL PROPIONATE": {
    "halfLife": "Not applicable (topical; depot effect)",
    "sideEffects": [
      "Local irritation",
      "Dryness",
      "Burning",
      "Itching",
      "Skin thinning",
      "Striae",
      "Telangiectasia",
      "Allergic contact dermatitis"
    ],
    "interactions": [
      "No significant systemic interactions; avoid occlusive dressings/broken skin"
    ],
    "monitor": [
      "Local skin reaction",
      "Skin atrophy"
    ],
    "importantInvestigations": [
      "None routine; patch test if allergic"
    ]
  },
  "DEXAMETHASONE": {
    "halfLife": "~36-54 h",
    "sideEffects": [
      "Hyperglycemia",
      "Hypertension",
      "Fluid retention",
      "Weight gain",
      "Mood changes",
      "Insomnia",
      "Skin thinning",
      "Adrenal suppression (long-term)",
      "Infection"
    ],
    "interactions": [
      "NSAIDs/aspirin (GI bleeding)",
      "CYP3A4 inhibitors (increased levels)",
      "Live vaccines (avoid)"
    ],
    "monitor": [
      "Glucose/BP/weight",
      "Infection",
      "Skin",
      "Adrenal symptoms"
    ],
    "importantInvestigations": [
      "Glucose",
      "Blood pressure",
      "Adrenal function if long-term"
    ]
  },
  "ETHAMSYLATE": {
    "halfLife": "~2-4 hours (variable)",
    "sideEffects": [
      "GI upset",
      "Nausea",
      "Dizziness",
      "Rash",
      "Anaphylaxis (rare)"
    ],
    "interactions": [
      "No significant interactions with common drugs"
    ],
    "monitor": [
      "GI symptoms",
      "Allergic reactions"
    ],
    "importantInvestigations": [
      "None routine"
    ]
  },
  "GATIFLOXACIN": {
    "halfLife": "~3-4 hours",
    "sideEffects": [
      "Diarrhea",
      "Nausea",
      "Headache",
      "Dizziness",
      "Rash",
      "QT prolongation",
      "Dysglycemia",
      "Tendon/neurologic effects"
    ],
    "interactions": [
      "Antacids/iron/calcium (chelation)",
      "NSAIDs/warfarin (QT/bleeding)",
      "Other QT-prolonging drugs",
      "Antidiabetics (dysglycemia)"
    ],
    "monitor": [
      "GI symptoms",
      "QT/heart rate",
      "Blood glucose",
      "Tendon/neurologic symptoms"
    ],
    "importantInvestigations": [
      "ECG/QT if risk",
      "Blood glucose",
      "Renal function"
    ]
  },
  "GRAMICIDIN + NEOMYCIN + NYSTATIN + TRIAMCINOLONE": {
    "halfLife": "Not applicable (topical/otic; systemic absorption low)",
    "sideEffects": [
      "Local irritation",
      "Burning",
      "Itching",
      "Rash",
      "Allergic contact dermatitis"
    ],
    "interactions": [
      "No significant systemic interactions; avoid eyes/broken skin"
    ],
    "monitor": [
      "Local skin/ear reaction"
    ],
    "importantInvestigations": [
      "None routine; patch test if allergic"
    ]
  },
  "GRANISETRON": {
    "halfLife": "~3-6 hours",
    "sideEffects": [
      "Headache",
      "Constipation",
      "Diarrhea",
      "Fatigue",
      "Dizziness",
      "Insomnia"
    ],
    "interactions": [
      "Other antiemetics/CNS depressants (additive effects)",
      "Anticholinergics (additive effects)"
    ],
    "monitor": [
      "GI symptoms",
      "Sedation/dizziness",
      "Constipation"
    ],
    "importantInvestigations": [
      "None routine"
    ]
  },
  "IVABRADINE": {
    "halfLife": "~2 hours (active metabolite longer)",
    "sideEffects": [
      "Bradycardia",
      "Paroxysmal atrial fibrillation",
      "Dizziness",
      "Nausea",
      "Headache",
      "Visual disturbances/phosphenes",
      "Constipation"
    ],
    "interactions": [
      "CYP3A4 inhibitors (increased levels)",
      "Other antiarrhythmics/antihypertensives (bradycardia/hypotension)",
      "Verapamil/diltiazem"
    ],
    "monitor": [
      "Heart rate",
      "Blood pressure",
      "Atrial fibrillation symptoms",
      "Visual disturbances"
    ],
    "importantInvestigations": [
      "HR/ECG",
      "Blood pressure"
    ]
  },
  "LEUCOVORIN CALCIUM=FOLINIC ACID=CALCIUM FOLINATE": {
    "halfLife": "~6 hours",
    "sideEffects": [
      "Nausea",
      "Abdominal pain",
      "Diarrhea",
      "Headache",
      "Dizziness",
      "Rash"
    ],
    "interactions": [
      "Methotrexate (rescue/antidote; monitor)",
      "Other drugs (variable)"
    ],
    "monitor": [
      "GI symptoms",
      "Hematologic/renal status if high-dose",
      "Methotrexate levels if indicated"
    ],
    "importantInvestigations": [
      "CBC",
      "Renal function",
      "Methotrexate levels if indicated"
    ]
  },
  "METFORMIN + SITAGLIPTIN": {
    "halfLife": "Metformin ~6 h (renal); sitagliptin ~8-12 h",
    "sideEffects": [
      "GI upset",
      "Hypoglycemia (with other drugs)",
      "Urinary tract infection",
      "Headache",
      "Pancreatitis (rare)",
      "Lactic acidosis (rare, metformin)",
      "Vitamin B12 deficiency (long-term metformin)"
    ],
    "interactions": [
      "Other hypoglycemics (hypoglycemia)",
      "Diuretics/NSAIDs (renal/volume)",
      "Alcohol (lactic acidosis)",
      "Digoxin (monitor sitagliptin levels)"
    ],
    "monitor": [
      "Blood glucose/hypoglycemia",
      "Renal function",
      "GI symptoms",
      "UTI symptoms",
      "Vitamin B12 if long-term"
    ],
    "importantInvestigations": [
      "Blood glucose/HbA1c",
      "Renal function",
      "Vitamin B12 if indicated"
    ]
  },
  "MINERALS + VITAMINS": {
    "halfLife": "Not applicable (supplement; physiologic)",
    "sideEffects": [
      "GI upset",
      "Nausea",
      "Constipation/diarrhea",
      "Metallic taste",
      "Allergic rash"
    ],
    "interactions": [
      "Chelation with tetracyclines/quinolones",
      "Reduced absorption with antacids/iron/calcium",
      "Fat-soluble vitamin excess"
    ],
    "monitor": [
      "GI symptoms",
      "Mineral/vitamin levels if indicated"
    ],
    "importantInvestigations": [
      "None routine",
      "Levels if deficiency/excess"
    ]
  },
  "NITROGLYCERIN": {
    "halfLife": "~1-3 minutes (sublingual; hepatic); IV ~1-2 minutes",
    "sideEffects": [
      "Headache",
      "Flushing",
      "Dizziness",
      "Hypotension",
      "Tachycardia",
      "Nausea"
    ],
    "interactions": [
      "PDE5 inhibitors (severe hypotension)",
      "Other antihypertensives/ED drugs",
      "Alcohol",
      "Ergot alkaloids"
    ],
    "monitor": [
      "Blood pressure/heart rate",
      "Headache/dizziness",
      "Response"
    ],
    "importantInvestigations": [
      "BP/HR",
      "None routine",
      "ECG if chest pain"
    ]
  },
  "OXYBUTYNIN": {
    "halfLife": "~2-5 hours (active metabolite)",
    "sideEffects": [
      "Dry mouth",
      "Constipation",
      "Blurred vision",
      "Urinary retention",
      "Dizziness",
      "Drowsiness",
      "Tachycardia",
      "Heat intolerance"
    ],
    "interactions": [
      "Other anticholinergics (additive effects)",
      "CNS depressants (additive drowsiness)",
      "MAOIs"
    ],
    "monitor": [
      "Dry mouth/constipation/urinary retention",
      "Vision",
      "Heart rate"
    ],
    "importantInvestigations": [
      "None routine",
      "ECG if arrhythmia"
    ]
  },
  "PENTOXIFYLLINE": {
    "halfLife": "~1.5 hours",
    "sideEffects": [
      "GI upset",
      "Nausea",
      "Diarrhea",
      "Dizziness",
      "Headache",
      "Edema",
      "Insomnia"
    ],
    "interactions": [
      "Anticoagulants/antiplatelets (bleeding)",
      "Other CNS depressants",
      "Caffeine (additive stimulation)"
    ],
    "monitor": [
      "GI symptoms",
      "Bleeding signs",
      "Dizziness"
    ],
    "importantInvestigations": [
      "CBC/bleeding if indicated",
      "None routine"
    ]
  },
  "VANCOMYCIN": {
    "halfLife": "~4-11 hours (renal-dependent)",
    "sideEffects": [
      "Nephrotoxicity",
      "Ototoxicity",
      "Red man/infusion reaction",
      "Rash",
      "Neutropenia",
      "Thrombophlebitis"
    ],
    "interactions": [
      "Other nephro/ototoxic drugs",
      "Anesthetics/red man reaction",
      "Neuromuscular blockers"
    ],
    "monitor": [
      "Renal function",
      "Serum levels/trough",
      "Infusion reactions",
      "Hearing/vestibular symptoms"
    ],
    "importantInvestigations": [
      "Vancomycin levels/trough",
      "Renal function",
      "CBC"
    ]
  },
  "AMLODIPINE + BENAZEPRIL": {
    "halfLife": "Amlodipine ~30-50 h; benazepril ~11 h (active metabolite)",
    "sideEffects": [
      "Dizziness",
      "Edema",
      "Hypotension",
      "Dry cough (benazepril)",
      "Hyperkalemia",
      "Fatigue"
    ],
    "interactions": [
      "NSAIDs (reduced effect/renal failure)",
      "Potassium supplements/K-sparing diuretics/ACEi (hyperkalemia)",
      "Lithium (increased levels)",
      "Other antihypertensives (additive hypotension)"
    ],
    "monitor": [
      "Blood pressure",
      "Potassium/renal function",
      "Cough",
      "Edema"
    ],
    "importantInvestigations": [
      "BMP/K/Cr",
      "Blood pressure"
    ]
  },
  "BETAMETHASONE + CALCIPOTRIOL(CALCIPOTRIENE)": {
    "halfLife": "Not applicable (topical; corticosteroid depot)",
    "sideEffects": [
      "Local irritation",
      "Dryness",
      "Burning",
      "Itching",
      "Skin thinning",
      "Striae",
      "Telangiectasia",
      "Hyperpigmentation",
      "Allergic contact dermatitis"
    ],
    "interactions": [
      "No significant systemic interactions; avoid occlusive dressings/broken skin"
    ],
    "monitor": [
      "Local skin reaction",
      "Skin atrophy"
    ],
    "importantInvestigations": [
      "None routine; patch test if allergic"
    ]
  },
  "CAFFEINE": {
    "halfLife": "~3-7 hours",
    "sideEffects": [
      "Insomnia",
      "Nervousness",
      "Tremor",
      "Palpitations",
      "Tachycardia",
      "GI upset",
      "Headache"
    ],
    "interactions": [
      "Other stimulants/CNS depressants (variable effects)",
      "Some drugs via CYP1A2"
    ],
    "monitor": [
      "Sleep",
      "Heart rate/BP",
      "Anxiety"
    ],
    "importantInvestigations": [
      "None routine",
      "ECG if palpitations"
    ]
  },
  "CALCIUM CARBONATE + MAGNESIUM CARBONATE + VITAMIN D3 + ZINC": {
    "halfLife": "Not applicable (supplement/mineral)",
    "sideEffects": [
      "Constipation (calcium)",
      "Diarrhea (magnesium)",
      "Nausea",
      "Abdominal pain",
      "Metallic taste",
      "Hypercalcemia (excess)",
      "Kidney stones"
    ],
    "interactions": [
      "Tetracyclines/quinolones (chelation)",
      "Iron/levothyroxine/antacids (reduced absorption)",
      "Thiazides (hypercalcemia)"
    ],
    "monitor": [
      "GI symptoms",
      "Calcium levels if high-dose",
      "Kidney stones"
    ],
    "importantInvestigations": [
      "Serum calcium/albumin",
      "Renal function if indicated"
    ]
  },
  "CALCIUM CHLORIDE + POTASSIUM CHLORIDE + SODIUM CHLORIDE + SODIUM LACTATE": {
    "halfLife": "Not applicable (IV electrolyte solution; infusion-rate dependent)",
    "sideEffects": [
      "Infusion-site pain/phlebitis",
      "Hyperkalemia/arrhythmia",
      "Hypercalcemia",
      "Sodium/fluid overload",
      "Nausea/vomiting"
    ],
    "interactions": [
      "Other electrolytes",
      "Digoxin",
      "Succinylcholine/neuromuscular blockers"
    ],
    "monitor": [
      "Serum K/Ca/Na",
      "ECG/arrhythmias",
      "Volume status",
      "Infusion site"
    ],
    "importantInvestigations": [
      "BMP/K/Ca/Na",
      "ECG if indicated"
    ]
  },
  "CEFPODOXIME": {
    "halfLife": "~1-2 hours (probenecid increases)",
    "sideEffects": [
      "Diarrhea",
      "Nausea",
      "Rash",
      "C. difficile",
      "Eosinophilia",
      "Leukopenia",
      "Allergic reactions"
    ],
    "interactions": [
      "Probenecid (increased levels)",
      "Warfarin (INR)",
      "Methotrexate (monitor)"
    ],
    "monitor": [
      "Rash/hypersensitivity",
      "GI symptoms",
      "CBC if indicated"
    ],
    "importantInvestigations": [
      "CBC if indicated",
      "None routine"
    ]
  },
  "CELECOXIB": {
    "halfLife": "~11 hours",
    "sideEffects": [
      "GI pain/ulcer/bleeding",
      "Edema",
      "Hypertension",
      "Headache",
      "Dizziness",
      "Rash",
      "Hepatotoxicity"
    ],
    "interactions": [
      "Anticoagulants/antiplatelets/SSRIs (bleeding)",
      "ACEi/ARBs/diuretics (renal/antihypertensive)",
      "Other NSAIDs (additive GI/renal)",
      "Lithium"
    ],
    "monitor": [
      "GI symptoms/bleeding",
      "Blood pressure/renal function",
      "Edema"
    ],
    "importantInvestigations": [
      "Renal function",
      "Liver function tests",
      "CBC/bleeding if indicated"
    ]
  },
  "ERYTHROPOIETIN-ALPHA": {
    "halfLife": "~4-13 hours (route-dependent)",
    "sideEffects": [
      "Hypertension",
      "Headache",
      "Nausea",
      "Arthralgia",
      "Injection-site reactions",
      "Thrombosis/stroke (rare)",
      "Pure red cell aplasia (rare)"
    ],
    "interactions": [
      "Other drugs increasing hematocrit/ESAs",
      "ACE inhibitors (BP)",
      "Thiazides"
    ],
    "monitor": [
      "Hematocrit/hemoglobin",
      "Blood pressure",
      "Thrombosis signs",
      "Iron status"
    ],
    "importantInvestigations": [
      "CBC/hematocrit",
      "Blood pressure",
      "Iron studies"
    ]
  },
  "ESZOPICLONE": {
    "halfLife": "~6-7 hours",
    "sideEffects": [
      "Drowsiness",
      "Dizziness",
      "Headache",
      "Dry mouth",
      "Unpleasant taste",
      "Next-day impairment",
      "Complex sleep behaviors (rare)"
    ],
    "interactions": [
      "Alcohol/CNS depressants (additive sedation)",
      "Other sedatives/hypnotics",
      "Opioids"
    ],
    "monitor": [
      "Sedation/dizziness",
      "Next-day impairment",
      "Sleep behaviors"
    ],
    "importantInvestigations": [
      "None routine"
    ]
  },
  "FLUTICASONE + SALMETEROL": {
    "halfLife": "Fluticasone ~1.5-3 h (inhaled); salmeterol ~28 h (long-acting)",
    "sideEffects": [
      "Oral candidiasis",
      "Throat irritation",
      "Cough",
      "Tremor",
      "Palpitations",
      "Tachycardia",
      "Headache",
      "Nervousness",
      "Muscle cramps"
    ],
    "interactions": [
      "CYP3A4 inhibitors (increased fluticasone)",
      "Beta-blockers (reduced salmeterol effect)",
      "Other corticosteroids"
    ],
    "monitor": [
      "Oral candidiasis",
      "Heart rate/tremor",
      "Asthma/COPD symptoms",
      "Adrenal function if high-dose"
    ],
    "importantInvestigations": [
      "None routine",
      "Glucose/adrenal function if high-dose"
    ]
  },
  "GEMIFLOXACIN": {
    "halfLife": "~7 hours",
    "sideEffects": [
      "Diarrhea",
      "Nausea",
      "Headache",
      "Rash",
      "C. difficile",
      "QT prolongation",
      "Dysglycemia",
      "Tendon/neurologic effects"
    ],
    "interactions": [
      "Antacids/iron/calcium (chelation)",
      "NSAIDs/warfarin (QT/bleeding)",
      "Other QT-prolonging drugs",
      "Antidiabetics"
    ],
    "monitor": [
      "GI symptoms",
      "QT/heart rate",
      "Blood glucose",
      "Tendon/neurologic symptoms"
    ],
    "importantInvestigations": [
      "ECG/QT if risk",
      "Blood glucose",
      "Renal function"
    ]
  },
  "HYDROCHLOROTHIAZIDE + OLMESARTAN": {
    "halfLife": "HCTZ ~6-15 h; olmesartan ~13 h",
    "sideEffects": [
      "Dizziness",
      "Hypotension",
      "Hyperkalemia (olmesartan) / hypokalemia (HCTZ)",
      "Hyperglycemia",
      "Hyperuricemia",
      "Photosensitivity",
      "Fatigue"
    ],
    "interactions": [
      "NSAIDs (reduced effect/renal failure)",
      "Lithium (increased lithium levels)",
      "Potassium supplements/K-sparing diuretics/ACEi (hyperkalemia)",
      "Other antihypertensives (additive hypotension)"
    ],
    "monitor": [
      "Blood pressure",
      "Electrolytes/K/Na",
      "Renal function",
      "Glucose/uric acid"
    ],
    "importantInvestigations": [
      "BMP/K/Na/Cr",
      "Blood pressure",
      "Glucose/uric acid if indicated"
    ]
  },
  "ISOTONIC SEAWATER": {
    "halfLife": "Not applicable (saline solution)",
    "sideEffects": [
      "Local stinging/irritation",
      "Nasal dryness",
      "Rare allergic reaction"
    ],
    "interactions": [
      "No significant systemic interactions"
    ],
    "monitor": [
      "Local symptoms"
    ],
    "importantInvestigations": [
      "None routine"
    ]
  },
  "L-ORNITHINE-L-ASPARTATE": {
    "halfLife": "~1-2 hours (variable)",
    "sideEffects": [
      "GI upset",
      "Nausea",
      "Diarrhea",
      "Abdominal pain",
      "Rash"
    ],
    "interactions": [
      "No significant interactions with common drugs"
    ],
    "monitor": [
      "GI symptoms",
      "Liver function if indicated"
    ],
    "importantInvestigations": [
      "Liver function tests",
      "Ammonia if liver disease"
    ]
  },
  "LACTULOSE": {
    "halfLife": "Not systemically absorbed (colon metabolism)",
    "sideEffects": [
      "Bloating",
      "Flatulence",
      "Abdominal cramps",
      "Diarrhea",
      "Nausea"
    ],
    "interactions": [
      "Narrow-spectrum antibiotics (reduced effect)",
      "Other laxatives (additive)",
      "Oral contraceptives (reduced absorption)"
    ],
    "monitor": [
      "Bowel movements/GI symptoms",
      "Electrolytes if high-dose"
    ],
    "importantInvestigations": [
      "None routine",
      "Electrolytes if high-dose"
    ]
  },
  "MASSAGE CREAM FORMULA": {
    "halfLife": "Not applicable (topical)",
    "sideEffects": [
      "Local irritation",
      "Dryness",
      "Redness",
      "Burning/itching",
      "Allergic contact dermatitis"
    ],
    "interactions": [
      "No significant systemic interactions; avoid broken skin/eyes"
    ],
    "monitor": [
      "Local skin reaction"
    ],
    "importantInvestigations": [
      "None routine; patch test if allergic"
    ]
  },
  "METFORMIN + PIOGLITAZONE": {
    "halfLife": "Metformin ~6 h (renal); pioglitazone ~3-7 h (active metabolites)",
    "sideEffects": [
      "GI upset",
      "Weight gain",
      "Edema",
      "Hypoglycemia (with other drugs)",
      "Heart failure/fluid retention",
      "Lactic acidosis (rare, metformin)",
      "Vitamin B12 deficiency (long-term metformin)"
    ],
    "interactions": [
      "Other hypoglycemics (hypoglycemia)",
      "Diuretics/NSAIDs (renal/volume)",
      "Alcohol (lactic acidosis)",
      "CYP2C8 inducers (decreased pioglitazone)"
    ],
    "monitor": [
      "Blood glucose/hypoglycemia",
      "Weight/edema/heart failure",
      "Renal function",
      "GI symptoms",
      "Vitamin B12 if long-term"
    ],
    "importantInvestigations": [
      "Blood glucose/HbA1c",
      "Renal function",
      "Weight/edema assessment",
      "Vitamin B12 if indicated"
    ]
  },
  "NEBIVOLOL HYDROCHLORIDE": {
    "halfLife": "~10 hours (active metabolite longer)",
    "sideEffects": [
      "Bradycardia",
      "Hypotension",
      "Dizziness",
      "Fatigue",
      "Cold extremities",
      "Dyspnea/bronchospasm",
      "Erectile dysfunction"
    ],
    "interactions": [
      "Other antihypertensives/CNS depressants (additive)",
      "Calcium channel blockers/digoxin (bradycardia)",
      "Lithium (increased levels)",
      "Insulin/diabetes (mask hypoglycemia)"
    ],
    "monitor": [
      "Heart rate/blood pressure",
      "Dizziness/fatigue",
      "Dyspnea"
    ],
    "importantInvestigations": [
      "HR/BP",
      "ECG if arrhythmia"
    ]
  },
  "OLOPATADINE": {
    "halfLife": "~7-10 hours",
    "sideEffects": [
      "Dry mouth",
      "Headache",
      "Fatigue",
      "Dizziness",
      "Blurred vision",
      "Diarrhea"
    ],
    "interactions": [
      "Other anticholinergics/CNS depressants (additive effects)",
      "Alcohol"
    ],
    "monitor": [
      "Dry mouth/dizziness",
      "Vision"
    ],
    "importantInvestigations": [
      "None routine"
    ]
  },
  "OXALIPLATIN": {
    "halfLife": "~0.5-1 hour (rapid clearance)",
    "sideEffects": [
      "Acute neuropathy",
      "Nausea/vomiting",
      "Myelosuppression",
      "Fatigue",
      "Hypersensitivity/infusion reactions",
      "Diarrhea"
    ],
    "interactions": [
      "Other neurotoxic/myelosuppressive drugs",
      "Radiation (additive toxicity)"
    ],
    "monitor": [
      "Neuropathy",
      "CBC",
      "GI symptoms",
      "Infusion reactions"
    ],
    "importantInvestigations": [
      "CBC",
      "Renal/hepatic function",
      "Neurological assessment"
    ]
  },
  "SORBITOL + SUCRALOSE": {
    "halfLife": "Not applicable (osmotic sweetener/laxative)",
    "sideEffects": [
      "Bloating",
      "Flatulence",
      "Diarrhea",
      "Abdominal cramps",
      "Nausea"
    ],
    "interactions": [
      "Other laxatives/antimotility drugs (additive/opposite)",
      "Reduced absorption of some drugs"
    ],
    "monitor": [
      "Bowel movements/GI symptoms"
    ],
    "importantInvestigations": [
      "None routine",
      "Electrolytes if high-dose"
    ]
  },
  "TOLTERODINE L TARTARATE": {
    "halfLife": "~2-4 hours (active metabolite longer)",
    "sideEffects": [
      "Dry mouth",
      "Constipation",
      "Blurred vision",
      "Urinary retention",
      "Dizziness",
      "Drowsiness",
      "Tachycardia"
    ],
    "interactions": [
      "Other anticholinergics (additive effects)",
      "CYP3A4 inhibitors (increased levels)",
      "CNS depressants (additive drowsiness)"
    ],
    "monitor": [
      "Dry mouth/constipation/urinary retention",
      "Vision",
      "Heart rate"
    ],
    "importantInvestigations": [
      "None routine",
      "ECG if arrhythmia"
    ]
  },
  "TRANEXAMIC ACID": {
    "halfLife": "~2-3 hours",
    "sideEffects": [
      "Nausea",
      "Diarrhea",
      "Abdominal pain",
      "Headache",
      "Rash",
      "Thrombosis (rare)"
    ],
    "interactions": [
      "Hormonal contraceptives (thrombosis risk)",
      "Anticoagulants (fibrinolysis effects)",
      "Other thrombotic drugs"
    ],
    "monitor": [
      "Bleeding/hemostasis",
      "Thrombosis signs",
      "Renal function"
    ],
    "importantInvestigations": [
      "CBC/bleeding times",
      "Renal function",
      "Fibrinogen if indicated"
    ]
  },
  "TRIMEBUTINE": {
    "halfLife": "~3-5 hours",
    "sideEffects": [
      "Drowsiness",
      "Dizziness",
      "Nausea",
      "Constipation",
      "Dry mouth",
      "Tremor",
      "EPS/tardive dyskinesia (long-term)",
      "Hyperprolactinemia"
    ],
    "interactions": [
      "CNS depressants (additive sedation)",
      "Antipsychotics/antidepressants (EPS)",
      "Anticholinergics (reduced effect)",
      "Alcohol"
    ],
    "monitor": [
      "Sedation/EPS/akathisia",
      "GI symptoms",
      "Prolactin symptoms"
    ],
    "importantInvestigations": [
      "None routine",
      "ECG if cardiac symptoms"
    ]
  },
  "BLOOD-COAGULATION FACTOR VIII": {
    "halfLife": "~8-12 hours",
    "sideEffects": [
      "Infusion-site reactions",
      "Headache",
      "Fever",
      "Rash",
      "Allergic/anaphylaxis (rare)",
      "Thrombosis (rare)"
    ],
    "interactions": [
      "Other factor products/volume expanders",
      "Anticoagulants"
    ],
    "monitor": [
      "Bleeding/hemostasis",
      "Factor levels",
      "Infusion reactions",
      "Thrombosis signs"
    ],
    "importantInvestigations": [
      "Factor VIII level",
      "CBC",
      "Inhibitors if non-response"
    ]
  },
  "CANDESARTAN CILEXETIL + HYDROCHLOROTHIAZIDE": {
    "halfLife": "Candesartan cilexetil ~9 h (active metabolite); HCTZ ~6-15 h",
    "sideEffects": [
      "Dizziness",
      "Hypotension",
      "Hyperkalemia/hypokalemia",
      "Hyperglycemia",
      "Hyperuricemia",
      "Photosensitivity",
      "Fatigue"
    ],
    "interactions": [
      "NSAIDs (reduced effect/renal failure)",
      "Lithium (increased lithium levels)",
      "Potassium supplements/K-sparing diuretics/ACEi (hyperkalemia)",
      "Other antihypertensives (additive hypotension)"
    ],
    "monitor": [
      "Blood pressure",
      "Electrolytes/K/Na",
      "Renal function",
      "Glucose/uric acid"
    ],
    "importantInvestigations": [
      "BMP/K/Na/Cr",
      "Blood pressure",
      "Glucose/uric acid if indicated"
    ]
  },
  "CAPTOPRIL": {
    "halfLife": "~1-2 hours (active metabolite longer)",
    "sideEffects": [
      "Dry cough",
      "Hypotension",
      "Dizziness",
      "Hyperkalemia",
      "Rash",
      "Taste disturbance",
      "Angioedema (rare)"
    ],
    "interactions": [
      "Potassium supplements/K-sparing diuretics/ACEi (hyperkalemia)",
      "NSAIDs (reduced effect/renal failure)",
      "Lithium (increased levels)",
      "Diuretics (additive hypotension)"
    ],
    "monitor": [
      "Blood pressure",
      "Potassium/renal function",
      "Cough",
      "Angioedema"
    ],
    "importantInvestigations": [
      "BMP/K/Cr",
      "Blood pressure"
    ]
  },
  "CISPLATIN": {
    "halfLife": "~30-90 minutes (rapid clearance)",
    "sideEffects": [
      "Nephrotoxicity",
      "Nausea/vomiting",
      "Myelosuppression",
      "Ototoxicity",
      "Peripheral neuropathy",
      "Hypersensitivity/infusion reactions",
      "Fatigue"
    ],
    "interactions": [
      "Other nephro/neurotoxic/myelosuppressive drugs",
      "Radiation (additive toxicity)"
    ],
    "monitor": [
      "Renal function",
      "CBC",
      "Neuropathy/audiometry",
      "Infusion reactions"
    ],
    "importantInvestigations": [
      "Renal function",
      "CBC",
      "Audiometry",
      "Magnesium if nephrotoxicity"
    ]
  },
  "DEXLANSOPRAZOLE": {
    "halfLife": "~1-2 hours (dual delayed release)",
    "sideEffects": [
      "Headache",
      "Diarrhea",
      "Nausea",
      "Abdominal pain",
      "Flatulence",
      "Rash"
    ],
    "interactions": [
      "Clopidogrel (monitor efficacy)",
      "Warfarin (INR)",
      "High-dose methotrexate (monitor)"
    ],
    "monitor": [
      "GI symptoms",
      "Vitamin B12/magnesium if long-term",
      "C. difficile symptoms"
    ],
    "importantInvestigations": [
      "None routine",
      "Vitamin B12/magnesium if long-term"
    ]
  },
  "ERYTHROMYCIN": {
    "halfLife": "~1-2 hours (esters longer)",
    "sideEffects": [
      "GI pain",
      "Nausea",
      "Diarrhea",
      "Vomiting",
      "Abdominal cramps",
      "Rash",
      "QT prolongation",
      "Hepatotoxicity"
    ],
    "interactions": [
      "CYP3A4 substrates (increased levels)",
      "Warfarin/statins/digoxin (monitor)",
      "Other QT-prolonging drugs",
      "Antacids (reduced absorption)"
    ],
    "monitor": [
      "GI symptoms",
      "QT/heart rate",
      "Liver function",
      "Hearing"
    ],
    "importantInvestigations": [
      "ECG/QT if risk",
      "Liver function tests",
      "CBC"
    ]
  },
  "FENOFIBRATE": {
    "halfLife": "~20 minutes (active metabolite longer)",
    "sideEffects": [
      "GI upset",
      "Nausea",
      "Diarrhea",
      "Myalgia",
      "Muscle pain/weakness",
      "Rhabdomyolysis (rare)",
      "Elevated liver enzymes"
    ],
    "interactions": [
      "Statins (myopathy risk)",
      "Warfarin (INR)",
      "Cyclosporine (renal)",
      "Other fibrates"
    ],
    "monitor": [
      "CK/myopathy symptoms",
      "Liver function tests",
      "Renal function",
      "INR with warfarin"
    ],
    "importantInvestigations": [
      "Creatine kinase (if myopathy)",
      "Liver function tests",
      "INR (warfarin)"
    ]
  },
  "LEFLUNOMIDE": {
    "halfLife": "~6 hours (active metabolite much longer)",
    "sideEffects": [
      "Diarrhea",
      "Nausea",
      "Rash",
      "Alopecia",
      "Hepatotoxicity",
      "Cytopenias",
      "Peripheral neuropathy",
      "Teratogenic"
    ],
    "interactions": [
      "Other hepatotoxic/myelosuppressive drugs",
      "Warfarin (INR)",
      "Pyrimethamine"
    ],
    "monitor": [
      "Liver function tests",
      "CBC",
      "Rash/neuropathy",
      "Blood pressure"
    ],
    "importantInvestigations": [
      "Liver function tests",
      "CBC",
      "Pregnancy test"
    ]
  },
  "TAMSULOSIN": {
    "halfLife": "~9-13 hours",
    "sideEffects": [
      "Dizziness",
      "Orthostatic hypotension",
      "Retrograde ejaculation",
      "Rhinitis",
      "Fatigue",
      "Blurred vision"
    ],
    "interactions": [
      "Other antihypertensives/CNS depressants (additive hypotension)",
      "PDE5 inhibitors (hypotension)",
      "CYP3A4 inhibitors (increased levels)"
    ],
    "monitor": [
      "Blood pressure/heart rate",
      "Dizziness/syncope",
      "Ejaculation"
    ],
    "importantInvestigations": [
      "BP/HR",
      "None routine"
    ]
  },
  "TENOXICAM": {
    "halfLife": "~4-6 hours",
    "sideEffects": [
      "GI pain/ulcer/bleeding",
      "Nausea",
      "Diarrhea",
      "Dizziness",
      "Edema",
      "Hypertension",
      "Renal impairment",
      "Rash"
    ],
    "interactions": [
      "Anticoagulants/antiplatelets/SSRIs (bleeding)",
      "ACEi/ARBs/diuretics (renal/antihypertensive)",
      "Lithium/methotrexate (increased levels)",
      "Other NSAIDs (additive)"
    ],
    "monitor": [
      "GI symptoms/bleeding",
      "Blood pressure/renal function",
      "Edema"
    ],
    "importantInvestigations": [
      "Renal function",
      "Liver function tests",
      "CBC/bleeding if indicated"
    ]
  },
  "TIEMONIUM METHYLSULPHATE": {
    "halfLife": "~1-2 hours (variable)",
    "sideEffects": [
      "Dry mouth",
      "Constipation",
      "Blurred vision",
      "Urinary retention",
      "Tachycardia",
      "Heat intolerance",
      "Drowsiness"
    ],
    "interactions": [
      "Other anticholinergics (additive effects)",
      "CNS depressants (additive drowsiness)",
      "MAOIs"
    ],
    "monitor": [
      "Dry mouth/constipation/urinary retention",
      "Heart rate",
      "Vision"
    ],
    "importantInvestigations": [
      "None routine",
      "ECG if arrhythmia"
    ]
  },
  "TRETINOIN": {
    "halfLife": "~0.5-1 hour (metabolites longer)",
    "sideEffects": [
      "Dry skin/lips/mucosa",
      "Photosensitivity",
      "Irritation",
      "Peeling",
      "Redness",
      "Teratogenic"
    ],
    "interactions": [
      "Tetracyclines (intracranial hypertension)",
      "Vitamin A supplements (additive)",
      "Other topical irritants"
    ],
    "monitor": [
      "Skin irritation",
      "Photosensitivity",
      "Pregnancy prevention"
    ],
    "importantInvestigations": [
      "Pregnancy test",
      "None routine"
    ]
  },
  "AMIODARONE": {
    "halfLife": "~40-55 days",
    "sideEffects": [
      "Bradycardia",
      "Hypotension",
      "Arrhythmia",
      "Pulmonary fibrosis/pneumonitis",
      "Hepatotoxicity",
      "Thyroid dysfunction",
      "Corneal deposits",
      "Neuropathy",
      "Skin discoloration",
      "Tremor",
      "Nausea"
    ],
    "interactions": [
      "Many CYP3A4/P-gp substrates (increased levels)",
      "Other antiarrhythmics",
      "Digoxin/warfarin/statins (monitor)"
    ],
    "monitor": [
      "ECG/heart rate",
      "Thyroid/liver/pulmonary",
      "Eyes/neuropathy",
      "INR with warfarin"
    ],
    "importantInvestigations": [
      "ECG",
      "Liver function tests",
      "TSH",
      "Chest imaging if symptoms"
    ]
  },
  "BIOTIN": {
    "halfLife": "Not applicable (vitamin; physiologic)",
    "sideEffects": [
      "Rare allergic rash",
      "GI upset"
    ],
    "interactions": [
      "No significant interactions with common drugs"
    ],
    "monitor": [
      "Allergic reactions",
      "GI symptoms"
    ],
    "importantInvestigations": [
      "None routine"
    ]
  },
  "CALCITONIN": {
    "halfLife": "~10-15 minutes",
    "sideEffects": [
      "Nausea",
      "Vomiting",
      "Diarrhea",
      "Flushing",
      "Injection-site reactions",
      "Hypocalcemia (rare)"
    ],
    "interactions": [
      "Other drugs affecting calcium/PTH (monitor)"
    ],
    "monitor": [
      "Calcium/vitamin D status",
      "GI symptoms",
      "Injection site"
    ],
    "importantInvestigations": [
      "Serum calcium/PTH",
      "None routine"
    ]
  },
  "CALCIUM + MAGNESIUM + VITAMIN D3": {
    "halfLife": "Not applicable (supplement/mineral)",
    "sideEffects": [
      "Constipation (calcium)",
      "Diarrhea (magnesium)",
      "Nausea",
      "Abdominal pain",
      "Hypercalcemia (excess)",
      "Kidney stones"
    ],
    "interactions": [
      "Tetracyclines/quinolones (chelation)",
      "Iron/levothyroxine/antacids (reduced absorption)",
      "Thiazides (hypercalcemia)"
    ],
    "monitor": [
      "GI symptoms",
      "Calcium levels if high-dose",
      "Kidney stones"
    ],
    "importantInvestigations": [
      "Serum calcium/albumin",
      "Renal function if indicated"
    ]
  },
  "CALCIUM + VITAMIN D3": {
    "halfLife": "Not applicable (supplement/mineral)",
    "sideEffects": [
      "Constipation",
      "Nausea",
      "Abdominal pain",
      "Hypercalcemia (excess)",
      "Kidney stones"
    ],
    "interactions": [
      "Tetracyclines/quinolones (chelation)",
      "Iron/levothyroxine/antacids (reduced absorption)",
      "Thiazides (hypercalcemia)"
    ],
    "monitor": [
      "GI symptoms",
      "Calcium levels if high-dose",
      "Kidney stones"
    ],
    "importantInvestigations": [
      "Serum calcium/albumin",
      "Renal function if indicated"
    ]
  },
  "CYCLOSPORIN": {
    "halfLife": "~6-12 hours (variable)",
    "sideEffects": [
      "Nephrotoxicity",
      "Hypertension",
      "Tremor",
      "Hirsutism",
      "Gum hyperplasia",
      "Hyperkalemia",
      "Hypomagnesemia",
      "Infection",
      "Neurotoxicity"
    ],
    "interactions": [
      "CYP3A4 inhibitors/inducers (level changes)",
      "Other nephrotoxic drugs",
      "Magnesium/PPIs (reduced absorption)",
      "Live vaccines (avoid)"
    ],
    "monitor": [
      "Trough levels",
      "Renal function",
      "Blood pressure",
      "Potassium/magnesium",
      "Infection"
    ],
    "importantInvestigations": [
      "Cyclosporine trough",
      "Renal function",
      "Potassium/magnesium",
      "Liver function tests"
    ]
  },
  "CYTARABINE": {
    "halfLife": "~2-10 minutes (short IV infusion)",
    "sideEffects": [
      "Myelosuppression",
      "Nausea/vomiting",
      "Diarrhea",
      "Conjunctivitis",
      "Mucositis",
      "Neuropathy",
      "Rash"
    ],
    "interactions": [
      "Other myelosuppressive drugs",
      "CNS depressants (variable)"
    ],
    "monitor": [
      "CBC",
      "GI/mucosa",
      "Eyes",
      "Neurological status"
    ],
    "importantInvestigations": [
      "CBC",
      "Liver function tests",
      "Renal function"
    ]
  },
  "DEFERASIROX": {
    "halfLife": "~16-24 hours",
    "sideEffects": [
      "Nausea",
      "Diarrhea",
      "Abdominal pain",
      "Rash",
      "Elevated transaminases",
      "Renal failure",
      "Cytopenias",
      "Auditory/ocular toxicity"
    ],
    "interactions": [
      "Other iron chelators (additive)",
      "NSAIDs/ACEi/ARBs/diuretics (renal)",
      "Probiotics"
    ],
    "monitor": [
      "Renal function",
      "Liver function tests",
      "CBC",
      "Hearing/vision",
      "GI symptoms"
    ],
    "importantInvestigations": [
      "Renal function",
      "Liver function tests",
      "CBC",
      "Ferritin",
      "Audiometry/eye exam if indicated"
    ]
  },
  "DEXAMETHASONE + TOBRAMYCIN": {
    "halfLife": "Dexamethasone ~36-54 h; tobramycin ~4-11 h (renal-dependent)",
    "sideEffects": [
      "Local irritation",
      "Burning",
      "Itching",
      "Blurred vision",
      "Increased intraocular pressure/cataracts (long-term ocular)",
      "Allergic reaction",
      "Systemic steroid effects if absorbed"
    ],
    "interactions": [
      "Other steroids/antimicrobials (additive effects)",
      "Live vaccines (avoid)"
    ],
    "monitor": [
      "Local eye/ear response",
      "Intraocular pressure/ocular effects if ocular",
      "Systemic steroid effects"
    ],
    "importantInvestigations": [
      "IOP/ocular exam if ocular",
      "None routine"
    ]
  },
  "DILTIAZEM": {
    "halfLife": "~3-5 hours",
    "sideEffects": [
      "Constipation",
      "Bradycardia",
      "Hypotension",
      "Dizziness",
      "Edema",
      "Headache",
      "Nausea",
      "Heart block"
    ],
    "interactions": [
      "CYP3A4 inhibitors/inducers (level changes)",
      "Beta-blockers/other CCBs/digoxin (bradycardia)",
      "Simvastatin (increased levels)",
      "Tacrolimus/cyclosporine/lithium (monitor)"
    ],
    "monitor": [
      "Heart rate/blood pressure",
      "Constipation",
      "Edema",
      "Heart block"
    ],
    "importantInvestigations": [
      "HR/BP",
      "ECG/PR/HR",
      "Renal/hepatic function"
    ]
  },
  "DORZOLAMIDE + TIMOLOL": {
    "halfLife": "Ocular; ~1-2 hours (variable)",
    "sideEffects": [
      "Local burning/stinging",
      "Blurred vision",
      "Dry eyes",
      "Eye irritation",
      "Bradycardia/hypotension (systemic)",
      "Dizziness"
    ],
    "interactions": [
      "Other beta-blockers/antihypertensives (additive bradycardia/hypotension)",
      "CNS depressants",
      "Carbonic anhydrase inhibitors"
    ],
    "monitor": [
      "Eye response",
      "Heart rate/blood pressure",
      "Local irritation"
    ],
    "importantInvestigations": [
      "Intraocular pressure",
      "HR/BP",
      "None routine"
    ]
  },
  "DOXORUBICIN": {
    "halfLife": "~20-30 minutes (terminal phase longer)",
    "sideEffects": [
      "Myelosuppression",
      "Nausea/vomiting",
      "Mucositis",
      "Alopecia",
      "Cardiotoxicity",
      "Extravasation injury",
      "Hypersensitivity",
      "Diarrhea"
    ],
    "interactions": [
      "Other cardiotoxic/myelosuppressive drugs",
      "Radiation (additive toxicity)",
      "Antacids (reduced absorption)"
    ],
    "monitor": [
      "CBC",
      "Cardiac function/LVEF",
      "GI/mucosa",
      "Infusion/extravasation"
    ],
    "importantInvestigations": [
      "CBC",
      "Cardiac imaging",
      "Liver/renal function"
    ]
  },
  "EMPAGLIFLOZIN + LINAGLIPTIN": {
    "halfLife": "Empagliflozin ~12-13 h; linagliptin ~12 h",
    "sideEffects": [
      "Genital mycotic infections",
      "Urinary tract infections",
      "Polyuria/dehydration",
      "Hypoglycemia (with other drugs)",
      "GI upset",
      "Pancreatitis (rare)"
    ],
    "interactions": [
      "Other hypoglycemics (hypoglycemia)",
      "Diuretics/NSAIDs (renal/volume)",
      "Alcohol"
    ],
    "monitor": [
      "Blood glucose/hypoglycemia",
      "Renal function",
      "Volume/blood pressure",
      "Genital/UTI symptoms"
    ],
    "importantInvestigations": [
      "Blood glucose/HbA1c",
      "Renal function"
    ]
  },
  "ENALAPRIL": {
    "halfLife": "~1-2 hours (active metabolite ~11 h)",
    "sideEffects": [
      "Dry cough",
      "Hypotension",
      "Dizziness",
      "Hyperkalemia",
      "Rash",
      "Taste disturbance",
      "Angioedema (rare)"
    ],
    "interactions": [
      "Potassium supplements/K-sparing diuretics/ACEi (hyperkalemia)",
      "NSAIDs (reduced effect/renal failure)",
      "Lithium (increased levels)",
      "Diuretics (additive hypotension)"
    ],
    "monitor": [
      "Blood pressure",
      "Potassium/renal function",
      "Cough",
      "Angioedema"
    ],
    "importantInvestigations": [
      "BMP/K/Cr",
      "Blood pressure"
    ]
  },
  "FLUOXETINE + OLANZAPINE": {
    "halfLife": "Fluoxetine ~1-3 days (active metabolite longer); olanzapine ~30-40 h",
    "sideEffects": [
      "Insomnia",
      "Nausea",
      "Headache",
      "Somnolence",
      "Weight gain",
      "Edema",
      "Constipation",
      "Hypersalivation"
    ],
    "interactions": [
      "CYP2D6 inhibitors (increased fluoxetine)",
      "CNS depressants (additive sedation)",
      "Other antidepressants/antipsychotics (additive effects)",
      "NSAIDs/antiplatelets (bleeding risk)"
    ],
    "monitor": [
      "Mood/sedation/weight",
      "Metabolic parameters (glucose/weight)",
      "EPS/akathisia",
      "Blood pressure"
    ],
    "importantInvestigations": [
      "Glucose/weight",
      "Lipids",
      "None routine",
      "ECG if cardiac symptoms"
    ]
  },
  "GEMCITABINE": {
    "halfLife": "~1-2 hours (active metabolite)",
    "sideEffects": [
      "Myelosuppression",
      "Nausea/vomiting",
      "Flu-like symptoms",
      "Rash",
      "Edema",
      "Hepatotoxicity",
      "Pneumonitis"
    ],
    "interactions": [
      "Other myelosuppressive drugs",
      "Radiation (additive toxicity)",
      "Fluoxetine (increased gemcitabine exposure)"
    ],
    "monitor": [
      "CBC",
      "GI/flu-like symptoms",
      "Liver function",
      "Pulmonary status"
    ],
    "importantInvestigations": [
      "CBC",
      "Liver function tests",
      "Renal function",
      "Chest imaging if pulmonary symptoms"
    ]
  },
  "HYDROXOCOBALAMIN": {
    "halfLife": "~1-2 hours (variable)",
    "sideEffects": [
      "Injection-site reactions",
      "Nausea",
      "Headache",
      "Rash",
      "Hypersensitivity (rare)"
    ],
    "interactions": [
      "No significant interactions with common drugs"
    ],
    "monitor": [
      "Injection site",
      "Allergic reactions"
    ],
    "importantInvestigations": [
      "None routine"
    ]
  },
  "ISOSORBIDE DINITRATE": {
    "halfLife": "~1-2 hours",
    "sideEffects": [
      "Headache",
      "Dizziness",
      "Hypotension",
      "Flushing",
      "Tachycardia",
      "Nausea"
    ],
    "interactions": [
      "PDE5 inhibitors (severe hypotension)",
      "Other antihypertensives/ED drugs",
      "Alcohol"
    ],
    "monitor": [
      "Blood pressure/heart rate",
      "Headache/dizziness",
      "Response"
    ],
    "importantInvestigations": [
      "BP/HR",
      "None routine",
      "ECG if chest pain"
    ]
  },
  "ISOSORBIDE-5-MONONITRATE": {
    "halfLife": "~4-6 hours",
    "sideEffects": [
      "Headache",
      "Dizziness",
      "Hypotension",
      "Flushing",
      "Nausea"
    ],
    "interactions": [
      "PDE5 inhibitors (severe hypotension)",
      "Other antihypertensives",
      "Alcohol"
    ],
    "monitor": [
      "Blood pressure/heart rate",
      "Headache/dizziness"
    ],
    "importantInvestigations": [
      "BP/HR",
      "None routine"
    ]
  },
  "LENALIDOMIDE": {
    "halfLife": "~3 hours",
    "sideEffects": [
      "Myelosuppression",
      "Diarrhea",
      "Fatigue",
      "Rash",
      "Thromboembolism",
      "Hepatotoxicity",
      "Teratogenic"
    ],
    "interactions": [
      "Other myelosuppressive drugs",
      "Anticoagulants/antiplatelets (thrombosis/bleeding)",
      "Live vaccines (avoid)"
    ],
    "monitor": [
      "CBC",
      "Thrombosis signs",
      "Rash/hepatic",
      "Pregnancy prevention"
    ],
    "importantInvestigations": [
      "CBC",
      "Liver function tests",
      "Pregnancy test"
    ]
  },
  "MENTHOL + CAMPHOR": {
    "halfLife": "Not applicable (topical)",
    "sideEffects": [
      "Local irritation",
      "Burning",
      "Itching",
      "Rash",
      "Allergic contact dermatitis"
    ],
    "interactions": [
      "No significant systemic interactions; avoid eyes/broken skin"
    ],
    "monitor": [
      "Local skin reaction"
    ],
    "importantInvestigations": [
      "None routine; patch test if allergic"
    ]
  },
  "MOUTH WASH FORMULA": {
    "halfLife": "Not applicable (oral rinse)",
    "sideEffects": [
      "Local irritation",
      "Burning",
      "Taste alteration",
      "Dry mouth",
      "Allergic reaction"
    ],
    "interactions": [
      "No significant systemic interactions; separate from toothpaste if advised"
    ],
    "monitor": [
      "Oral symptoms"
    ],
    "importantInvestigations": [
      "None routine; patch test if allergic"
    ]
  },
  "PITAVASTATIN": {
    "halfLife": "~1-2 hours (active)",
    "sideEffects": [
      "Myalgia",
      "Muscle pain/weakness",
      "Rhabdomyolysis (rare)",
      "Headache",
      "Nausea",
      "AST/ALT elevations"
    ],
    "interactions": [
      "CYP2C9 inhibitors (increased levels)",
      "Fibrates/niacin/cyclosporine (myopathy risk)",
      "Warfarin (INR)"
    ],
    "monitor": [
      "CK/myopathy symptoms",
      "Liver function tests",
      "INR with warfarin",
      "Lipid panel"
    ],
    "importantInvestigations": [
      "Creatine kinase (if myopathy)",
      "Liver function tests",
      "INR (warfarin)"
    ]
  },
  "POLYSILOXANE": {
    "halfLife": "Not applicable (gastrointestinal/protective)",
    "sideEffects": [
      "Rare GI upset",
      "Allergic reaction"
    ],
    "interactions": [
      "May reduce absorption of some drugs"
    ],
    "monitor": [
      "GI symptoms"
    ],
    "importantInvestigations": [
      "None routine"
    ]
  },
  "RIFAMPICIN": {
    "halfLife": "~2-3 hours",
    "sideEffects": [
      "Orange body fluids",
      "Nausea",
      "GI upset",
      "Liver toxicity",
      "Flu-like symptoms",
      "Thrombocytopenia",
      "Interstitial nephritis"
    ],
    "interactions": [
      "Strong CYP inducers (decreased levels of many drugs)",
      "Warfarin/antiretrovirals/statins/oral contraceptives"
    ],
    "monitor": [
      "Liver function tests",
      "CBC",
      "Renal function",
      "Adherence",
      "Orange fluids"
    ],
    "importantInvestigations": [
      "Liver function tests",
      "CBC",
      "Renal function"
    ]
  },
  "SEMAGLUTIDE": {
    "halfLife": "~1 week",
    "sideEffects": [
      "Nausea",
      "Vomiting",
      "Diarrhea",
      "Constipation",
      "Abdominal pain",
      "Decreased appetite",
      "Fatigue",
      "Pancreatitis (rare)",
      "Gallbladder disease"
    ],
    "interactions": [
      "Other hypoglycemics (hypoglycemia)",
      "Drugs delayed by gastric emptying"
    ],
    "monitor": [
      "GI symptoms",
      "Blood glucose/hypoglycemia",
      "Weight",
      "Gallbladder/pancreas symptoms"
    ],
    "importantInvestigations": [
      "Blood glucose/HbA1c",
      "Gallbladder/pancreas assessment if symptoms"
    ]
  },
  "SILODOSIN": {
    "halfLife": "~5-7 hours",
    "sideEffects": [
      "Dizziness",
      "Retrograde ejaculation",
      "Orthostatic hypotension",
      "Rhinitis",
      "Fatigue",
      "Headache"
    ],
    "interactions": [
      "Other antihypertensives/CNS depressants (additive hypotension)",
      "PDE5 inhibitors",
      "CYP3A4 inhibitors (increased levels)"
    ],
    "monitor": [
      "Blood pressure/heart rate",
      "Dizziness/syncope",
      "Ejaculation"
    ],
    "importantInvestigations": [
      "BP/HR",
      "None routine"
    ]
  },
  "SILYMARIN(MILK THISTLE EXTRACT)": {
    "halfLife": "~5-6 hours",
    "sideEffects": [
      "GI upset",
      "Nausea",
      "Diarrhea",
      "Headache",
      "Rash",
      "Allergic reaction"
    ],
    "interactions": [
      "May affect CYP/PPAR activity (monitor)"
    ],
    "monitor": [
      "GI symptoms",
      "Allergic reactions"
    ],
    "importantInvestigations": [
      "None routine"
    ]
  },
  "SODIUM BICARBONATE": {
    "halfLife": "~15-30 minutes (metabolic effect)",
    "sideEffects": [
      "Bloating",
      "Gas",
      "Nausea",
      "Hypokalemia",
      "Metabolic alkalosis",
      "Sodium/fluid overload",
      "Irritation"
    ],
    "interactions": [
      "Other antacids/acid-reducing drugs",
      "Lithium (increased levels)",
      "Salicylates (altered levels)",
      "Tetracyclines/quinolones (reduced absorption)"
    ],
    "monitor": [
      "GI symptoms",
      "Electrolytes/K/CO2",
      "Sodium/volume status"
    ],
    "importantInvestigations": [
      "BMP/K/CO2",
      "None routine"
    ]
  },
  "WARFARIN": {
    "halfLife": "~20-60 hours (variable)",
    "sideEffects": [
      "Bleeding/bruising",
      "Nosebleeds",
      "GI bleeding",
      "Skin necrosis (rare)",
      "Purple toes"
    ],
    "interactions": [
      "Many drugs (antibiotics, NSAIDs, antiplatelets, SSRIs, amiodarone, etc.)",
      "Vitamin K-containing foods (variable effect)",
      "Other anticoagulants/antiplatelets (additive bleeding)"
    ],
    "monitor": [
      "INR/bleeding",
      "Bleeding signs",
      "Liver/renal function"
    ],
    "importantInvestigations": [
      "INR",
      "CBC",
      "Liver/renal function"
    ]
  },
  "AMLODIPINE + INDAPAMIDE + PERINDOPRIL": {
    "halfLife": "Amlodipine ~30-50 h; indapamide ~12-18 h; perindopril ~3-10 h (active metabolite longer)",
    "sideEffects": [
      "Dizziness",
      "Hypotension",
      "Peripheral edema",
      "Dry cough (perindopril)",
      "Hyperkalemia",
      "Fatigue"
    ],
    "interactions": [
      "NSAIDs (reduced effect/renal failure)",
      "Potassium supplements/K-sparing diuretics/ACEi (hyperkalemia)",
      "Lithium (increased levels)",
      "Other antihypertensives (additive hypotension)"
    ],
    "monitor": [
      "Blood pressure",
      "Potassium/renal function",
      "Cough",
      "Edema"
    ],
    "importantInvestigations": [
      "BMP/K/Cr",
      "Blood pressure"
    ]
  },
  "BAMBUTEROL": {
    "halfLife": "~4-6 hours (terbutaline active)",
    "sideEffects": [
      "Tremor",
      "Palpitations",
      "Tachycardia",
      "Nervousness",
      "Headache",
      "Insomnia",
      "Muscle cramps"
    ],
    "interactions": [
      "Other beta-agonists/CNS stimulants",
      "Digoxin (arrhythmias)",
      "MAOIs (hypertensive crisis)",
      "Beta-blockers (reduced effect)"
    ],
    "monitor": [
      "Heart rate",
      "Tremor",
      "Blood pressure"
    ],
    "importantInvestigations": [
      "HR/ECG",
      "None routine"
    ]
  },
  "CARBIDOPA + LEVODOPA": {
    "halfLife": "Carbidopa ~2 hours; levodopa ~1-2 hours (carbidopa extends)",
    "sideEffects": [
      "Nausea",
      "Vomiting",
      "Dizziness",
      "Dyskinesia",
      "Orthostatic hypotension",
      "Hallucinations",
      "Sleepiness",
      "Involuntary movements"
    ],
    "interactions": [
      "Antipsychotics/antidepressants (variable/psychiatric effects)",
      "MAOIs (hypertensive crisis)",
      "Antihypertensives (hypotension)",
      "Iron/antacids (reduced absorption)",
      "High-protein diet (variable)"
    ],
    "monitor": [
      "Motor symptoms/dyskinesia",
      "Blood pressure",
      "GI symptoms",
      "Psychiatric symptoms"
    ],
    "importantInvestigations": [
      "None routine",
      "BP if orthostatic symptoms"
    ]
  },
  "CHONDROITIN + GLUCOSAMINE + METHYL SULPHONYL METHANE": {
    "halfLife": "Not applicable (supplement)",
    "sideEffects": [
      "GI upset",
      "Nausea",
      "Diarrhea",
      "Rash",
      "Allergic reaction"
    ],
    "interactions": [
      "Warfarin (INR effects reported)",
      "Other supplements (variable)"
    ],
    "monitor": [
      "GI symptoms",
      "Bleeding/INR if warfarin"
    ],
    "importantInvestigations": [
      "INR if warfarin",
      "None routine"
    ]
  },
  "CYANOCOBALAMIN": {
    "halfLife": "~1-2 hours (variable)",
    "sideEffects": [
      "Injection-site reactions",
      "Nausea",
      "Headache",
      "Rash",
      "Hypokalemia (rare)"
    ],
    "interactions": [
      "No significant interactions with common drugs"
    ],
    "monitor": [
      "Injection site",
      "Allergic reactions"
    ],
    "importantInvestigations": [
      "None routine"
    ]
  },
  "CYCLOBENZAPRINE": {
    "halfLife": "~8-12 hours",
    "sideEffects": [
      "Drowsiness",
      "Dizziness",
      "Dry mouth",
      "Headache",
      "Nausea",
      "Constipation",
      "Fatigue"
    ],
    "interactions": [
      "CNS depressants/alcohol (additive sedation)",
      "MAOIs (avoid)",
      "Other anticholinergics",
      "SSRIs (variable)"
    ],
    "monitor": [
      "Drowsiness/dizziness",
      "Dry mouth",
      "GI symptoms"
    ],
    "importantInvestigations": [
      "None routine",
      "ECG if cardiac symptoms"
    ]
  },
  "DOCETAXEL": {
    "halfLife": "~3-6 hours (terminal phase longer)",
    "sideEffects": [
      "Myelosuppression",
      "Neuropathy",
      "Alopecia",
      "Fluid retention",
      "Hypersensitivity",
      "Nail changes",
      "Fatigue"
    ],
    "interactions": [
      "Other myelosuppressive/neurotoxic drugs",
      "Corticosteroids (component)",
      "Radiation (additive toxicity)"
    ],
    "monitor": [
      "CBC",
      "Neuropathy",
      "Fluid retention",
      "Infusion reactions"
    ],
    "importantInvestigations": [
      "CBC",
      "Liver/renal function",
      "Cardiac if indicated"
    ]
  },
  "EPIRUBICIN": {
    "halfLife": "~1-2 hours (terminal phase longer)",
    "sideEffects": [
      "Myelosuppression",
      "Nausea/vomiting",
      "Mucositis",
      "Cardiotoxicity",
      "Alopecia",
      "Extravasation injury",
      "Hypersensitivity"
    ],
    "interactions": [
      "Other cardiotoxic/myelosuppressive drugs",
      "Radiation (additive toxicity)"
    ],
    "monitor": [
      "CBC",
      "Cardiac function",
      "GI/mucosa",
      "Infusion/extravasation"
    ],
    "importantInvestigations": [
      "CBC",
      "Cardiac imaging",
      "Liver/renal function"
    ]
  },
  "EXTRA CARE MILK FORMULA": {
    "halfLife": "Not applicable (food/product)",
    "sideEffects": [
      "Allergic reactions",
      "GI upset",
      "Constipation",
      "Diarrhea",
      "Spitting",
      "Rash"
    ],
    "interactions": [
      "Not applicable"
    ],
    "monitor": [
      "Weight/growth",
      "GI symptoms",
      "Allergic reactions"
    ],
    "importantInvestigations": [
      "None routine; allergy testing if indicated"
    ]
  },
  "FELODIPINE": {
    "halfLife": "~15-25 hours",
    "sideEffects": [
      "Dizziness",
      "Flushing",
      "Headache",
      "Edema",
      "Fatigue",
      "Palpitations"
    ],
    "interactions": [
      "CYP3A4 inhibitors (increased levels)",
      "Other antihypertensives (additive hypotension)",
      "Grapefruit"
    ],
    "monitor": [
      "Blood pressure",
      "Edema",
      "Dizziness"
    ],
    "importantInvestigations": [
      "BP/HR",
      "None routine"
    ]
  },
  "HALOTHANE": {
    "halfLife": "Inhaled; ~1-2 hours (variable)",
    "sideEffects": [
      "Dizziness",
      "Drowsiness",
      "Nausea",
      "Arrhythmia",
      "Hepatotoxicity",
      "Malignant hyperthermia (rare)",
      "Apnea"
    ],
    "interactions": [
      "Other anesthetics/CNS depressants (additive)",
      "Ephedrine/phenylephrine (arrhythmia)",
      "Beta-blockers (variable)"
    ],
    "monitor": [
      "ECG/HR/BP",
      "Respiratory status",
      "Liver",
      "Temperature"
    ],
    "importantInvestigations": [
      "ECG",
      "Liver function tests",
      "Labs if indicated"
    ]
  },
  "HUMAN MENOPAUSAL GONADOTROPHIN (FSH + LH)": {
    "halfLife": "~20-30 hours (variable)",
    "sideEffects": [
      "Injection-site reactions",
      "Abdominal pain/bloating",
      "Ovarian hyperstimulation syndrome",
      "Nausea",
      "Headache",
      "Rash",
      "Multiple pregnancy"
    ],
    "interactions": [
      "Other fertility drugs/ART",
      "Thyroid medications (variable)"
    ],
    "monitor": [
      "Ovarian response",
      "Estradiol/ultrasound",
      "Abdominal pain/bleeding",
      "Pregnancy"
    ],
    "importantInvestigations": [
      "Estradiol/ultrasound",
      "CBC if OHSS",
      "Pregnancy test"
    ]
  },
  "HYPO-ALLERGENIC MILK FORMULA": {
    "halfLife": "Not applicable (food/product)",
    "sideEffects": [
      "Allergic reactions",
      "GI upset",
      "Constipation",
      "Diarrhea",
      "Spitting",
      "Rash"
    ],
    "interactions": [
      "Not applicable"
    ],
    "monitor": [
      "Weight/growth",
      "GI symptoms",
      "Allergic reactions"
    ],
    "importantInvestigations": [
      "None routine; allergy testing if indicated"
    ]
  },
  "LACTOSE FREE MILK FORMULA": {
    "halfLife": "Not applicable (food/product)",
    "sideEffects": [
      "Allergic reactions",
      "GI upset",
      "Constipation",
      "Diarrhea",
      "Spitting",
      "Rash"
    ],
    "interactions": [
      "Not applicable"
    ],
    "monitor": [
      "Weight/growth",
      "GI symptoms",
      "Allergic reactions"
    ],
    "importantInvestigations": [
      "None routine; allergy testing if indicated"
    ]
  },
  "MESALAZINE(MESALAMINE)(5-ASA)(5-AMINOSALICYLIC ACID)": {
    "halfLife": "~1-2 hours (variable)",
    "sideEffects": [
      "Nausea",
      "Diarrhea",
      "Abdominal pain",
      "Headache",
      "Rash",
      "Colitis exacerbation",
      "Pancreatitis",
      "Pericarditis",
      "Interstitial nephritis"
    ],
    "interactions": [
      "Other drugs (variable)"
    ],
    "monitor": [
      "GI symptoms",
      "Renal function",
      "CBC",
      "Pancreatitis/pericarditis symptoms"
    ],
    "importantInvestigations": [
      "Renal function",
      "CBC",
      "Liver function tests",
      "Amylase/lipase if symptoms"
    ]
  },
  "NIMESULIDE": {
    "halfLife": "~2-3 hours",
    "sideEffects": [
      "GI pain/ulcer/bleeding",
      "Nausea",
      "Diarrhea",
      "Dizziness",
      "Rash",
      "Hepatic toxicity"
    ],
    "interactions": [
      "Anticoagulants/antiplatelets/SSRIs (bleeding)",
      "ACEi/ARBs/diuretics (renal)",
      "Other NSAIDs",
      "Lithium (increased levels)"
    ],
    "monitor": [
      "GI symptoms/bleeding",
      "Liver function",
      "BP/renal function"
    ],
    "importantInvestigations": [
      "Liver function tests",
      "Renal function",
      "CBC/bleeding if indicated"
    ]
  },
  "SIMETHICONE": {
    "halfLife": "Not applicable (antifoaming)",
    "sideEffects": [
      "Rare GI upset",
      "Allergic reaction"
    ],
    "interactions": [
      "May reduce absorption of some drugs"
    ],
    "monitor": [
      "GI symptoms"
    ],
    "importantInvestigations": [
      "None routine"
    ]
  },
  "SPIRONOLACTONE": {
    "halfLife": "~1.5 hours (active metabolite longer)",
    "sideEffects": [
      "Hyperkalemia",
      "Dizziness",
      "GI upset",
      "Gynecomastia",
      "Breast tenderness",
      "Menstrual irregularities",
      "Lethargy"
    ],
    "interactions": [
      "Potassium supplements/K-sparing/ACEi/ARBs (hyperkalemia)",
      "Other diuretics",
      "NSAIDs"
    ],
    "monitor": [
      "Potassium/renal function",
      "Blood pressure",
      "Gynecomastia/breast symptoms"
    ],
    "importantInvestigations": [
      "BMP/K/Cr",
      "Blood pressure"
    ]
  },
  "VORICONAZOLE": {
    "halfLife": "~6 hours (variable)",
    "sideEffects": [
      "Visual disturbances",
      "Nausea",
      "Headache",
      "Rash",
      "Liver toxicity",
      "QT prolongation",
      "Hallucinations"
    ],
    "interactions": [
      "CYP3A4/CYP2C19 substrates/inducers",
      "Warfarin",
      "Statins",
      "Rifampin/phenytoin",
      "Acid-reducing agents"
    ],
    "monitor": [
      "Visual symptoms",
      "Liver function",
      "QT/HR",
      "Rash"
    ],
    "importantInvestigations": [
      "Liver function tests",
      "ECG/QT",
      "Therapeutic drug level if indicated"
    ]
  },
  "ALENDRONATE + VITAMIN D3": {
    "halfLife": "Alendronate ~15 h plasma (bone retention much longer); vitamin D 2-3 weeks",
    "sideEffects": [
      "Esophageal irritation/ulcer",
      "Bone/joint pain",
      "Musculoskeletal pain",
      "Nausea",
      "Hypercalcemia (vitamin D excess)",
      "Kidney stones"
    ],
    "interactions": [
      "Calcium/antacids/iron (alendronate reduced absorption)",
      "Thiazides (hypercalcemia)",
      "Other oral drugs (separate administration)"
    ],
    "monitor": [
      "GI/esophageal pain",
      "Bone pain",
      "Calcium/vitamin D"
    ],
    "importantInvestigations": [
      "Calcium/vitamin D/renal if indicated",
      "None routine"
    ]
  },
  "ALOGLIPTIN": {
    "halfLife": "~12 hours",
    "sideEffects": [
      "Hypoglycemia (with other drugs)",
      "Nasopharyngitis",
      "Headache",
      "Upper respiratory infection",
      "Pancreatitis (rare)",
      "Joint pain",
      "Bullous pemphigoid (rare)"
    ],
    "interactions": [
      "Other hypoglycemics (hypoglycemia)",
      "Strong CYP3A4/2C8 inducers (decreased levels)"
    ],
    "monitor": [
      "Blood glucose/hypoglycemia",
      "Pancreatitis symptoms",
      "Joints/skin"
    ],
    "importantInvestigations": [
      "Blood glucose/HbA1c",
      "Lipase if symptoms"
    ]
  },
  "AZATHIOPRINE": {
    "halfLife": "~4-5 hours (metabolites)",
    "sideEffects": [
      "Myelosuppression",
      "Infections",
      "Nausea",
      "Rash",
      "Liver toxicity",
      "Pancreatitis",
      "Allergic reaction"
    ],
    "interactions": [
      "Allopurinol (increased levels/marrow suppression)",
      "Other immunosuppressants/myelosuppressive drugs",
      "ACEi? (increased levels)",
      "Live vaccines (avoid)"
    ],
    "monitor": [
      "CBC",
      "Liver function",
      "Infections",
      "Pancreatitis"
    ],
    "importantInvestigations": [
      "CBC",
      "Liver function tests",
      "TPMT/NUDT15 if indicated"
    ]
  },
  "BETAMETHASONE + SALICYLIC ACID": {
    "halfLife": "Not applicable (topical)",
    "sideEffects": [
      "Local irritation",
      "Dryness",
      "Burning",
      "Itching",
      "Skin thinning",
      "Striae",
      "Allergic contact dermatitis"
    ],
    "interactions": [
      "No significant systemic interactions; avoid occlusive/broken skin"
    ],
    "monitor": [
      "Local skin reaction",
      "Skin atrophy/thinning"
    ],
    "importantInvestigations": [
      "None routine; patch test if allergic"
    ]
  },
  "BEVACIZUMAB": {
    "halfLife": "~20 days",
    "sideEffects": [
      "Hypertension",
      "Proteinuria",
      "Bleeding/hemorrhage",
      "Thrombosis",
      "GI perforation",
      "Surgery/healing complications",
      "Fatigue",
      "Rash"
    ],
    "interactions": [
      "Other anti-angiogenic/cytotoxic drugs",
      "Anticoagulants/antiplatelets (bleeding)"
    ],
    "monitor": [
      "Blood pressure",
      "Urine protein",
      "Bleeding/thrombosis",
      "GI perforation/surgery"
    ],
    "importantInvestigations": [
      "Blood pressure",
      "Urine protein",
      "Imaging if symptoms"
    ]
  },
  "BISACODYL": {
    "halfLife": "Not systemically absorbed (colon activation)",
    "sideEffects": [
      "Cramping",
      "Diarrhea",
      "Nausea",
      "Abdominal pain",
      "Rectal irritation"
    ],
    "interactions": [
      "Other laxatives (additive)",
      "Antimotility drugs (reduced effect)"
    ],
    "monitor": [
      "Bowel movements",
      "GI symptoms"
    ],
    "importantInvestigations": [
      "None routine",
      "Electrolytes if high-dose"
    ]
  },
  "BROMAZEPAM": {
    "halfLife": "~10-20 hours (active metabolites longer)",
    "sideEffects": [
      "Drowsiness",
      "Dizziness",
      "Fatigue",
      "Ataxia",
      "Memory problems",
      "Dependency/withdrawal"
    ],
    "interactions": [
      "CNS depressants/alcohol (additive sedation)",
      "Other sedatives",
      "Opioids"
    ],
    "monitor": [
      "Drowsiness/ataxia",
      "Dependency/withdrawal"
    ],
    "importantInvestigations": [
      "None routine",
      "ECG if cardiac symptoms"
    ]
  },
  "CEFOPERAZONE + SULBACTAM": {
    "halfLife": "~1-2 hours (renal-dependent)",
    "sideEffects": [
      "Diarrhea",
      "Nausea",
      "Rash",
      "Injection-site reactions",
      "Eosinophilia",
      "Leukopenia",
      "C. difficile infection",
      "Hypoprothrombinemia/bleeding",
      "Allergic reactions"
    ],
    "interactions": [
      "Warfarin (INR/bleeding)",
      "Probenecid (increased levels)",
      "Methotrexate (variable)"
    ],
    "monitor": [
      "INR/bleeding",
      "Rash/hypersensitivity",
      "Renal/hepatic function",
      "Injection site"
    ],
    "importantInvestigations": [
      "INR with warfarin",
      "Renal/hepatic function",
      "CBC"
    ]
  },
  "CHLORPHENIRAMINE": {
    "halfLife": "~12-43 hours (variable)",
    "sideEffects": [
      "Drowsiness",
      "Dry mouth",
      "Blurred vision",
      "Constipation",
      "Urinary retention",
      "Dizziness",
      "Headache"
    ],
    "interactions": [
      "Alcohol/CNS depressants (additive drowsiness)",
      "Other antihistamines (additive)",
      "MAOIs (avoid)"
    ],
    "monitor": [
      "Drowsiness/dry mouth",
      "Urinary retention",
      "Vision"
    ],
    "importantInvestigations": [
      "None routine"
    ]
  },
  "CITRIC ACID + SODIUM BICARBONTE + TARTARIC ACID": {
    "halfLife": "~1-2 hours (rapid)",
    "sideEffects": [
      "Bloating",
      "Gas",
      "Belching",
      "GI irritation",
      "Hypokalemia (large doses)"
    ],
    "interactions": [
      "Other antacids/acid-reducing drugs",
      "Tetracyclines/quinolones (chelation)",
      "Sodium load/volume overload"
    ],
    "monitor": [
      "GI symptoms",
      "Electrolytes/K/CO2 if large doses"
    ],
    "importantInvestigations": [
      "BMP/K/CO2 if large doses"
    ]
  },
  "DESMOPRESSIN ACETATE": {
    "halfLife": "~2-4 hours (IV/SC; nasal response longer)",
    "sideEffects": [
      "Headache",
      "Nausea",
      "Dizziness",
      "Hyponatremia",
      "Nasal congestion"
    ],
    "interactions": [
      "Other drugs causing hyponatremia/SIADH",
      "Fluids (hyponatremia risk)"
    ],
    "monitor": [
      "Serum sodium",
      "Weight/volume status",
      "Urine output"
    ],
    "importantInvestigations": [
      "Serum sodium",
      "Serum osmolality if symptomatic"
    ]
  },
  "DIAPER RASH": {
    "halfLife": "Not applicable (topical/symptomatic)",
    "sideEffects": [
      "Local irritation",
      "Burning",
      "Dryness",
      "Allergic contact dermatitis"
    ],
    "interactions": [
      "No significant interactions; avoid occlusive products"
    ],
    "monitor": [
      "Local skin reaction"
    ],
    "importantInvestigations": [
      "None routine; patch test if allergic"
    ]
  },
  "ECONAZOLE": {
    "halfLife": "~24-42 hours",
    "sideEffects": [
      "Local irritation",
      "Burning",
      "Itching",
      "Redness",
      "Dryness"
    ],
    "interactions": [
      "No significant systemic interactions with common drugs"
    ],
    "monitor": [
      "Local skin reaction"
    ],
    "importantInvestigations": [
      "None routine; patch test if allergic"
    ]
  },
  "EPLERENONE": {
    "halfLife": "~1-2 hours (active metabolites longer)",
    "sideEffects": [
      "Hyperkalemia",
      "Dizziness",
      "GI upset",
      "Headache",
      "Breast tenderness"
    ],
    "interactions": [
      "Potassium supplements/K-sparing/ACEi/ARBs/NSAIDs (hyperkalemia)",
      "Other diuretics"
    ],
    "monitor": [
      "Potassium/renal function",
      "Blood pressure"
    ],
    "importantInvestigations": [
      "BMP/K/Cr",
      "Blood pressure"
    ]
  },
  "ETHINYL ESTRADIOL + DROSPIRENONE": {
    "halfLife": "Ethinyl estradiol ~12-24 h; drospirenone ~24 h",
    "sideEffects": [
      "Nausea",
      "Breast tenderness",
      "Headache",
      "Breakthrough bleeding",
      "VTE risk (rare)",
      "Hyperkalemia (drospirenone)"
    ],
    "interactions": [
      "Enzyme inducers (reduced contraceptive effect)",
      "K-sparing/ACEi/ARBs/NSAIDs (hyperkalemia)",
      "Other contraceptives (variable)"
    ],
    "monitor": [
      "Blood pressure",
      "Breakthrough bleeding",
      "VTE symptoms",
      "Potassium if high dose"
    ],
    "importantInvestigations": [
      "Blood pressure",
      "Potassium/renal if indicated"
    ]
  },
  "FINASTERIDE": {
    "halfLife": "~6-8 hours",
    "sideEffects": [
      "Decreased libido",
      "Erectile dysfunction",
      "Ejaculation disorder",
      "Gynecomastia",
      "Mood changes"
    ],
    "interactions": [
      "No significant interactions with common drugs"
    ],
    "monitor": [
      "Sexual function",
      "Mood"
    ],
    "importantInvestigations": [
      "None routine",
      "PSA interpretation if applicable"
    ]
  },
  "HYDROCHLOROTHIAZIDE + RAMIPRIL": {
    "halfLife": "HCTZ ~6-15 h; ramipril ~13-17 h (active metabolite longer)",
    "sideEffects": [
      "Dizziness",
      "Hypotension",
      "Dry cough",
      "Hyperkalemia",
      "Hyperuricemia",
      "Hyperglycemia",
      "Photosensitivity"
    ],
    "interactions": [
      "NSAIDs (reduced effect/renal failure)",
      "Potassium supplements/K-sparing/ACEi (hyperkalemia)",
      "Lithium (increased levels)",
      "Other antihypertensives (additive hypotension)"
    ],
    "monitor": [
      "Blood pressure",
      "Potassium/renal function",
      "Uric acid/glucose if indicated"
    ],
    "importantInvestigations": [
      "BMP/K/Cr",
      "Blood pressure"
    ]
  },
  "INSULIN NEUTRAL HUMAN + INSULIN ISOPHANE PROTAMINE HUMAN": {
    "halfLife": "~4-12 hours (variable)",
    "sideEffects": [
      "Hypoglycemia",
      "Weight gain",
      "Injection-site lipohypertrophy",
      "Hypokalemia"
    ],
    "interactions": [
      "Other hypoglycemics (hypoglycemia)",
      "Beta-blockers (mask hypoglycemia)",
      "MAOIs (variable)"
    ],
    "monitor": [
      "Blood glucose/hypoglycemia",
      "Injection sites"
    ],
    "importantInvestigations": [
      "Blood glucose/HbA1c"
    ]
  },
  "ISOFLURANE": {
    "halfLife": "Inhaled; elimination depends on perfusion/ventilation",
    "sideEffects": [
      "Dizziness",
      "Drowsiness",
      "Nausea",
      "Arrhythmia",
      "Apnea"
    ],
    "interactions": [
      "Other anesthetics/CNS depressants (additive)",
      "Ephedrine/phenylephrine (arrhythmia)",
      "Beta-blockers (variable)"
    ],
    "monitor": [
      "ECG/HR/BP",
      "Respiratory status",
      "Temperature"
    ],
    "importantInvestigations": [
      "ECG",
      "Labs if indicated"
    ]
  },
  "LINAGLIPTIN + METFORMIN": {
    "halfLife": "Linagliptin ~12 h; metformin ~4-6 h (renal)",
    "sideEffects": [
      "Hypoglycemia (with other drugs)",
      "GI upset",
      "Vitamin B12 deficiency (long-term)",
      "Lactic acidosis (rare)",
      "Pancreatitis (rare)"
    ],
    "interactions": [
      "Other hypoglycemics (hypoglycemia)",
      "Contrast media (hold metformin)",
      "Strong enzyme inducers (variable)"
    ],
    "monitor": [
      "Blood glucose/hypoglycemia",
      "GI symptoms",
      "Renal function",
      "Vitamin B12 if long-term"
    ],
    "importantInvestigations": [
      "Blood glucose/HbA1c",
      "Renal function",
      "Vitamin B12 if indicated"
    ]
  },
  "MENTHOL": {
    "halfLife": "Not applicable (topical/short-acting)",
    "sideEffects": [
      "Local irritation",
      "Burning",
      "Itching",
      "Rash",
      "Allergic contact dermatitis"
    ],
    "interactions": [
      "No significant systemic interactions; avoid eyes/broken skin"
    ],
    "monitor": [
      "Local skin reaction"
    ],
    "importantInvestigations": [
      "None routine; patch test if allergic"
    ]
  },
  "MIRABEGRON": {
    "halfLife": "~5 hours",
    "sideEffects": [
      "Hypertension",
      "URI symptoms",
      "Headache",
      "Dizziness",
      "Constipation",
      "UTI",
      "Back pain"
    ],
    "interactions": [
      "Strong CYP2D6 inhibitors (increased levels)",
      "Other antihypertensives (additive BP)",
      "MAOIs (avoid)"
    ],
    "monitor": [
      "Blood pressure/heart rate",
      "Voiding symptoms",
      "UTI symptoms"
    ],
    "importantInvestigations": [
      "BP/HR",
      "None routine"
    ]
  },
  "MYCOPHENOLATE MOFETIL": {
    "halfLife": "Mycophenolate mofetil ~0.5-1 h; active MPA ~8-16 h",
    "sideEffects": [
      "Myelosuppression",
      "Infections",
      "GI upset",
      "Diarrhea",
      "Nausea",
      "Rash",
      "Hepatotoxicity",
      "Teratogenic"
    ],
    "interactions": [
      "Other immunosuppressants/myelosuppressive drugs",
      "Antacids/PPIs (reduced MPA absorption)",
      "Live vaccines (avoid)"
    ],
    "monitor": [
      "CBC",
      "Infections",
      "GI symptoms",
      "Liver function"
    ],
    "importantInvestigations": [
      "CBC",
      "Liver function tests",
      "Pregnancy test"
    ]
  },
  "NICOTINE": {
    "halfLife": "~2 hours",
    "sideEffects": [
      "Nausea",
      "Vomiting",
      "Dizziness",
      "Headache",
      "Palpitations",
      "Insomnia",
      "Mouth irritation"
    ],
    "interactions": [
      "Other sympathomimetics/CNS stimulants",
      "Insulin (variable)"
    ],
    "monitor": [
      "Nausea",
      "Heart rate/blood pressure",
      "Sleep",
      "Local irritation"
    ],
    "importantInvestigations": [
      "None routine"
    ]
  },
  "OLIVE OIL + ZINC OXIDE": {
    "halfLife": "Not applicable (topical)",
    "sideEffects": [
      "Local irritation",
      "Burning",
      "Itching",
      "Rash",
      "Allergic contact dermatitis"
    ],
    "interactions": [
      "No significant interactions; avoid eyes/broken skin"
    ],
    "monitor": [
      "Local skin reaction"
    ],
    "importantInvestigations": [
      "None routine; patch test if allergic"
    ]
  },
  "OMEGA 3": {
    "halfLife": "~2-4 hours",
    "sideEffects": [
      "GI upset",
      "Fishy burp",
      "Nausea",
      "Diarrhea",
      "Loose stools",
      "Bleeding risk (high doses)"
    ],
    "interactions": [
      "Anticoagulants/antiplatelets (bleeding, high doses)",
      "Other supplements (variable)"
    ],
    "monitor": [
      "GI symptoms",
      "Bleeding signs"
    ],
    "importantInvestigations": [
      "INR/bleeding if anticoagulated"
    ]
  },
  "OXYTOCIN": {
    "halfLife": "~1-2 hours",
    "sideEffects": [
      "Uterine contraction",
      "Tachycardia",
      "Hypotension",
      "Flushing",
      "Nausea",
      "Headache",
      "Water retention/hyponatremia (high doses)"
    ],
    "interactions": [
      "Other uterotonics/CNS depressants (variable)"
    ],
    "monitor": [
      "Uterine tone",
      "Heart rate/blood pressure",
      "Fluid/electrolytes"
    ],
    "importantInvestigations": [
      "BP/HR",
      "Fluid balance",
      "Sodium if high dose"
    ]
  },
  "PERMETHRIN": {
    "halfLife": "Not systemically absorbed (topical)",
    "sideEffects": [
      "Local irritation",
      "Burning",
      "Itching",
      "Redness",
      "Rash",
      "Allergic contact dermatitis"
    ],
    "interactions": [
      "No significant interactions; avoid eyes/broken skin"
    ],
    "monitor": [
      "Local skin reaction"
    ],
    "importantInvestigations": [
      "None routine; patch test if allergic"
    ]
  },
  "SPIRAMYCIN": {
    "halfLife": "~10-20 hours",
    "sideEffects": [
      "GI upset",
      "Nausea",
      "Diarrhea",
      "Rash",
      "Headache"
    ],
    "interactions": [
      "Other antibiotics (variable)"
    ],
    "monitor": [
      "GI symptoms",
      "Rash"
    ],
    "importantInvestigations": [
      "None routine",
      "Liver function if long-term"
    ]
  },
  "TIRZEPATIDE": {
    "halfLife": "~5 days",
    "sideEffects": [
      "Nausea",
      "Vomiting",
      "Diarrhea",
      "Constipation",
      "Abdominal pain",
      "Decreased appetite",
      "Fatigue",
      "Pancreatitis (rare)",
      "Gallbladder disease"
    ],
    "interactions": [
      "Other hypoglycemics (hypoglycemia)",
      "Drugs delayed by gastric emptying"
    ],
    "monitor": [
      "GI symptoms",
      "Blood glucose/hypoglycemia",
      "Weight",
      "Gallbladder/pancreas symptoms"
    ],
    "importantInvestigations": [
      "Blood glucose/HbA1c",
      "Gallbladder/pancreas assessment if symptoms"
    ]
  },
  "VILDAGLIPTIN": {
    "halfLife": "~2-3 hours",
    "sideEffects": [
      "Hypoglycemia (with other drugs)",
      "Nasopharyngitis",
      "Headache",
      "GI upset",
      "Pancreatitis (rare)",
      "Liver toxicity (rare)",
      "Angioedema/urticaria (rare)"
    ],
    "interactions": [
      "Other hypoglycemics (hypoglycemia)",
      "Strong CYP2C19 inhibitors (variable)"
    ],
    "monitor": [
      "Blood glucose/hypoglycemia",
      "Liver function",
      "Pancreatitis symptoms"
    ],
    "importantInvestigations": [
      "Blood glucose/HbA1c",
      "Liver function tests if symptoms"
    ]
  },
  "ZOLMITRIPTAN": {
    "halfLife": "~2-3 hours",
    "sideEffects": [
      "Dizziness",
      "Drowsiness",
      "Nausea",
      "Paresthesia",
      "Chest tightness",
      "Headache"
    ],
    "interactions": [
      "Ergots/triptans (caution)",
      "MAOIs",
      "SSRIs/SNRIs (serotonin syndrome risk)",
      "Other triptans"
    ],
    "monitor": [
      "Headache response",
      "Dizziness",
      "Chest symptoms",
      "Serotonin symptoms"
    ],
    "importantInvestigations": [
      "None routine",
      "ECG if cardiac symptoms"
    ]
  },
  "ALBENDAZOLE": {
    "halfLife": "~8-12 hours (active metabolite)",
    "sideEffects": [
      "GI upset",
      "Nausea",
      "Dizziness",
      "Rash",
      "Liver toxicity",
      "Neutropenia"
    ],
    "interactions": [
      "Other drugs (variable)"
    ],
    "monitor": [
      "GI symptoms",
      "Rash",
      "CBC",
      "Liver function"
    ],
    "importantInvestigations": [
      "CBC",
      "Liver function tests",
      "Ophthalmic/neurologic assessment if neurocysticercosis"
    ]
  },
  "ALLOPURINOL": {
    "halfLife": "~1-2 hours (oxypurinol longer)",
    "sideEffects": [
      "Rash",
      "GI upset",
      "Liver toxicity",
      "Hypersensitivity syndrome/DRESS (rare)",
      "Headache"
    ],
    "interactions": [
      "Azathioprine/mercaptopurine (severe myelosuppression)",
      "Warfarin (increased INR)",
      "Other drugs (variable)"
    ],
    "monitor": [
      "Rash/fever",
      "Liver function",
      "CBC",
      "Renal function"
    ],
    "importantInvestigations": [
      "Liver function tests",
      "CBC",
      "Renal function",
      "HLA-B*5801 if high risk"
    ]
  },
  "ATENOLOL + CHLORTHALIDONE": {
    "halfLife": "Atenolol ~6-7 h; chlorthalidone ~40-60 h",
    "sideEffects": [
      "Dizziness",
      "Bradycardia",
      "Hypotension",
      "Fatigue",
      "Dry mouth",
      "GI upset",
      "Photosensitivity"
    ],
    "interactions": [
      "Other antihypertensives/CNS depressants (additive hypotension)",
      "Lithium (increased levels)",
      "Other diuretics"
    ],
    "monitor": [
      "Heart rate/blood pressure",
      "Dizziness",
      "Electrolytes"
    ],
    "importantInvestigations": [
      "BMP/K/Cr",
      "HR/BP"
    ]
  },
  "ATRACURIUM BESYLATE": {
    "halfLife": "~20-30 minutes (Hofmann elimination)",
    "sideEffects": [
      "Hypotension",
      "Tachycardia/bradycardia",
      "Respiratory depression",
      "Anaphylaxis (rare)"
    ],
    "interactions": [
      "Other anesthetics/CNS depressants (additive)",
      "Antibiotics (variable)"
    ],
    "monitor": [
      "Heart rate/blood pressure",
      "Respiratory status",
      "Sedation"
    ],
    "importantInvestigations": [
      "ECG/HR/BP",
      "Respiratory status"
    ]
  },
  "AVANAFIL": {
    "halfLife": "~5-6 hours",
    "sideEffects": [
      "Headache",
      "Flushing",
      "Nasal congestion",
      "Dizziness",
      "Dyspepsia",
      "Visual disturbances"
    ],
    "interactions": [
      "Other PDE5 inhibitors/nitrates (severe hypotension)",
      "CYP3A4 inhibitors (increased levels)",
      "Alpha-blockers/antihypertensives (hypotension)"
    ],
    "monitor": [
      "Blood pressure/heart rate",
      "Dizziness",
      "Visual symptoms"
    ],
    "importantInvestigations": [
      "BP/HR",
      "None routine"
    ]
  },
  "BARICITINIB": {
    "halfLife": "~12 hours",
    "sideEffects": [
      "Infections",
      "Herpes zoster",
      "GI upset",
      "Anemia",
      "Lipid elevation",
      "Thrombosis (rare)",
      "Acne"
    ],
    "interactions": [
      "Other immunosuppressants",
      "Live vaccines (avoid)"
    ],
    "monitor": [
      "Infections",
      "CBC",
      "Lipids",
      "VTE symptoms"
    ],
    "importantInvestigations": [
      "CBC",
      "Lipids",
      "Hepatitis screening if indicated"
    ]
  },
  "BETAMETHASONE + FUCIDIC ACID": {
    "halfLife": "Not applicable (topical)",
    "sideEffects": [
      "Local irritation",
      "Dryness",
      "Burning",
      "Itching",
      "Rash",
      "Allergic contact dermatitis"
    ],
    "interactions": [
      "No significant systemic interactions; avoid eyes/broken skin"
    ],
    "monitor": [
      "Local skin reaction"
    ],
    "importantInvestigations": [
      "None routine; patch test if allergic"
    ]
  },
  "CALCIUM + MAGNESIUM + VITAMIN D3 + ZINC": {
    "halfLife": "Not applicable (supplement/mineral)",
    "sideEffects": [
      "Constipation",
      "Diarrhea",
      "Nausea",
      "Abdominal pain",
      "Hypercalcemia",
      "Kidney stones",
      "Metallic taste"
    ],
    "interactions": [
      "Tetracyclines/quinolones/iron/levothyroxine/antacids (reduced absorption)",
      "Thiazides (hypercalcemia)"
    ],
    "monitor": [
      "GI symptoms",
      "Calcium levels if high-dose",
      "Kidney stones"
    ],
    "importantInvestigations": [
      "Serum calcium/albumin",
      "Renal function if indicated"
    ]
  },
  "DARBEPOETIN ALFA": {
    "halfLife": "~24-48 hours",
    "sideEffects": [
      "Hypertension",
      "Headache",
      "Nausea",
      "Fatigue",
      "Injection-site reactions",
      "Thromboembolism (rare)"
    ],
    "interactions": [
      "Other ESAs/antihypertensives/NSAIDs (variable)"
    ],
    "monitor": [
      "Blood pressure",
      "Hemoglobin/hematocrit",
      "Thrombosis signs"
    ],
    "importantInvestigations": [
      "Hemoglobin/hematocrit",
      "Blood pressure",
      "Iron studies if indicated"
    ]
  },
  "DEXAMETHASONE SODIUM PHOSPHATE": {
    "halfLife": "~36-54 hours",
    "sideEffects": [
      "Hyperglycemia",
      "Insomnia",
      "Mood changes",
      "GI upset",
      "Infection",
      "Hypertension",
      "Fluid retention",
      "Adrenal suppression"
    ],
    "interactions": [
      "NSAIDs/aspirin (GI bleeding)",
      "K-lowering drugs/diuretics (hypokalemia)",
      "Anticoagulants (bleeding)",
      "Live vaccines (avoid)"
    ],
    "monitor": [
      "Blood glucose",
      "Blood pressure",
      "GI/mood",
      "Electrolytes"
    ],
    "importantInvestigations": [
      "Glucose",
      "BMP/K/Cr",
      "Blood pressure"
    ]
  },
  "DIAZEPAM": {
    "halfLife": "~20-100 hours (active metabolites longer)",
    "sideEffects": [
      "Drowsiness",
      "Dizziness",
      "Ataxia",
      "Fatigue",
      "Memory problems",
      "Dependency/withdrawal"
    ],
    "interactions": [
      "CNS depressants/alcohol (additive sedation)",
      "Opioids",
      "Other sedatives"
    ],
    "monitor": [
      "Drowsiness/ataxia",
      "Dependency/withdrawal"
    ],
    "importantInvestigations": [
      "None routine",
      "ECG if cardiac symptoms"
    ]
  },
  "ENOXAPARIN SODIUM": {
    "halfLife": "~4-7 hours",
    "sideEffects": [
      "Bleeding/bruising",
      "Injection-site reactions",
      "Hyperkalemia",
      "Thrombocytopenia",
      "Osteoporosis (long-term)",
      "Anemia"
    ],
    "interactions": [
      "Other anticoagulants/antiplatelets/NSAIDs/SSRIs",
      "Thrombolytics"
    ],
    "monitor": [
      "CBC/platelets",
      "Bleeding signs",
      "Anti-Xa if high risk"
    ],
    "importantInvestigations": [
      "CBC/platelets",
      "Anti-Xa if indicated",
      "Renal/hepatic function"
    ]
  },
  "HUMAN ALBUMIN": {
    "halfLife": "~19-21 days",
    "sideEffects": [
      "Injection-site reactions",
      "Fever",
      "Rash",
      "Hypotension",
      "Allergic reaction",
      "Volume overload"
    ],
    "interactions": [
      "Other fluids/vasopressors (variable)"
    ],
    "monitor": [
      "Blood pressure/heart rate",
      "Fluid/urine output",
      "Allergic reactions"
    ],
    "importantInvestigations": [
      "Vitals",
      "Fluid balance",
      "Albumin if indicated"
    ]
  },
  "HYALURONIC ACID": {
    "halfLife": "Varies; ~1-2 days (intra-articular)",
    "sideEffects": [
      "Injection-site pain/swelling",
      "Pseudoseptic reaction",
      "Rash",
      "Hypersensitivity"
    ],
    "interactions": [
      "Other injectables (variable)"
    ],
    "monitor": [
      "Injection site",
      "Swelling",
      "Allergic reactions"
    ],
    "importantInvestigations": [
      "None routine"
    ]
  },
  "IRINOTECAN": {
    "halfLife": "~1-2 hours (active metabolite longer)",
    "sideEffects": [
      "Myelosuppression",
      "Diarrhea (early/late)",
      "Nausea/vomiting",
      "Mucositis",
      "Fatigue",
      "Alopecia",
      "Hypersensitivity"
    ],
    "interactions": [
      "Other myelosuppressive drugs",
      "Antidiarrheals (late diarrhea caution)"
    ],
    "monitor": [
      "CBC",
      "Diarrhea/GI",
      "Mucosa",
      "Infusion"
    ],
    "importantInvestigations": [
      "CBC",
      "Liver/renal function",
      "Stool if diarrhea"
    ]
  },
  "IVERMECTIN": {
    "halfLife": "~10-12 hours",
    "sideEffects": [
      "Dizziness",
      "Nausea",
      "Diarrhea",
      "Rash",
      "Pruritus",
      "Hypereosinophilia"
    ],
    "interactions": [
      "Other drugs (variable)"
    ],
    "monitor": [
      "GI/rash",
      "Neurologic status if neurocysticercosis"
    ],
    "importantInvestigations": [
      "CBC",
      "Liver function",
      "Neurologic assessment if indicated"
    ]
  },
  "IVY LEAF EXTRACT": {
    "halfLife": "Not applicable (supplement/herbal)",
    "sideEffects": [
      "GI upset",
      "Nausea",
      "Diarrhea",
      "Rash",
      "Allergic reaction"
    ],
    "interactions": [
      "Diuretics (potassium/electrolytes)",
      "Other herbs (variable)"
    ],
    "monitor": [
      "GI symptoms",
      "Allergic reactions"
    ],
    "importantInvestigations": [
      "None routine"
    ]
  },
  "LACTASE ENZYME": {
    "halfLife": "Not applicable (enzyme/intestinal)",
    "sideEffects": [
      "Rare GI upset",
      "Allergic reaction"
    ],
    "interactions": [
      "Not significant with common drugs"
    ],
    "monitor": [
      "GI symptoms"
    ],
    "importantInvestigations": [
      "None routine"
    ]
  },
  "LETROZOLE": {
    "halfLife": "~40-48 hours",
    "sideEffects": [
      "Hot flashes",
      "Joint pain",
      "Fatigue",
      "Nausea",
      "Bone pain",
      "Dyslipidemia",
      "Bone loss"
    ],
    "interactions": [
      "Other hormone therapy (variable)"
    ],
    "monitor": [
      "Hot flashes/joint/bone symptoms",
      "Lipids",
      "Bone density if indicated"
    ],
    "importantInvestigations": [
      "Lipids",
      "Bone density if indicated"
    ]
  },
  "LIDOCAINE + PRILOCAINE": {
    "halfLife": "Lidocaine ~1.5-2 hours; prilocaine ~1-2 hours",
    "sideEffects": [
      "Local irritation",
      "Numbness",
      "Dizziness",
      "Methemoglobinemia (rare)",
      "Allergic reaction"
    ],
    "interactions": [
      "Other local anesthetics/antidepressants (additive)",
      "Methemoglobin-inducing drugs"
    ],
    "monitor": [
      "Local reaction",
      "Neurologic status",
      "Methemoglobin if symptomatic"
    ],
    "importantInvestigations": [
      "None routine",
      "Methemoglobin if symptomatic"
    ]
  },
  "LISINOPRIL": {
    "halfLife": "~12 hours",
    "sideEffects": [
      "Dry cough",
      "Dizziness",
      "Hypotension",
      "Hyperkalemia",
      "Rash",
      "Taste disturbance",
      "Angioedema (rare)"
    ],
    "interactions": [
      "Potassium supplements/K-sparing/ACEi (hyperkalemia)",
      "NSAIDs (reduced effect/renal failure)",
      "Lithium (increased levels)",
      "Diuretics (additive hypotension)"
    ],
    "monitor": [
      "Blood pressure",
      "Potassium/renal function",
      "Cough",
      "Angioedema"
    ],
    "importantInvestigations": [
      "BMP/K/Cr",
      "Blood pressure"
    ]
  },
  "NUTRITIVE POWDER FORMULA": {
    "halfLife": "Not applicable (food/product)",
    "sideEffects": [
      "Allergic reactions",
      "GI upset",
      "Constipation",
      "Diarrhea",
      "Spitting",
      "Rash"
    ],
    "interactions": [
      "Not applicable"
    ],
    "monitor": [
      "Weight/growth",
      "GI symptoms",
      "Allergic reactions"
    ],
    "importantInvestigations": [
      "None routine; allergy testing if indicated"
    ]
  },
  "OXYMETAZOLINE": {
    "halfLife": "~2-4 hours (nasal; prolonged effect)",
    "sideEffects": [
      "Nasal dryness",
      "Burning",
      "Stinging",
      "Rebound congestion",
      "Hypertension",
      "Tachycardia",
      "Insomnia"
    ],
    "interactions": [
      "MAOIs (hypertensive crisis)",
      "Other sympathomimetics/CNS stimulants",
      "Antihypertensives (reduced effect)"
    ],
    "monitor": [
      "Nasal symptoms",
      "Blood pressure/heart rate",
      "Sleep"
    ],
    "importantInvestigations": [
      "BP/HR",
      "None routine"
    ]
  },
  "PALONOSETRON": {
    "halfLife": "~9-12 hours",
    "sideEffects": [
      "Constipation",
      "Headache",
      "Fatigue",
      "Dizziness",
      "Hiccups",
      "QT prolongation"
    ],
    "interactions": [
      "Other QT-prolonging drugs",
      "Opioids (constipation)"
    ],
    "monitor": [
      "Constipation/QT/HR",
      "GI symptoms"
    ],
    "importantInvestigations": [
      "ECG/QT if risk",
      "Liver function if needed"
    ]
  },
  "POTASSIUM CHLORIDE": {
    "halfLife": "~1-2 hours (renal-dependent)",
    "sideEffects": [
      "GI irritation/ulcer/bleeding",
      "Nausea",
      "Diarrhea",
      "Hyperkalemia",
      "Arrhythmia"
    ],
    "interactions": [
      "K-sparing/ACEi/ARBs/NSAIDs (hyperkalemia)",
      "Other potassium supplements"
    ],
    "monitor": [
      "Potassium/renal function",
      "GI symptoms",
      "ECG if high risk"
    ],
    "importantInvestigations": [
      "BMP/K/Cr",
      "ECG if indicated"
    ]
  },
  "PRUCALOPRIDE": {
    "halfLife": "~1-2 hours",
    "sideEffects": [
      "Headache",
      "Nausea",
      "Diarrhea",
      "Abdominal pain",
      "Dizziness",
      "Palpitations"
    ],
    "interactions": [
      "Other drugs (variable)",
      "Anticholinergics (reduced effect)"
    ],
    "monitor": [
      "GI symptoms",
      "Palpitations/heart rate"
    ],
    "importantInvestigations": [
      "None routine",
      "ECG if cardiac symptoms"
    ]
  },
  "ROYAL JELLY": {
    "halfLife": "Not applicable (supplement/food)",
    "sideEffects": [
      "GI upset",
      "Nausea",
      "Rash",
      "Allergic reaction"
    ],
    "interactions": [
      "Other supplements (variable)"
    ],
    "monitor": [
      "GI symptoms",
      "Allergic reactions"
    ],
    "importantInvestigations": [
      "None routine; allergy test if indicated"
    ]
  },
  "SELENIUM SULFIDE": {
    "halfLife": "~24 hours (variable)",
    "sideEffects": [
      "GI upset",
      "Hair/nail changes",
      "Garlic breath",
      "Neuropathy",
      "Selenosis"
    ],
    "interactions": [
      "Other supplements/antacids (variable)"
    ],
    "monitor": [
      "GI symptoms",
      "Hair/nail changes",
      "Neurologic symptoms"
    ],
    "importantInvestigations": [
      "None routine",
      "Selenium level if toxicity suspected"
    ]
  },
  "SERTACONAZOLE": {
    "halfLife": "~18-30 hours",
    "sideEffects": [
      "Local irritation",
      "Burning",
      "Itching",
      "Rash",
      "Dryness"
    ],
    "interactions": [
      "CYP3A4 inhibitors/inducers (variable)"
    ],
    "monitor": [
      "Local skin reaction",
      "Liver function if systemic"
    ],
    "importantInvestigations": [
      "None routine",
      "Liver function if long-term"
    ]
  },
  "SILVER SULFADIAZINE": {
    "halfLife": "Not systemically absorbed (topical)",
    "sideEffects": [
      "Local irritation",
      "Burning",
      "Itching",
      "Rash",
      "Argyria (long-term)",
      "Allergic contact dermatitis"
    ],
    "interactions": [
      "No significant systemic interactions"
    ],
    "monitor": [
      "Local skin reaction",
      "Argyria"
    ],
    "importantInvestigations": [
      "None routine; patch test if allergic"
    ]
  },
  "SODIUM FUSIDATE": {
    "halfLife": "Topical: not systemic; IV: ~10 hours (variable)",
    "sideEffects": [
      "Local irritation",
      "Burning",
      "Itching",
      "Rash",
      "GI upset/jaundice/hepatotoxicity (systemic)",
      "Myalgia"
    ],
    "interactions": [
      "Other antibiotics (variable)"
    ],
    "monitor": [
      "Local skin reaction",
      "Liver function if systemic"
    ],
    "importantInvestigations": [
      "None routine",
      "Liver function if systemic"
    ]
  },
  "TAZAROTENE": {
    "halfLife": "Not systemically absorbed (topical)",
    "sideEffects": [
      "Local irritation",
      "Dryness",
      "Burning",
      "Peeling",
      "Erythema",
      "Photosensitivity"
    ],
    "interactions": [
      "No significant systemic interactions; avoid sun/sunlamps"
    ],
    "monitor": [
      "Local skin reaction",
      "Photosensitivity"
    ],
    "importantInvestigations": [
      "None routine; patch test if allergic"
    ]
  },
  "TERAZOSIN": {
    "halfLife": "~9-12 hours",
    "sideEffects": [
      "Dizziness",
      "Orthostatic hypotension",
      "Somnolence",
      "Nasal congestion",
      "Edema"
    ],
    "interactions": [
      "Other antihypertensives/CNS depressants (additive hypotension)",
      "PDE5 inhibitors (hypotension)",
      "CYP3A4 inhibitors (increased levels)"
    ],
    "monitor": [
      "Blood pressure/heart rate",
      "Dizziness/syncope"
    ],
    "importantInvestigations": [
      "BP/HR",
      "None routine"
    ]
  },
  "TIZANIDINE": {
    "halfLife": "~1-2 hours",
    "sideEffects": [
      "Drowsiness",
      "Dizziness",
      "Dry mouth",
      "Hypotension",
      "Weakness",
      "Constipation"
    ],
    "interactions": [
      "CNS depressants/alcohol (additive sedation)",
      "Antihypertensives (hypotension)",
      "Cyclobenzaprine (increased levels)",
      "Fluvoxamine/ciprofloxacin (increased levels)"
    ],
    "monitor": [
      "Drowsiness/blood pressure",
      "Dry mouth",
      "GI symptoms"
    ],
    "importantInvestigations": [
      "BP/HR",
      "None routine"
    ]
  },
  "UREA": {
    "halfLife": "~1 hour (renal clearance)",
    "sideEffects": [
      "Nausea",
      "Vomiting",
      "Diarrhea",
      "Abdominal pain",
      "Rash"
    ],
    "interactions": [
      "Other drugs (variable)"
    ],
    "monitor": [
      "GI symptoms",
      "Rash"
    ],
    "importantInvestigations": [
      "BUN/renal function",
      "None routine"
    ]
  },
  "VITAMIN B12": {
    "halfLife": "~1-2 hours (variable)",
    "sideEffects": [
      "Injection-site reactions",
      "Nausea",
      "Headache",
      "Rash",
      "Hypokalemia (rare)"
    ],
    "interactions": [
      "No significant interactions with common drugs"
    ],
    "monitor": [
      "Injection site",
      "Allergic reactions"
    ],
    "importantInvestigations": [
      "None routine"
    ]
  },
  "ADALIMUMAB": {
    "halfLife": "~2 weeks",
    "sideEffects": [
      "Infections",
      "Injection-site reactions",
      "Hypersensitivity",
      "TB reactivation",
      "Cytopenias",
      "Lupus-like syndrome"
    ],
    "interactions": [
      "Other immunosuppressants/biologics",
      "Live vaccines (avoid)"
    ],
    "monitor": [
      "Infections",
      "Injection site",
      "TB symptoms"
    ],
    "importantInvestigations": [
      "TB screening",
      "CBC",
      "Liver function tests"
    ]
  },
  "ADAPALENE": {
    "halfLife": "Not systemically absorbed (topical)",
    "sideEffects": [
      "Irritation",
      "Dryness",
      "Burning",
      "Peeling",
      "Erythema",
      "Photosensitivity"
    ],
    "interactions": [
      "Avoid sun/sunlamps; other retinoids/irritants (variable)"
    ],
    "monitor": [
      "Local skin reaction",
      "Photosensitivity"
    ],
    "importantInvestigations": [
      "None routine; patch test if allergic"
    ]
  },
  "ALOGLIPTIN + PIOGLITAZONE": {
    "halfLife": "Alogliptin ~12 h; pioglitazone ~3-7 h (active metabolites)",
    "sideEffects": [
      "Hypoglycemia (with other drugs)",
      "Edema/weight gain",
      "Heart failure/fluid retention",
      "Fractures (female)",
      "Bladder cancer (rare)"
    ],
    "interactions": [
      "Other hypoglycemics/insulin (hypoglycemia)",
      "CYP2C8 inducers (decreased alogliptin levels)"
    ],
    "monitor": [
      "Blood glucose/hypoglycemia",
      "Edema/heart failure symptoms",
      "Weight"
    ],
    "importantInvestigations": [
      "Blood glucose/HbA1c",
      "Fluid status/heart failure assessment"
    ]
  },
  "AMLODIPINE + HYDROCHLOROTHIAZIDE + VALSARTAN": {
    "halfLife": "Amlodipine ~30-50 h; HCTZ ~6-15 h; valsartan ~6 h (active metabolite longer)",
    "sideEffects": [
      "Dizziness",
      "Hypotension",
      "Edema",
      "Hyperkalemia",
      "Hyperuricemia",
      "Hyperglycemia",
      "Photosensitivity"
    ],
    "interactions": [
      "NSAIDs (reduced effect/renal failure)",
      "Potassium supplements/K-sparing/ACEi/ARB (hyperkalemia)",
      "Lithium (increased levels)",
      "Other antihypertensives (additive hypotension)"
    ],
    "monitor": [
      "Blood pressure",
      "Potassium/renal function",
      "Uric acid/glucose if indicated"
    ],
    "importantInvestigations": [
      "BMP/K/Cr",
      "Blood pressure"
    ]
  },
  "ANTI-REGURGITATION MILK FORMULA": {
    "halfLife": "Not applicable (food/product)",
    "sideEffects": [
      "Allergic reactions",
      "GI upset",
      "Constipation",
      "Diarrhea",
      "Spitting",
      "Rash"
    ],
    "interactions": [
      "Not applicable"
    ],
    "monitor": [
      "Weight/growth",
      "GI symptoms",
      "Allergic reactions"
    ],
    "importantInvestigations": [
      "None routine; allergy testing if indicated"
    ]
  },
  "BACITRACIN + NEOMYCIN": {
    "halfLife": "Not systemically absorbed (topical)",
    "sideEffects": [
      "Local irritation",
      "Burning",
      "Itching",
      "Rash",
      "Allergic contact dermatitis"
    ],
    "interactions": [
      "No significant systemic interactions; avoid eyes/broken skin"
    ],
    "monitor": [
      "Local skin reaction"
    ],
    "importantInvestigations": [
      "None routine; patch test if allergic"
    ]
  },
  "BETA-SITOSTEROL": {
    "halfLife": "Not applicable (supplement)",
    "sideEffects": [
      "Rare GI upset",
      "Rash",
      "Allergic reaction"
    ],
    "interactions": [
      "Other supplements (variable)"
    ],
    "monitor": [
      "GI symptoms",
      "Allergic reactions"
    ],
    "importantInvestigations": [
      "None routine"
    ]
  },
  "BETAXOLOL": {
    "halfLife": "~2-3 hours",
    "sideEffects": [
      "Bradycardia",
      "Hypotension",
      "Fatigue",
      "Dizziness",
      "Dyspnea/bronchospasm",
      "Sexual dysfunction"
    ],
    "interactions": [
      "Other antihypertensives/CNS depressants (additive hypotension)",
      "CCBs/digoxin (bradycardia)",
      "Insulin (mask hypoglycemia)"
    ],
    "monitor": [
      "Heart rate/blood pressure",
      "Dyspnea",
      "Fatigue"
    ],
    "importantInvestigations": [
      "HR/BP",
      "ECG",
      "Respiratory status if asthma/COPD"
    ]
  },
  "BRIMONIDINE TARTRATE": {
    "halfLife": "~1-2 hours (ocular)",
    "sideEffects": [
      "Ocular burning/stinging",
      "Dry mouth",
      "Fatigue",
      "Dizziness",
      "Headache",
      "Conjunctival hyperemia",
      "Allergic reaction"
    ],
    "interactions": [
      "Other alpha-agonists/CNS depressants/antihypertensives (additive hypotension/sedation)",
      "MAOIs (avoid)"
    ],
    "monitor": [
      "Eye response",
      "Dry mouth/sedation",
      "Blood pressure/heart rate"
    ],
    "importantInvestigations": [
      "Intraocular pressure",
      "HR/BP",
      "None routine"
    ]
  },
  "BROMHEXINE": {
    "halfLife": "~6-12 hours (ambroxol active)",
    "sideEffects": [
      "GI upset",
      "Nausea",
      "Rash",
      "Headache",
      "Severe skin reactions (rare)"
    ],
    "interactions": [
      "Other mucolytics (variable)",
      "Antitussives (variable)"
    ],
    "monitor": [
      "GI symptoms",
      "Rash",
      "Respiratory status"
    ],
    "importantInvestigations": [
      "None routine",
      "Liver function if long-term"
    ]
  },
  "CETRIMIDE + CHLORHEXIDINE GLUCONATE": {
    "halfLife": "Not systemically absorbed (topical)",
    "sideEffects": [
      "Local irritation",
      "Burning",
      "Dryness",
      "Itching",
      "Rash",
      "Allergic contact dermatitis"
    ],
    "interactions": [
      "No significant systemic interactions; avoid eyes/mucosa"
    ],
    "monitor": [
      "Local skin reaction"
    ],
    "importantInvestigations": [
      "None routine; patch test if allergic"
    ]
  },
  "CILAZAPRIL": {
    "halfLife": "~2-3 hours (active metabolite longer)",
    "sideEffects": [
      "Dry cough",
      "Dizziness",
      "Hypotension",
      "Hyperkalemia",
      "Rash",
      "Taste disturbance",
      "Angioedema (rare)"
    ],
    "interactions": [
      "Potassium supplements/K-sparing/ACEi (hyperkalemia)",
      "NSAIDs (reduced effect/renal failure)",
      "Lithium (increased levels)",
      "Diuretics (additive hypotension)"
    ],
    "monitor": [
      "Blood pressure",
      "Potassium/renal function",
      "Cough",
      "Angioedema"
    ],
    "importantInvestigations": [
      "BMP/K/Cr",
      "Blood pressure"
    ]
  },
  "COLISTIN (COLISTIMETHATE SODIUM)": {
    "halfLife": "~2-3 hours",
    "sideEffects": [
      "Nephrotoxicity",
      "Neurotoxicity",
      "Respiratory depression (high doses)",
      "GI upset",
      "Hypersensitivity"
    ],
    "interactions": [
      "Other nephrotoxic/neurotoxic drugs",
      "Neuromuscular blockers (respiratory depression)"
    ],
    "monitor": [
      "Renal function",
      "Neurologic/respiratory status",
      "GI symptoms"
    ],
    "importantInvestigations": [
      "Renal function",
      "CBC",
      "Neurologic assessment"
    ]
  },
  "DACLATASVIR": {
    "halfLife": "~30 hours",
    "sideEffects": [
      "Fatigue",
      "Headache",
      "Nausea",
      "Insomnia",
      "Rash",
      "Elevated transaminases"
    ],
    "interactions": [
      "Strong CYP3A4 inducers (decreased levels)",
      "Other drugs (variable)"
    ],
    "monitor": [
      "Fatigue/hepatic symptoms",
      "Rash"
    ],
    "importantInvestigations": [
      "Liver function tests",
      "HCV RNA",
      "CBC"
    ]
  },
  "DIOSMIN": {
    "halfLife": "~2-4 hours",
    "sideEffects": [
      "GI upset",
      "Nausea",
      "Diarrhea",
      "Headache",
      "Dizziness",
      "Rash"
    ],
    "interactions": [
      "Other drugs (variable)"
    ],
    "monitor": [
      "GI symptoms",
      "Headache/dizziness"
    ],
    "importantInvestigations": [
      "None routine"
    ]
  },
  "DIPYRONE(METAMIZOLE)": {
    "halfLife": "~1-2 hours",
    "sideEffects": [
      "Nausea",
      "GI upset",
      "Dizziness",
      "Rash",
      "Agranulocytosis/hematologic toxicity (rare)",
      "Hypersensitivity"
    ],
    "interactions": [
      "Other analgesics/antipyretics (variable)",
      "Anticoagulants (variable)"
    ],
    "monitor": [
      "Rash/fever",
      "CBC if symptoms"
    ],
    "importantInvestigations": [
      "CBC if hematologic symptoms",
      "Renal function if indicated"
    ]
  },
  "EBASTINE": {
    "halfLife": "~8-10 hours (active metabolite longer)",
    "sideEffects": [
      "Drowsiness",
      "Fatigue",
      "Dry mouth",
      "Headache",
      "Dizziness"
    ],
    "interactions": [
      "CNS depressants/alcohol (additive drowsiness)",
      "Other antihistamines (additive)"
    ],
    "monitor": [
      "Drowsiness/dry mouth"
    ],
    "importantInvestigations": [
      "None routine"
    ]
  },
  "ETOPOSIDE": {
    "halfLife": "~1-2 hours (terminal phase longer)",
    "sideEffects": [
      "Myelosuppression",
      "Nausea/vomiting",
      "Alopecia",
      "Hypotension (infusion)",
      "Hypersensitivity",
      "Secondary leukemia (rare)"
    ],
    "interactions": [
      "Other myelosuppressive drugs",
      "Radiation (additive toxicity)"
    ],
    "monitor": [
      "CBC",
      "GI",
      "Infusion"
    ],
    "importantInvestigations": [
      "CBC",
      "Liver/renal function"
    ]
  },
  "FAVIPIRAVIR": {
    "halfLife": "~2-3 hours",
    "sideEffects": [
      "Nausea",
      "Diarrhea",
      "Vomiting",
      "Increased uric acid",
      "Anemia",
      "Liver toxicity"
    ],
    "interactions": [
      "Other drugs (variable)"
    ],
    "monitor": [
      "GI symptoms",
      "Uric acid",
      "CBC/LFTs"
    ],
    "importantInvestigations": [
      "LFTs",
      "CBC",
      "Uric acid"
    ]
  },
  "FILGRASTIM": {
    "halfLife": "~3-5 hours",
    "sideEffects": [
      "Bone pain",
      "Injection-site reactions",
      "Fever",
      "Rash",
      "Splenomegaly",
      "Leukocytosis"
    ],
    "interactions": [
      "Other myeloid growth factors (variable)",
      "Chemotherapy (variable)"
    ],
    "monitor": [
      "CBC/neutrophils",
      "Bone pain",
      "Spleen size"
    ],
    "importantInvestigations": [
      "CBC/differential",
      "Imaging if splenomegaly"
    ]
  },
  "FLUBENDAZOLE": {
    "halfLife": "~6-12 hours",
    "sideEffects": [
      "GI upset",
      "Nausea",
      "Dizziness",
      "Rash",
      "Liver toxicity",
      "Neutropenia"
    ],
    "interactions": [
      "Other drugs (variable)"
    ],
    "monitor": [
      "GI symptoms",
      "Rash",
      "CBC/LFTs"
    ],
    "importantInvestigations": [
      "CBC",
      "Liver function tests",
      "Ophthalmic/neurologic assessment if neurocysticercosis"
    ]
  },
  "FORMOTEROL FUMARATE": {
    "halfLife": "~10-12 hours",
    "sideEffects": [
      "Tremor",
      "Palpitations",
      "Tachycardia",
      "Headache",
      "Nervousness",
      "Muscle cramps"
    ],
    "interactions": [
      "Other beta-agonists/CNS stimulants",
      "Digoxin (arrhythmias)",
      "MAOIs (hypertensive crisis)",
      "Beta-blockers (reduced effect)"
    ],
    "monitor": [
      "Heart rate",
      "Tremor",
      "Blood pressure"
    ],
    "importantInvestigations": [
      "HR/ECG",
      "None routine"
    ]
  },
  "IBUPROFEN + PSEUDOEPHEDRINE": {
    "halfLife": "Ibuprofen ~2 h; pseudoephedrine ~4-6 h",
    "sideEffects": [
      "GI pain/ulcer/bleeding",
      "Nausea",
      "Rash",
      "Hypertension",
      "Tachycardia",
      "Insomnia",
      "Nervousness"
    ],
    "interactions": [
      "Anticoagulants/antiplatelets/SSRIs (bleeding)",
      "MAOIs (hypertensive crisis)",
      "Other antihypertensives (reduced effect)",
      "Lithium (increased levels)"
    ],
    "monitor": [
      "GI/bleeding",
      "Blood pressure/heart rate",
      "Sleep"
    ],
    "importantInvestigations": [
      "LFTs/renal if indicated",
      "BP/HR"
    ]
  },
  "IMATINIB": {
    "halfLife": "~6-10 hours (active metabolite longer)",
    "sideEffects": [
      "Edema/fluid retention",
      "Nausea",
      "Diarrhea",
      "Muscle cramps",
      "Rash",
      "Fatigue",
      "Cytopenias",
      "Liver toxicity"
    ],
    "interactions": [
      "CYP3A4 inhibitors/inducers (level changes)",
      "Other drugs (variable)"
    ],
    "monitor": [
      "Edema",
      "Cytopenias",
      "Liver function",
      "GI symptoms"
    ],
    "importantInvestigations": [
      "CBC",
      "Liver function tests",
      "ECG if indicated"
    ]
  },
  "INSULIN ISOPHANE PROTAMINE HUMAN": {
    "halfLife": "~8-12 hours",
    "sideEffects": [
      "Hypoglycemia",
      "Weight gain",
      "Injection-site lipohypertrophy",
      "Hypokalemia"
    ],
    "interactions": [
      "Other hypoglycemics (hypoglycemia)",
      "Beta-blockers (mask hypoglycemia)",
      "MAOIs (variable)"
    ],
    "monitor": [
      "Blood glucose/hypoglycemia",
      "Injection sites"
    ],
    "importantInvestigations": [
      "Blood glucose/HbA1c"
    ]
  },
  "INSULIN NEUTRAL HUMAN": {
    "halfLife": "~2-4 hours (duration ~6-8 hours)",
    "sideEffects": [
      "Hypoglycemia",
      "Weight gain",
      "Injection-site lipohypertrophy",
      "Hypokalemia"
    ],
    "interactions": [
      "Other hypoglycemics (hypoglycemia)",
      "Beta-blockers (mask hypoglycemia)",
      "MAOIs (variable)"
    ],
    "monitor": [
      "Blood glucose/hypoglycemia",
      "Injection sites"
    ],
    "importantInvestigations": [
      "Blood glucose/HbA1c"
    ]
  },
  "ITOPRIDE": {
    "halfLife": "~1-2 hours",
    "sideEffects": [
      "Diarrhea",
      "Nausea",
      "Abdominal pain",
      "Headache",
      "Rash",
      "Hyperprolactinemia (rare)"
    ],
    "interactions": [
      "Other drugs (variable)",
      "Anticholinergics (reduced effect)"
    ],
    "monitor": [
      "GI symptoms",
      "Prolactin if symptoms"
    ],
    "importantInvestigations": [
      "None routine",
      "Prolactin if indicated"
    ]
  },
  "LUBIPROSTONE": {
    "halfLife": "~1-2 hours",
    "sideEffects": [
      "Nausea",
      "Diarrhea",
      "Abdominal pain",
      "Vomiting",
      "Headache",
      "Dyspnea"
    ],
    "interactions": [
      "Other drugs (variable)"
    ],
    "monitor": [
      "GI symptoms",
      "Dyspnea"
    ],
    "importantInvestigations": [
      "None routine",
      "Chest imaging if dyspnea"
    ]
  },
  "MEBENDAZOLE": {
    "halfLife": "~2-3 hours",
    "sideEffects": [
      "GI upset",
      "Nausea",
      "Diarrhea",
      "Rash",
      "Liver toxicity",
      "Neutropenia"
    ],
    "interactions": [
      "Other drugs (variable)"
    ],
    "monitor": [
      "GI symptoms",
      "Rash",
      "CBC",
      "Liver function"
    ],
    "importantInvestigations": [
      "CBC",
      "Liver function tests",
      "Ophthalmic/neurologic assessment if neurocysticercosis"
    ]
  },
  "MECLIZINE + VITAMIN B6": {
    "halfLife": "~6-8 hours (meclizine)",
    "sideEffects": [
      "Drowsiness",
      "Dry mouth",
      "Blurred vision",
      "Constipation",
      "Urinary retention",
      "Nausea"
    ],
    "interactions": [
      "CNS depressants/alcohol (additive sedation)",
      "Other antihistamines/anticholinergics (additive)"
    ],
    "monitor": [
      "Drowsiness/dry mouth",
      "Urinary retention"
    ],
    "importantInvestigations": [
      "None routine"
    ]
  },
  "MENTHOL + CAMPHOR + EUCALYPTUS": {
    "halfLife": "Not applicable (topical/short-acting)",
    "sideEffects": [
      "Local irritation",
      "Burning",
      "Itching",
      "Rash",
      "Allergic contact dermatitis",
      "Respiratory irritation"
    ],
    "interactions": [
      "No significant systemic interactions; avoid eyes/broken skin"
    ],
    "monitor": [
      "Local skin/respiratory reaction"
    ],
    "importantInvestigations": [
      "None routine; patch test if allergic"
    ]
  },
  "MILNACIPRAN HYDROCHLORIDE": {
    "halfLife": "~4-6 hours",
    "sideEffects": [
      "Nausea",
      "Vomiting",
      "Constipation",
      "Insomnia",
      "Sweating",
      "Increased BP/HR",
      "Urinary retention",
      "Hypersensitivity"
    ],
    "interactions": [
      "MAOIs (hypertensive crisis)",
      "Other antidepressants/antipsychotics (serotonin syndrome)",
      "CNS depressants",
      "Antihypertensives (variable)"
    ],
    "monitor": [
      "BP/HR",
      "GI symptoms",
      "Mood",
      "Urinary symptoms"
    ],
    "importantInvestigations": [
      "BP/HR",
      "ECG if indicated",
      "Liver function if needed"
    ]
  },
  "MUPIROCIN": {
    "halfLife": "Not systemically absorbed (topical)",
    "sideEffects": [
      "Local irritation",
      "Burning",
      "Itching",
      "Rash",
      "Allergic contact dermatitis"
    ],
    "interactions": [
      "No significant systemic interactions; avoid eyes/broken skin"
    ],
    "monitor": [
      "Local skin reaction"
    ],
    "importantInvestigations": [
      "None routine; patch test if allergic"
    ]
  },
  "NAPROXEN": {
    "halfLife": "~12-17 hours",
    "sideEffects": [
      "GI pain/ulcer/bleeding",
      "Nausea",
      "Diarrhea",
      "Dizziness",
      "Rash",
      "Hypertension",
      "Edema",
      "Renal impairment"
    ],
    "interactions": [
      "Anticoagulants/antiplatelets/SSRIs (bleeding)",
      "ACEi/ARBs/diuretics (renal)",
      "Lithium (increased levels)",
      "Other NSAIDs (GI/renal)"
    ],
    "monitor": [
      "GI/bleeding",
      "BP/renal function",
      "Edema"
    ],
    "importantInvestigations": [
      "Liver/renal function",
      "CBC/bleeding if indicated"
    ]
  },
  "NASAL DECONGESTANT": {
    "halfLife": "~4-6 hours (variable)",
    "sideEffects": [
      "Nasal dryness",
      "Burning",
      "Stinging",
      "Rebound congestion",
      "Hypertension",
      "Tachycardia",
      "Insomnia"
    ],
    "interactions": [
      "MAOIs (hypertensive crisis)",
      "Other sympathomimetics/CNS stimulants",
      "Antihypertensives (reduced effect)"
    ],
    "monitor": [
      "Nasal symptoms",
      "BP/HR",
      "Sleep"
    ],
    "importantInvestigations": [
      "BP/HR",
      "None routine"
    ]
  },
  "PREMATURE MILK FORMULA": {
    "halfLife": "Not applicable (food/product)",
    "sideEffects": [
      "Allergic reactions",
      "GI upset",
      "Constipation",
      "Diarrhea",
      "Spitting",
      "Rash"
    ],
    "interactions": [
      "Not applicable"
    ],
    "monitor": [
      "Weight/growth",
      "GI symptoms",
      "Allergic reactions"
    ],
    "importantInvestigations": [
      "None routine; allergy testing if indicated"
    ]
  },
  "PURIFIED WATER": {
    "halfLife": "Not applicable",
    "sideEffects": [
      "None"
    ],
    "interactions": [
      "None"
    ],
    "monitor": [
      "None"
    ],
    "importantInvestigations": [
      "None"
    ]
  },
  "RUPATADINE": {
    "halfLife": "~14 hours",
    "sideEffects": [
      "Drowsiness",
      "Fatigue",
      "Dry mouth",
      "Headache",
      "Dizziness",
      "Palpitations"
    ],
    "interactions": [
      "CNS depressants/alcohol (additive drowsiness)",
      "Other antihistamines (additive)"
    ],
    "monitor": [
      "Drowsiness/dry mouth"
    ],
    "importantInvestigations": [
      "None routine"
    ]
  },
  "SECNIDAZOLE": {
    "halfLife": "~8-12 hours",
    "sideEffects": [
      "GI upset",
      "Nausea",
      "Diarrhea",
      "Headache",
      "Rash",
      "Liver toxicity"
    ],
    "interactions": [
      "Alcohol (avoid)",
      "Other drugs (variable)"
    ],
    "monitor": [
      "GI symptoms",
      "Rash",
      "Liver function"
    ],
    "importantInvestigations": [
      "Liver function tests",
      "CBC if indicated"
    ]
  },
  "SELEXIPAG": {
    "halfLife": "~6-8 hours (active metabolites)",
    "sideEffects": [
      "Headache",
      "Nausea",
      "Diarrhea",
      "Arthralgia",
      "Flushing",
      "Anemia",
      "LA syndrome (rare)"
    ],
    "interactions": [
      "Other drugs (variable)"
    ],
    "monitor": [
      "HR/BP",
      "GI symptoms",
      "Anemia",
      "LA symptoms"
    ],
    "importantInvestigations": [
      "CBC",
      "BP/HR",
      "ECG if indicated"
    ]
  },
  "SITAGLIPTIN": {
    "halfLife": "~10-13 hours",
    "sideEffects": [
      "Hypoglycemia (with other drugs)",
      "Nasopharyngitis",
      "Upper respiratory infection",
      "Headache",
      "GI upset",
      "Pancreatitis (rare)"
    ],
    "interactions": [
      "Other hypoglycemics (hypoglycemia)",
      "Strong CYP3A4/2C8 inducers (variable)"
    ],
    "monitor": [
      "Blood glucose/hypoglycemia",
      "Pancreatitis symptoms"
    ],
    "importantInvestigations": [
      "Blood glucose/HbA1c",
      "Lipase if symptoms"
    ]
  },
  "SKIMMED MILK + WHEY PROTEIN + MALTODEXTRINE + SUCROSE + SODIUM CASEINATE + NATURAL FLAVOUR": {
    "halfLife": "Not applicable (food/product)",
    "sideEffects": [
      "Allergic reactions",
      "GI upset",
      "Constipation",
      "Diarrhea",
      "Spitting",
      "Rash"
    ],
    "interactions": [
      "Not applicable"
    ],
    "monitor": [
      "Weight/growth",
      "GI symptoms",
      "Allergic reactions"
    ],
    "importantInvestigations": [
      "None routine; allergy testing if indicated"
    ]
  },
  "SOMATROPIN": {
    "halfLife": "~20-30 minutes (biologically longer)",
    "sideEffects": [
      "Injection-site reactions",
      "Edema",
      "Joint/muscle pain",
      "Carpal tunnel",
      "Hyperglycemia",
      "Hypertension",
      "Pancreatitis",
      "Neuropathy",
      "Intracranial hypertension"
    ],
    "interactions": [
      "Other hormones/diabetes drugs (glucose)",
      "Glucocorticoids (variable)"
    ],
    "monitor": [
      "Glucose",
      "Edema",
      "Joint/sleep"
    ],
    "importantInvestigations": [
      "Glucose/HbA1c",
      "IGF-1",
      "Imaging if headache/visual symptoms"
    ]
  },
  "VITAMIN B COMPLEX": {
    "halfLife": "Not applicable (supplement)",
    "sideEffects": [
      "Rare GI upset",
      "Rash",
      "Allergic reaction"
    ],
    "interactions": [
      "Other supplements (variable)"
    ],
    "monitor": [
      "GI symptoms",
      "Allergic reactions"
    ],
    "importantInvestigations": [
      "None routine"
    ]
  },
  "WATER FOR INJECTION": {
    "halfLife": "Not applicable",
    "sideEffects": [
      "None"
    ],
    "interactions": [
      "None"
    ],
    "monitor": [
      "None"
    ],
    "importantInvestigations": [
      "None"
    ]
  },
  "XYLOMETAZOLINE": {
    "halfLife": "~2-4 hours (prolonged nasal effect)",
    "sideEffects": [
      "Nasal dryness",
      "Burning",
      "Stinging",
      "Rebound congestion",
      "Hypertension",
      "Tachycardia",
      "Insomnia"
    ],
    "interactions": [
      "MAOIs (hypertensive crisis)",
      "Other sympathomimetics/CNS stimulants",
      "Antihypertensives (reduced effect)"
    ],
    "monitor": [
      "Nasal symptoms",
      "BP/HR",
      "Sleep"
    ],
    "importantInvestigations": [
      "BP/HR",
      "None routine"
    ]
  },
  "ZINC GLUCONATE": {
    "halfLife": "~2-4 hours",
    "sideEffects": [
      "GI upset",
      "Nausea",
      "Metallic taste",
      "Rash",
      "Allergic reaction"
    ],
    "interactions": [
      "Tetracyclines/quinolones/iron/levothyroxine (reduced absorption)",
      "Other supplements (variable)"
    ],
    "monitor": [
      "GI/metallic taste"
    ],
    "importantInvestigations": [
      "None routine",
      "Copper studies if long-term high dose"
    ]
  },
  "ACECLOFENAC": {
    "halfLife": "~2-3 hours (active metabolite longer)",
    "sideEffects": [
      "GI pain/ulcer/bleeding",
      "Nausea",
      "Diarrhea",
      "Dizziness",
      "Rash",
      "Hypertension",
      "Edema",
      "Renal impairment"
    ],
    "interactions": [
      "Anticoagulants/antiplatelets/SSRIs (bleeding)",
      "ACEi/ARBs/diuretics (renal)",
      "Lithium (increased levels)",
      "Other NSAIDs (GI/renal)"
    ],
    "monitor": [
      "GI/bleeding",
      "BP/renal function",
      "Edema"
    ],
    "importantInvestigations": [
      "Liver/renal function",
      "CBC/bleeding if indicated"
    ]
  },
  "AMLODIPINE + OLMESARTAN": {
    "halfLife": "Amlodipine ~30-50 h; olmesartan ~13 h",
    "sideEffects": [
      "Dizziness",
      "Edema",
      "Hypotension",
      "Hyperkalemia"
    ],
    "interactions": [
      "NSAIDs (reduced effect/renal failure)",
      "Potassium supplements/K-sparing/ACEi/ARB (hyperkalemia)",
      "Lithium (increased levels)",
      "Other antihypertensives (additive hypotension)"
    ],
    "monitor": [
      "Blood pressure",
      "Potassium/renal function",
      "Edema"
    ],
    "importantInvestigations": [
      "BMP/K/Cr",
      "Blood pressure"
    ]
  },
  "AVOCADO OIL + SOYA BEAN OIL": {
    "halfLife": "Not applicable (topical)",
    "sideEffects": [
      "Local irritation",
      "Allergic contact dermatitis",
      "Acne (rare)"
    ],
    "interactions": [
      "No significant systemic interactions; avoid eyes/broken skin"
    ],
    "monitor": [
      "Local skin reaction"
    ],
    "importantInvestigations": [
      "None routine; patch test if allergic"
    ]
  },
  "BENZATHINE PENICILLIN G": {
    "halfLife": "~10-20 hours",
    "sideEffects": [
      "Injection-site pain/reaction",
      "Hypersensitivity/anaphylaxis",
      "Anemia",
      "Neutropenia",
      "Nephritis"
    ],
    "interactions": [
      "Other drugs (variable)"
    ],
    "monitor": [
      "Injection site",
      "Allergic reactions",
      "CBC/renal if long-term"
    ],
    "importantInvestigations": [
      "CBC",
      "Renal function",
      "Penicillin allergy testing if indicated"
    ]
  },
  "BETAMETHASONE DIPROPIONATE + BETAMETHASONE SODIUM PHOSPHATE": {
    "halfLife": "Topical: not systemic; injectable: ~36-54 hours",
    "sideEffects": [
      "Local irritation",
      "Skin thinning",
      "Striae",
      "Hyperglycemia",
      "Mood changes",
      "GI upset",
      "Infection"
    ],
    "interactions": [
      "Other steroids/NSAIDs (GI/additive)",
      "Live vaccines (avoid)"
    ],
    "monitor": [
      "Local skin",
      "Glucose/mood/GI"
    ],
    "importantInvestigations": [
      "Local exam",
      "Glucose/BMP if systemic"
    ]
  },
  "BRIMONIDINE + TIMOLOL": {
    "halfLife": "Brimonidine ~1-2 hours; timolol ~1-2 hours (ocular)",
    "sideEffects": [
      "Local burning/stinging",
      "Dry mouth",
      "Bradycardia/hypotension",
      "Dizziness",
      "Fatigue",
      "Conjunctival hyperemia"
    ],
    "interactions": [
      "Other beta-blockers/alpha-agonists/antihypertensives/CNS depressants (additive)"
    ],
    "monitor": [
      "Eye response",
      "HR/BP",
      "Dry mouth/sedation"
    ],
    "importantInvestigations": [
      "Intraocular pressure",
      "HR/BP",
      "None routine"
    ]
  },
  "CALCIUM CARBONATE": {
    "halfLife": "~1-2 hours (antacid)",
    "sideEffects": [
      "Constipation",
      "Bloating",
      "Gas",
      "Hypercalcemia",
      "Milk-alkali syndrome"
    ],
    "interactions": [
      "Tetracyclines/quinolones/iron/levothyroxine (reduced absorption)",
      "Thiazides (hypercalcemia)"
    ],
    "monitor": [
      "GI symptoms",
      "Calcium levels",
      "Kidney stones"
    ],
    "importantInvestigations": [
      "Serum calcium/albumin",
      "Renal function if indicated"
    ]
  },
  "CEFPROZIL": {
    "halfLife": "~1-2 hours",
    "sideEffects": [
      "Diarrhea",
      "Nausea",
      "Rash",
      "C. difficile infection",
      "Hypersensitivity"
    ],
    "interactions": [
      "Other antibiotics (variable)",
      "Probenecid (increased levels)"
    ],
    "monitor": [
      "GI symptoms",
      "Rash",
      "C. difficile symptoms"
    ],
    "importantInvestigations": [
      "CBC",
      "Renal function"
    ]
  },
  "CINACALCET": {
    "halfLife": "~2-3 hours",
    "sideEffects": [
      "Hypocalcemia",
      "Nausea",
      "Vomiting",
      "Constipation",
      "Paresthesia",
      "Headache"
    ],
    "interactions": [
      "Other drugs affecting calcium",
      "Thiazides"
    ],
    "monitor": [
      "Calcium/PTH",
      "Renal function"
    ],
    "importantInvestigations": [
      "Serum calcium/PTH",
      "Renal function"
    ]
  },
  "COPPER": {
    "halfLife": "Not applicable (supplement)",
    "sideEffects": [
      "GI upset",
      "Nausea",
      "Metallic taste",
      "Hepatic toxicity (excess)",
      "Rash"
    ],
    "interactions": [
      "Tetracyclines/quinolones/iron/levothyroxine (reduced absorption)",
      "Other supplements (variable)"
    ],
    "monitor": [
      "GI/metallic taste"
    ],
    "importantInvestigations": [
      "None routine",
      "Hepatic/ceruloplasmin if excess"
    ]
  },
  "DEXAMETHASONE + NEOMYCIN SULPHATE + POLYMYXIN B SULPHATE": {
    "halfLife": "Dexamethasone ~36-54 h; neomycin/polymyxin topical",
    "sideEffects": [
      "Local irritation",
      "Burning",
      "Itching",
      "Blurred vision",
      "Increased intraocular pressure/cataracts (long-term ocular)",
      "Allergic reaction",
      "Ototoxicity (otic use)"
    ],
    "interactions": [
      "Other steroids/antimicrobials (additive effects)",
      "Live vaccines (avoid)"
    ],
    "monitor": [
      "Local eye/ear response",
      "IOP/ocular effects if ocular",
      "Systemic steroid effects"
    ],
    "importantInvestigations": [
      "IOP/ocular exam if ocular",
      "None routine"
    ]
  },
  "DIOCTAHEDRAL SMECTITE": {
    "halfLife": "Not systemically absorbed (gastrointestinal)",
    "sideEffects": [
      "Constipation",
      "Diarrhea",
      "Nausea",
      "Abdominal pain",
      "Electrolyte imbalance"
    ],
    "interactions": [
      "May reduce absorption of other drugs; separate by ~2 hours"
    ],
    "monitor": [
      "GI symptoms",
      "Electrolytes"
    ],
    "importantInvestigations": [
      "Electrolytes/renal if high-dose"
    ]
  },
  "DIOSMIN + HESPERIDIN": {
    "halfLife": "Diosmin ~2-4 h; hesperidin ~3-5 h",
    "sideEffects": [
      "GI upset",
      "Nausea",
      "Diarrhea",
      "Headache",
      "Dizziness",
      "Rash"
    ],
    "interactions": [
      "Other drugs (variable)"
    ],
    "monitor": [
      "GI symptoms",
      "Headache/dizziness"
    ],
    "importantInvestigations": [
      "None routine"
    ]
  },
  "DOXYCYCLINE": {
    "halfLife": "~18-22 hours",
    "sideEffects": [
      "GI upset",
      "Nausea",
      "Diarrhea",
      "Photosensitivity",
      "Esophagitis",
      "Dizziness",
      "Rash",
      "Vaginal candidiasis"
    ],
    "interactions": [
      "Antacids/iron/calcium/magnesium (chelation)",
      "Isotretinoin (pseudotumor cerebri)",
      "Warfarin (increased INR)",
      "Other drugs (variable)"
    ],
    "monitor": [
      "GI/esophageal symptoms",
      "Photosensitivity",
      "Rash"
    ],
    "importantInvestigations": [
      "Liver/renal function",
      "CBC if indicated"
    ]
  },
  "EFLORNITHINE": {
    "halfLife": "Not systemically absorbed (topical)",
    "sideEffects": [
      "Local irritation",
      "Burning",
      "Itching",
      "Redness",
      "Rash"
    ],
    "interactions": [
      "No significant systemic interactions; avoid eyes"
    ],
    "monitor": [
      "Local skin reaction"
    ],
    "importantInvestigations": [
      "None routine; patch test if allergic"
    ]
  },
  "EPINASTINE": {
    "halfLife": "~4-6 hours",
    "sideEffects": [
      "Drowsiness",
      "Fatigue",
      "Dry mouth",
      "Headache",
      "Dizziness",
      "Nausea"
    ],
    "interactions": [
      "CNS depressants/alcohol (additive drowsiness)",
      "Other antihistamines (additive)"
    ],
    "monitor": [
      "Drowsiness/dry mouth"
    ],
    "importantInvestigations": [
      "None routine"
    ]
  },
  "GALANTAMINE": {
    "halfLife": "~6-8 hours (active metabolites)",
    "sideEffects": [
      "Nausea",
      "Vomiting",
      "Diarrhea",
      "Anorexia",
      "Dizziness",
      "Headache",
      "Bradycardia",
      "Insomnia"
    ],
    "interactions": [
      "Other cholinesterase inhibitors/anticholinergics",
      "Beta-blockers/digoxin (bradycardia)",
      "NSAIDs (variable)"
    ],
    "monitor": [
      "GI symptoms",
      "Heart rate",
      "Weight"
    ],
    "importantInvestigations": [
      "HR/BP",
      "ECG if indicated"
    ]
  },
  "GLYCERIN": {
    "halfLife": "Not applicable (topical/intestinal)",
    "sideEffects": [
      "Local irritation",
      "GI upset",
      "Diarrhea (oral)",
      "Dehydration"
    ],
    "interactions": [
      "May affect absorption of some drugs",
      "Other laxatives (additive)"
    ],
    "monitor": [
      "GI symptoms",
      "Hydration"
    ],
    "importantInvestigations": [
      "Electrolytes if oral high-dose"
    ]
  },
  "HEALING TOPICAL": {
    "halfLife": "Not applicable (topical)",
    "sideEffects": [
      "Local irritation",
      "Burning",
      "Itching",
      "Rash",
      "Allergic contact dermatitis"
    ],
    "interactions": [
      "No significant systemic interactions; avoid eyes/broken skin"
    ],
    "monitor": [
      "Local skin reaction"
    ],
    "importantInvestigations": [
      "None routine; patch test if allergic"
    ]
  },
  "HYDROCHLOROTHIAZIDE + TELMISARTAN": {
    "halfLife": "HCTZ ~6-15 h; telmisartan ~24 h (active metabolite longer)",
    "sideEffects": [
      "Dizziness",
      "Hypotension",
      "Hyperkalemia",
      "Hyperuricemia",
      "Hyperglycemia",
      "Photosensitivity"
    ],
    "interactions": [
      "NSAIDs (reduced effect/renal failure)",
      "Potassium supplements/K-sparing/ACEi/ARB (hyperkalemia)",
      "Lithium (increased levels)",
      "Other antihypertensives (additive hypotension)"
    ],
    "monitor": [
      "Blood pressure",
      "Potassium/renal function",
      "Uric acid/glucose if indicated"
    ],
    "importantInvestigations": [
      "BMP/K/Cr",
      "Blood pressure"
    ]
  },
  "HYDROCORTISONE + FUSIDIC ACID": {
    "halfLife": "Topical: not systemic; corticosteroid short",
    "sideEffects": [
      "Local irritation",
      "Dryness",
      "Burning",
      "Itching",
      "Rash",
      "Skin thinning",
      "Allergic contact dermatitis"
    ],
    "interactions": [
      "No significant systemic interactions; avoid eyes/broken skin"
    ],
    "monitor": [
      "Local skin reaction",
      "Skin atrophy"
    ],
    "importantInvestigations": [
      "None routine; patch test if allergic"
    ]
  },
  "HYDROQUINONE": {
    "halfLife": "Not systemically absorbed (topical)",
    "sideEffects": [
      "Local irritation",
      "Burning",
      "Itching",
      "Redness",
      "Hypopigmentation",
      "Ochronosis (long-term)",
      "Allergic contact dermatitis"
    ],
    "interactions": [
      "Other topical agents/UV exposure (variable)"
    ],
    "monitor": [
      "Local skin reaction",
      "Pigmentation"
    ],
    "importantInvestigations": [
      "None routine; patch test if allergic"
    ]
  },
  "IBUPROFEN + PARACETAMOL(ACETAMINOPHEN)": {
    "halfLife": "Ibuprofen ~2 h; paracetamol ~2-3 hours",
    "sideEffects": [
      "GI pain/ulcer/bleeding",
      "Nausea",
      "Rash",
      "Liver toxicity (paracetamol)",
      "Hypertension",
      "Edema"
    ],
    "interactions": [
      "Anticoagulants/antiplatelets/SSRIs (bleeding)",
      "Other NSAIDs/paracetamol (liver/GI)",
      "Warfarin (INR)"
    ],
    "monitor": [
      "GI/bleeding",
      "Liver function",
      "Blood pressure"
    ],
    "importantInvestigations": [
      "LFTs/renal if indicated",
      "CBC/bleeding"
    ]
  },
  "KERATIN": {
    "halfLife": "Not applicable (supplement)",
    "sideEffects": [
      "Rare GI upset",
      "Rash",
      "Allergic reaction"
    ],
    "interactions": [
      "Other supplements (variable)"
    ],
    "monitor": [
      "GI symptoms",
      "Allergic reactions"
    ],
    "importantInvestigations": [
      "None routine"
    ]
  },
  "MAGNESIUM": {
    "halfLife": "~1-2 hours",
    "sideEffects": [
      "Diarrhea",
      "Nausea",
      "Abdominal pain",
      "Hypermagnesemia (renal failure)",
      "Hypotension"
    ],
    "interactions": [
      "Tetracyclines/quinolones/iron/levothyroxine (reduced absorption)",
      "Other supplements (variable)"
    ],
    "monitor": [
      "GI symptoms",
      "Renal function/electrolytes"
    ],
    "importantInvestigations": [
      "Renal function/electrolytes if high-dose"
    ]
  },
  "MEFENAMIC ACID": {
    "halfLife": "~2-3 hours",
    "sideEffects": [
      "GI pain/ulcer/bleeding",
      "Nausea",
      "Diarrhea",
      "Dizziness",
      "Rash"
    ],
    "interactions": [
      "Anticoagulants/antiplatelets/SSRIs (bleeding)",
      "ACEi/ARBs/diuretics (renal)",
      "Lithium (increased levels)",
      "Other NSAIDs (GI/renal)"
    ],
    "monitor": [
      "GI/bleeding",
      "BP/renal function"
    ],
    "importantInvestigations": [
      "Liver/renal function",
      "CBC/bleeding if indicated"
    ]
  },
  "METHYLCOBALAMIN": {
    "halfLife": "~1-2 hours",
    "sideEffects": [
      "Injection-site reactions",
      "Nausea",
      "Headache",
      "Rash",
      "Hypokalemia (rare)"
    ],
    "interactions": [
      "No significant interactions with common drugs"
    ],
    "monitor": [
      "Injection site",
      "Allergic reactions"
    ],
    "importantInvestigations": [
      "None routine"
    ]
  },
  "NEBIVOLOL HYDROCHLORIDE + HYDROCHLOROTHIAZIDE": {
    "halfLife": "Nebivolol ~10 h; HCTZ ~6-15 h",
    "sideEffects": [
      "Bradycardia",
      "Hypotension",
      "Fatigue",
      "Dizziness",
      "Dry mouth",
      "GI upset",
      "Photosensitivity"
    ],
    "interactions": [
      "Other antihypertensives/CNS depressants (additive hypotension)",
      "Lithium (increased levels)",
      "Other diuretics"
    ],
    "monitor": [
      "Heart rate/blood pressure",
      "Electrolytes"
    ],
    "importantInvestigations": [
      "BMP/K/Cr",
      "HR/BP"
    ]
  },
  "NEOMYCIN + POLYMYXIN": {
    "halfLife": "Not systemically absorbed (topical)",
    "sideEffects": [
      "Local irritation",
      "Burning",
      "Itching",
      "Rash",
      "Allergic contact dermatitis"
    ],
    "interactions": [
      "No significant systemic interactions; avoid eyes"
    ],
    "monitor": [
      "Local skin reaction"
    ],
    "importantInvestigations": [
      "None routine; patch test if allergic"
    ]
  },
  "NICORANDIL": {
    "halfLife": "~1-2 hours",
    "sideEffects": [
      "Headache",
      "Dizziness",
      "Flushing",
      "Nausea",
      "Hypotension",
      "Palpitations",
      "Intestinal ulcer/perforation (rare)"
    ],
    "interactions": [
      "Other antihypertensives/nitrates (hypotension)",
      "PDE5 inhibitors (severe hypotension)"
    ],
    "monitor": [
      "BP/HR",
      "Headache",
      "GI ulcer symptoms"
    ],
    "importantInvestigations": [
      "BP/HR",
      "ECG",
      "GI assessment if symptoms"
    ]
  },
  "OXYCODONE": {
    "halfLife": "~3-5 hours",
    "sideEffects": [
      "Drowsiness",
      "Constipation",
      "Nausea",
      "Respiratory depression",
      "Dizziness",
      "Addiction/withdrawal"
    ],
    "interactions": [
      "CNS depressants/alcohol/opioids (respiratory depression)",
      "MAOIs"
    ],
    "monitor": [
      "Sedation/respiratory status",
      "Constipation"
    ],
    "importantInvestigations": [
      "None routine",
      "ECG if cardiac symptoms"
    ]
  },
  "PERINDOPRIL": {
    "halfLife": "~3-10 hours (active metabolite longer)",
    "sideEffects": [
      "Dry cough",
      "Dizziness",
      "Hypotension",
      "Hyperkalemia",
      "Rash",
      "Taste disturbance",
      "Angioedema (rare)"
    ],
    "interactions": [
      "Potassium supplements/K-sparing/ACEi (hyperkalemia)",
      "NSAIDs (reduced effect/renal failure)",
      "Lithium (increased levels)",
      "Diuretics (additive hypotension)"
    ],
    "monitor": [
      "Blood pressure",
      "Potassium/renal function",
      "Cough",
      "Angioedema"
    ],
    "importantInvestigations": [
      "BMP/K/Cr",
      "Blood pressure"
    ]
  },
  "PROPOFOL": {
    "halfLife": "~1-2 hours (terminal phase longer)",
    "sideEffects": [
      "Hypotension",
      "Bradycardia",
      "Apnea",
      "Injection-site pain",
      "Nausea",
      "Hypertriglyceridemia (prolonged)",
      "Propofol infusion syndrome (rare)"
    ],
    "interactions": [
      "Other anesthetics/CNS depressants (additive)",
      "Ephedrine/phenylephrine (variable)"
    ],
    "monitor": [
      "Heart rate/blood pressure",
      "Respiratory status",
      "Sedation"
    ],
    "importantInvestigations": [
      "ECG/HR/BP",
      "Labs if indicated"
    ]
  },
  "SILVER SULFADIAZINE + SODIUM HYALURONATE": {
    "halfLife": "Not systemically absorbed (topical)",
    "sideEffects": [
      "Local irritation",
      "Burning",
      "Itching",
      "Rash",
      "Argyria (long-term)",
      "Allergic contact dermatitis"
    ],
    "interactions": [
      "No significant systemic interactions"
    ],
    "monitor": [
      "Local skin reaction",
      "Argyria"
    ],
    "importantInvestigations": [
      "None routine; patch test if allergic"
    ]
  },
  "SODIUM CARBOXYMETHYLCELLULOSE": {
    "halfLife": "Not systemically absorbed (gastrointestinal)",
    "sideEffects": [
      "Bloating",
      "Gas",
      "Abdominal pain",
      "Diarrhea",
      "Constipation",
      "Dehydration"
    ],
    "interactions": [
      "May delay absorption of other drugs; separate by ~2 hours",
      "Other laxatives (additive)"
    ],
    "monitor": [
      "GI symptoms",
      "Hydration"
    ],
    "importantInvestigations": [
      "Electrolytes/renal if high-dose"
    ]
  },
  "SUMATRIPTAN": {
    "halfLife": "~1-2 hours (active metabolite longer)",
    "sideEffects": [
      "Chest tightness",
      "Paresthesia",
      "Dizziness",
      "Nausea",
      "Flushing",
      "Fatigue"
    ],
    "interactions": [
      "MAOIs (hypertensive crisis; avoid within 2 weeks)",
      "Ergots/triptans (additive)",
      "SSRIs (serotonin syndrome; variable)"
    ],
    "monitor": [
      "Chest symptoms",
      "Blood pressure"
    ],
    "importantInvestigations": [
      "ECG if chest pain"
    ]
  },
  "TEMOZOLOMIDE": {
    "halfLife": "~1.8 hours",
    "sideEffects": [
      "Myelosuppression",
      "Neutropenia",
      "Thrombocytopenia",
      "Anemia",
      "Nausea",
      "Vomiting",
      "Fatigue",
      "Constipation",
      "Alopecia",
      "Headache"
    ],
    "interactions": [
      "Other myelosuppressants/radiotherapy (additive)"
    ],
    "monitor": [
      "CBC/platelets",
      "Liver/renal function"
    ],
    "importantInvestigations": [
      "CBC/Cr/LFTs"
    ]
  },
  "TERCONAZOLE": {
    "halfLife": "~16-20 hours",
    "sideEffects": [
      "GI upset",
      "Nausea",
      "Headache",
      "Rash",
      "Hepatic toxicity (rare)"
    ],
    "interactions": [
      "CYP3A4 inhibitors/inducers (variable)",
      "Other antifungals/steroids (variable)"
    ],
    "monitor": [
      "Liver function"
    ],
    "importantInvestigations": [
      "LFTs if long-term"
    ]
  },
  "TRASTUZUMAB": {
    "halfLife": "~100-130 hours",
    "sideEffects": [
      "Infusion reactions",
      "Fatigue",
      "Nausea",
      "Vomiting",
      "Diarrhea",
      "Cytopenias",
      "Cardiotoxicity (LVEF decline)",
      "Pulmonary toxicity"
    ],
    "interactions": [
      "Other cardiotoxic drugs/HER2-targeted therapy"
    ],
    "monitor": [
      "Heart rate/blood pressure",
      "Cardiac symptoms",
      "CBC"
    ],
    "importantInvestigations": [
      "LVEF/ECG",
      "CBC/CMP"
    ]
  },
  "TROPICAMIDE": {
    "halfLife": "~2-3 hours",
    "sideEffects": [
      "Dry mouth",
      "Blurred vision",
      "Photophobia",
      "Dizziness",
      "Urinary retention",
      "Systemic anticholinergic effects"
    ],
    "interactions": [
      "Other anticholinergics/CNS depressants",
      "Alcohol"
    ],
    "monitor": [
      "Dry mouth",
      "Vision",
      "Urinary retention"
    ],
    "importantInvestigations": [
      "None routine; ocular exam if needed"
    ]
  },
  "VINPOCETINE": {
    "halfLife": "~2-3 hours",
    "sideEffects": [
      "GI upset",
      "Nausea",
      "Headache",
      "Dizziness",
      "Insomnia",
      "Hypotension",
      "Bleeding risk"
    ],
    "interactions": [
      "Antihypertensives",
      "Anticoagulants/antiplatelets"
    ],
    "monitor": [
      "Blood pressure",
      "Bleeding"
    ],
    "importantInvestigations": [
      "BP",
      "CBC/bleeding if anticoagulated"
    ]
  },
  "ZOLEDRONIC ACID": {
    "halfLife": "~100-150 hours",
    "sideEffects": [
      "Acute phase (fever, myalgia, flu-like)",
      "Hypocalcemia",
      "Osteonecrosis of the jaw",
      "Atypical femur fractures",
      "Renal impairment"
    ],
    "interactions": [
      "NSAIDs/other nephrotoxins",
      "Potassium supplements"
    ],
    "monitor": [
      "Calcium/phosphate",
      "Renal function",
      "Jaw/bone pain"
    ],
    "importantInvestigations": [
      "Ca/phosphate/Cr",
      "Dental exam"
    ]
  },
  "ACITRETIN": {
    "halfLife": "~10-16 hours (enterohepatic)",
    "sideEffects": [
      "Dry skin/mucosa",
      "Photosensitivity",
      "Hair loss",
      "Hyperlipidemia",
      "Hepatotoxicity",
      "Teratogenicity"
    ],
    "interactions": [
      "Tetracyclines (pseudotumor cerebri)",
      "Alcohol (retinoic acid accumulation)",
      "Other retinoids"
    ],
    "monitor": [
      "Liver/lipids/calcium",
      "Skin"
    ],
    "importantInvestigations": [
      "LFTs/lipids/calcium"
    ]
  },
  "ACTIVATED CHARCOAL": {
    "halfLife": "Not systemically absorbed (gastrointestinal)",
    "sideEffects": [
      "Constipation",
      "Black stools",
      "Nausea",
      "Vomiting",
      "Abdominal pain"
    ],
    "interactions": [
      "May reduce absorption of many drugs; separate by 2-4 hours"
    ],
    "monitor": [
      "GI symptoms"
    ],
    "importantInvestigations": [
      "Electrolytes if high-dose/renal"
    ]
  },
  "ALOGLIPTIN + METFORMIN": {
    "halfLife": "Alogliptin ~24 h; metformin ~4-6 h",
    "sideEffects": [
      "GI upset",
      "Hypoglycemia (with sulfonylureas/insulin)",
      "Pancreatitis",
      "Angioedema",
      "Lactic acidosis (metformin)"
    ],
    "interactions": [
      "Other antidiabetics/insulin/sulfonylureas (hypoglycemia)",
      "Carbonic anhydrase inhibitors (metformin acidosis)",
      "Strong CYP3A4 inducers (reduced alogliptin)"
    ],
    "monitor": [
      "Glucose/HbA1c",
      "Renal function"
    ],
    "importantInvestigations": [
      "Glucose/HbA1c",
      "Cr/eGFR"
    ]
  },
  "ALUM ROCK, LUMISKIN, TEFLOSE, LACTIC ACID, WHEATGERM OIL, SODIUM LACTATE, ALOE VERA, PARSLEY, OLIVE LEAF & PROPOLIS": {
    "halfLife": "Not applicable (topical)",
    "sideEffects": [
      "Irritation",
      "Dryness",
      "Burning",
      "Redness",
      "Rash",
      "Allergic contact dermatitis"
    ],
    "interactions": [
      "No significant systemic interactions; avoid eyes"
    ],
    "monitor": [
      "Local skin reaction"
    ],
    "importantInvestigations": [
      "None routine; patch test if allergic"
    ]
  },
  "BACITRACIN + NEOMYCIN + POLYMYXIN": {
    "halfLife": "Not systemically absorbed (topical)",
    "sideEffects": [
      "Local irritation",
      "Burning",
      "Itching",
      "Rash",
      "Allergic contact dermatitis"
    ],
    "interactions": [
      "No significant systemic interactions; avoid eyes"
    ],
    "monitor": [
      "Local skin reaction"
    ],
    "importantInvestigations": [
      "None routine; patch test if allergic"
    ]
  },
  "BILASTINE": {
    "halfLife": "~3-5 hours",
    "sideEffects": [
      "Drowsiness (less common)",
      "Dry mouth",
      "Fatigue",
      "Headache",
      "Nausea"
    ],
    "interactions": [
      "CNS depressants/alcohol (additive)",
      "Other antihistamines (additive)"
    ],
    "monitor": [
      "Drowsiness/dry mouth"
    ],
    "importantInvestigations": [
      "None routine"
    ]
  },
  "BUTENAFINE HYDROCHLORIDE": {
    "halfLife": "Not systemically absorbed (topical)",
    "sideEffects": [
      "Local irritation",
      "Burning",
      "Itching",
      "Redness",
      "Rash",
      "Allergic contact dermatitis"
    ],
    "interactions": [
      "No significant systemic interactions; avoid eyes"
    ],
    "monitor": [
      "Local skin reaction"
    ],
    "importantInvestigations": [
      "None routine; patch test if allergic"
    ]
  },
  "CALCIUM + MAGNESIUM + ZINC + VITAMIN D3": {
    "halfLife": "Not applicable (supplement)",
    "sideEffects": [
      "GI upset",
      "Constipation (calcium)",
      "Diarrhea (magnesium)",
      "Nausea",
      "Rash"
    ],
    "interactions": [
      "Tetracyclines/quinolones/iron/levothyroxine (reduced absorption)",
      "Thiazides (hypercalcemia)",
      "Other supplements (variable)"
    ],
    "monitor": [
      "GI symptoms",
      "Electrolytes"
    ],
    "importantInvestigations": [
      "Renal/electrolytes if high-dose"
    ]
  },
  "CARBIDOPA + ENTACAPONE + LEVODOPA": {
    "halfLife": "Carbidopa/levodopa ~1-2 h; entacapone ~0.4 h",
    "sideEffects": [
      "Dyskinesia",
      "Nausea",
      "Vomiting",
      "Diarrhea",
      "Hypotension",
      "Orthostasis",
      "Hallucinations",
      "Hypersalivation",
      "Serotonin syndrome (with serotonergic drugs)"
    ],
    "interactions": [
      "MAOIs",
      "Antipsychotics",
      "Antihypertensives",
      "Iron/chelators"
    ],
    "monitor": [
      "Dyskinesia/orthostasis",
      "Heart rate/blood pressure"
    ],
    "importantInvestigations": [
      "BP/HR",
      "LFTs if hepatic"
    ]
  },
  "CARBOCYSTEINE": {
    "halfLife": "~1-2 hours",
    "sideEffects": [
      "GI upset",
      "Nausea",
      "Diarrhea",
      "Rash",
      "Headache"
    ],
    "interactions": [
      "No significant interactions with common drugs"
    ],
    "monitor": [
      "GI symptoms",
      "Rash"
    ],
    "importantInvestigations": [
      "None routine"
    ]
  },
  "CHLORHEXIDINE": {
    "halfLife": "Not systemically absorbed (topical/oral rinse)",
    "sideEffects": [
      "Local irritation",
      "Burning",
      "Dryness",
      "Staining (long-term)",
      "Allergic contact dermatitis"
    ],
    "interactions": [
      "No significant systemic interactions; avoid eyes"
    ],
    "monitor": [
      "Local reaction",
      "Staining"
    ],
    "importantInvestigations": [
      "None routine"
    ]
  },
  "CHLORPHENIRAMINE + NAPHAZOLINE": {
    "halfLife": "Chlorpheniramine ~4-6 h; naphazoline ~2-4 h",
    "sideEffects": [
      "Drowsiness",
      "Dry mouth",
      "Dizziness",
      "Hypertension",
      "Rebound congestion",
      "Urinary retention",
      "Blurred vision"
    ],
    "interactions": [
      "CNS depressants/alcohol",
      "MAOIs",
      "Other antihistamines/decongestants"
    ],
    "monitor": [
      "Drowsiness",
      "Blood pressure"
    ],
    "importantInvestigations": [
      "None routine"
    ]
  },
  "COENZYME Q-10": {
    "halfLife": "~1-2 hours",
    "sideEffects": [
      "GI upset",
      "Nausea",
      "Diarrhea",
      "Rash",
      "Insomnia"
    ],
    "interactions": [
      "Warfarin (variable/reduced effect)",
      "Other supplements (variable)"
    ],
    "monitor": [
      "GI symptoms",
      "Bleeding if warfarin"
    ],
    "importantInvestigations": [
      "None routine"
    ]
  },
  "DASATINIB": {
    "halfLife": "~3-6 hours (active metabolite longer)",
    "sideEffects": [
      "Myelosuppression",
      "Rash",
      "Fluid retention/pleural effusion",
      "Diarrhea",
      "Fatigue",
      "QT prolongation"
    ],
    "interactions": [
      "CYP3A4 inhibitors/inducers",
      "PPIs (reduced absorption)",
      "Other QT-prolonging drugs"
    ],
    "monitor": [
      "CBC/platelets",
      "Fluid retention",
      "ECG/QT"
    ],
    "importantInvestigations": [
      "CBC/Cr/LFTs",
      "ECG"
    ]
  },
  "DEXAPANTHENOL": {
    "halfLife": "Not systemically absorbed (topical)",
    "sideEffects": [
      "Local irritation",
      "Dryness",
      "Itching",
      "Rash",
      "Allergic contact dermatitis"
    ],
    "interactions": [
      "No significant systemic interactions"
    ],
    "monitor": [
      "Local skin reaction"
    ],
    "importantInvestigations": [
      "None routine; patch test if allergic"
    ]
  },
  "DEXKETOPROFEN": {
    "halfLife": "~1-2 hours (active metabolites)",
    "sideEffects": [
      "GI pain/ulcer/bleeding",
      "Nausea",
      "Diarrhea",
      "Dizziness",
      "Rash",
      "Hypertension",
      "Renal impairment"
    ],
    "interactions": [
      "Anticoagulants/antiplatelets/SSRIs (bleeding)",
      "ACEi/ARBs/diuretics (renal)",
      "Lithium (increased levels)",
      "Other NSAIDs (GI/renal)"
    ],
    "monitor": [
      "GI/bleeding",
      "Blood pressure/renal function"
    ],
    "importantInvestigations": [
      "LFTs/renal",
      "CBC/bleeding if indicated"
    ]
  },
  "DIACEREIN": {
    "halfLife": "Not systemically absorbed (topical)",
    "sideEffects": [
      "Local irritation",
      "Burning",
      "Itching",
      "Redness",
      "Rash",
      "Allergic contact dermatitis"
    ],
    "interactions": [
      "No significant systemic interactions; avoid eyes"
    ],
    "monitor": [
      "Local skin reaction"
    ],
    "importantInvestigations": [
      "None routine; patch test if allergic"
    ]
  },
  "DICHLOROPHENYLCARBINOL + AMYLMETACRESOL": {
    "halfLife": "Not systemically absorbed (topical)",
    "sideEffects": [
      "Local irritation",
      "Dryness",
      "Itching",
      "Rash",
      "Allergic contact dermatitis"
    ],
    "interactions": [
      "No significant systemic interactions; avoid eyes"
    ],
    "monitor": [
      "Local skin reaction"
    ],
    "importantInvestigations": [
      "None routine; patch test if allergic"
    ]
  },
  "DILOXANIDE FUROATE + METRONIDAZOLE": {
    "halfLife": "Diloxanide furoate ~1-2 h; metronidazole ~6-8 h",
    "sideEffects": [
      "Nausea",
      "Diarrhea",
      "Abdominal pain",
      "Metallic taste",
      "Headache",
      "Dark urine",
      "Neuropathy (long-term)",
      "Hypersensitivity"
    ],
    "interactions": [
      "Alcohol (disulfiram-like)",
      "Warfarin (INR)",
      "Lithium",
      "Other drugs (variable)"
    ],
    "monitor": [
      "GI/headache",
      "Neuropathy"
    ],
    "importantInvestigations": [
      "CBC/LFTs/renal if indicated"
    ]
  },
  "DORZOLAMIDE": {
    "halfLife": "Not systemically absorbed (topical); systemic ~2 h",
    "sideEffects": [
      "Burning/stinging",
      "Blurred vision",
      "Ocular hyperemia",
      "Bradycardia",
      "Hypotension",
      "Bronchospasm"
    ],
    "interactions": [
      "Other beta-blockers/CNS depressants (additive)"
    ],
    "monitor": [
      "IOP",
      "Heart rate/blood pressure"
    ],
    "importantInvestigations": [
      "IOP",
      "HR/BP"
    ]
  },
  "ERDOSTEINE": {
    "halfLife": "~1-2 hours",
    "sideEffects": [
      "GI upset",
      "Nausea",
      "Diarrhea",
      "Rash",
      "Headache"
    ],
    "interactions": [
      "No significant interactions with common drugs"
    ],
    "monitor": [
      "GI symptoms",
      "Rash"
    ],
    "importantInvestigations": [
      "None routine"
    ]
  },
  "ETODOLAC": {
    "halfLife": "~2 hours",
    "sideEffects": [
      "GI pain/ulcer/bleeding",
      "Nausea",
      "Diarrhea",
      "Dizziness",
      "Rash",
      "Hypertension",
      "Renal impairment"
    ],
    "interactions": [
      "Anticoagulants/antiplatelets/SSRIs (bleeding)",
      "ACEi/ARBs/diuretics (renal)",
      "Lithium (increased levels)",
      "Other NSAIDs (GI/renal)"
    ],
    "monitor": [
      "GI/bleeding",
      "Blood pressure/renal function"
    ],
    "importantInvestigations": [
      "LFTs/renal",
      "CBC/bleeding if indicated"
    ]
  },
  "EZETIMIBE": {
    "halfLife": "~2-3 hours",
    "sideEffects": [
      "GI upset",
      "Diarrhea",
      "Abdominal pain",
      "Fatigue",
      "Headache",
      "Hepatotoxicity (rare)"
    ],
    "interactions": [
      "Other lipid-lowering drugs (variable)",
      "Cyclosporine (increased levels)"
    ],
    "monitor": [
      "Lipids",
      "Liver function"
    ],
    "importantInvestigations": [
      "Lipids/LFTs"
    ]
  },
  "FISH OIL": {
    "halfLife": "~1-2 hours",
    "sideEffects": [
      "GI upset",
      "Fishy aftertaste",
      "Nausea",
      "Diarrhea",
      "Bleeding risk (high-dose)"
    ],
    "interactions": [
      "Anticoagulants/antiplatelets (bleeding)",
      "Other supplements (variable)"
    ],
    "monitor": [
      "GI symptoms",
      "Bleeding"
    ],
    "importantInvestigations": [
      "None routine"
    ]
  },
  "FOLLITROPIN (RECOMBINANT FSH)": {
    "halfLife": "~20-30 hours",
    "sideEffects": [
      "Injection-site reactions",
      "OHSS",
      "Multiple pregnancy",
      "Abdominal pain",
      "Nausea",
      "Rash",
      "Headache"
    ],
    "interactions": [
      "Other gonadotropins/ART protocols"
    ],
    "monitor": [
      "OHSS",
      "Estradiol",
      "Ultrasound"
    ],
    "importantInvestigations": [
      "Estradiol/ultrasound",
      "CBC/renal if indicated"
    ]
  },
  "FUROSEMIDE + SPIRONOLACTONE": {
    "halfLife": "Furosemide ~1-2 h; spironolactone ~1.5 h (active metabolites longer)",
    "sideEffects": [
      "Dehydration",
      "Hypotension",
      "Electrolyte imbalance",
      "Hyperkalemia",
      "Hyperuricemia",
      "Hyperglycemia",
      "Photosensitivity"
    ],
    "interactions": [
      "Other diuretics/ACEi/ARBs/NSAIDs (renal/electrolytes)",
      "Potassium supplements/K-sparing (hyperkalemia)",
      "Lithium"
    ],
    "monitor": [
      "Blood pressure",
      "Electrolytes/renal function"
    ],
    "importantInvestigations": [
      "BMP/K/Cr",
      "Blood pressure"
    ]
  },
  "GLIMEPIRIDE + PIOGLITAZONE": {
    "halfLife": "Glimepiride ~5 h; pioglitazone ~3-7 h (active metabolites)",
    "sideEffects": [
      "Hypoglycemia",
      "Weight gain",
      "Edema",
      "Heart failure",
      "Fractures",
      "Hepatotoxicity"
    ],
    "interactions": [
      "Other antidiabetics/insulin/sulfonylureas (hypoglycemia)",
      "CYP2C8 inhibitors"
    ],
    "monitor": [
      "Glucose/HbA1c",
      "Edema/heart failure"
    ],
    "importantInvestigations": [
      "Glucose/HbA1c",
      "LFTs/Cr"
    ]
  },
  "GLUCOSE (DEXTROSE) + POTASSIUM CHLORIDE + SODIUM CHLORIDE + SODIUM CITRATE": {
    "halfLife": "Not applicable (IV fluid)",
    "sideEffects": [
      "Phlebitis",
      "Extravasation",
      "Hyperglycemia",
      "Hyperkalemia/hypokalemia",
      "Fluid overload",
      "Metabolic alkalosis (citrate)"
    ],
    "interactions": [
      "Other electrolytes/IV fluids"
    ],
    "monitor": [
      "Glucose/K/electrolytes",
      "Renal function"
    ],
    "importantInvestigations": [
      "Glucose/K/Cr/BMP"
    ]
  },
  "HYDROCORTISONE ACETATE": {
    "halfLife": "Topical: not systemic; corticosteroid short",
    "sideEffects": [
      "Local irritation",
      "Dryness",
      "Burning",
      "Itching",
      "Rash",
      "Skin thinning",
      "Allergic contact dermatitis"
    ],
    "interactions": [
      "No significant systemic interactions; avoid eyes/broken skin"
    ],
    "monitor": [
      "Local skin reaction",
      "Skin atrophy"
    ],
    "importantInvestigations": [
      "None routine; patch test if allergic"
    ]
  },
  "INDAPAMIDE": {
    "halfLife": "~8-16 hours",
    "sideEffects": [
      "Hypotension",
      "Dizziness",
      "Dehydration",
      "Hypokalemia",
      "Hyperuricemia",
      "Hyperglycemia",
      "Photosensitivity"
    ],
    "interactions": [
      "Other antihypertensives/diuretics (additive)",
      "NSAIDs (reduced effect/renal)",
      "Lithium"
    ],
    "monitor": [
      "Blood pressure",
      "Electrolytes/renal function"
    ],
    "importantInvestigations": [
      "BMP/K/Cr",
      "Blood pressure"
    ]
  },
  "INSULIN GLARGINE": {
    "halfLife": "~12-24 hours (peakless)",
    "sideEffects": [
      "Hypoglycemia",
      "Injection-site reactions",
      "Weight gain",
      "Lipodystrophy"
    ],
    "interactions": [
      "Other antidiabetics/oral hypoglycemics (hypoglycemia)"
    ],
    "monitor": [
      "Glucose/hypoglycemia"
    ],
    "importantInvestigations": [
      "Glucose",
      "Renal/hepatic if indicated"
    ]
  },
  "IPRATROPIUM BROMIDE": {
    "halfLife": "Inhaled/ophthalmic: systemic ~1-2 h",
    "sideEffects": [
      "Dry mouth",
      "Bitter taste",
      "Urinary retention",
      "Constipation",
      "Blurred vision",
      "Tachycardia"
    ],
    "interactions": [
      "Other anticholinergics/CNS depressants"
    ],
    "monitor": [
      "Dry mouth",
      "Urinary retention",
      "Heart rate"
    ],
    "importantInvestigations": [
      "None routine; ocular exam if needed"
    ]
  },
  "IVY LEAVES + THYME + LIQUORICE": {
    "halfLife": "Not applicable (herbal)",
    "sideEffects": [
      "GI upset",
      "Nausea",
      "Diarrhea",
      "Hypertension/edema (licorice)",
      "Hypokalemia",
      "Allergic rash"
    ],
    "interactions": [
      "Diuretics/antihypertensives (variable)",
      "Other supplements (variable)"
    ],
    "monitor": [
      "GI symptoms",
      "Blood pressure/electrolytes"
    ],
    "importantInvestigations": [
      "Electrolytes/BP if high-dose/long-term"
    ]
  },
  "LERCANIDIPINE": {
    "halfLife": "~2-4 hours",
    "sideEffects": [
      "Peripheral edema",
      "Flushing",
      "Headache",
      "Dizziness",
      "Palpitations",
      "Hypotension"
    ],
    "interactions": [
      "Other antihypertensives/CNS depressants (additive)",
      "CYP3A4 inhibitors/inducers",
      "Grapefruit (variable)"
    ],
    "monitor": [
      "Blood pressure",
      "Edema"
    ],
    "importantInvestigations": [
      "BP",
      "ECG if indicated"
    ]
  },
  "LOPERAMIDE": {
    "halfLife": "~10-12 hours (active metabolite)",
    "sideEffects": [
      "Constipation",
      "Abdominal pain",
      "Dizziness",
      "Drowsiness",
      "Urinary retention"
    ],
    "interactions": [
      "CNS depressants/opioids (sedation/respiratory depression)",
      "Other antidiarrheals"
    ],
    "monitor": [
      "Constipation",
      "Sedation"
    ],
    "importantInvestigations": [
      "None routine"
    ]
  },
  "MAGALDRATE": {
    "halfLife": "Not systemically absorbed (gastrointestinal)",
    "sideEffects": [
      "Constipation",
      "Diarrhea",
      "Nausea",
      "Abdominal pain",
      "Hypermagnesemia (renal failure)"
    ],
    "interactions": [
      "May reduce absorption of other drugs; separate by ~2 hours",
      "Other antacids (additive)"
    ],
    "monitor": [
      "GI symptoms",
      "Electrolytes"
    ],
    "importantInvestigations": [
      "Electrolytes/renal if high-dose"
    ]
  },
  "METRONIDAZOLE + SPIRAMYCIN": {
    "halfLife": "Metronidazole ~6-8 h; spiramycin ~2-3 h",
    "sideEffects": [
      "Nausea",
      "Metallic taste",
      "Diarrhea",
      "Headache",
      "Dark urine",
      "Neuropathy (long-term)",
      "Hypersensitivity"
    ],
    "interactions": [
      "Alcohol (disulfiram-like)",
      "Warfarin (INR)",
      "Lithium",
      "Other drugs (variable)"
    ],
    "monitor": [
      "GI/headache",
      "Neuropathy"
    ],
    "importantInvestigations": [
      "CBC/LFTs/renal if indicated"
    ]
  },
  "MOLNUPIRAVIR": {
    "halfLife": "~1-2 hours (active metabolite)",
    "sideEffects": [
      "Nausea",
      "Diarrhea",
      "Dizziness",
      "Headache",
      "Increased INR (warfarin)",
      "Rash"
    ],
    "interactions": [
      "Warfarin (INR)",
      "Other drugs (variable)"
    ],
    "monitor": [
      "GI symptoms",
      "INR if warfarin"
    ],
    "importantInvestigations": [
      "INR/CBC/LFTs if indicated"
    ]
  },
  "NALBUPHINE": {
    "halfLife": "~4-6 hours",
    "sideEffects": [
      "Drowsiness",
      "Dizziness",
      "Nausea",
      "Constipation",
      "Respiratory depression",
      "Withdrawal"
    ],
    "interactions": [
      "CNS depressants/opioids/antihistamines (additive)",
      "MAOIs"
    ],
    "monitor": [
      "Sedation/respiratory status",
      "Constipation"
    ],
    "importantInvestigations": [
      "None routine",
      "ECG if cardiac symptoms"
    ]
  },
  "NEOSTIGMINE": {
    "halfLife": "~1-2 hours",
    "sideEffects": [
      "Nausea",
      "Vomiting",
      "Diarrhea",
      "Abdominal cramps",
      "Bradycardia",
      "Salivation",
      "Sweating",
      "Muscle fasciculations"
    ],
    "interactions": [
      "Other cholinesterase inhibitors/anticholinergics",
      "Beta-blockers/digoxin"
    ],
    "monitor": [
      "GI symptoms",
      "Heart rate",
      "Bronchospasm"
    ],
    "importantInvestigations": [
      "HR/BP",
      "ECG if indicated"
    ]
  },
  "NICOTINIC ACID": {
    "halfLife": "~20-45 minutes",
    "sideEffects": [
      "Flushing",
      "Itching",
      "GI upset",
      "Hyperglycemia",
      "Hepatotoxicity (high-dose)",
      "Hypotension"
    ],
    "interactions": [
      "Other lipid-lowering/antidiabetics/anticoagulants"
    ],
    "monitor": [
      "Flushing/GI",
      "Glucose/liver"
    ],
    "importantInvestigations": [
      "Lipids/glucose/LFTs"
    ]
  },
  "NYSTATIN": {
    "halfLife": "Not systemically absorbed (oral/topical)",
    "sideEffects": [
      "GI upset",
      "Nausea",
      "Diarrhea",
      "Rash",
      "Allergic reaction"
    ],
    "interactions": [
      "No significant systemic interactions"
    ],
    "monitor": [
      "GI symptoms",
      "Rash"
    ],
    "importantInvestigations": [
      "None routine"
    ]
  },
  "OCTREOTIDE": {
    "halfLife": "~1-2 hours",
    "sideEffects": [
      "Hyperglycemia",
      "Diarrhea",
      "Abdominal pain",
      "Gallstones",
      "Bradycardia",
      "Injection-site pain",
      "Steatorrhea"
    ],
    "interactions": [
      "Other antiarrhythmics/bradycardic drugs"
    ],
    "monitor": [
      "Glucose",
      "Heart rate",
      "GI symptoms"
    ],
    "importantInvestigations": [
      "Glucose/HR/ECG",
      "Gallbladder ultrasound if indicated"
    ]
  },
  "ORNIDAZOLE": {
    "halfLife": "~6-12 hours",
    "sideEffects": [
      "Nausea",
      "Metallic taste",
      "Diarrhea",
      "Headache",
      "Dizziness",
      "Dark urine",
      "Neuropathy (long-term)"
    ],
    "interactions": [
      "Alcohol (disulfiram-like)",
      "Warfarin (INR)",
      "Lithium"
    ],
    "monitor": [
      "GI/headache",
      "Neuropathy"
    ],
    "importantInvestigations": [
      "CBC/LFTs/renal if indicated"
    ]
  },
  "OSELTAMIVIR": {
    "halfLife": "~1-2 hours (active metabolite ~6-8 h)",
    "sideEffects": [
      "Nausea",
      "Vomiting",
      "Headache",
      "Dizziness",
      "Behavioral changes (rare)",
      "Rash"
    ],
    "interactions": [
      "Other drugs (variable)"
    ],
    "monitor": [
      "GI/headache"
    ],
    "importantInvestigations": [
      "None routine"
    ]
  },
  "PROBIOTIC": {
    "halfLife": "Not applicable (supplement)",
    "sideEffects": [
      "Rare GI upset",
      "Bloating",
      "Diarrhea",
      "Rash/allergic"
    ],
    "interactions": [
      "Other supplements/antibiotics (variable)"
    ],
    "monitor": [
      "GI symptoms",
      "Allergic reactions"
    ],
    "importantInvestigations": [
      "None routine"
    ]
  },
  "PSYLLIUM HUSK POWDER": {
    "halfLife": "Not systemically absorbed (gastrointestinal)",
    "sideEffects": [
      "Bloating",
      "Gas",
      "Abdominal pain",
      "Constipation if insufficient water",
      "Diarrhea"
    ],
    "interactions": [
      "May delay absorption of other drugs; separate by ~2 hours",
      "Other laxatives (additive)"
    ],
    "monitor": [
      "GI symptoms",
      "Hydration"
    ],
    "importantInvestigations": [
      "Electrolytes/renal if high-dose"
    ]
  },
  "RACECADOTRIL": {
    "halfLife": "~1-2 hours (active metabolite)",
    "sideEffects": [
      "GI upset",
      "Nausea",
      "Diarrhea",
      "Dizziness",
      "Headache",
      "Rash"
    ],
    "interactions": [
      "No significant interactions with common drugs"
    ],
    "monitor": [
      "GI symptoms",
      "Headache"
    ],
    "importantInvestigations": [
      "None routine"
    ]
  },
  "ROPINIROLE": {
    "halfLife": "~1 hour (extended-release longer)",
    "sideEffects": [
      "Nausea",
      "Dizziness",
      "Somnolence",
      "Hypotension",
      "Dyskinesia",
      "Hallucinations",
      "Impulse control disorders"
    ],
    "interactions": [
      "Other antihypertensives/CNS depressants (additive)",
      "Antipsychotics"
    ],
    "monitor": [
      "Blood pressure/heart rate",
      "Somnolence/dyskinesia"
    ],
    "importantInvestigations": [
      "BP/HR",
      "ECG if indicated"
    ]
  },
  "SACUBITRIL + VALSARTAN": {
    "halfLife": "~1-2 hours (active metabolite longer)",
    "sideEffects": [
      "Hypotension",
      "Hyperkalemia",
      "Renal impairment",
      "Cough (less than ACE inhibitors)",
      "Angioedema",
      "Dizziness"
    ],
    "interactions": [
      "Potassium supplements/K-sparing/ACEi/ARB (hyperkalemia/angioedema)",
      "NSAIDs (renal/reduced effect)"
    ],
    "monitor": [
      "Blood pressure",
      "Potassium/renal function"
    ],
    "importantInvestigations": [
      "BMP/K/Cr",
      "Blood pressure"
    ]
  },
  "TELMISARTAN": {
    "halfLife": "~24 hours (active metabolite longer)",
    "sideEffects": [
      "Dizziness",
      "Hypotension",
      "Hyperkalemia",
      "Renal impairment",
      "Angioedema (rare)"
    ],
    "interactions": [
      "Potassium supplements/K-sparing/ACEi (hyperkalemia)",
      "NSAIDs (renal/reduced effect)",
      "Lithium"
    ],
    "monitor": [
      "Blood pressure",
      "Potassium/renal function"
    ],
    "importantInvestigations": [
      "BMP/K/Cr",
      "Blood pressure"
    ]
  },
  "TIMOLOL + TRAVOPROST": {
    "halfLife": "Timolol ~1-2 h; travoprost ocular ~30-40 h",
    "sideEffects": [
      "Local irritation",
      "Blurred vision",
      "Bradycardia",
      "Hypotension",
      "Bronchoconstriction",
      "Eyelid/lash changes"
    ],
    "interactions": [
      "Other beta-blockers/CNS depressants (additive)"
    ],
    "monitor": [
      "IOP",
      "Heart rate/blood pressure"
    ],
    "importantInvestigations": [
      "IOP",
      "HR/BP"
    ]
  },
  "TOLVAPTAN": {
    "halfLife": "~4-6 hours",
    "sideEffects": [
      "Thirst",
      "Polyuria",
      "Hypernatremia",
      "Dehydration",
      "Dizziness",
      "Nausea"
    ],
    "interactions": [
      "Other drugs (variable)"
    ],
    "monitor": [
      "Sodium/weight/urine output"
    ],
    "importantInvestigations": [
      "Serum sodium/osmolality",
      "Renal function"
    ]
  },
  "TRAVOPROST": {
    "halfLife": "Ocular ~30-40 hours; systemic low",
    "sideEffects": [
      "Eye redness",
      "Itching",
      "Blurred vision",
      "Eyelid/lash changes",
      "Iris pigmentation",
      "Headache"
    ],
    "interactions": [
      "Other glaucoma medications (variable)"
    ],
    "monitor": [
      "IOP",
      "Local eye reaction"
    ],
    "importantInvestigations": [
      "IOP/ocular exam"
    ]
  },
  "TRIMETAZIDINE": {
    "halfLife": "~4-6 hours",
    "sideEffects": [
      "Drowsiness",
      "Dry mouth",
      "Blurred vision",
      "Constipation",
      "Urinary retention",
      "Nausea"
    ],
    "interactions": [
      "CNS depressants/alcohol (additive)",
      "Other anticholinergics"
    ],
    "monitor": [
      "Drowsiness/dry mouth",
      "Urinary retention"
    ],
    "importantInvestigations": [
      "None routine"
    ]
  },
  "TRYPSIN + BROMELAIN + RUTIN": {
    "halfLife": "Not systemically absorbed (oral/topical); variable",
    "sideEffects": [
      "GI upset",
      "Nausea",
      "Allergic reaction",
      "Rash"
    ],
    "interactions": [
      "Anticoagulants/antiplatelets (bleeding)",
      "Other enzymes (variable)"
    ],
    "monitor": [
      "GI symptoms",
      "Bleeding"
    ],
    "importantInvestigations": [
      "None routine",
      "CBC/bleeding if anticoagulated"
    ]
  },
  "VINORELBINE": {
    "halfLife": "~2-3 hours",
    "sideEffects": [
      "Myelosuppression",
      "Neutropenia",
      "Anemia",
      "Thrombocytopenia",
      "Nausea",
      "Vomiting",
      "Constipation",
      "Neuropathy",
      "Alopecia"
    ],
    "interactions": [
      "Other myelosuppressants",
      "CYP3A4 inhibitors/inducers (variable)"
    ],
    "monitor": [
      "CBC/platelets",
      "Neuropathy"
    ],
    "importantInvestigations": [
      "CBC/Cr/LFTs"
    ]
  },
  "VITAMIN E": {
    "halfLife": "~1-2 hours",
    "sideEffects": [
      "GI upset",
      "Nausea",
      "Diarrhea",
      "Headache",
      "Bleeding risk (high-dose)",
      "Rash"
    ],
    "interactions": [
      "Anticoagulants/antiplatelets (bleeding)",
      "Other supplements (variable)"
    ],
    "monitor": [
      "GI symptoms",
      "Bleeding"
    ],
    "importantInvestigations": [
      "None routine"
    ]
  },
  "VITAMINS(A + C + D3 + E + K + B6 + B12) + THIAMINE + RIBOFLAVIN + NIACIN + FOLIC ACID + BIOTIN + PANTOTHENIC ACID + CALCIUM + IRON + PHOSPHORUS + IODINE + MAGNESIUM + ZINC + SELENIUM + ..": {
    "halfLife": "Not applicable (supplement)",
    "sideEffects": [
      "GI upset",
      "Nausea",
      "Diarrhea",
      "Rash",
      "Hypervitaminosis (fat-soluble excess)"
    ],
    "interactions": [
      "Other supplements/antibiotics (variable)"
    ],
    "monitor": [
      "GI symptoms",
      "Allergic reactions"
    ],
    "importantInvestigations": [
      "None routine"
    ]
  },
  "ZINC OXIDE": {
    "halfLife": "Topical: not systemic; dietary ~1-2 hours",
    "sideEffects": [
      "Local irritation",
      "Burning",
      "Itching",
      "Rash"
    ],
    "interactions": [
      "Tetracyclines/quinolones/iron/levothyroxine (reduced absorption, oral)"
    ],
    "monitor": [
      "Local skin reaction",
      "GI symptoms"
    ],
    "importantInvestigations": [
      "None routine; electrolytes if high-dose"
    ]
  },
  "ALFUZOSIN": {
    "halfLife": "~2-4 hours",
    "sideEffects": [
      "Dizziness",
      "Hypotension",
      "Orthostasis",
      "Fatigue",
      "Headache",
      "Edema"
    ],
    "interactions": [
      "Other antihypertensives/CNS depressants (additive)",
      "CYP3A4 inhibitors"
    ],
    "monitor": [
      "Blood pressure/orthostasis"
    ],
    "importantInvestigations": [
      "BP/HR"
    ]
  },
  "ALUMINIUM HYDROXIDE + MAGNESIUM HYDROXIDE + SIMETHICONE": {
    "halfLife": "Not systemically absorbed (gastrointestinal)",
    "sideEffects": [
      "Constipation",
      "Diarrhea",
      "Nausea",
      "Abdominal pain",
      "Hypermagnesemia (renal failure)"
    ],
    "interactions": [
      "May reduce absorption of other drugs; separate by ~2 hours",
      "Other antacids (additive)"
    ],
    "monitor": [
      "GI symptoms",
      "Electrolytes"
    ],
    "importantInvestigations": [
      "Electrolytes/renal if high-dose"
    ]
  },
  "AMINO ACIDS": {
    "halfLife": "Not applicable (supplement)",
    "sideEffects": [
      "GI upset",
      "Nausea",
      "Diarrhea",
      "Rash"
    ],
    "interactions": [
      "Other supplements/antibiotics (variable)"
    ],
    "monitor": [
      "GI symptoms",
      "Allergic reactions"
    ],
    "importantInvestigations": [
      "None routine"
    ]
  },
  "ANALGESIC": {
    "halfLife": "Not applicable (analgesic)",
    "sideEffects": [
      "GI upset",
      "Nausea",
      "Rash",
      "Liver/kidney toxicity (depending agent)",
      "Drowsiness (opioid)"
    ],
    "interactions": [
      "Other analgesics",
      "CNS depressants (additive)",
      "Anticoagulants/antiplatelets (bleeding)"
    ],
    "monitor": [
      "GI/bleeding",
      "Liver/kidney"
    ],
    "importantInvestigations": [
      "None routine",
      "LFTs/renal if needed"
    ]
  },
  "BUDESONIDE + FORMOTEROL": {
    "halfLife": "Budesonide ~2-3 h; formoterol ~10-20 h",
    "sideEffects": [
      "Oral thrush",
      "Hoarseness",
      "Tremor",
      "Palpitations",
      "Tachycardia",
      "Hypokalemia"
    ],
    "interactions": [
      "Other beta-agonists/CNS depressants",
      "QT-prolonging drugs"
    ],
    "monitor": [
      "Heart rate/blood pressure",
      "Potassium",
      "Respiratory symptoms"
    ],
    "importantInvestigations": [
      "HR/BP/K",
      "Pulmonary function if indicated"
    ]
  },
  "BUTOCONAZOLE": {
    "halfLife": "Not systemically absorbed (topical)",
    "sideEffects": [
      "Local irritation",
      "Burning",
      "Itching",
      "Redness",
      "Rash"
    ],
    "interactions": [
      "No significant systemic interactions; avoid eyes"
    ],
    "monitor": [
      "Local skin reaction"
    ],
    "importantInvestigations": [
      "None routine; patch test if allergic"
    ]
  },
  "CALCIUM CARBONATE + FAMOTIDINE + MAGNESIUM HYDROXIDE": {
    "halfLife": "Not systemically absorbed (gastrointestinal)",
    "sideEffects": [
      "Constipation",
      "Diarrhea",
      "Nausea",
      "Abdominal pain",
      "Hypercalcemia/magnesium (renal failure)"
    ],
    "interactions": [
      "May reduce absorption of other drugs; separate by ~2 hours",
      "Other antacids (additive)"
    ],
    "monitor": [
      "GI symptoms",
      "Electrolytes"
    ],
    "importantInvestigations": [
      "Electrolytes/renal if high-dose"
    ]
  },
  "CALCIUM CHLORIDE + POTASSIUM CHLORIDE + SODIUM ACETATE + SODIUM CHLORIDE": {
    "halfLife": "Not applicable (IV fluid)",
    "sideEffects": [
      "Phlebitis",
      "Extravasation",
      "Hyperkalemia/hypocalcemia",
      "Fluid overload",
      "Metabolic alkalosis"
    ],
    "interactions": [
      "Other electrolytes/IV fluids"
    ],
    "monitor": [
      "Potassium/calcium/electrolytes",
      "Renal function"
    ],
    "importantInvestigations": [
      "K/Ca/Cr/BMP"
    ]
  },
  "CANAGLIFLOZIN": {
    "halfLife": "~6-8 hours",
    "sideEffects": [
      "Genital mycotic infections",
      "UTI",
      "Polyuria",
      "Hypotension",
      "Volume depletion",
      "Ketoacidosis",
      "Amputation risk (toe)",
      "Hypoglycemia (with insulin/sulfonylurea)"
    ],
    "interactions": [
      "Other antidiabetics/insulin (hypoglycemia)",
      "Diuretics (volume depletion)"
    ],
    "monitor": [
      "Glucose/genital/UTI/volume"
    ],
    "importantInvestigations": [
      "Glucose/K/Cr/eGFR",
      "HbA1c"
    ]
  },
  "CEREALS": {
    "halfLife": "Not applicable (food)",
    "sideEffects": [
      "Rare allergy",
      "GI upset"
    ],
    "interactions": [
      "Other supplements (variable)"
    ],
    "monitor": [
      "GI symptoms",
      "Allergic reactions"
    ],
    "importantInvestigations": [
      "None routine"
    ]
  },
  "CHLORZOXAZONE + PARACETAMOL(ACETAMINOPHEN)": {
    "halfLife": "Chlorzoxazone ~1-2 h; paracetamol ~2-3 hours",
    "sideEffects": [
      "Drowsiness",
      "Dizziness",
      "GI upset",
      "Rash",
      "Liver toxicity (paracetamol)"
    ],
    "interactions": [
      "CNS depressants/alcohol (additive)",
      "Warfarin (INR)",
      "Other paracetamol/NSAIDs (liver/GI)"
    ],
    "monitor": [
      "Drowsiness",
      "Liver function",
      "INR if warfarin"
    ],
    "importantInvestigations": [
      "LFTs/INR if indicated"
    ]
  },
  "CHONDROITIN + GLUCOSAMINE": {
    "halfLife": "Not applicable (supplement)",
    "sideEffects": [
      "GI upset",
      "Nausea",
      "Diarrhea",
      "Rash",
      "Headache"
    ],
    "interactions": [
      "Warfarin (variable INR)",
      "Other supplements (variable)"
    ],
    "monitor": [
      "GI symptoms",
      "Bleeding/INR if warfarin"
    ],
    "importantInvestigations": [
      "None routine",
      "INR if warfarin"
    ]
  },
  "CHYMOTRYPSIN + TRYPSIN": {
    "halfLife": "Not systemically absorbed (oral/topical); variable",
    "sideEffects": [
      "GI upset",
      "Nausea",
      "Allergic reaction",
      "Rash"
    ],
    "interactions": [
      "Anticoagulants/antiplatelets (bleeding)",
      "Other enzymes (variable)"
    ],
    "monitor": [
      "GI symptoms",
      "Bleeding"
    ],
    "importantInvestigations": [
      "None routine",
      "CBC/bleeding if anticoagulated"
    ]
  },
  "CILASTATIN + IMIPENEM": {
    "halfLife": "Cilastatin ~1-2 h; imipenem ~1 hour",
    "sideEffects": [
      "Nausea",
      "Diarrhea",
      "Rash",
      "Seizures (imipenem)",
      "C. difficile infection",
      "Hypersensitivity",
      "Phlebitis"
    ],
    "interactions": [
      "Other antibiotics",
      "Valproic acid (variable)",
      "Probenecid (variable)"
    ],
    "monitor": [
      "GI/rash",
      "Seizures"
    ],
    "importantInvestigations": [
      "CBC/Cr/LFTs",
      "Seizure monitoring if indicated"
    ]
  },
  "CINNARIZINE": {
    "halfLife": "~3-5 hours",
    "sideEffects": [
      "Drowsiness",
      "Dry mouth",
      "Dizziness",
      "Headache",
      "Constipation",
      "Urinary retention",
      "Extrapyramidal symptoms (long-term)"
    ],
    "interactions": [
      "CNS depressants/alcohol (additive)",
      "Other sedatives"
    ],
    "monitor": [
      "Drowsiness",
      "Urinary retention",
      "Extrapyramidal symptoms"
    ],
    "importantInvestigations": [
      "None routine"
    ]
  },
  "CIPROFLOXACIN + TINIDAZOLE": {
    "halfLife": "Ciprofloxacin ~4 h; tinidazole ~1-2 h (active metabolite)",
    "sideEffects": [
      "GI upset",
      "Nausea",
      "Diarrhea",
      "Metallic taste",
      "Headache",
      "Rash",
      "Tendon risk (ciprofloxacin)",
      "Neuropathy"
    ],
    "interactions": [
      "Antacids/iron/calcium (ciprofloxacin chelation)",
      "Alcohol (tinidazole disulfiram-like)",
      "Warfarin (INR)",
      "Other drugs (variable)"
    ],
    "monitor": [
      "GI/headache",
      "INR if warfarin"
    ],
    "importantInvestigations": [
      "CBC/Cr/LFTs",
      "INR if indicated"
    ]
  },
  "CISATRACURIUM BESYLATE": {
    "halfLife": "~20-30 minutes (ester hydrolysis)",
    "sideEffects": [
      "Hypotension",
      "Bradycardia/apnea",
      "Paralysis",
      "Aspiration",
      "Rash"
    ],
    "interactions": [
      "Other anesthetics/CNS depressants"
    ],
    "monitor": [
      "Heart rate/blood pressure",
      "Respiratory status",
      "Blockade"
    ],
    "importantInvestigations": [
      "ECG/HR/BP",
      "Labs if indicated"
    ]
  },
  "CYCLOPENTOLATE": {
    "halfLife": "~1-2 hours",
    "sideEffects": [
      "Blurred vision",
      "Photophobia",
      "Dry mouth",
      "Tachycardia",
      "Urinary retention",
      "Systemic anticholinergic effects"
    ],
    "interactions": [
      "Other anticholinergics/CNS depressants"
    ],
    "monitor": [
      "Vision",
      "Heart rate",
      "Urinary retention"
    ],
    "importantInvestigations": [
      "None routine; ocular exam if needed"
    ]
  },
  "CYCLOPHOSPHAMIDE": {
    "halfLife": "~1-2 hours (active metabolites)",
    "sideEffects": [
      "Myelosuppression",
      "Nausea",
      "Vomiting",
      "Alopecia",
      "Hemorrhagic cystitis",
      "Infertility",
      "Secondary malignancy"
    ],
    "interactions": [
      "Other myelosuppressants/radiotherapy",
      "Mesnia/hydration"
    ],
    "monitor": [
      "CBC/platelets",
      "Urine",
      "Liver/renal function"
    ],
    "importantInvestigations": [
      "CBC/Cr/LFTs"
    ]
  },
  "DABIGATRAN ETEXILATE": {
    "halfLife": "~2-3 hours (active metabolite)",
    "sideEffects": [
      "Bleeding",
      "GI upset",
      "Dyspepsia",
      "Anemia"
    ],
    "interactions": [
      "P-gp inhibitors/inducers (verapamil, amiodarone, rifampin)",
      "Other anticoagulants/antiplatelets"
    ],
    "monitor": [
      "Bleeding",
      "Renal function"
    ],
    "importantInvestigations": [
      "Hb/Cr/renal",
      "INR not reliable"
    ]
  },
  "DESONIDE": {
    "halfLife": "Topical: not systemic; corticosteroid short",
    "sideEffects": [
      "Local irritation",
      "Dryness",
      "Burning",
      "Itching",
      "Rash",
      "Skin thinning",
      "Allergic contact dermatitis"
    ],
    "interactions": [
      "No significant systemic interactions; avoid eyes/broken skin"
    ],
    "monitor": [
      "Local skin reaction",
      "Skin atrophy"
    ],
    "importantInvestigations": [
      "None routine; patch test if allergic"
    ]
  },
  "DEXIBUPROFEN": {
    "halfLife": "~2-3 hours",
    "sideEffects": [
      "GI pain/ulcer/bleeding",
      "Nausea",
      "Diarrhea",
      "Dizziness",
      "Rash",
      "Hypertension",
      "Renal impairment"
    ],
    "interactions": [
      "Anticoagulants/antiplatelets/SSRIs (bleeding)",
      "ACEi/ARBs/diuretics (renal)",
      "Lithium (increased levels)",
      "Other NSAIDs (GI/renal)"
    ],
    "monitor": [
      "GI/bleeding",
      "Blood pressure/renal function"
    ],
    "importantInvestigations": [
      "LFTs/renal",
      "CBC/bleeding if indicated"
    ]
  },
  "DIMETHYL FUMARATE": {
    "halfLife": "~1-2 hours (active metabolite)",
    "sideEffects": [
      "Flushing",
      "GI upset",
      "Nausea",
      "Diarrhea",
      "Abdominal pain",
      "Lymphopenia",
      "Herpes simplex",
      "Liver enzyme increases"
    ],
    "interactions": [
      "Other immunosuppressants"
    ],
    "monitor": [
      "Lymphocyte count",
      "Liver function"
    ],
    "importantInvestigations": [
      "CBC/lymphocytes/LFTs"
    ]
  },
  "DOCUSATE SODIUM": {
    "halfLife": "~1-2 hours (not well absorbed)",
    "sideEffects": [
      "Diarrhea",
      "Cramping",
      "Nausea",
      "Electrolyte imbalance"
    ],
    "interactions": [
      "Other laxatives (additive)",
      "Drugs affecting motility"
    ],
    "monitor": [
      "GI symptoms",
      "Electrolytes"
    ],
    "importantInvestigations": [
      "Electrolytes/renal if high-dose"
    ]
  },
  "ENALAPRIL + HYDROCHLOROTHIAZIDE": {
    "halfLife": "Enalapril ~1-2 h (active metabolite longer); HCTZ ~6-15 h",
    "sideEffects": [
      "Dizziness",
      "Hypotension",
      "Dry cough",
      "Hyperkalemia",
      "Renal impairment",
      "Photosensitivity"
    ],
    "interactions": [
      "Potassium supplements/K-sparing/ACEi (hyperkalemia)",
      "NSAIDs (renal/reduced effect)",
      "Lithium",
      "Other antihypertensives"
    ],
    "monitor": [
      "Blood pressure",
      "Potassium/renal function"
    ],
    "importantInvestigations": [
      "BMP/K/Cr",
      "Blood pressure"
    ]
  },
  "ETHINYL ESTRADIOL + GESTODENE": {
    "halfLife": "Ethinyl estradiol ~10-20 h; gestodene ~12-24 h",
    "sideEffects": [
      "Nausea",
      "Breast tenderness",
      "Headache",
      "Breakthrough bleeding",
      "VTE risk",
      "Hypertension"
    ],
    "interactions": [
      "CYP3A4 inducers (reduced effect)",
      "Other drugs (variable)"
    ],
    "monitor": [
      "Blood pressure",
      "Bleeding"
    ],
    "importantInvestigations": [
      "Blood pressure",
      "Pregnancy test if missed"
    ]
  },
  "ETHYL ALCOHOL 70%": {
    "halfLife": "Not applicable (topical)",
    "sideEffects": [
      "Local irritation",
      "Drying",
      "Burning",
      "Allergic contact dermatitis"
    ],
    "interactions": [
      "No significant systemic interactions; avoid eyes/mucous membranes"
    ],
    "monitor": [
      "Local skin reaction"
    ],
    "importantInvestigations": [
      "None routine; patch test if allergic"
    ]
  },
  "EVENING PRIMROSE OIL": {
    "halfLife": "~1-2 hours (GLA)",
    "sideEffects": [
      "GI upset",
      "Nausea",
      "Diarrhea",
      "Headache",
      "Rash"
    ],
    "interactions": [
      "Anticoagulants/antiplatelets (bleeding, variable)",
      "Other supplements (variable)"
    ],
    "monitor": [
      "GI symptoms",
      "Bleeding"
    ],
    "importantInvestigations": [
      "None routine"
    ]
  },
  "EVEROLIMUS": {
    "halfLife": "~20-30 hours",
    "sideEffects": [
      "Myelosuppression",
      "Stomatitis",
      "Diarrhea",
      "Rash",
      "Edema",
      "Hyperlipidemia",
      "Proteinuria",
      "Infections"
    ],
    "interactions": [
      "CYP3A4 inhibitors/inducers",
      "Other immunosuppressants"
    ],
    "monitor": [
      "CBC/renal function",
      "Lipids"
    ],
    "importantInvestigations": [
      "CBC/Cr/LFTs/lipids"
    ]
  },
  "FERRIC HYDROXIDE POLYMALTOSE": {
    "halfLife": "~1-2 hours (iron)",
    "sideEffects": [
      "GI upset",
      "Constipation",
      "Nausea",
      "Dark stools",
      "Diarrhea"
    ],
    "interactions": [
      "Tetracyclines/quinolones/levothyroxine/calcium (reduced absorption)",
      "Other iron products"
    ],
    "monitor": [
      "GI/constipation"
    ],
    "importantInvestigations": [
      "Iron/ferritin/CBC if indicated"
    ]
  },
  "FLURBIPROFEN": {
    "halfLife": "~3-5 hours",
    "sideEffects": [
      "GI pain/ulcer/bleeding",
      "Nausea",
      "Diarrhea",
      "Dizziness",
      "Rash",
      "Hypertension",
      "Renal impairment"
    ],
    "interactions": [
      "Anticoagulants/antiplatelets/SSRIs (bleeding)",
      "ACEi/ARBs/diuretics (renal)",
      "Lithium (increased levels)",
      "Other NSAIDs (GI/renal)"
    ],
    "monitor": [
      "GI/bleeding",
      "Blood pressure/renal function"
    ],
    "importantInvestigations": [
      "LFTs/renal",
      "CBC/bleeding if indicated"
    ]
  },
  "FOLIC ACID + VITAMIN B12": {
    "halfLife": "Folic acid ~3-6 h; B12 stored (~1-2 h per dose)",
    "sideEffects": [
      "GI upset",
      "Nausea",
      "Rash",
      "Hypersensitivity"
    ],
    "interactions": [
      "Other supplements/antibiotics (variable)"
    ],
    "monitor": [
      "GI symptoms",
      "Allergic reactions"
    ],
    "importantInvestigations": [
      "None routine"
    ]
  },
  "GLUCOSE (DEXTROSE) + POTASSIUM CHLORIDE": {
    "halfLife": "Not applicable (IV fluid)",
    "sideEffects": [
      "Phlebitis",
      "Extravasation",
      "Hyperglycemia",
      "Hyperkalemia/hypokalemia",
      "Fluid overload"
    ],
    "interactions": [
      "Other electrolytes/IV fluids"
    ],
    "monitor": [
      "Glucose/potassium/renal function"
    ],
    "importantInvestigations": [
      "Glucose/K/Cr/BMP"
    ]
  },
  "HUMAN CHORIONIC GONADOTROPHIN": {
    "halfLife": "~20-30 hours",
    "sideEffects": [
      "Injection-site reactions",
      "Ovarian hyperstimulation",
      "Multiple pregnancy",
      "Abdominal pain",
      "Nausea",
      "Rash"
    ],
    "interactions": [
      "Other gonadotropins/ART protocols"
    ],
    "monitor": [
      "OHSS",
      "Estradiol/ultrasound"
    ],
    "importantInvestigations": [
      "Estradiol/ultrasound",
      "CBC/renal if indicated"
    ]
  },
  "HYDROCORTISONE + MICONAZOLE": {
    "halfLife": "Topical: not systemic; corticosteroid short",
    "sideEffects": [
      "Local irritation",
      "Dryness",
      "Burning",
      "Itching",
      "Rash",
      "Skin thinning",
      "Allergic contact dermatitis"
    ],
    "interactions": [
      "No significant systemic interactions; avoid eyes/broken skin"
    ],
    "monitor": [
      "Local skin reaction",
      "Skin atrophy"
    ],
    "importantInvestigations": [
      "None routine; patch test if allergic"
    ]
  },
  "HYPERICUM + NEEM": {
    "halfLife": "Not applicable (herbal)",
    "sideEffects": [
      "GI upset",
      "Nausea",
      "Dizziness",
      "Rash",
      "Photosensitivity"
    ],
    "interactions": [
      "CYP3A4 inducers (reduced effect of other drugs)",
      "Anticoagulants (variable)",
      "Other supplements (variable)"
    ],
    "monitor": [
      "GI symptoms",
      "Bleeding"
    ],
    "importantInvestigations": [
      "None routine",
      "INR if anticoagulated"
    ]
  },
  "INDAPAMIDE + PERINDOPRIL": {
    "halfLife": "Indapamide ~8-16 h; perindopril ~3-10 h (active metabolite longer)",
    "sideEffects": [
      "Dizziness",
      "Hypotension",
      "Dry cough",
      "Hyperkalemia",
      "Renal impairment",
      "Hypokalemia",
      "Photosensitivity"
    ],
    "interactions": [
      "Potassium supplements/K-sparing/ACEi (hyperkalemia)",
      "NSAIDs (renal/reduced effect)",
      "Lithium",
      "Other antihypertensives"
    ],
    "monitor": [
      "Blood pressure",
      "Potassium/renal function"
    ],
    "importantInvestigations": [
      "BMP/K/Cr",
      "Blood pressure"
    ]
  },
  "INTERFERON ALFA-2A": {
    "halfLife": "~2-5 hours",
    "sideEffects": [
      "Flu-like symptoms",
      "Fatigue",
      "Myalgia",
      "Depression",
      "Neutropenia",
      "Thrombocytopenia",
      "Hepatitis",
      "Rash"
    ],
    "interactions": [
      "Other interferons/antivirals/immunosuppressants"
    ],
    "monitor": [
      "Mood",
      "CRP/CBC/thyroid"
    ],
    "importantInvestigations": [
      "CBC/Cr/LFTs/TSH if indicated"
    ]
  },
  "ISONIAZID": {
    "halfLife": "~1-2 hours (acetylator status)",
    "sideEffects": [
      "Hepatotoxicity",
      "Peripheral neuropathy",
      "Rash",
      "GI upset",
      "Drug fever"
    ],
    "interactions": [
      "Alcohol",
      "Warfarin (INR)",
      "Phenytoin",
      "Other drugs (variable)"
    ],
    "monitor": [
      "Liver/neuropathy"
    ],
    "importantInvestigations": [
      "LFTs/CBC",
      "B6 if neuropathy"
    ]
  },
  "IVY LEAF EXTRACT + LICORICE ROOT EXTRACT + THYME LEAF EXTRACT": {
    "halfLife": "Not applicable (herbal)",
    "sideEffects": [
      "GI upset",
      "Nausea",
      "Diarrhea",
      "Hypertension/edema (licorice)",
      "Hypokalemia",
      "Allergic rash"
    ],
    "interactions": [
      "Diuretics/antihypertensives (variable)",
      "Other supplements (variable)"
    ],
    "monitor": [
      "GI symptoms",
      "Blood pressure/electrolytes"
    ],
    "importantInvestigations": [
      "Electrolytes/BP if high-dose/long-term"
    ]
  },
  "L-ARGININE": {
    "halfLife": "~1-2 hours",
    "sideEffects": [
      "GI upset",
      "Nausea",
      "Diarrhea",
      "Abdominal pain",
      "Hypotension",
      "Rash"
    ],
    "interactions": [
      "Antihypertensives (hypotension)",
      "Other supplements (variable)"
    ],
    "monitor": [
      "Blood pressure/GI"
    ],
    "importantInvestigations": [
      "BP/electrolytes if indicated"
    ]
  },
  "LACIDIPINE": {
    "halfLife": "~2-5 hours",
    "sideEffects": [
      "Peripheral edema",
      "Flushing",
      "Headache",
      "Dizziness",
      "Palpitations",
      "Hypotension"
    ],
    "interactions": [
      "Other antihypertensives/CNS depressants (additive)",
      "CYP3A4 inhibitors/inducers",
      "Grapefruit (variable)"
    ],
    "monitor": [
      "Blood pressure",
      "Edema"
    ],
    "importantInvestigations": [
      "BP",
      "ECG if indicated"
    ]
  },
  "LEVONORGESTREL": {
    "halfLife": "~8-12 hours (IUD longer)",
    "sideEffects": [
      "Nausea",
      "Breast tenderness",
      "Headache",
      "Irregular bleeding",
      "Weight change"
    ],
    "interactions": [
      "CYP3A4 inducers (reduced effect)",
      "Other drugs (variable)"
    ],
    "monitor": [
      "Bleeding",
      "Blood pressure"
    ],
    "importantInvestigations": [
      "Pregnancy test if missed"
    ]
  },
  "LINAGLIPTIN": {
    "halfLife": "~6-12 hours (renal-independent)",
    "sideEffects": [
      "GI upset",
      "Pancreatitis",
      "Hypoglycemia (with sulfonylurea/insulin)",
      "Joint pain",
      "Hypersensitivity"
    ],
    "interactions": [
      "Other antidiabetics/insulin/sulfonylureas (hypoglycemia)"
    ],
    "monitor": [
      "Glucose/HbA1c"
    ],
    "importantInvestigations": [
      "Glucose/HbA1c",
      "Cr/eGFR"
    ]
  },
  "LIVER SUPPORT FORMULA": {
    "halfLife": "Not applicable (supplement)",
    "sideEffects": [
      "GI upset",
      "Nausea",
      "Diarrhea",
      "Rash",
      "Allergic reaction"
    ],
    "interactions": [
      "Other supplements/antibiotics (variable)"
    ],
    "monitor": [
      "GI symptoms",
      "Allergic reactions"
    ],
    "importantInvestigations": [
      "None routine; LFTs if liver disease"
    ]
  },
  "LOMEFLOXACIN": {
    "halfLife": "~5-8 hours",
    "sideEffects": [
      "GI upset",
      "Nausea",
      "Diarrhea",
      "Rash",
      "Photosensitivity",
      "Tendon risk",
      "QT prolongation",
      "Neuropathy"
    ],
    "interactions": [
      "Antacids/iron/calcium (chelation)",
      "Warfarin (INR)",
      "NSAIDs (seizure/QT)",
      "Other drugs (variable)"
    ],
    "monitor": [
      "GI/rash",
      "Photosensitivity",
      "QT symptoms"
    ],
    "importantInvestigations": [
      "LFTs/renal",
      "ECG if QT risk",
      "CBC"
    ]
  },
  "LOVASTATIN": {
    "halfLife": "~2-3 hours (active metabolite)",
    "sideEffects": [
      "Muscle pain/weakness",
      "Hepatotoxicity",
      "Hyperglycemia",
      "GI upset",
      "Rash"
    ],
    "interactions": [
      "CYP3A4 inhibitors/inducers",
      "Fibrates/niacin",
      "Warfarin",
      "Other drugs (variable)"
    ],
    "monitor": [
      "Muscle symptoms",
      "Liver function"
    ],
    "importantInvestigations": [
      "Lipids/LFTs",
      "CK if muscle symptoms"
    ]
  },
  "METHYLDOPA": {
    "halfLife": "~1-2 hours (active metabolite)",
    "sideEffects": [
      "Dizziness",
      "Sedation",
      "Dry mouth",
      "Hypotension",
      "Hepatotoxicity",
      "Hemolytic anemia",
      "Lupus-like syndrome"
    ],
    "interactions": [
      "Other antihypertensives/CNS depressants",
      "Antipsychotics",
      "MAOIs"
    ],
    "monitor": [
      "Blood pressure/sedation",
      "CBC/liver function"
    ],
    "importantInvestigations": [
      "BP/CBC/LFTs"
    ]
  },
  "MOSAPRIDE": {
    "halfLife": "~2-4 hours",
    "sideEffects": [
      "Diarrhea",
      "Abdominal pain",
      "Nausea",
      "Headache",
      "Rash",
      "QT prolongation"
    ],
    "interactions": [
      "Other QT-prolonging drugs",
      "CYP3A4 inhibitors"
    ],
    "monitor": [
      "GI symptoms",
      "Heart rate/ECG"
    ],
    "importantInvestigations": [
      "ECG/HR"
    ]
  },
  "NAFTIDROFURYL": {
    "halfLife": "Not systemically absorbed (topical)",
    "sideEffects": [
      "Local irritation",
      "Burning",
      "Itching",
      "Rash",
      "Phototoxicity"
    ],
    "interactions": [
      "No significant systemic interactions; avoid eyes"
    ],
    "monitor": [
      "Local skin reaction"
    ],
    "importantInvestigations": [
      "None routine; patch test if allergic"
    ]
  },
  "NIMODIPINE": {
    "halfLife": "~5-7 hours",
    "sideEffects": [
      "Hypotension",
      "Headache",
      "Dizziness",
      "Edema",
      "Nausea"
    ],
    "interactions": [
      "Other antihypertensives/CNS depressants",
      "CYP3A4 inhibitors/inducers"
    ],
    "monitor": [
      "Blood pressure/heart rate"
    ],
    "importantInvestigations": [
      "BP/ECG if indicated"
    ]
  },
  "NIZATIDINE": {
    "halfLife": "~2-3 hours",
    "sideEffects": [
      "GI upset",
      "Headache",
      "Dizziness",
      "Constipation",
      "Rash"
    ],
    "interactions": [
      "Other drugs (variable)"
    ],
    "monitor": [
      "GI/headache"
    ],
    "importantInvestigations": [
      "None routine"
    ]
  },
  "NORFLOXACIN": {
    "halfLife": "~4-6 hours",
    "sideEffects": [
      "GI upset",
      "Nausea",
      "Diarrhea",
      "Rash",
      "Photosensitivity",
      "Tendon risk",
      "QT prolongation",
      "Neuropathy"
    ],
    "interactions": [
      "Antacids/iron/calcium (chelation)",
      "Warfarin (INR)",
      "NSAIDs",
      "Other drugs (variable)"
    ],
    "monitor": [
      "GI/rash",
      "Photosensitivity",
      "QT symptoms"
    ],
    "importantInvestigations": [
      "LFTs/renal",
      "ECG if QT risk",
      "CBC"
    ]
  },
  "PEMETREXED": {
    "halfLife": "~2-4 hours",
    "sideEffects": [
      "Myelosuppression",
      "Fatigue",
      "Nausea",
      "Stomatitis",
      "Diarrhea",
      "Rash",
      "Hepatotoxicity",
      "Nephrotoxicity"
    ],
    "interactions": [
      "NSAIDs (reduced clearance)",
      "Other myelosuppressants/radiotherapy"
    ],
    "monitor": [
      "CBC/platelets",
      "Renal/liver function"
    ],
    "importantInvestigations": [
      "CBC/Cr/LFTs"
    ]
  },
  "PHENOBARBITONE": {
    "halfLife": "~2-5 hours (active metabolite longer)",
    "sideEffects": [
      "Sedation",
      "Dizziness",
      "Ataxia",
      "Nausea",
      "Rash",
      "Dependence/withdrawal",
      "Hepatic enzyme induction"
    ],
    "interactions": [
      "CYP inducers/inhibitors",
      "CNS depressants",
      "Other anticonvulsants"
    ],
    "monitor": [
      "Sedation",
      "Heart rate/blood pressure",
      "Liver function"
    ],
    "importantInvestigations": [
      "LFTs/CBC",
      "Drug levels if indicated"
    ]
  },
  "PILOCARPINE": {
    "halfLife": "~1-2 hours",
    "sideEffects": [
      "Blurred vision",
      "Brow ache",
      "Sweating",
      "Salivation",
      "Diarrhea",
      "Urinary frequency"
    ],
    "interactions": [
      "Other cholinergics/anticholinergics"
    ],
    "monitor": [
      "IOP/heart rate/GI"
    ],
    "importantInvestigations": [
      "IOP/HR",
      "Ocular exam"
    ]
  },
  "PINAVERIUM BROMIDE": {
    "halfLife": "~1-2 hours",
    "sideEffects": [
      "GI upset",
      "Nausea",
      "Diarrhea",
      "Constipation",
      "Abdominal pain",
      "Rash"
    ],
    "interactions": [
      "No significant interactions with common drugs"
    ],
    "monitor": [
      "GI symptoms",
      "Rash"
    ],
    "importantInvestigations": [
      "None routine"
    ]
  },
  "PRAZIQUANTEL": {
    "halfLife": "~1-2 hours (active metabolites)",
    "sideEffects": [
      "Nausea",
      "Vomiting",
      "Abdominal pain",
      "Diarrhea",
      "Headache",
      "Dizziness",
      "Fever",
      "Rash"
    ],
    "interactions": [
      "Other drugs (CYP)",
      "Corticosteroids"
    ],
    "monitor": [
      "GI/headache"
    ],
    "importantInvestigations": [
      "CBC/LFTs/renal if indicated"
    ]
  },
  "PRIMULA ROOT FLUID EXTRACT + THYME FLUID EXTRACT": {
    "halfLife": "Not applicable (herbal)",
    "sideEffects": [
      "GI upset",
      "Nausea",
      "Diarrhea",
      "Rash",
      "Allergic reaction"
    ],
    "interactions": [
      "Other supplements (variable)"
    ],
    "monitor": [
      "GI symptoms",
      "Allergic reactions"
    ],
    "importantInvestigations": [
      "None routine"
    ]
  },
  "PROPRANOLOL": {
    "halfLife": "~3-4 hours (active metabolite)",
    "sideEffects": [
      "Bradycardia",
      "Hypotension",
      "Fatigue",
      "Dizziness",
      "Cold extremities",
      "Bronchospasm",
      "Depression"
    ],
    "interactions": [
      "Other antihypertensives/CNS depressants",
      "Verapamil/diltiazem (bradycardia)",
      "Insulin/oral hypoglycemics (mask hypoglycemia)"
    ],
    "monitor": [
      "Heart rate/blood pressure"
    ],
    "importantInvestigations": [
      "HR/BP",
      "ECG if indicated"
    ]
  },
  "REBAMIPIDE": {
    "halfLife": "~2-3 hours",
    "sideEffects": [
      "GI upset",
      "Nausea",
      "Diarrhea",
      "Constipation",
      "Rash"
    ],
    "interactions": [
      "No significant interactions with common drugs"
    ],
    "monitor": [
      "GI symptoms",
      "Rash"
    ],
    "importantInvestigations": [
      "None routine"
    ]
  },
  "RETINOL": {
    "halfLife": "~1-2 hours",
    "sideEffects": [
      "GI upset",
      "Nausea",
      "Headache",
      "Dry skin/mucosa",
      "Liver toxicity (high-dose)",
      "Teratogenicity"
    ],
    "interactions": [
      "Other vitamin A/retinoids",
      "Isotretinoin"
    ],
    "monitor": [
      "GI/skin/liver"
    ],
    "importantInvestigations": [
      "LFTs/vitamin A if indicated"
    ]
  },
  "RISEDRONATE SODIUM": {
    "halfLife": "~1-2 hours (bone retention)",
    "sideEffects": [
      "Esophageal irritation",
      "Abdominal pain",
      "Constipation/diarrhea",
      "Headache",
      "Musculoskeletal pain",
      "Osteonecrosis of the jaw (rare)",
      "Atypical femur fracture"
    ],
    "interactions": [
      "Antacids/calcium/iron (reduced absorption)",
      "NSAIDs"
    ],
    "monitor": [
      "GI/jaw/bone pain"
    ],
    "importantInvestigations": [
      "Ca/Cr",
      "Dental exam"
    ]
  },
  "RITUXIMAB": {
    "halfLife": "~20-30 hours",
    "sideEffects": [
      "Infusion reactions",
      "Neutropenia",
      "Infections",
      "Mucositis",
      "Hepatitis B reactivation",
      "Rash"
    ],
    "interactions": [
      "Other immunosuppressants/biologics"
    ],
    "monitor": [
      "Infusion/BP/infection/CBC"
    ],
    "importantInvestigations": [
      "CBC/Cr/LFTs",
      "Hepatitis B screening if indicated"
    ]
  },
  "SODIUM PICOSULPHATE": {
    "halfLife": "~1-2 hours (active metabolite)",
    "sideEffects": [
      "Diarrhea",
      "Abdominal cramps",
      "Nausea",
      "Electrolyte imbalance"
    ],
    "interactions": [
      "Other laxatives (additive)",
      "Drugs affecting motility"
    ],
    "monitor": [
      "GI symptoms",
      "Electrolytes"
    ],
    "importantInvestigations": [
      "Electrolytes/renal if high-dose"
    ]
  },
  "STEVIOL GLYCOSIDES + ERYTHRITOL": {
    "halfLife": "Not applicable (sweetener)",
    "sideEffects": [
      "Rare GI upset/bloating",
      "Allergic reaction"
    ],
    "interactions": [
      "Other supplements (variable)"
    ],
    "monitor": [
      "GI symptoms",
      "Allergic reactions"
    ],
    "importantInvestigations": [
      "None routine"
    ]
  },
  "STRONTIUM RANELATE": {
    "halfLife": "~2-3 hours",
    "sideEffects": [
      "GI upset",
      "Nausea",
      "Diarrhea",
      "Headache",
      "Dizziness",
      "VTE risk",
      "Rash"
    ],
    "interactions": [
      "Other antiplatelets/anticoagulants",
      "Other drugs (variable)"
    ],
    "monitor": [
      "GI/VTE symptoms"
    ],
    "importantInvestigations": [
      "Ca/VTE assessment if indicated"
    ]
  },
  "SULBUTIAMINE": {
    "halfLife": "~2-4 hours",
    "sideEffects": [
      "Drowsiness",
      "Dizziness",
      "GI upset",
      "Rash",
      "Agitation"
    ],
    "interactions": [
      "CNS depressants/alcohol",
      "Other sedatives"
    ],
    "monitor": [
      "Drowsiness"
    ],
    "importantInvestigations": [
      "None routine"
    ]
  },
  "TELMISARTAN + AMLODIPINE": {
    "halfLife": "Telmisartan ~24 h; amlodipine ~30-50 h",
    "sideEffects": [
      "Dizziness",
      "Hypotension",
      "Peripheral edema",
      "Hyperkalemia",
      "Renal impairment",
      "Flushing"
    ],
    "interactions": [
      "Potassium supplements/K-sparing/ACEi (hyperkalemia)",
      "NSAIDs (renal/reduced effect)",
      "Other antihypertensives"
    ],
    "monitor": [
      "Blood pressure",
      "Potassium/renal function"
    ],
    "importantInvestigations": [
      "BMP/K/Cr",
      "Blood pressure"
    ]
  },
  "TERBUTALINE": {
    "halfLife": "~3-4 hours",
    "sideEffects": [
      "Tremor",
      "Palpitations",
      "Tachycardia",
      "Headache",
      "Nervousness",
      "Hypoglycemia"
    ],
    "interactions": [
      "Other beta-agonists/CNS stimulants",
      "Digoxin (arrhythmias)",
      "MAOIs"
    ],
    "monitor": [
      "Heart rate/blood pressure/glucose"
    ],
    "importantInvestigations": [
      "HR/BP",
      "ECG if indicated"
    ]
  },
  "THIOPENTAL": {
    "halfLife": "~5-10 minutes (redistribution)",
    "sideEffects": [
      "Hypotension",
      "Apnea",
      "Injection-site pain",
      "Nausea",
      "Arrhythmia"
    ],
    "interactions": [
      "Other anesthetics/CNS depressants"
    ],
    "monitor": [
      "Heart rate/blood pressure/respiratory/sedation"
    ],
    "importantInvestigations": [
      "ECG/HR/BP",
      "Labs if indicated"
    ]
  },
  "TICAGRELOR": {
    "halfLife": "~3-7 hours",
    "sideEffects": [
      "Bleeding",
      "Dyspnea",
      "Bradycardia",
      "Nausea",
      "Diarrhea",
      "Rash"
    ],
    "interactions": [
      "Strong CYP3A4 inhibitors/inducers",
      "Other antiplatelets/anticoagulants (bleeding)",
      "High-dose aspirin"
    ],
    "monitor": [
      "Bleeding/dyspnea/heart rate"
    ],
    "importantInvestigations": [
      "CBC/bleeding",
      "ECG if indicated"
    ]
  },
  "TIMOLOL": {
    "halfLife": "Ocular ~1-2 h; systemic ~2-4 h",
    "sideEffects": [
      "Bradycardia",
      "Hypotension",
      "Fatigue",
      "Dizziness",
      "Bronchospasm",
      "Sexual dysfunction"
    ],
    "interactions": [
      "Other beta-blockers/CNS depressants",
      "Verapamil/diltiazem"
    ],
    "monitor": [
      "Heart rate/blood pressure"
    ],
    "importantInvestigations": [
      "HR/BP",
      "ECG if indicated"
    ]
  },
  "TINZAPARIN SODIUM": {
    "halfLife": "~3-4 hours",
    "sideEffects": [
      "Bleeding",
      "Injection-site reactions",
      "Thrombocytopenia",
      "Hyperkalemia"
    ],
    "interactions": [
      "Other anticoagulants/antiplatelets (bleeding)"
    ],
    "monitor": [
      "Bleeding/platelets"
    ],
    "importantInvestigations": [
      "CBC/Cr/anti-Xa if indicated"
    ]
  },
  "TRIAMCINOLONE ACETONIDE": {
    "halfLife": "Topical: not systemic; injectable ~3-4 days",
    "sideEffects": [
      "Local irritation",
      "Atrophy",
      "Skin thinning",
      "Hyperglycemia",
      "Hypertension",
      "Infection",
      "Mood changes"
    ],
    "interactions": [
      "NSAIDs/other steroids (additive)",
      "Live vaccines"
    ],
    "monitor": [
      "Local/glucose/BP/infection"
    ],
    "importantInvestigations": [
      "Glucose/BP",
      "LFTs if systemic"
    ]
  },
  "VACCINE HEPATITIS B": {
    "halfLife": "Not applicable (vaccine)",
    "sideEffects": [
      "Injection-site pain",
      "Redness",
      "Swelling",
      "Fever",
      "Fatigue",
      "Headache",
      "Allergic reaction (rare)"
    ],
    "interactions": [
      "Immunosuppressants/other vaccines (variable)"
    ],
    "monitor": [
      "Injection site",
      "Fever"
    ],
    "importantInvestigations": [
      "None routine"
    ]
  },
  "VALACYCLOVIR": {
    "halfLife": "~2-3 hours (active acyclovir)",
    "sideEffects": [
      "Nausea",
      "Headache",
      "Diarrhea",
      "Vomiting",
      "Rash",
      "Confusion (renal)",
      "Thrombotic thrombocytopenic purpura/hemolytic uremic syndrome (rare)"
    ],
    "interactions": [
      "Probenecid (increased levels)",
      "Other nephrotoxins",
      "Other antivirals"
    ],
    "monitor": [
      "Renal function",
      "GI/confusion"
    ],
    "importantInvestigations": [
      "Cr/renal",
      "CBC if indicated"
    ]
  },
  "WHEAT GERM OIL": {
    "halfLife": "~1-2 hours (vitamin E/omega-3)",
    "sideEffects": [
      "GI upset",
      "Nausea",
      "Diarrhea",
      "Rash"
    ],
    "interactions": [
      "Anticoagulants/antiplatelets (bleeding, variable)",
      "Other supplements (variable)"
    ],
    "monitor": [
      "GI symptoms",
      "Bleeding"
    ],
    "importantInvestigations": [
      "None routine"
    ]
  },
  "ZONISAMIDE": {
    "halfLife": "~5-7 hours",
    "sideEffects": [
      "Dizziness",
      "Somnolence",
      "Headache",
      "Ataxia",
      "Anorexia",
      "Weight loss",
      "Sweating",
      "Fever",
      "Rash/Stevens-Johnson (rare)",
      "Kidney stones",
      "Metabolic acidosis"
    ],
    "interactions": [
      "Other anticonvulsants/CNS depressants",
      "Topiramate (kidney stones)"
    ],
    "monitor": [
      "Neurological symptoms",
      "Kidney stones/acid-base"
    ],
    "importantInvestigations": [
      "LFTs/CBC/renal",
      "Urine stones if indicated"
    ]
  },
  "AAPE (ADVANCED ADIPOSE-DERIVED STEM CELL PROTEIN EXTRACTS)": {
    "halfLife": "Not applicable (biologic/extract)",
    "sideEffects": [
      "Injection-site reaction",
      "Pain",
      "Swelling",
      "Redness",
      "Allergic reaction",
      "Nodule"
    ],
    "interactions": [
      "Other injectables/immunosuppressants"
    ],
    "monitor": [
      "Injection site",
      "Allergic reactions"
    ],
    "importantInvestigations": [
      "None routine; patch test if allergic"
    ]
  },
  "ADRENALINE + ARTICAINE": {
    "halfLife": "Adrenaline ~1-2 h; articaine ~1-2 h",
    "sideEffects": [
      "Palpitations",
      "Tachycardia",
      "Hypertension",
      "Anxiety",
      "Tremor",
      "Nausea",
      "Local anesthesia"
    ],
    "interactions": [
      "Nonselective beta-blockers/MAOIs/CYP inhibitors"
    ],
    "monitor": [
      "Heart rate/blood pressure"
    ],
    "importantInvestigations": [
      "HR/BP if indicated"
    ]
  },
  "AESCIN + DIETHYLAMINE SALICYLATE": {
    "halfLife": "Not systemically absorbed (topical); variable",
    "sideEffects": [
      "Local irritation",
      "Burning",
      "Itching",
      "Rash",
      "GI upset (if oral)"
    ],
    "interactions": [
      "Anticoagulants/antiplatelets (bleeding)",
      "Other NSAIDs"
    ],
    "monitor": [
      "Local/GI",
      "Bleeding"
    ],
    "importantInvestigations": [
      "None routine",
      "CBC/bleeding if anticoagulated"
    ]
  },
  "ALVERINE CITRATE": {
    "halfLife": "~7-10 hours",
    "sideEffects": [
      "GI upset",
      "Nausea",
      "Constipation",
      "Dry mouth",
      "Dizziness",
      "Rash"
    ],
    "interactions": [
      "Other anticholinergics/CNS depressants"
    ],
    "monitor": [
      "GI symptoms",
      "Drowsiness"
    ],
    "importantInvestigations": [
      "None routine"
    ]
  },
  "ANALGESIC.ANTIRHEUMATIC": {
    "halfLife": "Not applicable (analgesic/anti-rheumatic)",
    "sideEffects": [
      "GI upset",
      "Nausea",
      "Rash",
      "Liver/kidney toxicity",
      "Drowsiness (opioid)",
      "Bleeding"
    ],
    "interactions": [
      "Other analgesics",
      "Anticoagulants/antiplatelets",
      "CNS depressants"
    ],
    "monitor": [
      "GI/bleeding",
      "Liver/kidney"
    ],
    "importantInvestigations": [
      "None routine",
      "LFTs/renal if needed"
    ]
  },
  "AQUA, GLYCERIN, NIACINAMIDE, SHEA BUTTER, JOJOBA SEED OIL, CETEARYL ALCOHOL": {
    "halfLife": "Not applicable (topical)",
    "sideEffects": [
      "Local irritation",
      "Dryness",
      "Burning",
      "Rash",
      "Allergic contact dermatitis"
    ],
    "interactions": [
      "No significant systemic interactions; avoid eyes"
    ],
    "monitor": [
      "Local skin reaction"
    ],
    "importantInvestigations": [
      "None routine; patch test if allergic"
    ]
  },
  "ASPARTAME": {
    "halfLife": "Not applicable (sweetener)",
    "sideEffects": [
      "Rare GI upset",
      "Allergic reaction"
    ],
    "interactions": [
      "Other supplements (variable)"
    ],
    "monitor": [
      "GI symptoms",
      "Allergic reactions"
    ],
    "importantInvestigations": [
      "None routine"
    ]
  },
  "ATROPINE SULPHATE": {
    "halfLife": "~2-4 hours",
    "sideEffects": [
      "Dry mouth",
      "Blurred vision",
      "Tachycardia",
      "Urinary retention",
      "Constipation",
      "Flushing",
      "Heat intolerance"
    ],
    "interactions": [
      "Other anticholinergics/CNS depressants"
    ],
    "monitor": [
      "Heart rate",
      "Vision",
      "Urinary retention"
    ],
    "importantInvestigations": [
      "None routine; ocular exam if needed"
    ]
  },
  "BACLOFEN": {
    "halfLife": "~3-5 hours",
    "sideEffects": [
      "Drowsiness",
      "Dizziness",
      "Weakness",
      "Nausea",
      "Constipation",
      "Urinary retention",
      "Withdrawal"
    ],
    "interactions": [
      "Other CNS depressants/anticholinergics"
    ],
    "monitor": [
      "Drowsiness",
      "Urinary retention"
    ],
    "importantInvestigations": [
      "None routine"
    ]
  },
  "BECLOMETHASONE DIPROPIONATE": {
    "halfLife": "Inhaled ~1-2 h; topical not systemic",
    "sideEffects": [
      "Oral thrush",
      "Hoarseness",
      "Local irritation",
      "Skin thinning",
      "Easy bruising"
    ],
    "interactions": [
      "Other steroids/CNS depressants"
    ],
    "monitor": [
      "Local/respiratory"
    ],
    "importantInvestigations": [
      "None routine; oral exam"
    ]
  },
  "BENZYDAMINE": {
    "halfLife": "~4-6 hours",
    "sideEffects": [
      "Drowsiness",
      "Dry mouth",
      "Dizziness",
      "Nausea",
      "Rash"
    ],
    "interactions": [
      "CNS depressants/alcohol",
      "Other antihistamines"
    ],
    "monitor": [
      "Drowsiness/dry mouth"
    ],
    "importantInvestigations": [
      "None routine"
    ]
  },
  "BETAMETHASONE + CLIOQUINOL + GENTAMICIN + TOLNAFTATE": {
    "halfLife": "Topical: not systemic; corticosteroids short",
    "sideEffects": [
      "Local irritation",
      "Burning",
      "Itching",
      "Rash",
      "Skin thinning",
      "Allergic contact dermatitis"
    ],
    "interactions": [
      "No significant systemic interactions; avoid eyes/broken skin"
    ],
    "monitor": [
      "Local skin reaction",
      "Skin atrophy"
    ],
    "importantInvestigations": [
      "None routine; patch test if allergic"
    ]
  },
  "BORIC ACID + EDETATE DISODIUM + SODIUM BORATE + SODIUM CHLORIDE + DYMED + HYDRANATE + POLOXAMINE": {
    "halfLife": "Not systemically absorbed (topical/eye)",
    "sideEffects": [
      "Local irritation",
      "Burning",
      "Stinging",
      "Blurred vision",
      "Rash"
    ],
    "interactions": [
      "No significant systemic interactions"
    ],
    "monitor": [
      "Local eye/skin reaction",
      "Vision"
    ],
    "importantInvestigations": [
      "None routine; ocular exam if needed"
    ]
  },
  "BUPIVACAINE": {
    "halfLife": "~2-3 hours",
    "sideEffects": [
      "Numbness",
      "Drowsiness",
      "Dizziness",
      "Nausea",
      "Tinnitus",
      "Metallic taste",
      "Convulsions/cardiac arrest (accidental intravascular)",
      "Hypersensitivity"
    ],
    "interactions": [
      "Other anesthetics/CNS depressants",
      "Ergots"
    ],
    "monitor": [
      "Sedation/convulsions",
      "Heart rate/blood pressure"
    ],
    "importantInvestigations": [
      "ECG/HR/BP if toxicity"
    ]
  },
  "CAFFEINE + CHLORPHENIRAMINE + PARACETAMOL(ACETAMINOPHEN) + PSEUDOEPHEDRINE": {
    "halfLife": "Caffeine ~3-5 h; chlorpheniramine ~4-6 h; paracetamol ~2-3 h; pseudoephedrine ~4-6 h",
    "sideEffects": [
      "Drowsiness",
      "Dry mouth",
      "Nausea",
      "Insomnia",
      "Tremor",
      "Palpitations",
      "Hypertension",
      "Nervousness"
    ],
    "interactions": [
      "CNS depressants/alcohol",
      "MAOIs",
      "Other antihistamines/decongestants",
      "Other paracetamol/NSAIDs"
    ],
    "monitor": [
      "Drowsiness",
      "Blood pressure/heart rate"
    ],
    "importantInvestigations": [
      "None routine; BP if indicated"
    ]
  },
  "CAFFEINE + SAW PALMETTO + AMLA + ALOE VERA + TEA TREE OIL + MENTHOL": {
    "halfLife": "Not applicable (supplement/herbal)",
    "sideEffects": [
      "GI upset",
      "Nausea",
      "Rash",
      "Local irritation",
      "Allergic reaction"
    ],
    "interactions": [
      "Other supplements/anticoagulants (variable)"
    ],
    "monitor": [
      "GI/allergic/local"
    ],
    "importantInvestigations": [
      "None routine"
    ]
  },
  "CALCIPOTRIOL(CALCIPOTRIENE)": {
    "halfLife": "Not systemically absorbed (topical)",
    "sideEffects": [
      "Local irritation",
      "Burning",
      "Itching",
      "Redness",
      "Hypercalcemia (high-dose)",
      "Rash"
    ],
    "interactions": [
      "Other topical corticosteroids/vitamin D"
    ],
    "monitor": [
      "Local skin reaction",
      "Calcium"
    ],
    "importantInvestigations": [
      "Ca/renal if high-dose"
    ]
  },
  "CALCIUM + VITAMIN D3 + MAGNESIUM": {
    "halfLife": "Not applicable (supplement)",
    "sideEffects": [
      "GI upset",
      "Constipation",
      "Diarrhea",
      "Nausea",
      "Rash"
    ],
    "interactions": [
      "Tetracyclines/quinolones/iron/levothyroxine (reduced absorption)",
      "Thiazides (hypercalcemia)",
      "Other supplements (variable)"
    ],
    "monitor": [
      "GI symptoms",
      "Electrolytes"
    ],
    "importantInvestigations": [
      "Renal/electrolytes if high-dose"
    ]
  },
  "CAMPHOR + MENTHOL": {
    "halfLife": "Not systemically absorbed (topical)",
    "sideEffects": [
      "Local irritation",
      "Burning",
      "Cooling",
      "Itching",
      "Rash"
    ],
    "interactions": [
      "No significant systemic interactions; avoid eyes/broken skin"
    ],
    "monitor": [
      "Local skin reaction"
    ],
    "importantInvestigations": [
      "None routine; patch test if allergic"
    ]
  },
  "CAPTOPRIL + HYDROCHLOROTHIAZIDE": {
    "halfLife": "Captopril ~1-2 h; HCTZ ~6-15 h",
    "sideEffects": [
      "Dizziness",
      "Hypotension",
      "Dry cough",
      "Hyperkalemia",
      "Renal impairment",
      "Photosensitivity"
    ],
    "interactions": [
      "Potassium supplements/K-sparing/ACEi (hyperkalemia)",
      "NSAIDs (renal/reduced effect)",
      "Lithium",
      "Other antihypertensives"
    ],
    "monitor": [
      "Blood pressure",
      "Potassium/renal function"
    ],
    "importantInvestigations": [
      "BMP/K/Cr",
      "Blood pressure"
    ]
  },
  "CARBAMIDE(UREA)": {
    "halfLife": "Not systemically absorbed (topical)",
    "sideEffects": [
      "Local irritation",
      "Burning",
      "Itching",
      "Rash",
      "Skin maceration"
    ],
    "interactions": [
      "No significant systemic interactions; avoid eyes/broken skin"
    ],
    "monitor": [
      "Local skin reaction"
    ],
    "importantInvestigations": [
      "None routine; patch test if allergic"
    ]
  },
  "CHLOROQUINE PHOSPHATE": {
    "halfLife": "~1-2 hours (tissue long)",
    "sideEffects": [
      "GI upset",
      "Nausea",
      "Diarrhea",
      "Headache",
      "Dizziness",
      "Skin rash",
      "Pruritus",
      "Retinopathy (long-term)",
      "Cardiomyopathy (rare)"
    ],
    "interactions": [
      "Other drugs (variable)",
      "Antacids (reduced absorption)",
      "Digoxin"
    ],
    "monitor": [
      "GI/vision/neurologic"
    ],
    "importantInvestigations": [
      "Eye exam/retinal if long-term",
      "LFTs/CBC"
    ]
  },
  "CHLORPHENIRAMINE + DEXAMETHASONE": {
    "halfLife": "Chlorpheniramine ~4-6 h; corticosteroid short/topical",
    "sideEffects": [
      "Drowsiness",
      "Dry mouth",
      "Dizziness",
      "Local irritation",
      "Skin thinning",
      "Rash"
    ],
    "interactions": [
      "CNS depressants/alcohol",
      "Other antihistamines/steroids"
    ],
    "monitor": [
      "Drowsiness",
      "Local skin reaction"
    ],
    "importantInvestigations": [
      "None routine; patch test if allergic"
    ]
  },
  "CICLESONIDE": {
    "halfLife": "Topical: not systemic",
    "sideEffects": [
      "Local irritation",
      "Dryness",
      "Burning",
      "Itching",
      "Rash",
      "Skin thinning",
      "Allergic contact dermatitis"
    ],
    "interactions": [
      "No significant systemic interactions; avoid eyes/broken skin"
    ],
    "monitor": [
      "Local skin reaction",
      "Skin atrophy"
    ],
    "importantInvestigations": [
      "None routine; patch test if allergic"
    ]
  },
  "CIMICIFUGA RACEMOSA(BLACK COHOSH)": {
    "halfLife": "Not applicable (herbal)",
    "sideEffects": [
      "GI upset",
      "Nausea",
      "Diarrhea",
      "Rash",
      "Allergic reaction"
    ],
    "interactions": [
      "Other supplements/anticoagulants (variable)"
    ],
    "monitor": [
      "GI symptoms",
      "Allergic reactions"
    ],
    "importantInvestigations": [
      "None routine"
    ]
  },
  "CIPROFLOXACIN + DEXAMETHASONE": {
    "halfLife": "Ciprofloxacin ~4 h; dexamethasone short/topical",
    "sideEffects": [
      "GI upset",
      "Nausea",
      "Rash",
      "Tendon risk",
      "Local irritation",
      "Skin thinning"
    ],
    "interactions": [
      "Antacids/iron/calcium (ciprofloxacin chelation)",
      "Other steroids/NSAIDs"
    ],
    "monitor": [
      "GI/local",
      "Tendon symptoms"
    ],
    "importantInvestigations": [
      "LFTs/renal",
      "Local exam"
    ]
  },
  "CLOPERASTINE": {
    "halfLife": "~4-6 hours",
    "sideEffects": [
      "Drowsiness",
      "Dry mouth",
      "Dizziness",
      "Nausea",
      "Constipation",
      "Rash"
    ],
    "interactions": [
      "CNS depressants/alcohol",
      "Other antihistamines"
    ],
    "monitor": [
      "Drowsiness/dry mouth"
    ],
    "importantInvestigations": [
      "None routine"
    ]
  },
  "COLCHICINE": {
    "halfLife": "~1-2 hours",
    "sideEffects": [
      "Diarrhea",
      "Nausea",
      "Vomiting",
      "Abdominal pain",
      "Muscle weakness",
      "Neutropenia"
    ],
    "interactions": [
      "CYP3A4/P-gp inhibitors (clarithromycin, ketoconazole, cyclosporine)",
      "Other drugs (variable)"
    ],
    "monitor": [
      "GI/neurologic",
      "CBC"
    ],
    "importantInvestigations": [
      "CBC/Cr/LFTs"
    ]
  },
  "COLLAGEN": {
    "halfLife": "Not applicable (supplement)",
    "sideEffects": [
      "GI upset",
      "Nausea",
      "Diarrhea",
      "Rash"
    ],
    "interactions": [
      "Other supplements (variable)"
    ],
    "monitor": [
      "GI symptoms",
      "Allergic reactions"
    ],
    "importantInvestigations": [
      "None routine"
    ]
  },
  "DARIFENACIN": {
    "halfLife": "Not systemically absorbed (topical)",
    "sideEffects": [
      "Local irritation",
      "Burning",
      "Itching",
      "Redness",
      "Rash",
      "Phototoxicity"
    ],
    "interactions": [
      "Other topical/NSAID products"
    ],
    "monitor": [
      "Local skin reaction",
      "Photosensitivity"
    ],
    "importantInvestigations": [
      "None routine; patch test if allergic"
    ]
  },
  "DEFLAZACORT": {
    "halfLife": "~2-3 hours (active metabolite)",
    "sideEffects": [
      "Hyperglycemia",
      "Hypertension",
      "Fluid retention",
      "Weight gain",
      "Osteoporosis",
      "Infection",
      "Mood changes"
    ],
    "interactions": [
      "NSAIDs/other steroids",
      "Live vaccines"
    ],
    "monitor": [
      "Glucose/BP/infection/bone"
    ],
    "importantInvestigations": [
      "Glucose/BP",
      "LFTs/CBC/bone density if indicated"
    ]
  },
  "DIGOXINE": {
    "halfLife": "~36-48 hours",
    "sideEffects": [
      "Nausea",
      "Vomiting",
      "Anorexia",
      "Confusion",
      "Visual disturbances",
      "Bradycardia",
      "Arrhythmias"
    ],
    "interactions": [
      "Amiodarone/verapamil/quinidine",
      "Diuretics",
      "NSAIDs",
      "Other drugs"
    ],
    "monitor": [
      "Heart rate/electrolytes/toxicity"
    ],
    "importantInvestigations": [
      "HR/K/renal",
      "Digoxin level if indicated"
    ]
  },
  "DIMETHICONE + EMU OIL + TEA TREE OIL + SAGE LEAVES EXTRACT + ALOE VERA EXTRACT + ERUCA LEAVES EXTRACT + JOJOBA O": {
    "halfLife": "Not applicable (topical)",
    "sideEffects": [
      "Local irritation",
      "Dryness",
      "Burning",
      "Rash",
      "Allergic contact dermatitis"
    ],
    "interactions": [
      "No significant systemic interactions; avoid eyes"
    ],
    "monitor": [
      "Local skin reaction"
    ],
    "importantInvestigations": [
      "None routine; patch test if allergic"
    ]
  },
  "DIPHENHYDRAMINE + PARACETAMOL(ACETAMINOPHEN)": {
    "halfLife": "Diphenhydramine ~4-6 h; paracetamol ~2-3 hours",
    "sideEffects": [
      "Drowsiness",
      "Dry mouth",
      "Dizziness",
      "Nausea",
      "Liver toxicity (paracetamol)"
    ],
    "interactions": [
      "CNS depressants/alcohol",
      "Other antihistamines/paracetamol",
      "Warfarin (INR)"
    ],
    "monitor": [
      "Drowsiness",
      "Liver function",
      "INR if warfarin"
    ],
    "importantInvestigations": [
      "LFTs/INR if indicated"
    ]
  },
  "DOBUTAMINE": {
    "halfLife": "~2 minutes",
    "sideEffects": [
      "Tachycardia",
      "Palpitations",
      "Hypertension",
      "Arrhythmia",
      "Headache",
      "Nausea"
    ],
    "interactions": [
      "Other antiarrhythmics/CNS depressants"
    ],
    "monitor": [
      "Heart rate/blood pressure/ECG"
    ],
    "importantInvestigations": [
      "ECG/HR/BP",
      "Electrolytes if indicated"
    ]
  },
  "EMPAGLIFLOZIN + LINAGLIPTIN + METFORMIN": {
    "halfLife": "Empagliflozin ~6-8 h; linagliptin ~6-12 h; metformin ~4-6 h",
    "sideEffects": [
      "Genital infections/UTI",
      "Hypoglycemia (with insulin/sulfonylurea)",
      "GI upset",
      "Pancreatitis (linagliptin)",
      "Ketoacidosis",
      "Volume depletion"
    ],
    "interactions": [
      "Other antidiabetics/insulin",
      "Diuretics",
      "Carbonic anhydrase inhibitors"
    ],
    "monitor": [
      "Glucose/genital/renal"
    ],
    "importantInvestigations": [
      "Glucose/HbA1c/Cr/eGFR/K"
    ]
  },
  "ETHINYL ESTRADIOL + LEVONORGESTREL": {
    "halfLife": "Ethinyl estradiol ~10-20 h; levonorgestrel ~8-12 h",
    "sideEffects": [
      "Nausea",
      "Breast tenderness",
      "Headache",
      "Irregular bleeding",
      "VTE risk",
      "Hypertension"
    ],
    "interactions": [
      "CYP3A4 inducers (reduced effect)",
      "Other drugs (variable)"
    ],
    "monitor": [
      "Blood pressure",
      "Bleeding"
    ],
    "importantInvestigations": [
      "Blood pressure",
      "Pregnancy test if missed"
    ]
  },
  "ETILEFRINE": {
    "halfLife": "~2-3 hours",
    "sideEffects": [
      "Palpitations",
      "Tachycardia",
      "Hypertension",
      "Headache",
      "Tremor",
      "Nervousness"
    ],
    "interactions": [
      "Other sympathomimetics/CNS stimulants",
      "MAOIs",
      "Beta-blockers"
    ],
    "monitor": [
      "Heart rate/blood pressure"
    ],
    "importantInvestigations": [
      "BP/HR if indicated"
    ]
  },
  "FLIBANSERIN": {
    "halfLife": "~1-2 hours",
    "sideEffects": [
      "Dizziness",
      "Somnolence",
      "Nausea",
      "Headache",
      "Fatigue",
      "Hypotension"
    ],
    "interactions": [
      "Strong CYP3A4 inhibitors/inducers",
      "Alcohol/CNS depressants"
    ],
    "monitor": [
      "Dizziness/sedation/BP"
    ],
    "importantInvestigations": [
      "BP/HR if indicated"
    ]
  },
  "FLUOROURACIL": {
    "halfLife": "~10-20 minutes (active metabolites)",
    "sideEffects": [
      "Myelosuppression",
      "Mucositis",
      "Diarrhea",
      "Nausea",
      "Hand-foot syndrome",
      "Photosensitivity",
      "Cardiac toxicity"
    ],
    "interactions": [
      "Other antimetabolites/radiotherapy",
      "Warfarin"
    ],
    "monitor": [
      "CBC/mucositis/diarrhea"
    ],
    "importantInvestigations": [
      "CBC/Cr/LFTs"
    ]
  },
  "FLUVOXAMINE MALEATE": {
    "halfLife": "~1-2 hours (active metabolite)",
    "sideEffects": [
      "Nausea",
      "Diarrhea",
      "Insomnia/somnolence",
      "Dizziness",
      "Rash",
      "Hyponatremia",
      "Bleeding"
    ],
    "interactions": [
      "CYP1A2/2C19 inhibitors/inducers",
      "Other serotonergic drugs (serotonin syndrome)",
      "Warfarin"
    ],
    "monitor": [
      "GI/sleep/bleeding/hyponatremia"
    ],
    "importantInvestigations": [
      "LFTs/CBC",
      "Na if indicated"
    ]
  },
  "FOLLITROPIN ALFA": {
    "halfLife": "~20-30 hours",
    "sideEffects": [
      "Injection-site reactions",
      "OHSS",
      "Multiple pregnancy",
      "Abdominal pain",
      "Nausea",
      "Rash"
    ],
    "interactions": [
      "Other gonadotropins/ART protocols"
    ],
    "monitor": [
      "OHSS",
      "Estradiol/ultrasound"
    ],
    "importantInvestigations": [
      "Estradiol/ultrasound",
      "CBC/renal if indicated"
    ]
  },
  "GLIBENCLAMIDE(GLYBURIDE)": {
    "halfLife": "~1-2 hours (active metabolites)",
    "sideEffects": [
      "Hypoglycemia",
      "Weight gain",
      "GI upset",
      "Rash"
    ],
    "interactions": [
      "Other antidiabetics/insulin",
      "NSAIDs/sulfonamides",
      "CYP2C9 inhibitors"
    ],
    "monitor": [
      "Glucose/hypoglycemia"
    ],
    "importantInvestigations": [
      "Glucose/HbA1c/Cr/eGFR"
    ]
  },
  "GLIMEPIRIDE + METFORMIN": {
    "halfLife": "Glimepiride ~5 h; metformin ~4-6 h",
    "sideEffects": [
      "Hypoglycemia",
      "GI upset",
      "Weight gain",
      "Lactic acidosis (metformin)"
    ],
    "interactions": [
      "Other antidiabetics/insulin",
      "Carbonic anhydrase inhibitors",
      "CYP2C9 inhibitors"
    ],
    "monitor": [
      "Glucose/renal"
    ],
    "importantInvestigations": [
      "Glucose/HbA1c/Cr/eGFR"
    ]
  },
  "GLYCERIN + SODIUM CARBOXYMETHYLCELLULOSE": {
    "halfLife": "Not systemically absorbed (topical/intestinal)",
    "sideEffects": [
      "Local irritation",
      "GI upset",
      "Diarrhea/constipation",
      "Dehydration"
    ],
    "interactions": [
      "Other laxatives/drugs affecting absorption"
    ],
    "monitor": [
      "GI/hydration"
    ],
    "importantInvestigations": [
      "Electrolytes/renal if high-dose"
    ]
  },
  "HEPARIN SODIUM": {
    "halfLife": "~1-2 hours (anti-Xa longer)",
    "sideEffects": [
      "Bleeding",
      "Thrombocytopenia",
      "Hyperkalemia",
      "Injection-site reactions",
      "Osteoporosis (long-term)"
    ],
    "interactions": [
      "Other anticoagulants/antiplatelets/NSAIDs"
    ],
    "monitor": [
      "Bleeding/platelets"
    ],
    "importantInvestigations": [
      "CBC/Cr/aPTT/anti-Xa if indicated"
    ]
  },
  "HEPTAMINOL": {
    "halfLife": "Not applicable (nutritional)",
    "sideEffects": [
      "GI upset",
      "Nausea",
      "Diarrhea",
      "Rash",
      "Allergic reaction"
    ],
    "interactions": [
      "Other supplements/antibiotics (variable)"
    ],
    "monitor": [
      "GI symptoms",
      "Allergic reactions"
    ],
    "importantInvestigations": [
      "None routine"
    ]
  },
  "HYDROXYPROPYL METHYLCELLULOSE": {
    "halfLife": "Not systemically absorbed (topical/ocular)",
    "sideEffects": [
      "Local irritation",
      "Blurred vision",
      "Dryness",
      "GI upset (oral)",
      "Rash"
    ],
    "interactions": [
      "No significant systemic interactions"
    ],
    "monitor": [
      "Local/GI symptoms"
    ],
    "importantInvestigations": [
      "None routine"
    ]
  },
  "IBANDRONIC ACID": {
    "halfLife": "~1-2 hours (bone retention)",
    "sideEffects": [
      "Esophageal irritation",
      "Abdominal pain",
      "Constipation/diarrhea",
      "Headache",
      "Musculoskeletal pain",
      "Osteonecrosis of the jaw (rare)",
      "Atypical femur fracture"
    ],
    "interactions": [
      "Antacids/calcium/iron (reduced absorption)",
      "NSAIDs"
    ],
    "monitor": [
      "GI/jaw/bone pain"
    ],
    "importantInvestigations": [
      "Ca/Cr",
      "Dental exam"
    ]
  },
  "IMMUNITY BOOSTER": {
    "halfLife": "Not applicable (supplement)",
    "sideEffects": [
      "GI upset",
      "Nausea",
      "Rash",
      "Allergic reaction"
    ],
    "interactions": [
      "Other supplements/antibiotics (variable)"
    ],
    "monitor": [
      "GI symptoms",
      "Allergic reactions"
    ],
    "importantInvestigations": [
      "None routine"
    ]
  },
  "IPRATROPIUM BROMIDE + SALBUTAMOL": {
    "halfLife": "Ipratropium ~1-2 h; salbutamol ~4-6 h",
    "sideEffects": [
      "Dry mouth",
      "Tremor",
      "Palpitations",
      "Tachycardia",
      "Urinary retention",
      "Cough"
    ],
    "interactions": [
      "Other anticholinergics/beta-agonists/CNS depressants"
    ],
    "monitor": [
      "Heart rate/dry mouth/urinary retention"
    ],
    "importantInvestigations": [
      "HR/BP",
      "ECG if indicated"
    ]
  },
  "ISOCONAZOLE NITRATE": {
    "halfLife": "Not systemically absorbed (topical)",
    "sideEffects": [
      "Local irritation",
      "Burning",
      "Itching",
      "Redness",
      "Rash",
      "Allergic contact dermatitis"
    ],
    "interactions": [
      "No significant systemic interactions; avoid eyes"
    ],
    "monitor": [
      "Local skin reaction"
    ],
    "importantInvestigations": [
      "None routine; patch test if allergic"
    ]
  },
  "ISONIAZID + RIFAMPICIN": {
    "halfLife": "Isoniazid ~1-2 h; rifampicin ~1-2 h (active metabolites)",
    "sideEffects": [
      "Hepatotoxicity",
      "Peripheral neuropathy",
      "Rash",
      "Orange secretions",
      "GI upset",
      "Flu-like symptoms"
    ],
    "interactions": [
      "Alcohol",
      "Warfarin (INR)",
      "CYP inducers/inhibitors",
      "Other drugs"
    ],
    "monitor": [
      "Liver/neuropathy/rash"
    ],
    "importantInvestigations": [
      "LFTs/CBC",
      "B6 if neuropathy"
    ]
  },
  "L-METHYLFOLATE(LEVOMEFOLIC ACID)": {
    "halfLife": "~3-4 hours",
    "sideEffects": [
      "GI upset",
      "Nausea",
      "Rash",
      "Allergic reaction"
    ],
    "interactions": [
      "Antiepileptics/antacids (reduced absorption)",
      "Methotrexate (variable)"
    ],
    "monitor": [
      "GI symptoms",
      "Allergic reactions"
    ],
    "importantInvestigations": [
      "None routine"
    ]
  },
  "LEDIPASVIR + SOFOSBUVIR": {
    "halfLife": "Ledipasvir ~15 h; sofosbuvir ~0.5 h (active metabolite)",
    "sideEffects": [
      "Fatigue",
      "Headache",
      "Nausea",
      "Diarrhea",
      "Rash",
      "ALT elevation",
      "Renal effects"
    ],
    "interactions": [
      "Proton pump inhibitors/antacids (sofosbuvir)",
      "Other HCV drugs"
    ],
    "monitor": [
      "Liver/renal/bleeding"
    ],
    "importantInvestigations": [
      "LFTs/Cr/HCV RNA"
    ]
  },
  "LINCOMYCIN": {
    "halfLife": "~3-4 hours",
    "sideEffects": [
      "Diarrhea",
      "Nausea",
      "Vomiting",
      "Abdominal pain",
      "Rash",
      "C. difficile infection"
    ],
    "interactions": [
      "Other antibiotics",
      "Anticoagulants"
    ],
    "monitor": [
      "GI/bleeding"
    ],
    "importantInvestigations": [
      "CBC/Cr if needed"
    ]
  },
  "METHYLPREDNISOLONE SODIUM SUCCINATE": {
    "halfLife": "~1-2 hours (active metabolite)",
    "sideEffects": [
      "Hyperglycemia",
      "Hypertension",
      "Fluid retention",
      "Infection",
      "Mood changes",
      "GI upset"
    ],
    "interactions": [
      "NSAIDs/other steroids",
      "Live vaccines"
    ],
    "monitor": [
      "Glucose/BP/infection"
    ],
    "importantInvestigations": [
      "Glucose/BP",
      "LFTs/CBC"
    ]
  },
  "NANDROLONE DECANOATE": {
    "halfLife": "~24 hours",
    "sideEffects": [
      "Acne",
      "Gynecomastia",
      "Virilization",
      "Hypertension",
      "Lipid changes",
      "Injection-site reactions",
      "Mood changes"
    ],
    "interactions": [
      "Anticoagulants (increased effect)",
      "Other steroids"
    ],
    "monitor": [
      "BP/lipids/liver/testosterone"
    ],
    "importantInvestigations": [
      "Lipid panel/liver/CBC"
    ]
  },
  "NEPAFENAC": {
    "halfLife": "Not systemically absorbed (topical)",
    "sideEffects": [
      "Local irritation",
      "Burning",
      "Itching",
      "Redness",
      "Rash",
      "Phototoxicity"
    ],
    "interactions": [
      "Other NSAIDs/anticoagulants"
    ],
    "monitor": [
      "Local skin reaction",
      "Photosensitivity"
    ],
    "importantInvestigations": [
      "None routine; patch test if allergic"
    ]
  },
  "NITROFURANTOIN": {
    "halfLife": "~20 minutes",
    "sideEffects": [
      "Nausea",
      "GI upset",
      "Rash",
      "Headache",
      "Pulmonary/hepatic reactions",
      "Neuropathy"
    ],
    "interactions": [
      "Allopurinol (increased rash)",
      "Antacids (reduced absorption)",
      "Other drugs"
    ],
    "monitor": [
      "GI/rash/pulmonary"
    ],
    "importantInvestigations": [
      "LFTs/CBC",
      "Pulmonary exam if needed"
    ]
  },
  "OMEGA FISH OIL": {
    "halfLife": "Not applicable (supplement)",
    "sideEffects": [
      "GI upset",
      "Fishy burp",
      "Nausea",
      "Diarrhea",
      "Rash"
    ],
    "interactions": [
      "Anticoagulants/antiplatelets (bleeding, variable)"
    ],
    "monitor": [
      "GI symptoms",
      "Bleeding"
    ],
    "importantInvestigations": [
      "None routine"
    ]
  },
  "OMEGA-3": {
    "halfLife": "Not applicable (supplement)",
    "sideEffects": [
      "GI upset",
      "Nausea",
      "Diarrhea",
      "Rash"
    ],
    "interactions": [
      "Anticoagulants/antiplatelets (bleeding, variable)"
    ],
    "monitor": [
      "GI symptoms",
      "Bleeding"
    ],
    "importantInvestigations": [
      "None routine"
    ]
  },
  "PALBOCICLIB": {
    "halfLife": "~25-30 hours",
    "sideEffects": [
      "Neutropenia",
      "Fatigue",
      "Nausea",
      "Infections",
      "Rash",
      "Diarrhea",
      "QT effects"
    ],
    "interactions": [
      "Strong CYP3A4 inhibitors/inducers",
      "Other drugs"
    ],
    "monitor": [
      "CBC/neutrophils",
      "ECG/QT if indicated"
    ],
    "importantInvestigations": [
      "CBC/Cr/LFTs",
      "ECG if indicated"
    ]
  },
  "PARACETAMOL(ACETAMINOPHEN) + PSEUDOEPHEDRINE": {
    "halfLife": "Paracetamol ~2-3 h; pseudoephedrine ~4-6 h",
    "sideEffects": [
      "Insomnia",
      "Palpitations",
      "Tremor",
      "Hypertension",
      "Nausea",
      "Nervousness"
    ],
    "interactions": [
      "CNS stimulants/MAOIs",
      "Other decongestants/paracetamol/NSAIDs"
    ],
    "monitor": [
      "BP/HR/insomnia"
    ],
    "importantInvestigations": [
      "BP/HR if indicated"
    ]
  },
  "PHENYLEPHRINE": {
    "halfLife": "~1-2 hours",
    "sideEffects": [
      "Hypertension",
      "Tachycardia",
      "Palpitations",
      "Headache",
      "Nervousness",
      "Reflex bradycardia"
    ],
    "interactions": [
      "MAOIs/other sympathomimetics/CNS stimulants",
      "Beta-blockers"
    ],
    "monitor": [
      "BP/HR"
    ],
    "importantInvestigations": [
      "BP/HR if indicated"
    ]
  },
  "PIPERACILLIN + TAZOBACTAM": {
    "halfLife": "Piperacillin ~1 h; tazobactam ~1 h",
    "sideEffects": [
      "Diarrhea",
      "Nausea",
      "Rash",
      "Infusion-site reactions",
      "C. difficile infection",
      "Neutropenia"
    ],
    "interactions": [
      "Other antibiotics",
      "Anticoagulants"
    ],
    "monitor": [
      "GI/bleeding"
    ],
    "importantInvestigations": [
      "CBC/Cr/aPTT if indicated"
    ]
  },
  "POTASSIUM SODIUM HYDROGEN CITRATE": {
    "halfLife": "Not systemically absorbed (urinary)",
    "sideEffects": [
      "GI upset",
      "Nausea",
      "Diarrhea",
      "Rash"
    ],
    "interactions": [
      "Diuretics/antibiotics (variable)"
    ],
    "monitor": [
      "GI/electrolytes"
    ],
    "importantInvestigations": [
      "Electrolytes/renal"
    ]
  },
  "PSYLLIUM HUSK": {
    "halfLife": "Not systemically absorbed (intestinal)",
    "sideEffects": [
      "GI bloating",
      "Cramps",
      "Diarrhea/constipation",
      "Choking if insufficient water"
    ],
    "interactions": [
      "Other laxatives/drugs affecting absorption"
    ],
    "monitor": [
      "GI/hydration"
    ],
    "importantInvestigations": [
      "Electrolytes/renal if high-dose"
    ]
  },
  "RECOMBINANT HIRUDIN": {
    "halfLife": "~1-2 hours",
    "sideEffects": [
      "Bleeding",
      "Injection-site reactions",
      "Thrombocytopenia",
      "Hyperkalemia"
    ],
    "interactions": [
      "Other anticoagulants/antiplatelets/NSAIDs"
    ],
    "monitor": [
      "Bleeding/platelets"
    ],
    "importantInvestigations": [
      "CBC/aPTT/anti-Xa if indicated"
    ]
  },
  "REMDESIVIR": {
    "halfLife": "~2 hours (active metabolite)",
    "sideEffects": [
      "Nausea",
      "Vomiting",
      "Diarrhea",
      "Transaminase elevation",
      "Anemia",
      "Infusion reactions",
      "Renal effects"
    ],
    "interactions": [
      "Other antivirals/nephrotoxins"
    ],
    "monitor": [
      "GI/liver/renal/oxygen"
    ],
    "importantInvestigations": [
      "LFTs/Cr/CBC"
    ]
  },
  "SILDENAFIL + DAPOXETINE": {
    "halfLife": "Sildenafil ~3-4 h; dapoxetine ~10-20 h",
    "sideEffects": [
      "Headache",
      "Flushing",
      "Dyspepsia",
      "Dizziness",
      "Nausea",
      "Somnolence",
      "Priapism (sildenafil)",
      "Serotonin syndrome (combination)"
    ],
    "interactions": [
      "Nitrates (severe hypotension)",
      "Other PDE5/serotonergic drugs",
      "CYP3A4 inhibitors"
    ],
    "monitor": [
      "HR/BP/sedation"
    ],
    "importantInvestigations": [
      "BP/HR",
      "ECG if indicated"
    ]
  },
  "SKIN ACRE": {
    "halfLife": "Not systemically absorbed (topical)",
    "sideEffects": [
      "Local irritation",
      "Dryness",
      "Burning",
      "Peeling",
      "Redness",
      "Rash"
    ],
    "interactions": [
      "Other topical/antimicrobial products"
    ],
    "monitor": [
      "Local skin reaction",
      "Photosensitivity"
    ],
    "importantInvestigations": [
      "None routine; patch test if allergic"
    ]
  },
  "SODIUM CROMOGLYCATE": {
    "halfLife": "~1-2 hours",
    "sideEffects": [
      "Local irritation",
      "Burning",
      "Stinging",
      "Dry mouth",
      "Throat irritation"
    ],
    "interactions": [
      "Other antihistamines"
    ],
    "monitor": [
      "Local reaction"
    ],
    "importantInvestigations": [
      "None routine"
    ]
  },
  "STEVIOL GLYCOSIDES + MALTODEXTRIN": {
    "halfLife": "Not applicable (sweetener)",
    "sideEffects": [
      "Rare GI upset",
      "Allergic reaction"
    ],
    "interactions": [
      "Other supplements"
    ],
    "monitor": [
      "GI symptoms",
      "Allergic reactions"
    ],
    "importantInvestigations": [
      "None routine"
    ]
  },
  "SUCRALOSE + MALTODEXTRIN + DEXTROSE": {
    "halfLife": "Not applicable (sweetener)",
    "sideEffects": [
      "Rare GI upset",
      "Allergic reaction"
    ],
    "interactions": [
      "Other supplements"
    ],
    "monitor": [
      "GI symptoms",
      "Allergic reactions"
    ],
    "importantInvestigations": [
      "None routine"
    ]
  },
  "SUNITINIB": {
    "halfLife": "~30 hours (active metabolite)",
    "sideEffects": [
      "Fatigue",
      "Diarrhea",
      "Nausea",
      "Rash",
      "Hypertension",
      "Hypothyroidism",
      "Bleeding",
      "QT effects"
    ],
    "interactions": [
      "Strong CYP3A4 inhibitors/inducers",
      "Other drugs"
    ],
    "monitor": [
      "BP/teeth/bleeding"
    ],
    "importantInvestigations": [
      "BP/CBC/LFTs",
      "Cardiac monitoring"
    ]
  },
  "TAMOXIFEN": {
    "halfLife": "~7-8 hours (active metabolite)",
    "sideEffects": [
      "Hot flashes",
      "Nausea",
      "Edema",
      "VTE",
      "Endometrial cancer (long-term)",
      "Mood changes",
      "Eye changes"
    ],
    "interactions": [
      "CYP2D6 inhibitors (reduced effect)",
      "Other drugs"
    ],
    "monitor": [
      "VTE/symptoms"
    ],
    "importantInvestigations": [
      "CBC/Cr/LFTs",
      "Bone density if indicated"
    ]
  },
  "TETRACYCLINE": {
    "halfLife": "~6-12 hours",
    "sideEffects": [
      "Nausea",
      "Diarrhea",
      "Esophagitis",
      "Photosensitivity",
      "Tooth discoloration (children)",
      "Hepatotoxicity"
    ],
    "interactions": [
      "Antacids/calcium/iron (chelation)",
      "Other drugs"
    ],
    "monitor": [
      "GI/photosensitivity"
    ],
    "importantInvestigations": [
      "LFTs/renal if needed"
    ]
  },
  "TIROFIBAN": {
    "halfLife": "~2-3 hours",
    "sideEffects": [
      "Bleeding",
      "Thrombocytopenia",
      "Infusion-site reactions",
      "Hypotension"
    ],
    "interactions": [
      "Other anticoagulants/antiplatelets/NSAIDs"
    ],
    "monitor": [
      "Bleeding/platelets"
    ],
    "importantInvestigations": [
      "CBC/aPTT/Cr"
    ]
  },
  "UPADACITINIB": {
    "halfLife": "~3 hours",
    "sideEffects": [
      "Infections",
      "Nasopharyngitis",
      "Headache",
      "Rash",
      "Neutropenia",
      "Herpes zoster",
      "VTE/serious events"
    ],
    "interactions": [
      "Strong CYP3A4 inhibitors/inducers",
      "Other immunosuppressants"
    ],
    "monitor": [
      "Infections/CBC/liver"
    ],
    "importantInvestigations": [
      "CBC/LFTs",
      "TB screening"
    ]
  },
  "ZINC SULPHATE": {
    "halfLife": "Not applicable (supplement)",
    "sideEffects": [
      "GI upset",
      "Nausea",
      "Metallic taste",
      "Headache"
    ],
    "interactions": [
      "Tetracyclines/quinolones/iron/levothyroxine (reduced absorption)",
      "Other supplements"
    ],
    "monitor": [
      "GI/electrolytes"
    ],
    "importantInvestigations": [
      "None routine"
    ]
  },
  "ACETYLSALICYLIC ACID + CAFFEINE + PARACETAMOL(ACETAMINOPHEN)": {
    "halfLife": "ASA ~15-20 minutes (active salicylate); caffeine ~3-5 h; paracetamol ~2-3 h",
    "sideEffects": [
      "GI upset",
      "Nausea",
      "Bleeding",
      "Rash",
      "Insomnia",
      "Tinnitus (salicylate)"
    ],
    "interactions": [
      "Anticoagulants/NSAIDs/other salicylates",
      "CNS stimulants/MAOIs",
      "Other paracetamol"
    ],
    "monitor": [
      "GI/bleeding/INR"
    ],
    "importantInvestigations": [
      "LFTs/renal/INR if indicated"
    ]
  },
  "ADRENALINE": {
    "halfLife": "~1-2 minutes IV; ~5-10 minutes IM (rapidly metabolized)",
    "sideEffects": [
      "Tachycardia/arrhythmias",
      "Hypertension",
      "Tremor",
      "Anxiety/restlessness",
      "Sweating",
      "Pallor",
      "Nausea/vomiting"
    ],
    "interactions": [
      "Non-selective beta-blockers (unopposed alpha effect, bronchospasm)",
      "Digoxin/cardiac glycosides (arrhythmia risk)",
      "Ergot alkaloids (vasospasm)",
      "Tricyclic antidepressants (potentiated pressor response)"
    ],
    "monitor": [
      "Heart rate and blood pressure (continuous in severe reactions)",
      "ECG if arrhythmia, chest pain or high dose",
      "Blood glucose (hyperglycemia with prolonged use)"
    ],
    "importantInvestigations": [
      "ECG if arrhythmia or chest pain",
      "Blood pressure/heart rate monitoring"
    ]
  },
  "ALCAFTADINE": {
    "halfLife": "Extended ocular residence (hours); minimal systemic absorption",
    "sideEffects": [
      "Transient stinging/burning on instillation",
      "Conjunctival redness/hyperemia",
      "Eye irritation/foreign body sensation",
      "Transient blurred vision",
      "Headache",
      "Dry eyes"
    ],
    "interactions": [
      "Other topical ophthalmic drugs (separate dosing intervals)",
      "Contact lenses (remove before instillation)",
      "No significant systemic interactions reported"
    ],
    "monitor": [
      "Ocular irritation/itching",
      "Redness/conjunctival hyperemia",
      "Response of allergic conjunctivitis symptoms"
    ],
    "importantInvestigations": [
      "None routine",
      "Ocular exam if symptoms persist"
    ]
  },
  "AMBROXOL + GUAIFENESIN + THEOPHYLLINE": {
    "halfLife": "Ambroxol ~5-8 h; guaifenesin ~1-2 h; theophylline ~3-12 h (variable)",
    "sideEffects": [
      "Nausea",
      "GI upset/diarrhea",
      "Vomiting",
      "Tremor",
      "Palpitations/tachycardia",
      "Insomnia/restlessness",
      "Rash"
    ],
    "interactions": [
      "Theophylline: caffeine and other xanthines (additive stimulants/CNS effects)",
      "Theophylline: ciprofloxacin/macrolides/azoles and smoking (altered clearance, levels rise)",
      "Theophylline: beta-agonists/other CNS stimulants (additive tachycardia)",
      "Guaifenesin: high doses or other expectorants (variable)"
    ],
    "monitor": [
      "Serum theophylline level if used therapeutically",
      "Heart rate and blood pressure (tachycardia)",
      "GI tolerance/vomiting",
      "Sleep/restlessness"
    ],
    "importantInvestigations": [
      "Serum theophylline level (therapeutic/theophylline-containing regimens)",
      "ECG if arrhythmia or palpitations"
    ]
  },
  "ANASTROZOLE": {
    "halfLife": "~30 hours (effective half-life ~50 hours)",
    "sideEffects": [
      "Joint/musculoskeletal pain",
      "Hot flashes",
      "Fatigue",
      "Vaginal dryness/discharge",
      "Nausea",
      "Headache",
      "Bone loss/osteopenia with long-term use"
    ],
    "interactions": [
      "CYP3A4 inducers (rifampin, carbamazepine) may lower anastrozole levels",
      "CYP3A4 inhibitors (ketoconazole, ritonavir) may raise levels",
      "Tamoxifen (do not combine; only one endocrine agent per protocol)"
    ],
    "monitor": [
      "Bone mineral density (DEXA) and fracture risk",
      "Lipid profile",
      "Vasomotor and joint symptom control"
    ],
    "importantInvestigations": [
      "DEXA bone density",
      "Lipid panel"
    ]
  },
  "ANISE": {
    "halfLife": "Not applicable (supplement)",
    "sideEffects": [
      "Heartburn/GI upset",
      "Nausea",
      "Allergic reaction/rash (rare)",
      "Contact dermatitis (essential oil)"
    ],
    "interactions": [
      "Anticoagulants/antiplatelets (theoretical bleeding risk with large amounts)",
      "Diabetes medications (theoretical glucose effects)",
      "No significant interactions at culinary doses"
    ],
    "monitor": [
      "GI symptoms",
      "Allergic skin or respiratory reactions (essential oil use)"
    ],
    "importantInvestigations": [
      "None routine"
    ]
  },
  "AVOBENZONE, DROMETRIZOLE TRISILOXANE, HOMOSALATE, OCTISALATE, OCTOCRYLENE, TEREPHTHALYLIDENE DICAMPHOR SULFONIC ACID": {
    "halfLife": "Not applicable (topical; remains on skin surface, no systemic accumulation)",
    "sideEffects": [
      "Skin irritation/redness",
      "Stinging/burning",
      "Allergic contact dermatitis",
      "Acne/folliculitis (occlusive formulations)",
      "Eye irritation if product migrates"
    ],
    "interactions": [
      "No significant systemic interactions",
      "Other topical products (apply sunscreen as the last layer)",
      "Photosensitizing drugs (tetracyclines, isotretinoin, thiazides) — use as protection only"
    ],
    "monitor": [
      "Skin irritation or allergic reaction",
      "Reapplication after swimming or heavy sweating"
    ],
    "importantInvestigations": [
      "None routine"
    ]
  },
  "BETAMETHASONE + CLIOQUINOL": {
    "halfLife": "Topical (minimal systemic absorption; betamethasone effective half-life ~36-54 hours)",
    "sideEffects": [
      "Local irritation/burning",
      "Skin thinning/atrophy with prolonged use",
      "Hypopigmentation",
      "Secondary or worsening infection"
    ],
    "interactions": [
      "Other topical corticosteroids (additive thinning/absorption)",
      "CYP3A4 inhibitors (ketoconazole, ritonavir) — increased systemic steroid absorption with large-area use",
      "Occlusive dressings (increased absorption)"
    ],
    "monitor": [
      "Local skin response/irritation",
      "Skin atrophy/thinning with prolonged use",
      "Fungal symptom resolution"
    ],
    "importantInvestigations": [
      "None routine",
      "Skin scraping/culture if no response"
    ]
  },
  "BETAMETHASONE + CLOTRIMAZOLE + GENTAMICIN": {
    "halfLife": "Topical (minimal systemic absorption; betamethasone effective half-life ~36-54 hours)",
    "sideEffects": [
      "Local irritation/burning/stinging",
      "Skin thinning/atrophy with prolonged use",
      "Contact dermatitis",
      "Worsening or resistant infection"
    ],
    "interactions": [
      "CYP3A4 inhibitors (ketoconazole, ritonavir) — increased systemic steroid absorption with large-area use",
      "Other topical corticosteroids or occlusive dressings (increased absorption)",
      "Systemic aminoglycosides (nephro/ototoxicity) only if significant systemic absorption occurs"
    ],
    "monitor": [
      "Local skin irritation",
      "Skin atrophy with prolonged use",
      "Bacterial and fungal infection resolution"
    ],
    "importantInvestigations": [
      "None routine",
      "Skin culture/scraping if no improvement"
    ]
  },
  "BETAMETHASONE + NEOMYCIN": {
    "halfLife": "Topical (minimal systemic absorption; betamethasone effective half-life ~36-54 hours)",
    "sideEffects": [
      "Local burning/irritation",
      "Skin thinning/atrophy with prolonged use",
      "Allergic contact dermatitis",
      "Secondary infection or resistance"
    ],
    "interactions": [
      "CYP3A4 inhibitors (ketoconazole, ritonavir) — increased systemic steroid absorption with large-area use",
      "Other topical corticosteroids or occlusive dressings (increased absorption)",
      "Systemic aminoglycosides (nephro/ototoxicity) only with significant systemic absorption"
    ],
    "monitor": [
      "Local irritation",
      "Skin atrophy with prolonged use",
      "Wound/infection healing"
    ],
    "importantInvestigations": [
      "None routine",
      "Skin culture if no response"
    ]
  },
  "BORTEZOMIB": {
    "halfLife": "~9-13 days (terminal; plasma elimination minutes to hours)",
    "sideEffects": [
      "Peripheral neuropathy",
      "Fatigue",
      "Nausea",
      "Constipation",
      "Thrombocytopenia",
      "Back pain/arthralgia",
      "Hypotension/dizziness"
    ],
    "interactions": [
      "CYP3A4 inhibitors (ketoconazole, ritonavir) — increased bortezomib exposure",
      "CYP3A4 inducers (rifampin) — reduced exposure",
      "Other neurotoxic drugs (vincristine, paclitaxel, cisplatin) — additive neuropathy"
    ],
    "monitor": [
      "Peripheral neuropathy grade and symptoms",
      "CBC (platelets, neutrophils)",
      "Blood pressure and hydration (hypotension)",
      "GI symptoms/constipation"
    ],
    "importantInvestigations": [
      "CBC with differential and platelets",
      "Liver function tests",
      "Renal function and electrolytes"
    ]
  },
  "BROMELAIN + RUTOSIDE + TRYPSIN": {
    "halfLife": "Approximately 4-6 hours (combination; individual enzyme activity varies)",
    "sideEffects": [
      "Nausea or stomach upset",
      "Diarrhea",
      "Rash or allergic skin reaction",
      "Increased bleeding tendency",
      "Headache",
      "Dizziness"
    ],
    "interactions": [
      "Anticoagulants or antiplatelets (additive bleeding risk)",
      "NSAIDs (additive GI and bleeding risk)",
      "Antibiotics (may alter enzyme absorption or effect)"
    ],
    "monitor": [
      "Signs of bleeding or unusual bruising",
      "GI tolerance",
      "Allergy symptoms",
      "Response of pain and swelling"
    ],
    "importantInvestigations": [
      "CBC and platelets if bleeding occurs",
      "INR if on anticoagulants",
      "Liver function tests with prolonged use"
    ]
  },
  "BROMOCRIPTINE": {
    "halfLife": "Approximately 4-6 hours (immediate-release; longer with extended-release formulation)",
    "sideEffects": [
      "Nausea or vomiting",
      "Dizziness or postural hypotension",
      "Headache",
      "Hallucinations or confusion",
      "Fatigue",
      "Rare fibrosis (retroperitoneal or pleural)"
    ],
    "interactions": [
      "Dopamine antagonists (reduced efficacy)",
      "MAO inhibitors (hypertensive risk)",
      "CYP3A4 inhibitors (increased levels)",
      "Antihypertensives (additive hypotension)"
    ],
    "monitor": [
      "Serum prolactin levels",
      "Blood pressure and heart rate",
      "Neuropsychiatric symptoms",
      "Liver function tests"
    ],
    "importantInvestigations": [
      "Serum prolactin",
      "ECG if cardiac history",
      "Liver function tests"
    ]
  },
  "BUFLOMEDIL": {
    "halfLife": "Approximately 2-3 hours",
    "sideEffects": [
      "GI upset or abdominal pain",
      "Headache",
      "Dizziness",
      "Flushing",
      "Rash"
    ],
    "interactions": [
      "Antihypertensives (additive hypotension)",
      "Anticoagulants or antiplatelets (additive bleeding risk)",
      "Other vasodilators (additive hypotension)"
    ],
    "monitor": [
      "Blood pressure",
      "Peripheral pulse and perfusion",
      "GI tolerance"
    ],
    "importantInvestigations": [
      "Ankle-brachial pressure index",
      "Blood pressure monitoring",
      "CBC if bleeding occurs"
    ]
  },
  "CALCIUM + VITAMIN D3 + VITAMIN K": {
    "halfLife": "Not applicable (supplement)",
    "sideEffects": [
      "Constipation",
      "Nausea or stomach upset",
      "Diarrhea",
      "Hypercalcemia (rare, especially with thiazides)",
      "Headache"
    ],
    "interactions": [
      "Warfarin (vitamin K reduces INR)",
      "Tetracyclines or quinolones (calcium chelation)",
      "Thiazide diuretics (hypercalcemia risk)",
      "Iron or levothyroxine (reduced absorption)"
    ],
    "monitor": [
      "Serum calcium",
      "Kidney function",
      "INR if on warfarin"
    ],
    "importantInvestigations": [
      "Serum calcium",
      "25-hydroxyvitamin D",
      "Renal function"
    ]
  },
  "CALCIUM DOBESILATE": {
    "halfLife": "Approximately 2-4 hours",
    "sideEffects": [
      "Diarrhea",
      "Abdominal pain",
      "Nausea",
      "Rash or itching",
      "Rare allergic reaction"
    ],
    "interactions": [
      "Anticoagulants or antiplatelets (possible bleeding risk)",
      "NSAIDs (additive GI and renal risk)",
      "Drugs contraindicated in renal impairment"
    ],
    "monitor": [
      "GI tolerance",
      "Renal function",
      "Peripheral pain or swelling"
    ],
    "importantInvestigations": [
      "Renal function tests",
      "CBC if bleeding occurs",
      "Urinalysis"
    ]
  },
  "CALCIUM PANTOTHENATE + NICOTINAMIDE + VITAMIN B1 + VITAMIN B2 + VITAMIN B6": {
    "halfLife": "Not applicable (supplement)",
    "sideEffects": [
      "Nausea",
      "Diarrhea",
      "Rash or itching",
      "Headache",
      "Rare peripheral neuropathy with high-dose vitamin B6"
    ],
    "interactions": [
      "Levodopa without carbidopa (B6 may reduce efficacy)",
      "Phenytoin (high-dose B6 may reduce levels)",
      "Other vitamin B supplements (overlapping doses)"
    ],
    "monitor": [
      "Not applicable (supplement)",
      "Report numbness or tingling (B6 excess)",
      "GI tolerance"
    ],
    "importantInvestigations": [
      "Not applicable (supplement)",
      "Serum vitamin B6 if chronic high dose"
    ]
  },
  "CAPECITABINE": {
    "halfLife": "Approximately 2 hours (parent drug; active 5-FU metabolite is shorter)",
    "sideEffects": [
      "Diarrhea",
      "Hand-foot syndrome (redness, peeling, pain)",
      "Mouth sores or mucositis",
      "Nausea",
      "Fatigue",
      "Low blood counts (fever, infection, bleeding)",
      "Increased bilirubin"
    ],
    "interactions": [
      "Warfarin (increased INR and bleeding risk)",
      "DPD inhibitors such as uracil (severe toxicity)",
      "Other myelosuppressive drugs (additive marrow suppression)"
    ],
    "monitor": [
      "CBC and differentials",
      "Liver function tests including bilirubin",
      "Diarrhea and hydration",
      "Hand-foot skin checks"
    ],
    "importantInvestigations": [
      "CBC",
      "Liver function tests",
      "INR if on warfarin"
    ]
  },
  "CAPIXYL + GLYCERIN + ALOE VERA + SHEA BUTTER + CAFFEINE + TOCOPHEROL ACETATE + POLYQUATERNIUM-7 + SAW PALMETTO + COCONUT OIL + ARGAN OIL": {
    "halfLife": "Not applicable (topical)",
    "sideEffects": [
      "Local itching or irritation",
      "Dryness or flaking",
      "Contact dermatitis",
      "Rare scalp redness"
    ],
    "interactions": [
      "Not applicable (topical; systemic interactions expected to be minimal)",
      "Irritant or occlusive dressings (increased local exposure)",
      "Concurrent topical actives (additive irritation)"
    ],
    "monitor": [
      "Local skin reaction",
      "Scalp or hair response over weeks",
      "Allergic symptoms"
    ],
    "importantInvestigations": [
      "Not applicable (topical)",
      "Scalp exam if irritation persists"
    ]
  },
  "CASPOFUNGIN": {
    "halfLife": "Approximately 8-10 hours (once-daily dosing)",
    "sideEffects": [
      "Nausea or vomiting",
      "Diarrhea",
      "Rash or itching",
      "Low potassium (hypokalemia)",
      "Headache",
      "Rare liver toxicity",
      "Infusion reactions"
    ],
    "interactions": [
      "Rifampin or strong enzyme inducers (reduced exposure)",
      "Other immunosuppressants (monitor for infection)",
      "Not applicable for most CYP substrates (not significantly CYP-metabolized)"
    ],
    "monitor": [
      "Liver function tests",
      "Serum potassium",
      "Renal function",
      "Infusion site reactions"
    ],
    "importantInvestigations": [
      "Liver function tests",
      "Serum potassium",
      "Blood cultures if febrile or neutropenic"
    ]
  },
  "CETIRIZINE + PSEUDOEPHEDRINE": {
    "halfLife": "Cetirizine approximately 8-10 hours; pseudoephedrine approximately 4-6 hours",
    "sideEffects": [
      "Drowsiness or fatigue (cetirizine)",
      "Dry mouth",
      "Insomnia or nervousness (pseudoephedrine)",
      "Palpitations or increased heart rate",
      "Increased blood pressure",
      "Urinary retention"
    ],
    "interactions": [
      "MAO inhibitors (hypertensive crisis)",
      "Other sympathomimetics (additive stimulation)",
      "Antihypertensives (reduced efficacy)",
      "Other CNS depressants (additive drowsiness)"
    ],
    "monitor": [
      "Blood pressure and heart rate",
      "Drowsiness or sedation",
      "Urinary symptoms"
    ],
    "importantInvestigations": [
      "Blood pressure",
      "Heart rate or ECG if cardiac history",
      "Renal function if urinary retention"
    ]
  },
  "CHAMOMILE": {
    "halfLife": "Not well established; roughly 2-4 hours for chamazulene, depending on extract",
    "sideEffects": [
      "Allergic reactions, especially in people sensitive to ragweed/daisy family",
      "Contact dermatitis or skin irritation from topical use",
      "Drowsiness or mild sedation with concentrated extracts",
      "Nausea or stomach upset",
      "Rare flushing or headache"
    ],
    "interactions": [
      "CNS depressants, sedatives, or alcohol may add drowsiness",
      "Warfarin or other anticoagulants: possible increased bleeding risk with high doses",
      "Cyclosporine or other CYP3A4-metabolized drugs: possible interaction"
    ],
    "monitor": [
      "Watch for allergic symptoms such as rash, swelling, or breathing difficulty",
      "Check sedation and driving ability after concentrated extracts",
      "Watch for bleeding signs if taking anticoagulants"
    ],
    "importantInvestigations": [
      "Allergy testing if a reaction occurs",
      "Coagulation studies if on warfarin and using high-dose products"
    ]
  },
  "CINCHOCAINE + POLICRESULEN": {
    "halfLife": "Not established for topical use; absorbed cinchocaine has a short half-life of about 2 hours, and policresulen acts locally",
    "sideEffects": [
      "Stinging or burning at the application site",
      "Redness, itching, or contact dermatitis",
      "Temporary numbness or reduced sensation",
      "Rare allergic reaction to local anesthetics",
      "Rare systemic effects if applied to large areas or broken skin"
    ],
    "interactions": [
      "Other local anesthetics: additive numbness or toxicity risk",
      "Products on broken or inflamed skin: increased systemic absorption",
      "Rare hypersensitivity to local anesthetics or excipients"
    ],
    "monitor": [
      "Application site irritation and allergic reactions",
      "Dose and frequency per the product label",
      "Signs of systemic absorption if used on large areas"
    ],
    "importantInvestigations": [
      "None routine for topical use",
      "Consider local anesthetic sensitivity history if reactions occur"
    ]
  },
  "CLARITHROMYCIN + OMEPRAZOLE + TINIDAZOLE": {
    "halfLife": "Clarithromycin about 3-4 hours; omeprazole about 1 hour (effect lasts longer); tinidazole about 12-14 hours",
    "sideEffects": [
      "Metallic taste, especially with tinidazole",
      "Nausea, diarrhea, or abdominal cramps",
      "Headache and dizziness",
      "QT prolongation and arrhythmias with clarithromycin",
      "Disulfiram-like reaction with alcohol (tinidazole)",
      "Rare C. difficile diarrhea"
    ],
    "interactions": [
      "CYP3A4 inhibitors or inducers: alter clarithromycin and omeprazole levels",
      "Warfarin, digoxin, statins, or other QT-prolonging drugs: increased risk of bleeding, toxicity, or arrhythmia",
      "Alcohol: avoid during and for 3 days after tinidazole",
      "Antacids or proton-pump inhibitors may alter absorption; follow timing instructions"
    ],
    "monitor": [
      "Complete the full course and confirm H. pylori eradication",
      "GI tolerance and signs of C. difficile (severe diarrhea, fever)",
      "QT risk factors, ECG if palpitations or syncope"
    ],
    "importantInvestigations": [
      "Urea breath test or stool antigen test to confirm eradication after treatment",
      "ECG if QT risk factors or palpitations",
      "Liver function tests if prolonged use or jaundice"
    ]
  },
  "CLEMASTINE": {
    "halfLife": "About 4-6 hours; effect may last 12-24 hours",
    "sideEffects": [
      "Drowsiness and fatigue",
      "Dry mouth and thirst",
      "Dizziness or headache",
      "Blurred vision",
      "Constipation or urinary retention",
      "Rare agitation or confusion in older adults"
    ],
    "interactions": [
      "CNS depressants, alcohol, and opioids: additive sedation",
      "Other antihistamines or anticholinergic drugs: additive dry mouth, constipation, and confusion",
      "MAOIs: caution for additive effects"
    ],
    "monitor": [
      "Sedation and ability to drive or operate machinery",
      "Anticholinergic effects such as dry mouth, constipation, or urinary retention",
      "Confusion or falls, especially in older adults"
    ],
    "importantInvestigations": [
      "None routine required"
    ]
  },
  "CLINDAMYCIN + TRETINOIN": {
    "halfLife": "Topical use with minimal systemic absorption; tretinoin plasma half-life is about 2-4 hours",
    "sideEffects": [
      "Redness, dryness, peeling, or stinging",
      "Irritation or burning, especially when starting",
      "Photosensitivity and sunburn risk",
      "Rare severe skin reactions or blistering",
      "Rare diarrhea or C. difficile if clindamycin is absorbed systemically"
    ],
    "interactions": [
      "Other topical irritants such as benzoyl peroxide, salicylic acid, or resorcinol: added irritation",
      "Abrasives, waxing, or harsh exfoliation: avoid with tretinoin",
      "Concurrent topical or oral antibiotics: follow prescribed sequencing to reduce irritation"
    ],
    "monitor": [
      "Skin tolerance and irritation, especially in the first weeks",
      "Sun protection and avoidance of excessive sun/tanning",
      "Adherence to the prescribed application schedule"
    ],
    "importantInvestigations": [
      "None routine",
      "Consider culture if acne worsens or folliculitis develops"
    ]
  },
  "COLLAGEN + VITAMIN C": {
    "halfLife": "Vitamin C plasma half-life is about 1-2 hours; collagen peptide and amino acid levels are not clinically quantifiable",
    "sideEffects": [
      "Nausea, stomach upset, or diarrhea, especially at high vitamin C doses",
      "Headache",
      "Rare allergic reactions to collagen or excipients",
      "Increased iron absorption, which matters in iron overload"
    ],
    "interactions": [
      "Iron supplements or iron overload conditions: vitamin C increases non-heme iron absorption",
      "Warfarin: very high-dose vitamin C may affect anticoagulant effect",
      "Other supplements or drugs with additive GI effects"
    ],
    "monitor": [
      "GI tolerance and dose of vitamin C",
      "Adherence and any skin/joint symptom changes",
      "Bleeding or bruising if on warfarin"
    ],
    "importantInvestigations": [
      "None routine",
      "Iron studies if iron overload or supplementation is a concern"
    ]
  },
  "DANTROLENE": {
    "halfLife": "About 15-25 hours",
    "sideEffects": [
      "Muscle weakness and fatigue",
      "Drowsiness, dizziness, or ataxia",
      "Nausea, diarrhea, or abdominal discomfort",
      "Hepatotoxicity, including rare liver failure",
      "Photosensitivity and skin rash",
      "Urinary retention or difficulty urinating",
      "Rare seizures or neurological effects"
    ],
    "interactions": [
      "Verapamil and other calcium channel blockers: risk of hypotension and hyperkalemia",
      "CNS depressants and alcohol: additive sedation",
      "Other skeletal muscle relaxants: additive weakness",
      "Other hepatotoxic drugs: increased liver injury risk"
    ],
    "monitor": [
      "Liver function tests at baseline and periodically, with prompt attention to jaundice or dark urine",
      "Muscle weakness, gait, and falls",
      "Sedation and dizziness"
    ],
    "importantInvestigations": [
      "Liver function tests",
      "Electrolytes and renal function if IV use or acute illness",
      "CK if muscle symptoms are severe"
    ]
  },
  "DICLOFENAC DIETHYLAMINE": {
    "halfLife": "Topical use; plasma half-life of diclofenac is about 1-2 hours, with low systemic exposure",
    "sideEffects": [
      "Application-site burning, stinging, or itching",
      "Dryness, redness, or rash",
      "Rare photosensitivity",
      "Rare systemic GI upset or dizziness if large amounts are absorbed",
      "Rare allergic skin reaction"
    ],
    "interactions": [
      "Other NSAIDs or aspirin: additive GI, renal, and bleeding risk",
      "Anticoagulants or antiplatelets: increased bleeding risk",
      "Lithium or methotrexate: possible altered levels with systemic NSAID effects"
    ],
    "monitor": [
      "Application-site reactions and skin integrity",
      "Sun exposure and photosensitivity",
      "Systemic symptoms if used on large areas or under occlusion"
    ],
    "importantInvestigations": [
      "None routine for topical use",
      "Renal and liver function tests if extensive use or risk factors"
    ]
  },
  "DICLOFENAC POTASSIUM + METHOCARBAMOL": {
    "halfLife": "Diclofenac about 1-2 hours; methocarbamol about 2-4 hours",
    "sideEffects": [
      "Drowsiness, dizziness, or lightheadedness",
      "Nausea, stomach upset, or constipation",
      "Headache",
      "Rash or itching",
      "Rare GI bleeding or ulcer with diclofenac",
      "Rare urinary retention or confusion"
    ],
    "interactions": [
      "Anticoagulants, antiplatelets, or other NSAIDs: additive bleeding and GI risk",
      "CNS depressants, alcohol, and opioids: additive drowsiness",
      "Lithium or methotrexate: possible altered levels with diclofenac",
      "Methocarbamol with other muscle relaxants: additive sedation"
    ],
    "monitor": [
      "Sedation, dizziness, and driving safety",
      "GI bleeding signs such as black stools or vomiting blood",
      "Renal function and blood pressure with prolonged use"
    ],
    "importantInvestigations": [
      "Renal function and electrolytes if at risk or prolonged use",
      "Liver function tests if prolonged use or jaundice",
      "None routine for short-term use"
    ]
  },
  "MESTEROLONE": {
    "halfLife": "12-13 hours (oral androgen)",
    "sideEffects": [
      "Acne and oily skin",
      "Hair loss/androgenic alopecia",
      "Prostate enlargement or urinary symptoms",
      "Rise in blood pressure",
      "Reduced HDL cholesterol",
      "Nausea and headache",
      "Mood changes/irritability"
    ],
    "interactions": [
      "Other androgens/anabolic steroids (additive erythrocytosis and lipid effects)",
      "Antiandrogens (e.g., spironolactone, cyproterone) (oppose androgen effect)",
      "Insulin or insulin secretagogues (may worsen glucose control)"
    ],
    "monitor": [
      "Hematocrit/hemoglobin",
      "Lipid profile",
      "Prostate symptoms and PSA",
      "Blood pressure"
    ],
    "importantInvestigations": [
      "Hematocrit and lipid panel",
      "PSA or prostate assessment in older men",
      "Liver function if prolonged use"
    ]
  },
  "METHYLPREDNISOLONE": {
    "halfLife": "2-3 hours plasma (biological effect ~12-36 hours)",
    "sideEffects": [
      "High blood glucose",
      "Fluid retention and weight gain",
      "Insomnia and mood changes",
      "Increased appetite",
      "Thin skin and easy bruising",
      "Muscle weakness",
      "Increased infection risk"
    ],
    "interactions": [
      "NSAIDs/aspirin (GI bleeding and ulcer risk)",
      "CYP3A4 inhibitors (e.g., ketoconazole, ritonavir) (raised steroid levels)",
      "Diuretics (worsened hypokalemia and fluid loss)"
    ],
    "monitor": [
      "Blood glucose",
      "Blood pressure and fluid status",
      "Weight and appetite",
      "Infection signs"
    ],
    "importantInvestigations": [
      "Fasting/random glucose",
      "Potassium and electrolytes",
      "Liver function if prolonged high-dose use"
    ]
  },
  "METOCLOPRAMIDE + PARACETAMOL(ACETAMINOPHEN)": {
    "halfLife": "Metoclopramide 3-6 hours; paracetamol 2-3 hours",
    "sideEffects": [
      "Drowsiness and restlessness",
      "Extrapyramidal effects (dystonia, akathisia, tremor)",
      "Nausea and vomiting (paracetamol overdose)",
      "Rash",
      "Headache",
      "Constipation"
    ],
    "interactions": [
      "Antipsychotics, antidepressants and other antiemetics (additive sedation and extrapyramidal risk)",
      "Opioid analgesics (additive sedation and respiratory depression)",
      "Warfarin with repeated paracetamol doses (INR increase)"
    ],
    "monitor": [
      "Sedation and extrapyramidal symptoms",
      "Pain/fever control",
      "Liver function with repeated or high-dose paracetamol",
      "Renal function"
    ],
    "importantInvestigations": [
      "Liver function tests",
      "Renal function",
      "INR if anticoagulated on repeated paracetamol"
    ]
  },
  "MOMETASONE FUROATE + SALICYLIC ACID": {
    "halfLife": "Topical; minimal systemic absorption (mometasone ~8-9 hours skin; salicylic acid 2-3 hours)",
    "sideEffects": [
      "Burning, stinging or itching at application site",
      "Dryness, peeling and scaling",
      "Skin thinning/atrophy with prolonged use",
      "Hypopigmentation",
      "Secondary skin infection"
    ],
    "interactions": [
      "Other topical corticosteroids or irritant keratolytics (additive irritation)",
      "Occlusive dressings (increased absorption)",
      "Topical salicylates over large areas (salicylate toxicity, especially children)"
    ],
    "monitor": [
      "Local irritation and tolerability",
      "Skin thinning/atrophy and lesion extent",
      "Signs of skin infection"
    ],
    "importantInvestigations": [
      "Skin assessment/lesion extent",
      "Salicylate level only if extensive use or in children",
      "Liver/renal function if excessive salicylate absorbed"
    ]
  },
  "NABUMETONE": {
    "halfLife": "2-2.5 hours (active metabolite longer, ~20 hours)",
    "sideEffects": [
      "Stomach pain/discomfort",
      "Nausea and diarrhea",
      "Dizziness and headache",
      "Rash",
      "Swelling of ankles/legs",
      "Elevated liver enzymes"
    ],
    "interactions": [
      "Anticoagulants/antiplatelets (bleeding risk)",
      "ACE inhibitors, ARBs and diuretics (renal impairment; reduced effect)",
      "Methotrexate (increased toxicity)"
    ],
    "monitor": [
      "Renal function",
      "GI symptoms/ulcer signs",
      "Blood pressure",
      "Liver function"
    ],
    "importantInvestigations": [
      "Creatinine/eGFR",
      "Liver function tests",
      "CBC if bleeding or anemia suspected"
    ]
  },
  "NIFEDIPINE": {
    "halfLife": "2-5 hours (immediate-release); longer with extended-release formulation",
    "sideEffects": [
      "Ankle/leg swelling",
      "Flushing",
      "Headache",
      "Dizziness",
      "Reflex fast heart rate",
      "Gum enlargement with long use"
    ],
    "interactions": [
      "CYP3A4 inhibitors (e.g., ketoconazole, grapefruit juice) (raised levels; hypotension)",
      "Simvastatin (increased myopathy risk)",
      "Beta-blockers/other calcium channel blockers (hypotension and bradycardia)",
      "Rifampin (reduced effect)"
    ],
    "monitor": [
      "Blood pressure and heart rate",
      "Peripheral edema",
      "Blood glucose (may raise glucose)",
      "Palpitations"
    ],
    "importantInvestigations": [
      "ECG if arrhythmia or chest pain",
      "Serum potassium/electrolytes if diuretic co-therapy",
      "Renal function in renal impairment"
    ]
  },
  "NORETHISTERONE": {
    "halfLife": "~2 hours (longer with ester prodrugs)",
    "sideEffects": [
      "Nausea and vomiting",
      "Breast tenderness",
      "Acne and oily skin",
      "Headache",
      "Breakthrough bleeding or spotting",
      "Weight gain",
      "Rare jaundice"
    ],
    "interactions": [
      "CYP3A4 inducers (e.g., rifampin, phenytoin) (reduced effect)",
      "Warfarin (altered INR)",
      "Other progestogens/hormonal therapies (additive effects)"
    ],
    "monitor": [
      "Bleeding pattern/spotting",
      "Blood pressure",
      "Liver function if jaundice or long-term use",
      "Acne/skin changes"
    ],
    "importantInvestigations": [
      "Liver function tests",
      "Coagulation studies if on warfarin",
      "Pregnancy test if unexpected bleeding"
    ]
  },
  "OCTOCRYLENE, AVOBENZONE, BISOCTRIZOLE, BEMOTRIZINOL, DICARPYRYLYL CARBONATE, CYCLOPENTASILOXANE, DIMETHICONE, PANTHENOL, CITRIC ACID, VITAMIN E, GLYCERIN": {
    "halfLife": "Not applicable (topical cosmetic; UV filters act locally)",
    "sideEffects": [
      "Stinging or irritation",
      "Contact dermatitis/allergic reaction",
      "Acneiform eruption",
      "Dryness"
    ],
    "interactions": [
      "None systemic; sun-protection may be reduced by some topical actives or rubbing off",
      "Other topical products (irritation when layered)"
    ],
    "monitor": [
      "Skin irritation or allergy",
      "Adequate application/reapplication (about 2 mg/cm2, every 2 hours)"
    ],
    "importantInvestigations": [
      "None routine for topical cosmetic use",
      "Patch/spot test if history of allergy"
    ]
  },
  "OXELADIN": {
    "halfLife": "Not well characterized (short-acting antitussive)",
    "sideEffects": [
      "Drowsiness",
      "Dizziness",
      "Nausea",
      "Dry mouth",
      "Rash/allergic reaction"
    ],
    "interactions": [
      "Alcohol and other CNS depressants (additive sedation)",
      "Other cough/cold products (duplicate sedation)",
      "MAOIs (hypertensive risk)"
    ],
    "monitor": [
      "Sedation and alertness",
      "Cough control and cause",
      "Nausea/GI tolerance"
    ],
    "importantInvestigations": [
      "None routine",
      "Chest X-ray or sputum studies if cough persists"
    ]
  },
  "OXICONAZOLE": {
    "halfLife": "Topical use: minimal systemic absorption (if absorbed, ~20 hours)",
    "sideEffects": [
      "Local burning/itching",
      "Redness and irritation",
      "Dry skin",
      "Rare contact dermatitis"
    ],
    "interactions": [
      "Other topical corticosteroids/antifungals (additive irritation)",
      "Warfarin with extensive absorption (azole-mediated INR increase)",
      "Skin barrier damage (increased absorption)"
    ],
    "monitor": [
      "Local irritation and tolerability",
      "Lesion response and spread",
      "Signs of secondary infection"
    ],
    "importantInvestigations": [
      "None routine for topical use",
      "KOH smear/culture if no response or extensive disease"
    ]
  },
  "OXYTETRACYCLINE + POLYMYXIN": {
    "halfLife": "Oxytetracycline ~6-12 hours; polymyxin B ~2-3 hours (renal clearance)",
    "sideEffects": [
      "Burning/stinging at application site",
      "Irritation and redness",
      "Rash",
      "Rare systemic tetracycline effects (photosensitivity, GI upset)"
    ],
    "interactions": [
      "Antacids, calcium, iron, magnesium and zinc (chelation reduces absorption)",
      "Other topical products/occlusion (increased irritation)",
      "Nephrotoxic drugs if systemic absorption occurs"
    ],
    "monitor": [
      "Local irritation and tolerability",
      "Photosensitivity if systemic",
      "Renal function if systemic use"
    ],
    "importantInvestigations": [
      "None routine for topical use",
      "Bacterial culture if treatment failure"
    ]
  },
  "PAIN MANAGEMENT": {
    "halfLife": "Varies by agent (paracetamol 2-3 hours; NSAIDs 2-5 hours; opioids 3-9 hours)",
    "sideEffects": [
      "GI bleeding/ulcer and kidney injury (NSAIDs)",
      "Sedation, constipation and respiratory depression (opioids)",
      "Liver injury (paracetamol overdose)",
      "Dizziness and nausea",
      "Rash"
    ],
    "interactions": [
      "NSAIDs with anticoagulants/antiplatelets (bleeding)",
      "Opioids with benzodiazepines/CNS depressants (respiratory depression)",
      "Paracetamol with other paracetamol-containing products (hepatotoxicity)"
    ],
    "monitor": [
      "Pain score and function",
      "Sedation and respiratory rate (opioids)",
      "GI/renal symptoms (NSAIDs)",
      "Constipation (opioids)"
    ],
    "importantInvestigations": [
      "Renal and liver function",
      "CBC/bleeding if anticoagulated",
      "Drug level/toxicity if overdose suspected"
    ]
  },
  "PAMABROM + PARACETAMOL(ACETAMINOPHEN)": {
    "halfLife": "Pamabrom ~4-6 hours (theophylline-like); paracetamol 2-3 hours",
    "sideEffects": [
      "Increased urination",
      "Jitteriness/nervousness",
      "Nausea",
      "Drowsiness or dizziness",
      "Rash"
    ],
    "interactions": [
      "Other diuretics/laxatives (additive fluid and electrolyte loss)",
      "Warfarin with repeated paracetamol (INR increase)",
      "CNS stimulants/caffeine (additive jitteriness and insomnia)"
    ],
    "monitor": [
      "Urine output and fluid balance",
      "Blood pressure",
      "Alertness/mood (pamabrom)",
      "Pain/fever control"
    ],
    "importantInvestigations": [
      "Renal function",
      "Liver function with high-dose or chronic paracetamol",
      "Electrolytes if significant diuresis"
    ]
  },
  "POLYETHYLENE GLYCOL 400 + PROPYLENE GLYCOL": {
    "halfLife": "PEG not absorbed (acts in gut); propylene glycol ~2-3 hours (renal clearance)",
    "sideEffects": [
      "Diarrhea",
      "Abdominal cramps/bloating",
      "Nausea",
      "Dehydration and electrolyte imbalance with overuse"
    ],
    "interactions": [
      "Other laxatives (additive diarrhea/dehydration)",
      "Oral drugs taken at the same time (altered absorption; separate dosing)",
      "Drugs eliminated renally (electrolyte/hydration effects)"
    ],
    "monitor": [
      "Bowel movements and abdominal pain",
      "Hydration/urine output",
      "Electrolytes if chronic or high dose"
    ],
    "importantInvestigations": [
      "Electrolytes and renal function if chronic use or dehydration",
      "None routine for short-term use"
    ]
  },
  "POTASSIUM CITRATE": {
    "halfLife": "~1-2 hours (redistributed; cleared by kidneys)",
    "sideEffects": [
      "Hyperkalemia",
      "Nausea and stomach irritation",
      "Diarrhea",
      "Abdominal pain/ulceration with tablets"
    ],
    "interactions": [
      "ACE inhibitors, ARBs and spironolactone (hyperkalemia)",
      "Other potassium supplements/salt substitutes (additive hyperkalemia)",
      "NSAIDs and trimethoprim (reduced renal potassium loss)"
    ],
    "monitor": [
      "Serum potassium",
      "Renal function",
      "GI symptoms"
    ],
    "importantInvestigations": [
      "Serum potassium",
      "Creatinine/eGFR",
      "ECG if hyperkalemia suspected"
    ]
  },
  "PSYLLIUM HUSK POWDER + CHROMIUM": {
    "halfLife": "Psyllium not absorbed (bulk fiber); chromium ~hours (not well characterized)",
    "sideEffects": [
      "Bloating and gas",
      "Abdominal cramps",
      "Diarrhea",
      "Rare esophageal/intestinal blockage if inadequate fluid",
      "Allergic reaction"
    ],
    "interactions": [
      "Other oral medicines (fiber reduces absorption; separate by 2 hours)",
      "Insulin/oral hypoglycemics (chromium may lower glucose)",
      "Diuretics (fluid/electrolyte effects)"
    ],
    "monitor": [
      "Bowel habit and constipation",
      "Fluid intake",
      "Bloating/abdominal discomfort"
    ],
    "importantInvestigations": [
      "Blood glucose if chromium used for glycemic control",
      "None routine otherwise"
    ]
  },
  "PYRIDOSTIGMIN BROMIDE": {
    "halfLife": "~3-4 hours",
    "sideEffects": [
      "Diarrhea and abdominal cramps",
      "Nausea and vomiting",
      "Sweating, salivation and lacrimation",
      "Muscle fasciculation",
      "Bradycardia"
    ],
    "interactions": [
      "Other cholinergic drugs/anticholinesterases (cholinergic crisis)",
      "Beta-blockers and calcium channel blockers (bradycardia/hypotension)",
      "Anticholinergics (reduced effect)",
      "Aminoglycosides (potentiate neuromuscular blockade)"
    ],
    "monitor": [
      "Muscle strength and breathing",
      "GI/GU symptoms (diarrhea/urinary retention)",
      "Heart rate and blood pressure"
    ],
    "importantInvestigations": [
      "Respiratory strength/lung function",
      "ECG if bradycardic"
    ]
  },
  "RANOLAZINE": {
    "halfLife": "~7 hours (steady state in about 3 days)",
    "sideEffects": [
      "Dizziness",
      "Headache",
      "Nausea and constipation",
      "Bradycardia",
      "QT prolongation"
    ],
    "interactions": [
      "Strong CYP3A4 inhibitors (e.g., ketoconazole, ritonavir) (contraindicated/raised levels)",
      "CYP3A4 inducers (e.g., rifampin) (reduced effect)",
      "Other QT-prolonging drugs (additive QT prolongation)",
      "Beta-blockers (bradycardia)"
    ],
    "monitor": [
      "Heart rate and ECG/QTc",
      "Blood pressure",
      "GI symptoms",
      "Dizziness"
    ],
    "importantInvestigations": [
      "ECG (QTc)",
      "Potassium and magnesium",
      "Renal/hepatic function (dose adjustment)"
    ]
  },
  "RASAGILINE": {
    "halfLife": "~1.5-2 hours (metabolites longer)",
    "sideEffects": [
      "Nausea",
      "Dizziness and orthostatic hypotension",
      "Insomnia",
      "Headache",
      "Dyskinesia"
    ],
    "interactions": [
      "Other MAOIs (hypertensive crisis)",
      "SSRIs/SNRIs/serotonergic drugs (serotonin syndrome)",
      "Sympathomimetics (e.g., pseudoephedrine) (hypertensive crisis)",
      "Antihypertensives (additive hypotension)"
    ],
    "monitor": [
      "Blood pressure/orthostatic checks",
      "Mood/suicidality",
      "Dyskinesia and motor fluctuations",
      "GI tolerance"
    ],
    "importantInvestigations": [
      "Blood pressure and orthostatics",
      "None routine"
    ]
  },
  "REINFORCED SILOXANES": {
    "halfLife": "Not applicable (topical cosmetic/silicone)",
    "sideEffects": [
      "Local irritation or contact dermatitis",
      "Acneiform eruption",
      "Scalp/hair buildup or greasy feel",
      "Rare eye irritation"
    ],
    "interactions": [
      "None systemic; may reduce penetration of other topicals if applied over them",
      "Other silicone/occlusive products (additive heaviness)"
    ],
    "monitor": [
      "Local irritation or allergy",
      "Hair/skin texture and buildup"
    ],
    "importantInvestigations": [
      "None routine",
      "Skin/scalp assessment if persistent irritation"
    ]
  },
  "RHAMNOSE, GLYCERIN, SODIUM HYALURONATE, ADENOSINE": {
    "halfLife": "Not applicable (topical skincare; hydrating/anti-aging actives)",
    "sideEffects": [
      "Stinging or irritation",
      "Contact dermatitis (rare)",
      "Acneiform eruption",
      "Dryness if over-exfoliated"
    ],
    "interactions": [
      "Retinoids/acids/exfoliants (additive irritation)",
      "Other moisturizers/occlusives (texture changes)",
      "None systemic"
    ],
    "monitor": [
      "Skin irritation and tolerability",
      "Skin hydration/texture and redness"
    ],
    "importantInvestigations": [
      "None routine",
      "Skin assessment if persistent irritation"
    ]
  },
  "RHO(D)HUMAN IMMUNOGLOBULIN": {
    "halfLife": "~3 weeks (21-24 days)",
    "sideEffects": [
      "Injection-site pain/swelling",
      "Fever",
      "Rash",
      "Rare anaphylaxis or hemolytic reaction"
    ],
    "interactions": [
      "Other blood products (variable antibody content)",
      "RhD-negative pregnancy/antepartum regimens (dose depends on fetal-maternal hemorrhage)",
      "Immunosuppressants (may reduce vaccine response)"
    ],
    "monitor": [
      "Injection site and reaction signs",
      "Antibody screen/titer if indicated",
      "Platelet count if given for ITP"
    ],
    "importantInvestigations": [
      "Antibody screen/antibody titer",
      "Kleihauer-Betke or flow cytometry for fetal-maternal hemorrhage",
      "CBC/platelets"
    ]
  },
  "ROYAL JELLY + GINSENG + GINKO BILOBA": {
    "halfLife": "Variable (ginkgo ~2-4 hours; ginseng/royal jelly not well characterized)",
    "sideEffects": [
      "GI upset/nausea",
      "Headache",
      "Allergic reaction (bee products)",
      "Bleeding/bruising",
      "Insomnia/agitation (ginseng)"
    ],
    "interactions": [
      "Anticoagulants/antiplatelets (bleeding risk, especially ginkgo)",
      "Diabetes medicines (additive glucose lowering)",
      "CYP3A4/CYP2C9 substrates (altered levels)"
    ],
    "monitor": [
      "Bleeding/bruising",
      "GI tolerance",
      "Alertness/insomnia",
      "Allergy"
    ],
    "importantInvestigations": [
      "INR if anticoagulated or bleeding",
      "None routine otherwise"
    ]
  },
  "SEVOFLURANE": {
    "halfLife": "Offset 1-2 minutes; context-sensitive half-time rises with prolonged infusion",
    "sideEffects": [
      "Hypotension",
      "Respiratory depression/apnea",
      "Nausea and vomiting",
      "Shivering",
      "Emergence agitation/hysteria",
      "Arrhythmias"
    ],
    "interactions": [
      "Other CNS depressants (additive sedation/hypotension)",
      "CYP3A4 inducers/inhibitors (altered onset/offset)",
      "Neuromuscular blockers (potentiation)"
    ],
    "monitor": [
      "Heart rate, blood pressure and rhythm",
      "Ventilation/ETCO2 and oxygenation",
      "Temperature",
      "Depth of anesthesia"
    ],
    "importantInvestigations": [
      "Arterial blood gas if prolonged/complex cases",
      "ECG if arrhythmia",
      "Liver/kidney function rarely needed"
    ]
  },
  "SKIMMED MILK + WHEY PROTEIN + MALTODEXTRINE + SUCROSE + NATURAL FLAVOUR": {
    "halfLife": "Not applicable (nutritional supplement; protein digested over hours)",
    "sideEffects": [
      "Bloating/gas",
      "Diarrhea or constipation",
      "Nausea",
      "Milk-protein allergy",
      "High sugar intake"
    ],
    "interactions": [
      "None systemic; timing with oral medicines (fiber/sugar may affect absorption)",
      "Other dairy/protein products (allergy)"
    ],
    "monitor": [
      "GI tolerance",
      "Nutritional intake/weight",
      "Allergy signs"
    ],
    "importantInvestigations": [
      "None routine",
      "Lactose/protein allergy assessment if reaction"
    ]
  },
  "SPARFLOXACIN": {
    "halfLife": "~15-20 hours (mean ~20; longer in renal impairment)",
    "sideEffects": [
      "Tendinopathy/tendon rupture",
      "QT prolongation",
      "Nausea/diarrhea",
      "Insomnia",
      "Photosensitivity",
      "CNS effects/dizziness"
    ],
    "interactions": [
      "Antacids, iron, calcium, magnesium and zinc (chelation; separate by 2 hours)",
      "Tizanidine (contraindicated)",
      "Theophylline (CYP1A2 inhibition)",
      "NSAIDs (seizure/CNS risk)"
    ],
    "monitor": [
      "Tendon pain/rupture signs",
      "Heart rate/QTc",
      "GI tolerance",
      "CNS effects"
    ],
    "importantInvestigations": [
      "ECG if QT risk",
      "Renal function (dose adjustment)",
      "Tendon assessment"
    ]
  },
  "STAVUDINE": {
    "halfLife": "~1-1.5 hours plasma (intracellular triphosphate ~3.5 hours)",
    "sideEffects": [
      "Peripheral neuropathy",
      "Lipodystrophy/lipatrophy",
      "Pancreatitis",
      "Lactic acidosis/hepatomegaly",
      "Nausea",
      "Hyperpigmentation"
    ],
    "interactions": [
      "Didanosine/zalcitabine (avoid; overlapping mitochondrial toxicity)",
      "Other NRTIs/hepatotoxic drugs",
      "Methadone (reduced stavudine levels)",
      "Alcohol (pancreatitis/lactic acidosis risk)"
    ],
    "monitor": [
      "Peripheral neuropathy symptoms",
      "Pancreatitis (amylase/lipase)",
      "Liver function/hepatomegaly",
      "Renal function"
    ],
    "importantInvestigations": [
      "Amylase/lipase if abdominal pain",
      "Liver function",
      "Renal function"
    ]
  },
  "STREPTOKINASE": {
    "halfLife": "~20-30 minutes (rapid clearance)",
    "sideEffects": [
      "Bleeding/hemorrhage",
      "Anaphylaxis/fever/rash",
      "Hypotension",
      "Arrhythmias",
      "Reinfarction"
    ],
    "interactions": [
      "Anticoagulants/antiplatelets (bleeding)",
      "Other thrombolytics (bleeding)",
      "Recent bleeding/surgery (contraindicated)"
    ],
    "monitor": [
      "Bleeding signs and hemoglobin",
      "Blood pressure/perfusion",
      "ECG/reperfusion",
      "Fever/allergy"
    ],
    "importantInvestigations": [
      "Coagulation (PT/aPTT, fibrinogen, fibrinogen degradation products)",
      "Hemoglobin/hematocrit",
      "ECG"
    ]
  },
  "SUCRALOSE + MALTODEXTRIN": {
    "halfLife": "Sucralose not metabolized (excreted unchanged); maltodextrin digested in minutes-hours",
    "sideEffects": [
      "Bloating/gas",
      "Diarrhea at high intake",
      "Rare allergic reaction",
      "Increased sugar/calorie intake"
    ],
    "interactions": [
      "None systemic; maltodextrin can raise blood glucose slightly",
      "Other carbohydrate products (glycemic load)"
    ],
    "monitor": [
      "GI tolerance",
      "Blood glucose if diabetic or high intake"
    ],
    "importantInvestigations": [
      "Blood glucose if diabetic/high intake"
    ]
  },
  "TETRAHYDROZOLINE": {
    "halfLife": "~4-6 hours (ocular/nasal; local effect longer)",
    "sideEffects": [
      "Rebound congestion with prolonged use",
      "Dry mouth",
      "Nervousness/restlessness",
      "Increased blood pressure/heart rate",
      "Blurred vision/mydriasis"
    ],
    "interactions": [
      "MAOIs (hypertensive crisis)",
      "Other sympathomimetics (additive pressor effect)",
      "Beta-blockers (unopposed alpha effect)",
      "Tricyclic antidepressants (additive anticholinergic/pressor)"
    ],
    "monitor": [
      "Blood pressure/heart rate",
      "Nasal mucosa/rebound congestion",
      "Vision/eye pressure if eye use"
    ],
    "importantInvestigations": [
      "Blood pressure and heart rate",
      "None routine"
    ]
  },
  "THYMOL + MENTHOL + GLYCERIN + SODIUM SACCHARINE + SODIUM MONOFLUOROPHOSPHATE + CHLORHEXIDINE": {
    "halfLife": "Not applicable (topical mouthwash; local action)",
    "sideEffects": [
      "Teeth/tongue staining",
      "Burning/stinging",
      "Taste alteration",
      "Dry mouth",
      "Rare anaphylaxis (chlorhexidine)"
    ],
    "interactions": [
      "Anionic surfactants/other mouthwashes (chlorhexidine inactivation)",
      "Blood thinners if chlorhexidine swallowed in large amounts",
      "Other dental products (staining/irritation)"
    ],
    "monitor": [
      "Staining/taste change",
      "Local irritation and allergy",
      "Mouth ulceration"
    ],
    "importantInvestigations": [
      "None routine",
      "Dental assessment if persistent staining/ulceration"
    ]
  },
  "TIBOLONE": {
    "halfLife": "<2 days (tibolone and active metabolites)",
    "sideEffects": [
      "Nausea/abdominal pain",
      "Vaginal bleeding/discharge",
      "Breast tenderness",
      "Headache",
      "Fluid retention",
      "Rare thrombosis"
    ],
    "interactions": [
      "Anticoagulants/estrogens (thrombosis risk)",
      "CYP3A4 inhibitors/inducers (altered metabolite levels)",
      "Other hormonal therapies (additive effects)"
    ],
    "monitor": [
      "Bleeding pattern/discharge",
      "Blood pressure and fluid status",
      "Clot symptoms (leg pain/swelling)",
      "Liver function"
    ],
    "importantInvestigations": [
      "Liver function tests",
      "Coagulation if clotting symptoms",
      "Bone density if long-term osteoporosis therapy"
    ]
  },
  "TIGECYCLINE": {
    "halfLife": "~37-50 hours (long; accumulation with repeated dosing)",
    "sideEffects": [
      "Nausea and vomiting",
      "Diarrhea",
      "Pancreatitis (rare)",
      "Photosensitivity",
      "C. difficile diarrhea",
      "Teeth discoloration (children)"
    ],
    "interactions": [
      "Warfarin (INR increase)",
      "Antacids, iron, calcium and magnesium (chelation)",
      "Oral contraceptives (possible reduced efficacy)",
      "Other chelating agents"
    ],
    "monitor": [
      "GI tolerance",
      "Liver function and lipase",
      "CBC",
      "Photosensitivity/skin reactions"
    ],
    "importantInvestigations": [
      "Liver function tests",
      "Lipase if abdominal pain",
      "CBC"
    ]
  },
  "TIOTROPIUM BROMIDE": {
    "halfLife": "~27 hours (terminal; long lung residence)",
    "sideEffects": [
      "Dry mouth",
      "Constipation",
      "Urinary retention",
      "Blurred vision/acute narrow-angle glaucoma risk",
      "Tachycardia"
    ],
    "interactions": [
      "Other anticholinergics/antihistamines (additive anticholinergic effects)",
      "MAOIs/antidepressants (additive anticholinergic)",
      "Other bronchodilators (additive tachycardia)"
    ],
    "monitor": [
      "Dry mouth and tolerance",
      "Urinary/GI symptoms",
      "Vision/eye pain"
    ],
    "importantInvestigations": [
      "Urinary retention assessment",
      "None routine"
    ]
  },
  "TRIAMCINOLONE": {
    "halfLife": "~1-2 hours plasma (biological effect ~15-36 hours)",
    "sideEffects": [
      "Hyperglycemia",
      "Hypertension/fluid retention",
      "Infection",
      "Local injection-site pain/atrophy",
      "Skin atrophy (topical)"
    ],
    "interactions": [
      "NSAIDs/aspirin (GI bleeding)",
      "Live vaccines (infection risk)",
      "CYP3A4 inhibitors (raised steroid levels)",
      "Diuretics (hypokalemia)"
    ],
    "monitor": [
      "Blood glucose",
      "Blood pressure/fluid status",
      "Infection signs",
      "Injection site/joint or skin atrophy"
    ],
    "importantInvestigations": [
      "Blood glucose",
      "Blood pressure",
      "Liver function if prolonged high dose"
    ]
  },
  "TROSPIUM CHLORIDE": {
    "halfLife": "~1-2 days (long-acting anticholinergic/LAMA)",
    "sideEffects": [
      "Dry mouth",
      "Constipation",
      "Urinary retention",
      "Blurred vision",
      "Tachycardia"
    ],
    "interactions": [
      "Other anticholinergics/antihistamines (additive anticholinergic effects)",
      "Drugs causing urinary retention (additive)",
      "MAOIs/antidepressants (additive anticholinergic)"
    ],
    "monitor": [
      "Dry mouth and tolerance",
      "Urinary/GI symptoms",
      "Vision/eye pain"
    ],
    "importantInvestigations": [
      "Urinary retention assessment",
      "None routine"
    ]
  },
  "VINCRISTINE": {
    "halfLife": "Triphasic: ~5 minutes, ~2.3 hours, terminal ~85 hours (range 19-155)",
    "sideEffects": [
      "Peripheral neuropathy",
      "Constipation/ileus",
      "Bone marrow suppression",
      "Alopecia",
      "Extravasation tissue damage",
      "Nausea"
    ],
    "interactions": [
      "CYP3A4 inhibitors/inducers (altered levels)",
      "Other neurotoxic/emetogenic drugs (additive)",
      "Neuromuscular blockers (potentiation)"
    ],
    "monitor": [
      "Peripheral neuropathy/sensory function",
      "Bone marrow counts",
      "Constipation/bowel function",
      "Extravasation at infusion site"
    ],
    "importantInvestigations": [
      "CBC/differential",
      "Liver function (clearance)",
      "Neurological assessment"
    ]
  },
  "VITAMIN C + VITAMIN D3 + ZINC": {
    "halfLife": "Vitamin C ~2 hours; vitamin D3 stored (25-OH weeks); zinc ~hours",
    "sideEffects": [
      "GI upset/nausea",
      "Constipation (zinc)",
      "Headache",
      "Metallic taste",
      "Rare kidney stones (high-dose vitamin C)"
    ],
    "interactions": [
      "Iron (vitamin C increases absorption)",
      "Quinolones/tetracyclines/levothyroxine (zinc chelation)",
      "Thiazides (hypercalcemia with vitamin D)"
    ],
    "monitor": [
      "GI tolerance/constipation",
      "Serum vitamin D/zinc if long-term high dose",
      "Copper status if long-term zinc"
    ],
    "importantInvestigations": [
      "25-OH vitamin D and serum zinc if long-term high dose",
      "Copper status with prolonged zinc",
      "None routine otherwise"
    ]
  },
  "VITAMINS + IRON": {
    "halfLife": "Variable (iron ~hours; vitamins stored)",
    "sideEffects": [
      "Constipation",
      "Nausea/abdominal pain",
      "Dark/black stools",
      "Iron overload if excess",
      "GI irritation"
    ],
    "interactions": [
      "Levothyroxine, quinolones and tetracyclines (reduced iron absorption)",
      "PPIs/antacids (reduced iron absorption)",
      "Vitamin C (increases iron absorption)"
    ],
    "monitor": [
      "GI tolerance/constipation",
      "Iron studies",
      "Liver function if chronic high dose"
    ],
    "importantInvestigations": [
      "Ferritin/serum iron/TIBC",
      "Liver function if chronic high dose",
      "Hemoglobin/CBC"
    ]
  },
  "WEIGHT LOSS": {
    "halfLife": "Varies by agent (e.g., stimulants hours; orlistat not absorbed; GLP-1 agents days)",
    "sideEffects": [
      "Palpitations and increased blood pressure",
      "Insomnia and anxiety",
      "Dry mouth and constipation",
      "GI upset/diarrhea",
      "Dizziness"
    ],
    "interactions": [
      "CNS stimulants/other weight-loss agents (additive cardiovascular effects)",
      "MAOIs (hypertensive crisis)",
      "Warfarin/other narrow-therapeutic-index drugs (altered levels)"
    ],
    "monitor": [
      "Blood pressure and heart rate",
      "Weight and waist",
      "GI tolerance",
      "Mood/sleep"
    ],
    "importantInvestigations": [
      "Baseline lipids/glucose and ECG if palpitations",
      "Drug level/toxicity if overdose suspected"
    ]
  },
  "WHITENING TOPICALS": {
    "halfLife": "Varies by active (hydroquinone hours; retinoids days; kojic acid not well characterized)",
    "sideEffects": [
      "Irritation/burning",
      "Redness and dryness",
      "Ochronosis (hydroquinone, long-term)",
      "Post-inflammatory hyperpigmentation",
      "Photosensitivity"
    ],
    "interactions": [
      "Retinoids/acids (additive irritation)",
      "Other skin-lightening or astringent products (irritation)",
      "Sun exposure (photosensitivity/pigment change)"
    ],
    "monitor": [
      "Skin irritation/tolerability",
      "Pigment change and staining",
      "Sun protection adherence"
    ],
    "importantInvestigations": [
      "Skin assessment/pigment evaluation",
      "None routine"
    ]
  },
  "ZALEPLON": {
    "halfLife": "~1 hour (0.8-1.2)",
    "sideEffects": [
      "Daytime somnolence",
      "Dizziness",
      "Headache",
      "Nausea",
      "Complex sleep behaviors",
      "Next-day impairment"
    ],
    "interactions": [
      "Alcohol and other CNS depressants (additive sedation)",
      "Strong CYP3A4 inhibitors (raised levels)",
      "CYP3A4 inducers (reduced effect)"
    ],
    "monitor": [
      "Daytime alertness/coordination and driving",
      "Complex sleep behaviors",
      "Sleep quality/dose"
    ],
    "importantInvestigations": [
      "None routine",
      "Sleep diary/assessment if insomnia persists"
    ]
  },
  "ZINC OXIDE + BENZYL ALCOHOL + BENZYL BENZOATE + BENZYL CINNAMATE + LANOLIN": {
    "halfLife": "Not applicable (topical sunscreen/barrier)",
    "sideEffects": [
      "Stinging/irritation",
      "Contact dermatitis (lanolin/benzyl allergens)",
      "Rare acneiform eruption",
      "Dryness"
    ],
    "interactions": [
      "Other topical products (irritation/occlusion)",
      "Sunscreens/filters may be diluted or removed by rubbing",
      "None systemic"
    ],
    "monitor": [
      "Skin irritation and allergy",
      "Protection coverage/reapplication"
    ],
    "importantInvestigations": [
      "None routine",
      "Patch test if allergic history"
    ]
  },
  "DILL OIL + SODIUM BICARBONATE": {
    "halfLife": "Not established; sodium bicarbonate acts within minutes and dill oil constituents are short-lived",
    "sideEffects": [
      "Bloating or flatulence",
      "Heartburn or acid rebound",
      "Sodium load in hypertension or heart failure",
      "Rare allergic reaction"
    ],
    "interactions": [
      "Antacid effect reduces absorption of some medicines such as tetracyclines, quinolones and iron",
      "May alter absorption of enteric-coated drugs",
      "Caution with other sodium-containing products"
    ],
    "monitor": [
      "Sodium intake and fluid status",
      "Reflux or heartburn symptoms",
      "Dose timing relative to other medicines"
    ],
    "importantInvestigations": [
      "None routine",
      "Serum sodium if high intake or oedema"
    ]
  },
  "DIMETINDENE MALEATE": {
    "halfLife": "Approximately 12-24 h (hepatic metabolism)",
    "sideEffects": [
      "Sedation or drowsiness",
      "Dry mouth",
      "Blurred vision",
      "Urinary retention or constipation",
      "Dizziness"
    ],
    "interactions": [
      "Alcohol and other CNS depressants",
      "Anticholinergics such as other antihistamines or tricyclic antidepressants",
      "MAOIs may prolong effects"
    ],
    "monitor": [
      "Sedation and anticholinergic effects",
      "Urinary retention in older men",
      "Driving or operating machinery"
    ],
    "importantInvestigations": [
      "None routine",
      "ECG if overdose or arrhythmia"
    ]
  },
  "DOXYLAMINE SUCCINATE + PYRIDOXINE HCL(VITAMIN B6)": {
    "halfLife": "Doxylamine approximately 12-24 h; pyridoxine short-acting (hours)",
    "sideEffects": [
      "Drowsiness",
      "Dry mouth",
      "Constipation",
      "Headache",
      "Dizziness"
    ],
    "interactions": [
      "CNS depressants and alcohol",
      "Other sedating antihistamines",
      "Pyridoxine may reduce levodopa efficacy"
    ],
    "monitor": [
      "Sedation",
      "Morning-sickness severity",
      "Weight and fluid balance"
    ],
    "importantInvestigations": [
      "None routine",
      "Urine pregnancy test if indicated"
    ]
  },
  "DRINKS": {
    "halfLife": "Not applicable (non-pharmacological beverage entry)",
    "sideEffects": [
      "Excess sugar or calories and weight gain",
      "Dental caries",
      "Caffeine insomnia or palpitations",
      "Alcohol sedation and liver risk"
    ],
    "interactions": [
      "Caffeine with stimulants or some medicines",
      "Alcohol with CNS depressants",
      "Sugar load with diabetes therapy"
    ],
    "monitor": [
      "Sugar, caffeine and alcohol content",
      "Hydration",
      "Glucose control if diabetic"
    ],
    "importantInvestigations": [
      "Blood glucose if diabetes",
      "Liver function with chronic alcohol use"
    ]
  },
  "DROTAVERINE": {
    "halfLife": "Approximately 4-6 h (hepatic metabolism)",
    "sideEffects": [
      "Dizziness",
      "Dry mouth",
      "Nausea",
      "Constipation",
      "Palpitations or headache"
    ],
    "interactions": [
      "Anticholinergics and other antispasmodics",
      "CNS depressants",
      "May potentiate other vasoactive drugs"
    ],
    "monitor": [
      "Dizziness and sedation",
      "Heart rate and blood pressure if palpitations",
      "GI tolerance"
    ],
    "importantInvestigations": [
      "None routine",
      "ECG if palpitations or arrhythmia"
    ]
  },
  "ECHINACEA DRY EXTRACT": {
    "halfLife": "Not established (short-lived botanical constituents)",
    "sideEffects": [
      "GI upset",
      "Rash or dermatitis",
      "Dizziness",
      "Rare anaphylaxis"
    ],
    "interactions": [
      "Immunosuppressants",
      "CYP-modulating medicines (theoretical)",
      "Caution in autoimmune disease"
    ],
    "monitor": [
      "Allergy or hypersensitivity",
      "Immune status",
      "GI tolerance"
    ],
    "importantInvestigations": [
      "None routine",
      "Allergy testing if reaction"
    ]
  },
  "ECHINACEA PURPUREA EXTRACT": {
    "halfLife": "Not established (short-lived botanical constituents)",
    "sideEffects": [
      "GI upset",
      "Rash or dermatitis",
      "Dizziness",
      "Rare anaphylaxis",
      "Headache"
    ],
    "interactions": [
      "Immunosuppressants",
      "CYP-modulating medicines (theoretical)",
      "Caution in autoimmune disease"
    ],
    "monitor": [
      "Allergy or hypersensitivity",
      "Immune status",
      "GI tolerance"
    ],
    "importantInvestigations": [
      "None routine",
      "Allergy testing if reaction"
    ]
  },
  "EDOXABAN": {
    "halfLife": "Approximately 10-14 h",
    "sideEffects": [
      "Bleeding or bruising",
      "Anaemia",
      "Nausea",
      "Dizziness",
      "Rare hepatic injury"
    ],
    "interactions": [
      "Strong P-gp and CYP3A4 inhibitors such as ketoconazole or ritonavir",
      "Strong inducers such as rifampin or carbamazepine",
      "NSAIDs or anticoagulants increase bleeding risk"
    ],
    "monitor": [
      "Bleeding signs",
      "Haemoglobin",
      "Renal function or creatinine clearance"
    ],
    "importantInvestigations": [
      "CBC",
      "Creatinine and eGFR",
      "Stool occult blood if GI bleeding"
    ]
  },
  "ERYTHROMYCIN + TRIMETHOPRIM": {
    "halfLife": "Erythromycin approximately 1-2 h; trimethoprim approximately 8-12 h",
    "sideEffects": [
      "Nausea or diarrhoea",
      "Rash",
      "QT prolongation or arrhythmia",
      "Hyperkalaemia",
      "Crystalluria",
      "Vomiting"
    ],
    "interactions": [
      "Warfarin",
      "Statins or fibrates because of QT and myopathy risk",
      "Methotrexate",
      "QT-prolonging drugs"
    ],
    "monitor": [
      "Renal function and potassium",
      "CBC",
      "ECG if risk factors"
    ],
    "importantInvestigations": [
      "Serum creatinine",
      "Electrolytes including potassium",
      "LFT if prolonged"
    ]
  },
  "ERYTHROPOIETIN-BETA": {
    "halfLife": "Approximately 16-24 h (IV or SC)",
    "sideEffects": [
      "Hypertension",
      "Thrombotic events",
      "Headache",
      "Injection-site reactions",
      "Flu-like symptoms"
    ],
    "interactions": [
      "ACE inhibitors or other antihypertensives because of blood pressure",
      "Anticoagulants or antiplatelets",
      "Other erythropoietins"
    ],
    "monitor": [
      "Haemoglobin and haematocrit",
      "Blood pressure",
      "Iron status"
    ],
    "importantInvestigations": [
      "CBC",
      "Ferritin and transferrin saturation",
      "Creatinine"
    ]
  },
  "ESLICARBAZEPINE": {
    "halfLife": "Active metabolite approximately 10-20 h; parent shorter",
    "sideEffects": [
      "Dizziness or somnolence",
      "Headache",
      "Nausea",
      "Hyponatraemia",
      "Rash"
    ],
    "interactions": [
      "CYP3A4 inducers or inhibitors",
      "Other antiseizure medicines",
      "Hormonal contraceptives because efficacy may be reduced"
    ],
    "monitor": [
      "Sodium for hyponatraemia",
      "Sedation and coordination",
      "Seizure control"
    ],
    "importantInvestigations": [
      "Serum sodium",
      "LFT and CBC",
      "AED levels if available"
    ]
  },
  "ESTRADIOL": {
    "halfLife": "Approximately 1-2 h oral; longer with transdermal route",
    "sideEffects": [
      "Nausea",
      "Breast tenderness",
      "Headache",
      "Vaginal bleeding or discharge",
      "Venous thromboembolism risk"
    ],
    "interactions": [
      "CYP3A4 inducers such as rifampin or anticonvulsants",
      "Anticoagulants",
      "Thyroid hormones or other HRT"
    ],
    "monitor": [
      "Blood pressure",
      "Venous thromboembolism symptoms",
      "Bleeding pattern"
    ],
    "importantInvestigations": [
      "Blood pressure",
      "Coagulation if indicated",
      "Liver function"
    ]
  },
  "ETHINYL ESTRADIOL + NORGESTIMATE": {
    "halfLife": "Approximately 24 h (ethinyl estradiol; progestin metabolites similar)",
    "sideEffects": [
      "Nausea",
      "Breast tenderness",
      "Breakthrough bleeding",
      "Headache",
      "Venous thromboembolism risk"
    ],
    "interactions": [
      "CYP3A4 inducers such as rifampin, carbamazepine or St John's wort",
      "Lamotrigine",
      "Other hepatotoxic drugs"
    ],
    "monitor": [
      "Blood pressure",
      "Venous thromboembolism symptoms",
      "Bleeding or irregular menses"
    ],
    "importantInvestigations": [
      "Blood pressure",
      "Pregnancy test if pills missed or late period",
      "Lipids and liver function if long-term"
    ]
  },
  "FOLIC ACID + VITAMIN B6 + VITAMIN B12": {
    "halfLife": "Folate and vitamin B6 act within hours; vitamin B12 has long hepatic stores",
    "sideEffects": [
      "Nausea or GI upset",
      "Skin reactions",
      "Vitamin B6 neuropathy at high doses",
      "Acne",
      "Headache"
    ],
    "interactions": [
      "Folate may mask vitamin B12 deficiency",
      "Phenytoin or levodopa, since B6 reduces levodopa effect",
      "Methotrexate"
    ],
    "monitor": [
      "CBC",
      "Vitamin B12 and folate levels",
      "Homocysteine if indicated"
    ],
    "importantInvestigations": [
      "CBC",
      "Serum B12 and folate",
      "Homocysteine"
    ]
  },
  "GINSENG": {
    "halfLife": "Not established (ginsenoids are short-lived)",
    "sideEffects": [
      "Insomnia",
      "Headache",
      "GI upset",
      "Nervousness",
      "Hypertension"
    ],
    "interactions": [
      "Warfarin or anticoagulants",
      "Antihypertensives",
      "Diabetes medicines"
    ],
    "monitor": [
      "Blood pressure",
      "Glucose",
      "Insomnia or irritability"
    ],
    "importantInvestigations": [
      "Blood pressure",
      "Glucose or HbA1c if diabetic"
    ]
  },
  "GIT DISTURBANCES": {
    "halfLife": "Not applicable (symptom or condition entry)",
    "sideEffects": [
      "Nausea or vomiting",
      "Diarrhoea",
      "Abdominal pain",
      "Constipation",
      "Dyspepsia",
      "Heartburn"
    ],
    "interactions": [
      "NSAIDs, antibiotics or alcohol may aggravate symptoms",
      "Anticholinergics may worsen constipation",
      "Dehydration can worsen with vomiting or diarrhoea"
    ],
    "monitor": [
      "Hydration",
      "Stool pattern and vomiting",
      "Red flags such as blood, fever or severe pain"
    ],
    "importantInvestigations": [
      "Stool culture or microscopy if infective",
      "FBC if systemic",
      "LFT if liver-related"
    ]
  },
  "GLUCOSAMINE + CHONDROITIN + MSM + GINKO": {
    "halfLife": "Not established (dietary supplement)",
    "sideEffects": [
      "GI upset or nausea",
      "Diarrhoea",
      "Headache",
      "Rash",
      "Possible hyperglycaemia"
    ],
    "interactions": [
      "Warfarin or ginkgo bleeding risk",
      "Diabetes medicines",
      "Anticoagulants"
    ],
    "monitor": [
      "Glucose control",
      "INR if on warfarin",
      "GI tolerance"
    ],
    "importantInvestigations": [
      "None routine",
      "INR if anticoagulated"
    ]
  },
  "GLUCOSAMINE + GINKO BILOBA LEAF EXTRACT": {
    "halfLife": "Not established (dietary supplement)",
    "sideEffects": [
      "GI upset or nausea",
      "Diarrhoea",
      "Headache",
      "Rash",
      "Possible hyperglycaemia"
    ],
    "interactions": [
      "Warfarin or ginkgo bleeding risk",
      "Diabetes medicines",
      "Anticoagulants"
    ],
    "monitor": [
      "Glucose control",
      "INR if on warfarin",
      "GI tolerance"
    ],
    "importantInvestigations": [
      "None routine",
      "INR if anticoagulated"
    ]
  },
  "GUAIFENESIN + OXOMEMAZINE + PARACETAMOL(ACETAMINOPHEN) + SODIUM BENZOATE": {
    "halfLife": "Paracetamol approximately 2-3 h; guaifenesin approximately 2 h; oxomemazine longer as a sedating antihistamine",
    "sideEffects": [
      "Drowsiness or sedation",
      "Dry mouth",
      "Nausea or constipation",
      "Dizziness",
      "Paracetamol hepatotoxicity in overdose"
    ],
    "interactions": [
      "Other paracetamol products, so total daily dose must be limited",
      "CNS depressants and alcohol",
      "Anticoagulants with high-dose paracetamol",
      "Anticholinergics may add dry mouth and urinary retention"
    ],
    "monitor": [
      "Sedation",
      "Total daily paracetamol intake below 4 g",
      "Liver symptoms"
    ],
    "importantInvestigations": [
      "None routine",
      "LFT if overdose or liver concern"
    ]
  },
  "GUAIFENESIN + PARACETAMOL(ACETAMINOPHEN) + PHENYLEPHERINE": {
    "halfLife": "Paracetamol approximately 2-3 h; guaifenesin approximately 2 h; phenylephrine approximately 2-3 h",
    "sideEffects": [
      "Palpitations or tachycardia",
      "Raised blood pressure",
      "Nervousness or insomnia",
      "Nausea",
      "Paracetamol hepatotoxicity in overdose"
    ],
    "interactions": [
      "MAOIs",
      "Other sympathomimetics",
      "Antihypertensives because effect may be reduced",
      "Other paracetamol products"
    ],
    "monitor": [
      "Blood pressure and heart rate",
      "Total daily paracetamol intake",
      "CNS stimulation"
    ],
    "importantInvestigations": [
      "Blood pressure",
      "None routine; LFT if overdose"
    ]
  },
  "GUAVA LEAVES + TILIA FLOWER + FENNEL OIL": {
    "halfLife": "Not established (botanical preparation)",
    "sideEffects": [
      "GI upset or nausea",
      "Allergic rash",
      "Contact dermatitis from fennel oil",
      "Heartburn"
    ],
    "interactions": [
      "Anticoagulants (theoretical)",
      "Sedatives (theoretical)",
      "None major commonly documented"
    ],
    "monitor": [
      "GI symptoms",
      "Allergy or skin reaction",
      "Heartburn"
    ],
    "importantInvestigations": [
      "None routine",
      "Allergy testing if rash"
    ]
  },
  "HAEMORRHOIDS": {
    "halfLife": "Not applicable (condition entry)",
    "sideEffects": [
      "Pain or itching",
      "Bleeding",
      "Swelling or thrombosis",
      "Strangulation (rare)",
      "Secondary infection"
    ],
    "interactions": [
      "NSAIDs or anticoagulants worsen bleeding",
      "Constipating drugs worsen symptoms",
      "No specific drug interaction"
    ],
    "monitor": [
      "Bleeding and pain",
      "Thrombosed or changing haemorrhoid",
      "Hydration and fibre intake"
    ],
    "importantInvestigations": [
      "Digital rectal examination and anoscopy",
      "FBC if significant bleeding",
      "Colonoscopy if indicated"
    ]
  },
  "HYALURONAN SODIUM SALT": {
    "halfLife": "Ocular use is short; intra-articular residence approximately 1-2 days",
    "sideEffects": [
      "Injection-site pain or swelling",
      "Blurred vision with ophthalmic use",
      "Rare infection or septic arthritis",
      "Allergic reaction",
      "Joint stiffness"
    ],
    "interactions": [
      "Anticoagulants or antiplatelets increase bleeding at injection site",
      "Other injectables",
      "None major commonly documented"
    ],
    "monitor": [
      "Joint swelling and pain",
      "Signs of infection",
      "Eye symptoms if topical"
    ],
    "importantInvestigations": [
      "None routine",
      "Joint aspiration if infection suspected"
    ]
  },
  "HYDROCHLOROTHIAZIDE + LISINOPRIL": {
    "halfLife": "Hydrochlorothiazide approximately 6-15 h; lisinopril approximately 12 h with longer effect",
    "sideEffects": [
      "Dizziness or hypotension",
      "Hyperkalaemia with lisinopril",
      "Hypokalaemia, hyponatraemia or hypercalcaemia with hydrochlorothiazide",
      "Cough",
      "Angioedema",
      "Headache"
    ],
    "interactions": [
      "NSAIDs",
      "Potassium supplements or potassium-sparing diuretics",
      "Lithium",
      "Aliskiren or other RAAS blockers"
    ],
    "monitor": [
      "Blood pressure",
      "Serum potassium and sodium",
      "Renal function or creatinine",
      "Symptoms of angioedema"
    ],
    "importantInvestigations": [
      "Creatinine and eGFR",
      "Electrolytes including potassium, sodium and calcium",
      "Uric acid if gout risk"
    ]
  },
  "IFOSFAMIDE": {
    "halfLife": "Approximately 3-5 h; active metabolites last longer",
    "sideEffects": [
      "Myelosuppression",
      "Nephrotoxicity",
      "Haemorrhagic cystitis",
      "Nausea or vomiting",
      "Neurotoxicity or SIADH",
      "Alopecia"
    ],
    "interactions": [
      "Mesna as a cystoprotectant",
      "Other nephrotoxic or cytotoxic drugs",
      "Probenecid may raise levels"
    ],
    "monitor": [
      "CBC",
      "Urine output and urine pH",
      "Renal function",
      "Neuro symptoms"
    ],
    "importantInvestigations": [
      "CBC",
      "Creatinine and BUN",
      "Urinalysis and electrolytes including sodium and potassium"
    ]
  },
  "INTERFERON ALFA-2B": {
    "halfLife": "Approximately 2-3 h (short-lived)",
    "sideEffects": [
      "Flu-like symptoms",
      "Fatigue",
      "Depression",
      "Neutropenia",
      "Thyroid dysfunction",
      "Hepatotoxicity"
    ],
    "interactions": [
      "Other immunosuppressants",
      "Ribavirin in some combinations",
      "Telaprevir or boceprevir because of CYP effects"
    ],
    "monitor": [
      "CBC",
      "Liver function",
      "TSH or thyroid tests",
      "Mood and suicidality"
    ],
    "importantInvestigations": [
      "CBC",
      "Liver function",
      "TSH and renal function"
    ]
  },
  "IODIXANOL": {
    "halfLife": "Approximately 2-3 h (renal excretion)",
    "sideEffects": [
      "Contrast-induced nephropathy",
      "Allergic reaction",
      "Nausea or headache",
      "Extravasation",
      "Metallic taste"
    ],
    "interactions": [
      "Metformin because of lactic acidosis risk",
      "Other nephrotoxic drugs",
      "NSAIDs"
    ],
    "monitor": [
      "Renal function",
      "Hydration",
      "Allergic reaction"
    ],
    "importantInvestigations": [
      "Creatinine and eGFR",
      "Urinalysis if needed"
    ]
  },
  "IOHEXOL": {
    "halfLife": "Approximately 2 h (renal excretion)",
    "sideEffects": [
      "Contrast-induced nephropathy",
      "Allergic reaction",
      "Nausea or headache",
      "Extravasation",
      "Metallic taste"
    ],
    "interactions": [
      "Metformin because of lactic acidosis risk",
      "Other nephrotoxic drugs",
      "NSAIDs"
    ],
    "monitor": [
      "Renal function",
      "Hydration",
      "Allergic reaction"
    ],
    "importantInvestigations": [
      "Creatinine and eGFR",
      "Urinalysis if needed"
    ]
  },
  "IOVERSOL": {
    "halfLife": "Approximately 1.5-2 h (renal excretion)",
    "sideEffects": [
      "Contrast-induced nephropathy",
      "Allergic reaction",
      "Nausea or headache",
      "Extravasation",
      "Metallic taste"
    ],
    "interactions": [
      "Metformin because of lactic acidosis risk",
      "Other nephrotoxic drugs",
      "NSAIDs"
    ],
    "monitor": [
      "Renal function",
      "Hydration",
      "Allergic reaction"
    ],
    "importantInvestigations": [
      "Creatinine and eGFR",
      "Urinalysis if needed"
    ]
  },
  "IRON + FOLIC ACID + VITAMIN B6 + VITAMIN B12": {
    "halfLife": "Iron approximately 6-8 h with long-term stores; vitamins short-lived",
    "sideEffects": [
      "Constipation",
      "Nausea or abdominal pain",
      "Dark stools",
      "Diarrhoea",
      "Iron overdose toxicity",
      "Allergic reaction"
    ],
    "interactions": [
      "Tetracyclines, quinolones or levothyroxine reduce absorption",
      "Antacids or PPIs reduce iron absorption",
      "Vitamin C increases iron absorption",
      "Other iron products add to load"
    ],
    "monitor": [
      "Haemoglobin and ferritin",
      "GI tolerance",
      "Constipation"
    ],
    "importantInvestigations": [
      "CBC",
      "Ferritin and iron studies",
      "Vitamin B12 and folate"
    ]
  },
  "IRON + VITAMIN C + FOLIC ACID + VITAMIN B12": {
    "halfLife": "Iron approximately 6-8 h with long-term stores; vitamin C and vitamins short-lived",
    "sideEffects": [
      "Constipation",
      "Nausea or abdominal pain",
      "Dark stools",
      "Diarrhoea",
      "Iron overdose toxicity",
      "Allergic reaction"
    ],
    "interactions": [
      "Tetracyclines, quinolones or levothyroxine reduce absorption",
      "Antacids or PPIs reduce iron absorption",
      "Vitamin C increases iron absorption",
      "Other iron products add to load"
    ],
    "monitor": [
      "Haemoglobin and ferritin",
      "GI tolerance",
      "Constipation"
    ],
    "importantInvestigations": [
      "CBC",
      "Ferritin and iron studies",
      "Vitamin B12 and folate"
    ]
  },
  "ISOMALT + SUCRALOSE": {
    "halfLife": "Not applicable (non-absorbed or short-lived sweetener)",
    "sideEffects": [
      "Bloating",
      "Diarrhoea or laxative effect",
      "Abdominal pain",
      "Flatulence"
    ],
    "interactions": [
      "None significant",
      "May affect glycaemia minimally"
    ],
    "monitor": [
      "GI tolerance",
      "Glycaemia if diabetic"
    ],
    "importantInvestigations": [
      "None routine"
    ]
  },
  "LACTOBACILLUS REUTERI": {
    "halfLife": "Not applicable (transient probiotic)",
    "sideEffects": [
      "Gas or bloating",
      "Mild GI upset",
      "Rare bacteraemia in immunocompromised patients",
      "Allergic reaction"
    ],
    "interactions": [
      "Antibiotics, so separate dosing",
      "Immunosuppressants caution",
      "None major commonly documented"
    ],
    "monitor": [
      "GI tolerance",
      "Immunocompromise"
    ],
    "importantInvestigations": [
      "None routine"
    ]
  },
  "LACTOFERRIN + VITAMIN C": {
    "halfLife": "Not established (protein); vitamin C short-lived",
    "sideEffects": [
      "GI upset or constipation",
      "Nausea",
      "Rare allergy",
      "Dark stools"
    ],
    "interactions": [
      "Iron supplements add to iron load",
      "Antacids reduce absorption",
      "Some antibiotics (theoretical)"
    ],
    "monitor": [
      "Iron status",
      "GI tolerance"
    ],
    "importantInvestigations": [
      "Ferritin",
      "CBC"
    ]
  },
  "LATANOPROST": {
    "halfLife": "Approximately 15-30 min; ocular effect prolonged",
    "sideEffects": [
      "Conjunctival redness",
      "Iris or eyelid pigmentation",
      "Eyelash growth",
      "Periocular skin darkening",
      "Irritation or headache"
    ],
    "interactions": [
      "Other topical glaucoma medicines",
      "Contact lenses should be removed per label",
      "None major commonly documented"
    ],
    "monitor": [
      "Intraocular pressure",
      "Slit-lamp or eye exam",
      "Iris colour change"
    ],
    "importantInvestigations": [
      "Intraocular pressure measurement",
      "Slit-lamp examination",
      "Visual field if glaucoma"
    ]
  },
  "LEVAMISOLE": {
    "halfLife": "Approximately 4-6 h",
    "sideEffects": [
      "Rash",
      "Neutropenia or agranulocytosis",
      "Fever",
      "Nausea",
      "Lymphadenopathy or vasculitis"
    ],
    "interactions": [
      "Warfarin may raise INR",
      "Immunosuppressants",
      "Other marrow-suppressing drugs"
    ],
    "monitor": [
      "CBC with neutrophils",
      "Rash and fever",
      "Lymph nodes"
    ],
    "importantInvestigations": [
      "CBC and differential",
      "Liver function",
      "Urinalysis if haematuria"
    ]
  },
  "LORATADINE + PSEUDOEPHEDRINE": {
    "halfLife": "Loratadine approximately 8-28 h with active metabolite; pseudoephedrine approximately 4-6 h",
    "sideEffects": [
      "Drowsiness, less than sedating antihistamines",
      "Dry mouth",
      "Palpitations or tremor",
      "Insomnia",
      "Raised blood pressure"
    ],
    "interactions": [
      "MAOIs",
      "Beta blockers or other antihypertensives",
      "Other sympathomimetics",
      "CNS depressants"
    ],
    "monitor": [
      "Blood pressure and heart rate",
      "Sedation",
      "Urinary retention"
    ],
    "importantInvestigations": [
      "None routine",
      "ECG if palpitations"
    ]
  },
  "LOXOPROFEN": {
    "halfLife": "Approximately 20 h (active metabolite)",
    "sideEffects": [
      "Dyspepsia or GI upset",
      "Nausea or diarrhoea",
      "Headache or dizziness",
      "Rash",
      "GI bleeding",
      "Renal or cardiovascular risk"
    ],
    "interactions": [
      "Anticoagulants or antiplatelets",
      "Other NSAIDs",
      "ACE inhibitors, ARBs or diuretics",
      "Lithium or methotrexate"
    ],
    "monitor": [
      "Blood pressure",
      "GI symptoms and bleeding",
      "Renal function",
      "Fluid retention"
    ],
    "importantInvestigations": [
      "Creatinine and eGFR",
      "FBC and stool occult blood",
      "Liver function"
    ]
  },
  "MAGNESIUM BISGLYCINATE": {
    "halfLife": "Not applicable (supplement; gastric emptying)",
    "sideEffects": [
      "Diarrhoea or abdominal cramps",
      "Nausea",
      "Hypermagnesaemia in renal impairment",
      "Headache"
    ],
    "interactions": [
      "Tetracyclines, quinolones, bisphosphonates or levothyroxine because of chelation",
      "Proton pump inhibitors",
      "None major commonly documented"
    ],
    "monitor": [
      "Renal function",
      "Serum magnesium",
      "GI tolerance"
    ],
    "importantInvestigations": [
      "Serum magnesium",
      "Creatinine",
      "Calcium"
    ]
  },
  "MECOBALAMIN": {
    "halfLife": "Approximately 2-3 h",
    "sideEffects": [
      "Rare rash",
      "Nausea",
      "Headache",
      "Generally well tolerated"
    ],
    "interactions": [
      "No major interactions commonly documented",
      "Chloramphenicol may suppress haematologic response (theoretical)",
      "Other B12 preparations add no benefit"
    ],
    "monitor": [
      "Neurological symptoms",
      "Vitamin B12 levels"
    ],
    "importantInvestigations": [
      "Serum B12",
      "CBC",
      "Methylmalonic acid or homocysteine if equivocal"
    ]
  },
  "MEDROXYPROGESTERONE": {
    "halfLife": "Approximately 24-30 h; injectable depot lasts longer",
    "sideEffects": [
      "Menstrual irregularity or amenorrhoea",
      "Weight gain",
      "Mood changes or acne",
      "Bone density loss with long-term DMPA",
      "Headache"
    ],
    "interactions": [
      "CYP3A4 inducers reduce efficacy",
      "Combined hormonal contraception needs backup or overlap",
      "Other progestins"
    ],
    "monitor": [
      "Bleeding pattern",
      "Weight and blood pressure",
      "Bone density with long-term DMPA"
    ],
    "importantInvestigations": [
      "Pregnancy test if missed or concerned",
      "Bone density if long-term DMPA",
      "Lipids or liver function if indicated"
    ]
  },
  "MENTHOL + CLOVE + MAGNESIUM + EUCALYPTUS + CAMPHOR + OMEGA 3 6 + PEPPERMINT OIL + AVOCADO + ALLANTOIN": {
    "halfLife": "Not applicable (topical multicomponent preparation)",
    "sideEffects": [
      "Skin irritation or burning",
      "Allergic contact dermatitis",
      "Camphor toxicity if ingested or applied in large amounts",
      "Cooling or tingling",
      "Dryness"
    ],
    "interactions": [
      "None significant; avoid occlusive dressings",
      "Do not apply to broken skin or mucous membranes",
      "Keep away from children to prevent ingestion"
    ],
    "monitor": [
      "Skin reaction",
      "Ingestion risk in children"
    ],
    "importantInvestigations": [
      "None routine"
    ]
  },
  "ABEMACICLIB": {
    "halfLife": "13 hours (mean terminal half-life; ~21 hours with food or hepatic impairment)",
    "sideEffects": [
      "Neutropenia",
      "Diarrhea",
      "Fatigue",
      "Nausea",
      "Alopecia",
      "Elevated transaminases",
      "Stomatitis"
    ],
    "interactions": [
      "Strong CYP3A4 inhibitors increase abemaciclib levels",
      "Strong CYP3A4 inducers reduce abemaciclib efficacy",
      "QT-prolonging drugs add arrhythmia risk"
    ],
    "monitor": [
      "Complete blood count",
      "Liver function tests",
      "Diarrhea management",
      "ECG if cardiac risk"
    ],
    "importantInvestigations": [
      "CBC with differential",
      "Liver function tests",
      "ECG"
    ]
  },
  "ACEFYLLINE PIPERAZINE + PHENOBARBITAL": {
    "halfLife": "Phenobarbitol: ~2-5 days; acephylline piperazine: ~2-4 hours",
    "sideEffects": [
      "Sedation",
      "Respiratory depression",
      "Ataxia",
      "Nausea",
      "Hepatotoxicity",
      "Dry mouth"
    ],
    "interactions": [
      "CNS depressants enhance sedation",
      "Enzyme-inducing drugs lower acephylline levels",
      "Phenobarbitol induces CYP enzymes"
    ],
    "monitor": [
      "Sedation level",
      "Respiratory rate",
      "Liver function",
      "Seizure activity"
    ],
    "importantInvestigations": [
      "Liver function tests",
      "Sedation assessment",
      "Respiratory rate"
    ]
  },
  "ACTIVATED CHARCOAL + ANISE + PEPPERMINT": {
    "halfLife": "Activated charcoal: 1-2 hours (enterohepatic recirculation minimal)",
    "sideEffects": [
      "Black stools",
      "Constipation",
      "Abdominal bloating",
      "Nausea",
      "Vomiting"
    ],
    "interactions": [
      "Charcoal adsorbs other medicines and reduces absorption",
      "Anise/peppermint may reduce charcoal efficacy if co-administered"
    ],
    "monitor": [
      "Gastrointestinal symptoms",
      "Hydration status",
      "Stool colour"
    ],
    "importantInvestigations": [
      "Stool examination",
      "Hydration assessment"
    ]
  },
  "ADEFOVIR": {
    "halfLife": "~10 hours (dalfovir; nucleotide analogue)",
    "sideEffects": [
      "Fatigue",
      "Headache",
      "Nausea",
      "Dizziness",
      "Diarrhoea",
      "Elevated creatinine"
    ],
    "interactions": [
      "Coadministration with nephrotoxic agents may increase risk",
      "No major CYP interactions"
    ],
    "monitor": [
      "Serum creatinine",
      "Hepatitis B viral load",
      "Renal function",
      "Liver function"
    ],
    "importantInvestigations": [
      "Creatinine clearance",
      "HBV DNA viral load",
      "Liver function tests"
    ]
  },
  "AESCULIN + CINCHOCAINE + FRAMYCETIN + HYDROCORTISONE": {
    "halfLife": "Aescin: ~5-8 hours; cinchocaine: 1-2 hours; hydrocortisone: 12-36 hours",
    "sideEffects": [
      "Skin irritation",
      "Burning or stinging",
      "Contact dermatitis",
      "Localised itching",
      "Rash"
    ],
    "interactions": [
      "Topical corticosteroids may increase absorption if applied to broken skin",
      "Avoid concurrent topical anaesthetics on same site"
    ],
    "monitor": [
      "Skin reaction",
      "Wound healing",
      "Local irritation"
    ],
    "importantInvestigations": [
      "Skin examination",
      "Patch testing if allergy suspected"
    ]
  },
  "AGAR AGAR EXTRACT": {
    "halfLife": "Dietary fibre: not absorbed; effects via colonic fermentation ~24-48 hours",
    "sideEffects": [
      "Bloating",
      "Abdominal cramps",
      "Gas",
      "Constipation if inadequate fluid",
      "Nausea"
    ],
    "interactions": [
      "May delay absorption of oral medicines if taken together",
      "Adequate fluid intake required"
    ],
    "monitor": [
      "Bowel habit",
      "Hydration",
      "Abdominal symptoms"
    ],
    "importantInvestigations": [
      "Bristol stool scale",
      "Hydration assessment"
    ]
  },
  "ALMOTRIPTAN": {
    "halfLife": "~10-12 hours (mean t1/2 9-12 hours)",
    "sideEffects": [
      "Drowsiness",
      "Fatigue",
      "Nausea",
      "Dizziness",
      "Dry mouth",
      "Chest tightness"
    ],
    "interactions": [
      "Ergotamines and triptans within 24 hours are contraindicated",
      "MAOIs within 14 days",
      "Other serotonergic drugs caution"
    ],
    "monitor": [
      "Headache response",
      "Serotonergic symptoms",
      "Cardiac symptoms"
    ],
    "importantInvestigations": [
      "Blood pressure",
      "Cardiac examination",
      "Serum serotonin syndrome review"
    ]
  },
  "ALPROSTADIL": {
    "halfLife": "~0.5-1 hour (intravenous), very short half-life",
    "sideEffects": [
      "Flushing",
      "Headache",
      "Nausea",
      "Hypotension",
      "Dizziness",
      "Pain at injection site"
    ],
    "interactions": [
      "Antihypertensives may potentiate hypotension",
      "PDE5 inhibitors caution with hypotension risk",
      "Other vasodilators additive"
    ],
    "monitor": [
      "Blood pressure",
      "Heart rate",
      "Perfusion signs",
      "Dosing interval"
    ],
    "importantInvestigations": [
      "Blood pressure monitoring",
      "ECG if chest pain"
    ]
  },
  "ALUM ROCK, VITAMIN E, ALOE VERA, GINGER, SOYBEAN, VITAMIN C, LUMISKIN, TEFLOSE, LACTIC ACID, SODIUM LACTATE, VITAMIN B3 & PROPOLIS": {
    "halfLife": "Not applicable (topical cosmetic blend; vitamin E/lactic acid/sodium lactate short topical residence)",
    "sideEffects": [
      "Skin irritation",
      "Stinging",
      "Dryness",
      "Redness",
      "Allergic contact dermatitis"
    ],
    "interactions": [
      "Retinoids or acids may increase irritation",
      "Sun exposure increases photosensitivity"
    ],
    "monitor": [
      "Skin tolerance",
      "Irritation signs",
      "Moisture balance"
    ],
    "importantInvestigations": [
      "Skin assessment",
      "Patch testing if sensitivity"
    ]
  },
  "ALUMINIUM CHLORIDE + CALCIUM HYDROXIDE + MENTHOL": {
    "halfLife": "Topical: not meaningfully systemic; aluminium salts may accumulate in kidneys",
    "sideEffects": [
      "Stinging",
      "Dryness",
      "Skin irritation",
      "Colour change",
      "Follicular irritation"
    ],
    "interactions": [
      "Avoid on broken skin",
      "Antacids may alter skin pH if applied nearby"
    ],
    "monitor": [
      "Skin irritation",
      "Local tolerance",
      "Renal function if extensive use"
    ],
    "importantInvestigations": [
      "Skin examination",
      "Serum creatinine if large-area use"
    ]
  },
  "AMILORIDE + HYDROCHLOROTHIAZIDE": {
    "halfLife": "Amiloride: ~6-9 hours; hydrochlorothiazide: 6-15 hours",
    "sideEffects": [
      "Hypokalaemia risk with thiazide",
      "Hyperkalaemia with amiloride",
      "Dizziness",
      "Headache",
      "Increased urination",
      "Electrolyte imbalance"
    ],
    "interactions": [
      "Potassium-sparing drugs increase hyperkalaemia",
      "NSAIDs reduce diuretic effect",
      "Lithium toxicity risk"
    ],
    "monitor": [
      "Serum potassium and sodium",
      "Renal function",
      "Blood pressure",
      "Volume status"
    ],
    "importantInvestigations": [
      "Serum electrolytes",
      "Creatinine",
      "Blood pressure"
    ]
  },
  "AMPICILLIN + DICLOXACILLIN": {
    "halfLife": "Ampicillin: ~1-2 hours; dicloxacillin: ~0.5-1.5 hours",
    "sideEffects": [
      "Diarrhoea",
      "Nausea",
      "Rash",
      "Allergic reactions",
      "Candidiasis"
    ],
    "interactions": [
      "Oral contraceptives may be reduced efficacy",
      "Allopurinol increases rash risk",
      "Methotrexate increased toxicity"
    ],
    "monitor": [
      "Allergic reactions",
      "Diarrhoea",
      "Liver function",
      "Renal function"
    ],
    "importantInvestigations": [
      "Full blood count",
      "Liver function tests",
      "Renal function"
    ]
  },
  "ANP® TRICHOLIPIDS, D-PANTHENOL, ULTRA MILD WASHING AGENT": {
    "halfLife": "Not applicable (cleanser/leave-on cosmetic; d-panthenol ~ hours)",
    "sideEffects": [
      "Transient stinging",
      "Dryness",
      "Irritation",
      "Rare contact dermatitis"
    ],
    "interactions": [
      "Avoid mixing with strong actives in same routine"
    ],
    "monitor": [
      "Skin tolerance",
      "Barrier function"
    ],
    "importantInvestigations": [
      "Skin assessment"
    ]
  },
  "ANTI-RHEUMATIC.OSTEOARTHRITIS.ANABOLIC AGENTS": {
    "halfLife": "Variable by anabolic agent; synthetic androgens typically 8-24 hours to days",
    "sideEffects": [
      "Acne",
      "Oily skin",
      "Hirsutism",
      "Gynaecomastia",
      "Suppression of spermatogenesis",
      "Mood changes"
    ],
    "interactions": [
      "Anticoagulants may potentiate effect",
      "Corticosteroids add risk",
      "Hepatic agents caution"
    ],
    "monitor": [
      "Liver function",
      "Hepatic and lipid profile",
      "Blood count",
      "Blood pressure"
    ],
    "importantInvestigations": [
      "Liver function tests",
      "Lipid panel",
      "Haemoglobin and haematocrit"
    ]
  },
  "ANTIFLATULENT": {
    "halfLife": "Not applicable (enzyme/antiflatulent combination; effect transient in gut)",
    "sideEffects": [
      "Bloating",
      "Abdominal discomfort",
      "Nausea",
      "Diarrhoea",
      "Altered bowel habit"
    ],
    "interactions": [
      "May alter absorption of co-administered oral medicines if taken simultaneously"
    ],
    "monitor": [
      "Bloating and gas",
      "Bowel habit"
    ],
    "importantInvestigations": [
      "Bristol stool scale"
    ]
  },
  "AQUA + PARAFFINUM LIQUIDUM + GLYCERIN + PETROLATUM + CETEARYL ALCOHOL + DIMETHICONE + SQUALANE SE + STEARIC ACID + L": {
    "halfLife": "Not applicable (topical emollient/barrier; slow skin penetration)",
    "sideEffects": [
      "Eye stinging",
      "Follicular acne",
      "Irritation",
      "Comedogenic effects in prone skin"
    ],
    "interactions": [
      "Occlusive dressings increase absorption of other topicals"
    ],
    "monitor": [
      "Skin hydration",
      "Irritation",
      "Acneiform eruption"
    ],
    "importantInvestigations": [
      "Skin examination"
    ]
  },
  "ATROPINE SULPHATE + COLCHICINE + PIPERAZINE": {
    "halfLife": "Atropine: ~2-3 hours; colchicine: ~1-3 hours; piperazine: ~15 hours",
    "sideEffects": [
      "Dry mouth",
      "Blurred vision",
      "Urinary retention",
      "Tachycardia",
      "Diarrhoea",
      "Abdominal pain"
    ],
    "interactions": [
      "Other anticholinergics increase anticholinergic effects",
      "Macrolides and antifungals increase colchicine toxicity",
      "NSAIDs and diuretics affect renal clearance"
    ],
    "monitor": [
      "Heart rate",
      "Gut motility",
      "Urinary retention",
      "Salivation"
    ],
    "importantInvestigations": [
      "ECG",
      "Renal function",
      "Liver function"
    ]
  },
  "AZELAIC ACID": {
    "halfLife": "Topical: not systemically absorbed significantly; short residence time",
    "sideEffects": [
      "Stinging",
      "Burning",
      "Dryness",
      "Redness",
      "Hypopigmentation with long use"
    ],
    "interactions": [
      "Avoid concomitant exfoliating acids and retinoids",
      "Sun exposure may increase irritation"
    ],
    "monitor": [
      "Skin tolerance",
      "Irritation",
      "Pigmentation"
    ],
    "importantInvestigations": [
      "Skin examination",
      "Photodermatology assessment if needed"
    ]
  },
  "AZELASTINE": {
    "halfLife": "~25 minutes plasma half-life (ocular/topical; systemic exposure low)",
    "sideEffects": [
      "Sneezing",
      "Bitter taste",
      "Drowsiness",
      "Dry mouth",
      "Headache"
    ],
    "interactions": [
      "Alcohol and CNS depressants increase sedation",
      "Other antihistamines additive"
    ],
    "monitor": [
      "Sedation",
      "Eye irritation",
      "Nasal symptoms"
    ],
    "importantInvestigations": [
      "Symptom review",
      "Ocular examination"
    ]
  },
  "AZELASTINE + FLUTICASONE PROPIONATE": {
    "halfLife": "Azelastine: ~25 minutes; fluticasone propionate: ~1.5-4.6 hours (terminal)",
    "sideEffects": [
      "Nasal irritation",
      "Sneezing",
      "Headache",
      "Drowsiness (azelastine)",
      "Dryness"
    ],
    "interactions": [
      "CNS depressants increase sedation",
      "Concurrent topical/systemic corticosteroids caution"
    ],
    "monitor": [
      "Nasal symptom control",
      "Sedation",
      "Eye irritation"
    ],
    "importantInvestigations": [
      "Symptom review",
      "Nasal examination"
    ]
  },
  "BACITRACIN + NEOMYCIN + POLYMYXIN + PRAMOXINE": {
    "halfLife": "Topical only; minimal systemic absorption (polymyxin potentially in large wounds)",
    "sideEffects": [
      "Skin irritation",
      "Stinging",
      "Allergic contact dermatitis",
      "Localised burning"
    ],
    "interactions": [
      "Avoid concurrent topical anaesthetic overuse",
      "Other topical antibiotics may increase sensitisation"
    ],
    "monitor": [
      "Local reaction",
      "Sensitisation",
      "Wound healing"
    ],
    "importantInvestigations": [
      "Skin examination",
      "Allergy history review"
    ]
  },
  "BACTERIAL LYSATE": {
    "halfLife": "Not applicable (oral immunomodulator; antigen exposure transient)",
    "sideEffects": [
      "Gastrointestinal upset",
      "Nausea",
      "Mild rash",
      "Fever"
    ],
    "interactions": [
      "Live vaccines caution",
      "Immunosuppressants may reduce response"
    ],
    "monitor": [
      "Infection frequency",
      "Tolerance",
      "Rash"
    ],
    "importantInvestigations": [
      "Clinical infection review"
    ]
  },
  "BEEPROPOLIS + FLUORIDE + MENTHOL CRYSTALS": {
    "halfLife": "Topical/oral: fluoride short; propolis variable; menthol rapid",
    "sideEffects": [
      "Mouth irritation",
      "Burning sensation",
      "Allergic reaction",
      "Gum irritation"
    ],
    "interactions": [
      "Fluoride with other fluoride products may exceed intake",
      "Allergenic propolis caution"
    ],
    "monitor": [
      "Oral mucosa",
      "Dental fluorosis risk in children",
      "Irritation"
    ],
    "importantInvestigations": [
      "Oral examination",
      "Allergy history"
    ]
  },
  "BEMPEDOIC ACID": {
    "halfLife": "~5-6 hours (terminal half-life ~5 hours)",
    "sideEffects": [
      "Headache",
      "Abdominal pain",
      "Diarrhoea",
      "Back pain",
      "Muscle spasms",
      "Elevated uric acid"
    ],
    "interactions": [
      "NSAIDs and antihypertensives additive effect",
      "Concurrent lipid-lowering therapy monitoring"
    ],
    "monitor": [
      "Lipid panel",
      "Uric acid",
      "Blood pressure",
      "Tolerability"
    ],
    "importantInvestigations": [
      "Lipid profile",
      "Serum uric acid",
      "Liver function"
    ]
  },
  "BENDAMUSTINE HYDROCHLORIDE": {
    "halfLife": "~35-40 minutes (distribution/terminal; rapidly cleared)",
    "sideEffects": [
      "Myelosuppression",
      "Nausea",
      "Vomiting",
      "Fatigue",
      "Infection risk",
      "Alopecia"
    ],
    "interactions": [
      "Other myelosuppressive agents additive",
      "Live vaccines contraindicated during therapy",
      "Renal impairment increases exposure"
    ],
    "monitor": [
      "Complete blood count",
      "Renal and hepatic function",
      "Infection signs",
      "Infusion site"
    ],
    "importantInvestigations": [
      "CBC with differential",
      "Liver function tests",
      "Renal function"
    ]
  },
  "BENFOTIAMINE + CYANOCOBALAMINE + PYRIDOXINE": {
    "halfLife": "Benfotiamine: ~ hours (thiamine derivatives short); B12: ~6 days (stored); B6: ~2-3 weeks (stored)",
    "sideEffects": [
      "Nausea",
      "Headache",
      "Diarrhoea",
      "Dizziness",
      "Rare hypersensitivity"
    ],
    "interactions": [
      "Levodopa with pyridoxine reduces efficacy",
      "Other B-complex additive effects"
    ],
    "monitor": [
      "Neurological symptoms",
      "Vitamin levels if indicated",
      "Tolerance"
    ],
    "importantInvestigations": [
      "Serum B12 and folate if deficiency suspected"
    ]
  },
  "BENOXINATE": {
    "halfLife": "~20-30 minutes (short-acting local anaesthetic)",
    "sideEffects": [
      "Transient burning",
      "Blurred vision",
      "Mydriasis",
      "Tachycardia",
      "Metallic taste"
    ],
    "interactions": [
      "Other local anaesthetics additive",
      "MAOIs caution",
      "Epinephrine-containing solutions caution"
    ],
    "monitor": [
      "Eye movement and vision",
      "Heart rate",
      "Allergic reaction"
    ],
    "importantInvestigations": [
      "Ophthalmologic examination",
      "Blood pressure"
    ]
  },
  "BENZOCAINE": {
    "halfLife": "~1-2 hours (topical/oral, variable)",
    "sideEffects": [
      "Numbness",
      "Burning",
      "Metallic taste",
      "Allergic reactions",
      "Rare methemoglobinemia"
    ],
    "interactions": [
      "Other local anaesthetics additive",
      "MAOIs caution",
      "Topical products with benzocaine may duplicate"
    ],
    "monitor": [
      "Allergic reactions",
      "Methemoglobinemia signs if large use",
      "Local numbness"
    ],
    "importantInvestigations": [
      "CBC if methemoglobinemia suspected"
    ]
  },
  "BETAMETHASONE + CLOTRIMAZOLE": {
    "halfLife": "Betamethasone: ~12-36 hours (hydrocortisone-like); clotrimazole: ~24 hours",
    "sideEffects": [
      "Local skin irritation",
      "Atrophy with prolonged use",
      "Thinning of skin",
      "Hypersensitivity"
    ],
    "interactions": [
      "Concurrent topical corticosteroids increase systemic absorption",
      "Other topical antifungals caution"
    ],
    "monitor": [
      "Skin atrophy",
      "Local irritation",
      "Infection"
    ],
    "importantInvestigations": [
      "Skin examination"
    ]
  },
  "BETAMETHASONE + GENTAMICIN": {
    "halfLife": "Betamethasone: ~12-36 hours; gentamicin: ~2-3 hours (systemic if absorbed)",
    "sideEffects": [
      "Local irritation",
      "Skin atrophy with prolonged use",
      "Ototoxicity if extensive absorption",
      "Nephrotoxicity risk"
    ],
    "interactions": [
      "Other aminoglycosides additive toxicity",
      "Concurrent nephrotoxic agents caution"
    ],
    "monitor": [
      "Skin tolerance",
      "Renal function if extensive use",
      "Local infection"
    ],
    "importantInvestigations": [
      "Renal function",
      "Skin examination"
    ]
  },
  "BICALUTAMIDE": {
    "halfLife": "~3-5 days (mean terminal half-life ~4-5 days)",
    "sideEffects": [
      "Fatigue",
      "Hot flashes",
      "Nausea",
      "Gynaecomastia",
      "Liver enzyme elevation",
      "Thromboembolic risk"
    ],
    "interactions": [
      "Anticoagulants may increase effect",
      "Hepatic impairment caution",
      "QT-prolonging drugs caution"
    ],
    "monitor": [
      "Liver function",
      "Blood pressure",
      "Deep vein thrombosis signs",
      "PSA response"
    ],
    "importantInvestigations": [
      "Liver function tests",
      "Coagulation review",
      "PSA"
    ]
  },
  "BIMATOPROST": {
    "halfLife": "~1.5-2 hours (ocular; plasma half-life short)",
    "sideEffects": [
      "Eye redness",
      "Iris pigmentation change",
      "Eyelash growth",
      "Periorbital darkening",
      "Headache"
    ],
    "interactions": [
      "Concurrent prostaglandin analogues additive",
      "Other topical ophthalmic products caution"
    ],
    "monitor": [
      "Eye examination",
      "Iris pigmentation",
      "Lash growth"
    ],
    "importantInvestigations": [
      "Ophthalmologic examination"
    ]
  },
  "BLOOD-COAGULATION FACTOR IX": {
    "halfLife": "~18-24 hours (factor IX half-life)",
    "sideEffects": [
      "Injection-site reactions",
      "Anaphylaxis",
      "Thrombosis risk",
      "Headache",
      "Nausea"
    ],
    "interactions": [
      "Other clotting factors additive",
      "Antifibrinolytics caution",
      "Heparin caution if bleeding"
    ],
    "monitor": [
      "Factor IX levels",
      "Bleeding",
      "Thrombosis signs"
    ],
    "importantInvestigations": [
      "Factor IX assay",
      "CBC",
      "Coagulation profile"
    ]
  },
  "BORAX + SODIUM BICARBONATE + SODIUM CHLORIDE": {
    "halfLife": "Borax: short; sodium bicarbonate: minutes to hours; sodium chloride: variable",
    "sideEffects": [
      "Irritation",
      "Alkalosis if excessive",
      "Nausea",
      "Electrolyte imbalance"
    ],
    "interactions": [
      "Other alkali agents additive",
      "Sodium-restricted diets caution"
    ],
    "monitor": [
      "Electrolytes",
      "Acid-base status",
      "Hydration"
    ],
    "importantInvestigations": [
      "Serum electrolytes",
      "Blood gas if symptomatic"
    ]
  },
  "BORIC ACID + EDETATE DISODIUM + SODIUM BORATE + SODIUM CHLORIDE + TETRONIC + POLYQUAD + ALDOX": {
    "halfLife": "Topical/vaginal: boric acid short; polyquaternium residues not systemic",
    "sideEffects": [
      "Irritation",
      "Burning",
      "Allergic reaction",
      "Vaginal discharge changes"
    ],
    "interactions": [
      "Other vaginal products may alter pH",
      "Disinfectants additive irritation"
    ],
    "monitor": [
      "Local irritation",
      "Vaginal symptoms"
    ],
    "importantInvestigations": [
      "Vaginal examination",
      "pH assessment"
    ]
  },
  "BOSENTAN": {
    "halfLife": "~3.7-4.7 hours (mean terminal half-life)",
    "sideEffects": [
      "Headache",
      "Flushing",
      "Nausea",
      "Anaemia",
      "Liver enzyme elevation",
      "Edema"
    ],
    "interactions": [
      "Strong CYP3A4 inhibitors increase bosentan levels",
      "Grapefruit juice",
      "Hepatically interacting drugs caution"
    ],
    "monitor": [
      "Liver function",
      "Haemoglobin",
      "Blood pressure",
      "Edema"
    ],
    "importantInvestigations": [
      "Liver function tests",
      "CBC",
      "Blood pressure"
    ]
  },
  "BROMHEXINE + GUAIFENESIN + MENTHOL + TERBUTALINE": {
    "halfLife": "Bromhexine: ~20-30 hours (active metabolite ambroxol longer); guaifenesin: ~3-4 hours; terbutaline: ~3-4 hours",
    "sideEffects": [
      "Nausea",
      "Tremor",
      "Tachycardia",
      "Palpitations",
      "Headache",
      "Restlessness"
    ],
    "interactions": [
      "Other beta-agonists additive tremor",
      "CNS depressants caution",
      "Xanthines additive tachycardia"
    ],
    "monitor": [
      "Heart rate",
      "Blood pressure",
      "Respiratory status"
    ],
    "importantInvestigations": [
      "ECG if palpitations",
      "Pulse and blood pressure"
    ]
  },
  "CALCIUM + MAGNESIUM": {
    "halfLife": "Calcium: ~ hours (regulated by PTH); magnesium: ~24-26 hours (renal)",
    "sideEffects": [
      "Constipation",
      "Diarrhoea (magnesium)",
      "Abdominal cramps",
      "Nausea"
    ],
    "interactions": [
      "Iron and zinc reduce absorption",
      "Tetracyclines and quinolones bind calcium",
      "Thiazides increase hypercalcaemia risk"
    ],
    "monitor": [
      "Serum calcium and magnesium",
      "Renal function",
      "Bone symptoms"
    ],
    "importantInvestigations": [
      "Serum electrolytes",
      "Creatinine"
    ]
  },
  "CALCIUM + MAGNESIUM + ZINC": {
    "halfLife": "Calcium short-regulating; magnesium ~24-26 hours; zinc ~ hours (regulated)",
    "sideEffects": [
      "Constipation",
      "Nausea",
      "Metallic taste",
      "Diarrhoea"
    ],
    "interactions": [
      "Iron reduces absorption",
      "Tetracyclines/quinolones bind minerals",
      "Excess zinc impairs copper status"
    ],
    "monitor": [
      "Serum minerals",
      "Renal function",
      "Tolerance"
    ],
    "importantInvestigations": [
      "Serum calcium, magnesium, zinc",
      "Creatinine"
    ]
  },
  "CALCIUM + MAGNESIUM + ZINC + BORON + MANGANESE + COPPER + SELENIUM + VITAMIN D3": {
    "halfLife": "Vitamin D3: ~2-3 weeks (stored); minerals variable; trace elements regulated",
    "sideEffects": [
      "Constipation",
      "Nausea",
      "Headache",
      "Diarrhoea",
      "Metallic taste"
    ],
    "interactions": [
      "Iron and calcium compete",
      "Quinolones/tetracyclines bind minerals",
      "Vitamin D with thiazides increases hypercalcaemia"
    ],
    "monitor": [
      "Serum calcium and 25-OH vitamin D",
      "Renal function",
      "Tolerance"
    ],
    "importantInvestigations": [
      "Serum calcium, 25-OH vitamin D",
      "Creatinine"
    ]
  },
  "CALCIUM + VITAMIN D3 + MAGNESIUM + ZINC": {
    "halfLife": "Vitamin D3: ~2-3 weeks stored; calcium regulatory; magnesium ~24-26 hours",
    "sideEffects": [
      "Constipation",
      "Nausea",
      "Abdominal cramps",
      "Diarrhoea"
    ],
    "interactions": [
      "Iron reduces absorption",
      "Quinolones/tetracyclines bind",
      "Thiazides increase hypercalcaemia"
    ],
    "monitor": [
      "Serum calcium",
      "Renal function",
      "Tolerance"
    ],
    "importantInvestigations": [
      "Serum calcium and 25-OH vitamin D",
      "Creatinine"
    ]
  },
  "CALCIUM ACETATE": {
    "halfLife": "Calcium acetate: ~1-2 hours (absorbed; regulated)",
    "sideEffects": [
      "Constipation",
      "Nausea",
      "Abdominal cramps",
      "Hypercalcaemia if excessive"
    ],
    "interactions": [
      "Tetracyclines and quinolones bind calcium",
      "Thiazides increase hypercalcaemia",
      "Iron reduces absorption"
    ],
    "monitor": [
      "Serum calcium",
      "Renal function",
      "Constipation"
    ],
    "importantInvestigations": [
      "Serum calcium",
      "Creatinine"
    ]
  },
  "CALCIUM PANTOTHENATE + KERATIN + L-CYSTINE + PARA-AMINOBENZOIC ACID + VITAMIN B1 + YEAST": {
    "halfLife": "Not applicable (nutritional/topical supplement; pantothenic acid short, B1 short)",
    "sideEffects": [
      "Nausea",
      "Diarrhoea",
      "Headache",
      "Skin rash (rare)"
    ],
    "interactions": [
      "Yeast-derived product caution in allergy",
      "Biotin interference with some lab tests"
    ],
    "monitor": [
      "Tolerance",
      "Gastrointestinal symptoms"
    ],
    "importantInvestigations": [
      "None routinely"
    ]
  },
  "CALCIUM PANTOTHENATE + NICOTINAMIDE + VITAMIN B1 + VITAMIN B2 + VITAMIN B6 + VITAMIN B12": {
    "halfLife": "B vitamins: short (B1 ~ hours, B2 ~ hours, B6 ~ weeks stored, B12 ~6 days stored, nicotinamide short)",
    "sideEffects": [
      "Nausea",
      "Headache",
      "Diarrhoea",
      "Flushing (niacin-like)",
      "Rare rash"
    ],
    "interactions": [
      "Levodopa with pyridoxine reduces efficacy",
      "Other B-complex additive"
    ],
    "monitor": [
      "Tolerance",
      "Neurological symptoms"
    ],
    "importantInvestigations": [
      "None routinely"
    ]
  },
  "CAMPHOR OIL + MENTHOL CRYSTALS + EUCALYPTUS OIL + SALICYLIC ACID": {
    "halfLife": "Topical use; salicylate t1/2 ~1-2 h, camphor/menthol/eucalyptus largely non-systemic",
    "sideEffects": [
      "Skin irritation or burning",
      "Contact dermatitis/erythema",
      "Rare systemic salicylism (tinnitus, nausea)",
      "Worsening rash at application site"
    ],
    "interactions": [
      "Topical salicylates with warfarin/anticoagulants",
      "Other topical NSAIDs or salicylates (additive irritation)",
      "Avoid occlusive dressings or heating pads"
    ],
    "monitor": [
      "Application-site reaction and skin integrity",
      "Signs of salicylate toxicity if widespread use",
      "Bleeding/bruising on anticoagulants"
    ],
    "importantInvestigations": [
      "Salicylate level if systemic toxicity suspected",
      "INR if on warfarin",
      "Skin examination of treated area"
    ]
  },
  "CANAGLIFLOZIN + METFORMIN": {
    "halfLife": "Canagliflozin ~12-13 h; metformin ~4-6 h (reduced in renal impairment)",
    "sideEffects": [
      "Genital mycotic infections",
      "Urinary tract infections",
      "Volume depletion/dizziness/hypotension",
      "Metformin GI upset (diarrhoea, nausea)",
      "Rare euglycaemic ketoacidosis",
      "Rare lactic acidosis (metformin)"
    ],
    "interactions": [
      "Diuretics/antihypertensives with canagliflozin (volume depletion)",
      "Insulin/sulfonylureas (hypoglycaemia)",
      "Metformin with iodinated contrast or excess alcohol",
      "Cimetidine/other cationic drugs (metformin accumulation)"
    ],
    "monitor": [
      "Renal function/eGFR and volume status",
      "Glycaemic control/HbA1c",
      "Genital hygiene and infection symptoms",
      "Vitamin B12 with long-term metformin"
    ],
    "importantInvestigations": [
      "eGFR/creatinine",
      "HbA1c",
      "Blood ketones if symptomatic"
    ]
  },
  "CAPSAICIN": {
    "halfLife": "Topical; rapid local desensitisation, minimal systemic absorption (no meaningful plasma t1/2)",
    "sideEffects": [
      "Burning/stinging on application",
      "Erythema/itching",
      "Local cough if aerosol/ingested",
      "Rare bronchospasm with inhaled exposure"
    ],
    "interactions": [
      "Other topical analgesics/antiplastics",
      "Broken or irritated skin",
      "Contact with eyes/mucous membranes"
    ],
    "monitor": [
      "Pain relief and burning severity",
      "Skin erythema/irritation",
      "Respiratory symptoms if inhaled"
    ],
    "importantInvestigations": [
      "Local skin examination",
      "Pain/burning score",
      "Respiratory assessment if inhaled"
    ]
  },
  "CARAWAY OIL + DILL OIL + SODIUM BICARBONATE": {
    "halfLife": "Volatile oils short-acting (minutes); sodium bicarbonate ~15-30 min",
    "sideEffects": [
      "Bloating/flatulence",
      "Heartburn/acid rebound",
      "Diarrhoea or loose stools",
      "Allergic reaction (rash, wheeze)"
    ],
    "interactions": [
      "Sodium bicarbonate reduces absorption of some drugs (tetracyclines, quinolones, iron)",
      "Other antacids/acid suppressants (additive effect)",
      "Herbal oils with anticoagulants (theoretical bleeding risk)"
    ],
    "monitor": [
      "Dyspepsia/flatulence symptoms",
      "Heartburn/acid rebound",
      "Tolerance/allergic reaction"
    ],
    "importantInvestigations": [
      "Symptom diary/abdominal examination",
      "Electrolytes if chronic bicarbonate use",
      "Consider endoscopy if persistent dyspepsia"
    ]
  },
  "CARBETOCIN": {
    "halfLife": "~30-60 min (uterine effect); rapid IV clearance",
    "sideEffects": [
      "Nausea/vomiting",
      "Headache/dizziness",
      "Hypotension/tachycardia",
      "Tremor",
      "Rare pulmonary oedema/arrhythmia",
      "Uterine hyperstimulation"
    ],
    "interactions": [
      "Other uterotonics (oxytocin, methylergonovine)",
      "Magnesium sulphate",
      "Antihypertensives (additive hypotension)"
    ],
    "monitor": [
      "Uterine tone and postpartum bleeding",
      "Blood pressure/heart rate",
      "Pulmonary symptoms (dyspnoea, crackles)"
    ],
    "importantInvestigations": [
      "Blood pressure/heart rate monitoring",
      "Haemoglobin if bleeding",
      "Chest auscultation/imaging if pulmonary oedema suspected"
    ]
  },
  "CARBIMAZOLE": {
    "halfLife": "~6-8 h (via methimazole)",
    "sideEffects": [
      "Agranulocytosis/fever/sore throat",
      "Rash/pruritus",
      "Hepatotoxicity",
      "Arthralgia/myalgia",
      "GI upset",
      "Birth defects if used in first trimester"
    ],
    "interactions": [
      "Warfarin (increased anticoagulant effect)",
      "Antacids/iron/calcium (reduced absorption)",
      "Other thyroid drugs/thyroxine"
    ],
    "monitor": [
      "Full blood count with differential",
      "Liver function tests",
      "Thyroid function (TSH/FT4)",
      "Pregnancy status"
    ],
    "importantInvestigations": [
      "FBC with differential (baseline and early)",
      "LFTs",
      "TSH/FT4"
    ]
  },
  "CARBOCYSTEINE + GUAIFENESIN + OXOMEMAZINE": {
    "halfLife": "Short-acting: guaifenesin ~1-2 h; oxomemazine ~?; carbocisteine not well characterised",
    "sideEffects": [
      "Sedation/drowsiness",
      "Dry mouth",
      "Blurred vision",
      "Urinary retention/constipation",
      "GI upset/nausea",
      "Rash"
    ],
    "interactions": [
      "CNS depressants/alcohol (additive sedation)",
      "Other antihistamines/antipsychotics",
      "Anticholinergics (additive dry mouth/retention)"
    ],
    "monitor": [
      "Sedation/cognition",
      "Urine output/constipation",
      "Hydration and cough/respiratory status"
    ],
    "importantInvestigations": [
      "Chest X-ray if pneumonia suspected",
      "Sputum/airway assessment",
      "No routine lab monitoring"
    ]
  },
  "CARVEDILOL + IVABRADINE": {
    "halfLife": "Carvedilol ~7-10 h; ivabradine ~11 h",
    "sideEffects": [
      "Bradycardia",
      "Hypotension/dizziness",
      "Fatigue",
      "Bronchospasm (carvedilol)",
      "Headache/blurred vision",
      "Ventricular arrhythmias (ivabradine)"
    ],
    "interactions": [
      "Other negative chronotropes (digoxin, amiodarone, verapamil)",
      "CYP2D6 inhibitors increase carvedilol",
      "CYP3A4 inhibitors increase ivabradine",
      "PDE5 inhibitors (additive hypotension)"
    ],
    "monitor": [
      "Heart rate and blood pressure",
      "Heart failure symptoms/weight",
      "Renal function/electrolytes",
      "Rhythm/ECG if symptoms"
    ],
    "importantInvestigations": [
      "ECG/Holter if arrhythmia",
      "Heart rate/blood pressure monitoring",
      "eGFR/creatinine and potassium"
    ]
  },
  "CEFOXITIN": {
    "halfLife": "~1-1.5 h",
    "sideEffects": [
      "Diarrhoea",
      "Rash/allergic reaction",
      "Nausea",
      "C. difficile diarrhoea",
      "Elevated liver enzymes",
      "Superinfection"
    ],
    "interactions": [
      "Warfarin/anticoagulants (possible INR change)",
      "Aminoglycosides/nephrotoxic drugs",
      "Live bacterial vaccines (avoid during treatment)"
    ],
    "monitor": [
      "Allergy/rash",
      "Diarrhoea/C. difficile symptoms",
      "Renal function",
      "Clinical response"
    ],
    "importantInvestigations": [
      "CBC",
      "Renal function",
      "Culture/sensitivity if indicated"
    ]
  },
  "CHITOSAN": {
    "halfLife": "Not systemically absorbed; excreted in faeces (no meaningful plasma t1/2)",
    "sideEffects": [
      "Bloating/gas",
      "Constipation",
      "Abdominal discomfort",
      "Diarrhoea",
      "Allergic reaction (shellfish/chitosan)"
    ],
    "interactions": [
      "May reduce absorption of fat-soluble vitamins/minerals",
      "Other fibre supplements (additive GI effects)",
      "Warfarin? theoretical vitamin K effect"
    ],
    "monitor": [
      "Bowel habit/GI tolerance",
      "Weight/adherence",
      "Allergy symptoms"
    ],
    "importantInvestigations": [
      "No routine monitoring",
      "Lipid/glucose if used for metabolic goals",
      "Stool/obstruction assessment if severe constipation"
    ]
  },
  "CHLORHEXIDINE + PROPOLIS + CALCIUM CARBONATE + SODIUM BICARBONATE": {
    "halfLife": "Chlorhexidine binds oral mucosa (residual hours); bicarbonate/calcium short-lived",
    "sideEffects": [
      "Tooth/tongue staining",
      "Taste disturbance",
      "Mucosal irritation",
      "Allergic contact reaction",
      "Rare anaphylaxis"
    ],
    "interactions": [
      "Anionic mouthwashes/toothpastes reduce chlorhexidine activity",
      "Other antacids/calcium products (additive)",
      "Propolis allergy (cross-reaction)"
    ],
    "monitor": [
      "Teeth/tongue staining and taste",
      "Mucosal irritation/allergy",
      "Oral hygiene/dental condition"
    ],
    "importantInvestigations": [
      "Dental/oral examination",
      "Allergy assessment if reaction",
      "No routine laboratory monitoring"
    ]
  },
  "CHLORPHENIRAMINE + DEXTROMETHORPHAN + PARACETAMOL(ACETAMINOPHEN) + PSEUDOEPHEDRINE": {
    "halfLife": "Chlorpheniramine ~12-43 h; dextromethorphan ~3-4 h; paracetamol ~1-3 h; pseudoephedrine ~4-6 h",
    "sideEffects": [
      "Drowsiness/sedation",
      "Dry mouth",
      "Dizziness/nausea",
      "Palpitations/raised BP",
      "Insomnia",
      "Paracetamol hepatotoxicity in overdose",
      "Serotonin syndrome with DXM (rare)"
    ],
    "interactions": [
      "MAOIs (hypertensive/serotonin risk)",
      "CNS depressants/alcohol",
      "SSRIs/SNRIs with DXM (serotonin syndrome)",
      "Other sympathomimetics/paracetamol products (duplication)"
    ],
    "monitor": [
      "Drowsiness/cognition",
      "BP/heart rate",
      "Total daily paracetamol intake",
      "Mood/serotonin symptoms"
    ],
    "importantInvestigations": [
      "LFTs if paracetamol overdose/toxicity",
      "INR if on warfarin",
      "ECG if palpitations/arrhythmia"
    ]
  },
  "CHLORPHENIRAMINE + IBUPROFEN + PSEUDOEPHEDRINE": {
    "halfLife": "Chlorpheniramine ~12-43 h; ibuprofen ~2 h; pseudoephedrine ~4-6 h",
    "sideEffects": [
      "Drowsiness",
      "GI upset/heartburn",
      "GI bleeding/ulcer (ibuprofen)",
      "Dizziness/palpitations/raised BP",
      "Rash/allergy",
      "Renal effects (ibuprofen)"
    ],
    "interactions": [
      "Anticoagulants/antiplatelets/other NSAIDs with ibuprofen",
      "Corticosteroids (GI bleed risk)",
      "MAOIs/sympathomimetics",
      "ACE inhibitors/diuretics/ARBs (NSAID renal effect)"
    ],
    "monitor": [
      "BP/heart rate",
      "GI bleeding signs",
      "Renal function",
      "Drowsiness"
    ],
    "importantInvestigations": [
      "eGFR/creatinine",
      "Haemoglobin/CBC if bleeding",
      "INR if anticoagulated"
    ]
  },
  "CHROMIUM PICOLINATE": {
    "halfLife": "Chromium picolinate: picolinate short-lived; chromium elimination not well established",
    "sideEffects": [
      "GI upset/nausea",
      "Headache/dizziness",
      "Hypoglycaemia (with diabetes meds)",
      "Insomnia",
      "Rare liver/kidney injury"
    ],
    "interactions": [
      "Insulin/antidiabetics (hypoglycaemia)",
      "Iron/antacids (altered absorption)",
      "Hepatotoxic drugs (caution)"
    ],
    "monitor": [
      "Blood glucose/symptoms of hypoglycaemia",
      "GI tolerance",
      "Weight"
    ],
    "importantInvestigations": [
      "Fasting glucose/HbA1c",
      "LFTs/renal function if high dose or symptoms",
      "No routine monitoring"
    ]
  },
  "CINNAMON": {
    "halfLife": "Cinnamon constituents short-acting (hours); coumarin metabolism variable",
    "sideEffects": [
      "GI upset/heartburn",
      "Burning mouth/irritation",
      "Liver injury (high coumarin, cassia)",
      "Allergic reaction"
    ],
    "interactions": [
      "Warfarin/anticoagulants (coumarin/INR effect)",
      "Diabetes medications (additive hypoglycaemia)",
      "Hepatotoxic drugs"
    ],
    "monitor": [
      "Liver symptoms/GI tolerance",
      "Blood glucose",
      "Allergy"
    ],
    "importantInvestigations": [
      "LFTs if liver injury suspected",
      "Fasting glucose/HbA1c",
      "INR if anticoagulated"
    ]
  },
  "CLOMIPHENE": {
    "halfLife": "~5-7 days (isomers; long elimination)",
    "sideEffects": [
      "Hot flushes",
      "Mood swings/irritability",
      "Abdominal discomfort",
      "Breast tenderness",
      "Visual disturbances/scotomata",
      "Ovarian hyperstimulation/multiple pregnancy"
    ],
    "interactions": [
      "Other ovulation-induction/fertility drugs",
      "Hormonal therapies (HRT/contraceptives)",
      "Warfarin (monitor INR if clotting risk)"
    ],
    "monitor": [
      "Ovulation/cycle tracking",
      "Visual symptoms",
      "Mood",
      "Pregnancy test"
    ],
    "importantInvestigations": [
      "Ultrasound follicular monitoring",
      "LH/FSH/estradiol",
      "Pregnancy test"
    ]
  },
  "COLLAGEN HYDROLYSATE": {
    "halfLife": "Dietary peptides; short-lived, not absorbed intact (no meaningful plasma t1/2)",
    "sideEffects": [
      "GI bloating/discomfort",
      "Constipation or diarrhoea",
      "Fish/milk allergy symptoms",
      "Unpleasant taste"
    ],
    "interactions": [
      "No significant drug interactions established",
      "Other collagen/protein supplements (duplicate intake)"
    ],
    "monitor": [
      "GI tolerance",
      "Skin/joint symptom improvement",
      "Allergy symptoms"
    ],
    "importantInvestigations": [
      "No routine monitoring",
      "Dietary protein intake if needed",
      "Allergy assessment if reaction"
    ]
  },
  "CRANBERRY": {
    "halfLife": "Constituents poorly absorbed; short-acting (hours); no meaningful plasma t1/2",
    "sideEffects": [
      "GI upset/diarrhoea",
      "Constipation",
      "Headache",
      "Kidney stone risk (oxalate) with high doses",
      "Allergic reaction"
    ],
    "interactions": [
      "Warfarin (increased INR reported)",
      "High-dose vitamin C or other oxalate sources (stone risk)"
    ],
    "monitor": [
      "UTI symptoms",
      "INR if on warfarin",
      "GI tolerance"
    ],
    "importantInvestigations": [
      "Urinalysis/culture if symptoms",
      "INR if anticoagulated",
      "Stone risk assessment if recurrent stones"
    ]
  },
  "CYCLO-TAUROLIDINE": {
    "halfLife": "Taurine-like; short half-life (hours), no established clinical t1/2",
    "sideEffects": [
      "GI upset/nausea",
      "Headache",
      "Dizziness",
      "Diarrhoea"
    ],
    "interactions": [
      "No established major interactions",
      "Other antioxidants/supplements (additive effect)"
    ],
    "monitor": [
      "GI tolerance",
      "Headache/dizziness",
      "Symptom response"
    ],
    "importantInvestigations": [
      "No routine monitoring",
      "Symptom assessment",
      "Lab tests only if symptoms suggest disorder"
    ]
  },
  "CYCLOPENTASILOXANE + DIMETHICONE": {
    "halfLife": "Silicones not absorbed; no systemic half-life",
    "sideEffects": [
      "None common",
      "Rare contact dermatitis",
      "Eye irritation",
      "Greasy hair feel"
    ],
    "interactions": [
      "No significant systemic interactions",
      "Other topical skin products (formulation-specific)"
    ],
    "monitor": [
      "Skin/hair condition",
      "Contact dermatitis",
      "Eye irritation"
    ],
    "importantInvestigations": [
      "No routine investigations",
      "Skin examination if irritation",
      "None required"
    ]
  },
  "DEFERIPRONE": {
    "halfLife": "~2-3 h plasma (parent); active metabolites longer",
    "sideEffects": [
      "Nausea/vomiting/abdominal pain",
      "Diarrhoea",
      "Arthralgia",
      "Neutropenia/agranulocytosis (serious)",
      "Liver enzyme elevation",
      "Tinnitus/cataracts (long-term)"
    ],
    "interactions": [
      "Iron/antacids reduce absorption",
      "NSAIDs/aspirin (GI bleeding/ulcer)",
      "Other chelators (additive)"
    ],
    "monitor": [
      "FBC with differential (neutrophils)",
      "LFTs",
      "Renal function",
      "Visual/auditory symptoms"
    ],
    "importantInvestigations": [
      "FBC with differential (frequent early)",
      "LFTs and iron studies",
      "Annual eye/audiometry (long-term)"
    ]
  },
  "DEXTROMETHORPHAN + GUAIFENESIN": {
    "halfLife": "Dextromethorphan ~3-4 h; guaifenesin ~1-2 h",
    "sideEffects": [
      "Drowsiness/dizziness",
      "Nausea/vomiting",
      "GI upset",
      "Rash",
      "Serotonin syndrome with SSRIs (rare)",
      "Abuse/psychosis at high dose"
    ],
    "interactions": [
      "SSRIs/SNRIs/MAOIs (serotonin syndrome)",
      "CNS depressants/alcohol",
      "Other cough/cold products (duplication)"
    ],
    "monitor": [
      "Sedation/cognition",
      "Mood/serotonin symptoms",
      "Cough/respiratory status"
    ],
    "importantInvestigations": [
      "Chest X-ray if pneumonia suspected",
      "Sputum/airway assessment",
      "No routine lab monitoring"
    ]
  },
  "DICLOFENAC EPOLAMINE": {
    "halfLife": "Topical; diclofenac plasma t1/2 ~1-2 h, limited systemic absorption",
    "sideEffects": [
      "Application-site itching/burning",
      "Rash/blistering",
      "GI upset",
      "Cardiovascular/renal risk (systemic absorption)"
    ],
    "interactions": [
      "Other NSAIDs/aspirin",
      "Anticoagulants/antiplatelets",
      "Antihypertensives/diuretics (renal/BP)",
      "Lithium/methotrexate"
    ],
    "monitor": [
      "Skin irritation",
      "GI symptoms",
      "BP/renal function"
    ],
    "importantInvestigations": [
      "Renal function/eGFR",
      "LFTs if systemic symptoms",
      "INR if anticoagulated"
    ]
  },
  "DICYCLOMINE": {
    "halfLife": "~8-10 h",
    "sideEffects": [
      "Dry mouth",
      "Blurred vision",
      "Constipation",
      "Urinary retention",
      "Tachycardia",
      "Drowsiness/confusion (elderly)"
    ],
    "interactions": [
      "Other anticholinergics/antihistamines",
      "MAOIs",
      "Digoxin (tachycardia)",
      "Antidiarrhoeals"
    ],
    "monitor": [
      "Dry mouth/constipation",
      "Urine output/retention",
      "Cognition/drowsiness",
      "Heart rate"
    ],
    "importantInvestigations": [
      "ECG if arrhythmia/tachycardia",
      "Urinalysis if retention",
      "No routine monitoring"
    ]
  },
  "DIENOGEST": {
    "halfLife": "~10-15 h",
    "sideEffects": [
      "Irregular bleeding/spotting",
      "Headache",
      "Nausea",
      "Breast tenderness",
      "Mood changes",
      "Acne"
    ],
    "interactions": [
      "CYP3A4 inducers (reduced efficacy)",
      "Other hormonal contraceptives (additive effect)"
    ],
    "monitor": [
      "Bleeding pattern",
      "Mood",
      "Pregnancy if missed pills"
    ],
    "importantInvestigations": [
      "Pregnancy test if missed/bleeding abnormal",
      "Pelvic ultrasound if endometriosis/ovarian cyst",
      "Hormone levels only if clinically indicated"
    ]
  },
  "DIFLUCORTOLONE": {
    "halfLife": "Topical corticosteroid; short local effect, minimal systemic absorption",
    "sideEffects": [
      "Burning/itching",
      "Erythema",
      "Skin atrophy",
      "Striae",
      "Telangiectasia/hirsutism",
      "Secondary infection"
    ],
    "interactions": [
      "Other topical corticosteroids",
      "Topical calcineurin inhibitors (additive effect)",
      "Skin infections (mask/worsen)"
    ],
    "monitor": [
      "Skin condition/atrophy",
      "Infection signs",
      "Application-site irritation"
    ],
    "importantInvestigations": [
      "Skin examination",
      "KOH/culture if infection suspected",
      "No routine labs"
    ]
  },
  "DIFLUCORTOLONE VALERATE + ISOCONAZOLE NITRATE": {
    "halfLife": "Topical; corticosteroid short local effect, antifungal minimal systemic absorption",
    "sideEffects": [
      "Application-site irritation",
      "Rash/allergic contact",
      "Skin atrophy/striae with prolonged steroid",
      "Antifungal irritation",
      "Secondary infection"
    ],
    "interactions": [
      "Other topical steroids/antifungals",
      "Skin infections (steroid masks infection)"
    ],
    "monitor": [
      "Skin irritation/allergy",
      "Atrophy/infection",
      "Therapeutic response"
    ],
    "importantInvestigations": [
      "Skin examination",
      "Fungal culture/KOH if needed",
      "No routine labs"
    ]
  },
  "DIPHENHYDRAMINE + PARACETAMOL(ACETAMINOPHEN) + PSEUDOEPHEDRINE": {
    "halfLife": "Diphenhydramine ~4-7 h (terminal longer); paracetamol ~1-3 h; pseudoephedrine ~4-6 h",
    "sideEffects": [
      "Drowsiness",
      "Dry mouth",
      "Blurred vision/urinary retention",
      "Dizziness/nausea",
      "Palpitations/raised BP",
      "Paracetamol hepatotoxicity in overdose"
    ],
    "interactions": [
      "Alcohol/CNS depressants",
      "MAOIs/sympathomimetics",
      "Other paracetamol products (duplication)",
      "Warfarin (paracetamol)"
    ],
    "monitor": [
      "Drowsiness/cognition",
      "BP/heart rate",
      "Total daily paracetamol",
      "Urinary retention"
    ],
    "importantInvestigations": [
      "LFTs if paracetamol toxicity",
      "INR if on warfarin",
      "ECG if palpitations"
    ]
  },
  "DISTIGMINE BROMIDE": {
    "halfLife": "~1-2 h (short-acting quaternary cholinesterase inhibitor)",
    "sideEffects": [
      "Salivation",
      "Sweating",
      "Nausea/abdominal cramps",
      "Diarrhoea",
      "Bradycardia",
      "Miosis/urinary urgency"
    ],
    "interactions": [
      "Other cholinesterase inhibitors",
      "Anticholinergics (antagonise effect)",
      "Beta-blockers/other bradycardic drugs",
      "Aminoglycosides (prolong neuromuscular block)"
    ],
    "monitor": [
      "Heart rate/bradycardia",
      "Salivation/sweating/GI symptoms",
      "Urinary/bowel function"
    ],
    "importantInvestigations": [
      "ECG if bradycardia",
      "Clinical response/urinary output",
      "No routine labs"
    ]
  },
  "DOPAMINE": {
    "halfLife": "~2 min (very short; continuous IV infusion)",
    "sideEffects": [
      "Tachycardia/arrhythmias",
      "Hypertension",
      "Headache/nausea",
      "Chest pain/ischemia",
      "Extravasation/tissue necrosis",
      "Reduced renal perfusion"
    ],
    "interactions": [
      "MAOIs (hypertensive crisis)",
      "Antipsychotics/antidepressants (reduced effect)",
      "Beta-blockers/calcium channel blockers",
      "Ergot alkaloids"
    ],
    "monitor": [
      "Heart rate/BP/rhythm",
      "Urine output/renal function",
      "Extravasation site",
      "Lactate/oxygenation"
    ],
    "importantInvestigations": [
      "ECG",
      "Urine output/electrolytes/lactate",
      "Cardiac output/SvO2 if critical"
    ]
  },
  "DUTASTERIDE": {
    "halfLife": "~4-5 weeks (long; detectable for months)",
    "sideEffects": [
      "Reduced libido",
      "Erectile dysfunction",
      "Ejaculation disorder",
      "Gynaecomastia",
      "Dizziness",
      "Depression"
    ],
    "interactions": [
      "CYP3A4 inhibitors (increased levels)",
      "Other 5-alpha reductase inhibitors (additive)"
    ],
    "monitor": [
      "Sexual function/libido",
      "PSA (stop 6 months before prostate biopsy)",
      "Prostate symptoms"
    ],
    "importantInvestigations": [
      "PSA (discontinue 6 months before testing/biopsy)",
      "Digital rectal examination/prostate assessment",
      "LFTs if clinically indicated"
    ]
  },
  "DYDROGESTERONE": {
    "halfLife": "~5-7 h",
    "sideEffects": [
      "Nausea",
      "Headache",
      "Breast tenderness",
      "Irregular bleeding",
      "Mood changes",
      "Bloating"
    ],
    "interactions": [
      "CYP3A4 inducers (reduced efficacy)",
      "Other hormonal therapies (additive effect)"
    ],
    "monitor": [
      "Bleeding pattern",
      "Pregnancy if indicated",
      "Mood"
    ],
    "importantInvestigations": [
      "Pregnancy test",
      "Progesterone levels if luteal support",
      "Ultrasound if indicated"
    ]
  },
  "EMICIZUMAB": {
    "halfLife": "About 27 days (terminal ~22-39 days)",
    "sideEffects": [
      "Injection-site reactions",
      "Headache",
      "Pyrexia",
      "Nasopharyngitis",
      "Raised liver enzymes"
    ],
    "interactions": [
      "Anticoagulants/antiplatelets - additive bleeding risk",
      "Live vaccines - avoid during therapy",
      "Other haemostatic therapy - individualise"
    ],
    "monitor": [
      "Signs of infection",
      "Injection-site reactions",
      "Haemoglobin/platelets"
    ],
    "importantInvestigations": [
      "Haemoglobin and platelet count",
      "Liver enzymes"
    ]
  },
  "EPERISONE": {
    "halfLife": "About 3 hours (terminal ~5-6 hours)",
    "sideEffects": [
      "Drowsiness",
      "Dizziness",
      "Dry mouth",
      "Nausea",
      "Indigestion",
      "Blurred vision"
    ],
    "interactions": [
      "Alcohol/sedatives/opioids - additive sedation",
      "Anticholinergics - additive dry mouth and retention",
      "Antihypertensives - possible hypotension"
    ],
    "monitor": [
      "Sedation and dizziness",
      "Blood pressure",
      "Gastrointestinal tolerance"
    ],
    "importantInvestigations": [
      "Renal and hepatic function if prolonged use"
    ]
  },
  "EPHEDRINE": {
    "halfLife": "About 3-6 hours (variable by route)",
    "sideEffects": [
      "Insomnia",
      "Nervousness",
      "Tachycardia",
      "Hypertension",
      "Palpitations",
      "Nausea"
    ],
    "interactions": [
      "MAOIs - hypertensive crisis",
      "Other sympathomimetics/caffeine - additive cardiovascular effects",
      "Beta-blockers - hypertension and bronchospasm",
      "Tricyclic antidepressants - enhanced sympathomimetic effects"
    ],
    "monitor": [
      "Blood pressure and heart rate",
      "Sleep and anxiety",
      "Cardiac rhythm if high dose"
    ],
    "importantInvestigations": [
      "Blood pressure and heart rate",
      "ECG if palpitations or arrhythmia"
    ]
  },
  "EPROSARTAN": {
    "halfLife": "About 6-9 hours (active metabolites longer)",
    "sideEffects": [
      "Dizziness",
      "Hypotension",
      "Hyperkalaemia",
      "Renal impairment",
      "Rare angioedema",
      "Headache"
    ],
    "interactions": [
      "Potassium supplements/K-sparing diuretics - hyperkalaemia",
      "NSAIDs - reduced effect and renal risk",
      "Lithium - lithium toxicity",
      "Other RAAS inhibitors - avoid dual blockade"
    ],
    "monitor": [
      "Blood pressure",
      "Serum potassium",
      "Creatinine/eGFR"
    ],
    "importantInvestigations": [
      "Potassium and creatinine at baseline and 1-2 weeks after dose change"
    ]
  },
  "ESOMEPRAZOLE + SODIUM BICARBONATE": {
    "halfLife": "Esomeprazole ~1-2 hours (irreversible pump effect); bicarbonate acts acutely",
    "sideEffects": [
      "Headache",
      "Diarrhoea",
      "Abdominal pain",
      "Flatulence",
      "Nausea"
    ],
    "interactions": [
      "Clopidogrel - possible reduced antiplatelet effect",
      "Ketoconazole/itraconazole - reduced absorption at high gastric pH",
      "Methotrexate - delayed clearance at high doses",
      "Warfarin - possible INR change"
    ],
    "monitor": [
      "Magnesium with long-term use",
      "Vitamin B12 with long-term use",
      "Gastrointestinal symptoms"
    ],
    "importantInvestigations": [
      "Magnesium and B12 if prolonged therapy",
      "Renal function with bicarbonate-containing products"
    ]
  },
  "ETANERCEPT": {
    "halfLife": "About 4-5 days (terminal ~70 hours)",
    "sideEffects": [
      "Injection-site reactions",
      "Serious infections",
      "TB reactivation",
      "Neutropenia",
      "Demyelinating events",
      "Heart failure worsening"
    ],
    "interactions": [
      "Other biologics/TNF inhibitors - contraindicated",
      "Anakinra/abatacept - increased infection risk",
      "Live vaccines - avoid"
    ],
    "monitor": [
      "Signs of infection",
      "TB screening status",
      "Injection-site reactions",
      "Blood counts"
    ],
    "importantInvestigations": [
      "TB (IGRA and chest X-ray) before starting",
      "CBC",
      "Liver enzymes"
    ]
  },
  "EUCALYPTUS OIL + MENTHOL + CAMPHOR OIL + CETYL MYRISTOLEATE": {
    "halfLife": "Not applicable (topical; systemic exposure minimal)",
    "sideEffects": [
      "Local burning/irritation",
      "Redness or rash",
      "Dryness",
      "Camphor toxicity in young children (seizures, vomiting)"
    ],
    "interactions": [
      "Occlusive dressings/heat - increased absorption",
      "Avoid eyes and mucous membranes",
      "Other topical analgesics - additive irritation"
    ],
    "monitor": [
      "Skin irritation and redness",
      "Respiratory symptoms or aspiration risk in children"
    ],
    "importantInvestigations": [
      "Skin assessment for irritation or allergy"
    ]
  },
  "EVENING PRIMROSE OIL + VITAMIN E": {
    "halfLife": "Vitamin E stores weeks to months; evening primrose oil has no single half-life",
    "sideEffects": [
      "Upset stomach",
      "Headache",
      "Nausea",
      "Diarrhoea",
      "Bleeding tendency at high doses"
    ],
    "interactions": [
      "Anticoagulants/antiplatelets - increased bleeding risk",
      "Cyclosporine - possible interaction",
      "Radiotherapy/chemotherapy - individualise antioxidant use"
    ],
    "monitor": [
      "Bleeding signs if anticoagulated",
      "Gastrointestinal tolerance"
    ],
    "importantInvestigations": [
      "INR if on warfarin with high-dose vitamin E"
    ]
  },
  "FAMCICLOVIR": {
    "halfLife": "About 2-3 hours (parent and active penciclovir)",
    "sideEffects": [
      "Nausea",
      "Headache",
      "Diarrhoea",
      "Vomiting",
      "Dizziness",
      "Confusion in renal impairment"
    ],
    "interactions": [
      "Probenecid - increased penciclovir exposure",
      "Aminoglycosides/NSAIDs - renal risk",
      "Zidovudine - additive myelosuppression"
    ],
    "monitor": [
      "Renal function",
      "Neutropenia if prolonged",
      "Gastrointestinal tolerance"
    ],
    "importantInvestigations": [
      "Serum creatinine/eGFR",
      "CBC if prolonged therapy"
    ]
  },
  "FAT + CARBOHYDRATES + PROTEIN": {
    "halfLife": "Not applicable (nutritional substrate; metabolised within hours)",
    "sideEffects": [
      "Hyperglycaemia",
      "Hyperlipidaemia",
      "Electrolyte disturbances",
      "Refeeding syndrome in malnourished patients"
    ],
    "interactions": [
      "Insulin/oral hypoglycaemics - adjust for glucose load",
      "Fluid restriction/heart failure - volume load",
      "Concurrent TPN - compatibility and infusion rate"
    ],
    "monitor": [
      "Blood glucose",
      "Electrolytes (K, Na, Mg, phosphate)",
      "Triglycerides and fluid balance"
    ],
    "importantInvestigations": [
      "Glucose, electrolytes and triglycerides",
      "Weight, fluid balance and hydration"
    ]
  },
  "FENOPROFEN": {
    "halfLife": "About 2-3 hours (active metabolites longer)",
    "sideEffects": [
      "Gastric ulcer/bleeding",
      "Nausea and dyspepsia",
      "Renal impairment",
      "Fluid retention/hypertension",
      "Rash",
      "Dizziness"
    ],
    "interactions": [
      "Anticoagulants/antiplatelets - bleeding risk",
      "Other NSAIDs/aspirin - GI and renal toxicity",
      "ACE inhibitors/ARBs and diuretics - reduced effect and renal risk",
      "Lithium/methotrexate - increased levels"
    ],
    "monitor": [
      "GI symptoms/bleeding",
      "Renal function and blood pressure",
      "Haemoglobin"
    ],
    "importantInvestigations": [
      "Creatinine/eGFR and potassium",
      "Haemoglobin if bleeding risk"
    ]
  },
  "FENUGREEK": {
    "halfLife": "Not applicable (fibre/seed extract; galactomannan not systemically active)",
    "sideEffects": [
      "Bloating and flatulence",
      "Diarrhoea",
      "Nausea",
      "Hypoglycaemia",
      "Legume cross-reactivity allergy"
    ],
    "interactions": [
      "Diabetes medications - additive hypoglycaemia",
      "Warfarin - possible enhanced anticoagulant effect",
      "Antidiabetic herbs - additive glucose lowering"
    ],
    "monitor": [
      "Blood glucose",
      "Gastrointestinal tolerance"
    ],
    "importantInvestigations": [
      "Blood glucose if on hypoglycaemics"
    ]
  },
  "FESOTERODINE": {
    "halfLife": "About 12-24 hours (active metabolite 5-HM)",
    "sideEffects": [
      "Dry mouth",
      "Constipation",
      "Dizziness",
      "Blurred vision",
      "Urinary retention",
      "Headache"
    ],
    "interactions": [
      "Strong CYP3A4 inhibitors (ketoconazole, ritonavir) - increased exposure",
      "Other anticholinergics - additive effects",
      "Drugs causing urinary retention (antihistamines, antipsychotics)"
    ],
    "monitor": [
      "Urinary retention/voiding",
      "Constipation",
      "Cognitive/anticholinergic effects"
    ],
    "importantInvestigations": [
      "Renal and hepatic function if dose adjustment considered"
    ]
  },
  "FINERENONE": {
    "halfLife": "About 20-30 hours (terminal)",
    "sideEffects": [
      "Hyperkalaemia",
      "Hypotension",
      "Dizziness",
      "Nausea",
      "Headache"
    ],
    "interactions": [
      "Potassium supplements/K-sparing diuretics - hyperkalaemia",
      "NSAIDs - reduced efficacy and renal risk",
      "Other RAAS blockers - hyperkalaemia/renal risk"
    ],
    "monitor": [
      "Serum potassium",
      "eGFR/creatinine",
      "Blood pressure"
    ],
    "importantInvestigations": [
      "Potassium and creatinine at baseline, 4 weeks, then periodically"
    ]
  },
  "FLUOCINOLONE + HYDROQUINONE + TRETINOIN": {
    "halfLife": "Not applicable (topical; systemic absorption minimal)",
    "sideEffects": [
      "Skin irritation/burning",
      "Dryness and peeling",
      "Skin atrophy/striae with prolonged steroid",
      "Hydroquinone ochronosis with long-term use",
      "Photosensitivity"
    ],
    "interactions": [
      "Photosensitising agents - increased photosensitivity",
      "Other topical products on same site - additive irritation",
      "Occlusive/prolonged use - systemic steroid effects"
    ],
    "monitor": [
      "Skin irritation and pigmentation",
      "Duration of use; avoid occlusion"
    ],
    "importantInvestigations": [
      "Clinical skin assessment and steroid potency review"
    ]
  },
  "FLUOROMETHOLONE": {
    "halfLife": "Not applicable (ophthalmic/topical; minimal systemic exposure)",
    "sideEffects": [
      "Eye irritation/stinging",
      "Increased intraocular pressure",
      "Cataract with long-term use",
      "Delayed healing",
      "Secondary ocular infection"
    ],
    "interactions": [
      "Other ocular corticosteroids - additive IOP rise",
      "Systemic corticosteroids - additive immunosuppression",
      "Anticholinergics - additive mydriasis/blur"
    ],
    "monitor": [
      "Intraocular pressure",
      "Ocular discomfort",
      "Vision"
    ],
    "importantInvestigations": [
      "IOP and slit-lamp examination with prolonged use"
    ]
  },
  "FLUVASTATIN": {
    "halfLife": "About 9-12 hours",
    "sideEffects": [
      "Myalgia",
      "Muscle injury/rhabdomyolysis (rare)",
      "Hepatotoxicity",
      "Headache",
      "Gastrointestinal upset"
    ],
    "interactions": [
      "Cyclosporine - increased statin exposure",
      "Fibrates (especially gemfibrozil) - myopathy risk",
      "CYP2C9 inhibitors (fluconazole, metronidazole) - increased levels",
      "Warfarin - INR changes"
    ],
    "monitor": [
      "Muscle symptoms and CK if symptomatic",
      "Liver enzymes",
      "Lipid response"
    ],
    "importantInvestigations": [
      "CK if myalgia or risk factors",
      "ALT/AST baseline and if symptoms"
    ]
  },
  "FOLIC ACID + IRON": {
    "halfLife": "Folic acid ~3-6 hours; iron absorption/store kinetics variable",
    "sideEffects": [
      "Constipation",
      "Nausea",
      "Dark stools",
      "Abdominal cramps",
      "Diarrhoea (iron)"
    ],
    "interactions": [
      "Levodopa - folic acid may reduce efficacy",
      "Tetracyclines/quinolones - iron chelation reduces absorption",
      "Antacids/PPIs - reduced iron absorption",
      "Methotrexate - folic acid may reduce efficacy"
    ],
    "monitor": [
      "Haemoglobin and ferritin",
      "Gastrointestinal tolerance",
      "Dosing adherence (alternate-day)"
    ],
    "importantInvestigations": [
      "CBC, ferritin and transferrin saturation",
      "B12 if macrocytic"
    ]
  },
  "FONDAPARINUX SODIUM": {
    "halfLife": "About 17-21 hours",
    "sideEffects": [
      "Bleeding",
      "Injection-site reactions",
      "Thrombocytopenia (rare)",
      "Back pain"
    ],
    "interactions": [
      "Anticoagulants/antiplatelets - additive bleeding",
      "NSAIDs/SSRIs - bleeding risk",
      "Other factor Xa inhibitors - avoid duplication",
      "Thrombolytics - bleeding"
    ],
    "monitor": [
      "Signs of bleeding",
      "Renal function for dosing",
      "Platelets if prolonged"
    ],
    "importantInvestigations": [
      "Creatinine/eGFR",
      "CBC/platelets if bleeding or renal impairment"
    ]
  },
  "GANCICLOVIR": {
    "halfLife": "About 7-11 hours (renal clearance; longer in impairment)",
    "sideEffects": [
      "Neutropenia",
      "Thrombocytopenia",
      "Anaemia",
      "Nephrotoxicity",
      "Fever",
      "Rash"
    ],
    "interactions": [
      "Cyclosporine/aminoglycosides/amphotericin - renal toxicity",
      "Zidovudine - additive myelosuppression",
      "Probenecid - increased exposure",
      "Valganciclovir - avoid duplication"
    ],
    "monitor": [
      "CBC/ANC",
      "Renal function",
      "CMV viral load if treating CMV"
    ],
    "importantInvestigations": [
      "CBC with differential",
      "Creatinine/eGFR",
      "CMV DNA load for CMV disease"
    ]
  },
  "GELATIN (COLLAGEN) HYDROLYSATE + GLUCOSAMINE SULPHATE + CHONDROITIN SULPHATE + METHYL SULFONYL METHANE (MSM) + SODIUM HYALURONATE": {
    "halfLife": "Not applicable (nutritional supplement; no meaningful PK)",
    "sideEffects": [
      "Upset stomach",
      "Nausea",
      "Diarrhoea",
      "Headache",
      "Shellfish/glucosamine allergy (rare)"
    ],
    "interactions": [
      "Warfarin - possible INR increase with glucosamine",
      "Other osteoarthritis supplements - duplication",
      "Anticoagulants - theoretical bleeding risk"
    ],
    "monitor": [
      "Gastrointestinal tolerance",
      "INR if on warfarin",
      "Joint symptoms"
    ],
    "importantInvestigations": [
      "INR if on warfarin"
    ]
  },
  "GEMFIBROZIL": {
    "halfLife": "About 15-30 minutes (parent); active metabolites longer",
    "sideEffects": [
      "Myopathy/rhabdomyolysis",
      "Gastric upset",
      "Diarrhoea",
      "Gallstones",
      "Hepatotoxicity",
      "Arthralgia"
    ],
    "interactions": [
      "Statins (especially simvastatin/atorvastatin) - markedly increased myopathy risk",
      "Warfarin - INR changes",
      "Cyclosporine - increased levels and nephrotoxicity"
    ],
    "monitor": [
      "Muscle symptoms and CK",
      "Liver enzymes",
      "Lipid response"
    ],
    "importantInvestigations": [
      "CK if muscle symptoms or statin co-therapy",
      "ALT/AST"
    ]
  },
  "GINSENG + ROYAL JELLY + WHEAT GERM OIL": {
    "halfLife": "Not applicable (botanical/nutritional blend)",
    "sideEffects": [
      "Insomnia",
      "Headache",
      "Palpitations",
      "GI upset",
      "Royal jelly allergy"
    ],
    "interactions": [
      "Warfarin/anticoagulants - possible INR/bleeding changes",
      "Antihypertensives - variable BP effects",
      "Diabetes medications - possible additive glucose lowering"
    ],
    "monitor": [
      "Blood pressure and heart rate",
      "Blood glucose if diabetic",
      "Sleep and GI tolerance"
    ],
    "importantInvestigations": [
      "None routine"
    ]
  },
  "GLUCOSAMINE + CHONDROITIN + MSM + VITAMIN C + MENTHOL + CAMPHOR + CLOVE OIL + GOTU KOLA + GINKGO + EUCALYPTUS OIL": {
    "halfLife": "Not applicable (combined oral/topical supplement)",
    "sideEffects": [
      "GI upset/nausea",
      "Local skin irritation/burning",
      "Bleeding risk (ginkgo)",
      "Allergic reactions",
      "Headache"
    ],
    "interactions": [
      "Anticoagulants/antiplatelets - ginkgo/vitamin C may increase bleeding",
      "Other topical analgesics - additive irritation",
      "CYP substrates - ginkgo interactions"
    ],
    "monitor": [
      "Bleeding signs",
      "Skin irritation",
      "Gastrointestinal tolerance"
    ],
    "importantInvestigations": [
      "INR if on warfarin and symptomatic"
    ]
  },
  "GLYCINE": {
    "halfLife": "About 30-60 minutes",
    "sideEffects": [
      "Nausea",
      "Abdominal discomfort",
      "Drowsiness at high doses",
      "Headache"
    ],
    "interactions": [
      "CNS depressants - possible additive drowsiness",
      "No major pharmacokinetic interactions reported; caution with sedatives"
    ],
    "monitor": [
      "Gastrointestinal tolerance",
      "Sedation"
    ],
    "importantInvestigations": [
      "None routine"
    ]
  },
  "GRISEOFULVIN": {
    "halfLife": "About 8-18 hours (variable)",
    "sideEffects": [
      "Headache",
      "GI upset",
      "Photosensitivity",
      "Rash",
      "Peripheral neuropathy (rare)",
      "Hepatotoxicity"
    ],
    "interactions": [
      "Warfarin - reduced anticoagulant effect",
      "Oral contraceptives - reduced efficacy",
      "Barbiturates/carbamazepine - increased clearance",
      "Cyclosporine/digoxin - altered levels"
    ],
    "monitor": [
      "Liver enzymes",
      "Rash/photosensitivity",
      "Pregnancy prevention (teratogenic)"
    ],
    "importantInvestigations": [
      "Liver enzymes",
      "CBC if prolonged",
      "Pregnancy test where relevant"
    ]
  },
  "GUAVA LEAVES + TILIA FLOWER": {
    "halfLife": "Not applicable (herbal infusion/extract)",
    "sideEffects": [
      "GI upset",
      "Dizziness/hypotension",
      "Allergic reaction",
      "Possible additive hypoglycaemia"
    ],
    "interactions": [
      "Antihypertensives/diuretics - additive hypotension",
      "Antihyperglycaemics - additive hypoglycaemia",
      "Anticoagulants - theoretical bleeding risk"
    ],
    "monitor": [
      "Blood pressure",
      "Blood glucose if diabetic",
      "Gastrointestinal tolerance"
    ],
    "importantInvestigations": [
      "None routine"
    ]
  },
  "HEXAMINE + KHELLIN + PIPERAZINE": {
    "halfLife": "Methenamine: no useful half-life (urine-pH dependent); khellin/piperazine not well characterised",
    "sideEffects": [
      "Nausea and GI upset",
      "Urinary irritation/dysuria",
      "Khellin-related photosensitivity/dizziness",
      "Rash"
    ],
    "interactions": [
      "Urinary pH modifiers/acidifying agents - alter methenamine efficacy",
      "Antibiotics - reduced efficacy if urine alkaline",
      "Other smooth-muscle relaxants - additive effects (khellin)"
    ],
    "monitor": [
      "Urine pH and voiding symptoms",
      "Gastrointestinal tolerance",
      "Skin photosensitivity"
    ],
    "importantInvestigations": [
      "Urinalysis and urine pH",
      "Renal function if recurrent infection"
    ]
  },
  "HEXOPRENALINE": {
    "halfLife": "About 2-3 hours",
    "sideEffects": [
      "Tachycardia",
      "Palpitations",
      "Tremor",
      "Headache",
      "Nausea",
      "Hypertension"
    ],
    "interactions": [
      "Beta-blockers - unopposed alpha effects, hypertension and bronchospasm",
      "MAOIs - hypertensive crisis",
      "Digoxin - arrhythmia risk",
      "Other sympathomimetics - additive effects"
    ],
    "monitor": [
      "Heart rate and blood pressure",
      "Blood glucose",
      "Tremor/agitation"
    ],
    "importantInvestigations": [
      "ECG if palpitations or arrhythmia",
      "Blood pressure and heart rate"
    ]
  },
  "HIBISCUS": {
    "halfLife": "Not applicable (herbal; constituents metabolised within hours)",
    "sideEffects": [
      "GI upset",
      "Dizziness/hypotension",
      "Headache",
      "Diarrhoea"
    ],
    "interactions": [
      "Antihypertensives - additive blood pressure lowering",
      "Diabetes medications - possible additive glucose lowering",
      "Hydrochlorothiazide - variable response"
    ],
    "monitor": [
      "Blood pressure",
      "Blood glucose if diabetic",
      "Gastrointestinal tolerance"
    ],
    "importantInvestigations": [
      "None routine"
    ]
  },
  "HYALURONAN": {
    "halfLife": "Not applicable (intra-articular/joint lubricant; clearance over days)",
    "sideEffects": [
      "Injection-site pain/swelling",
      "Joint effusion",
      "Rash",
      "Rare anaphylaxis"
    ],
    "interactions": [
      "Anticoagulants - injection-site bleeding risk",
      "Concurrent intra-articular injections - spacing per protocol",
      "Other viscosupplementation - avoid duplication"
    ],
    "monitor": [
      "Injection-site reaction",
      "Joint pain/swelling",
      "Systemic allergic signs"
    ],
    "importantInvestigations": [
      "None routine"
    ]
  },
  "HYDROXYCHLOROQUINE SULPHATE": {
    "halfLife": "About 20-40 days (large tissue distribution; terminal)",
    "sideEffects": [
      "GI upset",
      "Skin rash/itching",
      "Retinal toxicity (long-term)",
      "QT prolongation/arrhythmia",
      "Hypoglycaemia",
      "Myopathy"
    ],
    "interactions": [
      "Digoxin - increased digoxin levels/arrhythmia",
      "QT-prolonging drugs - additive arrhythmia risk",
      "Antacids/PPIs - reduced absorption",
      "Cyclosporine - increased levels"
    ],
    "monitor": [
      "Ophthalmologic exam (annual after 5 years, earlier if risk)",
      "ECG/QT if cardiac risk",
      "Blood glucose"
    ],
    "importantInvestigations": [
      "Dilated retinal examination",
      "ECG if QT risk",
      "CBC/renal/hepatic if prolonged"
    ]
  },
  "HYDROXYETHYL STARCH": {
    "halfLife": "About 4-12 hours (renal clearance; longer for high-molecular-weight fractions)",
    "sideEffects": [
      "Anaphylaxis",
      "Acute kidney injury",
      "Coagulopathy/bleeding",
      "Pruritus",
      "Volume overload"
    ],
    "interactions": [
      "Anticoagulants/antiplatelets - additive bleeding with coagulopathy",
      "Nephrotoxic drugs - AKI risk",
      "Other starch/HES products - avoid duplicate"
    ],
    "monitor": [
      "Renal function/creatinine",
      "Coagulation (INR/platelets/fibrinogen)",
      "Volume status and urine output"
    ],
    "importantInvestigations": [
      "Creatinine/eGFR",
      "Coagulation profile if prolonged or large volume"
    ]
  },
  "HYOSCINE + PARACETAMOL(ACETAMINOPHEN)": {
    "halfLife": "Hyoscine ~4-5 h (butylscopolamine ~2.5 h); paracetamol ~2-3 h",
    "sideEffects": [
      "Dry mouth",
      "Blurred vision",
      "Constipation",
      "Urinary retention",
      "Drowsiness",
      "Nausea"
    ],
    "interactions": [
      "Additive anticholinergic effects with antihistamines and tricyclics",
      "Paracetamol with warfarin can raise INR",
      "Alcohol increases paracetamol hepatotoxicity risk"
    ],
    "monitor": [
      "Hydration and urine output",
      "Constipation and bowel habit",
      "LFTs if prolonged paracetamol use"
    ],
    "importantInvestigations": [
      "Paracetamol level in overdose",
      "LFTs and renal function",
      "Blood pressure and heart rate"
    ]
  },
  "HYPROMELLOSE": {
    "halfLife": "Not systemic; tear-film residence of minutes (often <30 min)",
    "sideEffects": [
      "Transient stinging or burning",
      "Blurred vision",
      "Sticky residue on lashes",
      "Mild conjunctival irritation"
    ],
    "interactions": [
      "No clinically significant systemic interactions",
      "Contact lens wear may require removal per product advice",
      "Repeat dosing with other eye drops needs spacing"
    ],
    "monitor": [
      "Ocular comfort and frequency of use",
      "Signs of conjunctival irritation",
      "Corneal or lid irritation if used excessively"
    ],
    "importantInvestigations": [
      "Tear break-up time",
      "Ocular surface staining",
      "Slit-lamp examination if persistent symptoms"
    ]
  },
  "IBUPROFEN + LEVOMENTHOL": {
    "halfLife": "Ibuprofen ~2 h (roughly 1.8-2 h); levomenthol variable after topical use",
    "sideEffects": [
      "Heartburn or stomach pain",
      "Nausea",
      "Dizziness",
      "Rash or contact dermatitis",
      "Headache",
      "Bleeding tendency"
    ],
    "interactions": [
      "Anticoagulants or antiplatelets increase bleeding risk",
      "ACE inhibitors, ARBs and diuretics reduce renal function",
      "Other NSAIDs or aspirin add GI and bleeding risk"
    ],
    "monitor": [
      "Stomach pain, black stools or vomiting blood",
      "Kidney function and blood pressure",
      "Skin reaction at application site"
    ],
    "importantInvestigations": [
      "Serum creatinine and eGFR",
      "Liver enzymes",
      "Full blood count if bleeding suspected"
    ]
  },
  "IBUPROFEN + METHOCARBAMOL": {
    "halfLife": "Methocarbamol ~2 h (prolonged in renal impairment); ibuprofen ~2 h",
    "sideEffects": [
      "Drowsiness",
      "Dizziness",
      "Nausea",
      "Constipation",
      "Rash",
      "Sedation"
    ],
    "interactions": [
      "Alcohol and other CNS depressants add sedation",
      "Anticoagulants increase bleeding risk",
      "Renal impairment prolongs methocarbamol effects"
    ],
    "monitor": [
      "Sedation and level of alertness",
      "Stomach upset and bowel habit",
      "Blood pressure and heart rate"
    ],
    "importantInvestigations": [
      "Renal function",
      "Liver enzymes",
      "Full blood count if bruising or bleeding"
    ]
  },
  "INDACATEROL + GLYCOPYRRONIUM": {
    "halfLife": "Indacaterol ~24-34 h; glycopyrronium ~20-30 h",
    "sideEffects": [
      "Tremor",
      "Palpitations",
      "Dry mouth",
      "Urinary retention",
      "Cough",
      "Headache"
    ],
    "interactions": [
      "Other beta-agonists add tachycardia and tremor",
      "Other anticholinergics add dry mouth and retention",
      "QT-prolonging drugs may add arrhythmia risk"
    ],
    "monitor": [
      "Heart rate and blood pressure",
      "Lung function and symptom control",
      "Potassium and glucose if high-dose therapy"
    ],
    "importantInvestigations": [
      "Electrocardiogram",
      "Serum potassium",
      "Spirometry or FEV1 response"
    ]
  },
  "INTERFERON BETA-1A": {
    "halfLife": "Approx 10-15 h after subcutaneous injection",
    "sideEffects": [
      "Flu-like symptoms",
      "Injection-site reactions",
      "Headache",
      "Fatigue",
      "Depression",
      "Leukopenia"
    ],
    "interactions": [
      "Other interferons or immunomodulators may add effects",
      "Anticoagulants may need monitoring with therapy",
      "Liver-toxic drugs increase hepatotoxicity risk"
    ],
    "monitor": [
      "Mood and suicidal thoughts",
      "Injection-site reactions",
      "White cell count and liver enzymes"
    ],
    "importantInvestigations": [
      "Full blood count",
      "Liver enzymes",
      "Neutralising antibody testing if response wanes"
    ]
  },
  "IOPAMIDOL": {
    "halfLife": "Approx 1.5-2 h, renal clearance",
    "sideEffects": [
      "Nausea",
      "Metallic taste",
      "Warm flush",
      "Urticaria",
      "Vomiting",
      "Anaphylactoid reaction"
    ],
    "interactions": [
      "Metformin increases lactic acidosis risk",
      "Other nephrotoxins add kidney injury risk",
      "Beta-blockers may mask tachycardia from reaction"
    ],
    "monitor": [
      "Hydration and urine output",
      "Blood pressure and heart rate",
      "Signs of allergy or breathing difficulty"
    ],
    "importantInvestigations": [
      "Serum creatinine and eGFR before and after",
      "Blood glucose if metformin is used",
      "Urinalysis if contrast-associated kidney injury suspected"
    ]
  },
  "IOPROMIDE": {
    "halfLife": "Approx 2 h, renal clearance",
    "sideEffects": [
      "Nausea",
      "Vomiting",
      "Warm flush",
      "Urticaria",
      "Metallic taste",
      "Anaphylactoid reaction"
    ],
    "interactions": [
      "Metformin increases lactic acidosis risk",
      "Other nephrotoxins add kidney injury risk",
      "Phenothiazines or beta-blockers may mask early reaction signs"
    ],
    "monitor": [
      "Hydration and renal output",
      "Vital signs and allergy monitoring",
      "Kidney function if high dose or renal impairment"
    ],
    "importantInvestigations": [
      "Serum creatinine and eGFR",
      "Blood glucose if metformin is used",
      "Urine output and creatinine trend"
    ]
  },
  "IRON + LACTOFERRIN + ZINC + FOLIC ACID": {
    "halfLife": "Not applicable as a supplement; iron and folic acid act over hours",
    "sideEffects": [
      "Constipation",
      "Dark stools",
      "Nausea",
      "Abdominal discomfort",
      "Zinc-induced copper deficiency",
      "Metallic taste"
    ],
    "interactions": [
      "Levothyroxine, tetracyclines, quinolones and bisphosphonates bind iron and reduce absorption",
      "Calcium or antacids reduce iron absorption",
      "High-dose zinc can deplete copper"
    ],
    "monitor": [
      "Bowel habit and constipation",
      "Haemoglobin and ferritin response",
      "Copper status if long-term zinc is used"
    ],
    "importantInvestigations": [
      "Full blood count",
      "Ferritin and iron studies",
      "Serum copper and zinc"
    ]
  },
  "IRON + VITAMIN C": {
    "halfLife": "Not applicable as a supplement; iron absorption and action over hours",
    "sideEffects": [
      "Constipation",
      "Dark stools",
      "Nausea",
      "Abdominal pain",
      "Diarrhoea",
      "Metallic taste"
    ],
    "interactions": [
      "Levothyroxine and tetracyclines/quinolones reduce iron absorption",
      "Antacids and calcium reduce iron absorption",
      "High-dose vitamin C may increase iron absorption and oxidative stress"
    ],
    "monitor": [
      "Stool pattern and constipation",
      "Haemoglobin and ferritin response",
      "Tolerance and GI symptoms"
    ],
    "importantInvestigations": [
      "Full blood count",
      "Ferritin and transferrin saturation",
      "Renal function if high-dose iron"
    ]
  },
  "IRON + ZINC + COPPER + MOLYBDENUM + VITAMINS(B1 + B2 + B3 + B5 + B6 + B7 + B8 + B9 + B12) + BETA-CAROTENE + VITAMIN C + VITAMIN E": {
    "halfLife": "Not applicable as a multivitamin; individual vitamins act over hours to weeks",
    "sideEffects": [
      "Nausea",
      "Constipation",
      "Dark stools",
      "Headache",
      "Diarrhoea",
      "Skin rash"
    ],
    "interactions": [
      "Levothyroxine and antibiotics such as tetracyclines/quinolones bind minerals and reduce absorption",
      "Antacids reduce absorption of iron and zinc",
      "High-dose vitamin E may increase bleeding risk with anticoagulants"
    ],
    "monitor": [
      "GI tolerance and bowel habit",
      "Haemoglobin and ferritin",
      "Zinc and copper balance if long-term use"
    ],
    "importantInvestigations": [
      "Full blood count",
      "Ferritin and iron studies",
      "Serum zinc and copper"
    ]
  },
  "IVY + LICORICE + THYME": {
    "halfLife": "Glycyrrhizin metabolites act over hours; ivy and thyme extracts are not well characterised",
    "sideEffects": [
      "Raised blood pressure",
      "Swelling of ankles",
      "Low potassium",
      "Muscle weakness",
      "Headache",
      "Digestive upset"
    ],
    "interactions": [
      "Diuretics and ACE inhibitors/ARBs worsen potassium loss",
      "Digoxin toxicity risk with hypokalaemia",
      "Corticosteroids add fluid retention and hypertension"
    ],
    "monitor": [
      "Blood pressure and ankle swelling",
      "Serum potassium",
      "Symptoms of low potassium such as weakness and cramps"
    ],
    "importantInvestigations": [
      "Serum potassium and sodium",
      "Blood pressure monitoring",
      "Renin and aldosterone if pseudoaldosteronism suspected"
    ]
  },
  "IVY + THYME + LICORICE": {
    "halfLife": "Glycyrrhizin metabolites act over hours; other extracts are not well characterised",
    "sideEffects": [
      "Raised blood pressure",
      "Peripheral oedema",
      "Low potassium",
      "Weakness",
      "Headache",
      "Nausea"
    ],
    "interactions": [
      "Diuretics and ACE inhibitors/ARBs increase hypokalaemia risk",
      "Digoxin toxicity with low potassium",
      "Licorice with corticosteroids worsens fluid retention"
    ],
    "monitor": [
      "Blood pressure and oedema",
      "Serum potassium",
      "Electrolyte and fluid status"
    ],
    "importantInvestigations": [
      "Serum potassium and sodium",
      "Blood pressure",
      "Renal function if prolonged use"
    ]
  },
  "IVY EXTRACT": {
    "halfLife": "Not well characterised; leaf extracts act locally on mucus clearance",
    "sideEffects": [
      "Nausea",
      "Abdominal discomfort",
      "Diarrhoea",
      "Mild allergic rash",
      "Drowsiness"
    ],
    "interactions": [
      "No major systemic interactions expected",
      "Respiratory depressants may add sedation if systemic absorption occurs",
      "Other expectorants may add GI irritation"
    ],
    "monitor": [
      "Cough and sputum production",
      "GI tolerance",
      "Allergic skin or breathing symptoms"
    ],
    "importantInvestigations": [
      "No routine laboratory test",
      "Chest examination if symptoms persist",
      "Allergy assessment if rash or wheeze"
    ]
  },
  "KAMIGEN E + KAMIGEN K + HYDROLYZED LUPIN PROTEIN + HORDEUM VULGARE + URTICA DIOICA GERM OIL + COFFEE ARABICA FRUIT EXT.": {
    "halfLife": "Not applicable as a supplement; vitamins and plant extracts act over hours to weeks",
    "sideEffects": [
      "Nausea",
      "Diarrhoea",
      "Headache",
      "Skin rash",
      "Lupin allergy symptoms",
      "Insomnia from caffeine-containing extract"
    ],
    "interactions": [
      "Vitamin K may reduce warfarin effect",
      "Lupin protein may cross-react with peanut allergy",
      "Caffeine-containing extracts add stimulant effects"
    ],
    "monitor": [
      "GI tolerance and bowel habit",
      "Bleeding or INR if on vitamin K antagonists",
      "Allergy symptoms after first doses"
    ],
    "importantInvestigations": [
      "INR if on warfarin",
      "Full blood count",
      "Allergy assessment if rash or swelling"
    ]
  },
  "KERATIN + PROTEIN + COLLAGEN + CAVIAR": {
    "halfLife": "Protein and amino acids are metabolised within hours; collagen hydrolysate has no defined half-life",
    "sideEffects": [
      "Nausea",
      "Diarrhoea",
      "Abdominal fullness",
      "Fish or caviar allergy",
      "Headache"
    ],
    "interactions": [
      "High protein intake may be unsuitable in advanced kidney disease",
      "Fish or caviar allergy is the main interaction concern",
      "Protein may affect some drug absorption if taken with supplements"
    ],
    "monitor": [
      "Appetite and GI tolerance",
      "Allergy symptoms",
      "Renal function in at-risk patients"
    ],
    "importantInvestigations": [
      "Serum creatinine and eGFR",
      "Albumin or nutritional markers if malnutrition suspected",
      "Allergy assessment"
    ]
  },
  "KETAMINE": {
    "halfLife": "Effect 5-15 min; plasma half-life ~2-3 h",
    "sideEffects": [
      "Dissociation",
      "Emergence delirium",
      "Nystagmus",
      "Nausea",
      "Vomiting",
      "High blood pressure"
    ],
    "interactions": [
      "CNS depressants and opioids add sedation and respiratory risk",
      "Sympathomimetics may add tachycardia and hypertension",
      "Anticholinergics may increase secretions"
    ],
    "monitor": [
      "Sedation and airway protection",
      "Blood pressure and heart rate",
      "Breathing and secretions"
    ],
    "importantInvestigations": [
      "Electrocardiogram",
      "Blood pressure and oxygen saturation",
      "Clinical assessment of orientation and pain"
    ]
  },
  "L-CARNITINE + L-ARGININE + TAURINE + CAFFEINE + VITAMIN B": {
    "halfLife": "Caffeine ~3-5 h; arginine and taurine act within hours; carnitine is recycled",
    "sideEffects": [
      "Restlessness",
      "Insomnia",
      "Palpitations",
      "Nausea",
      "Headache",
      "Tremor"
    ],
    "interactions": [
      "Other stimulants and MAOIs add cardiovascular effects",
      "Antihypertensives may oppose blood-pressure effects",
      "Caffeine may worsen anxiety and sleep"
    ],
    "monitor": [
      "Heart rate and blood pressure",
      "Sleep and anxiety",
      "GI tolerance"
    ],
    "importantInvestigations": [
      "Electrocardiogram if palpitations",
      "Blood pressure monitoring",
      "Serum electrolytes if heavy use"
    ]
  },
  "L-CARNITINE L-TARTRATE + ZINC": {
    "halfLife": "Carnitine and zinc are not classically described by a single half-life; effects are cumulative",
    "sideEffects": [
      "Nausea",
      "Diarrhoea",
      "Metallic taste",
      "Abdominal discomfort",
      "Copper deficiency with long-term zinc",
      "Headache"
    ],
    "interactions": [
      "Tetracyclines and quinolones bind zinc and reduce absorption",
      "Iron and calcium compete with zinc absorption",
      "Levothyroxine may be affected by mineral supplements"
    ],
    "monitor": [
      "Bowel habit and nausea",
      "Zinc and copper status if long-term",
      "Tolerance to mineral supplements"
    ],
    "importantInvestigations": [
      "Serum zinc and copper",
      "Full blood count",
      "Renal function if high-dose"
    ]
  },
  "LABETALOL": {
    "halfLife": "Approx 5-8 h",
    "sideEffects": [
      "Low blood pressure",
      "Slow heart rate",
      "Dizziness",
      "Fatigue",
      "Drowsiness",
      "Shortness of breath"
    ],
    "interactions": [
      "Other beta-blockers or calcium channel blockers add hypotension and bradycardia",
      "Ergotamines may cause vasoconstriction",
      "Phenothiazines may worsen orthostatic hypotension"
    ],
    "monitor": [
      "Blood pressure and heart rate",
      "Dizziness and fainting",
      "Respiratory status if wheeze"
    ],
    "importantInvestigations": [
      "Electrocardiogram",
      "Blood pressure and heart rate monitoring",
      "Blood glucose in diabetes"
    ]
  },
  "LACTOBACILLUS": {
    "halfLife": "Transient; colonisation is not permanent and effects are local in the gut",
    "sideEffects": [
      "Gas and bloating",
      "Mild diarrhoea",
      "Abdominal cramps",
      "Nausea"
    ],
    "interactions": [
      "Antibiotics may reduce probiotic viability",
      "Immunosuppression carries a rare risk of bacteraemia",
      "No major interactions with most drugs"
    ],
    "monitor": [
      "Bowel habit and gas",
      "Diarrhoea or abdominal pain",
      "Immune status in high-risk patients"
    ],
    "importantInvestigations": [
      "No routine laboratory test",
      "Stool studies if diarrhoea persists",
      "Clinical review if fever or severe symptoms"
    ]
  },
  "LACTOFERRIN + OMEGA-3 + PROBIOTICS": {
    "halfLife": "Omega-3 has a half-life of hours; lactoferrin and probiotics are transient or local",
    "sideEffects": [
      "Fishy burps",
      "Nausea",
      "Diarrhoea",
      "Bloating",
      "Loose stools",
      "Rash"
    ],
    "interactions": [
      "High-dose omega-3 may add bleeding risk with anticoagulants",
      "Antibiotics may reduce probiotic benefit",
      "Immunosuppression carries a rare infection risk with probiotics"
    ],
    "monitor": [
      "GI tolerance and bowel habit",
      "Bleeding signs if on anticoagulants",
      "Fish or allergy symptoms"
    ],
    "importantInvestigations": [
      "Lipid profile if used long term",
      "Full blood count if bleeding",
      "Stool assessment if diarrhoea"
    ]
  },
  "LAMIVUDINE": {
    "halfLife": "Approx 5-7 h, renal clearance",
    "sideEffects": [
      "Nausea",
      "Headache",
      "Fatigue",
      "Insomnia",
      "Lactic acidosis",
      "Peripheral neuropathy"
    ],
    "interactions": [
      "Nephrotoxic drugs increase lamivudine levels",
      "Other antivirals may have additive effects",
      "Didanosine or other nucleoside analogues may add mitochondrial toxicity"
    ],
    "monitor": [
      "Renal function and dose adjustment",
      "Viral load and HIV suppression",
      "Liver enzymes and symptoms of hepatitis B reactivation"
    ],
    "importantInvestigations": [
      "HIV viral load",
      "HBV DNA if hepatitis B coinfection",
      "Serum creatinine and full blood count"
    ]
  },
  "LATANOPROST + TIMOLOL": {
    "halfLife": "Latanoprost ~17 min systemic; timolol ~2-3 h",
    "sideEffects": [
      "Conjunctival redness",
      "Eyebrow or eyelash growth",
      "Blurred vision",
      "Slow heart rate",
      "Low blood pressure",
      "Bronchospasm"
    ],
    "interactions": [
      "Other beta-blockers add bradycardia and hypotension",
      "Calcium channel blockers may add hypotension",
      "Digoxin and insulin may interact with beta-blockade"
    ],
    "monitor": [
      "Eye pressure and visual symptoms",
      "Heart rate and blood pressure",
      "Breathing and wheeze"
    ],
    "importantInvestigations": [
      "Intraocular pressure",
      "Heart rate and blood pressure",
      "Electrocardiogram if bradycardia"
    ]
  },
  "LEUPROLIDE ACETATE": {
    "halfLife": "Depot effect over weeks; gonadotropin suppression after about 2-4 weeks",
    "sideEffects": [
      "Hot flushes",
      "Bone aches",
      "Injection-site reaction",
      "Fatigue",
      "Mood changes",
      "Vaginal dryness"
    ],
    "interactions": [
      "GnRH antagonists may block the initial flare",
      "Tamoxifen may add hormonal effects",
      "Drugs affecting bone health may worsen bone loss"
    ],
    "monitor": [
      "Hot flushes and mood",
      "Bone density and pain",
      "Prostate or breast symptoms as relevant"
    ],
    "importantInvestigations": [
      "Prostate-specific antigen",
      "Sex hormone levels",
      "Bone density scan"
    ]
  },
  "LEVOBUNOLOL": {
    "halfLife": "Approx 2-3 h",
    "sideEffects": [
      "Slow heart rate",
      "Low blood pressure",
      "Fatigue",
      "Dizziness",
      "Bronchospasm",
      "Cold hands"
    ],
    "interactions": [
      "Other beta-blockers add bradycardia",
      "Calcium channel blockers may add hypotension",
      "Digitalis may add bradycardia"
    ],
    "monitor": [
      "Heart rate and blood pressure",
      "Breathing and wheeze",
      "Dizziness and fainting"
    ],
    "importantInvestigations": [
      "Electrocardiogram",
      "Heart rate and blood pressure",
      "Respiratory assessment"
    ]
  },
  "LEVODROPROPIZINE": {
    "halfLife": "Approx 4-6 h",
    "sideEffects": [
      "Drowsiness",
      "Dry mouth",
      "Constipation",
      "Blurred vision",
      "Urinary retention",
      "Headache"
    ],
    "interactions": [
      "Alcohol and CNS depressants add sedation",
      "Other anticholinergics add dry mouth and retention",
      "MAOIs may add hypertensive effects"
    ],
    "monitor": [
      "Sedation and alertness",
      "Bowel and bladder function",
      "Vision and dryness"
    ],
    "importantInvestigations": [
      "No routine laboratory test",
      "Electrocardiogram if overdose",
      "Clinical assessment of sedation"
    ]
  },
  "LIP CARE": {
    "halfLife": "Not applicable; topical product with no meaningful systemic half-life",
    "sideEffects": [
      "Contact dermatitis",
      "Stinging",
      "Dryness",
      "Allergic swelling"
    ],
    "interactions": [
      "No clinically significant systemic interactions",
      "Occlusive products may trap heat or moisture",
      "Other topical products may overlap or irritate"
    ],
    "monitor": [
      "Lip hydration and cracking",
      "Skin reaction or allergy",
      "Symptom relief with regular use"
    ],
    "importantInvestigations": [
      "No routine laboratory test",
      "Skin examination if persistent rash",
      "Allergy patch testing if contact dermatitis suspected"
    ]
  },
  "LOPERAMIDE + SIMETHICONE": {
    "halfLife": "Loperamide ~10-15 h; simethicone is not absorbed",
    "sideEffects": [
      "Constipation",
      "Abdominal distension",
      "Drowsiness",
      "Dry mouth",
      "Dizziness",
      "Toxic megacolon in severe cases"
    ],
    "interactions": [
      "CYP3A4 or P-gp inhibitors may raise loperamide levels",
      "Anticholinergics add constipation and retention",
      "Other antidiarrheals may mask infection"
    ],
    "monitor": [
      "Bowel pattern and constipation",
      "Abdominal pain and bloating",
      "Signs of infection or toxic megacolon"
    ],
    "importantInvestigations": [
      "Stool studies if infection suspected",
      "Electrolytes if severe diarrhoea",
      "Clinical assessment for red-flag diarrhoea"
    ]
  },
  "MAGALDRATE + SIMETHICONE": {
    "halfLife": "Antacid is not systemically absorbed; simethicone is not absorbed",
    "sideEffects": [
      "Constipation",
      "Diarrhoea",
      "Nausea",
      "Abdominal discomfort",
      "Headache"
    ],
    "interactions": [
      "Tetracyclines, quinolones, levothyroxine and iron bind the antacid and reduce absorption",
      "Other drugs should be spaced from antacid doses",
      "High magnesium loads risk hypermagnesaemia in kidney disease"
    ],
    "monitor": [
      "Bowel habit",
      "Stomach upset and nausea",
      "Kidney function if frequent use"
    ],
    "importantInvestigations": [
      "Serum magnesium and phosphate if prolonged use",
      "Renal function",
      "Drug levels for interacting medicines"
    ]
  },
  "MAGNESIUM + PYRIDOXINE(VITAMIN B6)": {
    "halfLife": "Magnesium is excreted over hours; pyridoxine half-life is roughly hours",
    "sideEffects": [
      "Diarrhoea",
      "Nausea",
      "Abdominal cramps",
      "Low blood pressure",
      "Headache",
      "Nerve tingling with high-dose B6"
    ],
    "interactions": [
      "Tetracyclines and quinolones bind magnesium and reduce absorption",
      "Bisphosphonates and levothyroxine need spacing from magnesium",
      "High-dose pyridoxine can cause neuropathy"
    ],
    "monitor": [
      "Bowel habit and diarrhoea",
      "Blood pressure",
      "Numbness or tingling if high-dose B6"
    ],
    "importantInvestigations": [
      "Serum magnesium",
      "Renal function",
      "Full blood count or B6 level if deficiency suspected"
    ]
  },
  "MAGNESIUM SULPHATE": {
    "halfLife": "Effect within minutes; plasma half-life roughly 20-30 min",
    "sideEffects": [
      "Flushing",
      "Low blood pressure",
      "Diarrhoea",
      "Drowsiness",
      "Slow breathing",
      "Loss of deep tendon reflexes"
    ],
    "interactions": [
      "Calcium may antagonise magnesium effects",
      "Neuromuscular blockers may add paralysis",
      "CNS depressants add sedation and respiratory depression"
    ],
    "monitor": [
      "Deep tendon reflexes and breathing",
      "Blood pressure and heart rate",
      "Urine output"
    ],
    "importantInvestigations": [
      "Serum magnesium and calcium",
      "Renal function",
      "Respiratory rate and oxygen saturation"
    ]
  },
  "MEBEVERINE + SULPIRIDE": {
    "halfLife": "Mebeverine ~2 h; sulpiride ~5-8 h",
    "sideEffects": [
      "Drowsiness",
      "Dry mouth",
      "Constipation",
      "Restlessness",
      "Muscle stiffness",
      "Menstrual changes"
    ],
    "interactions": [
      "Other antipsychotics or antidepressants add sedation and extrapyramidal effects",
      "CNS depressants add drowsiness",
      "QT-prolonging drugs may add arrhythmia risk"
    ],
    "monitor": [
      "Sedation and alertness",
      "Movement and extrapyramidal symptoms",
      "QT risk factors"
    ],
    "importantInvestigations": [
      "Electrocardiogram or QTc if risk",
      "Full blood count",
      "Liver enzymes"
    ]
  },
  "MECLOFENOXATE": {
    "halfLife": "Short-acting choline ester; effect over hours",
    "sideEffects": [
      "Miosis",
      "Headache",
      "Nausea",
      "Increased salivation and sweating",
      "Slow heart rate",
      "Muscle fasciculation"
    ],
    "interactions": [
      "Anticholinergics reverse the effect",
      "Other cholinergics add cholinergic effects",
      "Drugs prolonging QT or causing bradycardia may add risk"
    ],
    "monitor": [
      "Eye pressure and visual acuity",
      "Pupil size and accommodation",
      "Heart rate and sweating"
    ],
    "importantInvestigations": [
      "Intraocular pressure",
      "Visual field testing",
      "Heart rate and clinical cholinergic monitoring"
    ]
  },
  "MEDICAL GRADE HONEY + CMC + LANOLIN + VIT C + VIT E": {
    "halfLife": "Not applicable; topical occlusive dressing with minimal systemic absorption",
    "sideEffects": [
      "Contact dermatitis or allergic skin reaction",
      "Wound maceration or moisture-associated skin damage",
      "Transient honey odor or staining",
      "Local irritation or redness"
    ],
    "interactions": [
      "No major systemic drug interactions expected",
      "Avoid combining with other topical agents until skin tolerance is confirmed",
      "Use caution with occlusive dressings if skin maceration occurs"
    ],
    "monitor": [
      "Wound healing and dressing adherence",
      "Signs of local infection or increasing exudate",
      "Skin irritation or allergic reaction"
    ],
    "importantInvestigations": [
      "Wound swab culture if infection is suspected",
      "Inflammatory markers only if systemic infection is suspected",
      "Dressing change frequency and skin condition assessment"
    ]
  },
  "MEMANTINE + DONEPEZIL": {
    "halfLife": "Memantine about 60-80 hours; donepezil about 70 hours",
    "sideEffects": [
      "Dizziness or headache",
      "Nausea, diarrhea, or constipation",
      "Bradycardia or heart block",
      "Confusion, agitation, or hallucinations",
      "Weight loss or poor appetite"
    ],
    "interactions": [
      "Memantine with NSAIDs or antiplatelets increases bleeding risk",
      "Memantine with urinary alkalinizers raises levels",
      "Donepezil with anticholinergics reduces effect",
      "Donepezil with beta-blockers or other bradycardic drugs may worsen bradycardia"
    ],
    "monitor": [
      "Heart rate and blood pressure",
      "Cognitive and functional response",
      "Weight, appetite, and GI tolerance",
      "Falls and neurological status"
    ],
    "importantInvestigations": [
      "Electrocardiogram if bradycardia or conduction disease",
      "Renal and hepatic function before dose changes",
      "Review of all anticholinergic and CNS-active medicines"
    ]
  },
  "MENTHOL + EUCALYPTUS + CAMPHOR + METHYL SALICYLATE": {
    "halfLife": "Methyl salicylate salicylate about 2-3 hours after systemic absorption; topical agents act locally",
    "sideEffects": [
      "Skin burning or irritation",
      "Contact dermatitis or urticaria",
      "Salicylate toxicity with extensive use or occlusion",
      "Tinnitus, nausea, or dizziness in toxicity"
    ],
    "interactions": [
      "Warfarin or other anticoagulants increase bleeding risk",
      "Other topical salicylates or NSAIDs increase salicylate exposure",
      "Methotrexate may be affected by salicylates",
      "Avoid occlusive wraps or heating pads that increase absorption"
    ],
    "monitor": [
      "Skin irritation and reaction extent",
      "Signs of salicylate toxicity with large-area use",
      "INR if on warfarin",
      "Hepatic and renal function in prolonged high-dose use"
    ],
    "importantInvestigations": [
      "Serum salicylate level if toxicity is suspected",
      "INR for warfarin users",
      "LFTs and renal function if extensive prolonged use"
    ]
  },
  "MESNA": {
    "halfLife": "About 1-2 hours; rapidly renally excreted",
    "sideEffects": [
      "Nausea, vomiting, or metallic taste",
      "Diarrhea or abdominal discomfort",
      "Reddish-orange urine discoloration",
      "Hypersensitivity or rash"
    ],
    "interactions": [
      "Co-administration with cyclophosphamide or ifosfamide is the intended use",
      "Other nephrotoxic or myelosuppressive chemotherapy increases toxicity risk",
      "Hydration status affects urinary recovery"
    ],
    "monitor": [
      "Urine color and output",
      "Hydration and GI tolerance",
      "Hematologic and renal toxicity from background chemotherapy",
      "Signs of urothelial irritation"
    ],
    "importantInvestigations": [
      "Urinalysis and urine color monitoring",
      "CBC and renal function during chemotherapy",
      "Urine cytology or cystoscopy if urothelial symptoms"
    ]
  },
  "METHIONINE + PARACETAMOL(ACETAMINOPHEN)": {
    "halfLife": "Paracetamol about 2-3 hours; methionine is an amino acid with rapid utilization",
    "sideEffects": [
      "Nausea, vomiting, or abdominal pain",
      "Hepatotoxicity in overdose or with alcohol",
      "Methionine-related irritability or nausea at high doses",
      "Rare allergic or skin reactions"
    ],
    "interactions": [
      "Paracetamol with warfarin raises INR",
      "Paracetamol with alcohol or other hepatotoxic drugs increases liver risk",
      "Methionine with anticholinergics may reduce absorption or effect",
      "Duplicate paracetamol-containing products increase overdose risk"
    ],
    "monitor": [
      "Liver function tests",
      "Paracetamol dose and total daily intake",
      "INR if warfarin is used",
      "Mental status and overdose history"
    ],
    "importantInvestigations": [
      "Paracetamol plasma level if overdose is suspected",
      "LFTs and INR",
      "Renal function and blood gas if severe toxicity"
    ]
  },
  "METHOCARBAMOL + PARACETAMOL(ACETAMINOPHEN)": {
    "halfLife": "Methocarbamol about 2 hours; paracetamol about 2-3 hours",
    "sideEffects": [
      "Drowsiness or dizziness",
      "Nausea or constipation",
      "Rash or rare serious skin reactions",
      "Paracetamol hepatotoxicity in overdose"
    ],
    "interactions": [
      "Alcohol and other CNS depressants increase sedation",
      "Opioids or sleep medicines add respiratory depression risk",
      "Warfarin may be affected by paracetamol",
      "Other paracetamol-containing products cause duplicate dosing"
    ],
    "monitor": [
      "Sedation, alertness, and fall risk",
      "Liver function tests",
      "Total daily paracetamol intake",
      "Blood pressure and dizziness"
    ],
    "importantInvestigations": [
      "LFTs if hepatotoxicity or overdose is suspected",
      "INR if warfarin is used",
      "Drug level or toxicology only if ingestion is unclear"
    ]
  },
  "METHOXSALEN=AMMOIDIN=XANTHOTOXIN": {
    "halfLife": "Short (hours); phototoxic skin effect persists for hours to days",
    "sideEffects": [
      "Nausea, headache, or dizziness",
      "Sunburn-like erythema or itching",
      "Hyperpigmentation or photoaging",
      "Cataract risk with inadequate eye protection",
      "Increased long-term skin cancer risk"
    ],
    "interactions": [
      "Photosensitizing drugs such as tetracyclines, sulfonamides, or isotretinoin increase effects",
      "Alcohol may worsen photosensitivity",
      "Sunlight and UVA exposure must be avoided after dosing",
      "Other PUVA agents or photochemotherapy should not be combined without specialist advice"
    ],
    "monitor": [
      "Skin response and photoprovocation results",
      "Eye examination for cataract risk",
      "Skin cancer surveillance",
      "Nausea and hydration"
    ],
    "importantInvestigations": [
      "Dermatologic examination and photoprovocation",
      "Ophthalmologic examination",
      "Liver function tests if systemic psoralens are used"
    ]
  },
  "METHYLPREDNISOLONE ACETATE": {
    "halfLife": "Methylprednisolone about 2-3 hours; acetate ester is a longer depot",
    "sideEffects": [
      "Injection site pain, swelling, or nodule",
      "Hyperglycemia and hypertension",
      "Insomnia or mood changes",
      "Adrenal suppression with repeated use",
      "Infection or skin atrophy at injection site"
    ],
    "interactions": [
      "NSAIDs increase GI ulcer risk",
      "Anticoagulants may have altered bleeding risk",
      "Live vaccines are contraindicated during significant immunosuppression",
      "Azole antifungals or rifampin alter steroid exposure"
    ],
    "monitor": [
      "Blood glucose and blood pressure",
      "Weight and fluid retention",
      "Mood, sleep, and adrenal symptoms",
      "Wound healing and injection site"
    ],
    "importantInvestigations": [
      "Blood glucose and electrolytes",
      "HbA1c in diabetes or long-term use",
      "Serum cortisol if adrenal insufficiency is suspected"
    ]
  },
  "METOLAZONE": {
    "halfLife": "About 6-10 hours; effect may last longer than plasma half-life",
    "sideEffects": [
      "Hypokalemia and hyponatremia",
      "Dehydration or dizziness",
      "Hyperglycemia",
      "Hyperuricemia or gout flare",
      "Allergic rash or blood dyscrasias"
    ],
    "interactions": [
      "Digoxin toxicity risk with low potassium",
      "Lithium levels may rise",
      "Other diuretics or ACE inhibitors alter electrolytes",
      "NSAIDs reduce diuretic effect and increase renal risk"
    ],
    "monitor": [
      "Potassium, sodium, and renal function",
      "Blood pressure and weight",
      "Glucose and uric acid",
      "Dehydration and dizziness"
    ],
    "importantInvestigations": [
      "Serum electrolytes and creatinine",
      "Blood glucose and uric acid",
      "ECG if arrhythmia or severe electrolyte abnormality"
    ]
  },
  "METOPROLOL SUCCINATE": {
    "halfLife": "Metoprolol about 3-4 hours; succinate extended-release once daily",
    "sideEffects": [
      "Bradycardia or hypotension",
      "Fatigue or dizziness",
      "Bronchospasm or wheeze",
      "Sexual dysfunction",
      "Depression or sleep changes"
    ],
    "interactions": [
      "Verapamil or diltiazem may cause bradycardia and hypotension",
      "Digoxin or amiodarone increase bradycardia risk",
      "NSAIDs may reduce antihypertensive effect",
      "Other antihypertensives or alcohol add hypotension"
    ],
    "monitor": [
      "Heart rate and blood pressure",
      "Heart failure symptoms and exercise tolerance",
      "Depression and sleep",
      "Renal function if combined with diuretics"
    ],
    "importantInvestigations": [
      "Heart rate and blood pressure assessment",
      "ECG if bradycardia or conduction disease",
      "Electrolytes if diuretics are used"
    ]
  },
  "MISOPROSTOL": {
    "halfLife": "About 20-40 minutes",
    "sideEffects": [
      "Diarrhea or abdominal cramps",
      "Nausea or vomiting",
      "Uterine contractions or cramping",
      "Heavy or prolonged bleeding",
      "Fever, chills, or headache"
    ],
    "interactions": [
      "Other prostaglandin or oxytocic agents may increase uterine effects",
      "NSAIDs may affect bleeding or uterine tone",
      "Magnesium or other CNS depressants may add sedation",
      "Pregnancy is contraindicated except for specified obstetric use"
    ],
    "monitor": [
      "Uterine activity and bleeding",
      "Blood pressure and heart rate",
      "GI tolerance and hydration",
      "Pregnancy status where relevant"
    ],
    "importantInvestigations": [
      "CBC and iron studies if bleeding is significant",
      "Ultrasound or fetal assessment in obstetric use",
      "Renal and hepatic function if prolonged use"
    ]
  },
  "MUCOPOLYSACHARIDE POLYSULFURIC ACID + SALICYLIC ACID": {
    "halfLife": "Topical; salicylic acid absorbed through skin with variable half-life",
    "sideEffects": [
      "Skin burning or irritation",
      "Dryness, peeling, or cracking",
      "Contact dermatitis",
      "Salicylate toxicity with large areas or occlusion"
    ],
    "interactions": [
      "Warfarin or other anticoagulants increase bleeding risk",
      "Other topical salicylates or keratolytics increase irritation",
      "Methotrexate may be affected by salicylates",
      "Avoid use on large broken skin or with occlusion"
    ],
    "monitor": [
      "Skin irritation and extent of use",
      "Signs of salicylate toxicity",
      "Wound healing",
      "INR if on warfarin"
    ],
    "importantInvestigations": [
      "Serum salicylate level if toxicity is suspected",
      "INR for warfarin users",
      "LFTs and renal function for extensive use"
    ]
  },
  "NEFOPAM": {
    "halfLife": "About 3-4 hours",
    "sideEffects": [
      "Dizziness or drowsiness",
      "Sweating or nausea",
      "Urinary retention",
      "Confusion or paradoxical excitation",
      "Seizures in overdose"
    ],
    "interactions": [
      "CNS depressants and alcohol increase sedation",
      "MAOIs or tricyclic antidepressants increase toxicity risk",
      "Other analgesics may add effects",
      "Urinary retention risk with anticholinergics"
    ],
    "monitor": [
      "Sedation and mental status",
      "Blood pressure and heart rate",
      "Urinary output and retention",
      "Pain control and seizure risk"
    ],
    "importantInvestigations": [
      "Urinalysis if urinary retention is suspected",
      "Blood pressure and ECG if cardiovascular symptoms",
      "Liver and renal function in prolonged use"
    ]
  },
  "NIGELLA SATIVA OIL": {
    "halfLife": "Not well established; likely short and variable",
    "sideEffects": [
      "Nausea or abdominal discomfort",
      "Diarrhea or loose stools",
      "Rash or allergic skin reaction",
      "Dizziness or low blood pressure"
    ],
    "interactions": [
      "Anticoagulants may increase bleeding risk",
      "Antihypertensives may add blood pressure lowering",
      "Diabetes medicines may alter glucose control",
      "Immunosuppressants may have theoretical CYP interactions"
    ],
    "monitor": [
      "GI symptoms and tolerance",
      "Blood pressure and dizziness",
      "Blood glucose if used for metabolic effects",
      "Allergy or rash"
    ],
    "importantInvestigations": [
      "Blood glucose and lipid panel if clinically indicated",
      "INR if anticoagulated",
      "Skin allergy assessment if rash occurs"
    ]
  },
  "NORADRENALINE": {
    "halfLife": "About 1-2 minutes",
    "sideEffects": [
      "Severe hypertension or headache",
      "Reflex bradycardia or arrhythmia",
      "Pulmonary edema",
      "Extravasation with tissue necrosis",
      "Anxiety or tremor"
    ],
    "interactions": [
      "Ergotamines may cause vasospasm",
      "Tricyclic antidepressants or MAOIs potentiate pressor effects",
      "Cocaine or other stimulants increase hypertension risk",
      "Diuretics or antihypertensives complicate blood pressure control"
    ],
    "monitor": [
      "Continuous blood pressure and heart rate",
      "Urine output and peripheral perfusion",
      "Infusion site for extravasation",
      "Mental status and pulmonary status"
    ],
    "importantInvestigations": [
      "Arterial line or frequent blood pressure monitoring",
      "ECG for arrhythmia",
      "Lactate or mixed venous oxygen if shock"
    ]
  },
  "NORFLOXACIN + TINIDAZOLE": {
    "halfLife": "Norfloxacin about 2-4 hours; tinidazole about 12-14 hours",
    "sideEffects": [
      "Nausea, diarrhea, or abdominal pain",
      "Headache or dizziness",
      "Photosensitivity or rash",
      "Metallic taste",
      "Tendon pain or rupture with fluoroquinolones",
      "Seizure or neuropathy risk"
    ],
    "interactions": [
      "Antacids, iron, calcium, or magnesium reduce norfloxacin absorption",
      "Warfarin may raise INR",
      "Alcohol causes disulfiram-like reaction with tinidazole",
      "Methotrexate or phenytoin levels may be affected"
    ],
    "monitor": [
      "GI tolerance and hydration",
      "Photosensitivity and tendon pain",
      "INR if warfarin is used",
      "Neurologic symptoms and renal function"
    ],
    "importantInvestigations": [
      "INR if warfarin is used",
      "Renal function before and during therapy",
      "Stool or culture studies if diarrhea persists"
    ]
  },
  "OBETICHOLIC ACID": {
    "halfLife": "About 100 hours (several days)",
    "sideEffects": [
      "Pruritus or rash",
      "Fatigue",
      "Diarrhea",
      "Increased LDL cholesterol",
      "Hepatic decompensation in advanced liver disease"
    ],
    "interactions": [
      "Bile acid sequestrants reduce absorption",
      "Rifampin or other enzyme inducers may alter levels",
      "Other hepatotoxic drugs add liver risk",
      "Cyclosporine may be affected"
    ],
    "monitor": [
      "Pruritus and GI tolerance",
      "Liver enzymes and bilirubin",
      "Platelets, albumin, and INR",
      "Lipid panel"
    ],
    "importantInvestigations": [
      "ALP, bilirubin, and liver enzymes",
      "Albumin, INR, and platelets",
      "Lipid panel"
    ]
  },
  "OLOPATADINE + MOMETASONE": {
    "halfLife": "Ocular and topical; systemic half-lives are not clinically significant",
    "sideEffects": [
      "Eye stinging or burning",
      "Blurred vision or dryness",
      "Headache or dry mouth",
      "Increased intraocular pressure or cataracts with steroid use",
      "Ocular irritation or allergic reaction"
    ],
    "interactions": [
      "Other topical steroids may increase steroid exposure",
      "Contact lenses may be affected by preservatives",
      "Systemic anticholinergics may add dry mouth",
      "Use with other ophthalmic medications requires spacing"
    ],
    "monitor": [
      "Intraocular pressure and eye examination",
      "Ocular irritation and vision",
      "Signs of ocular infection"
    ],
    "importantInvestigations": [
      "Intraocular pressure measurement",
      "Slit-lamp ocular examination",
      "Visual acuity if symptoms change"
    ]
  },
  "OMEGA-3 FISH OIL 1000 MG": {
    "halfLife": "Days; incorporation into cell membranes over weeks",
    "sideEffects": [
      "Fishy burp or nausea",
      "Diarrhea or loose stools",
      "Increased bleeding risk at high doses",
      "Possible LDL increase",
      "Allergic reaction"
    ],
    "interactions": [
      "Anticoagulants or antiplatelets may increase bleeding risk",
      "Other fish oil or omega-3 products duplicate dose",
      "Orlistat may reduce absorption",
      "High doses may affect platelet function"
    ],
    "monitor": [
      "Bleeding or bruising",
      "GI tolerance",
      "Lipid panel",
      "Fishy intolerance"
    ],
    "importantInvestigations": [
      "Lipid panel",
      "INR if anticoagulated",
      "Platelet function only if bleeding concern"
    ]
  },
  "OXAZEPAM": {
    "halfLife": "About 40-50 hours; active metabolite nordiazepam longer",
    "sideEffects": [
      "Sedation or drowsiness",
      "Dizziness or ataxia",
      "Confusion or memory impairment",
      "Respiratory depression with opioids",
      "Dependence or withdrawal"
    ],
    "interactions": [
      "Opioids, alcohol, and other CNS depressants increase respiratory depression",
      "Azole antifungals raise levels",
      "Rifampin reduces levels",
      "Other benzodiazepines add sedation"
    ],
    "monitor": [
      "Sedation and respiratory rate",
      "Falls and confusion",
      "Mood and withdrawal symptoms",
      "Liver function in hepatic impairment"
    ],
    "importantInvestigations": [
      "Clinical sedation and respiratory assessment",
      "Liver function tests if hepatic impairment or long-term use",
      "Withdrawal assessment if stopping"
    ]
  },
  "PANTHENOL + GLYCERIN + PARAFFIN OIL": {
    "halfLife": "Topical; not systemically significant",
    "sideEffects": [
      "Contact dermatitis or irritation",
      "Dryness or transient stinging",
      "Transient burning on application",
      "Rare allergic reaction"
    ],
    "interactions": [
      "No major systemic interactions expected",
      "Avoid combining with other topical products until tolerance is known",
      "Occlusive dressings may increase absorption if skin is broken"
    ],
    "monitor": [
      "Skin hydration and irritation",
      "Wound or skin condition"
    ],
    "importantInvestigations": [
      "Skin examination for dermatitis",
      "Patch testing if persistent allergic rash"
    ]
  },
  "PANTHENOL + VITAMIN E + JOJOBA OIL + ARGAN OIL + SHEA BUTTER + CAFFEINE": {
    "halfLife": "Topical; not systemically significant",
    "sideEffects": [
      "Contact dermatitis or irritation",
      "Acneiform or folliculitis-like eruption",
      "Stinging or dryness",
      "Rare allergic sensitization"
    ],
    "interactions": [
      "No major systemic interactions expected",
      "Other topical actives may increase irritation",
      "Occlusive dressings may increase penetration"
    ],
    "monitor": [
      "Skin tolerance and irritation",
      "Acne or folliculitis",
      "Allergic reaction"
    ],
    "importantInvestigations": [
      "Skin examination",
      "Patch testing if allergic rash persists"
    ]
  },
  "PARACETAMOL(ACETAMINOPHEN) + PHENYLEPHERINE": {
    "halfLife": "Paracetamol about 2-3 hours; phenylephrine about 2-3 hours",
    "sideEffects": [
      "Nervousness or insomnia",
      "Palpitations or increased blood pressure",
      "Tremor or sweating",
      "Nausea",
      "Paracetamol hepatotoxicity in overdose"
    ],
    "interactions": [
      "MAOIs or other sympathomimetics increase pressor effects",
      "Beta-blockers may oppose phenylephrine or alter blood pressure",
      "Warfarin may be affected by paracetamol",
      "Other paracetamol-containing products cause duplicate dosing"
    ],
    "monitor": [
      "Blood pressure and heart rate",
      "Sleep and anxiety",
      "Total daily paracetamol intake",
      "Liver function if overdose is possible"
    ],
    "importantInvestigations": [
      "Blood pressure and heart rate",
      "LFTs if overdose or liver symptoms",
      "INR if warfarin is used"
    ]
  },
  "PARACETAMOL(ACETAMINOPHEN) + VITAMIN C": {
    "halfLife": "Paracetamol about 2-3 hours; vitamin C about 2 hours",
    "sideEffects": [
      "Nausea or abdominal discomfort",
      "Diarrhea or loose stools",
      "Heartburn",
      "Kidney stone risk with high-dose vitamin C",
      "Paracetamol hepatotoxicity in overdose"
    ],
    "interactions": [
      "High-dose vitamin C may affect some laboratory tests",
      "Paracetamol with alcohol or other hepatotoxic drugs increases liver risk",
      "Other paracetamol-containing products duplicate dosing",
      "Warfarin effect may change with large vitamin C doses"
    ],
    "monitor": [
      "GI tolerance and hydration",
      "Total daily paracetamol intake",
      "Kidney function with high-dose vitamin C",
      "Liver function if overdose is suspected"
    ],
    "importantInvestigations": [
      "Renal function with high-dose vitamin C",
      "LFTs if overdose or liver symptoms",
      "Paracetamol level if overdose is suspected"
    ]
  },
  "PEFLOXACIN": {
    "halfLife": "About 4-8 hours",
    "sideEffects": [
      "Nausea or diarrhea",
      "Dizziness or insomnia",
      "Photosensitivity or rash",
      "Tendon pain or rupture",
      "QT prolongation or arrhythmia",
      "Seizures or neuropathy"
    ],
    "interactions": [
      "Antacids, iron, calcium, or magnesium reduce absorption",
      "Warfarin may raise INR",
      "NSAIDs increase seizure and CNS risk",
      "Tizanidine is contraindicated"
    ],
    "monitor": [
      "Tendon pain and movement",
      "Photosensitivity and rash",
      "QT and heart rate",
      "Renal function and GI tolerance"
    ],
    "importantInvestigations": [
      "ECG if QT risk or cardiac symptoms",
      "Renal function",
      "INR if warfarin is used"
    ]
  },
  "PEGINTERFERON ALFA - 2B": {
    "halfLife": "About 40 hours",
    "sideEffects": [
      "Flu-like symptoms or fever",
      "Fatigue or myalgia",
      "Depression or suicidal thoughts",
      "Neutropenia or thrombocytopenia",
      "Thyroid dysfunction",
      "Injection site reactions"
    ],
    "interactions": [
      "Ribavirin is used in combination for hepatitis C",
      "Other interferons or immunomodulators add effects",
      "Live vaccines are generally avoided",
      "CYP inducers may alter co-medications"
    ],
    "monitor": [
      "CBC and liver enzymes",
      "Thyroid function",
      "Mood and suicide risk",
      "Viral load or disease-specific markers"
    ],
    "importantInvestigations": [
      "CBC and LFTs",
      "TSH and thyroid function",
      "Depression screening"
    ]
  },
  "PENTOSAN POLYSULPHATE": {
    "halfLife": "About 3-6 hours",
    "sideEffects": [
      "Nausea or diarrhea",
      "Abdominal pain",
      "Headache",
      "Rash",
      "Hair loss",
      "Liver enzyme elevation"
    ],
    "interactions": [
      "Anticoagulants may increase bleeding risk",
      "Other drugs affecting platelet function add bleeding risk",
      "Renal impairment alters clearance",
      "No major food restrictions expected"
    ],
    "monitor": [
      "GI tolerance",
      "Liver enzymes",
      "Bleeding or bruising",
      "Urinary symptoms and hydration"
    ],
    "importantInvestigations": [
      "LFTs",
      "CBC",
      "Urinalysis"
    ]
  },
  "PIMECROLIMUS": {
    "halfLife": "Hours; minimal systemic absorption with topical use",
    "sideEffects": [
      "Burning or stinging",
      "Itching or redness",
      "Flushing",
      "Headache",
      "Rare hypersensitivity"
    ],
    "interactions": [
      "Topical corticosteroids may increase local effects",
      "Other immunosuppressants add systemic risk",
      "Sun and UV exposure increase skin cancer risk",
      "Alcohol does not have a major topical interaction"
    ],
    "monitor": [
      "Skin irritation and application site",
      "Signs of infection",
      "Sun exposure"
    ],
    "importantInvestigations": [
      "Skin examination",
      "Lymphocyte or immune assessment only if systemic concerns"
    ]
  },
  "PIPERAZINE THEOPHYLLINE ETHANOATE": {
    "halfLife": "About 3-6 hours; variable with smoking, liver function, and dose",
    "sideEffects": [
      "Nausea or vomiting",
      "Tachycardia or palpitations",
      "Tremor or insomnia",
      "Seizures in toxicity",
      "Diuresis or hypotension"
    ],
    "interactions": [
      "Ciprofloxacin and cimetidine raise theophylline levels",
      "Erythromycin and fluvoxamine inhibit metabolism",
      "Smoking induces metabolism and lowers levels",
      "Digoxin, lithium, and beta-agonists may have additive effects"
    ],
    "monitor": [
      "Heart rate and ECG",
      "Serum theophylline level",
      "Potassium and electrolytes",
      "Seizure and nausea risk"
    ],
    "importantInvestigations": [
      "Serum theophylline level",
      "Electrolytes and ECG",
      "Liver function tests"
    ]
  },
  "PIPOXOLAN": {
    "halfLife": "Not well established; short-acting antispasmodic",
    "sideEffects": [
      "Dry mouth or blurred vision",
      "Constipation or urinary retention",
      "Dizziness or drowsiness",
      "Nausea or abdominal discomfort",
      "Rash or hypersensitivity"
    ],
    "interactions": [
      "Anticholinergics add anticholinergic effects",
      "CNS depressants increase drowsiness",
      "Other antispasmodics duplicate effect",
      "MAOIs or sympathomimetics may alter blood pressure"
    ],
    "monitor": [
      "Anticholinergic side effects",
      "Drowsiness and dizziness",
      "Constipation and urinary output",
      "Blood pressure"
    ],
    "importantInvestigations": [
      "Urinalysis if urinary retention",
      "ECG if palpitations or arrhythmia",
      "Liver and renal function if prolonged use"
    ]
  },
  "PIRFENIDONE": {
    "halfLife": "About 2-3 hours",
    "sideEffects": [
      "Nausea, diarrhea, or dyspepsia",
      "Rash or photosensitivity",
      "Dizziness or headache",
      "Liver enzyme elevation",
      "Weight loss or appetite loss"
    ],
    "interactions": [
      "Fluvoxamine strongly inhibits metabolism and raises levels",
      "Ciprofloxacin and ketoconazole may increase levels",
      "Smoking increases clearance and lowers levels",
      "Rifampin may reduce levels"
    ],
    "monitor": [
      "GI tolerance and appetite",
      "Liver enzymes",
      "Rash and photosensitivity",
      "Weight"
    ],
    "importantInvestigations": [
      "LFTs",
      "CBC if cytopenias are suspected",
      "Rash or photosensitivity assessment"
    ]
  },
  "PNEUMOCOCCAL VACCINE": {
    "halfLife": "Not applicable; vaccine immunologic response",
    "sideEffects": [
      "Injection site pain, redness, or swelling",
      "Fever or fatigue",
      "Headache or myalgia",
      "Irritability in children",
      "Rare anaphylaxis"
    ],
    "interactions": [
      "Immunosuppressants may reduce response",
      "Recent or concurrent vaccines may affect schedule",
      "No major drug interaction with the antigen itself"
    ],
    "monitor": [
      "Injection site and local reaction",
      "Fever and systemic symptoms",
      "Allergic reaction signs"
    ],
    "importantInvestigations": [
      "None routinely required",
      "Antibody testing only in specific clinical situations",
      "Immunology referral if immunodeficiency is suspected"
    ]
  },
  "POLICRESULEN": {
    "halfLife": "Not well established (polyphenolic mixture)",
    "sideEffects": [
      "Abdominal discomfort",
      "Nausea",
      "Diarrhea",
      "Local burning/stinging",
      "Rare allergic reaction"
    ],
    "interactions": [
      "Additive GI irritation with NSAIDs/aspirin",
      "Concurrent oral anticoagulants (limited evidence)",
      "Other topical hemostatics (avoid duplication)"
    ],
    "monitor": [
      "Bleeding and wound healing",
      "GI symptoms",
      "Signs of allergy (rash, dyspnea)"
    ],
    "importantInvestigations": [
      "None routine"
    ]
  },
  "POLIDOCANOL": {
    "halfLife": "2-4 hours",
    "sideEffects": [
      "Transient stinging or burning at injection site",
      "Pain",
      "Bruising",
      "Skin pigmentation or induration",
      "Nausea",
      "Dizziness"
    ],
    "interactions": [
      "Other sclerosing agents (additive vein irritation)",
      "Antiplatelets/anticoagulants (bleeding at puncture)",
      "Vasodilators (additive vein irritation)"
    ],
    "monitor": [
      "Vein occlusion on ultrasound",
      "Pain and swelling after injection",
      "Skin pigmentation"
    ],
    "importantInvestigations": [
      "Duplex ultrasound/vein mapping",
      "None routine"
    ]
  },
  "PRAVASTATIN": {
    "halfLife": "1-3 hours",
    "sideEffects": [
      "Myalgia",
      "Muscle weakness",
      "Elevated liver enzymes",
      "Headache",
      "GI upset",
      "Rare rhabdomyolysis"
    ],
    "interactions": [
      "Fibrates (e.g., gemfibrozil) - myopathy risk",
      "Cyclosporine (increased exposure)",
      "Macrolide antibiotics (e.g., clarithromycin) - reduced hepatic uptake",
      "Colchicine (myopathy risk)"
    ],
    "monitor": [
      "Lipid panel (4-12 weeks, then yearly)",
      "Muscle symptoms",
      "Liver enzymes if symptoms"
    ],
    "importantInvestigations": [
      "Lipid profile",
      "CK if muscle symptoms",
      "Liver function tests"
    ]
  },
  "PUMPKIN SEED OIL": {
    "halfLife": "Not well established (oil extract)",
    "sideEffects": [
      "GI upset or diarrhea",
      "Nausea",
      "Headache",
      "Rare allergic reaction",
      "Skin irritation (topical)"
    ],
    "interactions": [
      "Antihypertensives (possible additive blood pressure lowering)",
      "Anticoagulants/antiplatelets (theoretical additive bleeding risk)"
    ],
    "monitor": [
      "Urinary symptom score (IPSS)",
      "Blood pressure",
      "GI tolerance"
    ],
    "importantInvestigations": [
      "PSA and urinalysis before BPH therapy (rule out prostate cancer)",
      "None routine"
    ]
  },
  "RACEMIC MENTOLIS + CHAMOMILE EXTRACT + PROPYLENE GLYCOL + GLYCERIN": {
    "halfLife": "Not systemically significant (topical)",
    "sideEffects": [
      "Local irritation or burning",
      "Dryness",
      "Stinging",
      "Contact dermatitis (chamomile allergy)"
    ],
    "interactions": [
      "Other topical counterirritants (additive irritation)",
      "Products with alcohol or strong solvents on the same site",
      "Broken or damaged skin (avoid occlusion)"
    ],
    "monitor": [
      "Local skin reaction",
      "Signs of contact dermatitis",
      "Therapeutic response (pain/inflammation)"
    ],
    "importantInvestigations": [
      "None routine"
    ]
  },
  "RITODRINE": {
    "halfLife": "2-4 hours",
    "sideEffects": [
      "Tachycardia",
      "Palpitations",
      "Tremor",
      "Anxiety",
      "Hypotension",
      "Fluid retention/edema",
      "Hypoglycemia"
    ],
    "interactions": [
      "Beta-blockers (opposing/blunted effects)",
      "Other tocolytics (e.g., magnesium sulfate - additive hypotension/arrhythmia)",
      "Halothane anesthetics (arrhythmias)"
    ],
    "monitor": [
      "Heart rate and blood pressure",
      "Uterine contractions",
      "Fluid balance/edema",
      "Blood glucose"
    ],
    "importantInvestigations": [
      "Fetal heart rate monitoring",
      "Electrolytes (magnesium if combined)",
      "Blood glucose"
    ]
  },
  "RIZATRIPTAN": {
    "halfLife": "2-3 hours",
    "sideEffects": [
      "Dizziness",
      "Fatigue",
      "Nausea",
      "Sedation",
      "Dry mouth",
      "Chest tightness/pressure"
    ],
    "interactions": [
      "Ergotamine/ergot alkaloids (vasospasm)",
      "MAO-A inhibitors (contraindicated within 24 hours)",
      "SSRIs/SNRIs (serotonin syndrome risk)",
      "Propranolol (increased rizatriptan levels)"
    ],
    "monitor": [
      "Response to acute attack",
      "Chest pain or arrhythmia symptoms",
      "Blood pressure",
      "Serotonin symptoms if on an SSRI"
    ],
    "importantInvestigations": [
      "ECG if chest pain or cardiac history",
      "None routine"
    ]
  },
  "ROCURONIUM BROMIDE": {
    "halfLife": "1-3 hours (prolonged in renal/hepatic impairment)",
    "sideEffects": [
      "Respiratory paralysis/apnea",
      "Hypotension",
      "Bradycardia",
      "Pain on injection",
      "Rare anaphylaxis",
      "Prolonged block with organ dysfunction"
    ],
    "interactions": [
      "Other neuromuscular blockers (additive blockade)",
      "Inhalational anesthetics (potentiation)",
      "Aminoglycosides/erythromycin (potentiation)",
      "Magnesium (potentiation)"
    ],
    "monitor": [
      "Ventilator support",
      "Train-of-four (TOF) monitoring",
      "Hemodynamics/blood pressure",
      "Sedation and analgesia"
    ],
    "importantInvestigations": [
      "Train-of-four ratio",
      "Renal and hepatic function (prolonged block risk)"
    ]
  },
  "ROFLUMILAST": {
    "halfLife": "16-17 hours",
    "sideEffects": [
      "Diarrhea",
      "Nausea",
      "Headache",
      "Weight loss",
      "Abdominal pain",
      "Insomnia",
      "Dizziness",
      "Depression/suicidal ideation"
    ],
    "interactions": [
      "Strong CYP3A4 inducers (rifampicin, carbamazepine) - reduced efficacy",
      "CYP1A2 inhibitors (cimetidine) - increased exposure",
      "CNS depressants",
      "Smoking/nicotine (reduced exposure)"
    ],
    "monitor": [
      "Weight",
      "GI symptoms/diarrhea",
      "Mood and suicidality",
      "Liver function"
    ],
    "importantInvestigations": [
      "Weight (baseline)",
      "Liver function tests"
    ]
  },
  "ROXITHROMYCIN": {
    "halfLife": "3-4 hours",
    "sideEffects": [
      "Nausea",
      "Diarrhea",
      "Abdominal pain",
      "Rash",
      "Headache",
      "QT prolongation",
      "Clostridioides difficile colitis",
      "Rare hepatotoxicity"
    ],
    "interactions": [
      "Warfarin (increased INR)",
      "Statins/fibrates (myopathy risk)",
      "Drugs prolonging QT (e.g., amiodarone)",
      "Carbamazepine (increased levels)"
    ],
    "monitor": [
      "GI symptoms",
      "ECG/QTc if cardiac risk",
      "Liver function",
      "Skin rash/allergy"
    ],
    "importantInvestigations": [
      "ECG if cardiac risk",
      "Liver function tests",
      "INR if on warfarin"
    ]
  },
  "RUXOLITINIB": {
    "halfLife": "12-16 hours",
    "sideEffects": [
      "Upper respiratory infections",
      "Headache",
      "Nausea",
      "Diarrhea",
      "Acne",
      "Herpes zoster reactivation",
      "Neutropenia/anemia",
      "Elevated lipids"
    ],
    "interactions": [
      "Strong CYP3A4 inhibitors (e.g., ketoconazole) - increased exposure",
      "Strong CYP3A4 inducers (rifampicin) - reduced exposure",
      "Other immunosuppressants (infection risk)",
      "Live vaccines (contraindicated)"
    ],
    "monitor": [
      "CBC (lymphocytes, neutrophils, hemoglobin)",
      "Lipids",
      "Infection/herpes symptoms",
      "Liver function"
    ],
    "importantInvestigations": [
      "CBC before and during therapy",
      "Lipid panel",
      "Hepatitis B/C and TB screening"
    ]
  },
  "SAFINAMIDE": {
    "halfLife": "2-3 hours",
    "sideEffects": [
      "Dyskinesia",
      "Nausea",
      "Orthostatic hypotension/falling",
      "Confusion",
      "Insomnia",
      "Liver enzyme increases"
    ],
    "interactions": [
      "MAO inhibitors (hypertensive crisis; contraindicated)",
      "Other antihypertensives (hypotension)",
      "Serotonergic drugs (serotonin syndrome risk)",
      "Strong CYP3A4 inhibitors (increased levels)"
    ],
    "monitor": [
      "Blood pressure/orthostasis",
      "Dyskinesia and wearing-off",
      "Mood and serotonin symptoms",
      "Liver function"
    ],
    "importantInvestigations": [
      "Liver function tests",
      "None routine"
    ]
  },
  "SAXAGLIPTIN": {
    "halfLife": "2.5-3 hours",
    "sideEffects": [
      "Nasopharyngitis",
      "Headache",
      "GI upset",
      "Hypoglycemia (with sulfonylurea/insulin)",
      "Joint pain",
      "Rare pancreatitis",
      "Rare bullous pemphigoid"
    ],
    "interactions": [
      "Strong CYP3A4/5 inhibitors (e.g., ketoconazole) - increased levels",
      "Insulin/sulfonylureas (hypoglycemia)",
      "Other antidiabetics (additive glucose lowering)"
    ],
    "monitor": [
      "Blood glucose/HbA1c",
      "Hypoglycemia symptoms",
      "GI/pancreatitis symptoms",
      "Skin reactions"
    ],
    "importantInvestigations": [
      "HbA1c/glucose",
      "Renal function (dose adjustment)"
    ]
  },
  "SAXAGLIPTIN + METFORMIN": {
    "halfLife": "Saxagliptin 2.5-3 h; metformin about 6 hours",
    "sideEffects": [
      "Nausea",
      "Diarrhea",
      "Headache",
      "Bloating",
      "Metallic taste",
      "Hypoglycemia (with sulfonylurea/insulin)",
      "Rare lactic acidosis (metformin)"
    ],
    "interactions": [
      "Insulin/sulfonylureas (hypoglycemia)",
      "Strong CYP3A4/5 inhibitors (ketoconazole) - increased saxagliptin",
      "Iodinated contrast/carbonic anhydrase inhibitors (metformin - lactic acidosis risk)",
      "Alcohol (metformin - lactic acidosis/hypoglycemia)"
    ],
    "monitor": [
      "Blood glucose/HbA1c",
      "Renal function (metformin; contrast)",
      "GI tolerance",
      "Hypoglycemia"
    ],
    "importantInvestigations": [
      "HbA1c/glucose",
      "eGFR/renal function",
      "Vitamin B12 (metformin long-term)"
    ]
  },
  "SELENIUM SULPHIDE": {
    "halfLife": "Not clinically relevant (topical)",
    "sideEffects": [
      "Scalp irritation/dryness",
      "Hair dryness, brittleness or discoloration",
      "Rash/itching",
      "Stinging",
      "Eye irritation if near eyes"
    ],
    "interactions": [
      "Topical antifungal/anti-dandruff agents (additive irritation)",
      "Oral selenium supplements (additive selenium exposure)",
      "Strong detergents (scalp dryness)"
    ],
    "monitor": [
      "Scalp irritation/seborrhea",
      "Hair condition",
      "Selenium toxicity signs if systemic/oral use (garlic breath, hair loss)"
    ],
    "importantInvestigations": [
      "None routine (topical)",
      "Selenium level if chronic oral ingestion"
    ]
  },
  "SERTINDOLE": {
    "halfLife": "4-6 hours",
    "sideEffects": [
      "QT prolongation",
      "Torsades de pointes (rare)",
      "Sedation",
      "Hyperprolactinemia",
      "Extrapyramidal symptoms",
      "Weight gain",
      "Nausea",
      "Orthostatic hypotension"
    ],
    "interactions": [
      "Other QT-prolonging drugs (additive)",
      "CYP1A2 inhibitors (fluvoxamine, ciprofloxacin) - increased levels",
      "Antihypertensives (hypotension)",
      "Other antipsychotics (additive effects)"
    ],
    "monitor": [
      "ECG/QTc",
      "Sedation",
      "Extrapyramidal symptoms",
      "Prolactin/weight"
    ],
    "importantInvestigations": [
      "ECG (QTc) baseline and during titration",
      "Electrolytes (potassium, magnesium)",
      "Prolactin level"
    ]
  },
  "SEVELAMER": {
    "halfLife": "Not systemically absorbed",
    "sideEffects": [
      "Nausea",
      "Diarrhea",
      "Constipation",
      "Abdominal pain",
      "Vomiting",
      "Rare severe constipation/GI obstruction"
    ],
    "interactions": [
      "Levothyroxine (reduced absorption - separate dosing)",
      "Ciprofloxacin/tetracyclines (reduced absorption)",
      "Warfarin (limited data; monitor INR)"
    ],
    "monitor": [
      "Serum phosphate/calcium",
      "GI symptoms/constipation",
      "Absorption of narrow-therapeutic-index drugs",
      "Fat-soluble vitamins"
    ],
    "importantInvestigations": [
      "Serum phosphate, calcium and PTH",
      "Fat-soluble vitamin levels (long-term)"
    ]
  },
  "SODIUM VALPROATE + VALPROIC ACID": {
    "halfLife": "9-16 hours (longer with extended-release)",
    "sideEffects": [
      "Nausea",
      "GI upset",
      "Tremor",
      "Weight gain",
      "Hair loss",
      "Sedation/dizziness",
      "Thrombocytopenia",
      "Rare hepatotoxicity/pancreatitis"
    ],
    "interactions": [
      "Lamotrigine (increased levels - rash risk)",
      "Warfarin (reduced INR)",
      "Carbamazepine/phenytoin (altered levels)",
      "Other hepatotoxic drugs (additive hepatotoxicity)"
    ],
    "monitor": [
      "Liver function",
      "Platelets/CBC",
      "Ammonia if encephalopathy",
      "Trough level"
    ],
    "importantInvestigations": [
      "Valproate level",
      "Liver function tests",
      "CBC/platelets"
    ]
  },
  "SOLIFENACIN + MIRABEGRON": {
    "halfLife": "Solifenacin 45-68 h; mirabegron about 50 hours",
    "sideEffects": [
      "Dry mouth",
      "Constipation",
      "Blurred vision",
      "Urinary retention",
      "Headache",
      "Dizziness",
      "Blood pressure increase (mirabegron)",
      "Rare severe constipation/ileus"
    ],
    "interactions": [
      "Other anticholinergic/antimuscarinic drugs (additive effects)",
      "Strong CYP3A4 inhibitors (ketoconazole) - increased solifenacin",
      "Strong CYP2D6 inhibitors (bupropion, fluoxetine) - increased mirabegron",
      "Renal/hepatic impairment (dose adjustment)"
    ],
    "monitor": [
      "Urinary retention/voiding",
      "Constipation",
      "Dry mouth/vision",
      "Blood pressure"
    ],
    "importantInvestigations": [
      "Urinalysis/urine culture (rule out infection)",
      "Renal/hepatic function (dose)"
    ]
  },
  "SPIRULINA": {
    "halfLife": "Not applicable (dietary supplement)",
    "sideEffects": [
      "Nausea",
      "Headache",
      "Diarrhea",
      "Rare allergic reaction",
      "Caution in porphyria (pheophorbide)"
    ],
    "interactions": [
      "Antihypertensives (possible additive blood pressure lowering)",
      "Immunosuppressants (theoretical immune stimulation)",
      "Anticoagulants/antiplatelets (theoretical bleeding risk)"
    ],
    "monitor": [
      "Blood pressure",
      "Liver function",
      "Signs of allergy/immune symptoms"
    ],
    "importantInvestigations": [
      "None routine",
      "Liver function if prolonged high dose"
    ]
  },
  "STEMOXYDINE": {
    "halfLife": "Not systemically significant (topical)",
    "sideEffects": [
      "Local irritation",
      "Dryness",
      "Stinging",
      "Contact dermatitis"
    ],
    "interactions": [
      "Other topical actives on the same site (additive irritation)",
      "Alcohol-based or solvent products (additive irritation)"
    ],
    "monitor": [
      "Skin reaction",
      "Therapeutic response"
    ],
    "importantInvestigations": [
      "None routine"
    ]
  },
  "STEVIA": {
    "halfLife": "Not clinically relevant",
    "sideEffects": [
      "Bloating/gas",
      "Diarrhea",
      "Nausea",
      "Rare allergic reaction"
    ],
    "interactions": [
      "Insulin/sulfonylureas (monitor glucose - theoretical additive lowering)",
      "Antihypertensives (theoretical additive blood pressure lowering)",
      "No known major interactions"
    ],
    "monitor": [
      "Blood glucose if diabetic",
      "GI tolerance",
      "Allergy signs"
    ],
    "importantInvestigations": [
      "None routine"
    ]
  },
  "SULFUR": {
    "halfLife": "Not clinically relevant (topical)",
    "sideEffects": [
      "Skin irritation/dryness",
      "Redness",
      "Peeling",
      "Allergic contact dermatitis",
      "Eye irritation if applied near eyes"
    ],
    "interactions": [
      "Other topical keratolytics/antiseptics (additive irritation)",
      "Concurrent topical corticosteroids (additive dryness)"
    ],
    "monitor": [
      "Skin irritation/efflorescence",
      "Response (acne/dandruff)",
      "Allergy"
    ],
    "importantInvestigations": [
      "None routine"
    ]
  },
  "SULPHACETAMIDE": {
    "halfLife": "Not clinically significant (topical/ophthalmic)",
    "sideEffects": [
      "Eye irritation/stinging",
      "Redness",
      "Allergic contact dermatitis",
      "Rare systemic rash/sensitization",
      "Rare keratitis"
    ],
    "interactions": [
      "Other sulfonamide antibiotics (cross-sensitivity/allergy)",
      "Irritating topical products/alcohol (additive irritation)"
    ],
    "monitor": [
      "Local eye/skin reaction",
      "Signs of allergic reaction/rash",
      "Therapeutic response (infection)"
    ],
    "importantInvestigations": [
      "Culture/sensitivity if infection persists",
      "None routine"
    ]
  },
  "SULPHASALAZINE": {
    "halfLife": "3-4 hours (parent drug)",
    "sideEffects": [
      "Nausea",
      "GI upset",
      "Headache",
      "Rash",
      "Leukopenia/agranulocytosis",
      "Hepatotoxicity",
      "Sulfa allergy",
      "Folate deficiency/malabsorption"
    ],
    "interactions": [
      "Methotrexate (additive myelosuppression)",
      "Warfarin (reduced INR)",
      "Other myelosuppressive/immunosuppressive drugs",
      "Sulfa-containing drugs (cross-sensitivity)"
    ],
    "monitor": [
      "CBC/differential",
      "Liver function",
      "Rash/allergy",
      "GI symptoms"
    ],
    "importantInvestigations": [
      "CBC/differential",
      "Liver function tests",
      "Folate level (long-term)"
    ]
  },
  "TEICOPLANIN": {
    "halfLife": "2-3 days after loading (terminal)",
    "sideEffects": [
      "Infusion-related reactions (red man, fever, hypotension)",
      "Nausea",
      "Rash",
      "Nephrotoxicity",
      "Thrombocytopenia",
      "Injection site pain"
    ],
    "interactions": [
      "Aminoglycosides/other nephrotoxins (additive nephrotoxicity)",
      "NSAIDs (nephrotoxicity)",
      "Other drugs causing thrombocytopenia (additive)"
    ],
    "monitor": [
      "Renal function",
      "Teicoplanin trough levels if indicated",
      "CBC/platelets",
      "Infusion reaction"
    ],
    "importantInvestigations": [
      "Serum creatinine/eGFR",
      "Teicoplanin trough levels (therapeutic drug monitoring)",
      "CBC/platelets"
    ]
  },
  "TENOFOVIR DISOPROXIL FUMARATE": {
    "halfLife": "About 17-24 hours (active tenofovir)",
    "sideEffects": [
      "Nausea",
      "Diarrhea",
      "Abdominal pain",
      "Headache",
      "Fatigue",
      "Renal impairment/Fanconi syndrome",
      "Lactic acidosis (rare)",
      "Bone density loss/hypophosphatemia"
    ],
    "interactions": [
      "NSAIDs/aminoglycosides/amphotericin (additive nephrotoxicity)",
      "Cobicistat/ritonavir (increased tenofovir exposure)",
      "Other nephrotoxic agents (e.g., cisplatin)"
    ],
    "monitor": [
      "Renal function (eGFR, creatinine)",
      "Bone mineral density (risk)",
      "Phosphate/phosphorus",
      "GI tolerance"
    ],
    "importantInvestigations": [
      "Serum creatinine/eGFR and phosphate",
      "Bone density scan (DEXA) if risk",
      "Liver function tests"
    ]
  },
  "TESTOSTERONE UNDECANOATE": {
    "halfLife": "About 34 days (long-acting ester)",
    "sideEffects": [
      "Acne",
      "Oily skin",
      "Hair loss (androgenic)",
      "Fluid retention/edema",
      "Blood pressure increase",
      "Erythrocytosis/polycythemia",
      "Testicular atrophy",
      "Injection site reactions"
    ],
    "interactions": [
      "Warfarin (increased anticoagulant effect - monitor INR)",
      "Corticosteroids (additive fluid retention/edema)",
      "Other androgens/testosterone (additive hormonal effects)"
    ],
    "monitor": [
      "Hematocrit/hemoglobin",
      "Testosterone level",
      "Blood pressure",
      "Injection site"
    ],
    "importantInvestigations": [
      "Hematocrit/hemoglobin",
      "Serum testosterone",
      "PSA (older men)"
    ]
  },
  "TETRAMETHRIN + PIPERONYL BUTOXIDE": {
    "halfLife": "Not clinically relevant (surface/exposed use)",
    "sideEffects": [
      "Skin irritation",
      "Eye irritation",
      "Respiratory irritation/cough (inhalation)",
      "Headache/dizziness (overexposure)",
      "Nausea"
    ],
    "interactions": [
      "Other pyrethroid insecticides (additive toxicity)",
      "CNS depressants (theoretical additive CNS effects)",
      "Skin breakdown/exposed wounds (increased absorption)"
    ],
    "monitor": [
      "Skin/eye irritation",
      "Respiratory symptoms",
      "Neuro symptoms (paresthesia, dizziness) in overexposure"
    ],
    "importantInvestigations": [
      "None routine"
    ]
  },
  "THIAMPHENICOL": {
    "halfLife": "About 6-8 hours",
    "sideEffects": [
      "Bone marrow suppression/aplastic anemia (rare)",
      "Gray baby syndrome (neonates)",
      "Nausea/vomiting",
      "Diarrhea",
      "Rash",
      "Neutropenia/thrombocytopenia"
    ],
    "interactions": [
      "Other marrow-suppressive drugs (e.g., methotrexate)",
      "Chloramphenicol (cross-sensitivity/aplastic anemia risk)"
    ],
    "monitor": [
      "CBC/differential",
      "Signs of aplastic anemia/infection",
      "GI symptoms"
    ],
    "importantInvestigations": [
      "CBC",
      "None routine"
    ]
  },
  "THIOCTIC ACID(ALPHA LIPOIC ACID) + VITAMIN B1 + VITAMIN B12": {
    "halfLife": "Alpha-lipoic acid about 30 minutes; thiamine about 2 hours; B12 about 6 hours",
    "sideEffects": [
      "Nausea",
      "GI upset",
      "Hypoglycemia (alpha-lipoic acid may lower glucose)",
      "Skin rash/allergy",
      "Dizziness",
      "Metallic taste"
    ],
    "interactions": [
      "Insulin/sulfonylureas (additive glucose lowering)",
      "Alcohol (impairs thiamine status/increases GI upset)"
    ],
    "monitor": [
      "Blood glucose (if diabetic)",
      "GI tolerance",
      "Neurological symptom response"
    ],
    "importantInvestigations": [
      "Blood glucose",
      "None routine"
    ]
  },
  "TOPOTECAN": {
    "halfLife": "2-4 hours",
    "sideEffects": [
      "Myelosuppression (neutropenia, thrombocytopenia, anemia)",
      "Nausea/vomiting",
      "Diarrhea",
      "Fatigue",
      "Alopecia",
      "Mucositis",
      "Infection"
    ],
    "interactions": [
      "Myelosuppressive drugs/radiotherapy (additive neutropenia)",
      "Strong UGT1A1 inducers (rifampicin) - reduced exposure"
    ],
    "monitor": [
      "CBC/differential",
      "Diarrhea/hydration",
      "Nausea/vomiting",
      "Infection signs"
    ],
    "importantInvestigations": [
      "CBC before each cycle",
      "Liver function tests",
      "Electrolytes (diarrhea)"
    ]
  },
  "TRIBULUS TERRESTRIS EXTRACT": {
    "halfLife": "Not well established (herbal extract)",
    "sideEffects": [
      "GI upset",
      "Headache",
      "Acne (theoretical androgenic effect)",
      "Rare allergic reaction"
    ],
    "interactions": [
      "Testosterone/androgens or anabolic steroids (additive hormonal effects)",
      "Diabetes medications (theoretical additive glucose effects)",
      "Antihypertensives (theoretical blood pressure effects)"
    ],
    "monitor": [
      "GI tolerance",
      "Blood pressure/glucose if relevant",
      "Libido/hormonal symptoms"
    ],
    "importantInvestigations": [
      "None routine",
      "Testosterone/LH/FSH if long-term high-dose or hormonal symptoms"
    ]
  },
  "TROPISETRON": {
    "halfLife": "~6 hours (Tmax 1-2 h)",
    "sideEffects": [
      "Headache",
      "Constipation",
      "Acetaminophen-like abdominal pain",
      "Parkinson-like extrapyramidal symptoms"
    ],
    "interactions": [
      "Cyclosporine",
      "Tacrolimus",
      "Carvedilol"
    ],
    "monitor": [
      "Blood pressure",
      "Heart rate",
      "Extrapyramidal symptoms"
    ],
    "importantInvestigations": [
      "Blood pressure",
      "ECG if cardiac risk"
    ]
  },
  "UROFOLLITROPIN": {
    "halfLife": "~20-24 hours",
    "sideEffects": [
      "Ovarian hyperstimulation",
      "Headache",
      "Nausea",
      "Abdominal bloating"
    ],
    "interactions": [
      "Human chorionic gonadotropin",
      "GnRH agonists"
    ],
    "monitor": [
      "Ovarian follicle growth",
      "Estradiol levels"
    ],
    "importantInvestigations": [
      "Serum estradiol",
      "Ultrasound follicular monitoring"
    ]
  },
  "VACCINE HEPATITIS A": {
    "halfLife": "Not applicable (inactivated vaccine)",
    "sideEffects": [
      "Injection site pain",
      "Fatigue",
      "Headache",
      "Low-grade fever"
    ],
    "interactions": [
      "None significant with concurrent vaccines"
    ],
    "monitor": [
      "None routine"
    ],
    "importantInvestigations": [
      "Hepatitis A serology if prior exposure suspected"
    ]
  },
  "VACCINE INFLUENZA": {
    "halfLife": "Not applicable (inactivated vaccine)",
    "sideEffects": [
      "Injection site soreness",
      "Myalgia",
      "Fatigue",
      "Low-grade fever"
    ],
    "interactions": [
      "Anticoagulants (intramuscular site bleeding)"
    ],
    "monitor": [
      "None routine"
    ],
    "importantInvestigations": [
      "None routine"
    ]
  },
  "VAGINAL DOUSHE FORMULA": {
    "halfLife": "Not applicable (topical)",
    "sideEffects": [
      "Local irritation",
      "Vaginal discharge change",
      "Allergic reaction"
    ],
    "interactions": [
      "None significant"
    ],
    "monitor": [
      "Local tolerance"
    ],
    "importantInvestigations": [
      "Vaginal swab if symptoms persist"
    ]
  },
  "VIT D3": {
    "halfLife": "~2-3 weeks (as 25-OH D)",
    "sideEffects": [
      "Hypercalcemia",
      "Nausea",
      "Constipation",
      "Kidney stones"
    ],
    "interactions": [
      "Thiazide diuretics",
      "Digoxin",
      "Corticosteroids"
    ],
    "monitor": [
      "Serum calcium",
      "Serum 25-OH vitamin D"
    ],
    "importantInvestigations": [
      "Serum calcium",
      "Serum 25-hydroxyvitamin D"
    ]
  },
  "VITAMIN A + VITAMIN E + VITAMIN C + SELENIUM": {
    "halfLife": "Vitamin A ~days; E ~months; C ~hours; Se ~hours",
    "sideEffects": [
      "Headache",
      "Dry skin",
      "Nausea",
      "Fatigue"
    ],
    "interactions": [
      "Vitamin A with isotretinoin",
      "Vitamin E with anticoagulants"
    ],
    "monitor": [
      "Liver function",
      "Vitamin levels if high dose"
    ],
    "importantInvestigations": [
      "Liver function tests",
      "Serum vitamin A if high dose"
    ]
  },
  "VITAMIN K2 - MENAQUINONE 7 ( MK-7)": {
    "halfLife": "~1-2 days",
    "sideEffects": [
      "No common adverse effects reported"
    ],
    "interactions": [
      "Warfarin",
      "Anticoagulants"
    ],
    "monitor": [
      "INR on warfarin"
    ],
    "importantInvestigations": [
      "INR if on warfarin"
    ]
  },
  "VITAMINS(A + D3 + B1 + B2 + B5 + B6 + B9 + B12 + C + E) + IRON + ZINC + COPPER + SELENIUM": {
    "halfLife": "Mixed: vitamins hours-weeks; iron ~hours; zinc/copper hours",
    "sideEffects": [
      "Constipation",
      "Nausea",
      "Dark stools",
      "Headache"
    ],
    "interactions": [
      "Iron with tetracycline/quinolones",
      "Zinc with penicillamine",
      "Calcium with iron"
    ],
    "monitor": [
      "Iron studies",
      "Hemoglobin",
      "Copper/ceruloplasmin if long-term"
    ],
    "importantInvestigations": [
      "CBC",
      "Ferritin",
      "Iron studies"
    ]
  },
  "VITAMINS(A + D3 + B1 + B2 + B6 + C + E) + NICOTINAMIDE + DEXPANTHENOL": {
    "halfLife": "Mixed: vitamins hours-weeks; nicotinamide hours; dexpanthenol hours",
    "sideEffects": [
      "Nausea",
      "Flushing (nicotinic acid only)",
      "Headache",
      "Diarrhea"
    ],
    "interactions": [
      "Nicotinamide with hepatotoxic drugs",
      "Vitamins with anticoagulants"
    ],
    "monitor": [
      "Liver function",
      "Tolerance"
    ],
    "importantInvestigations": [
      "Liver function tests"
    ]
  },
  "WHEY PROTEIN ISOLATE + WHEY PROTEIN CONCENTRATE + WHEY PEPTIDE": {
    "halfLife": "Not applicable (dietary protein)",
    "sideEffects": [
      "Bloating",
      "Gas",
      "Abdominal discomfort"
    ],
    "interactions": [
      "None significant"
    ],
    "monitor": [
      "Dietary tolerance"
    ],
    "importantInvestigations": [
      "None routine"
    ]
  },
  "YEAST": {
    "halfLife": "Not applicable (food/supplement)",
    "sideEffects": [
      "Bloating",
      "Gas",
      "Allergic reaction in yeast-sensitive patients"
    ],
    "interactions": [
      "None significant"
    ],
    "monitor": [
      "None routine"
    ],
    "importantInvestigations": [
      "None routine"
    ]
  },
  "ZAFIRLUKAST": {
    "halfLife": "~7 hours",
    "sideEffects": [
      "Headache",
      "Dizziness",
      "Nausea",
      "Abdominal pain"
    ],
    "interactions": [
      "Warfarin",
      "Ketoconazole",
      "Rifampin"
    ],
    "monitor": [
      "Liver function",
      "Asthma control"
    ],
    "importantInvestigations": [
      "Liver function tests"
    ]
  },
  "ABIRATERONE ACETATE": {
    "halfLife": "~1-2 hours (metabolite longer)",
    "sideEffects": [
      "Hypertension",
      "Hypokalemia",
      "Fluid retention",
      "Fatigue"
    ],
    "interactions": [
      "Potent CYP3A4 inhibitors",
      "Potent CYP3A4 inducers",
      "Mineralocorticoid receptor antagonists"
    ],
    "monitor": [
      "Blood pressure",
      "Potassium",
      "Liver function"
    ],
    "importantInvestigations": [
      "Serum potassium",
      "Liver function tests"
    ]
  },
  "ABROCITINIB": {
    "halfLife": "~2.5 hours",
    "sideEffects": [
      "Fatigue",
      "Nausea",
      "Diarrhea",
      "Cytopenias"
    ],
    "interactions": [
      "CYP3A4 inhibitors",
      "CYP3A4 inducers"
    ],
    "monitor": [
      "Blood counts",
      "Liver function",
      "Electrolytes"
    ],
    "importantInvestigations": [
      "CBC",
      "Liver function tests",
      "Electrolytes"
    ]
  },
  "ACEFYLLINE PIPERAZINE": {
    "halfLife": "~3-6 hours",
    "sideEffects": [
      "Tremor",
      "Headache",
      "Insomnia",
      "Palpitations"
    ],
    "interactions": [
      "Caffeine",
      "MAO inhibitors",
      "Sympathomimetics"
    ],
    "monitor": [
      "Heart rate",
      "Blood pressure"
    ],
    "importantInvestigations": [
      "ECG if cardiac risk"
    ]
  },
  "ACNE": {
    "halfLife": "Not applicable (condition)",
    "sideEffects": [
      "Irritation",
      "Dryness",
      "Bleaching of hair/clothing (topical retinoids)"
    ],
    "interactions": [
      "Topical retinoids with tetracyclines",
      "Isotretinoin with tetracyclines"
    ],
    "monitor": [
      "Acne severity",
      "Skin tolerance"
    ],
    "importantInvestigations": [
      "None routine"
    ]
  },
  "ADENOSINE TRIPHOSPHATE + COCARBOXYLASE + NICOTINAMIDE + VITAMIN B12": {
    "halfLife": "ATP minutes; cofactors hours",
    "sideEffects": [
      "Nausea",
      "Diarrhea",
      "Flushing"
    ],
    "interactions": [
      "None significant"
    ],
    "monitor": [
      "None routine"
    ],
    "importantInvestigations": [
      "None routine"
    ]
  },
  "AFLIBERCEPT": {
    "halfLife": "~1-2 weeks (intraocular)",
    "sideEffects": [
      "Eye pain",
      "Increased intraocular pressure",
      "Cataract",
      "Subconjunctival hemorrhage"
    ],
    "interactions": [
      "None significant"
    ],
    "monitor": [
      "Ophthalmologic exam",
      "Intraocular pressure"
    ],
    "importantInvestigations": [
      "Intraocular pressure",
      "Ophthalmologic examination"
    ]
  },
  "AHA": {
    "halfLife": "Not applicable (class)",
    "sideEffects": [
      "Varied by agent: bleeding, hypotension, GI upset"
    ],
    "interactions": [
      "Varied by agent: bleeding risk with anticoagulants/NSAIDs"
    ],
    "monitor": [
      "Vital signs",
      "Signs of bleeding"
    ],
    "importantInvestigations": [
      "Depends on agent"
    ]
  },
  "ALCOHOL": {
    "halfLife": "~1 hour per standard drink (elimination)",
    "sideEffects": [
      "Impaired coordination",
      "Dizziness",
      "Nausea",
      "Sedation"
    ],
    "interactions": [
      "Sedatives",
      "Anticoagulants",
      "Acetaminophen"
    ],
    "monitor": [
      "Alcohol intake",
      "Signs of intoxication"
    ],
    "importantInvestigations": [
      "Liver function if heavy use"
    ]
  },
  "ALLANTOIN, D-PANTOTHENYL ALCOHOL, KAMIGEN K, PYRIDOXINE HYDROCHLORIDE, ISOPROPYLMETHYLPHENOL, DL-ALPHA-TOCOPHERYL ACETATE, BETA-GLYCYRRHETINIC ACID, KAMIGEN E": {
    "halfLife": "Mixed: topical antioxidants hours; B6 hours",
    "sideEffects": [
      "Local irritation",
      "Allergic contact dermatitis",
      "Rare photosensitivity"
    ],
    "interactions": [
      "None significant topical"
    ],
    "monitor": [
      "Local tolerance"
    ],
    "importantInvestigations": [
      "None routine"
    ]
  },
  "ALPHA AMYLASE 3000 U.CEIP": {
    "halfLife": "Enzyme activity hours",
    "sideEffects": [
      "Nausea",
      "Diarrhea",
      "Abdominal discomfort"
    ],
    "interactions": [
      "None significant"
    ],
    "monitor": [
      "Digestive tolerance"
    ],
    "importantInvestigations": [
      "None routine"
    ]
  },
  "ALPHA LIPOIC ACID + BENFOTIAMINE + VITAMIN B6 + VITAMIN B12 + VITAMIN D3": {
    "halfLife": "Alpha lipoic ~30 min; B vitamins hours; D3 weeks",
    "sideEffects": [
      "Nausea",
      "Hypoglycemia (with diabetes drugs)",
      "Headache"
    ],
    "interactions": [
      "Diabetes medications",
      "Alcohol"
    ],
    "monitor": [
      "Blood glucose",
      "Liver function"
    ],
    "importantInvestigations": [
      "Blood glucose",
      "Liver function tests"
    ]
  },
  "ALVERINE CITRATE + SIMETHICONE": {
    "halfLife": "Alverine ~10-15 hours; simethicone not absorbed",
    "sideEffects": [
      "Constipation",
      "Abdominal discomfort",
      "Nausea"
    ],
    "interactions": [
      "None significant"
    ],
    "monitor": [
      "Bowel habit"
    ],
    "importantInvestigations": [
      "None routine"
    ]
  },
  "AMBRISENTAN": {
    "halfLife": "~3 days (half-life prolonged in renal impairment)",
    "sideEffects": [
      "Headache",
      "Flushing",
      "Hypotension",
      "Liver enzyme elevation"
    ],
    "interactions": [
      "CYP3A4 inhibitors",
      "CYP3A4 inducers",
      "Vasodilators"
    ],
    "monitor": [
      "Blood pressure",
      "Liver function",
      "Fluid retention"
    ],
    "importantInvestigations": [
      "Liver function tests",
      "Blood pressure"
    ]
  },
  "AMBROXOL + DOXYCYCLINE": {
    "halfLife": "Ambroxol ~7-10 hours; doxycycline ~18-22 hours",
    "sideEffects": [
      "Nausea",
      "Esophageal irritation",
      "Diarrhea",
      "Photosensitivity"
    ],
    "interactions": [
      "Antacids",
      "Iron/calcium supplements",
      "Oral contraceptives"
    ],
    "monitor": [
      "Tolerance",
      "Photosensitivity"
    ],
    "importantInvestigations": [
      "None routine"
    ]
  },
  "AMPICILLIN + CLOXACILLIN": {
    "halfLife": "Ampicillin ~1 hour; cloxacillin ~0.5-1 hour",
    "sideEffects": [
      "Diarrhea",
      "Rash",
      "Allergic reaction",
      "Candida"
    ],
    "interactions": [
      "Methotrexate",
      "Probenecid",
      "Oral contraceptives"
    ],
    "monitor": [
      "Allergy",
      "GI tolerance"
    ],
    "importantInvestigations": [
      "Allergy assessment",
      "Renal function"
    ]
  },
  "ANTIOXIDANT": {
    "halfLife": "Mixed: vitamins hours-weeks; minerals hours",
    "sideEffects": [
      "Nausea",
      "Headache",
      "Gastrointestinal upset"
    ],
    "interactions": [
      "Vitamin E with anticoagulants",
      "Vitamin A with isotretinoin"
    ],
    "monitor": [
      "None routine"
    ],
    "importantInvestigations": [
      "None routine"
    ]
  },
  "APREPITANT": {
    "halfLife": "~14 hours",
    "sideEffects": [
      "Constipation",
      "Fatigue",
      "Hiccups",
      "Abdominal pain"
    ],
    "interactions": [
      "CYP3A4 inhibitors",
      "CYP3A4 inducers"
    ],
    "monitor": [
      "GI tolerance",
      "Hiccups"
    ],
    "importantInvestigations": [
      "None routine"
    ]
  },
  "AQUA, GLYCERIN, ASCORBYL GLUCOSIDE, CREATINE, NIACINAMIDE, SODIUM DEXTRAN SULFATE": {
    "halfLife": "Not applicable (cosmetic)",
    "sideEffects": [
      "Irritation",
      "Allergic reaction"
    ],
    "interactions": [
      "None significant"
    ],
    "monitor": [
      "Local tolerance"
    ],
    "importantInvestigations": [
      "None routine"
    ]
  },
  "AQUA, GLYCERIN, SODIUM LAURETH SULFATE, SODIUM COCOAMPHOACETATE, PEG-200 HYDROGENATED GLYCERYL PALMATE, PEG-7 GLYCERYL COCOATE, SODIUM CHLORIDE, CITRIC ACID, SODIUM BENZOATE, SODIUM SULFATE, PARFUM": {
    "halfLife": "Not applicable (cosmetic)",
    "sideEffects": [
      "Irritation",
      "Dryness",
      "Contact dermatitis"
    ],
    "interactions": [
      "None significant"
    ],
    "monitor": [
      "Local tolerance"
    ],
    "importantInvestigations": [
      "None routine"
    ]
  },
  "AQUA, GLYCERIN, SODIUM LAUROYL SARCOSINATE, DISODIUM COCOAMPHODIACETATE, LAURYL BETAINE, SODIUM COCOYL ISETHIONATE, ACRYLATES/C10-30 ALKYL ACRYLATE CROSSPOLYMER, STYRENE/ACRYLATES COPOLYMER, AMINOMETHYL PROPANOL, METHYLPARABEN, PROPYLPARABEN": {
    "halfLife": "Not applicable (cosmetic)",
    "sideEffects": [
      "Irritation",
      "Allergic contact dermatitis",
      "Eye sting"
    ],
    "interactions": [
      "None significant"
    ],
    "monitor": [
      "Local tolerance"
    ],
    "importantInvestigations": [
      "None routine"
    ]
  },
  "ASHWAGANDHA ROOT EXTRACT": {
    "halfLife": "~1-2 weeks (withanolides)",
    "sideEffects": [
      "Drowsiness",
      "Gastrointestinal upset",
      "Headache",
      "Rare thyroid effects"
    ],
    "interactions": [
      "Sedatives",
      "Thyroid medications",
      "Immunosuppressants"
    ],
    "monitor": [
      "Sedation",
      "Thyroid function if long-term"
    ],
    "importantInvestigations": [
      "Thyroid function if long-term"
    ]
  },
  "ASHWAGANDHA ROOT EXTRACT + L-THEANINE": {
    "halfLife": "Ashwagandha withanolides ~1-3 h; L-theanine ~0.8-1.5 h; clinical offset 8-12 h",
    "sideEffects": [
      "Gastrointestinal upset (nausea, diarrhea)",
      "Drowsiness or sedation",
      "Headache",
      "Tremor or restlessness",
      "Elevated thyroid hormone levels with long-term use",
      "Rare hepatotoxicity"
    ],
    "interactions": [
      "CNS depressants (sedatives, alcohol) - additive sedation",
      "Thyroid medications - altered thyroid hormone levels",
      "Immunosuppressants - possible reduced immune effect",
      "Antihypertensives/diuretics - possible blood pressure lowering"
    ],
    "monitor": [
      "Sedation/alertness and mood",
      "Blood pressure and heart rate",
      "Thyroid function if long-term use",
      "Liver enzymes if symptoms of hepatitis"
    ],
    "importantInvestigations": [
      "Liver function tests",
      "TSH and free T4",
      "Blood pressure"
    ]
  },
  "AVÈNE THERMAL SPRING WATER": {
    "halfLife": "Not applicable - topical cosmetic mineral water; no meaningful systemic pharmacokinetics",
    "sideEffects": [
      "Local skin dryness or tightness",
      "Contact dermatitis/irritation in sensitive individuals",
      "Rare allergic reaction",
      "No systemic effects expected"
    ],
    "interactions": [
      "No known systemic drug interactions",
      "Avoid concurrent topical exfoliants/irritants if skin sensitivity",
      "Do not use internally unless the product label states so"
    ],
    "monitor": [
      "Skin reaction (redness, itching, rash)",
      "Product tolerance with repeated use",
      "No systemic monitoring required"
    ],
    "importantInvestigations": [
      "None required"
    ]
  },
  "AZTREONAM": {
    "halfLife": "Aztreonam ~2-3 h (renal elimination; prolonged in renal impairment)",
    "sideEffects": [
      "Injection-site pain/redness",
      "Diarrhea or C. difficile-associated colitis",
      "Rash/urticaria",
      "Rare anaphylaxis",
      "Rare nephrotoxicity"
    ],
    "interactions": [
      "Other beta-lactams - additive toxicity (rare)",
      "Neuromuscular blocking agents - possible prolonged block",
      "Renal clearance drugs - dose adjustment may be needed",
      "Minimal penicillin cross-reactivity, but report any allergy history"
    ],
    "monitor": [
      "Renal function and dose adjustment",
      "CBC and liver enzymes",
      "Diarrhea/C. difficile symptoms",
      "Infusion-site and hypersensitivity reactions"
    ],
    "importantInvestigations": [
      "Serum creatinine/eGFR",
      "CBC",
      "Liver function tests"
    ]
  },
  "BALOXAVIR MARBOXIL": {
    "halfLife": "Baloxavir acid ~40-50 h (prodrug baloxavir marboxil)",
    "sideEffects": [
      "Diarrhea",
      "Headache",
      "Bronchitis/respiratory symptoms",
      "Nausea",
      "Dizziness"
    ],
    "interactions": [
      "Polyvalent cation antacids/mineral supplements - may reduce absorption; separate dosing",
      "Other influenza antivirals - avoid duplicate therapy",
      "No significant CYP-mediated interactions; adjust in severe renal/hepatic impairment per label"
    ],
    "monitor": [
      "Clinical response and fever resolution",
      "Gastrointestinal symptoms",
      "Signs of secondary bacterial infection",
      "Renal/hepatic function in severe illness"
    ],
    "importantInvestigations": [
      "Influenza testing if diagnosis uncertain",
      "Respiratory culture if bacterial superinfection suspected",
      "Renal and liver panels in severe illness"
    ]
  },
  "BECLOMETHASONE + SALBUTAMOL": {
    "halfLife": "Beclomethasone dipropionate ~2-3 h plasma; salbutamol ~4-6 h; lung deposition prolongs corticosteroid effect",
    "sideEffects": [
      "Tremor",
      "Palpitations/tachycardia",
      "Headache",
      "Throat irritation/dry mouth",
      "Oral thrush",
      "Hypokalemia with high doses"
    ],
    "interactions": [
      "Non-selective beta-blockers - bronchospasm/blunted salbutamol response",
      "Other beta-agonists - additive tachycardia/hypokalemia",
      "Diuretics - additive hypokalemia",
      "Corticosteroids - additive systemic effects"
    ],
    "monitor": [
      "Heart rate and blood pressure",
      "Potassium if high-dose/repeated use",
      "Peak expiratory flow/symptom control",
      "Oral candidiasis and throat irritation"
    ],
    "importantInvestigations": [
      "Peak expiratory flow rate",
      "Serum potassium if high dose",
      "Pulse oximetry if severe exacerbation"
    ]
  },
  "BEMPEDOIC ACID + EZETIMIBE": {
    "halfLife": "Bempedoic acid ~10-12 h; ezetimibe active metabolite ~20-22 h",
    "sideEffects": [
      "Muscle aches/arthralgia",
      "Diarrhea",
      "Headache",
      "Back pain",
      "Increased uric acid/gout risk"
    ],
    "interactions": [
      "Cyclosporine - increased bempedoic acid exposure",
      "Cholestyramine/bile acid sequestrants - reduce ezetimibe absorption; separate dosing",
      "Other lipid-lowering agents - additive effects/myopathy risk",
      "Fibrates - additive myopathy risk"
    ],
    "monitor": [
      "Lipid panel response",
      "CK if muscle symptoms",
      "Uric acid/gout symptoms",
      "Liver enzymes"
    ],
    "importantInvestigations": [
      "Fasting lipid panel",
      "CK if myalgia",
      "Serum uric acid"
    ]
  },
  "BENAZEPRIL": {
    "halfLife": "Benazepril ~11 h; active benazeprilat ~11-14 h",
    "sideEffects": [
      "Dry cough",
      "Dizziness/hypotension",
      "Hyperkalemia",
      "Angioedema",
      "Taste disturbance"
    ],
    "interactions": [
      "Potassium supplements/salt substitutes - hyperkalemia",
      "NSAIDs - reduced antihypertensive effect and renal risk",
      "Diuretics - first-dose hypotension",
      "Lithium - increased lithium toxicity"
    ],
    "monitor": [
      "Blood pressure",
      "Serum potassium",
      "Creatinine/eGFR",
      "Cough and angioedema symptoms"
    ],
    "importantInvestigations": [
      "Serum potassium",
      "Serum creatinine/eGFR",
      "Urinalysis"
    ]
  },
  "BENZOYL PEROXIDE": {
    "halfLife": "Not applicable - topical agent; minimal systemic absorption",
    "sideEffects": [
      "Dryness",
      "Peeling/scaling",
      "Stinging/burning",
      "Redness/irritation",
      "Rare contact dermatitis"
    ],
    "interactions": [
      "No known systemic interactions",
      "Avoid concurrent topical retinoids/astringents - additive irritation",
      "May bleach fabrics, hair, and dyes"
    ],
    "monitor": [
      "Skin irritation and peeling",
      "Tolerability with increasing frequency",
      "Signs of contact dermatitis"
    ],
    "importantInvestigations": [
      "None required"
    ]
  },
  "BENZYL BENZOATE": {
    "halfLife": "Not applicable - topical scabicide; minimal systemic absorption",
    "sideEffects": [
      "Burning/stinging at application site",
      "Itching/irritation",
      "Redness/contact dermatitis",
      "Rare systemic effects with excessive use"
    ],
    "interactions": [
      "No known systemic drug interactions",
      "Avoid concurrent topical irritants/other scabicides",
      "Do not occlude or apply to broken skin unless directed"
    ],
    "monitor": [
      "Application-site irritation",
      "Treatment adherence and repeat application schedule",
      "Resolution of itch/burrows"
    ],
    "importantInvestigations": [
      "None required"
    ]
  },
  "BEPOTASTINE": {
    "halfLife": "Bepotastine ~2-3 h (rapid onset, short duration)",
    "sideEffects": [
      "Drowsiness/sedation",
      "Dry mouth",
      "Headache",
      "Fatigue",
      "Dizziness"
    ],
    "interactions": [
      "CNS depressants/alcohol - additive sedation",
      "Other antihistamines - additive sedation/dry mouth",
      "MAOIs - possible enhanced effects"
    ],
    "monitor": [
      "Sedation/alertness, especially driving",
      "Dry mouth",
      "Symptom control"
    ],
    "importantInvestigations": [
      "None required"
    ]
  },
  "BETAMETHASONE DIPROPIONATE": {
    "halfLife": "Topical use: low systemic exposure; absorbed betamethasone t1/2 ~36-54 h (prolonged, up to ~5 days)",
    "sideEffects": [
      "Skin atrophy, telangiectasia, striae, and hypopigmentation",
      "Perioral dermatitis, contact dermatitis, and secondary skin infection",
      "Hypertrichosis and eyelid/periocular skin changes",
      "Glaucoma or cataract with periocular use",
      "Systemic adrenal suppression with extensive long-term use"
    ],
    "interactions": [
      "Occlusive dressings or extensive application increase systemic absorption",
      "Concurrent systemic corticosteroids or strong CYP3A4 inhibitors (e.g., ritonavir) may potentiate systemic effects",
      "Repeated topical steroids add skin atrophy",
      "Avoid infected or exudative skin unless specifically directed"
    ],
    "monitor": [
      "Skin thickness, atrophy, striae, and telangiectasia at application sites",
      "Hypothalamic-pituitary-adrenal suppression with extensive/prolonged use",
      "Growth and adrenal symptoms in children on long-term therapy",
      "Eye symptoms (pain, blurriness, halos) with periocular use"
    ],
    "importantInvestigations": [
      "Serum cortisol or ACTH stimulation testing if adrenal suppression is suspected",
      "Blood glucose if diabetic with extensive topical use",
      "Skin biopsy/cytology if non-healing or atypical; ophthalmologic exam if periocular"
    ]
  },
  "BIMATOPROST + TIMOLOL": {
    "halfLife": "Bimatoprost t1/2 ~15-17 h; timolol ~2-4 h; ocular effects last longer due to corneal retention",
    "sideEffects": [
      "Conjunctival hyperemia, ocular irritation, and dry eye",
      "Iris and eyelid skin pigmentation, eyelash lengthening/darkening",
      "Systemic beta-blockade: bradycardia, hypotension, fatigue, dizziness",
      "Bronchospasm or wheeze in susceptible patients",
      "Headache, paresthesia, and ocular pain"
    ],
    "interactions": [
      "Concurrent beta-blockers, calcium channel blockers, or digoxin may add bradycardia/hypotension",
      "CYP2D6 inhibitors (e.g., paroxetine) can raise timolol levels",
      "Other prostaglandin analogs or glaucoma drops add ocular and systemic effects",
      "Inhaled beta2-agonists may be antagonized by timolol"
    ],
    "monitor": [
      "IOP, optic nerve, and visual field checks",
      "Eyelash/iris/eyelid pigmentation and ocular irritation",
      "Pulse, BP, and respiratory status for systemic beta-blockade",
      "Adherence to once-daily dosing"
    ],
    "importantInvestigations": [
      "IOP and optic nerve/visual field assessment",
      "ECG or telemetry if symptomatic bradycardia or concomitant beta-blocker",
      "Respiratory assessment if wheeze or dyspnea"
    ]
  },
  "BIO-FERMENTED HEXAPEPTIDE-11, BIO-FERMENTED ZINC, IRON, MAGNESIUM, COPPER, HYDROLYZED SOY/WHEAT PROTEINS": {
    "halfLife": "Absorption: minerals ~1-6 h, protein peptides/amino acids ~1-2 h; no fixed t1/2 for cosmetic peptides",
    "sideEffects": [
      "Nausea, constipation, or dark stools with iron",
      "Metallic taste and GI discomfort",
      "Diarrhea or abdominal cramps with magnesium",
      "Zinc excess may cause nausea and impair copper status",
      "Allergy to soy, wheat, or peptide components"
    ],
    "interactions": [
      "Iron reduces tetracycline/quinolone and levothyroxine absorption - separate by 2-4 h",
      "Zinc can impair copper absorption; high-dose long-term zinc risks copper deficiency",
      "Calcium/minerals may compete - separate mineral doses",
      "Soy/wheat proteins may trigger allergy in sensitized individuals"
    ],
    "monitor": [
      "Iron status (ferritin/hemoglobin) with long-term iron",
      "Copper/ceruloplasmin with prolonged high-dose zinc",
      "GI tolerance/constipation",
      "Renal function if magnesium is used in renal impairment"
    ],
    "importantInvestigations": [
      "Ferritin, serum iron, TIBC/transferrin saturation, and CBC",
      "Copper and ceruloplasmin if zinc supplementation is prolonged",
      "Magnesium and renal panel if indicated"
    ]
  },
  "BLEOMYCIN": {
    "halfLife": "Plasma t1/2 ~2-3 h with a prolonged terminal phase; inactivated by plasma bleomycin hydrolase",
    "sideEffects": [
      "Pulmonary toxicity/fibrosis with cough or dyspnea",
      "Mucositis, stomatitis, and alopecia",
      "Hyperpigmentation, erythema, nail changes, and rash",
      "Fever, anaphylaxis, or Raynaud phenomenon",
      "Myelosuppression and nephrotoxicity (less common)"
    ],
    "interactions": [
      "Radiotherapy or other pulmonary-toxic agents increase fibrosis risk",
      "High inspired oxygen may potentiate pulmonary toxicity",
      "Additive myelosuppression/renal toxicity with other cytotoxic or nephrotoxic drugs"
    ],
    "monitor": [
      "Respiratory symptoms, chest imaging, and pulmonary function with cumulative dose",
      "Renal function and hydration status",
      "Mucositis, skin/nail changes, and fever",
      "CBC/cytopenias"
    ],
    "importantInvestigations": [
      "Chest X-ray/CT and pulmonary function tests (DLCO/FEV1) if respiratory symptoms or high cumulative dose",
      "Renal function and CBC",
      "Bleomycin dose/cumulative exposure review"
    ]
  },
  "BOSUTINIB": {
    "halfLife": "Terminal t1/2 ~22.5 h (22.5 +/- 1.7 h)",
    "sideEffects": [
      "Diarrhea, nausea, vomiting, and abdominal pain",
      "Rash, pruritus, and photosensitivity",
      "Neutropenia, thrombocytopenia, and anemia",
      "Hepatotoxicity/transaminase elevation",
      "Fluid retention/edema, dyspnea, and fatigue"
    ],
    "interactions": [
      "Strong CYP3A4 inhibitors (e.g., ketoconazole, clarithromycin) increase bosutinib exposure",
      "Strong CYP3A4 inducers (e.g., rifampin, St John's wort) reduce efficacy",
      "Antacids/PPIs may reduce absorption - separate dosing",
      "Additive myelosuppression/hepatotoxicity with other cytotoxic or hepatotoxic agents"
    ],
    "monitor": [
      "CBC with differential for cytopenias",
      "Liver function tests for hepatotoxicity",
      "Diarrhea, hydration, and renal function",
      "Pulmonary symptoms for pneumonitis/ILD"
    ],
    "importantInvestigations": [
      "CBC with differential and liver function tests",
      "BCR-ABL1 transcript/response monitoring in CML/ALL",
      "Chest imaging/PFTs if respiratory symptoms develop"
    ]
  },
  "BRIMONIDINE + BRINZOLAMIDE": {
    "halfLife": "Brimonidine t1/2 ~2-3 h; brinzolamide ~3-4 h; ocular effects longer",
    "sideEffects": [
      "Conjunctival hyperemia, pruritus, blurred vision, and dry mouth",
      "Bitter/metallic taste with brinzolamide",
      "Headache, fatigue, drowsiness, or dizziness",
      "Allergic/follicular conjunctivitis",
      "Bradycardia, hypotension, or CNS depression (especially children)"
    ],
    "interactions": [
      "Additive IOP lowering with other glaucoma drops (beta-blockers, CAIs, prostaglandins)",
      "CNS depressants may potentiate drowsiness/dry mouth with brimonidine",
      "Other carbonic anhydrase inhibitors add side effects",
      "Beta-blockers may add bradycardia/hypotension"
    ],
    "monitor": [
      "IOP and ocular surface irritation/allergy",
      "Drowsiness, fatigue, and dry mouth",
      "Pulse/BP in susceptible patients",
      "Systemic signs in children (bradycardia, respiratory depression)"
    ],
    "importantInvestigations": [
      "IOP and optic nerve/visual field assessment",
      "Pulse/BP if symptomatic or on concomitant hypotensives",
      "Ocular exam for allergic/follicular reaction"
    ]
  },
  "BROMFENAC": {
    "halfLife": "Plasma t1/2 ~30-40 min; ocular effect prolonged by corneal retention",
    "sideEffects": [
      "Burning, stinging, blurred vision, and foreign-body sensation",
      "Conjunctival hyperemia, pruritus, and taste perversion",
      "Keratitis/corneal melting or delayed healing (rare, especially post-cataract surgery/prolonged use)",
      "Photophobia or ocular pain"
    ],
    "interactions": [
      "Systemic NSAIDs/aspirin add GI and bleeding risk",
      "Anticoagulants/antiplatelets may increase bleeding risk with substantial systemic absorption",
      "NSAID hypersensitivity/aspirin-sensitive asthma may trigger bronchospasm",
      "Contact lens use depends on formulation - remove if directed"
    ],
    "monitor": [
      "Ocular pain, vision change, and corneal healing",
      "Signs of keratitis or non-healing epithelial defect",
      "Systemic NSAID effects with extensive/long-term use",
      "Hypersensitivity reactions"
    ],
    "importantInvestigations": [
      "Ophthalmologic exam/corneal staining if persistent pain or non-healing defect",
      "Systemic NSAID/bleeding risk assessment with extensive use",
      "INR if anticoagulated and extensive topical use"
    ]
  },
  "BUMETANIDE": {
    "halfLife": "t1/2 ~1-2 h; diuresis lasts longer due to tubular action",
    "sideEffects": [
      "Dehydration, hypovolemia, hypotension, and dizziness",
      "Hypokalemia, hypomagnesemia, hyponatremia, and metabolic alkalosis",
      "Ototoxicity (tinnitus/hearing loss) with rapid IV/high doses",
      "Hyperuricemia/gout, hyperglycemia, and increased calcium excretion",
      "Confusion or arrhythmias from electrolyte disturbances"
    ],
    "interactions": [
      "Aminoglycosides/other ototoxic agents increase ototoxicity risk",
      "Lithium levels may rise - monitor closely",
      "Digoxin toxicity risk with hypokalemia",
      "ACE inhibitors/ARBs/other diuretics add hypotension/renal impairment; NSAIDs may blunt diuresis"
    ],
    "monitor": [
      "Potassium, magnesium, sodium, calcium, and renal function",
      "Volume status, BP, weight, and urine output",
      "Hearing/ototoxicity signs with rapid IV/high doses",
      "Uric acid and glucose with long-term use"
    ],
    "importantInvestigations": [
      "Serum electrolytes, magnesium, and renal function",
      "ECG if arrhythmia risk or hypokalemia",
      "Daily weights/volume status and urinalysis"
    ]
  },
  "BUTAMIRATE CITRATE": {
    "halfLife": "Parent t1/2 ~1.5-1.9 h; active metabolites ~2.7-24 h; apparent whole-drug t1/2 ~6-13 h",
    "sideEffects": [
      "Drowsiness, dizziness, and headache",
      "Nausea, vomiting, diarrhea, or constipation",
      "Dry mouth and blurred vision",
      "Rash or urticaria",
      "Sedation/respiratory depression with overdose or CNS depressants"
    ],
    "interactions": [
      "CNS depressants, alcohol, or opioids add sedation/respiratory depression",
      "Other anticholinergics add dry mouth, urinary retention, and blurred vision",
      "Antitussives may mask pneumonia/pulmonary edema by suppressing cough",
      "MAO inhibitors may potentiate anticholinergic/CNS effects"
    ],
    "monitor": [
      "Sedation/respiratory depression, especially with overdose or CNS depressant co-use",
      "Cough/sputum and underlying respiratory infection",
      "GI tolerance/dry mouth",
      "Signs of anticholinergic toxicity"
    ],
    "importantInvestigations": [
      "Chest imaging/sputum studies if cough is atypical, persistent, or febrile",
      "Sedation/respiratory monitoring for high dose, overdose, or CNS depressant co-use",
      "Medication review for anticholinergic and CNS-depressant interactions"
    ]
  },
  "CAFFEINE + CHLOROTHEOPHYLLINE + CHLORPHENOXAMINE": {
    "halfLife": "Caffeine ~3-7 h; 8-chlorotheophylline ~3-4 h; chlorphenoxamine ~10-15 h (variable)",
    "sideEffects": [
      "Insomnia, nervousness, tremor, and palpitations",
      "Dry mouth, blurred vision, constipation, and urinary retention",
      "Sedation/drowsiness (offset by caffeine)",
      "Nausea/GI upset",
      "Tachycardia or hypertension"
    ],
    "interactions": [
      "Other CNS stimulants/xanthines may increase palpitations/insomnia",
      "CNS depressants/opioids/sedatives add sedation",
      "Other anticholinergics/antihistamines add dry mouth, urinary retention, and blurred vision",
      "MAOIs may potentiate anticholinergic/CNS effects"
    ],
    "monitor": [
      "Heart rate, BP, and palpitations",
      "Sleep/insomnia and nervousness",
      "Sedation and anticholinergic effects (dry mouth, urinary retention, blurred vision)",
      "GI tolerance"
    ],
    "importantInvestigations": [
      "ECG/heart rate if palpitations or underlying cardiac disease",
      "Blood pressure",
      "Medication review for CNS/anticholinergic interactions"
    ]
  },
  "CALCITRIOL": {
    "halfLife": "5-8 h (plasma; biological effect lasts longer)",
    "sideEffects": [
      "Hypercalcemia",
      "Hypercalciuria and kidney stones",
      "Nausea, vomiting, constipation",
      "Polyuria, polydipsia, dehydration",
      "Weakness, confusion, arrhythmias",
      "Nephrocalcinosis with long-term use"
    ],
    "interactions": [
      "Thiazide diuretics: reduce calcium excretion, worsening hypercalcemia",
      "Digoxin: hypercalcemia increases digoxin toxicity and arrhythmia risk",
      "Calcium supplements or antacids: additive hypercalcemia",
      "Corticosteroids or phenytoin: altered vitamin D efficacy or metabolism"
    ],
    "monitor": [
      "Serum calcium and albumin",
      "Serum phosphorus",
      "Urine calcium/creatinine ratio",
      "Creatinine/eGFR and renal ultrasound if symptomatic"
    ],
    "importantInvestigations": [
      "Serum calcium and albumin",
      "24-hour urine calcium",
      "Creatinine/eGFR"
    ]
  },
  "CALCIUM + MAGNESIUM + VITAMIN D": {
    "halfLife": "Calcium about 4-6 h (plasma); vitamin D about 2-3 weeks; magnesium about 24-48 h",
    "sideEffects": [
      "Constipation or abdominal bloating from calcium",
      "Diarrhea or cramps from magnesium, worse in renal impairment",
      "Hypercalcemia with high vitamin D doses",
      "Nausea or dyspepsia",
      "Metallic taste or headache (rare)",
      "Hypermagnesemia in renal failure"
    ],
    "interactions": [
      "Thiazide diuretics: additive hypercalcemia",
      "Tetracyclines, fluoroquinolones or levothyroxine: chelation; separate doses by 2-4 h",
      "Bisphosphonates: separate by at least 30-60 min",
      "Magnesium salts in renal impairment: hypermagnesemia"
    ],
    "monitor": [
      "Serum calcium",
      "Serum magnesium, especially in renal impairment",
      "25-hydroxyvitamin D",
      "Creatinine/eGFR"
    ],
    "importantInvestigations": [
      "Serum calcium, albumin-corrected",
      "Serum magnesium",
      "25-hydroxyvitamin D"
    ]
  },
  "CALCIUM + MAGNESIUM + VITAMIN D3 + VITAMIN C": {
    "halfLife": "Calcium about 4-6 h; vitamin D3 about 2-3 weeks; vitamin C about 2-3 h; magnesium about 24-48 h",
    "sideEffects": [
      "Constipation or bloating from calcium",
      "Diarrhea or cramps from magnesium",
      "Nausea or abdominal upset from high-dose vitamin C",
      "Hypercalcemia with excessive vitamin D",
      "Oxalate kidney stones with high-dose vitamin C",
      "Hypermagnesemia in renal impairment"
    ],
    "interactions": [
      "Thiazide diuretics: additive hypercalcemia",
      "Tetracyclines, fluoroquinolones or levothyroxine: chelation; separate by 2-4 h",
      "High-dose vitamin C: can alter some lab tests and increase oxalate stone risk",
      "Bisphosphonates: separate by 30-60 min"
    ],
    "monitor": [
      "Serum calcium",
      "Serum magnesium and renal function",
      "25-hydroxyvitamin D",
      "Urinalysis or stone history if high-dose vitamin C is used"
    ],
    "importantInvestigations": [
      "Serum calcium and magnesium",
      "25-hydroxyvitamin D",
      "Creatinine/eGFR"
    ]
  },
  "CALCIUM + MAGNESIUM + ZINC + BORON + COPPER + MANGANESE + SELENIUM + VITAMIN D3": {
    "halfLife": "Calcium about 4-6 h; vitamin D3 about 2-3 weeks; trace minerals hours to days and depend on renal status",
    "sideEffects": [
      "Constipation from calcium",
      "Diarrhea or cramps from magnesium",
      "Nausea or metallic taste",
      "Zinc-induced copper deficiency with long-term high zinc",
      "Selenium toxicity: hair or nail brittleness and garlic breath",
      "Manganese neurotoxicity risk with impaired absorption or liver disease"
    ],
    "interactions": [
      "Zinc competes with copper and iron; long-term high zinc can cause copper deficiency",
      "Calcium, magnesium, iron or zinc chelate tetracyclines, quinolones or levothyroxine; separate by 2-4 h",
      "Bisphosphonates: separate by 30-60 min",
      "Selenium or manganese accumulation risk in renal or hepatic impairment"
    ],
    "monitor": [
      "Serum calcium and magnesium",
      "Copper and zinc if long-term high-dose zinc",
      "Selenium and renal function if high-dose long-term use",
      "25-hydroxyvitamin D"
    ],
    "importantInvestigations": [
      "Serum calcium, magnesium, copper and zinc",
      "25-hydroxyvitamin D",
      "Creatinine/eGFR"
    ]
  },
  "CALCIUM + VITAMIN C": {
    "halfLife": "Calcium about 4-6 h (plasma); vitamin C about 2-3 h",
    "sideEffects": [
      "Constipation or bloating from calcium",
      "Nausea or abdominal cramps",
      "Diarrhea from high-dose vitamin C",
      "Hypercalcemia with excessive calcium or combined vitamin D use",
      "Oxalate kidney stones with high-dose vitamin C"
    ],
    "interactions": [
      "Thiazide diuretics: additive hypercalcemia",
      "Tetracyclines, fluoroquinolones or levothyroxine: chelation; separate by 2-4 h",
      "High-dose vitamin C: interferes with some lab tests such as glucose, occult blood and uric acid",
      "Bisphosphonates: separate by 30-60 min"
    ],
    "monitor": [
      "Serum calcium",
      "Creatinine/eGFR",
      "Urinalysis or stone history if vitamin C dose is high"
    ],
    "importantInvestigations": [
      "Serum calcium, albumin-corrected",
      "Creatinine/eGFR",
      "24-hour urine calcium if stones are suspected"
    ]
  },
  "CALCIUM + VITAMIN D + MAGNESIUM + ZINC": {
    "halfLife": "Calcium about 4-6 h; vitamin D about 2-3 weeks; magnesium about 24-48 h; zinc hours to days",
    "sideEffects": [
      "Constipation from calcium",
      "Diarrhea or cramps from magnesium",
      "Hypercalcemia with high vitamin D",
      "Nausea or metallic taste from zinc",
      "Copper deficiency with long-term high zinc",
      "Hypermagnesemia in renal impairment"
    ],
    "interactions": [
      "Thiazide diuretics: additive hypercalcemia",
      "Tetracyclines, fluoroquinolones or levothyroxine: chelation; separate by 2-4 h",
      "Zinc competes with copper; long-term high zinc can cause copper deficiency",
      "Bisphosphonates: separate by 30-60 min"
    ],
    "monitor": [
      "Serum calcium",
      "Serum magnesium and copper/zinc if long-term high-dose zinc",
      "25-hydroxyvitamin D",
      "Creatinine/eGFR"
    ],
    "importantInvestigations": [
      "Serum calcium, magnesium, copper and zinc",
      "25-hydroxyvitamin D",
      "Creatinine/eGFR"
    ]
  },
  "CALCIUM + VITAMIN D3 + PHOSPHORUS": {
    "halfLife": "Calcium about 4-6 h; vitamin D3 about 2-3 weeks; phosphate cleared renally with a short plasma half-life",
    "sideEffects": [
      "Hypercalcemia",
      "Hyperphosphatemia",
      "Nephrocalcinosis or metastatic calcification",
      "Diarrhea or cramps from phosphate salts",
      "Nausea",
      "Bone pain or tetany if calcium-phosphate balance is disturbed in renal failure"
    ],
    "interactions": [
      "Thiazide diuretics: reduce calcium excretion, worsening hypercalcemia",
      "Tetracyclines, fluoroquinolones or levothyroxine: chelation; separate by 2-4 h",
      "Bisphosphonates: separate by 30-60 min",
      "Phosphate binders or antacids: altered phosphate or calcium absorption; coordinate dosing"
    ],
    "monitor": [
      "Serum calcium and phosphate",
      "PTH and vitamin D status",
      "Creatinine/eGFR",
      "Urine calcium or phosphate if stone risk"
    ],
    "importantInvestigations": [
      "Serum calcium, phosphate and albumin",
      "PTH and 25-hydroxyvitamin D",
      "Creatinine/eGFR"
    ]
  },
  "CALCIUM CARBONATE + MAGNESIUM CARBONATE": {
    "halfLife": "Antacid effect about 1-2 h; absorbed calcium about 2-4 h; magnesium acts over hours",
    "sideEffects": [
      "Constipation from calcium",
      "Diarrhea or cramps from magnesium",
      "Bloating, belching or gas",
      "Hypercalcemia with high doses",
      "Milk-alkali syndrome with prolonged high-dose use",
      "Nausea or dyspepsia"
    ],
    "interactions": [
      "Tetracyclines, fluoroquinolones, levothyroxine or iron: chelation; separate by 2-4 h",
      "Bisphosphonates: separate by 30-60 min",
      "Thiazide diuretics: additive hypercalcemia",
      "Proton pump inhibitors or histamine H2 blockers: reduced calcium carbonate dissolution and absorption"
    ],
    "monitor": [
      "Serum calcium",
      "Serum magnesium",
      "Creatinine/eGFR",
      "Symptoms of milk-alkali such as nausea, confusion or polyuria"
    ],
    "importantInvestigations": [
      "Serum calcium and magnesium",
      "Creatinine/eGFR",
      "24-hour urine calcium if stone or renal risk"
    ]
  },
  "CALCIUM CARBONATE + SIMETHICONE": {
    "halfLife": "Antacid effect about 1-2 h; simethicone acts locally and is not absorbed; absorbed calcium about 2-4 h",
    "sideEffects": [
      "Constipation from calcium",
      "Bloating or belching",
      "Nausea or dyspepsia",
      "Flatulence (rare)",
      "Hypercalcemia with high doses",
      "Milk-alkali syndrome with prolonged high-dose use"
    ],
    "interactions": [
      "Tetracyclines, fluoroquinolones, levothyroxine or iron: chelation; separate by 2-4 h",
      "Bisphosphonates: separate by 30-60 min",
      "Thiazide diuretics: additive hypercalcemia",
      "Drugs needing acidic gastric pH such as ketoconazole or atazanavir: reduced absorption with antacid"
    ],
    "monitor": [
      "Serum calcium",
      "Creatinine/eGFR",
      "Symptom control and constipation",
      "Drug levels or absorption if interacting medicines are used"
    ],
    "importantInvestigations": [
      "Serum calcium",
      "Creatinine/eGFR",
      "24-hour urine calcium if stone risk"
    ]
  },
  "CALCIUM CARBONATE + VITAMIN D3 + MAGNESIUM": {
    "halfLife": "Calcium carbonate effect about 1-2 h with absorbed calcium about 2-4 h; vitamin D3 about 2-3 weeks; magnesium about 24-48 h",
    "sideEffects": [
      "Constipation from calcium carbonate",
      "Diarrhea or cramps from magnesium",
      "Nausea or dyspepsia",
      "Hypercalcemia with excessive vitamin D",
      "Milk-alkali syndrome with prolonged high-dose calcium",
      "Hypermagnesemia in renal impairment"
    ],
    "interactions": [
      "Thiazide diuretics: additive hypercalcemia",
      "Tetracyclines, fluoroquinolones, levothyroxine or bisphosphonates: chelation or binding; separate by 2-4 h, and bisphosphonates by 30-60 min",
      "Proton pump inhibitors: reduce calcium carbonate dissolution and absorption",
      "Magnesium salts in renal impairment: hypermagnesemia"
    ],
    "monitor": [
      "Serum calcium",
      "Serum magnesium and creatinine/eGFR",
      "25-hydroxyvitamin D",
      "Symptoms of milk-alkali or hypermagnesemia"
    ],
    "importantInvestigations": [
      "Serum calcium, magnesium and albumin",
      "25-hydroxyvitamin D",
      "Creatinine/eGFR"
    ]
  },
  "CALCIUM LEVULINATE + VITAMIN D3 + VITAMIN B12": {
    "halfLife": "Topical/systemic calcium levulinate: short-lived; vitamin D3 ~2-3 weeks (25-OH-D), vitamin B12 weeks to months (hepatic stores)",
    "sideEffects": [
      "Nausea",
      "Constipation",
      "Metallic taste",
      "Headache",
      "Rare hypercalcemia with excess intake",
      "Local injection-site pain or redness",
      "Rare allergic rash"
    ],
    "interactions": [
      "Thiazide diuretics (additive hypercalcemia risk)",
      "Other calcium or vitamin D supplements (additive effect)",
      "Tetracyclines or fluoroquinolones (calcium chelation reduces absorption)",
      "Levothyroxine (calcium reduces absorption; separate dosing)"
    ],
    "monitor": [
      "Serum calcium",
      "Serum 25-hydroxyvitamin D",
      "Renal function",
      "Symptoms of hypercalcemia"
    ],
    "importantInvestigations": [
      "Serum calcium",
      "25-hydroxyvitamin D",
      "Serum vitamin B12 if deficiency suspected"
    ]
  },
  "CAMPHOR + MENTHOL + METHYL SALICYLATE": {
    "halfLife": "Salicylate from methyl salicylate ~2-3 h at low doses (up to 12-24 h in toxicity); camphor and menthol ~1 h",
    "sideEffects": [
      "Local burning or stinging",
      "Erythema or contact dermatitis",
      "Nausea",
      "Tinnitus",
      "Dizziness",
      "Rare salicylate toxicity with overuse",
      "Wheezing in aspirin-sensitive patients"
    ],
    "interactions": [
      "Anticoagulants such as warfarin (additive bleeding risk)",
      "Other salicylates or NSAIDs (additive toxicity)",
      "Methotrexate (reduced clearance, additive toxicity)",
      "Alcohol (additive GI irritation and bleeding)"
    ],
    "monitor": [
      "Skin reaction and irritation",
      "Salicylate level if large or prolonged use",
      "Bleeding signs and INR if anticoagulated"
    ],
    "importantInvestigations": [
      "Serum salicylate level if toxicity suspected",
      "Renal function",
      "CBC or INR if bleeding risk"
    ]
  },
  "CAMPHOR OIL + EUCALYPTUS + MENTHOL CRYSTAL": {
    "halfLife": "Eucalyptol ~2-3 h; camphor and menthol ~1 h (minimal systemic absorption after topical use)",
    "sideEffects": [
      "Local burning or stinging",
      "Erythema or contact dermatitis",
      "Eye irritation if applied near eyes",
      "Cough or respiratory irritation",
      "Bronchospasm in infants and young children",
      "Rare camphor toxicity (seizures, confusion) if ingested"
    ],
    "interactions": [
      "Other topical camphor, menthol or eucalyptus products (additive irritation)",
      "Concentrated vapor in enclosed spaces with respiratory depressants (sedation/respiratory depression)",
      "Infants and children under 2 years (avoid use because of bronchospasm and aspiration risk)"
    ],
    "monitor": [
      "Skin and eye irritation",
      "Respiratory status and cough",
      "Signs of camphor toxicity if ingested"
    ],
    "importantInvestigations": [
      "Clinical assessment; no routine laboratory tests",
      "Serum camphor or salicylate levels if toxicity suspected"
    ]
  },
  "CAMPHOR OIL + MENTHOL CRYSTALS + EUCALYPTUS OIL": {
    "halfLife": "Eucalyptol ~2-3 h; camphor and menthol ~1 h (little systemic absorption from topical application)",
    "sideEffects": [
      "Local warmth or burning",
      "Dryness or cracking of skin",
      "Contact dermatitis",
      "Eye stinging if used too close to eyes",
      "Cough or airway irritation",
      "Rare bronchospasm in young children",
      "Camphor toxicity (seizures, drowsiness) if ingested"
    ],
    "interactions": [
      "Other camphor- or menthol-containing topicals (additive irritation)",
      "Respiratory depressants with high-concentration vapor (sedation)",
      "Children under 2 years (avoid use due to bronchospasm/aspiration risk)"
    ],
    "monitor": [
      "Skin condition",
      "Breathing and cough",
      "Neurologic signs if camphor ingested"
    ],
    "importantInvestigations": [
      "Clinical assessment; no routine tests",
      "Camphor level if severe toxicity suspected"
    ]
  },
  "CAMYLOFIN + DIPYRONE(METAMIZOLE)": {
    "halfLife": "Camylofin ~1.5-2 h; metamizole ~2-3 h (active metabolite may last longer)",
    "sideEffects": [
      "Dizziness",
      "Dry mouth",
      "Blurred vision",
      "Constipation",
      "Urinary retention",
      "Nausea",
      "Rash or hypersensitivity",
      "Rare agranulocytosis"
    ],
    "interactions": [
      "Other anticholinergic drugs (additive dry mouth, constipation, urinary retention)",
      "Antidepressants (additive anticholinergic effects)",
      "Anticoagulants (metamizole may increase bleeding risk)",
      "Methotrexate or NSAIDs (additive bone-marrow and GI toxicity)"
    ],
    "monitor": [
      "Complete blood count with differential (agranulocytosis)",
      "Renal function",
      "Blood pressure and heart rate",
      "Anticholinergic side effects"
    ],
    "importantInvestigations": [
      "Complete blood count",
      "Renal and liver function",
      "Skin allergy assessment if history of drug reaction"
    ]
  },
  "CARBAMIDE PEROXIDE": {
    "halfLife": "Not applicable; carbamide peroxide decomposes rapidly in the ear canal releasing oxygen",
    "sideEffects": [
      "Stinging or burning on application",
      "Transient hearing muffling or white residue",
      "Irritation of surrounding skin",
      "Rare allergic contact dermatitis",
      "Do not use with a perforated eardrum (middle-ear irritation risk)"
    ],
    "interactions": [
      "Perforated tympanic membrane (contraindicated)",
      "Concurrent ototoxic drugs such as aminoglycosides if perforation is possible",
      "Other earwax softeners (no major interaction; avoid alternating without advice)"
    ],
    "monitor": [
      "Ear canal symptoms and comfort",
      "Hearing and drainage",
      "Signs of irritation or infection"
    ],
    "importantInvestigations": [
      "Otoscopy to exclude perforation before use"
    ]
  },
  "CARBOMER": {
    "halfLife": "Not applicable; carbomer is a topical/ocular vehicle polymer that is not meaningfully absorbed",
    "sideEffects": [
      "Stinging or burning on application",
      "Local erythema or dryness",
      "Transient blurring with ocular use",
      "Rare contact dermatitis",
      "Product thickening or pilling with other formulations"
    ],
    "interactions": [
      "Viscosity changes with electrolytes or high ion strength (gel may thin or destabilize)",
      "Compatibility with other polymers/gelling agents should be checked",
      "Ocular: separate from other eye drops by about 5 minutes"
    ],
    "monitor": [
      "Local skin or eye tolerance",
      "Irritation or dryness",
      "Product consistency if compounded"
    ],
    "importantInvestigations": [
      "None routine"
    ]
  },
  "CARBOXYMETHYLCYSTEINE": {
    "halfLife": "Carbocisteine ~2 h",
    "sideEffects": [
      "Nausea",
      "Vomiting",
      "Diarrhea",
      "Gastric irritation",
      "Rash",
      "Rare bronchospasm"
    ],
    "interactions": [
      "Antitussives or cough suppressants (may impair clearance of secretions)",
      "Antihistamines or drying agents (may oppose mucolytic effect)",
      "Concurrent antibiotics may be used to loosen secretions; no major interaction"
    ],
    "monitor": [
      "Gastrointestinal tolerance",
      "Cough and respiratory status",
      "Skin rash or allergy"
    ],
    "importantInvestigations": [
      "None routine; clinical respiratory assessment"
    ]
  },
  "CEFAZOLIN": {
    "halfLife": "About 1-1.8 h (prolonged in renal impairment)",
    "sideEffects": [
      "Rash",
      "Pruritus",
      "Diarrhea",
      "Nausea",
      "Clostridioides difficile diarrhea",
      "Anaphylaxis or severe allergic reaction",
      "Rare seizures with high doses or renal impairment",
      "Genital candidiasis"
    ],
    "interactions": [
      "Warfarin (increased INR and bleeding risk)",
      "Methotrexate (reduced clearance, additive toxicity)",
      "Probenecid (reduced renal secretion, higher levels)",
      "Other beta-lactams or allergy history (cross-reactivity)"
    ],
    "monitor": [
      "Renal function",
      "Complete blood count",
      "Allergy and skin reactions",
      "INR if on warfarin"
    ],
    "importantInvestigations": [
      "Complete blood count",
      "Serum creatinine/eGFR",
      "Culture and sensitivity if treating infection"
    ]
  },
  "CEFTIBUTEN": {
    "halfLife": "About 2 h (prolonged in renal impairment)",
    "sideEffects": [
      "Diarrhea",
      "Nausea",
      "Rash",
      "Clostridioides difficile diarrhea",
      "Genital or oral candidiasis",
      "Rare seizures with renal impairment or high doses"
    ],
    "interactions": [
      "Probenecid (increased ceftibuten levels)",
      "Warfarin (increased INR and bleeding risk)",
      "Allopurinol (higher risk of rash)",
      "Oral contraceptives (use backup contraception)"
    ],
    "monitor": [
      "Renal function",
      "Complete blood count",
      "Allergy and skin reactions"
    ],
    "importantInvestigations": [
      "Serum creatinine/eGFR",
      "Complete blood count",
      "Culture and sensitivity if treating infection"
    ]
  },
  "CEREBROLYSIN": {
    "halfLife": "Short; peptide mixture cleared within hours (~2-3 h after IV/IM)",
    "sideEffects": [
      "Headache",
      "Dizziness",
      "Nausea",
      "Insomnia",
      "Agitation",
      "Injection-site reactions",
      "Rare allergic reactions",
      "Rare seizures"
    ],
    "interactions": [
      "CNS depressants/anaesthetics: possible additive sedation",
      "Other neuroactive drugs: theoretical additive effects",
      "No established major PK interactions"
    ],
    "monitor": [
      "Neurological status and mental function",
      "Vital signs and allergic reactions",
      "Injection-site reactions",
      "Renal/hepatic function in severe impairment"
    ],
    "importantInvestigations": [
      "Baseline neurological assessment",
      "Allergy history to peptides/animal proteins",
      "Renal and hepatic function if severe comorbidity"
    ]
  },
  "CETRIMIDE + LIDOCAINE": {
    "halfLife": "Lidocaine plasma t1/2 ~1.5-2 h; cetrimide not appreciably absorbed",
    "sideEffects": [
      "Local stinging/burning",
      "Contact dermatitis/itching",
      "Temporary numbness",
      "Skin dryness/peeling",
      "Rare systemic lidocaine toxicity with large/occluded use",
      "Rare allergic reactions"
    ],
    "interactions": [
      "Other topical anaesthetics/antiseptics: additive irritation/toxicity risk",
      "Anionic soaps may reduce cetrimide activity",
      "Broken skin or large areas increase lidocaine absorption"
    ],
    "monitor": [
      "Application-site skin condition and irritation",
      "Signs of lidocaine toxicity if extensive use",
      "Allergic reaction (rash, swelling, breathing difficulty)"
    ],
    "importantInvestigations": [
      "Skin assessment and allergy history",
      "Patch testing for repeated use",
      "If toxicity suspected: ECG, vitals, serum lidocaine level"
    ]
  },
  "CETYLPYRIDINIUM + FLUORIDE": {
    "halfLife": "CPC oral residual activity hours; fluoride plasma t1/2 ~2-3 h",
    "sideEffects": [
      "Altered taste",
      "Tooth/tongue staining with prolonged use",
      "Mucosal burning/irritation",
      "Dry mouth",
      "Rare allergic reaction",
      "Rare oral mucosal ulceration"
    ],
    "interactions": [
      "Anionic detergents/soaps reduce CPC activity",
      "Other fluoride products: additive fluorosis risk with excessive intake",
      "Avoid concurrent other antiseptic mouthwashes unless directed"
    ],
    "monitor": [
      "Oral mucosa and tongue for irritation/staining",
      "Dental condition and fluoride intake",
      "Signs of allergy"
    ],
    "importantInvestigations": [
      "Dental/oral examination",
      "Fluoride intake assessment (especially children)",
      "Allergy history"
    ]
  },
  "CETYLPYRIDINIUM CHLORIDE + LIDOCAINE": {
    "halfLife": "Lidocaine ~1.5-2 h; CPC short residual (minutes-hours)",
    "sideEffects": [
      "Local numbness/tingling",
      "Stinging/burning",
      "Irritation/rash at site",
      "Metallic taste if oral/throat use",
      "Rare systemic lidotoxicity with excessive application",
      "Rare allergic reaction"
    ],
    "interactions": [
      "Other topical anaesthetics: additive numbness/toxicity",
      "Anionic soaps reduce CPC activity",
      "Extensive/broken skin or occlusion increases lidocaine absorption"
    ],
    "monitor": [
      "Application site and extent of numbness",
      "Systemic toxicity signs if large area",
      "Allergic reactions"
    ],
    "importantInvestigations": [
      "Skin/mucosal assessment and allergy history",
      "Vitals if extensive application",
      "If toxicity suspected: ECG and serum lidocaine level"
    ]
  },
  "CHAMOMILE EXTRACT + TRICLOSAN + CHLORHEXIDINE + TEA TREE OIL": {
    "halfLife": "Chlorhexidine residual 12-24 h; triclosan ~20 h; chamomile/tea tree short",
    "sideEffects": [
      "Taste disturbance",
      "Tooth/tongue staining (chlorhexidine)",
      "Mouth/throat irritation or burning",
      "Dryness/mucosal desquamation",
      "Allergic contact dermatitis (tea tree oil/chlorhexidine)",
      "Rare anaphylaxis with chlorhexidine",
      "GI upset if swallowed"
    ],
    "interactions": [
      "Anionic detergents/soaps inactivate chlorhexidine; separate use by 30-60 min",
      "Avoid concurrent other antiseptic products unless directed",
      "Tea tree oil may add irritancy/allergy; caution with eczema/rosacea"
    ],
    "monitor": [
      "Oral mucosa/skin for irritation, staining, dryness",
      "Allergic reactions (rash, swelling, breathing difficulty)",
      "Dental/wound healing and hygiene"
    ],
    "importantInvestigations": [
      "Oral/dental or skin assessment",
      "Allergy history (chlorhexidine, tea tree oil, fragrances)",
      "Review of concurrent antiseptic/detergent products"
    ]
  },
  "CHLORAMPHENICOL + DEXAMETHASONE": {
    "halfLife": "Chloramphenicol ~1-3 h (prolonged in hepatic impairment); dexamethasone plasma ~2-4 h (biological effect longer)",
    "sideEffects": [
      "Local stinging/blurred vision",
      "Eye irritation/redness",
      "Allergic reaction",
      "Rare bone marrow suppression/aplastic anaemia (mainly systemic chloramphenicol)",
      "Raised eye pressure/cataract with prolonged steroid use",
      "Delayed healing/infection risk with steroids"
    ],
    "interactions": [
      "Other corticosteroids/immunosuppressants: additive effects",
      "Chloramphenicol with marrow-toxic drugs (e.g., methotrexate): additive risk",
      "Other eye preparations: stagger administration and avoid contamination"
    ],
    "monitor": [
      "Eye pain, vision, redness, discharge",
      "Intraocular pressure and visual acuity with prolonged steroid use",
      "Infection/allergy signs; systemic symptoms if chloramphenicol absorbed"
    ],
    "importantInvestigations": [
      "Ophthalmological examination and IOP",
      "CBC if systemic chloramphenicol or prolonged therapy",
      "Allergy history"
    ]
  },
  "CHLORAMPHENICOL + DEXAMETHASONE + TETRYZOLINE": {
    "halfLife": "Chloramphenicol ~1-3 h; tetryzoline ~3-5 h (ocular); dexamethasone longer",
    "sideEffects": [
      "Stinging/burning",
      "Mydriasis/blurred vision",
      "Dryness",
      "Rebound redness with excessive use",
      "Allergic reaction",
      "Rare bone marrow suppression/aplastic anaemia (chloramphenicol)",
      "Raised IOP with steroid"
    ],
    "interactions": [
      "Sympathomimetics/other decongestants: additive vasoconstriction/raised BP",
      "Other corticosteroids/immunosuppressants: additive effects",
      "Chloramphenicol with marrow-toxic drugs: additive risk"
    ],
    "monitor": [
      "Eye pain, vision, pupil size, redness",
      "Intraocular pressure with steroid use",
      "Systemic toxicity/allergy signs"
    ],
    "importantInvestigations": [
      "Ophthalmological examination and IOP",
      "CBC if systemic chloramphenicol or prolonged use",
      "Allergy history"
    ]
  },
  "CHLORHEXIDINE + CHLOROCRESOL + HEXAMIDINE": {
    "halfLife": "Chlorhexidine residual 6-24 h; chlorocresol/hexamedine short-acting",
    "sideEffects": [
      "Skin irritation/dryness",
      "Contact dermatitis",
      "Staining/desquamation",
      "Rare anaphylaxis with chlorhexidine",
      "Ocular irritation if near eyes",
      "Odour"
    ],
    "interactions": [
      "Anionic soaps/detergents reduce activity; avoid mixing",
      "Other antiseptics may be inactivated",
      "Avoid contact with eyes/ears and broken mucosa"
    ],
    "monitor": [
      "Skin integrity and irritation",
      "Allergic reaction signs",
      "Mucosal/eye protection"
    ],
    "importantInvestigations": [
      "Skin/mucosal assessment",
      "Allergy history (chlorhexidine)",
      "Check for broken skin and indication"
    ]
  },
  "CHLORHEXIDINE + SILVER SULFADIAZINE": {
    "halfLife": "Silver sulfadiazine/sulfadiazine plasma t1/2 ~9-12 h; chlorhexidine residual on wound",
    "sideEffects": [
      "Transient silver staining/darkening",
      "Pain/burning at application",
      "Hypersensitivity/rash",
      "Rare leukopenia/thrombocytopenia (sulfonamide)",
      "Rare kernicterus in neonates",
      "Rare renal effects with extensive use"
    ],
    "interactions": [
      "Other sulfonamides/antibiotics: additive toxicity; avoid duplicate therapy",
      "Corticosteroids/immunosuppressants: infection risk",
      "Chlorhexidine with anionic products: reduced activity"
    ],
    "monitor": [
      "Wound appearance/healing and pain",
      "CBC if extensive/long-term use",
      "Renal function and allergy signs"
    ],
    "importantInvestigations": [
      "Wound culture/assessment",
      "CBC and renal function for extensive use",
      "Allergy history (sulfonamides)"
    ]
  },
  "CHLOROXYLENOL": {
    "halfLife": "Not appreciably absorbed through intact skin; residual antimicrobial action on skin",
    "sideEffects": [
      "Skin irritation/drying",
      "Chemical burn with occlusive/large-area use",
      "Contact dermatitis",
      "Rare systemic toxicity (nausea, CNS effects) if absorbed",
      "Rare allergic reaction"
    ],
    "interactions": [
      "Other antiseptics/detergents may reduce or alter activity",
      "Avoid large burns/broken skin (increased absorption)",
      "Concurrent topical products may increase irritation"
    ],
    "monitor": [
      "Skin condition and signs of irritation/burn",
      "Systemic symptoms if extensive use",
      "Allergy history"
    ],
    "importantInvestigations": [
      "Skin assessment",
      "Allergy/sensitivity history",
      "If systemic absorption suspected: vitals, ECG, labs"
    ]
  },
  "CHLORPHENIRAMINE + PARACETAMOL(ACETAMINOPHEN) + PHENYLEPHRINE": {
    "halfLife": "Paracetamol 2-3 h; chlorpheniramine 12-24 h; phenylephrine ~2-3 h (overall symptom relief ~4-6 h)",
    "sideEffects": [
      "Sedation and drowsiness",
      "Dry mouth and blurred vision",
      "Nausea or gastrointestinal upset",
      "Tachycardia or palpitations",
      "Insomnia or nervousness",
      "Dizziness",
      "Urinary retention, especially in older men"
    ],
    "interactions": [
      "Alcohol and other CNS depressants (additive sedation)",
      "MAO inhibitors or beta-blockers (hypertensive or arrhythmic risk with phenylephrine)",
      "Warfarin or other anticoagulants (paracetamol can raise INR)",
      "Other sympathomimetics or stimulants (additive cardiovascular effects)"
    ],
    "monitor": [
      "Sedation and fall risk, especially in older adults",
      "Blood pressure and heart rate",
      "Total daily paracetamol dose and liver symptoms"
    ],
    "importantInvestigations": [
      "Liver function tests if high-dose, chronic, or overdose paracetamol",
      "INR if concurrent warfarin"
    ]
  },
  "CHLORZOXAZONE + IBUPROFEN": {
    "halfLife": "Chlorzoxazone ~2 h (peak 1-1.5 h); ibuprofen ~2 h (4-5 h with extended-release)",
    "sideEffects": [
      "Drowsiness and dizziness",
      "Sedation with alcohol or other depressants",
      "Nausea, dyspepsia, or abdominal pain",
      "Heartburn or gastric ulcer/bleeding risk",
      "Headache",
      "Rash or pruritus"
    ],
    "interactions": [
      "Other NSAIDs or aspirin (additive GI bleeding and renal risk)",
      "Warfarin or other anticoagulants (bleeding)",
      "Alcohol and CNS depressants (additive sedation)",
      "Lithium or cyclosporine (NSAID interaction)"
    ],
    "monitor": [
      "Sedation and fall risk",
      "GI symptoms and signs of bleeding",
      "Blood pressure and renal function if dehydrated, elderly, or kidney disease"
    ],
    "importantInvestigations": [
      "Liver function tests (rare chlorzoxazone hepatotoxicity)",
      "Renal function and CBC if NSAID risk factors",
      "INR if anticoagulated"
    ]
  },
  "CHOLESTYRAMINE": {
    "halfLife": "Not applicable (non-absorbed resin; binds bile acids in the gut, no meaningful plasma half-life)",
    "sideEffects": [
      "Constipation",
      "Bloating, abdominal distension, or cramping",
      "Nausea or vomiting",
      "Hyperchloremic metabolic acidosis (rare with long-term high dose)",
      "Fat-soluble vitamin deficiency (A, D, E, K) with long-term use"
    ],
    "interactions": [
      "Binds and reduces absorption of many drugs (levothyroxine, warfarin, digoxin, thiazides, some antibiotics); separate doses by 1-4 h",
      "May reduce absorption of fat-soluble vitamins",
      "Other bile acid sequestrants or colestipol (additive effect)"
    ],
    "monitor": [
      "Bowel habit and constipation",
      "Lipid profile (total and LDL cholesterol)",
      "Vitamin A, D, E, K status with long-term use",
      "Drug levels or INR for interacting medicines"
    ],
    "importantInvestigations": [
      "Lipid panel (LDL, total cholesterol, triglycerides)",
      "INR if on warfarin",
      "Vitamin levels (A, D, E, K) if long-term or high dose"
    ]
  },
  "CHONDROITIN + GLUCOSAMINE + VITAMIN C": {
    "halfLife": "Not well established (dietary supplement; glucosamine ~2-4 h, chondroitin variable, vitamin C ~2 h)",
    "sideEffects": [
      "Nausea, diarrhea, or abdominal discomfort",
      "Gastric irritation",
      "Headache",
      "Insomnia or nervousness with high-dose vitamin C",
      "Possible hypoglycemia-like symptoms or altered glucose with diabetes therapy"
    ],
    "interactions": [
      "Warfarin (increased INR reported with glucosamine)",
      "Insulin or oral hypoglycemics (possible additive glucose lowering)",
      "Other chondroitin/glucosamine products (duplicate therapy)"
    ],
    "monitor": [
      "GI tolerance",
      "Blood glucose and HbA1c in diabetes",
      "INR if on warfarin"
    ],
    "importantInvestigations": [
      "INR if on warfarin",
      "Fasting glucose or HbA1c if diabetic",
      "None routine for short-term use"
    ]
  },
  "CHROMIUM": {
    "halfLife": "Not well characterized (plasma half-life of several hours with tissue storage; supplements cleared over days)",
    "sideEffects": [
      "Nausea, headache, or dizziness",
      "Gastrointestinal upset",
      "Hypoglycemia or tremor with diabetes medicines",
      "Rare hepatotoxicity or nephrotoxicity at high doses"
    ],
    "interactions": [
      "Insulin or sulfonylureas (possible hypoglycemia)",
      "Corticosteroids or other hyperglycemic agents (may reduce effect)",
      "Iron or zinc supplements (altered absorption)"
    ],
    "monitor": [
      "Blood glucose and hypoglycemia symptoms",
      "Renal and hepatic function with high-dose long-term use",
      "GI tolerance"
    ],
    "importantInvestigations": [
      "Fasting glucose or HbA1c",
      "Liver and renal function tests if high-dose or long-term",
      "None routine at typical doses"
    ]
  },
  "CICLOPIROX OLAMINE": {
    "halfLife": "Not applicable for topical use (minimal systemic absorption; no meaningful plasma half-life)",
    "sideEffects": [
      "Local burning, stinging, or itching",
      "Redness or irritation at the application site",
      "Dryness or scaling",
      "Contact dermatitis (rare)"
    ],
    "interactions": [
      "Minimal systemic interactions with topical use",
      "Other topical products on the same site (additive irritation)",
      "Occlusive dressings unless directed (increased absorption)"
    ],
    "monitor": [
      "Local skin reaction and tolerability",
      "Nail condition and growth if using nail lacquer",
      "Signs of worsening infection or fungal spread"
    ],
    "importantInvestigations": [
      "KOH microscopy or fungal culture if diagnosis is unclear",
      "None routine for short-term topical use",
      "Skin biopsy rarely for refractory cases"
    ]
  },
  "CLIOQUINOL(IODOCHLORHYDROXYQUIN) + FLUMETHASONE": {
    "halfLife": "Topical use: local action with minimal systemic absorption on small areas (flumethasone potency is high, especially under occlusion)",
    "sideEffects": [
      "Local burning, stinging, or itching",
      "Skin atrophy, striae, or telangiectasia with prolonged use",
      "Acne or perioral dermatitis",
      "Hypertrichosis",
      "Contact dermatitis"
    ],
    "interactions": [
      "Other topical corticosteroids or antimicrobials (additive effects)",
      "Occlusive dressings or large-area use (increased systemic steroid absorption)",
      "Systemic corticosteroids (additive adrenal suppression)"
    ],
    "monitor": [
      "Local skin appearance and signs of atrophy or striae",
      "Duration and area of use",
      "Signs of systemic absorption with extensive or prolonged use"
    ],
    "importantInvestigations": [
      "KOH microscopy or culture to confirm fungal or bacterial infection",
      "None routine for short-term small-area use",
      "Adrenal function tests only with extensive or prolonged use"
    ]
  },
  "CLIOQUINOL(IODOCHLORHYDROXYQUIN) + HYDROCORTISONE ACETATE": {
    "halfLife": "Topical use: local action; hydrocortisone plasma half-life ~1-2 h but absorption is minimal with small areas",
    "sideEffects": [
      "Local burning or itching",
      "Skin atrophy or striae with prolonged use",
      "Acne or perioral dermatitis",
      "Contact dermatitis"
    ],
    "interactions": [
      "Other topical corticosteroids or antimicrobials",
      "Occlusive dressings (increased absorption)",
      "Systemic corticosteroids (additive effects)"
    ],
    "monitor": [
      "Local skin reaction and signs of atrophy",
      "Duration and area of use",
      "Signs of worsening infection"
    ],
    "importantInvestigations": [
      "KOH microscopy or culture if infection is uncertain",
      "None routine for short-term use",
      "Adrenal function only with extensive or prolonged use"
    ]
  },
  "CLOPIDOGREL + ACETYLSALICYLIC ACID": {
    "halfLife": "Clopidogrel parent ~6-7 h (prodrug; active metabolite short-lived); aspirin ~15-20 min with irreversible platelet effect lasting platelet lifespan (~7-10 days)",
    "sideEffects": [
      "Bleeding such as bruising, epistaxis, or GI bleeding",
      "Dyspepsia or GI upset",
      "Rash or itching",
      "Thrombocytopenia (rare)",
      "Neutropenia (rare)"
    ],
    "interactions": [
      "NSAIDs or other anticoagulants/antiplatelets (additive bleeding)",
      "Omeprazole or esomeprazole (reduced clopidogrel activation; pantoprazole preferred)",
      "SSRIs or SNRIs (increased bleeding risk)",
      "High-dose aspirin or other cyclooxygenase inhibitors"
    ],
    "monitor": [
      "Bleeding signs and hemoglobin/hematocrit",
      "Platelet count if cytopenia is suspected",
      "Adherence and bleeding history; avoid duplicate aspirin/NSAID therapy"
    ],
    "importantInvestigations": [
      "CBC with platelets",
      "Hb/Hct and stool occult blood if bleeding is suspected",
      "No routine INR monitoring (warfarin is not the comparator)"
    ]
  },
  "COAGULATION FACTOR VIII + VON WILLEBRAND FACTOR": {
    "halfLife": "Factor VIII ~12 h (12-16 h); von Willebrand factor ~12-16 h depending on formulation; dose adjusted to factor level",
    "sideEffects": [
      "Infusion-site pain or reactions",
      "Headache or fever",
      "Allergic or anaphylactic reactions (rare)",
      "Inhibitor development (neutralizing antibodies)",
      "Thromboembolism (rare, especially with high doses or existing thrombosis risk)"
    ],
    "interactions": [
      "NSAIDs or aspirin (additive bleeding risk)",
      "Antifibrinolytics such as tranexamic acid (additive hemostasis)",
      "Other factor concentrates or procoagulants (duplicate therapy)"
    ],
    "monitor": [
      "Factor VIII and VWF levels (rFVIII:C, VWF:Ag, VWF:RCo) after dosing",
      "Bleeding control and joint status",
      "Inhibitor screening if response is inadequate",
      "Thrombotic signs with high doses"
    ],
    "importantInvestigations": [
      "Factor VIII activity and VWF antigen/activity levels",
      "Inhibitor titer (Nijmegen/Bethesda) if inadequate response",
      "CBC and liver/renal function as clinically indicated"
    ]
  },
  "COD LIVER OIL + VITAMIN E": {
    "halfLife": "Mixed: vitamin E plasma t1/2 ~1-2 days (biological effect weeks); vitamin A ~4-8 h; vitamin D ~2-3 weeks; omega-3 fatty acids hours-days",
    "sideEffects": [
      "Fishy burps, nausea, or loose stools",
      "High-dose vitamin A: headache, dry skin, or liver injury",
      "High-dose vitamin E: bleeding tendency",
      "Rare allergic reaction"
    ],
    "interactions": [
      "Anticoagulants/antiplatelets: additive bleeding risk with vitamin E",
      "Vitamin A plus isotretinoin or other retinoids: additive toxicity/teratogenicity",
      "Orlistat or fat malabsorption: reduced absorption of vitamins A, D, E"
    ],
    "monitor": [
      "Bleeding signs or INR if on anticoagulants",
      "Vitamin A/D status if long-term high-dose use",
      "Liver function tests with chronic high-dose vitamin A"
    ],
    "importantInvestigations": [
      "Serum retinol",
      "25-hydroxyvitamin D",
      "INR if anticoagulant therapy"
    ]
  },
  "COLESEVELAM": {
    "halfLife": "Not absorbed systemically; gut bile-acid binding; cholesterol effect builds over 2-4 weeks",
    "sideEffects": [
      "Constipation",
      "Abdominal pain, bloating, or gas",
      "Heartburn or nausea",
      "Rare hyperchloremic metabolic acidosis",
      "Rare elevated liver enzymes"
    ],
    "interactions": [
      "Warfarin: reduced absorption; monitor INR and separate doses",
      "Levothyroxine, digoxin, or thiazides: reduced absorption; give other drugs 1 h before or 4 h after",
      "Fat-soluble vitamins A, D, E, K: reduced absorption"
    ],
    "monitor": [
      "Lipid panel after 4-12 weeks",
      "INR if on warfarin",
      "GI tolerance and bowel habits",
      "Electrolytes if acidosis suspected"
    ],
    "importantInvestigations": [
      "Fasting lipid panel",
      "INR if warfarin",
      "Serum electrolytes/acid-base if symptomatic"
    ]
  },
  "COLOSTRUM + LACTOFERRIN": {
    "halfLife": "Lactoferrin plasma t1/2 is short/variable; colostral immunoglobulins are digested and not persistent",
    "sideEffects": [
      "Nausea, diarrhea, or abdominal discomfort",
      "Constipation",
      "Allergic reaction if milk/dairy sensitive",
      "Rare rash or urticaria"
    ],
    "interactions": [
      "Iron supplements: lactoferrin may alter iron absorption",
      "Milk/dairy products or allergy: avoid colostrum-derived products",
      "Immunosuppressants: theoretical additive immune modulation (caution)"
    ],
    "monitor": [
      "GI tolerance",
      "Allergy symptoms such as rash, wheeze, or swelling",
      "Iron status if treating deficiency"
    ],
    "importantInvestigations": [
      "Ferritin and CBC if iron deficiency suspected",
      "Allergy evaluation if reaction occurs"
    ]
  },
  "CREATINE MONOHYDRATE": {
    "halfLife": "Plasma creatine t1/2 ~1-3 h; muscle loading takes ~4 weeks; washout takes weeks",
    "sideEffects": [
      "Water retention and weight gain",
      "Stomach upset, diarrhea, or nausea",
      "Muscle cramps or dehydration (not clearly causal)",
      "Possible kidney stress in pre-existing kidney disease",
      "Rare allergic reaction"
    ],
    "interactions": [
      "NSAIDs, aminoglycosides, or cyclosporine: caution with kidney disease",
      "Caffeine or stimulants: may worsen dehydration",
      "Renal-impairing drugs: monitor kidney function"
    ],
    "monitor": [
      "Serum creatinine/eGFR, especially with kidney disease or nephrotoxins",
      "Body weight and hydration",
      "GI tolerance"
    ],
    "importantInvestigations": [
      "Serum creatinine and eGFR",
      "Cystatin C if creatinine is confounded by muscle mass",
      "Urinalysis if kidney symptoms"
    ]
  },
  "CROTAMITON": {
    "halfLife": "Topical: minimal systemic absorption and no reliable single half-life; oral overdose is variable",
    "sideEffects": [
      "Temporary burning, stinging, or itching at application site",
      "Contact dermatitis or skin irritation",
      "Dryness or rash",
      "Rare systemic effects after extensive use or overdose"
    ],
    "interactions": [
      "Occlusive dressings or large-area use: increased absorption",
      "Alcohol-based or astringent topical products: additive irritation",
      "Other topical corticosteroids: irritation may increase",
      "Oral ingestion: serious toxicity; seek emergency care"
    ],
    "monitor": [
      "Skin irritation and contact dermatitis",
      "Application-site reactions",
      "Systemic symptoms if excessive use"
    ],
    "importantInvestigations": [
      "Skin examination or biopsy if persistent rash",
      "Skin scraping for scabies if treatment fails"
    ]
  },
  "CYPROHEPTADINE": {
    "halfLife": "Plasma t1/2 ~8-12 h; active metabolites prolong effect",
    "sideEffects": [
      "Sedation and drowsiness",
      "Dry mouth, blurred vision, or urinary retention",
      "Constipation",
      "Weight gain and increased appetite",
      "Agitation or restlessness, especially in children",
      "Rare cholestatic jaundice or hepatitis"
    ],
    "interactions": [
      "CNS depressants, alcohol, or opioids: additive sedation",
      "MAOIs: prolonged or severe effects; avoid",
      "Other anticholinergics: additive dry mouth, constipation, urinary retention"
    ],
    "monitor": [
      "Sedation and mentation",
      "Anticholinergic effects (mouth, eyes, bladder, bowels)",
      "Weight and appetite",
      "Liver enzymes with prolonged use"
    ],
    "importantInvestigations": [
      "Liver function tests if prolonged use or jaundice",
      "No routine labs otherwise"
    ]
  },
  "DACOMITINIB": {
    "halfLife": "Plasma t1/2 ~2-3 h; peak ~1-3 h; steady state within days",
    "sideEffects": [
      "Upper respiratory tract infection or nasopharyngitis",
      "Candidiasis, including oral thrush",
      "Acne or acneiform eruption",
      "Headache",
      "Serious infections, including tuberculosis reactivation"
    ],
    "interactions": [
      "Live vaccines: avoid during treatment",
      "Other immunosuppressants or biologics: additive infection risk",
      "Strong CYP3A4 inhibitors/inducers: may alter exposure; check labeling"
    ],
    "monitor": [
      "Infection signs and symptoms",
      "TB and hepatitis screening before and periodically",
      "CBC with absolute neutrophil count",
      "Lipid panel if indicated"
    ],
    "importantInvestigations": [
      "Tuberculosis screening (IGRA and chest imaging)",
      "CBC with differential",
      "Hepatitis B/C screening"
    ]
  },
  "DANAZOL": {
    "halfLife": "Plasma t1/2 ~5-8 h; active metabolites prolong androgen effects",
    "sideEffects": [
      "Acne, oily skin, hirsutism, or voice deepening",
      "Weight gain or edema",
      "Menstrual suppression or amenorrhea",
      "Hot flashes or decreased libido",
      "Elevated liver enzymes; rare peliosis hepatis or liver tumors",
      "Thrombocytopenia or other cytopenias"
    ],
    "interactions": [
      "Warfarin or other anticoagulants: increased effect; monitor INR",
      "Cyclosporine or tacrolimus: increased levels; avoid or monitor",
      "Other CYP3A4-metabolized drugs: altered levels; check labeling",
      "Liver-toxic drugs: additive hepatotoxicity"
    ],
    "monitor": [
      "Liver function tests",
      "CBC with platelets",
      "Lipid panel (HDL)",
      "Androgen effects such as acne, hirsutism, or voice change"
    ],
    "importantInvestigations": [
      "LFTs",
      "CBC with differential",
      "Lipid panel"
    ]
  },
  "DAPSONE": {
    "halfLife": "Plasma t1/2 ~2-4 h, variable with acetylation; hydroxylamine metabolite may persist",
    "sideEffects": [
      "Hemolysis, dose-related and severe in G6PD deficiency",
      "Methemoglobinemia",
      "Drug rash, DRESS, or rare Stevens-Johnson syndrome",
      "Dapsone syndrome: fever, hepatitis, eosinophilia",
      "GI upset or orange-yellow urine"
    ],
    "interactions": [
      "Other oxidant drugs or sulfonamides: additive hemolysis and methemoglobinemia",
      "Sulfonylureas: possible hypoglycemia",
      "Other antimalarials/oxidants: additive blood toxicity"
    ],
    "monitor": [
      "CBC with reticulocyte count",
      "Methemoglobin level if symptoms",
      "G6PD status before treatment",
      "LFTs"
    ],
    "importantInvestigations": [
      "CBC with reticulocytes",
      "Methemoglobin level",
      "G6PD assay"
    ]
  },
  "DARATUMUMAB": {
    "halfLife": "Terminal half-life ~26 days; antibody persists for months",
    "sideEffects": [
      "Infusion reactions: chills, fever, rash, dyspnea, or hypotension (first dose most common)",
      "Cytopenias: anemia, neutropenia, or thrombocytopenia",
      "Infections, including pneumonia",
      "Fatigue, back pain, or nausea"
    ],
    "interactions": [
      "Live vaccines: avoid",
      "Other immunosuppressants or cytotoxics: additive immunosuppression",
      "Lab interference: daratumumab binds CD38 on red cells, causing positive DAT/antibody screening; use DTT-treated samples"
    ],
    "monitor": [
      "CBC with differential and platelets",
      "Infusion reaction monitoring during and after infusion",
      "Infection signs and symptoms",
      "Immunoglobulin levels"
    ],
    "importantInvestigations": [
      "CBC with differential",
      "DTT-treated direct antiglobulin test/antibody screening",
      "Immunoglobulin levels"
    ]
  },
  "DESOGESTREL": {
    "halfLife": "24 hours (active metabolite etonogestrel)",
    "sideEffects": [
      "Irregular bleeding or spotting",
      "Headache",
      "Breast tenderness",
      "Nausea",
      "Acne",
      "Weight gain",
      "Mood changes",
      "Dizziness"
    ],
    "interactions": [
      "Rifampicin and other strong CYP3A4 inducers reduce efficacy",
      "St John's wort",
      "Some anticonvulsants such as carbamazepine and phenytoin",
      "HIV and hepatitis C protease or non-nucleoside reverse transcriptase inhibitors"
    ],
    "monitor": [
      "Missed-dose and pregnancy-risk assessment",
      "Bleeding pattern and tolerability",
      "Blood pressure and venous thromboembolism symptoms"
    ],
    "importantInvestigations": [
      "None routine",
      "Pregnancy test if a dose is missed or failure is suspected",
      "Liver function tests if hepatic symptoms occur"
    ]
  },
  "DESOGESTREL + ETHINYL ESTRADIOL": {
    "halfLife": "Ethinyl estradiol about 24 hours; desogestrel/etonogestrel about 24 hours",
    "sideEffects": [
      "Nausea",
      "Breast tenderness",
      "Breakthrough bleeding or spotting",
      "Headache or migraine",
      "Mood changes",
      "Fluid retention",
      "Venous thromboembolism (deep vein thrombosis or pulmonary embolism)",
      "Acne"
    ],
    "interactions": [
      "Enzyme-inducing anticonvulsants such as carbamazepine, phenytoin and high-dose topiramate",
      "Rifampicin and rifabutin",
      "St John's wort",
      "Lamotrigine (combined pill may lower levels; monitor seizure control)"
    ],
    "monitor": [
      "Blood pressure",
      "Bleeding pattern and missed-dose adherence",
      "Venous thromboembolism symptoms such as leg swelling or breathlessness",
      "Migraine with aura or mood changes"
    ],
    "importantInvestigations": [
      "Blood pressure",
      "None routine; pregnancy test if pills are missed or failure is suspected",
      "Liver function tests if jaundice or severe abdominal pain occurs"
    ]
  },
  "DEXAMETHASONE + MOXIFLOXACIN": {
    "halfLife": "Dexamethasone about 3-4 hours (anti-inflammatory effect longer); moxifloxacin about 12 hours",
    "sideEffects": [
      "Hyperglycaemia",
      "Insomnia and mood changes",
      "Gastrointestinal irritation",
      "Increased infection risk",
      "QT prolongation",
      "Tendinopathy or tendon rupture",
      "Photosensitivity",
      "Dizziness or confusion"
    ],
    "interactions": [
      "Antacids, iron or calcium reduce moxifloxacin absorption; separate by about 4 hours",
      "Other QT-prolonging drugs",
      "NSAIDs or other corticosteroids increase gastrointestinal ulcer and bleeding risk",
      "Neuromuscular blocking agents may be potentiated"
    ],
    "monitor": [
      "Blood glucose",
      "Electrocardiogram and QT interval if risk factors are present",
      "Tendon pain or swelling",
      "Gastrointestinal symptoms and infection signs"
    ],
    "importantInvestigations": [
      "Fasting or random blood glucose",
      "Electrocardiogram if QT risk",
      "Electrolytes including potassium and magnesium"
    ]
  },
  "DEXAMETHASONE + NETILMICIN": {
    "halfLife": "Dexamethasone about 3-4 hours; netilmicin about 2-3 hours (longer in renal impairment)",
    "sideEffects": [
      "Nephrotoxicity",
      "Ototoxicity or vestibular symptoms",
      "Neuromuscular blockade",
      "Hypokalaemia",
      "Hyperglycaemia",
      "Insomnia",
      "Gastrointestinal irritation",
      "Increased infection risk"
    ],
    "interactions": [
      "Other nephrotoxic or ototoxic drugs such as aminoglycosides, vancomycin or loop diuretics",
      "Neuromuscular blocking agents",
      "NSAIDs or other corticosteroids increase gastrointestinal ulcer and bleeding risk",
      "Diuretics may worsen hypokalaemia and ototoxicity"
    ],
    "monitor": [
      "Serum creatinine and eGFR with fluid status",
      "Netilmicin trough or AUC levels where available",
      "Audiometry and vestibular symptoms",
      "Blood glucose and potassium"
    ],
    "importantInvestigations": [
      "Serum creatinine and electrolytes",
      "Netilmicin plasma concentration",
      "Audiometry if ototoxicity is suspected"
    ]
  },
  "DEXAPANTHENOL + ROYAL JELLY": {
    "halfLife": "Dexpanthenol about 2-3 hours (converted to pantothenic acid); royal jelly pharmacokinetics not well established",
    "sideEffects": [
      "Gastrointestinal upset",
      "Rash or contact dermatitis",
      "Allergic reaction including wheeze",
      "Headache",
      "Dizziness",
      "Rare anaphylaxis"
    ],
    "interactions": [
      "Anticoagulants or antiplatelet drugs carry a theoretical increased bleeding risk with royal jelly",
      "No major interactions are well established",
      "Other topical products may be affected by occlusive or vehicle effects"
    ],
    "monitor": [
      "Allergic reactions such as rash, wheeze or swelling",
      "Gastrointestinal tolerance",
      "Skin irritation if used topically"
    ],
    "importantInvestigations": [
      "None routine",
      "Allergy assessment if a reaction occurs"
    ]
  },
  "DEXTROMETHORPHAN": {
    "halfLife": "3-4 hours (metabolites may persist longer)",
    "sideEffects": [
      "Drowsiness",
      "Dizziness",
      "Nausea and vomiting",
      "Constipation",
      "Hallucinations or agitation at high doses",
      "Serotonin syndrome with serotonergic drugs"
    ],
    "interactions": [
      "SSRIs, SNRIs and MAOIs can cause serotonin syndrome; MAOIs are contraindicated",
      "CYP2D6 inhibitors such as fluoxetine, paroxetine and bupropion increase levels",
      "Alcohol and other CNS depressants",
      "Other cough and cold products containing dextromethorphan"
    ],
    "monitor": [
      "Sedation and respiratory depression",
      "Serotonergic symptoms such as agitation, tremor or hyperthermia",
      "Total dextromethorphan intake from combination products"
    ],
    "importantInvestigations": [
      "None routine",
      "Urine drug screen if misuse or overdose is suspected"
    ]
  },
  "DEXTROMETHORPHAN + DOXYLAMINE SUCCINATE + PARACETAMOL(ACETAMINOPHEN)": {
    "halfLife": "Dextromethorphan 3-4 hours; doxylamine about 10-12 hours; paracetamol about 2-3 hours",
    "sideEffects": [
      "Drowsiness and dizziness",
      "Dry mouth and blurred vision",
      "Constipation",
      "Nausea",
      "Paracetamol hepatotoxicity with excess dose",
      "Confusion especially in older adults"
    ],
    "interactions": [
      "Alcohol and other CNS depressants",
      "SSRIs or SNRIs with dextromethorphan increase serotonin syndrome risk",
      "Other paracetamol-containing products increase hepatotoxicity risk",
      "Anticholinergics or other sedatives add effects"
    ],
    "monitor": [
      "Sedation and anticholinergic effects",
      "Total daily paracetamol dose and liver symptoms",
      "Dizziness and fall risk"
    ],
    "importantInvestigations": [
      "Paracetamol level if overdose is suspected",
      "Liver function tests if hepatotoxicity is suspected"
    ]
  },
  "DICLOFENAC SODIUM + VITAMIN B1 + VITAMIN B6 + VITAMIN B12": {
    "halfLife": "Diclofenac about 1-2 hours (prolonged by enterohepatic recycling); vitamins B1, B6 and B12 are short-acting, with B12 stored in the liver",
    "sideEffects": [
      "Gastrointestinal upset or nausea",
      "Abdominal pain or heartburn",
      "Dizziness or headache",
      "Rash or skin reaction",
      "Diarrhoea"
    ],
    "interactions": [
      "Anticoagulants, antiplatelets or other NSAIDs increase bleeding and gastrointestinal ulcer risk",
      "Corticosteroids or other NSAIDs add gastrointestinal risk",
      "Lithium levels may increase with diclofenac",
      "Vitamin B6 may reduce levodopa efficacy when given without carbidopa"
    ],
    "monitor": [
      "Gastrointestinal bleeding signs such as black stools or vomiting blood",
      "Renal function and blood pressure",
      "Skin reactions"
    ],
    "importantInvestigations": [
      "Renal function and electrolytes",
      "Liver function tests",
      "Full blood count if bleeding is suspected"
    ]
  },
  "DIENOGEST + ETHINYL ESTRADIOL": {
    "halfLife": "Dienogest about 13-14 hours; ethinyl estradiol about 24 hours",
    "sideEffects": [
      "Irregular bleeding or spotting",
      "Breast tenderness",
      "Headache",
      "Nausea",
      "Mood changes",
      "Weight changes",
      "Venous thromboembolism"
    ],
    "interactions": [
      "Enzyme-inducing drugs such as rifampicin, carbamazepine and phenytoin",
      "St John's wort",
      "Some HIV and hepatitis C antivirals",
      "Lamotrigine (dose adjustment may be needed)"
    ],
    "monitor": [
      "Bleeding pattern",
      "Blood pressure",
      "Venous thromboembolism symptoms",
      "Migraine with aura or mood changes"
    ],
    "importantInvestigations": [
      "Blood pressure",
      "None routine; pregnancy test if pills are missed or failure is suspected"
    ]
  },
  "DIMETHICONE": {
    "halfLife": "Not applicable (topical silicone; minimal systemic absorption)",
    "sideEffects": [
      "Local irritation",
      "Contact dermatitis",
      "Rare allergic reaction",
      "Rare folliculitis"
    ],
    "interactions": [
      "No significant systemic interactions",
      "May reduce adhesion of transdermal patches or topical dressings",
      "May alter the spread or absorption of other topical products"
    ],
    "monitor": [
      "Skin irritation or rash",
      "Patch or dressing adherence"
    ],
    "importantInvestigations": [
      "None routine"
    ]
  },
  "DIMETHICONE + ZINC OXIDE": {
    "halfLife": "Topical use only; minimal systemic absorption, so no meaningful plasma half-life",
    "sideEffects": [
      "Contact dermatitis or skin irritation",
      "Local stinging or burning",
      "Transient redness",
      "Folliculitis with occlusive use",
      "Rare allergic skin reaction",
      "No systemic effects at usual doses"
    ],
    "interactions": [
      "None clinically significant with topical use",
      "Topical corticosteroids may increase absorption or occlusion if applied over the same area",
      "Avoid sharing applicators in infected skin"
    ],
    "monitor": [
      "Skin condition and irritation",
      "Application technique and adherence",
      "Worsening rash or infection"
    ],
    "importantInvestigations": [
      "None routine for topical use",
      "Skin assessment if irritation persists"
    ]
  },
  "DINOPROSTONE": {
    "halfLife": "Intravenous or intramuscular dinoprostone half-life roughly 20-30 minutes; rapid local effect",
    "sideEffects": [
      "Uterine hyperstimulation or tachysystole",
      "Fetal distress or abnormal heart rate",
      "Fever",
      "Nausea, vomiting, or diarrhea",
      "Headache, flushing, or chest pain",
      "Low blood pressure or dizziness",
      "Abdominal pain"
    ],
    "interactions": [
      "Oxytocin or other uterotonics - additive uterine stimulation",
      "Other prostaglandin E2 products - overlapping effects",
      "Ergometrine or ergot alkaloids - possible additive uterine effects"
    ],
    "monitor": [
      "Uterine contraction frequency and duration",
      "Fetal heart rate",
      "Maternal blood pressure, pulse, and temperature"
    ],
    "importantInvestigations": [
      "Fetal heart-rate monitoring",
      "Uterine contraction monitoring",
      "Cervical examination for ripening or effacement"
    ]
  },
  "DIOSMIN + HESPERIDIN + VITAMIN C": {
    "halfLife": "Diosmin and hesperidin metabolites roughly 1-2 days; vitamin C about 2 hours",
    "sideEffects": [
      "Nausea or loose stools",
      "Abdominal discomfort",
      "Headache or dizziness",
      "Rare hypersensitivity reaction",
      "High-dose vitamin C may cause osmotic diarrhea"
    ],
    "interactions": [
      "Iron supplements - vitamin C increases iron absorption",
      "High-dose vitamin C may distort some laboratory tests",
      "No established significant interaction with diosmin or hesperidin"
    ],
    "monitor": [
      "Gastrointestinal tolerance",
      "INR if taking vitamin K antagonists, with limited evidence",
      "Renal function or stone history with high-dose vitamin C"
    ],
    "importantInvestigations": [
      "INR if on anticoagulant therapy",
      "Renal function if high-dose vitamin C or stone history"
    ]
  },
  "DIPYRIDAMOLE": {
    "halfLife": "Dipyridamole about 10-12 hours; active metabolites may persist longer",
    "sideEffects": [
      "Headache",
      "Dizziness or flushing",
      "Nausea or abdominal upset",
      "Palpitations or low blood pressure",
      "Shortness of breath",
      "Worsening angina from coronary steal"
    ],
    "interactions": [
      "Caffeine, theophylline, or other methylxanthines - reduce dipyridamole effect",
      "Aspirin or other antiplatelets and anticoagulants - additive bleeding risk",
      "Alcohol - additive dizziness or orthostatic effects"
    ],
    "monitor": [
      "Bleeding signs",
      "Blood pressure and heart rate",
      "Headache and dizziness",
      "ECG if used as a vasodilator stress agent"
    ],
    "importantInvestigations": [
      "CBC and platelets if bleeding risk",
      "ECG for stress-testing use"
    ]
  },
  "DIPYRONE(METAMIZOLE) + HYOSCINE": {
    "halfLife": "Metamizole about 2-3 hours with an active metabolite lasting longer; hyoscine butylbromide about 4-5 hours",
    "sideEffects": [
      "Agranulocytosis, rare; stop for fever or sore throat",
      "Anaphylaxis or low blood pressure, rare",
      "Nausea, vomiting, or abdominal pain",
      "Dry mouth and blurred vision",
      "Constipation or urinary retention",
      "Drowsiness or dizziness",
      "Rash"
    ],
    "interactions": [
      "Warfarin - metamizole may increase INR",
      "Other myelosuppressive drugs or radiotherapy - additive agranulocytosis risk",
      "Other anticholinergics or tricyclic antidepressants - additive anticholinergic effects",
      "CNS depressants - additive sedation"
    ],
    "monitor": [
      "Fever, sore throat, or mouth ulcers",
      "Blood pressure and pulse",
      "Urinary retention or constipation",
      "Anticholinergic side effects"
    ],
    "importantInvestigations": [
      "CBC with differential if infection symptoms or prolonged use"
    ]
  },
  "DIVALPROEX SODIUM": {
    "halfLife": "Valproate about 9-16 hours; divalproex sodium is a prodrug",
    "sideEffects": [
      "Nausea, vomiting, or diarrhea",
      "Tremor",
      "Weight gain",
      "Hair loss",
      "Thrombocytopenia or other blood count changes",
      "Liver injury, rare",
      "Pancreatitis, rare",
      "Hyperammonemia or encephalopathy"
    ],
    "interactions": [
      "Carbamazepine, phenytoin, or lamotrigine - altered levels or increased lamotrigine rash risk",
      "Warfarin - monitor INR",
      "Aspirin or NSAIDs - increased valproate levels",
      "CNS depressants - additive sedation"
    ],
    "monitor": [
      "Liver function tests",
      "CBC and platelets",
      "Serum valproate level",
      "Ammonia if encephalopathy is suspected"
    ],
    "importantInvestigations": [
      "Liver function tests",
      "CBC with platelets",
      "Serum ammonia if confusion or lethargy"
    ]
  },
  "ECHINACEAE PURPUREA + VITAMIN C": {
    "halfLife": "Vitamin C about 2 hours; echinacea constituents have variable and limited half-life data",
    "sideEffects": [
      "Nausea or abdominal upset",
      "Diarrhea",
      "Headache or dizziness",
      "Rash or allergic reaction",
      "Asteraceae allergy, rare",
      "Rare liver injury with prolonged use"
    ],
    "interactions": [
      "Immunosuppressants - theoretical reduced immune effect",
      "Warfarin - limited evidence of interaction",
      "Vitamin C increases iron absorption",
      "Additive immunostimulant effects with other products"
    ],
    "monitor": [
      "Allergic or skin reactions",
      "Gastrointestinal tolerance",
      "Liver function if prolonged high-dose use"
    ],
    "importantInvestigations": [
      "None routine",
      "Liver function if prolonged use or jaundice"
    ]
  },
  "ECTOIN + SODIUM HYALURONATE + SODIUM CHLORIDE": {
    "halfLife": "Ocular surface residence time only; minimal systemic absorption, so no meaningful plasma half-life",
    "sideEffects": [
      "Transient stinging or burning",
      "Temporary blurred vision",
      "Local redness or irritation",
      "Rare allergic reaction",
      "Eye discomfort with prolonged use"
    ],
    "interactions": [
      "Other eye drops - stagger instillation by about 5 minutes",
      "Contact lenses - follow product instructions if lenses are worn",
      "No systemic interactions expected"
    ],
    "monitor": [
      "Ocular comfort and irritation",
      "Vision clarity after instillation",
      "Persistent redness or pain"
    ],
    "importantInvestigations": [
      "None routine for lubricant use",
      "Slit-lamp examination if persistent redness, pain, or vision change"
    ]
  },
  "ECZEMA": {
    "halfLife": "No systemic half-life for emollients; topical corticosteroid potency and formulation determine local and systemic effect",
    "sideEffects": [
      "Local burning or stinging",
      "Skin thinning or atrophy with prolonged potent steroid use",
      "Stretch marks",
      "Secondary skin infection",
      "Allergic reaction to product ingredients",
      "Eye effects if applied near eyes, including glaucoma or cataract"
    ],
    "interactions": [
      "Systemic corticosteroids - additive immunosuppression and local atrophy",
      "Topical calcineurin inhibitors - avoid occlusive dressings with steroids",
      "Other topical irritants or antiseptics - increased irritation"
    ],
    "monitor": [
      "Disease severity and control",
      "Skin atrophy or striae",
      "Signs of infection"
    ],
    "importantInvestigations": [
      "None routine for uncomplicated eczema",
      "Skin scrapings or culture if infection is suspected",
      "Patch testing if contact dermatitis is suspected"
    ]
  },
  "ELDER FLOWERS + GENTIAN ROOT + PRIMOSE FLOWERS + SHOP VERVAIN WORT + SORREL HERB": {
    "halfLife": "Herbal constituents have short, variable effects; individual half-lives are not well characterized",
    "sideEffects": [
      "Nausea or abdominal discomfort",
      "Diarrhea",
      "Headache",
      "Drowsiness or dizziness",
      "Oxalate-related kidney stone risk with prolonged sorrel use",
      "Allergic or hypersensitivity reaction"
    ],
    "interactions": [
      "Sedatives - vervain may add drowsiness",
      "Warfarin - limited evidence of interaction with herbal constituents",
      "Antacids or acid-suppressing drugs - may reduce bitter or gentian effect",
      "High oxalate load with kidney stone history"
    ],
    "monitor": [
      "Gastrointestinal tolerance",
      "Allergy or skin reactions",
      "Kidney function or stone history with prolonged sorrel use"
    ],
    "importantInvestigations": [
      "None routine for short-term use",
      "Renal function if prolonged high-dose sorrel use or stone history"
    ]
  }
};

const csvDosing = {
  "AGOMELATINE": {
    "dosing": "25 mg once daily at bedtime.",
    "notes": "Major Depressive Disorder. Requires normal liver function tests."
  },
  "ALPRAZOLAM": {
    "dosing": "Anxiety: 0.25–0.5 mg three times per day. Panic: Up to 1–10 mg per day in divided doses.",
    "notes": "Titrate slowly. Avoid abrupt discontinuation. Risk of dependence."
  },
  "AMANTADINE": {
    "dosing": "Parkinson's: 100 mg two times per day. Viral: 200 mg once daily or 100 mg two times per day.",
    "notes": "Dose adjustment required in renal impairment."
  },
  "AMISULPRIDE": {
    "dosing": "Schizophrenia: 400–800 mg per day in 1-2 doses. Dysthymia: 50 mg per day.",
    "notes": "Lower doses for negative symptoms, higher for positive psychotic symptoms."
  },
  "AMITRIPTYLINE": {
    "dosing": "Depression: 25–150 mg per day as a single dose at bedtime. Neuropathic pain: 10–100 mg per day.",
    "notes": "Start low to minimize side effects like dry mouth and sedation."
  },
  "ARIPIPRAZOLE": {
    "dosing": "Oral: 10–15 mg once daily. IM depot (Maintena): 300–400 mg monthly.",
    "notes": "Dose varies by indication (depression, bipolar, schizophrenia)."
  },
  "ARMODAFINIL": {
    "dosing": "150–250 mg once daily in the morning.",
    "notes": "Narcolepsy, Obstructive Sleep Apnea, Shift Work Sleep Disorder."
  },
  "ASENAPINE": {
    "dosing": "5–10 mg sublingually two times per day.",
    "notes": "Administer under the tongue only. Do not eat or drink for 10 minutes after dose."
  },
  "ATOMOXETINE": {
    "dosing": "40–100 mg per day as a single daily dose or divided two times per day.",
    "notes": "ADHD. Start at 40 mg, increase after a minimum of 3 days."
  },
  "BREXPIPRAZOLE": {
    "dosing": "1–4 mg once daily.",
    "notes": "Major Depressive Disorder (adjunct), Schizophrenia. Start at 0.5-1 mg."
  },
  "BUPROPION": {
    "dosing": "Sustained-Release: 150 mg two times per day. Extended-Release: 150–300 mg once daily.",
    "notes": "Depression, Smoking Cessation. Avoid high doses due to seizure risk."
  },
  "CARBAMAZEPINE": {
    "dosing": "200–1200 mg per day in 2-4 divided doses.",
    "notes": "Seizures, Trigeminal Neuralgia, Bipolar Disorder. Dosing is guided by serum levels. Requires slow titration."
  },
  "CARIPRAZINE": {
    "dosing": "1.5–6 mg once daily.",
    "notes": "Schizophrenia, Bipolar Depression. Start at 1.5 mg."
  },
  "CHLORPROMAZINE": {
    "dosing": "Psychosis: 30–800 mg per day in divided doses.",
    "notes": "A low-potency typical antipsychotic."
  },
  "CITALOPRAM": {
    "dosing": "20–40 mg once daily. Maximum 40 mg per day.",
    "notes": "Depression. Doses over 40 mg not recommended due to heart risk."
  },
  "CLOMIPRAMINE": {
    "dosing": "25 mg daily, gradually increased to 100–250 mg per day in divided doses.",
    "notes": "OCD, Depression."
  },
  "CLONAZEPAM": {
    "dosing": "Seizures: 0.5–20 mg per day. Panic: 0.25–4 mg per day.",
    "notes": "Titrate gradually. Risk of dependence."
  },
  "CLOZAPINE": {
    "dosing": "12.5–900 mg per day in divided doses.",
    "notes": "Treatment-Resistant Schizophrenia. Requires strict blood monitoring. Titrate slowly."
  },
  "DESVENLAFAXINE": {
    "dosing": "50 mg once daily.",
    "notes": "Major Depressive Disorder. Can be increased to 100 mg per day."
  },
  "DONEPEZIL": {
    "dosing": "5–10 mg once daily at bedtime.",
    "notes": "Alzheimer's Disease. Start at 5 mg for 4-6 weeks, then increase to 10 mg."
  },
  "DULOXETINE": {
    "dosing": "20–60 mg once daily.",
    "notes": "Depression, Neuropathic Pain, Generalized Anxiety Disorder."
  },
  "ESCITALOPRAM": {
    "dosing": "10–20 mg once daily.",
    "notes": "Major Depressive Disorder, Generalized Anxiety Disorder."
  },
  "FLUMAZENIL": {
    "dosing": "\"Varies by indication, administered IV. **Reversal of Sedation (Adult):** Initial dose 0.2 mg over 15 seconds. May repeat 0.2 mg at 60-second intervals up to a maximum total dose of 1 mg. **Suspected Overdose (Adult):** Initial dose 0.2 mg over 30 seconds. If no response after 30 seconds, administer 0.3 mg. If no response, subsequent doses of 0.5 mg at 1-minute intervals up to a maximum total cumulative dose of 3 mg.\"",
    "notes": "\"Benzodiazepine Antagonist. Used to reverse sedation from benzodiazepines. Its short half-life (40-80 min) often leads to **resedation**, requiring repeat dosing or a continuous IV infusion. Use is **contraindicated** in patients with suspected serious tricyclic antidepressant overdose, or in those relying on benzodiazepines to control a life-threatening condition (e.g., status epilepticus) due to the risk of precipitating seizures.\""
  },
  "FLUOXETINE": {
    "dosing": "20–80 mg once daily in the morning.",
    "notes": "Depression, OCD, Bulimia. Long half-life."
  },
  "GABAPENTIN": {
    "dosing": "300–3600 mg per day in 3 divided doses. Start 300 mg three times per day.",
    "notes": "Neuropathic Pain, Seizures. Dose requires renal adjustment."
  },
  "HALOPERIDOL": {
    "dosing": "Oral: 1–15 mg per day in 2-3 divided doses. IM (acute): 2–5 mg. Depot: 50-200 mg monthly.",
    "notes": "Psychosis, agitation. A high-potency typical antipsychotic."
  },
  "LAMOTRIGINE": {
    "dosing": "Bipolar: 50–200 mg per day. Epilepsy: 100–500 mg per day.",
    "notes": "Must be titrated very slowly to minimize risk of serious rash."
  },
  "LURASIDONE": {
    "dosing": "20–80 mg once daily with food (at least 350 calories).",
    "notes": "Schizophrenia, Bipolar Depression."
  },
  "MELATONIN": {
    "dosing": "1–10 mg 30-60 minutes before bedtime.",
    "notes": "Insomnia. Dosing is not standardized."
  },
  "MEMANTINE": {
    "dosing": "Start 5 mg daily, titrate to 10 mg two times per day. Titrate weekly.",
    "notes": "Alzheimer's Disease."
  },
  "MIDAZOLAM": {
    "dosing": "Dose is highly individualized based on route and procedure.",
    "notes": "Preoperative sedation, status epilepticus. For clinical use only."
  },
  "MIRTAZAPINE": {
    "dosing": "15–45 mg once daily at bedtime.",
    "notes": "Depression. Lower doses are more sedating."
  },
  "MODAFINIL": {
    "dosing": "100–400 mg once daily in the morning.",
    "notes": "Narcolepsy, Shift Work Disorder."
  },
  "NALTREXONE": {
    "dosing": "Alcohol Use Disorder: 50 mg once daily. Opioid Use Disorder: 50 mg daily or 100 mg on Monday/Wednesday/Friday.",
    "notes": "Patient must be opioid-free for 7-10 days prior to initiation."
  },
  "OLANZAPINE": {
    "dosing": "5–20 mg once daily.",
    "notes": "Schizophrenia, Bipolar Disorder."
  },
  "OXCARBAZEPINE": {
    "dosing": "600–2400 mg per day in 2 divided doses.",
    "notes": "Seizures. Start at 300 mg two times per day. Monitor sodium levels."
  },
  "PALIPERIDONE": {
    "dosing": "Oral: 3–12 mg once daily. IM (Sustenna): 39–234 mg monthly.",
    "notes": "Schizophrenia."
  },
  "PAROXETINE": {
    "dosing": "20–50 mg once daily, usually in the morning.",
    "notes": "Depression, Anxiety Disorders."
  },
  "PHENYTOIN": {
    "dosing": "Loading dose: 15-20 mg/kg. Maintenance: 300-400 mg per day in 1-3 divided doses.",
    "notes": "Seizures. Dosing is guided by serum levels."
  },
  "PIMOZIDE": {
    "dosing": "2–10 mg once daily. Maximum dose typically 10 mg/day.",
    "notes": "Tourette's syndrome, refractory psychosis. ECG monitoring required due to QTc prolongation risk."
  },
  "PIRACETAM": {
    "dosing": "1200–4800 mg per day in 2-3 divided doses.",
    "notes": "Myoclonus (used off-label for cognition)."
  },
  "QUETIAPINE": {
    "dosing": "Schizophrenia: 150–750 mg per day. Bipolar Depression: 300 mg daily. Depression (adjunct): 150-300 mg daily.",
    "notes": "Dosing varies widely by indication."
  },
  "RISPERIDONE": {
    "dosing": "2–8 mg per day in 1-2 doses.",
    "notes": "Schizophrenia. IM (Consta): 25-50 mg every 2 weeks."
  },
  "SERTRALINE": {
    "dosing": "50–200 mg once daily.",
    "notes": "Depression, OCD, Panic Disorder. Start at 25-50 mg."
  },
  "SULPIRIDE": {
    "dosing": "200–800 mg per day in 2 divided doses.",
    "notes": "Schizophrenia (not available in the US)."
  },
  "TOPIRAMATE": {
    "dosing": "Migraine: 50–100 mg per day in 2 doses. Epilepsy: 200–400 mg per day in 2 doses.",
    "notes": "Titrate slowly."
  },
  "TRAZODONE": {
    "dosing": "Depression: 150–400 mg per day in divided doses. Insomnia: 25–100 mg at bedtime.",
    "notes": "Sedation is common."
  },
  "VENLAFAXINE": {
    "dosing": "Extended-Release: 75–225 mg once daily.",
    "notes": "Depression, Anxiety. Start at 37.5-75 mg."
  },
  "VILAZODONE": {
    "dosing": "40 mg once daily with food.",
    "notes": "Major Depressive Disorder. Start at 10 mg for 7 days, then 20 mg for 7 days, then 40 mg."
  },
  "VORTIOXETINE": {
    "dosing": "5–20 mg once daily.",
    "notes": "Major Depressive Disorder. Start at 10 mg."
  },
  "ZOPICLONE": {
    "dosing": "3.75–7.5 mg immediately before bedtime.",
    "notes": "Insomnia. Short-term use recommended."
  }
};

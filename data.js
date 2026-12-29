// Medication data and related functions
const medicationData = [
  {
    "name": "INSPAGO 25mg Tab.",
    "active": "Agomelatine",
    "category": "Melatonin Receptor Agonist (Antidepressant)",
    "available": false,
    "package": "14 TAB",
    "roF": "oral",
    "company": ""
  },
  {
    "name": "AGOVALD 25 MG 21 F.C.TABS.",
    "active": "Agomelatine",
    "category": "Melatonin Receptor Agonist (Antidepressant)",
    "available": true,
    "package": "21 TAB",
    "roF": "oral",
    "company": "MASH PREMIERE"
  },
  {
    "name": "VALDOXANE 25mg Tab.",
    "active": "Agomelatine",
    "category": "Melatonin Receptor Agonist (Antidepressant)",
    "available": false,
    "package": "14 TAB",
    "roF": "oral",
    "company": ""
  },
  {
    "name": "ZOLAM 0.25mg Tab.",
    "active": "Alprazolam",
    "category": "Benzodiazepine (Anxiolytic)",
    "available": true,
    "package": "30 TAB",
    "importantInvestigations": [
      "None routine; caution in hepatic impairment"
    ],
    "roF": "oral",
    "company": ""
  },
  {
    "name": "ZOLAM 0.5mg Tab.",
    "active": "Alprazolam",
    "category": "Benzodiazepine (Anxiolytic)",
    "available": true,
    "package": "30 TAB",
    "importantInvestigations": [
      "None routine; caution in hepatic impairment"
    ],
    "roF": "oral",
    "company": ""
  },
  {
    "name": "XANAX 0.5mg Tab.",
    "active": "Alprazolam",
    "category": "Benzodiazepine (Anxiolytic)",
    "available": false,
    "package": "30 TAB",
    "importantInvestigations": [
      "None routine; caution in hepatic impairment"
    ],
    "roF": "oral",
    "company": ""
  },
  {
    "name": "XANAX 0.25 MG 100 TABS.",
    "active": "Alprazolam",
    "category": "Benzodiazepine (Anxiolytic)",
    "available": false,
    "package": "100 TAB",
    "importantInvestigations": [
      "None routine; caution in hepatic impairment"
    ],
    "roF": "oral",
    "company": ""
  },
  {
    "name": "PK-MERZ INFUSION",
    "active": "Amantadine",
    "category": "NMDA Receptor Antagonist (Antiviral, Anti-Parkinson's)",
    "available": true,
    "package": "1 BOTTLE",
    "roF": "injection",
    "company": ""
  },
  {
    "name": "PK-MERZ 100 MG 30 F.C.TABS.",
    "active": "Amantadine",
    "category": "NMDA Receptor Antagonist (Antiviral, Anti-Parkinson's)",
    "available": true,
    "package": "30 TAB",
    "roF": "oral",
    "company": "MERZ"
  },
  {
    "name": "AMIPRIDE 200mg Tab.",
    "active": "Amisulpride",
    "category": "Atypical Antipsychotic (2nd Gen)",
    "available": true,
    "package": "30 TAB",
    "roF": "oral",
    "company": ""
  },
  {
    "name": "AMIPRIDE 50mg Tab.",
    "active": "Amisulpride",
    "category": "Atypical Antipsychotic (2nd Gen)",
    "available": true,
    "package": "30 TAB",
    "sideEffects": [
      "Weight gain",
      "hyperprolactinemia",
      "insomnia",
      "anxiety",
      "extrapyramidal symptoms (at low doses)"
    ],
    "roF": "oral",
    "company": ""
  },
  {
    "name": "SOLIAN 200mg Tab.",
    "active": "Amisulpride",
    "category": "Atypical Antipsychotic (2nd Gen)",
    "available": false,
    "package": "30 TAB",
    "roF": "oral",
    "company": ""
  },
  {
    "name": "SOLIAN 400mg Tab.",
    "active": "Amisulpride",
    "category": "Atypical Antipsychotic (2nd Gen)",
    "available": false,
    "package": "30 TAB",
    "roF": "oral",
    "company": ""
  },
  {
    "name": "TRYTPIZOL 10mg Tab.",
    "active": "Amitriptyline",
    "category": "Tricyclic Antidepressant (TCA)",
    "available": true,
    "package": "60 TAB",
    "roF": "oral",
    "company": ""
  },
  {
    "name": "TRYTPIZOL 25mg Tab.",
    "active": "Amitriptyline",
    "category": "Tricyclic Antidepressant (TCA)",
    "available": true,
    "package": "30 TAB",
    "roF": "oral",
    "company": ""
  },
  {
    "name": "ABILIFY MAINTENA 400mg Syring",
    "active": "Aripiprazole",
    "category": "psychiatric.antipsychotics",
    "sub category": "Atypical antipsychotic,second-generation antipsychotics",
    "available": true,
    "package": "1 SYRING",
    "halfLife": "~46 days",
    "roF": "injection",
    "company": ""
  },
  {
    "name": "ABILIFY MAINTENA 300mg Syring",
    "active": "Aripiprazole",
    "category": "psychiatric.antipsychotics",
    "sub category": "Atypical antipsychotic,second-generation antipsychotics",
    "available": false,
    "package": "1 SYRING",
    "halfLife": "~46 days",
    "roF": "injection",
    "company": ""
  },
  {
    "name": "ABILIFY 10 MG 10 TABS.",
    "active": "Aripiprazole",
    "category": "psychiatric.antipsychotics",
    "sub category": "Atypical antipsychotic,second-generation antipsychotics",
    "available": true,
    "package": "10 TAB",
    "roF": "oral",
    "company": "OTSUKA"
  },
  {
    "name": "ABILIFY 15 MG 10 TABS.",
    "active": "Aripiprazole",
    "category": "psychiatric.antipsychotics",
    "sub category": "Atypical antipsychotic,second-generation antipsychotics",
    "available": true,
    "package": "10 TAB",
    "roF": "oral",
    "company": "OTSUKA"
  },
  {
    "name": "ABILIFY 5 MG 10 TABS.",
    "active": "Aripiprazole",
    "category": "psychiatric.antipsychotics",
    "sub category": "Atypical antipsychotic,second-generation antipsychotics",
    "available": true,
    "package": "10 TAB",
    "roF": "oral",
    "company": "OTSUKA"
  },
  {
    "name": "APILIPEX 10 MG 30 F.C.TAB.",
    "active": "Aripiprazole",
    "category": "psychiatric.antipsychotics",
    "sub category": "Atypical antipsychotic,second-generation antipsychotics",
    "available": true,
    "package": "30 TAB",
    "roF": "oral",
    "company": "MULTI-APEX"
  },
  {
    "name": "APILIPEX 30 MG 30 F.C. TAB.",
    "active": "Aripiprazole",
    "category": "psychiatric.antipsychotics",
    "sub category": "Atypical antipsychotic,second-generation antipsychotics",
    "available": false,
    "package": "30 TAB",
    "roF": "oral",
    "company": "MULTI-APEX"
  },
  {
    "name": "APILIPEX 5 MG 30 F.C.TAB.",
    "active": "Aripiprazole",
    "category": "psychiatric.antipsychotics",
    "sub category": "Atypical antipsychotic,second-generation antipsychotics",
    "available": true,
    "package": "30 TAB",
    "roF": "oral",
    "company": "MULTI-APEX"
  },
  {
    "name": "ARIPIPREX 30mg Tab.",
    "active": "Aripiprazole",
    "category": "psychiatric.antipsychotics",
    "sub category": "Atypical antipsychotic,second-generation antipsychotics",
    "available": true,
    "package": "20 TAB",
    "roF": "oral",
    "company": ""
  },
  {
    "name": "ARMOWAKE 50 MG 20 TABS.",
    "active": "Armodafinil",
    "category": "Wakefulness-Promoting Agent",
    "available": true,
    "package": "20 TAB",
    "roF": "oral",
    "company": "EVA PHARMA"
  },
  {
    "name": "ASENADIA 10mg Tab.",
    "active": "Asenapine",
    "category": "Atypical Antipsychotic (2nd Gen)",
    "available": true,
    "package": "10 TAB",
    "roF": "oral",
    "company": ""
  },
  {
    "name": "ASENAPINE 5mg Tab.",
    "active": "Asenapine",
    "category": "Atypical Antipsychotic (2nd Gen)",
    "available": false,
    "package": "30 TAB",
    "roF": "oral",
    "company": ""
  },
  {
    "name": "ASENAPINE 10mg Tab.",
    "active": "Asenapine",
    "category": "Atypical Antipsychotic (2nd Gen)",
    "available": false,
    "package": "30 TAB",
    "roF": "oral",
    "company": ""
  },
  {
    "name": "ATOMOX 18mg Cap.",
    "active": "Atomoxetine",
    "category": "Selective Norepinephrine Reuptake Inhibitor (SNRI)",
    "available": true,
    "package": "30 CAP",
    "roF": "oral",
    "company": ""
  },
  {
    "name": "ATOMOX 10mg Cap.",
    "active": "Atomoxetine",
    "category": "Selective Norepinephrine Reuptake Inhibitor (SNRI)",
    "available": true,
    "package": "30 CAP",
    "roF": "oral",
    "company": ""
  },
  {
    "name": "ATOMOX 25mg Cap.",
    "active": "Atomoxetine",
    "category": "Selective Norepinephrine Reuptake Inhibitor (SNRI)",
    "available": true,
    "package": "30 CAP",
    "roF": "oral",
    "company": ""
  },
  {
    "name": "ATOMOX 60mg Cap.",
    "active": "Atomoxetine",
    "category": "Selective Norepinephrine Reuptake Inhibitor (SNRI)",
    "available": true,
    "package": "30 CAP",
    "roF": "oral",
    "company": ""
  },
  {
    "name": "STRATTERA Cap.",
    "active": "Atomoxetine",
    "category": "Selective Norepinephrine Reuptake Inhibitor (SNRI)",
    "available": false,
    "package": "28 CAP",
    "roF": "oral",
    "company": ""
  },
  {
    "name": "COGINTOL 2MG 20 TAB.",
    "active": "Benztropine",
    "category": "Anticholinergic (Anti-Parkinson's)",
    "available": true,
    "package": "20 TAB",
    "importantInvestigations": [
      "None routine; caution in glaucoma, prostate issues"
    ],
    "roF": "oral",
    "company": "KAHIRA"
  },
  {
    "name": "ACHTENON 2mg Tab.",
    "active": "Biperidene",
    "category": "Anticholinergic (Anti-Parkinson's)",
    "available": false,
    "package": "30 TAB",
    "importantInvestigations": [
      "None routine; caution in glaucoma, prostate issues"
    ],
    "roF": "oral",
    "company": ""
  },
  {
    "name": "NEOPRESSION 2 MG 20 F.C.TABS.",
    "active": "Brexpiprazole",
    "category": "psychiatric.antipsychotics",
    "sub category": "Atypical antipsychotic,second-generation antipsychotics",
    "available": true,
    "package": "20 TAB",
    "roF": "oral",
    "company": "MARCYRL PHARMACEUTICAL INDUSTRIES (MPI)"
  },
  {
    "name": "NEOPRESSION 4 MG 20 F.C.TABS.",
    "active": "Brexpiprazole",
    "category": "psychiatric.antipsychotics",
    "sub category": "Atypical antipsychotic,second-generation antipsychotics",
    "available": true,
    "package": "20 TAB",
    "roF": "oral",
    "company": "MARCYRL"
  },
  {
    "name": "WELLINTA SR 150mg Tab.",
    "active": "Bupropion",
    "category": "NDRI (Antidepressant, Smoking Cessation)",
    "available": true,
    "package": "30 TAB",
    "roF": "oral",
    "company": ""
  },
  {
    "name": "VIXADEP SR 150mg Tab.",
    "active": "Bupropion",
    "category": "NDRI (Antidepressant, Smoking Cessation)",
    "available": true,
    "package": "30 TAB",
    "roF": "oral",
    "company": ""
  },
  {
    "name": "BUPROFUTAL SR 150 MG 30 TABS",
    "active": "Bupropion",
    "category": "NDRI (Antidepressant, Smoking Cessation)",
    "available": true,
    "package": "30 TAB",
    "roF": "oral",
    "company": "FUTURE PHARMACEUTICAL INDUSTRIES"
  },
  {
    "name": "WELLBUTRIN SR 150mg Tab.",
    "active": "Bupropion",
    "category": "NDRI (Antidepressant, Smoking Cessation)",
    "available": false,
    "package": "30 TAB",
    "roF": "oral",
    "company": ""
  },
  {
    "name": "BUSPAR 10 MG 20 TABS.",
    "active": "Buspirone",
    "category": "Anxiolytic (5-HT1A Partial Agonist)",
    "available": true,
    "package": "20 TAB",
    "roF": "oral",
    "company": "SMITHKLINE BEECHAM"
  },
  {
    "name": "BUSPAR 15mg Tab.",
    "active": "Buspirone",
    "category": "Anxiolytic (5-HT1A Partial Agonist)",
    "available": false,
    "package": "10 TAB",
    "roF": "oral",
    "company": ""
  },
  {
    "name": "BUSPPALEX 15mg Tab.",
    "active": "Buspirone",
    "category": "Anxiolytic (5-HT1A Partial Agonist)",
    "available": false,
    "package": "24 TAB",
    "roF": "oral",
    "company": ""
  },
  {
    "name": "EXUPAR 15 MG 20 TAB.",
    "active": "Buspirone",
    "category": "Anxiolytic (5-HT1A Partial Agonist)",
    "available": false,
    "package": "20 TAB",
    "roF": "oral",
    "company": "FUTURE PHARMACEUTICAL INDUSTRIES (FPI)"
  },
  {
    "name": "DOSTINEX 0.5 MG 2 TABS.",
    "active": "Cabergoline",
    "category": "Dopamine Receptor Agonist (Ergot Derivative)",
    "available": false,
    "package": "2 TAB",
    "roF": "oral",
    "company": "PFIZER"
  },
  {
    "name": "ELONDA 0.5 MG 2 TABS.",
    "active": "Cabergoline",
    "category": "Dopamine Receptor Agonist (Ergot Derivative)",
    "available": true,
    "package": "2 TAB",
    "roF": "oral",
    "company": "GLOBE INTERNATIONAL PHARMACEUTICALS"
  },
  {
    "name": "SINEMET 25/250 MG 20 TABS.",
    "active": "Carbidopa/Levodopa",
    "category": "Dopamine Precursor (Anti-Parkinson's)",
    "available": true,
    "package": "20 TAB",
    "importantInvestigations": [
      "None routine; monitor for symptoms of dyskinesia"
    ],
    "roF": "oral",
    "company": "GLOBAL NAPI PHARMACEUTICALS"
  },
  {
    "name": "REAGILA 1.5 MG 28 CAPS.",
    "active": "Cariprazine",
    "category": "psychiatric.antipsychotics",
    "sub category": "Atypical antipsychotic,second-generation antipsychotics",
    "available": true,
    "package": "28 CAP",
    "roF": "oral",
    "company": "HIKMA PHARMA"
  },
  {
    "name": "REAGILA 3 MG 28 CAPS.",
    "active": "Cariprazine",
    "category": "psychiatric.antipsychotics",
    "sub category": "Atypical antipsychotic,second-generation antipsychotics",
    "available": true,
    "package": "28 CAP",
    "roF": "oral",
    "company": "HIKMA PHARMA"
  },
  {
    "name": "REAGILA 4.5 MG 28 CAPS.",
    "active": "Cariprazine",
    "category": "psychiatric.antipsychotics",
    "sub category": "Atypical antipsychotic,second-generation antipsychotics",
    "available": true,
    "package": "28 CAP",
    "roF": "oral",
    "company": "HIKMA PHARMA"
  },
  {
    "name": "REAGILA 6 MG 28 CAPS.",
    "active": "Cariprazine",
    "category": "psychiatric.antipsychotics",
    "sub category": "Atypical antipsychotic,second-generation antipsychotics",
    "available": true,
    "package": "28 CAP",
    "roF": "oral",
    "company": "HIKMA PHARMA"
  },
  {
    "name": "LIBRAX 30 tablets Tab.",
    "active": "Chlordiazepoxide + Clidinium Bromide",
    "category": "Benzodiazepine + Anticholinergic (Anxiolytic, GI)",
    "available": true,
    "package": "30 TAB",
    "importantInvestigations": [
      "None routine; caution in elderly"
    ],
    "roF": "oral",
    "company": ""
  },
  {
    "name": "NEURAZINE 100 MG 20 TABS.",
    "active": "Chlorpromazine",
    "category": "Typical Antipsychotic (1st Gen, Phenothiazine)",
    "available": true,
    "package": "20 TAB",
    "roF": "oral",
    "company": "MISR"
  },
  {
    "name": "DEPRAM 20MG 20 F.C. TAB",
    "active": "Citalopram",
    "category": "SSRI (Antidepressant)",
    "available": true,
    "package": "20 TAB",
    "roF": "oral",
    "company": "MULTI-APEX"
  },
  {
    "name": "DEPRAM 40mg Tab.",
    "active": "Citalopram",
    "category": "SSRI (Antidepressant)",
    "available": false,
    "package": "10 TAB",
    "roF": "oral",
    "company": ""
  },
  {
    "name": "ANAFRANIL 25mg Tab.",
    "active": "Clomipramine",
    "category": "Tricyclic Antidepressant (TCA)",
    "available": false,
    "package": "30 TAB",
    "roF": "oral",
    "company": ""
  },
  {
    "name": "ANAFRANIL SR 75mg Tab.",
    "active": "Clomipramine",
    "category": "Tricyclic Antidepressant (TCA)",
    "available": false,
    "package": "20 TAB",
    "roF": "oral",
    "company": ""
  },
  {
    "name": "ANAPRAMINE SR 75mg Tab.",
    "active": "Clomipramine",
    "category": "Tricyclic Antidepressant (TCA)",
    "available": true,
    "package": "20 TAB",
    "roF": "oral",
    "company": ""
  },
  {
    "name": "ANAPRAMINE 25 MG 30 F.C.TAB.",
    "active": "Clomipramine",
    "category": "Tricyclic Antidepressant (TCA)",
    "available": false,
    "package": "30 TAB",
    "roF": "oral",
    "company": "SIGMA"
  },
  {
    "name": "ANAPRAMINE 50 MG 30 F.C.TAB.",
    "active": "Clomipramine",
    "category": "Tricyclic Antidepressant (TCA)",
    "available": false,
    "package": "30 TAB",
    "roF": "oral",
    "company": "SIGMA"
  },
  {
    "name": "APETRYL 0.5 MG 50 TAB.",
    "active": "Clonazepam",
    "category": "Benzodiazepine (Anticonvulsant, Anxiolytic)",
    "available": true,
    "package": "50 TAB",
    "importantInvestigations": [
      "None routine; caution in hepatic impairment"
    ],
    "roF": "oral",
    "company": "MULTI-APEX"
  },
  {
    "name": "APETRYL 2 MG 30 TAB.",
    "active": "Clonazepam",
    "category": "Benzodiazepine (Anticonvulsant, Anxiolytic)",
    "available": true,
    "package": "30 TAB",
    "importantInvestigations": [
      "None routine; caution in hepatic impairment"
    ],
    "roF": "oral",
    "company": "MULTI-APEX"
  },
  {
    "name": "AMOTRIL 0.5 MG 30 TAB.",
    "active": "Clonazepam",
    "category": "Benzodiazepine (Anticonvulsant, Anxiolytic)",
    "available": false,
    "package": "30 TAB",
    "importantInvestigations": [
      "None routine; caution in hepatic impairment"
    ],
    "roF": "oral",
    "company": "AMOUN"
  },
  {
    "name": "AMOTRIL 2MG 30 TAB.",
    "active": "Clonazepam",
    "category": "Benzodiazepine (Anticonvulsant, Anxiolytic)",
    "available": false,
    "package": "30 TAB",
    "importantInvestigations": [
      "None routine; caution in hepatic impairment"
    ],
    "roF": "oral",
    "company": "AMOUN"
  },
  {
    "name": "CLOZAPEX 100 MG 50 TAB.",
    "active": "Clozapine",
    "category": "Atypical Antipsychotic (2nd Gen)",
    "available": true,
    "package": "50 TAB",
    "roF": "oral",
    "company": "MULTI-APEX"
  },
  {
    "name": "CLOZAPEX 25 MG 50 TAB.",
    "active": "Clozapine",
    "category": "Atypical Antipsychotic (2nd Gen)",
    "available": true,
    "package": "50 TAB",
    "roF": "oral",
    "company": "MULTI-APEX"
  },
  {
    "name": "LEPONEX 25MG 50 TAB.",
    "active": "Clozapine",
    "category": "Atypical Antipsychotic (2nd Gen)",
    "available": false,
    "package": "50 TAB",
    "roF": "oral",
    "company": "MYLAN"
  },
  {
    "name": "LEPONEX 100MG 50 TAB.",
    "active": "Clozapine",
    "category": "Atypical Antipsychotic (2nd Gen)",
    "available": false,
    "package": "50 TAB",
    "roF": "oral",
    "company": "MYLAN"
  },
  {
    "name": "VENLATROPE 50mg Tab.",
    "active": "Desvenlafaxine",
    "category": "SNRI (Antidepressant)",
    "available": true,
    "package": "30 TAB",
    "roF": "oral",
    "company": ""
  },
  {
    "name": "PRISTIQ 50MG Tab",
    "active": "Desvenlafaxine",
    "category": "SNRI (Antidepressant)",
    "available": false,
    "package": "30 TAB",
    "roF": "oral",
    "company": ""
  },
  {
    "name": "PRISMAVEN 50MG Tab",
    "active": "Desvenlafaxine",
    "category": "SNRI (Antidepressant)",
    "available": false,
    "package": "30 TAB",
    "roF": "oral",
    "company": ""
  },
  {
    "name": "PRISMAVEN 100MG Tab",
    "active": "Desvenlafaxine",
    "category": "SNRI (Antidepressant)",
    "available": false,
    "package": "30 TAB",
    "roF": "oral",
    "company": ""
  },
  {
    "name": "DIVAKOTE 500mg ER Tab.",
    "active": "Divalproex",
    "category": "Anticonvulsant (Mood Stabilizer)",
    "available": true,
    "package": "20 tab",
    "roF": "oral",
    "company": ""
  },
  {
    "name": "ARICEPT 10mg Tab.",
    "active": "Donepezil",
    "category": "Acetylcholinesterase Inhibitor (For Alzheimer's)",
    "available": false,
    "package": "14 tab",
    "importantInvestigations": [
      "None routine; monitor for weight loss, bradycardia"
    ],
    "roF": "oral",
    "company": ""
  },
  {
    "name": "ARICEPT 5mg Tab.",
    "active": "Donepezil",
    "category": "Acetylcholinesterase Inhibitor (For Alzheimer's)",
    "available": true,
    "package": "14 tab",
    "importantInvestigations": [
      "None routine; monitor for weight loss, bradycardia"
    ],
    "roF": "oral",
    "company": ""
  },
  {
    "name": "CYMBATEX 30 MG 30 CAPS.",
    "active": "Duloxetine",
    "category": "SNRI (Antidepressant)",
    "available": true,
    "package": "30 CAP",
    "roF": "oral",
    "company": "EVA PHARMA"
  },
  {
    "name": "CYMBATEX 60 MG 30 CAPS.",
    "active": "Duloxetine",
    "category": "SNRI (Antidepressant)",
    "available": true,
    "package": "30 CAP",
    "roF": "oral",
    "company": "EVA PHARMA"
  },
  {
    "name": "CYMBALTA 30 MG 28 CAPS.",
    "active": "Duloxetine",
    "category": "SNRI (Antidepressant)",
    "available": false,
    "package": "28 CAP",
    "roF": "oral",
    "company": "ELI LILLY"
  },
  {
    "name": "CYMBALTA 60 MG 28 CAPS.",
    "active": "Duloxetine",
    "category": "SNRI (Antidepressant)",
    "available": false,
    "package": "28 CAP",
    "roF": "oral",
    "company": "ELI LILLY"
  },
  {
    "name": "CIPRA-PRO 10mg Tab.",
    "active": "Escitalopram",
    "category": "SSRI (Antidepressant)",
    "available": true,
    "package": "30 TAB",
    "roF": "oral",
    "company": ""
  },
  {
    "name": "CIPRALEX 10 MG 28 F.C.TABS.",
    "active": "Escitalopram",
    "category": "SSRI (Antidepressant)",
    "available": false,
    "package": "28 TAB",
    "roF": "oral",
    "company": "MULTIPHARMA"
  },
  {
    "name": "ANEXATE 0.5mg/5ml Amp.",
    "active": "Flumazenil",
    "category": "Benzodiazepine Antagonist (Antidote)",
    "available": true,
    "package": "5 amp",
    "sideEffects": [
      "Nausea",
      "vomiting",
      "dizziness",
      "increased sweating",
      "headache",
      "agitation/anxiety",
      "pain at injection site",
      "seizures (especially in physically dependent patients or mixed overdose)"
    ],
    "interactions": [
      "Benzodiazepines (reverses effect)",
      "Cyclic Antidepressants (Increased risk of seizures and arrhythmias, use is generally contraindicated in suspected overdose)",
      "Other drugs that can cause seizures or arrhythmias (e.g., chloral hydrate, carbamazepine)"
    ],
    "monitor": [
      "Resedation and recurrence of respiratory depression (due to Flumazenil's shorter half-life compared to many benzodiazepines)",
      "Level of consciousness/sedation (e.g., Glasgow Coma Scale)",
      "Vital signs (especially respiratory rate, blood pressure, and heart rate)",
      "Signs of precipitated benzodiazepine withdrawal/seizures"
    ],
    "importantInvestigations": [
      "Close monitoring until risk of resedation has passed (typically 1-2 hours, or longer for large benzodiazepine doses)",
      "ECG (to rule out QRS prolongation from co-ingested tricyclic antidepressants before use in overdose)"
    ],
    "roF": "injection",
    "company": ""
  },
  {
    "name": "PHILOZAC 20mg Cap.",
    "active": "Fluoxetine",
    "category": "SSRI (Antidepressant)",
    "available": false,
    "package": "30 CAP",
    "roF": "oral",
    "company": ""
  },
  {
    "name": "PROZAC 20MG 14 CAPS.",
    "active": "Fluoxetine",
    "category": "SSRI (Antidepressant)",
    "available": false,
    "package": "14 cap",
    "roF": "oral",
    "company": "ELI LILLY"
  },
  {
    "name": "OCTOZAC 20mg Cap.",
    "active": "Fluoxetine",
    "category": "SSRI (Antidepressant)",
    "available": false,
    "package": "14 cap",
    "roF": "oral",
    "company": ""
  },
  {
    "name": "DEPREBAN 20MG 10 CAPS.",
    "active": "Fluoxetine",
    "category": "SSRI (Antidepressant)",
    "available": true,
    "package": "10 cap",
    "roF": "oral",
    "company": "AMRIYA"
  },
  {
    "name": "FLUANXOL DEPOT 40mg/2ml Amp.",
    "active": "Flupentixol",
    "category": "Typical Antipsychotic (1st Gen, Thioxanthene)",
    "available": false,
    "package": "10 AMP",
    "roF": "injection",
    "company": ""
  },
  {
    "name": "FAVERIN 100mg Tab.",
    "active": "Fluvoxamine",
    "category": "SSRI (Antidepressant)",
    "available": true,
    "package": "30 TAB",
    "roF": "oral",
    "company": ""
  },
  {
    "name": "FAVERIN 50mg Tab.",
    "active": "Fluvoxamine",
    "category": "SSRI (Antidepressant)",
    "available": true,
    "package": "60 tab",
    "roF": "oral",
    "company": ""
  },
  {
    "name": "HALDOL DECANOAS 50mg Amp.",
    "active": "Haloperidol",
    "category": "Typical Antipsychotic (1st Gen, Butyrophenone)",
    "available": false,
    "package": "1 AMP",
    "roF": "injection",
    "company": ""
  },
  {
    "name": "HALOPERIDOL RETARD 50mg Amp.",
    "active": "Haloperidol",
    "category": "Typical Antipsychotic (1st Gen, Butyrophenone)",
    "available": true,
    "package": "1 AMP",
    "roF": "injection",
    "company": ""
  },
  {
    "name": "HALOPERIDOL 5mg/ml Amp.",
    "active": "Haloperidol",
    "category": "Typical Antipsychotic (1st Gen, Butyrophenone)",
    "available": true,
    "package": "5 AMP",
    "halfLife": "18-52 hours",
    "roF": "injection",
    "company": ""
  },
  {
    "name": "HALONACE 1.5 MG 10 TABS.",
    "active": "Haloperidol",
    "category": "Typical Antipsychotic (1st Gen, Butyrophenone)",
    "available": false,
    "package": "10 TAB",
    "halfLife": "18-52 hours",
    "roF": "oral",
    "company": "KAHIRA"
  },
  {
    "name": "HALONACE 5 MG 10 TABS.",
    "active": "Haloperidol",
    "category": "Typical Antipsychotic (1st Gen, Butyrophenone)",
    "available": false,
    "package": "10 TAB",
    "halfLife": "18-52 hours",
    "roF": "oral",
    "company": "KAHIRA"
  },
  {
    "name": "LAMICTAL 100MG 30 TAB.",
    "active": "Lamotrigine",
    "category": "Anticonvulsant (Mood Stabilizer)",
    "available": true,
    "package": "30 TAB",
    "importantInvestigations": [
      "None routine; monitor for rash meticulously"
    ],
    "roF": "oral",
    "company": "GLAXO SMITHKLINE"
  },
  {
    "name": "LAMICTAL 25MG 30 TAB.",
    "active": "Lamotrigine",
    "category": "Anticonvulsant (Mood Stabilizer)",
    "available": false,
    "package": "30 TAB",
    "importantInvestigations": [
      "None routine; monitor for rash meticulously"
    ],
    "roF": "oral",
    "company": "GLAXO SMITHKLINE"
  },
  {
    "name": "LAMICTAL 50MG 30 TAB.",
    "active": "Lamotrigine",
    "category": "Anticonvulsant (Mood Stabilizer)",
    "available": true,
    "package": "30 TAB",
    "importantInvestigations": [
      "None routine; monitor for rash meticulously"
    ],
    "roF": "oral",
    "company": "GLAXO SMITHKLINE"
  },
  {
    "name": "LAMOTRINE 100MG 30 TAB.",
    "active": "Lamotrigine",
    "category": "Anticonvulsant (Mood Stabilizer)",
    "available": false,
    "package": "30 TAB",
    "importantInvestigations": [
      "None routine; monitor for rash meticulously"
    ],
    "roF": "oral",
    "company": "MULTI-APEX"
  },
  {
    "name": "LAMOTRINE 50MG 30 TAB.",
    "active": "Lamotrigine",
    "category": "Anticonvulsant (Mood Stabilizer)",
    "available": false,
    "package": "30 TAB",
    "importantInvestigations": [
      "None routine; monitor for rash meticulously"
    ],
    "roF": "oral",
    "company": "MULTI-APEX"
  },
  {
    "name": "LAMOTRINE 25MG 30 TAB.",
    "active": "Lamotrigine",
    "category": "Anticonvulsant (Mood Stabilizer)",
    "available": false,
    "package": "30 TAB",
    "importantInvestigations": [
      "None routine; monitor for rash meticulously"
    ],
    "roF": "oral",
    "company": "MULTI-APEX"
  },
  {
    "name": "CONTROLEPSY 100MG 30 TAB.",
    "active": "Lamotrigine",
    "category": "Anticonvulsant (Mood Stabilizer)",
    "available": false,
    "package": "30 TAB",
    "importantInvestigations": [
      "None routine; monitor for rash meticulously"
    ],
    "roF": "oral",
    "company": "GLOBAL NAPI PHARMACEUTICALS"
  },
  {
    "name": "CONTROLEPSY 25MG 30 TAB.",
    "active": "Lamotrigine",
    "category": "Anticonvulsant (Mood Stabilizer)",
    "available": true,
    "package": "30 TAB",
    "importantInvestigations": [
      "None routine; monitor for rash meticulously"
    ],
    "roF": "oral",
    "company": "GLOBAL NAPI PHARMACEUTICALS"
  },
  {
    "name": "PRIANIL 400mg Tab.",
    "active": "Lithium",
    "category": "Mood Stabilizer",
    "available": true,
    "package": "30 TAB",
    "roF": "oral",
    "company": ""
  },
  {
    "name": "LITHIOMOD 400MG Tab",
    "active": "Lithium",
    "category": "Mood Stabilizer",
    "available": false,
    "package": "30 TAB",
    "roF": "oral",
    "company": ""
  },
  {
    "name": "ELBALURAN 20 MG 30 F.C. TABS.",
    "active": "Lurasidone",
    "category": "Atypical Antipsychotic (2nd Gen)",
    "available": false,
    "package": "30 TAB",
    "sideEffects": [
      "Somnolence (sleepiness)",
      "akathisia",
      "nausea",
      "parkinsonism",
      "restlessness"
    ],
    "roF": "oral",
    "company": "APEX PHARMA"
  },
  {
    "name": "ELBALURAN 60 MG 30 F.C. TABS.",
    "active": "Lurasidone",
    "category": "Atypical Antipsychotic (2nd Gen)",
    "available": false,
    "package": "30 TAB",
    "sideEffects": [
      "Somnolence (sleepiness)",
      "akathisia",
      "nausea",
      "parkinsonism",
      "restlessness"
    ],
    "roF": "oral",
    "company": "APEX PHARMA"
  },
  {
    "name": "TUDASIDONE 40 MG 20 F.C.TABS.",
    "active": "Lurasidone",
    "category": "Atypical Antipsychotic (2nd Gen)",
    "available": true,
    "package": "20 TAB",
    "sideEffects": [
      "Somnolence (sleepiness)",
      "akathisia",
      "nausea",
      "parkinsonism",
      "restlessness"
    ],
    "roF": "oral",
    "company": "ANDALOUS PHARMA"
  },
  {
    "name": "TUDASIDONE 80 MG 20 F.C.TABS.",
    "active": "Lurasidone",
    "category": "Atypical Antipsychotic (2nd Gen)",
    "available": true,
    "package": "20 TAB",
    "sideEffects": [
      "Somnolence (sleepiness)",
      "akathisia",
      "nausea",
      "parkinsonism",
      "restlessness"
    ],
    "roF": "oral",
    "company": "ANDALOUS PHARMA"
  },
  {
    "name": "MELATONIN 5mg Cap.",
    "active": "Melatonin",
    "category": "Hormone (For Sleep)",
    "available": true,
    "package": "30 TAB",
    "roF": "oral",
    "company": ""
  },
  {
    "name": "EBIXA 10MG 28 F.C. TAB.",
    "active": "Memantine",
    "category": "NMDA Receptor Antagonist (For Alzheimer's)",
    "available": false,
    "package": "28 TAB",
    "importantInvestigations": [
      "None routine; caution in severe renal impairment"
    ],
    "roF": "oral",
    "company": "MULTIPHARMA"
  },
  {
    "name": "MEMEXA 10mg Tab.",
    "active": "Memantine",
    "category": "NMDA Receptor Antagonist (For Alzheimer's)",
    "available": true,
    "package": "30 TAB",
    "importantInvestigations": [
      "None routine; caution in severe renal impairment"
    ],
    "roF": "oral",
    "company": ""
  },
  {
    "name": "MIDAZOLAM 15mg Amp.",
    "active": "Midazolam",
    "category": "Benzodiazepine (Sedative-Hypnotic)",
    "available": true,
    "package": "1 AMP",
    "importantInvestigations": [
      "Monitor for respiratory depression, especially with IV use."
    ],
    "roF": "injection",
    "company": ""
  },
  {
    "name": "MIDAZOLAM 5mg Amp.",
    "active": "Midazolam",
    "category": "Benzodiazepine (Sedative-Hypnotic)",
    "available": true,
    "package": "1 AMP",
    "importantInvestigations": [
      "Monitor for respiratory depression, especially with IV use."
    ],
    "roF": "injection",
    "company": ""
  },
  {
    "name": "DORMICUM AMP",
    "active": "Midazolam",
    "category": "Benzodiazepine (Sedative-Hypnotic)",
    "available": false,
    "package": "1 AMP",
    "importantInvestigations": [
      "Monitor for respiratory depression, especially with IV use."
    ],
    "roF": "injection",
    "company": ""
  },
  {
    "name": "MIRTIMASH 30mg Tab.",
    "active": "Mirtazapine",
    "category": "NaSSA (Atypical Antidepressant)",
    "available": true,
    "package": "30 TAB",
    "roF": "oral",
    "company": ""
  },
  {
    "name": "REMERON 30 MG 10 TAB.",
    "active": "Mirtazapine",
    "category": "NaSSA (Atypical Antidepressant)",
    "available": false,
    "package": "10 TAB",
    "roF": "oral",
    "company": "MULTIPHARMA"
  },
  {
    "name": "BRAVAMAX 200 MG 10 TABS.",
    "active": "Modafinil",
    "category": "Wakefulness-Promoting Agent",
    "available": true,
    "package": "10 TAB",
    "interactions": [
      "CYP3A4 inducers/inhibitors (e.g., carbamazepine, ketoconazole)",
      "hormonal contraceptives (reduced efficacy)"
    ],
    "roF": "oral",
    "company": "CHEMIPHARM"
  },
  {
    "name": "ANARCOL 50 MG 30 F.C.TABS.",
    "active": "Naltrexone",
    "category": "Opioid Antagonist",
    "available": true,
    "package": "30 TAB",
    "roF": "oral",
    "company": "MULTI-APEX"
  },
  {
    "name": "MORFBLOCK 50mg Tab",
    "active": "Naltrexone",
    "category": "Opioid Antagonist",
    "available": false,
    "package": "10 TAB",
    "roF": "oral",
    "company": ""
  },
  {
    "name": "OLAPEX 10 MG 30 F.C.TABS.",
    "active": "Olanzapine",
    "category": "Atypical Antipsychotic (Second Generation)",
    "available": true,
    "package": "30 TAB",
    "importantInvestigations": [
      "Monitor weight, blood glucose, and lipids regularly."
    ],
    "roF": "oral",
    "company": "MULTI-APEX"
  },
  {
    "name": "OLAPEX 5 MG 30 F.C.TABS.",
    "active": "Olanzapine",
    "category": "Atypical Antipsychotic (Second Generation)",
    "available": true,
    "package": "30 TAB",
    "importantInvestigations": [
      "Monitor weight, blood glucose, and lipids regularly."
    ],
    "roF": "oral",
    "company": "MULTI-APEX"
  },
  {
    "name": "OLANVEXA 10mg disintegrating Tab.",
    "active": "Olanzapine",
    "category": "Atypical Antipsychotic (Second Generation)",
    "available": true,
    "package": "30 TAB",
    "importantInvestigations": [
      "Monitor weight, blood glucose, and lipids regularly."
    ],
    "roF": "oral",
    "company": ""
  },
  {
    "name": "ZYPREXA Tab.",
    "active": "Olanzapine",
    "category": "Atypical Antipsychotic (Second Generation)",
    "available": false,
    "package": "NA",
    "importantInvestigations": [
      "Monitor weight, blood glucose, and lipids regularly."
    ],
    "roF": "oral",
    "company": ""
  },
  {
    "name": "TRILEPTAL 300MG 50 F.C.TAB.",
    "active": "Oxcarbazepine",
    "category": "Anticonvulsant",
    "available": false,
    "package": "50 TAB",
    "importantInvestigations": [
      "Monitor serum sodium levels, especially early in therapy."
    ],
    "roF": "oral",
    "company": "NOVARTIS"
  },
  {
    "name": "TRILEPTAL 600MG 50 F.C. TAB.",
    "active": "Oxcarbazepine",
    "category": "Anticonvulsant",
    "available": false,
    "package": "50 TAB",
    "importantInvestigations": [
      "Monitor serum sodium levels, especially early in therapy."
    ],
    "roF": "oral",
    "company": "NOVARTIS"
  },
  {
    "name": "OXALEPTAL 300 MG 30 F.C.TABS.",
    "active": "Oxcarbazepine",
    "category": "Anticonvulsant",
    "available": true,
    "package": "30 TAB",
    "importantInvestigations": [
      "Monitor serum sodium levels, especially early in therapy."
    ],
    "roF": "oral",
    "company": "MASH PREMIERE"
  },
  {
    "name": "OXALEPTAL 600 MG 30 F.C.TABS.",
    "active": "Oxcarbazepine",
    "category": "Anticonvulsant",
    "available": true,
    "package": "30 TAB",
    "importantInvestigations": [
      "Monitor serum sodium levels, especially early in therapy."
    ],
    "roF": "oral",
    "company": "MASH PREMIERE"
  },
  {
    "name": "INVEGA SUSTENNA 100mg Syring",
    "active": "Paliperidone",
    "category": "Atypical Antipsychotic (Second Generation)",
    "available": true,
    "package": "1 SYRING",
    "halfLife": "25–49 days",
    "importantInvestigations": [
      "Monitor for EPS and akathisia. Administer by deep IM gluteal injection."
    ],
    "roF": "injection",
    "company": ""
  },
  {
    "name": "INVEGA SUSTENNA 150mg Syring",
    "active": "Paliperidone",
    "category": "Atypical Antipsychotic (Second Generation)",
    "available": true,
    "package": "1 SYRING",
    "halfLife": "25–49 days",
    "importantInvestigations": [
      "Monitor for EPS and akathisia. Administer by deep IM gluteal injection."
    ],
    "roF": "injection",
    "company": ""
  },
  {
    "name": "INVEGA SUSTENNA 75mg Syring",
    "active": "Paliperidone",
    "category": "Atypical Antipsychotic (Second Generation)",
    "available": false,
    "package": "1 SYRING",
    "halfLife": "25–49 days",
    "importantInvestigations": [
      "Monitor for EPS and akathisia. Administer by deep IM gluteal injection."
    ],
    "roF": "injection",
    "company": ""
  },
  {
    "name": "TREVICTA 350mg Syring",
    "active": "Paliperidone",
    "category": "Atypical Antipsychotic (Second Generation)",
    "available": true,
    "package": "1 SYRING",
    "halfLife": "~3-6 months",
    "importantInvestigations": [
      "Monitor for EPS and akathisia. 3-month formulation. Administer by deep IM gluteal injection."
    ],
    "roF": "injection",
    "company": ""
  },
  {
    "name": "TREVICTA 525mg Syring",
    "active": "Paliperidone",
    "category": "Atypical Antipsychotic (Second Generation)",
    "available": true,
    "package": "1 SYRING",
    "halfLife": "~3-6 months",
    "importantInvestigations": [
      "Monitor for EPS and akathisia. 3-month formulation. Administer by deep IM gluteal injection."
    ],
    "roF": "injection",
    "company": ""
  },
  {
    "name": "INVEGA 3mg Tab.",
    "active": "Paliperidone",
    "category": "Atypical Antipsychotic (Second Generation)",
    "available": true,
    "package": "7 TAB",
    "roF": "oral",
    "company": ""
  },
  {
    "name": "INVEGA 6mg Tab.",
    "active": "Paliperidone",
    "category": "Atypical Antipsychotic (Second Generation)",
    "available": false,
    "package": "7 TAB",
    "roF": "oral",
    "company": ""
  },
  {
    "name": "PAROXETINE CR 12.5 MG 30 F.C.TABS.",
    "active": "Paroxetine",
    "category": "SSRI (Antidepressant)",
    "available": true,
    "package": "30 TAB",
    "roF": "oral",
    "company": "EVA PHARMA"
  },
  {
    "name": "PAROXETINE CR 25 MG 30 F.C.TABS.",
    "active": "Paroxetine",
    "category": "SSRI (Antidepressant)",
    "available": true,
    "package": "30 TAB",
    "roF": "oral",
    "company": "EVA PHARMA"
  },
  {
    "name": "PAROXETINE CR 37.5 MG 30 F.C.TABS.",
    "active": "Paroxetine",
    "category": "SSRI (Antidepressant)",
    "available": false,
    "package": "30 TAB",
    "roF": "oral",
    "company": "EVA PHARMA"
  },
  {
    "name": "SEROXAT CR 12.5MG 30 F.C.TABS.",
    "active": "Paroxetine",
    "category": "SSRI (Antidepressant)",
    "available": false,
    "package": "30 TAB",
    "roF": "oral",
    "company": "GLAXO SMITHKLINE"
  },
  {
    "name": "SEROXAT CR 25MG 30 F.C.TABS.",
    "active": "Paroxetine",
    "category": "SSRI (Antidepressant)",
    "available": true,
    "package": "30 TAB",
    "roF": "oral",
    "company": "GLAXO SMITHKLINE"
  },
  {
    "name": "PHENYTIN 100mg/2ml Amp.",
    "active": "Phenytoin",
    "category": "Hydantoin (Anticonvulsant)",
    "available": true,
    "package": "1 AMP",
    "roF": "injection",
    "company": ""
  },
  {
    "name": "PHENYTIN 250mg/5ml Amp.",
    "active": "Phenytoin",
    "category": "Hydantoin (Anticonvulsant)",
    "available": true,
    "package": "10 AMP",
    "roF": "injection",
    "company": ""
  },
  {
    "name": "PHENYTIN 100MG 50 CAPS.",
    "active": "Phenytoin",
    "category": "Hydantoin (Anticonvulsant)",
    "available": false,
    "package": "50 CAP",
    "roF": "oral",
    "company": "EL NILE."
  },
  {
    "name": "PHENYTIN 50MG 50 CAPS.",
    "active": "Phenytoin",
    "category": "Hydantoin (Anticonvulsant)",
    "available": false,
    "package": "50 CAP",
    "roF": "oral",
    "company": "EL NILE."
  },
  {
    "name": "ORAP FORTE 4MG 20 TAB.",
    "active": "Pimozide",
    "category": "Typical Antipsychotic (First Generation, Diphenylbutylpiperidine)",
    "available": true,
    "package": "20 TAB",
    "importantInvestigations": [
      "ECG (QTc interval) – baseline and periodically",
      "CBC (rare agranulocytosis)"
    ],
    "roF": "oral",
    "company": "VIE PHARMA - IBN SINA"
  },
  {
    "name": "STIMULAN 400 MG 30 CAPS.",
    "active": "Piracetam",
    "category": "Nootropic",
    "available": true,
    "package": "30 CAP",
    "roF": "oral",
    "company": "AMOUN"
  },
  {
    "name": "STIMULAN 800 MG 30 TABS.",
    "active": "Piracetam",
    "category": "Nootropic",
    "available": true,
    "package": "30 TAB",
    "roF": "oral",
    "company": "AMOUN"
  },
  {
    "name": "NOOTROPIL 400mg Cap.",
    "active": "Piracetam",
    "category": "Nootropic",
    "available": false,
    "package": "30 CAP",
    "roF": "oral",
    "company": ""
  },
  {
    "name": "NOOTROPIL 800mg Tab.",
    "active": "Piracetam",
    "category": "Nootropic",
    "available": false,
    "package": "30 TAB",
    "roF": "oral",
    "company": ""
  },
  {
    "name": "OXITROPIL 1200 MG 60 F.C.TABS.",
    "active": "Piracetam",
    "category": "Nootropic",
    "available": true,
    "package": "60 TAB",
    "roF": "oral",
    "company": "MULTI-APEX"
  },
  {
    "name": "NOOTROPIL 1GM/5ML IV/IM AMP.",
    "active": "Piracetam",
    "category": "Nootropic",
    "available": false,
    "package": "6 AMP",
    "roF": "injection",
    "company": ""
  },
  {
    "name": "MEMORAL 1GM/5ML IV/IM AMP.",
    "active": "Piracetam",
    "category": "Nootropic",
    "available": true,
    "package": "6 AMP",
    "roF": "injection",
    "company": ""
  },
  {
    "name": "CEREBROCETAM 1GM/5ML IV/IM AMP.",
    "active": "Piracetam",
    "category": "Nootropic",
    "available": false,
    "package": "6 AMP",
    "roF": "injection",
    "company": ""
  },
  {
    "name": "RAMIXOLE 0.25MG 30 TABS.",
    "active": "Pramipexol",
    "category": "Dopamine Agonist",
    "available": true,
    "package": "30 TAB",
    "roF": "oral",
    "company": "EVA PHARMA"
  },
  {
    "name": "RAMIXOLE 1 MG 30 TAB.",
    "active": "Pramipexol",
    "category": "Dopamine Agonist",
    "available": false,
    "package": "30 TAB",
    "roF": "oral",
    "company": "EVA PHARMA"
  },
  {
    "name": "QUITAPEX 100 MG 30 F.C.TABS.",
    "active": "Quetiapine",
    "category": "Atypical Antipsychotic (Second Generation)",
    "available": false,
    "package": "30 TAB",
    "importantInvestigations": [
      "Monitor weight, blood glucose, lipids, and blood pressure. Risk of cataract (monitor eye exams)."
    ],
    "roF": "oral",
    "company": "MULTI-APEX"
  },
  {
    "name": "QUITAPEX 200 MG 30 F.C.TABS.",
    "active": "Quetiapine",
    "category": "Atypical Antipsychotic (Second Generation)",
    "available": false,
    "package": "30 TAB",
    "importantInvestigations": [
      "Monitor weight, blood glucose, lipids, and blood pressure. Risk of cataract (monitor eye exams)."
    ],
    "roF": "oral",
    "company": "MULTI-APEX"
  },
  {
    "name": "QUITAPEX 25 MG 30 F.C.TABS.",
    "active": "Quetiapine",
    "category": "Atypical Antipsychotic (Second Generation)",
    "available": false,
    "package": "30 TAB",
    "importantInvestigations": [
      "Monitor weight, blood glucose, lipids, and blood pressure. Risk of cataract (monitor eye exams)."
    ],
    "roF": "oral",
    "company": "MULTI-APEX"
  },
  {
    "name": "QUETIAPINE 100MG 30 F.C. TAB.",
    "active": "Quetiapine",
    "category": "Atypical Antipsychotic (Second Generation)",
    "available": true,
    "package": "30 TAB",
    "importantInvestigations": [
      "Monitor weight, blood glucose, lipids, and blood pressure. Risk of cataract (monitor eye exams)."
    ],
    "roF": "oral",
    "company": "FUTURE PHARMACEUTICAL INDUSTRIES (FPI)"
  },
  {
    "name": "QUETIAPINE 200MG 30 F.C. TABS.",
    "active": "Quetiapine",
    "category": "Atypical Antipsychotic (Second Generation)",
    "available": true,
    "package": "30 TAB",
    "importantInvestigations": [
      "Monitor weight, blood glucose, lipids, and blood pressure. Risk of cataract (monitor eye exams)."
    ],
    "roF": "oral",
    "company": "FUTURE PHARMACEUTICAL INDUSTRIES (FPI)"
  },
  {
    "name": "QUETIAPINE 25MG 30 F.C. TAB.",
    "active": "Quetiapine",
    "category": "Atypical Antipsychotic (Second Generation)",
    "available": true,
    "package": "30 TAB",
    "importantInvestigations": [
      "Monitor weight, blood glucose, lipids, and blood pressure. Risk of cataract (monitor eye exams)."
    ],
    "roF": "oral",
    "company": "FUTURE PHARMACEUTICAL INDUSTRIES (FPI)"
  },
  {
    "name": "QUETIAZIC 150 XR Tab.",
    "active": "Quetiapine",
    "category": "Atypical Antipsychotic (Second Generation)",
    "available": true,
    "package": "30 TAB",
    "importantInvestigations": [
      "Do not crush or chew. Monitor weight, blood glucose, lipids. Higher QTc risk than IR."
    ],
    "roF": "oral",
    "company": ""
  },
  {
    "name": "QUITCOOL 200 XR Tab.",
    "active": "Quetiapine",
    "category": "Atypical Antipsychotic (Second Generation)",
    "available": true,
    "package": "30 TAB",
    "importantInvestigations": [
      "Do not crush or chew. Monitor weight, blood glucose, lipids. Higher QTc risk than IR."
    ],
    "roF": "oral",
    "company": ""
  },
  {
    "name": "QUETIAZIC 300 XR Tab.",
    "active": "Quetiapine",
    "category": "Atypical Antipsychotic (Second Generation)",
    "available": false,
    "package": "30 TAB",
    "importantInvestigations": [
      "Do not crush or chew. Monitor weight, blood glucose, lipids. Higher QTc risk than IR."
    ],
    "roF": "oral",
    "company": ""
  },
  {
    "name": "QUITCOOL 300 XR Tab.",
    "active": "Quetiapine",
    "category": "Atypical Antipsychotic (Second Generation)",
    "available": true,
    "package": "30 TAB",
    "importantInvestigations": [
      "Do not crush or chew. Monitor weight, blood glucose, lipids. Higher QTc risk than IR."
    ],
    "roF": "oral",
    "company": ""
  },
  {
    "name": "QUITCOOL 400 XR Tab.",
    "active": "Quetiapine",
    "category": "Atypical Antipsychotic (Second Generation)",
    "available": false,
    "package": "30 TAB",
    "importantInvestigations": [
      "Do not crush or chew. Monitor weight, blood glucose, lipids. Higher QTc risk than IR."
    ],
    "roF": "oral",
    "company": ""
  },
  {
    "name": "QUITAPEX 400 XR Tab.",
    "active": "Quetiapine",
    "category": "Atypical Antipsychotic (Second Generation)",
    "available": true,
    "package": "30 TAB",
    "importantInvestigations": [
      "Do not crush or chew. Monitor weight, blood glucose, lipids. Higher QTc risk than IR."
    ],
    "roF": "oral",
    "company": ""
  },
  {
    "name": "QUITCOOL 50 XR Tab.",
    "active": "Quetiapine",
    "category": "Atypical Antipsychotic (Second Generation)",
    "available": true,
    "package": "30 TAB",
    "importantInvestigations": [
      "Do not crush or chew. Monitor weight, blood glucose, lipids. Higher QTc risk than IR."
    ],
    "roF": "oral",
    "company": ""
  },
  {
    "name": "SEROQUEL 100mg Tab.",
    "active": "Quetiapine",
    "category": "Atypical Antipsychotic (Second Generation)",
    "available": false,
    "package": "30 TAB",
    "importantInvestigations": [
      "Monitor weight, blood glucose, lipids, and blood pressure. Risk of cataract (monitor eye exams)."
    ],
    "roF": "oral",
    "company": ""
  },
  {
    "name": "SEROQUEL 200mg Tab.",
    "active": "Quetiapine",
    "category": "Atypical Antipsychotic (Second Generation)",
    "available": false,
    "package": "30 TAB",
    "importantInvestigations": [
      "Monitor weight, blood glucose, lipids, and blood pressure. Risk of cataract (monitor eye exams)."
    ],
    "roF": "oral",
    "company": ""
  },
  {
    "name": "SEROQUEL 25mg Tab.",
    "active": "Quetiapine",
    "category": "Atypical Antipsychotic (Second Generation)",
    "available": false,
    "package": "30 TAB",
    "importantInvestigations": [
      "Monitor weight, blood glucose, lipids, and blood pressure. Risk of cataract (monitor eye exams)."
    ],
    "roF": "oral",
    "company": ""
  },
  {
    "name": "APEXIDONE 0.5MG 30 F.C.TAB.",
    "active": "Risperidone",
    "category": "Atypical Antipsychotic (Second Generation)",
    "available": true,
    "package": "30 TAB",
    "roF": "oral",
    "company": "APEX PHARMA"
  },
  {
    "name": "APEXIDONE 1MG 20 F.C.TAB.",
    "active": "Risperidone",
    "category": "Atypical Antipsychotic (Second Generation)",
    "available": true,
    "package": "20 TAB",
    "roF": "oral",
    "company": "APEX PHARMA"
  },
  {
    "name": "APEXIDONE 2MG 20 F.C.TAB.",
    "active": "Risperidone",
    "category": "Atypical Antipsychotic (Second Generation)",
    "available": true,
    "package": "20 TAB",
    "roF": "oral",
    "company": "APEX PHARMA"
  },
  {
    "name": "APEXIDONE 3MG 30 F.C.TAB.",
    "active": "Risperidone",
    "category": "Atypical Antipsychotic (Second Generation)",
    "available": true,
    "package": "30 TAB",
    "roF": "oral",
    "company": "APEX PHARMA"
  },
  {
    "name": "APEXIDONE 4MG 30 F.C.TAB.",
    "active": "Risperidone",
    "category": "Atypical Antipsychotic (Second Generation)",
    "available": true,
    "package": "30 TAB",
    "roF": "oral",
    "company": "APEX PHARMA"
  },
  {
    "name": "RISPERDAL 2MG 20 F.C.TABS.",
    "active": "Risperidone",
    "category": "Atypical Antipsychotic (Second Generation)",
    "available": true,
    "package": "20 TAB",
    "roF": "oral",
    "company": "SOFICOPHARM"
  },
  {
    "name": "RISPERDAL 4MG 20 F.C.TABS.",
    "active": "Risperidone",
    "category": "Atypical Antipsychotic (Second Generation)",
    "available": true,
    "package": "20 TAB",
    "roF": "oral",
    "company": "SOFICOPHARM"
  },
  {
    "name": "RISPERDAL 1mg/ml Syrup.",
    "active": "Risperidone",
    "category": "Atypical Antipsychotic (Second Generation)",
    "available": true,
    "package": "30 ML",
    "roF": "oral",
    "company": ""
  },
  {
    "name": "RISPERDAL CONSTA.",
    "active": "Risperidone",
    "category": "Atypical Antipsychotic (Second Generation)",
    "available": false,
    "package": "1 SYRING",
    "halfLife": "3–6 days",
    "roF": "otic",
    "company": ""
  },
  {
    "name": "LUSTRAL 50 MG 20 F.C.TABS.",
    "active": "Sertraline",
    "category": "SSRI (Antidepressant)",
    "available": true,
    "package": "20 TAB",
    "roF": "oral",
    "company": "VIATRIS"
  },
  {
    "name": "MOODAPEX 50 MG 30 F.C.TAB.",
    "active": "Sertraline",
    "category": "SSRI (Antidepressant)",
    "available": true,
    "package": "30 TAB",
    "roF": "oral",
    "company": "MULTI-APEX"
  },
  {
    "name": "DOGMATIL 50 MG 30 CAPS.",
    "active": "Sulpiride",
    "category": "Typical Antipsychotic (First Generation)",
    "available": false,
    "package": "30 CAP",
    "roF": "oral",
    "company": "SANOFI"
  },
  {
    "name": "DOGMATIL FORTE 200mg Tab.",
    "active": "Sulpiride",
    "category": "Typical Antipsychotic (First Generation)",
    "available": false,
    "package": "10 TAB",
    "roF": "oral",
    "company": ""
  },
  {
    "name": "TOPMODE 50MG 30 CAPS.",
    "active": "Sulpiride",
    "category": "Typical Antipsychotic (First Generation)",
    "available": true,
    "package": "30 CAP",
    "roF": "oral",
    "company": "DELTA PHARMA"
  },
  {
    "name": "TOPMODE FORTE 200MG 10 TAB.",
    "active": "Sulpiride",
    "category": "Typical Antipsychotic (First Generation)",
    "available": true,
    "package": "10 TAB",
    "roF": "oral",
    "company": "DELTA PHARMA"
  },
  {
    "name": "TOPAMAX 100 MG 60 F.C. TABS.",
    "active": "Topiramate",
    "category": "Anticonvulsant",
    "available": false,
    "package": "60 TAB",
    "roF": "oral",
    "company": "SOFICOPHARM"
  },
  {
    "name": "TOPAMAX 25 MG 60 F.C. TABS.",
    "active": "Topiramate",
    "category": "Anticonvulsant",
    "available": false,
    "package": "60 TAB",
    "roF": "oral",
    "company": "SOFICOPHARM"
  },
  {
    "name": "TOPIRAMATE 25MG 30 F.C.TAB.",
    "active": "Topiramate",
    "category": "Anticonvulsant",
    "available": true,
    "package": "30 TAB",
    "roF": "oral",
    "company": "SABAA"
  },
  {
    "name": "TOPIRAMATE 100mg Tab",
    "active": "Topiramate",
    "category": "Anticonvulsant",
    "available": true,
    "package": "10 TAB",
    "roF": "oral",
    "company": ""
  },
  {
    "name": "TRITTICO 100mg Tab.",
    "active": "Trazodone",
    "category": "SARI (Antidepressant)",
    "available": true,
    "package": "20 TAB",
    "roF": "oral",
    "company": ""
  },
  {
    "name": "TRITTICO 50 MG 20 TABS.",
    "active": "Trazodone",
    "category": "SARI (Antidepressant)",
    "available": true,
    "package": "20 TAB",
    "roF": "oral",
    "company": "ANGLINY"
  },
  {
    "name": "STELLASIL 5 MG 30 TAB.",
    "active": "Trifluperazine",
    "category": "Typical Antipsychotic (First Generation, Phenothiazine)",
    "available": true,
    "package": "30 TAB",
    "roF": "oral",
    "company": "KAHIRA"
  },
  {
    "name": "STELLASIL 1MG 30 TAB.",
    "active": "Trifluperazine",
    "category": "Typical Antipsychotic (First Generation, Phenothiazine)",
    "available": true,
    "package": "30 TAB",
    "roF": "oral",
    "company": "KAHIRA"
  },
  {
    "name": "DEPAKINE CHRONO 500mg Tab.",
    "active": "Valproic Acid",
    "category": "Anticonvulsant / Mood Stabilizer",
    "available": true,
    "package": "30 TAB",
    "importantInvestigations": [
      "Monitor CBC, LFTs, and valproic acid levels. High risk of neural tube defects in pregnancy."
    ],
    "roF": "oral",
    "company": ""
  },
  {
    "name": "EFEXOR XR 150MG 14 CAPS.",
    "active": "Venlafaxine",
    "category": "SNRI (Antidepressant)",
    "available": true,
    "package": "14 CAP",
    "importantInvestigations": [
      "Monitor blood pressure, especially at higher doses (>150mg/day). Can be difficult to discontinue."
    ],
    "roF": "oral",
    "company": "VIATRIS EGYPT"
  },
  {
    "name": "EFEXOR XR 75MG 14 CAPS.",
    "active": "Venlafaxine",
    "category": "SNRI (Antidepressant)",
    "available": true,
    "package": "14 CAP",
    "importantInvestigations": [
      "Monitor blood pressure. Withdrawal syndrome common if stopped abruptly."
    ],
    "roF": "oral",
    "company": "VIATRIS EGYPT"
  },
  {
    "name": "VENLLAMASH 75mg Cap.",
    "active": "Venlafaxine",
    "category": "SNRI (Antidepressant)",
    "available": true,
    "package": "30 CAP",
    "importantInvestigations": [
      "Monitor blood pressure, especially at higher doses. Withdrawal syndrome common."
    ],
    "roF": "oral",
    "company": ""
  },
  {
    "name": "VILAZOVER 40 MG 30 TABS.",
    "active": "Vilazodone",
    "category": "SSRI & 5-HT1A Receptor Partial Agonist",
    "available": false,
    "package": "30 TAB",
    "roF": "oral",
    "company": "AVERROES PHARMA-EGYPT"
  },
  {
    "name": "VILAPHORIA 40 MG 30 F.C.TABS.",
    "active": "Vilazodone",
    "category": "SSRI & 5-HT1A Receptor Partial Agonist",
    "available": true,
    "package": "30 TAB",
    "roF": "oral",
    "company": "RAMEDA"
  },
  {
    "name": "DEPRATIOX 10 MG 20 F.C. TABS.",
    "active": "Vortioxetine",
    "category": "Multimodal Antidepressant",
    "available": true,
    "package": "20 TAB",
    "roF": "oral",
    "company": "HIKMA"
  },
  {
    "name": "BRINTELLIX 10 MG 14 F.C. TAB.",
    "active": "Vortioxetine",
    "category": "Multimodal Antidepressant",
    "available": false,
    "package": "14 TAB",
    "roF": "oral",
    "company": "MULTIPHARMA"
  },
  {
    "name": "HYPNOR 7.5MG 10 TAB.",
    "active": "Zopiclone",
    "category": "Non-Benzodiazepine (Z-Drug)",
    "available": false,
    "package": "10 TAB",
    "roF": "oral",
    "company": "AMOUN"
  },
  {
    "name": "GAPTIN 100 MG 30 CAPS.",
    "active": "Gabapentin",
    "category": "Anticonvulsant / Neuropathic pain agent (GABA analog, though not acting directly on GABA receptors)",
    "available": true,
    "package": "30 CAP",
    "interactions": [
      "CNS depressants",
      "CYP3A4 inhibitors/inducers (e.g., ketoconazole, carbamazepine)",
      "antihypertensives"
    ],
    "importantInvestigations": [
      "Renal function tests (serum creatinine, eGFR) – Gabapentin is renally excreted; dose adjustment needed in renal impairment",
      "Liver function tests (LFTs) – Rare hepatotoxicity; baseline and periodic monitoring in long-term use",
      "Electrolytes – Occasionally monitored due to edema or fluid retention."
    ],
    "roF": "oral",
    "company": "DELTA PHARMA"
  },
  {
    "name": "GAPTIN 300 MG 30 CAPS.",
    "active": "Gabapentin",
    "category": "Anticonvulsant / Neuropathic pain agent (GABA analog, though not acting directly on GABA receptors)",
    "available": true,
    "package": "30 CAP",
    "interactions": [
      "CNS depressants",
      "CYP3A4 inhibitors/inducers (e.g., ketoconazole, carbamazepine)",
      "antihypertensives"
    ],
    "importantInvestigations": [
      "Renal function tests (serum creatinine, eGFR) – Gabapentin is renally excreted; dose adjustment needed in renal impairment",
      "Liver function tests (LFTs) – Rare hepatotoxicity; baseline and periodic monitoring in long-term use",
      "Electrolytes – Occasionally monitored due to edema or fluid retention."
    ],
    "roF": "oral",
    "company": "DELTA PHARMA"
  },
  {
    "name": "GAPTIN 400 MG 30 CAPS.",
    "active": "Gabapentin",
    "category": "Anticonvulsant / Neuropathic pain agent (GABA analog, though not acting directly on GABA receptors)",
    "available": true,
    "package": "30 CAP",
    "interactions": [
      "CNS depressants",
      "CYP3A4 inhibitors/inducers (e.g., ketoconazole, carbamazepine)",
      "antihypertensives"
    ],
    "importantInvestigations": [
      "Renal function tests (serum creatinine, eGFR) – Gabapentin is renally excreted; dose adjustment needed in renal impairment",
      "Liver function tests (LFTs) – Rare hepatotoxicity; baseline and periodic monitoring in long-term use",
      "Electrolytes – Occasionally monitored due to edema or fluid retention."
    ],
    "roF": "oral",
    "company": "DELTA PHARMA"
  },
  {
    "name": "TEGRETOL CR 200mg Tab",
    "active": "CARBAMAZEPINE",
    "category": "First-Generation Antiepileptic Drug (AED)",
    "available": true,
    "package": "20 TAB",
    "halfLife": "Initial: 25-65 hours, With repeated doses: 12-17 hours (due to auto-induction)",
    "sideEffects": [
      "Dizziness",
      "Drowsiness (somnolence)",
      "Nausea and Vomiting",
      "Diplopia (double vision)",
      "Blurred vision",
      "Ataxia (unsteady gait)",
      "Headache"
    ],
    "interactions": [
      "DOACs (apixaban, rivaroxaban)",
      "statins",
      "warfarin",
      "many antidepressants",
      "birth control pills (can cause failure)",
      "(auto-induction), meaning the dose often needs to be increased after the first few weeks of treatment.",
      "Drugs that increase its levels: macrolide antibiotics (erythromycin), azole antifungals (fluconazole)"
    ],
    "monitor": [
      "Reduction in trigeminal neuralgia pain episodes",
      "Mood stability in bipolar disorder",
      "Visual disturbances (blurred vision, double vision)",
      "Signs of hyponatremia: headache, confusion, lethargy, nausea",
      "Fever, sore throat, mouth ulcers (signs of agranulocytosis)",
      "Skin rash (potential sign of serious reaction like SJS/TEN)",
      "Easy bruising or bleeding (sign of aplastic anemia)",
      "Jaundice (yellow skin/eyes), dark urine (sign of hepatotoxicity)"
    ],
    "importantInvestigations": [
      "CBC (for blood cell counts)",
      "Liver Function Tests (LFTs)",
      "Sodium Level (for hyponatremia)",
      "Carbamazepine Trough Level (therapeutic range 4-12 mcg/mL)",
      "Pregnancy Test (teratogenic)"
    ],
    "roF": "oral",
    "company": ""
  },
  {
    "name": "TEGRETOL CR 400mg Tab",
    "active": "CARBAMAZEPINE",
    "category": "First-Generation Antiepileptic Drug (AED)",
    "available": true,
    "package": "20 TAB",
    "halfLife": "Initial: 25-65 hours, With repeated doses: 12-17 hours (due to auto-induction)",
    "sideEffects": [
      "Dizziness",
      "Drowsiness (somnolence)",
      "Nausea and Vomiting",
      "Diplopia (double vision)",
      "Blurred vision",
      "Ataxia (unsteady gait)",
      "Headache"
    ],
    "interactions": [
      "DOACs (apixaban, rivaroxaban)",
      "statins",
      "warfarin",
      "many antidepressants",
      "birth control pills (can cause failure)",
      "(auto-induction), meaning the dose often needs to be increased after the first few weeks of treatment.",
      "Drugs that increase its levels: macrolide antibiotics (erythromycin), azole antifungals (fluconazole)"
    ],
    "monitor": [
      "Reduction in trigeminal neuralgia pain episodes",
      "Mood stability in bipolar disorder",
      "Visual disturbances (blurred vision, double vision)",
      "Signs of hyponatremia: headache, confusion, lethargy, nausea",
      "Fever, sore throat, mouth ulcers (signs of agranulocytosis)",
      "Skin rash (potential sign of serious reaction like SJS/TEN)",
      "Easy bruising or bleeding (sign of aplastic anemia)",
      "Jaundice (yellow skin/eyes), dark urine (sign of hepatotoxicity)"
    ],
    "importantInvestigations": [
      "CBC (for blood cell counts)",
      "Liver Function Tests (LFTs)",
      "Sodium Level (for hyponatremia)",
      "Carbamazepine Trough Level (therapeutic range 4-12 mcg/mL)",
      "Pregnancy Test (teratogenic)"
    ],
    "roF": "oral",
    "company": ""
  },
  {
    "name": "TEGRETOL 200MG 30 TAB.",
    "active": "CARBAMAZEPINE",
    "category": "First-Generation Antiepileptic Drug (AED)",
    "available": true,
    "package": "30 TAB",
    "halfLife": "Initial: 25-65 hours, With repeated doses: 12-17 hours (due to auto-induction)",
    "sideEffects": [
      "Dizziness",
      "Drowsiness (somnolence)",
      "Nausea and Vomiting",
      "Diplopia (double vision)",
      "Blurred vision",
      "Ataxia (unsteady gait)",
      "Headache"
    ],
    "interactions": [
      "DOACs (apixaban, rivaroxaban)",
      "statins",
      "warfarin",
      "many antidepressants",
      "birth control pills (can cause failure)",
      "(auto-induction), meaning the dose often needs to be increased after the first few weeks of treatment.",
      "Drugs that increase its levels: macrolide antibiotics (erythromycin), azole antifungals (fluconazole)"
    ],
    "monitor": [
      "Reduction in trigeminal neuralgia pain episodes",
      "Mood stability in bipolar disorder",
      "Visual disturbances (blurred vision, double vision)",
      "Signs of hyponatremia: headache, confusion, lethargy, nausea",
      "Fever, sore throat, mouth ulcers (signs of agranulocytosis)",
      "Skin rash (potential sign of serious reaction like SJS/TEN)",
      "Easy bruising or bleeding (sign of aplastic anemia)",
      "Jaundice (yellow skin/eyes), dark urine (sign of hepatotoxicity)"
    ],
    "importantInvestigations": [
      "CBC (for blood cell counts)",
      "Liver Function Tests (LFTs)",
      "Sodium Level (for hyponatremia)",
      "Carbamazepine Trough Level (therapeutic range 4-12 mcg/mL)",
      "Pregnancy Test (teratogenic)"
    ],
    "roF": "oral",
    "company": "NOVARTIS"
  },
  {
    "name": "ZUCLOPENTHIXOL DEPOT 200mg/ml Amp.",
    "active": "Zuclopenthixol Decanoate",
    "category": "Typical Antipsychotic (Depot)",
    "available": true,
    "package": "5 AMP",
    "halfLife": "~19 days",
    "sideEffects": [
      "Extrapyramidal symptoms",
      "sedation",
      "weight gain",
      "hyperprolactinemia",
      "anticholinergic effects"
    ],
    "importantInvestigations": [
      "Deep IM injection. Long-acting formulation. Monitor for EPS and akathisia."
    ],
    "roF": "injection",
    "company": ""
  },
  {
    "name": "CLOPIXOL DEPOT 200mg/ml Amp.",
    "active": "Zuclopenthixol Decanoate",
    "category": "Typical Antipsychotic (Depot)",
    "available": false,
    "package": "10 AMP",
    "halfLife": "~19 days",
    "sideEffects": [
      "Extrapyramidal symptoms",
      "sedation",
      "weight gain",
      "hyperprolactinemia",
      "anticholinergic effects"
    ],
    "importantInvestigations": [
      "Deep IM injection. Long-acting formulation. Monitor for EPS and akathisia."
    ],
    "roF": "injection",
    "company": ""
  },
  {
    "name": "CLOPIXOL ACUPHASE 100MG/ml Amp.",
    "active": "Zuclopenthixol Acetate",
    "category": "Typical Antipsychotic (Depot)",
    "available": false,
    "package": "10 AMP",
    "roF": "injection",
    "company": ""
  },
  {
    "name": "aaaaaa",
    "active": "aaaaaa",
    "category": "",
    "sub category": "aaaaaa",
    "available": true,
    "package": "aaaa",
    "roF": "aaaaa",
    "company": "aaaaaa",
    "halfLife": "",
    "sideEffects": [],
    "interactions": [],
    "monitor": [],
    "importantInvestigations": []
  }
];

const dosingData = {
  "Agomelatine": {
    "dosing": "25 mg once daily at bedtime.",
    "notes": "Major Depressive Disorder. Requires normal liver function tests."
  },
  "Alprazolam": {
    "dosing": "Anxiety: 0.25–0.5 mg three times per day. Panic: Up to 1–10 mg per day in divided doses.",
    "notes": "Titrate slowly. Avoid abrupt discontinuation. Risk of dependence."
  },
  "Amantadine": {
    "dosing": "Parkinson's: 100 mg two times per day. Viral: 200 mg once daily or 100 mg two times per day.",
    "notes": "Dose adjustment required in renal impairment."
  },
  "Amisulpride": {
    "dosing": "Schizophrenia: 400–800 mg per day in 1-2 doses. Dysthymia: 50 mg per day.",
    "notes": "Lower doses for negative symptoms, higher for positive psychotic symptoms."
  },
  "Amitriptyline": {
    "dosing": "Depression: 25–150 mg per day as a single dose at bedtime. Neuropathic pain: 10–100 mg per day.",
    "notes": "Start low to minimize side effects like dry mouth and sedation."
  },
  "Aripiprazole": {
    "dosing": "Oral: 10–15 mg once daily. IM depot (Maintena): 300–400 mg monthly.",
    "notes": "Dose varies by indication (depression, bipolar, schizophrenia)."
  },
  "Armodafinil": {
    "dosing": "150–250 mg once daily in the morning.",
    "notes": "Narcolepsy, Obstructive Sleep Apnea, Shift Work Sleep Disorder."
  },
  "Asenapine": {
    "dosing": "5–10 mg sublingually two times per day.",
    "notes": "Administer under the tongue only. Do not eat or drink for 10 minutes after dose."
  },
  "Atomoxetine": {
    "dosing": "40–100 mg per day as a single daily dose or divided two times per day.",
    "notes": "ADHD. Start at 40 mg, increase after a minimum of 3 days."
  },
  "Benztropine": {
    "dosing": "1–4 mg by mouth daily or two times per day.",
    "notes": "For drug-induced movement side effects (EPS)."
  },
  "Biperidene": {
    "dosing": "2 mg by mouth three times per day or four times per day. Maximum 16 mg per day.",
    "notes": "For Parkinsonism and drug-induced movement side effects."
  },
  "Brexpiprazole": {
    "dosing": "1–4 mg once daily.",
    "notes": "Major Depressive Disorder (adjunct), Schizophrenia. Start at 0.5-1 mg."
  },
  "Bupropion": {
    "dosing": "Sustained-Release: 150 mg two times per day. Extended-Release: 150–300 mg once daily.",
    "notes": "Depression, Smoking Cessation. Avoid high doses due to seizure risk."
  },
  "Buspirone": {
    "dosing": "Initial: 7.5 mg two times per day. May increase by 5 mg/day every 2–3 days as needed. Usual dosage: 20–30 mg/day in divided doses. Maximum: 60 mg/day.",
    "notes": "Anxiety disorders. Take consistently either with food or without food. Not effective for immediate relief of acute anxiety."
  },
  "Cabergoline": {
    "dosing": "Hyperprolactinemia: Starting dose of 0.25 mg two times per week. Increase by 0.25 mg twice weekly every 4 weeks based on serum prolactin levels (max 1 mg two times per week).",
    "notes": "Take with food to minimize nausea. Requires close monitoring for cardiac valvulopathy and impulse control disorders during long-term therapy."
  },
  "Carbidopa/Levodopa": {
    "dosing": "1 tablet three times per day or four times per day. Start with 25/100 mg.",
    "notes": "Titrated very slowly to effect. Dosing is highly individualized."
  },
  "Cariprazine": {
    "dosing": "1.5–6 mg once daily.",
    "notes": "Schizophrenia, Bipolar Depression. Start at 1.5 mg."
  },
  "Chlordiazepoxide": {
    "dosing": "Mild anxiety: 5–10 mg three or four times per day. Severe anxiety: 20–25 mg three or four times per day.",
    "notes": "Risk of dependence. Taper to discontinue."
  },
  "Chlorpromazine": {
    "dosing": "Psychosis: 30–800 mg per day in divided doses.",
    "notes": "A low-potency typical antipsychotic."
  },
  "Citalopram": {
    "dosing": "20–40 mg once daily. Maximum 40 mg per day.",
    "notes": "Depression. Doses over 40 mg not recommended due to heart risk."
  },
  "Clomipramine": {
    "dosing": "25 mg daily, gradually increased to 100–250 mg per day in divided doses.",
    "notes": "OCD, Depression."
  },
  "Clonazepam": {
    "dosing": "Seizures: 0.5–20 mg per day. Panic: 0.25–4 mg per day.",
    "notes": "Titrate gradually. Risk of dependence."
  },
  "Clozapine": {
    "dosing": "12.5–900 mg per day in divided doses.",
    "notes": "Treatment-Resistant Schizophrenia. Requires strict blood monitoring. Titrate slowly."
  },
  "Desvenlafaxine": {
    "dosing": "50 mg once daily.",
    "notes": "Major Depressive Disorder. Can be increased to 100 mg per day."
  },
  "Divalproex": {
    "dosing": "Start 250–500 mg two times per day. Titrate to 1000–3000 mg per day.",
    "notes": "Mood stabilization, seizures. Dose adjusted by serum levels."
  },
  "Donepezil": {
    "dosing": "5–10 mg once daily at bedtime.",
    "notes": "Alzheimer's Disease. Start at 5 mg for 4-6 weeks, then increase to 10 mg."
  },
  "Duloxetine": {
    "dosing": "20–60 mg once daily.",
    "notes": "Depression, Neuropathic Pain, Generalized Anxiety Disorder."
  },
  "Escitalopram": {
    "dosing": "10–20 mg once daily.",
    "notes": "Major Depressive Disorder, Generalized Anxiety Disorder."
  },
  "Flumazenil": {
    "dosing": "Varies by indication, administered IV. **Reversal of Sedation (Adult):** Initial dose 0.2 mg over 15 seconds. May repeat 0.2 mg at 60-second intervals up to a maximum total dose of 1 mg. **Suspected Overdose (Adult):** Initial dose 0.2 mg over 30 seconds. If no response after 30 seconds, administer 0.3 mg. If no response, subsequent doses of 0.5 mg at 1-minute intervals up to a maximum total cumulative dose of 3 mg.",
    "notes": "Benzodiazepine Antagonist. Used to reverse sedation from benzodiazepines. Its short half-life (40-80 min) often leads to **resedation**, requiring repeat dosing or a continuous IV infusion. Use is **contraindicated** in patients with suspected serious tricyclic antidepressant overdose, or in those relying on benzodiazepines to control a life-threatening condition (e.g., status epilepticus) due to the risk of precipitating seizures."
  },
  "Fluoxetine": {
    "dosing": "20–80 mg once daily in the morning.",
    "notes": "Depression, OCD, Bulimia. Long half-life."
  },
  "Flupentixol": {
    "dosing": "Oral: 3–9 mg two times per day. Depot IM: 20–40 mg every 2-4 weeks.",
    "notes": "Schizophrenia."
  },
  "Fluvoxamine": {
    "dosing": "50–300 mg per day. Start 50 mg at bedtime, increase by 50 mg every 4-7 days.",
    "notes": "OCD, Social Anxiety Disorder, Depression."
  },
  "Gabapentin": {
    "dosing": "300–3600 mg per day in 3 divided doses. Start 300 mg three times per day.",
    "notes": "Neuropathic Pain, Seizures. Dose requires renal adjustment."
  },
  "Haloperidol": {
    "dosing": "Oral: 1–15 mg per day in 2-3 divided doses. IM (acute): 2–5 mg. Depot: 50-200 mg monthly.",
    "notes": "Psychosis, agitation. A high-potency typical antipsychotic."
  },
  "Lamotrigine": {
    "dosing": "Bipolar: 50–200 mg per day. Epilepsy: 100–500 mg per day.",
    "notes": "Must be titrated very slowly to minimize risk of serious rash."
  },
  "Lithium": {
    "dosing": "600–1800 mg per day in divided doses.",
    "notes": "Bipolar Disorder. Dosing is guided by serum levels."
  },
  "Lurasidone": {
    "dosing": "20–80 mg once daily with food (at least 350 calories).",
    "notes": "Schizophrenia, Bipolar Depression."
  },
  "Melatonin": {
    "dosing": "1–10 mg 30-60 minutes before bedtime.",
    "notes": "Insomnia. Dosing is not standardized."
  },
  "Memantine": {
    "dosing": "Start 5 mg daily, titrate to 10 mg two times per day. Titrate weekly.",
    "notes": "Alzheimer's Disease."
  },
  "Midazolam": {
    "dosing": "Dose is highly individualized based on route and procedure.",
    "notes": "Preoperative sedation, status epilepticus. For clinical use only."
  },
  "Mirtazapine": {
    "dosing": "15–45 mg once daily at bedtime.",
    "notes": "Depression. Lower doses are more sedating."
  },
  "Modafinil": {
    "dosing": "100–400 mg once daily in the morning.",
    "notes": "Narcolepsy, Shift Work Disorder."
  },
  "Naltrexone": {
    "dosing": "Alcohol Use Disorder: 50 mg once daily. Opioid Use Disorder: 50 mg daily or 100 mg on Monday/Wednesday/Friday.",
    "notes": "Patient must be opioid-free for 7-10 days prior to initiation."
  },
  "Olanzapine": {
    "dosing": "5–20 mg once daily.",
    "notes": "Schizophrenia, Bipolar Disorder."
  },
  "Oxcarbazepine": {
    "dosing": "600–2400 mg per day in 2 divided doses.",
    "notes": "Seizures. Start at 300 mg two times per day. Monitor sodium levels."
  },
  "Paliperidone": {
    "dosing": "Oral: 3–12 mg once daily. IM (Sustenna): 39–234 mg monthly.",
    "notes": "Schizophrenia."
  },
  "Paroxetine": {
    "dosing": "20–50 mg once daily, usually in the morning.",
    "notes": "Depression, Anxiety Disorders."
  },
  "Phenytoin": {
    "dosing": "Loading dose: 15-20 mg/kg. Maintenance: 300-400 mg per day in 1-3 divided doses.",
    "notes": "Seizures. Dosing is guided by serum levels."
  },
  "Pimozide": {
    "dosing": "Initial: 1-2 mg per day. Maximum: 10 mg per day (rarely up to 20 mg for refractory Tourette's).",
    "notes": "Tourette's syndrome, refractory psychosis. ECG monitoring required due to QTc prolongation risk."
  },
  "Piracetam": {
    "dosing": "1200–4800 mg per day in 2-3 divided doses.",
    "notes": "Myoclonus (used off-label for cognition)."
  },
  "Pramipexole": {
    "dosing": "Parkinson's: 1.5–4.5 mg per day in 3 divided doses. RLS: 0.125–0.75 mg once daily 2-3 hrs before bed.",
    "notes": "Titrate slowly over several weeks."
  },
  "Quetiapine": {
    "dosing": "Schizophrenia: 150–750 mg per day. Bipolar Depression: 300 mg daily. Depression (adjunct): 150-300 mg daily.",
    "notes": "Dosing varies widely by indication."
  },
  "Risperidone": {
    "dosing": "2–8 mg per day in 1-2 doses.",
    "notes": "Schizophrenia. IM (Consta): 25-50 mg every 2 weeks."
  },
  "Sertraline": {
    "dosing": "50–200 mg once daily.",
    "notes": "Depression, OCD, Panic Disorder. Start at 25-50 mg."
  },
  "Sulpiride": {
    "dosing": "200–800 mg per day in 2 divided doses.",
    "notes": "Schizophrenia (not available in the US)."
  },
  "Topiramate": {
    "dosing": "Migraine: 50–100 mg per day in 2 doses. Epilepsy: 200–400 mg per day in 2 doses.",
    "notes": "Titrate slowly."
  },
  "Trazodone": {
    "dosing": "Depression: 150–400 mg per day in divided doses. Insomnia: 25–100 mg at bedtime.",
    "notes": "Sedation is common."
  },
  "Trifluoperazine": {
    "dosing": "2–20 mg per day in divided doses.",
    "notes": "Schizophrenia. A high-potency typical antipsychotic."
  },
  "Valproic Acid": {
    "dosing": "Start 250–500 mg two times per day. Titrate to 1000–3000 mg per day.",
    "notes": "Mood stabilization, seizures. Dose adjusted by serum levels."
  },
  "Venlafaxine": {
    "dosing": "Extended-Release: 75–225 mg once daily.",
    "notes": "Depression, Anxiety. Start at 37.5-75 mg."
  },
  "Vilazodone": {
    "dosing": "40 mg once daily with food.",
    "notes": "Major Depressive Disorder. Start at 10 mg for 7 days, then 20 mg for 7 days, then 40 mg."
  },
  "Vortioxetine": {
    "dosing": "5–20 mg once daily.",
    "notes": "Major Depressive Disorder. Start at 10 mg."
  },
  "Zopiclone": {
    "dosing": "3.75–7.5 mg immediately before bedtime.",
    "notes": "Insomnia. Short-term use recommended."
  },
  "Zuclopenthixol": {
    "dosing": "Oral: 20–50 mg per day. Depot IM: 200–500 mg every 2-4 weeks.",
    "notes": "Schizophrenia."
  },
  "Carbamazepine": {
    "dosing": "200–1200 mg per day in 2-4 divided doses.",
    "notes": "Seizures, Trigeminal Neuralgia, Bipolar Disorder. Dosing is guided by serum levels. Requires slow titration."
  },
  "Chlordiazepoxide + Clidinium Bromide": {
    "dosing": "1-2 capsules (5 mg chlordiazepoxide/2.5 mg clidinium) 3-4 times daily before meals and at bedtime; max 8 capsules daily (40 mg/20 mg). Geriatric: start with no more than 1 capsule twice daily.",
    "notes": "Individualize. Risk of dependence; taper to discontinue. Anticholinergic effects."
  },
  "Pramipexol": {
    "dosing": "Parkinson's: 1.5-4.5 mg per day in 3 divided doses. RLS: 0.125-0.75 mg once daily 2-3 hrs before bed.",
    "notes": "Titrate slowly over several weeks."
  },
  "Trifluperazine": {
    "dosing": "Usual starting 2-5 mg twice daily; most patients 15-20 mg/day, some may require 40 mg/day or more.",
    "notes": "Schizophrenia. High-potency typical antipsychotic; monitor extrapyramidal effects/dystonia. Avoid abrupt discontinuation."
  },
  "Zuclopenthixol Decanoate": {
    "dosing": "200-400 mg IM every 2-4 weeks (range 200-500 mg every 1-4 weeks; some up to 600 mg/week; max single 600 mg). Depot-naive: start 100 mg to assess tolerance.",
    "notes": "Schizophrenia. Deep IM injection; adjust to response."
  },
  "Zuclopenthixol Acetate": {
    "dosing": "50-150 mg IM (1-3 mL of 50 mg/mL), repeated after 2-3 days; max 400 mg cumulative/2 weeks, max 4 injections, duration <=2 weeks. Elderly max 100 mg/injection; renal failure half dose; hepatic impairment half dose.",
    "notes": "Acute psychosis/agitation. Not for long-term maintenance; transition to oral or decanoate."
  },
  "aaaaaa": {
    "dosing": "kjsbvkjbcvk bskhvbkfhvb",
    "notes": ",v ,jsbvjbvjkf"
  }
};

// Dosing lookup that includes CSV-derived dosing entries as well.
function getDosingInfoMerged(activeIngredient) {
  const info =
    dosingData[activeIngredient] ||
    (typeof csvDosing !== "undefined" ? csvDosing[activeIngredient] : null);
  if (!info) return "Dosing information not available.";
  return `${info.dosing}\n\n${info.notes}`;
}

// Unique name: avoids any older scope/local binding shadowing the lookup.
function getDosingInfoFromTopLevel(activeIngredient) {
  const info =
    dosingData[activeIngredient] ||
    (typeof csvDosing !== "undefined" ? csvDosing[activeIngredient] : null);
  if (!info) return "Dosing information not available.";
  return `${info.dosing}\n\n${info.notes}`;
}

let medications = []; // Will store loaded medications

// Function to load medication data
function loadMedicationData() {
  medications = medicationData;

  // Update placeholder after loading
  document.getElementById("search-input").placeholder =
    "medication name or active ingredient";

  // Show initial state
  const resultsList = document.getElementById("results-list");
  resultsList.innerHTML = `
        <div class="no-results fade-in">
            <i class="fas fa-info-circle"></i>
            <p>Type at least 2 characters to search</p>
            <p style="font-size:0.9rem; margin-top:10px;">Try: olanzapine, lithium</p>
        </div>
    `;
}

// Function to get dosing information for an active ingredient
function getDosingInfo(activeIngredient) {
  const info = dosingData[activeIngredient];
  if (!info) return "Dosing information not available.";

  return `${info.dosing}\n\n${info.notes}`;
}

// Function to show medication details
function showMedicationDetails(medName) {
  const medication = medications.find((med) => med.name === medName);
  if (!medication) return;

  // Hide search section and search results, show detail page
  document.querySelector(".search-section").classList.add("hidden");
  document.querySelector(".results-container").classList.add("hidden");
  document.getElementById("medication-detail").classList.remove("hidden");

  // Populate detail page
  document.getElementById("detail-med-name").textContent = medication.name;
    document.getElementById("detail-active").textContent = medication.active;
    document.getElementById("detail-category").textContent = medication.category;
    document.getElementById("detail-package").textContent = medication.package;
    document.getElementById("detail-half-life").textContent = medication.halfLife;
    document.getElementById("detail-roF").textContent = medication.roF || "—";

  const availabilityEl = document.getElementById("detail-availability");
  availabilityEl.textContent = medication.available
    ? "Available"
    : "Not Available";
  availabilityEl.className = medication.available
    ? "available-badge"
    : "not-available-badge";

  // Populate dosing information
    const dosingInfo = getDosingInfoFromTopLevel(medication.active);
    const dosingEl = document.getElementById('detail-dosing');
  dosingEl.innerHTML = "";

  if (dosingInfo !== "Dosing information not available.") {
    const [dosing, notes] = dosingInfo.split("\n\n");

    const dosingParagraph = document.createElement("p");
    dosingParagraph.innerHTML = `<strong>Dosage:</strong> ${dosing}`;
    dosingEl.appendChild(dosingParagraph);

    if (notes) {
      const notesParagraph = document.createElement("p");
      notesParagraph.innerHTML = `<strong>Notes:</strong> ${notes}`;
      notesParagraph.style.marginTop = "10px";
      notesParagraph.style.fontStyle = "italic";
      dosingEl.appendChild(notesParagraph);
    }
  } else {
    dosingEl.textContent = dosingInfo;
  }

  // Populate side effects
  const sideEffectsList = document.getElementById("detail-side-effects");
  sideEffectsList.innerHTML = "";
  medication.sideEffects.forEach((effect) => {
    const li = document.createElement("li");
    li.textContent = effect;
    sideEffectsList.appendChild(li);
  });

  // Populate interactions
  const interactionsList = document.getElementById("detail-interactions");
  interactionsList.innerHTML = "";
  medication.interactions.forEach((interaction) => {
    const li = document.createElement("li");
    li.textContent = interaction;
    interactionsList.appendChild(li);
  });

  // Populate monitor
  const monitorList = document.getElementById("detail-monitor");
  monitorList.innerHTML = "";
  medication.monitor.forEach((item) => {
    const li = document.createElement("li");
    li.textContent = item;
    monitorList.appendChild(li);
  });

  // Populate important investigations
  const investigationsList = document.getElementById("detail-investigations");
  investigationsList.innerHTML = "";
  medication.importantInvestigations.forEach((item) => {
    const li = document.createElement("li");
    li.textContent = item;
    investigationsList.appendChild(li);
  });
}

// Function to go back to search results
function goBackToSearch() {
  document.getElementById("medication-detail").classList.add("hidden");
  document.querySelector(".search-section").classList.remove("hidden");
  document.querySelector(".results-container").classList.remove("hidden");
}

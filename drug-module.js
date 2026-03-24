    // ══════════════════════════════════════════════════════════════
    // DRUG CLASSIFICATION MODULE
    // Mirrors Medical Glossary architecture exactly.
    // ══════════════════════════════════════════════════════════════

    var DRUG_NAV = [
        { cls:'Autonomic Nervous System Drugs', icon:'⚡',
          subs:['Cholinergic Drugs','Anticholinergic Drugs','Ganglionic Drugs','Adrenergic Drugs','Alpha Adrenergic Blocking Drugs','Beta Adrenergic Blocking Drugs','Topical Drugs for Glaucoma'],
          related:['Cardiovascular Drugs','CNS Drugs','Drugs for Respiratory Disorders'],
          detail: {
            'Cholinergic Drugs': {
              subtitle: 'Cholinomimetic, Parasympathomimetic',
              notes: '* Insecticides   &#163; Nerve gases for chemical warfare',
              rootChildren: [
                { label:'Cholinergic agonists', style:'cat', children:[
                  { label:'Choline esters', style:'sub', drugs:['Acetylcholine','Methacholine','Carbachol','Bethanechol'] },
                  { label:'Alkaloids', style:'sub', drugs:['Muscarine','Pilocarpine','Arecoline'] }
                ]},
                { label:'Anticholinesterases', style:'cat', children:[
                  { label:'Reversible', style:'cat', children:[
                    { label:'Carbamates', style:'sub', drugs:['Physostigmine (Eserine)','Neostigmine','Pyridostigmine','Edrophonium','Rivastigmine','Donepezil','Galantamine'] },
                    { label:'Acridine', style:'sub', drugs:['Tacrine'] }
                  ]},
                  { label:'Irreversible', style:'cat', children:[
                    { label:'Carbamates', style:'sub', drugs:['Carbaryl* (Sevin)','Propoxur* (Baygon)'] },
                    { label:'Organophosphates', style:'sub', drugs:['Dyflos (DFP)','Echothiophate','Malathion*','Diazinon* (TIK-20)','Tabun &#163;','Sarin &#163;','Soman &#163;'] }
                  ]}
                ]}
              ]
            },
            'Anticholinergic Drugs': {
              subtitle: 'Muscarinic antagonists, Atropinic drugs, Parasympatholytics',
              rootChildren: [
                { label:'Natural alkaloids', style:'cat', drugs:['Atropine','Hyoscine (Scopolamine)'] },
                { label:'Semisynthetic derivatives', style:'cat', drugs:['Atropine methonitrate','Homatropine','Hyoscine butyl bromide','Ipratropium bromide','Tiotropium bromide'] },
                { label:'Synthetic compounds', style:'cat', children:[
                  { label:'Mydriatics', style:'sub', drugs:['Cyclopentolate','Tropicamide'] },
                  { label:'Vasicoselective', style:'sub', drugs:['Oxybutynin','Flavoxate','Tolterodine'] },
                  { label:'Antiparkinsonian', style:'sub', drugs:['Trihexyphenidyl','Procyclidine','Biperiden'] },
                  { label:'Antisecretory-antispasmodics', style:'sub', children:[
                    { label:'Quaternary comps.', style:'sub', drugs:['Propantheline','Oxyphenonium','Clidinium','Pipenzolate methyl bromide','Isopropamide','Glycopyrrolate'] },
                    { label:'Tertiary amines', style:'sub', drugs:['Dicyclomine','Valethamate','Pirenzepine'] }
                  ]}
                ]}
              ]
            },
            'Ganglionic Drugs': {
              rootChildren: [
                { label:'Ganglionic Stimulants', style:'cat', children:[
                  { label:'Selective nicotinic agonists', style:'sub', drugs:['Nicotine (small dose)','Lobeline','Dimethyl phenyl piperazinium (DMPP)','Tetramethyl ammonium (TMA)','Varenicline'] },
                  { label:'Nonselective/muscarinic agonists', style:'sub', drugs:['Acetylcholine','Carbachol','Pilocarpine','Anticholinesterases','MCN 343-A'] }
                ]},
                { label:'Ganglionic Blocking Agents', style:'cat', children:[
                  { label:'Competitive blockers', style:'sub', children:[
                    { label:'Quaternary ammonium comps.', style:'sub', drugs:['Hexamethonium','Pentolinium'] },
                    { label:'Amines', style:'sub', drugs:['Mecamylamine','Pempidine'] },
                    { label:'Monosulfonium comp.', style:'sub', drugs:['Trimethaphan-camforsulfonate'] }
                  ]},
                  { label:'Persistent depolarizing blockers', style:'sub', drugs:['Nicotine (large dose)','Anticholinesterases (large dose)'] }
                ]}
              ]
            },
            'Adrenergic Drugs': {
              subtitle: 'Sympathomimetics',
              rootChildren: [
                { label:'Pressor agents', style:'cat', drugs:['Noradrenaline (Norepinephrine)','Ephedrine','Dopamine','Phenylephrine','Methoxamine','Mephentermine'] },
                { label:'Bronchodilators', style:'cat', drugs:['Isoprenaline','Salbutamol (Albuterol)','Terbutaline','Salmeterol','Formoterol','Bambuterol'] },
                { label:'CNS stimulants', style:'cat', drugs:['Amphetamine','Dexamphetamine','Methamphetamine','Methylphenidate'] },
                { label:'Uterine relaxants', style:'cat', drugs:['Ritodrine','Isoxsuprine','Salbutamol','Terbutaline'] },
                { label:'Cardiac stimulants', style:'cat', drugs:['Adrenaline','Isoprenaline','Dobutamine'] },
                { label:'Nasal decongestants', style:'cat', drugs:['Xylometazoline','Oxymetazoline','Naphazoline','Phenylephrine','Phenylpropanolamine','Pseudoephedrine'] },
                { label:'Anorectics', style:'cat', drugs:['Amphetamine','Fenfluramine','Dexfenfluramine','Sibutramine'] }
              ]
            },
            'Alpha Adrenergic Blocking Drugs': {
              rootChildren: [
                { label:'Non equilibrium type', style:'cat', children:[
                  { label:'&#946;-haloalkylamine', style:'sub', drugs:['Phenoxybenzamine'] }
                ]},
                { label:'Equilibrium type (Competitive antagonists)', style:'cat', children:[
                  { label:'Non selective', style:'sub', children:[
                    { label:'Ergot alkaloids', style:'sub', drugs:['Ergotamine','Ergotoxine'] },
                    { label:'Imidazoline', style:'sub', drugs:['Phentolamine'] },
                    { label:'Miscellaneous', style:'sub', drugs:['Chlorpromazine'] }
                  ]},
                  { label:'&#945;&#8321; Selective', style:'sub', drugs:['Prazosin','Terazosin','Doxazosin','Alfuzosin','Tamsulosin'] },
                  { label:'&#945;&#8322; Selective', style:'sub', drugs:['Yohimbine'] }
                ]},
                { label:'Hydrogenated ergot alkaloids', style:'cat', drugs:['Dihydroergotamine (DHE)','Dihydroergotoxine (Codergocrine)'] }
              ]
            },
            'Beta Adrenergic Blocking Drugs': {
              rootChildren: [
                { label:'Non selective (&#946;&#8321; + &#946;&#8322;)', style:'cat', children:[
                  { label:'Without ISA*', style:'sub', drugs:['Propranolol','Sotalol','Timolol'] },
                  { label:'With ISA*', style:'sub', drugs:['Pindolol'] },
                  { label:'With &#945; blocking property', style:'sub', drugs:['Labetalol','Carvedilol'] }
                ]},
                { label:'Cardioselective (&#946;&#8321;)', style:'cat', drugs:['Metoprolol','Atenolol','Acebutolol','Bisoprolol','Esmolol','Betaxolol','Celiprolol','Nebivolol'] },
                { label:'Generationwise Classification', style:'cat', children:[
                  { label:'First generation (Older, nonselective)', style:'sub', drugs:['Propranolol','Timolol','Sotalol','Pindolol'] },
                  { label:'Second generation (&#946;&#8321; or Cardioselective)', style:'sub', drugs:['Metoprolol','Atenolol','Acebutolol','Bisoprolol','Esmolol'] },
                  { label:'Third generation (With &#945; blocking and/or vasodilator property)', style:'sub', drugs:['Labetalol','Carvedilol','Celiprolol','Nebivolol','Betaxolol'] }
                ]},
                { label:'Note', style:'sub', drugs:['*ISA: Intrinsic sympathomimetic activity'] }
              ]
            },
            'Topical Drugs for Glaucoma': {
              rootChildren: [
                { label:'&#946;-Adrenergic blockers', style:'cat', drugs:['Timolol','Betaxolol','Levobunolol','Carteolol'] },
                { label:'&#945;-Adrenergic agonists', style:'cat', drugs:['Dipivefrine','Apraclonidine','Brimonidine'] },
                { label:'Prostaglandin analogues', style:'cat', drugs:['Latanoprost','Travoprost','Bimatoprost'] },
                { label:'Carbonic anhydrase inhibitors', style:'cat', drugs:['Dorzolamide','Brinzolamide'] },
                { label:'Miotics', style:'cat', drugs:['Pilocarpine','Physostigmine','Echothiophate'] }
              ]
            }
          }
        },
        { cls:'Antibacterial Drugs', icon:'🦠',
          subs:['Aminoglycosides','Aminocyclitol Antibiotics','Antileprotic Drugs','Antitubercular Drugs','Carbapenems','Cephalosporins','Chloramphenicol','Glycopeptide Antibiotics','Lincosamide Antibiotics','Macrolide Antibiotics','Monobactams','Oxazolidinones','Penicillins','Polypeptide Antibiotics','Quinolone Antimicrobials','Sulfonamides','Tetracyclines','Urinary Antiseptics'],
          related:['Antifungal, Antiviral & Antiprotozoal Drugs','Gastrointestinal Drugs'],
          detail: {

            'Penicillins': {
              rootChildren: [
                { label:'Natural penicillin', style:'sub', drugs:['Benzyl penicillin (Penicillin G)'] },
                { label:'Semisynthetic penicillins', style:'cat', children:[
                  { label:'Acid-resistant alternative to penicillin G', style:'sub', drugs:['Phenoxymethyl penicillin (Penicillin V)'] },
                  { label:'Penicillinase resistant penicillins', style:'sub', drugs:['Methicillin','Cloxacillin','Dicloxacillin'] },
                  { label:'Amino-penicillins', style:'sub', drugs:['Ampicillin','Bacampicillin','Amoxicillin'] },
                  { label:'Ureido-penicillins', style:'sub', drugs:['Piperacillin','Mezlocillin'] },
                  { label:'Carboxy-penicillin', style:'sub', drugs:['Carbenicillin'] }
                ]},
                { label:'&#946;-lactamase inhibitors', style:'sub', drugs:['Clavulanic acid','Sulbactam','Tazobactam'] }
              ]
            },

            'Sulfonamides': {
              rootChildren: [
                { label:'Short acting', style:'sub', drugs:['Sulfadiazine'] },
                { label:'Intermediate acting', style:'sub', drugs:['Sulfamethoxazole'] },
                { label:'Long acting', style:'sub', drugs:['Sulfadoxine','Sulfamethopyrazine'] },
                { label:'Special purpose', style:'sub', drugs:['Sulfacetamide sod.','Sulfasalazine','Silver sulfadiazine','Mafenide'] }
              ]
            },

            'Quinolone Antimicrobials': {
              rootChildren: [
                { label:'Nonfluorinated quinolone', style:'sub', drugs:['Nalidixic acid'] },
                { label:'Fluoroquinolones', style:'cat', children:[
                  { label:'First generation', style:'sub', drugs:['Norfloxacin','Ciprofloxacin','Ofloxacin','Pefloxacin'] },
                  { label:'Second generation', style:'sub', drugs:['Levofloxacin','Moxifloxacin','Gemifloxacin','Prulifloxacin','Lomefloxacin','Sparfloxacin'] }
                ]}
              ]
            },

            'Antitubercular Drugs': {
              notes: '&#9656; Alternative Classification (WHO Groups):\nGroup I  — First line oral drugs: Isoniazid, Rifampin, Pyrazinamide, Ethambutol\nGroup II — Injectable drugs: Streptomycin, Kanamycin, Amikacin, Capreomycin\nGroup III — Fluoroquinolones: Ofloxacin, Levofloxacin, Moxifloxacin, Ciprofloxacin\nGroup IV  — Second line oral drugs: Ethionamide, Prothionamide, Cycloserine, Terizidone, Para aminosalicylic acid\nGroup V  — Unclear efficacy drugs: Thiacetazone, Clarithromycin, Clofazimine, Linezolid',
              rootChildren: [
                { label:'First line drugs', style:'sub', drugs:['Isoniazid','Rifampin','Pyrazinamide','Ethambutol','Streptomycin'] },
                { label:'Second line drugs', style:'cat', children:[
                  { label:'Fluoroquinolones', style:'sub', drugs:['Ofloxacin','Levofloxacin','Moxifloxacin','Ciprofloxacin'] },
                  { label:'Other oral drugs', style:'sub', drugs:['Ethionamide','Prothionamide','Cycloserine','Terizidone','Paraaminosalicylic acid (PAS)','Rifabutin','Thiacetazone'] },
                  { label:'Injectable drugs', style:'sub', drugs:['Kanamycin','Amikacin','Capreomycin'] }
                ]}
              ]
            },

            'Antileprotic Drugs': {
              rootChildren: [
                { label:'Sulfone', style:'sub', drugs:['Dapsone'] },
                { label:'Phenazine derivative', style:'sub', drugs:['Clofazimine'] },
                { label:'Antitubercular drugs', style:'sub', drugs:['Rifampin','Ethionamide'] },
                { label:'Other antibiotics', style:'sub', drugs:['Ofloxacin','Moxifloxacin','Minocycline','Clarithromycin'] }
              ]
            },

            'Cephalosporins': {
              rootChildren: [
                { label:'First generation', style:'cat', children:[
                  { label:'Oral', style:'sub', drugs:['Cephalexin','Cefadroxil'] },
                  { label:'Parenteral', style:'sub', drugs:['Cefazolin'] }
                ]},
                { label:'Second generation', style:'cat', children:[
                  { label:'Oral', style:'sub', drugs:['Cefaclor','Cefuroxime axetil','Cefprozil'] },
                  { label:'Parenteral', style:'sub', drugs:['Cefuroxime','Cefoxitin'] }
                ]},
                { label:'Third generation', style:'cat', children:[
                  { label:'Oral', style:'sub', drugs:['Cefixime','Cefpodoxime proxetil','Cefdinir','Ceftibuten','Ceftamet pivoxil'] },
                  { label:'Parenteral', style:'sub', drugs:['Cefotaxime','Ceftriaxone','Ceftizoxime','Ceftazidime','Cefoperazone'] }
                ]},
                { label:'Fourth generation', style:'cat', children:[
                  { label:'Parenteral', style:'sub', drugs:['Cefepime','Cefpirome'] }
                ]}
              ]
            },

            'Aminoglycosides': {
              rootChildren: [
                { label:'Natural', style:'sub', drugs:['Streptomycin','Neomycin','Kanamycin','Tobramycin','Gentamicin'] },
                { label:'Semisynthetic', style:'sub', drugs:['Amikacin','Netilmicin','Sisomicin'] }
              ]
            },

            'Chloramphenicol': {
              rootChildren: [
                { label:'Natural', style:'sub', drugs:['Chloramphenicol'] },
                { label:'Synthetic', style:'sub', drugs:['Thiamphenicol'] }
              ]
            },

            'Polypeptide Antibiotics': {
              rootChildren: [
                { label:'Polymyxins', style:'sub', drugs:['Polymyxin B','Colistin (Polymyxin E)'] },
                { label:'Others', style:'sub', drugs:['Bacitracin','Tyrothricin'] }
              ]
            },

            'Tetracyclines': {
              rootChildren: [
                { label:'Short acting', style:'sub', drugs:['Tetracycline','Oxytetracycline','Chlortetracycline'] },
                { label:'Intermediate acting', style:'sub', drugs:['Demeclocycline','Methacycline'] },
                { label:'Long acting', style:'sub', drugs:['Doxycycline','Minocycline'] },
                { label:'Newer', style:'sub', drugs:['Tigecycline'] }
              ]
            },

            'Urinary Antiseptics': {
              rootChildren: [
                { label:'Nitrofurans', style:'sub', drugs:['Nitrofurantoin','Nitrofurazone'] },
                { label:'Quinolone', style:'sub', drugs:['Nalidixic acid'] },
                { label:'Others', style:'sub', drugs:['Methenamine','Fosfomycin','Trimethoprim'] }
              ]
            },

            'Macrolide Antibiotics': {
              rootChildren: [
                { label:'First generation', style:'sub', drugs:['Erythromycin'] },
                { label:'Second generation', style:'sub', drugs:['Clarithromycin','Azithromycin','Roxithromycin','Dirithromycin'] },
                { label:'Ketolides', style:'sub', drugs:['Telithromycin'] }
              ]
            },

            'Lincosamide Antibiotics': {
              rootChildren: [
                { label:'Natural', style:'sub', drugs:['Lincomycin'] },
                { label:'Semisynthetic', style:'sub', drugs:['Clindamycin'] }
              ]
            },

            'Oxazolidinones': {
              rootChildren: [
                { label:'First generation', style:'sub', drugs:['Linezolid'] },
                { label:'Second generation', style:'sub', drugs:['Tedizolid'] }
              ]
            },

            'Glycopeptide Antibiotics': {
              rootChildren: [
                { label:'Natural', style:'sub', drugs:['Vancomycin','Teicoplanin'] },
                { label:'Semisynthetic', style:'sub', drugs:['Telavancin','Dalbavancin','Oritavancin'] }
              ]
            },

            'Carbapenems': {
              rootChildren: [
                { label:'With dehydropeptidase inhibitor', style:'sub', drugs:['Imipenem + Cilastatin'] },
                { label:'Without inhibitor', style:'sub', drugs:['Meropenem','Ertapenem','Doripenem'] }
              ]
            },

            'Monobactams': {
              rootChildren: [
                { label:'Only member', style:'sub', drugs:['Aztreonam'] }
              ]
            },

            'Aminocyclitol Antibiotics': {
              rootChildren: [
                { label:'Only member', style:'sub', drugs:['Spectinomycin'] }
              ]
            },

          }
        },
        { cls:'Anticancer Drugs', icon:'🎗️',
          subs:['Antineoplastic Drugs'],
          related:['Drugs Affecting Blood','Hormones and Related Drugs'],
          detail: {
            'Antineoplastic Drugs': {
              notes: 'KD Tripathi classification of antineoplastic agents',
              rootChildren: [
                { label:'Alkylating agents', style:'cat', children:[
                  { label:'Nitrogen mustards', style:'sub', drugs:['Mechlorethamine','Cyclophosphamide','Ifosfamide','Melphalan','Chlorambucil'] },
                  { label:'Ethylenimines', style:'sub', drugs:['Thiotepa','Altretamine'] },
                  { label:'Alkyl sulfonates', style:'sub', drugs:['Busulfan'] },
                  { label:'Nitrosoureas', style:'sub', drugs:['Carmustine (BCNU)','Lomustine (CCNU)','Semustine','Streptozocin'] },
                  { label:'Triazenes', style:'sub', drugs:['Dacarbazine (DTIC)','Temozolomide'] },
                  { label:'Platinum compounds', style:'sub', drugs:['Cisplatin','Carboplatin','Oxaliplatin'] }
                ]},
                { label:'Antimetabolites', style:'cat', children:[
                  { label:'Folate antagonists', style:'sub', drugs:['Methotrexate','Pemetrexed'] },
                  { label:'Pyrimidine antagonists', style:'sub', drugs:['5-Fluorouracil','Capecitabine','Cytarabine','Gemcitabine','Floxuridine'] },
                  { label:'Purine antagonists', style:'sub', drugs:['6-Mercaptopurine','6-Thioguanine','Fludarabine','Cladribine','Clofarabine'] }
                ]},
                { label:'Natural products', style:'cat', children:[
                  { label:'Vinca alkaloids', style:'sub', drugs:['Vincristine','Vinblastine','Vinorelbine','Vindesine'] },
                  { label:'Taxanes', style:'sub', drugs:['Paclitaxel','Docetaxel','Cabazitaxel'] },
                  { label:'Epipodophyllotoxins', style:'sub', drugs:['Etoposide','Teniposide'] },
                  { label:'Camptothecin analogues', style:'sub', drugs:['Topotecan','Irinotecan'] },
                  { label:'Antibiotics', style:'sub', drugs:['Doxorubicin','Daunorubicin','Epirubicin','Bleomycin','Mitomycin C','Actinomycin D','Mitoxantrone'] }
                ]},
                { label:'Hormones and antagonists', style:'cat', children:[
                  { label:'Corticosteroids', style:'sub', drugs:['Prednisolone','Dexamethasone'] },
                  { label:'Estrogens', style:'sub', drugs:['Diethylstilbestrol'] },
                  { label:'Antiestrogens', style:'sub', drugs:['Tamoxifen','Toremifene','Fulvestrant'] },
                  { label:'Aromatase inhibitors', style:'sub', drugs:['Anastrozole','Letrozole','Exemestane'] },
                  { label:'Progestins', style:'sub', drugs:['Medroxyprogesterone acetate','Megestrol acetate'] },
                  { label:'Androgens', style:'sub', drugs:['Testosterone','Fluoxymesterone'] },
                  { label:'Antiandrogens', style:'sub', drugs:['Flutamide','Bicalutamide','Enzalutamide'] },
                  { label:'GnRH analogues', style:'sub', drugs:['Leuprolide','Goserelin','Buserelin'] }
                ]},
                { label:'Targeted therapy / Biological agents', style:'cat', children:[
                  { label:'Tyrosine kinase inhibitors', style:'sub', drugs:['Imatinib','Gefitinib','Erlotinib','Sunitinib','Sorafenib','Lapatinib'] },
                  { label:'Monoclonal antibodies', style:'sub', drugs:['Rituximab','Trastuzumab','Cetuximab','Bevacizumab','Alemtuzumab'] },
                  { label:'mTOR inhibitors', style:'sub', drugs:['Sirolimus','Temsirolimus','Everolimus'] },
                  { label:'Proteasome inhibitors', style:'sub', drugs:['Bortezomib','Carfilzomib'] },
                  { label:'VEGF inhibitors', style:'sub', drugs:['Bevacizumab','Ramucirumab'] }
                ]},
                { label:'Miscellaneous', style:'cat', drugs:['Hydroxyurea','Asparaginase','Mitotane','Tretinoin (ATRA)','Arsenic trioxide','Thalidomide','Lenalidomide'] }
              ]
            }
          }
        },

        { cls:'Antifungal, Antiviral & Antiprotozoal Drugs', icon:'🧫',
          subs:['Antiamoebic Drugs','Anthelmintic Drugs','Antifungal Drugs','Antimalarial Drugs','Antiretroviral Drugs','Antiviral Drugs (Non-retroviral)','Drugs for Giardiasis','Drugs for Leishmaniasis','Drugs for Trichomoniasis'],
          related:['Antibacterial Drugs','Miscellaneous Drugs'],
          detail: {
            'Antifungal Drugs': {
              rootChildren: [
                { label:'Polyene antibiotics', style:'sub', drugs:['Amphotericin B','Nystatin','Hamycin'] },
                { label:'Azoles', style:'cat', children:[
                  { label:'Imidazoles (topical)', style:'sub', drugs:['Clotrimazole','Miconazole','Econazole','Ketoconazole'] },
                  { label:'Triazoles (systemic)', style:'sub', drugs:['Fluconazole','Itraconazole','Voriconazole','Posaconazole'] }
                ]},
                { label:'Echinocandins', style:'sub', drugs:['Caspofungin','Micafungin','Anidulafungin'] },
                { label:'Allylamines', style:'sub', drugs:['Terbinafine','Naftifine'] },
                { label:'Pyrimidine analogue', style:'sub', drugs:['Flucytosine (5-FC)'] },
                { label:'Miscellaneous', style:'sub', drugs:['Griseofulvin','Ciclopirox','Tolnaftate','Undecylenic acid'] }
              ]
            },
            'Antimalarial Drugs': {
              notes: 'Classification based on stage of parasite and clinical use',
              rootChildren: [
                { label:'Blood schizonticides', style:'cat', children:[
                  { label:'4-Aminoquinolines', style:'sub', drugs:['Chloroquine','Amodiaquine'] },
                  { label:'Aryl amino alcohols', style:'sub', drugs:['Quinine','Quinidine','Mefloquine','Halofantrine','Lumefantrine'] },
                  { label:'Sesquiterpene lactones', style:'sub', drugs:['Artemisinin','Artesunate','Artemether','Arteether'] },
                  { label:'Antifolates', style:'sub', drugs:['Pyrimethamine','Proguanil','Trimethoprim'] },
                  { label:'Antibiotics', style:'sub', drugs:['Doxycycline','Tetracycline','Clindamycin'] },
                  { label:'Naphthoquinone', style:'sub', drugs:['Atovaquone'] }
                ]},
                { label:'Tissue schizonticides (exoerythrocytic)', style:'cat', children:[
                  { label:'For causal prophylaxis / radical cure', style:'sub', drugs:['Primaquine','Tafenoquine'] },
                  { label:'Suppressive prophylaxis', style:'sub', drugs:['Proguanil','Pyrimethamine'] }
                ]},
                { label:'Gametocytocides', style:'sub', drugs:['Primaquine','Artemisinin derivatives'] },
                { label:'Sporontocides', style:'sub', drugs:['Primaquine','Proguanil'] }
              ]
            },
            'Antiretroviral Drugs': {
              notes: 'WHO/NACO recommended ART combinations used in clinical practice',
              rootChildren: [
                { label:'Nucleoside/Nucleotide Reverse Transcriptase Inhibitors (NRTIs)', style:'sub', drugs:['Zidovudine (AZT)','Lamivudine (3TC)','Tenofovir (TDF)','Abacavir (ABC)','Emtricitabine (FTC)','Stavudine (d4T)','Didanosine (ddI)'] },
                { label:'Non-nucleoside RTIs (NNRTIs)', style:'sub', drugs:['Nevirapine','Efavirenz','Etravirine','Rilpivirine','Doravirine'] },
                { label:'Protease Inhibitors (PIs)', style:'sub', drugs:['Saquinavir','Ritonavir','Lopinavir','Indinavir','Nelfinavir','Atazanavir','Darunavir','Fosamprenavir'] },
                { label:'Integrase Strand Transfer Inhibitors (INSTIs)', style:'sub', drugs:['Raltegravir','Elvitegravir','Dolutegravir','Bictegravir','Cabotegravir'] },
                { label:'Entry / Fusion Inhibitors', style:'sub', drugs:['Enfuvirtide (T-20)','Maraviroc'] },
                { label:'Pharmacokinetic Enhancers', style:'sub', drugs:['Ritonavir (booster)','Cobicistat'] }
              ]
            },
            'Antiviral Drugs (Non-retroviral)': {
              rootChildren: [
                { label:'Anti-herpes drugs', style:'cat', children:[
                  { label:'Nucleoside analogues', style:'sub', drugs:['Acyclovir','Valacyclovir','Famciclovir','Penciclovir','Ganciclovir','Valganciclovir'] },
                  { label:'Others', style:'sub', drugs:['Foscarnet','Cidofovir','Idoxuridine','Trifluridine'] }
                ]},
                { label:'Anti-influenza drugs', style:'sub', drugs:['Oseltamivir','Zanamivir','Amantadine','Rimantadine','Baloxavir'] },
                { label:'Anti-hepatitis drugs', style:'cat', children:[
                  { label:'Hepatitis B', style:'sub', drugs:['Interferon alfa','Lamivudine','Adefovir','Entecavir','Tenofovir','Telbivudine'] },
                  { label:'Hepatitis C (DAAs)', style:'sub', drugs:['Sofosbuvir','Daclatasvir','Ledipasvir','Velpatasvir','Glecaprevir','Pibrentasvir','Ribavirin'] }
                ]},
                { label:'Broad spectrum antivirals', style:'sub', drugs:['Ribavirin','Interferon alfa','Interferon beta'] }
              ]
            },
            'Antiamoebic Drugs': {
              rootChildren: [
                { label:'Luminal amoebicides', style:'sub', drugs:['Diloxanide furoate','Iodoquinol','Paromomycin'] },
                { label:'Tissue amoebicides', style:'sub', drugs:['Metronidazole','Tinidazole','Secnidazole','Ornidazole','Emetine','Dehydroemetine','Chloroquine'] },
                { label:'Mixed (luminal + tissue)', style:'sub', drugs:['Metronidazole','Tinidazole'] }
              ]
            },
            'Anthelmintic Drugs': {
              rootChildren: [
                { label:'Benzimidazoles', style:'sub', drugs:['Mebendazole','Albendazole','Thiabendazole','Fenbendazole'] },
                { label:'Macrocyclic lactones', style:'sub', drugs:['Ivermectin','Selamectin'] },
                { label:'Tetrahydropyrimidines', style:'sub', drugs:['Pyrantel pamoate','Oxantel'] },
                { label:'Piperazines', style:'sub', drugs:['Piperazine citrate','Diethylcarbamazine (DEC)'] },
                { label:'Salicylanilides', style:'sub', drugs:['Niclosamide'] },
                { label:'Others', style:'sub', drugs:['Praziquantel','Oxamniquine','Bithionol','Levamisole'] }
              ]
            },
            'Drugs for Giardiasis': {
              rootChildren: [
                { label:'First line', style:'sub', drugs:['Metronidazole','Tinidazole','Secnidazole'] },
                { label:'Alternatives', style:'sub', drugs:['Nitazoxanide','Albendazole','Furazolidone','Paromomycin','Quinacrine'] }
              ]
            },
            'Drugs for Leishmaniasis': {
              rootChildren: [
                { label:'Antimonials', style:'sub', drugs:['Sodium stibogluconate','Meglumine antimoniate'] },
                { label:'Second line', style:'sub', drugs:['Amphotericin B (liposomal)','Miltefosine','Paromomycin','Pentamidine'] }
              ]
            },
            'Drugs for Trichomoniasis': {
              rootChildren: [
                { label:'Nitroimidazoles', style:'sub', drugs:['Metronidazole','Tinidazole','Secnidazole','Ornidazole'] }
              ]
            }
          }
        },

        { cls:'Autacoids and Related Drugs', icon:'⚗️',
          subs:['5-Hydroxytryptamine (5-HT) Antagonists','Antirheumatoid Drugs','Drugs for Gout','Drugs for Migraine','H1 Antagonists','Histaminergic Agonists','NSAIDs / Antipyretic Analgesics','Prostaglandins'],
          related:['Autonomic Nervous System Drugs','Drugs for Respiratory Disorders','Cardiovascular Drugs'],
          detail: {
            'NSAIDs / Antipyretic Analgesics': {
              subtitle: 'Non-steroidal anti-inflammatory drugs',
              rootChildren: [
                { label:'Nonselective COX inhibitors', style:'cat', children:[
                  { label:'Salicylates', style:'sub', drugs:['Aspirin','Sodium salicylate','Diflunisal','Salicylamide'] },
                  { label:'Propionic acid derivatives', style:'sub', drugs:['Ibuprofen','Naproxen','Ketoprofen','Flurbiprofen','Oxaprozin'] },
                  { label:'Acetic acid derivatives', style:'sub', drugs:['Indomethacin','Sulindac','Etodolac','Ketorolac','Diclofenac','Aceclofenac'] },
                  { label:'Oxicams', style:'sub', drugs:['Piroxicam','Tenoxicam','Meloxicam (preferential)','Lornoxicam'] },
                  { label:'Fenamates', style:'sub', drugs:['Mefenamic acid','Meclofenamic acid'] },
                  { label:'Pyrazolone derivatives', style:'sub', drugs:['Phenylbutazone','Oxyphenbutazone'] }
                ]},
                { label:'Preferential COX-2 inhibitors', style:'sub', drugs:['Nimesulide','Meloxicam','Nabumetone','Etodolac'] },
                { label:'Selective COX-2 inhibitors (Coxibs)', style:'sub', drugs:['Celecoxib','Rofecoxib (withdrawn)','Valdecoxib (withdrawn)','Etoricoxib','Parecoxib','Lumiracoxib'] },
                { label:'Analgesic-antipyretics (weak anti-inflammatory)', style:'sub', drugs:['Paracetamol (Acetaminophen)','Metamizol (Dipyrone)','Nefopam'] }
              ]
            },
            'H1 Antagonists': {
              subtitle: 'Antihistamines',
              rootChildren: [
                { label:'First generation (Sedating)', style:'cat', children:[
                  { label:'Ethanolamines', style:'sub', drugs:['Diphenhydramine','Dimenhydrinate','Clemastine'] },
                  { label:'Ethylenediamines', style:'sub', drugs:['Pyrilamine','Tripelennamine'] },
                  { label:'Alkylamines', style:'sub', drugs:['Chlorpheniramine','Brompheniramine','Triprolidine'] },
                  { label:'Piperazines', style:'sub', drugs:['Cyclizine','Meclizine','Hydroxyzine'] },
                  { label:'Phenothiazines', style:'sub', drugs:['Promethazine','Trimeprazine'] },
                  { label:'Piperidines', style:'sub', drugs:['Cyproheptadine','Ketotifen'] }
                ]},
                { label:'Second generation (Non-sedating)', style:'sub', drugs:['Terfenadine (withdrawn)','Astemizole (withdrawn)','Loratadine','Desloratadine','Cetirizine','Levocetirizine','Fexofenadine','Azelastine','Mizolastine','Bilastine'] }
              ]
            },
            'Histaminergic Agonists': {
              rootChildren: [
                { label:'H1 agonists', style:'sub', drugs:['Histamine (diagnostic)','2-Methylhistamine'] },
                { label:'H2 agonists', style:'sub', drugs:['Dimaprit','Impromidine'] },
                { label:'H3 agonists', style:'sub', drugs:['R-&#945;-Methylhistamine','Imetit'] }
              ]
            },
            '5-Hydroxytryptamine (5-HT) Antagonists': {
              rootChildren: [
                { label:'5-HT2 antagonists', style:'sub', drugs:['Cyproheptadine','Ketanserin','Risperidone','Clozapine'] },
                { label:'5-HT3 antagonists (Setrons)', style:'sub', drugs:['Ondansetron','Granisetron','Tropisetron','Dolasetron','Palonosetron'] },
                { label:'5-HT4 partial agonist/antagonist', style:'sub', drugs:['Metoclopramide','Tegaserod'] }
              ]
            },
            'Drugs for Migraine': {
              rootChildren: [
                { label:'Acute / abortive treatment', style:'cat', children:[
                  { label:'Triptans (5-HT1B/1D agonists)', style:'sub', drugs:['Sumatriptan','Zolmitriptan','Naratriptan','Rizatriptan','Almotriptan','Frovatriptan','Eletriptan'] },
                  { label:'Ergot alkaloids', style:'sub', drugs:['Ergotamine tartrate','Dihydroergotamine (DHE)'] },
                  { label:'Analgesics / NSAIDs', style:'sub', drugs:['Aspirin','Ibuprofen','Naproxen','Paracetamol','Ketorolac'] },
                  { label:'Antiemetics (adjuncts)', style:'sub', drugs:['Metoclopramide','Domperidone','Prochlorperazine'] }
                ]},
                { label:'Prophylaxis', style:'cat', children:[
                  { label:'Beta blockers', style:'sub', drugs:['Propranolol','Metoprolol','Timolol','Atenolol'] },
                  { label:'Tricyclic antidepressants', style:'sub', drugs:['Amitriptyline'] },
                  { label:'Antiepileptics', style:'sub', drugs:['Valproate','Topiramate'] },
                  { label:'Calcium channel blockers', style:'sub', drugs:['Flunarizine','Verapamil'] },
                  { label:'CGRP antagonists', style:'sub', drugs:['Erenumab','Fremanezumab','Galcanezumab'] }
                ]}
              ]
            },
            'Drugs for Gout': {
              rootChildren: [
                { label:'Acute gout treatment', style:'cat', children:[
                  { label:'NSAIDs', style:'sub', drugs:['Indomethacin','Naproxen','Etoricoxib'] },
                  { label:'Colchicine', style:'sub', drugs:['Colchicine'] },
                  { label:'Corticosteroids', style:'sub', drugs:['Prednisolone','Triamcinolone (intraarticular)'] }
                ]},
                { label:'Chronic gout / hyperuricaemia', style:'cat', children:[
                  { label:'Uricosuric agents', style:'sub', drugs:['Probenecid','Sulfinpyrazone','Benzbromarone'] },
                  { label:'Xanthine oxidase inhibitors', style:'sub', drugs:['Allopurinol','Febuxostat'] },
                  { label:'Uricase', style:'sub', drugs:['Rasburicase','Pegloticase'] }
                ]}
              ]
            },
            'Antirheumatoid Drugs': {
              subtitle: 'DMARDs — Disease Modifying Antirheumatic Drugs',
              rootChildren: [
                { label:'Conventional synthetic DMARDs', style:'sub', drugs:['Methotrexate','Hydroxychloroquine','Sulfasalazine','Leflunomide','Gold salts','D-Penicillamine','Azathioprine','Cyclosporine'] },
                { label:'Biological DMARDs', style:'cat', children:[
                  { label:'Anti-TNF agents', style:'sub', drugs:['Infliximab','Etanercept','Adalimumab','Certolizumab','Golimumab'] },
                  { label:'IL-1 antagonist', style:'sub', drugs:['Anakinra'] },
                  { label:'IL-6 antagonist', style:'sub', drugs:['Tocilizumab','Sarilumab'] },
                  { label:'B-cell depleter', style:'sub', drugs:['Rituximab'] },
                  { label:'T-cell co-stimulation blocker', style:'sub', drugs:['Abatacept'] }
                ]},
                { label:'Targeted synthetic DMARDs (JAK inhibitors)', style:'sub', drugs:['Tofacitinib','Baricitinib','Upadacitinib'] }
              ]
            },
            'Prostaglandins': {
              rootChildren: [
                { label:'Uterine stimulants', style:'sub', drugs:['PGE2 (Dinoprostone)','PGF2&#945; (Carboprost)','Misoprostol'] },
                { label:'Gastric cytoprotection', style:'sub', drugs:['Misoprostol'] },
                { label:'Antiulcer', style:'sub', drugs:['Misoprostol','Enprostil'] },
                { label:'Antihypertensives / Vasodilators', style:'sub', drugs:['PGE1 (Alprostadil)','PGI2 (Epoprostenol)','Iloprost','Treprostinil'] },
                { label:'Glaucoma', style:'sub', drugs:['Latanoprost','Travoprost','Bimatoprost','Tafluprost'] }
              ]
            }
          }
        },

        { cls:'Cardiovascular Drugs', icon:'❤️',
          subs:['Antiarrhythmic Drugs','Antianginal Drugs','Antihypertensive Drugs','Drugs for Congestive Heart Failure','Drugs for Peripheral Vascular Diseases'],
          related:['Autonomic Nervous System Drugs','Drugs Acting on Kidney','Drugs Affecting Blood'],
          detail: {
            'Antiarrhythmic Drugs': {
              subtitle: 'Vaughan Williams Classification',
              rootChildren: [
                { label:'Class I — Sodium channel blockers', style:'cat', children:[
                  { label:'Class IA (Moderate block, ↑APD)', style:'sub', drugs:['Quinidine','Procainamide','Disopyramide'] },
                  { label:'Class IB (Weak block, ↓APD)', style:'sub', drugs:['Lidocaine','Mexiletine','Phenytoin','Tocainide'] },
                  { label:'Class IC (Strong block, no APD change)', style:'sub', drugs:['Flecainide','Propafenone','Encainide','Moricizine'] }
                ]},
                { label:'Class II — Beta blockers', style:'sub', drugs:['Propranolol','Metoprolol','Atenolol','Esmolol','Acebutolol','Sotalol (also III)'] },
                { label:'Class III — K+ channel blockers (↑APD)', style:'sub', drugs:['Amiodarone','Dronedarone','Sotalol','Ibutilide','Dofetilide','Bretylium'] },
                { label:'Class IV — Calcium channel blockers', style:'sub', drugs:['Verapamil','Diltiazem'] },
                { label:'Others / Unclassified', style:'sub', drugs:['Digoxin','Adenosine','Atropine','Magnesium sulfate'] }
              ]
            },
            'Antianginal Drugs': {
              rootChildren: [
                { label:'Organic nitrates', style:'cat', children:[
                  { label:'Short acting', style:'sub', drugs:['Glyceryl trinitrate (GTN)','Isosorbide dinitrate (sublingual)'] },
                  { label:'Long acting', style:'sub', drugs:['Isosorbide mononitrate','Isosorbide dinitrate (oral)','Pentaerythritol tetranitrate'] },
                  { label:'Transdermal / topical', style:'sub', drugs:['GTN patch','GTN ointment'] }
                ]},
                { label:'Beta blockers', style:'sub', drugs:['Propranolol','Metoprolol','Atenolol','Bisoprolol','Carvedilol'] },
                { label:'Calcium channel blockers', style:'cat', children:[
                  { label:'Dihydropyridines', style:'sub', drugs:['Amlodipine','Nifedipine','Felodipine','Nicardipine'] },
                  { label:'Non-dihydropyridines', style:'sub', drugs:['Verapamil','Diltiazem'] }
                ]},
                { label:'Other antianginals', style:'sub', drugs:['Ranolazine','Nicorandil','Ivabradine','Trimetazidine','Molsidomine'] }
              ]
            },
            'Antihypertensive Drugs': {
              rootChildren: [
                { label:'Diuretics', style:'cat', children:[
                  { label:'Thiazides', style:'sub', drugs:['Hydrochlorothiazide','Chlorthalidone','Indapamide'] },
                  { label:'Loop diuretics', style:'sub', drugs:['Furosemide','Torsemide'] },
                  { label:'K+-sparing', style:'sub', drugs:['Spironolactone','Eplerenone','Amiloride'] }
                ]},
                { label:'ACE Inhibitors', style:'sub', drugs:['Captopril','Enalapril','Lisinopril','Ramipril','Perindopril','Trandolapril','Fosinopril','Quinapril'] },
                { label:'Angiotensin Receptor Blockers (ARBs)', style:'sub', drugs:['Losartan','Valsartan','Irbesartan','Candesartan','Telmisartan','Olmesartan','Azilsartan'] },
                { label:'Calcium channel blockers', style:'cat', children:[
                  { label:'Dihydropyridines', style:'sub', drugs:['Amlodipine','Nifedipine','Felodipine','Lercanidipine','Cilnidipine'] },
                  { label:'Non-dihydropyridines', style:'sub', drugs:['Verapamil','Diltiazem'] }
                ]},
                { label:'Beta blockers', style:'sub', drugs:['Atenolol','Metoprolol','Bisoprolol','Nebivolol','Carvedilol','Labetalol'] },
                { label:'Alpha-1 blockers', style:'sub', drugs:['Prazosin','Doxazosin','Terazosin'] },
                { label:'Central sympatholytics', style:'sub', drugs:['Methyldopa','Clonidine','Moxonidine','Rilmenidine'] },
                { label:'Direct vasodilators', style:'sub', drugs:['Hydralazine','Minoxidil','Diazoxide','Sodium nitroprusside'] },
                { label:'ARNI (ARB + Neprilysin inhibitor)', style:'sub', drugs:['Sacubitril + Valsartan (Entresto)'] }
              ]
            },
            'Drugs for Congestive Heart Failure': {
              rootChildren: [
                { label:'Cardiac glycosides', style:'sub', drugs:['Digoxin','Digitoxin','Ouabain'] },
                { label:'Diuretics', style:'sub', drugs:['Furosemide','Spironolactone','Eplerenone','Hydrochlorothiazide','Torsemide'] },
                { label:'ACE inhibitors', style:'sub', drugs:['Enalapril','Lisinopril','Captopril','Ramipril'] },
                { label:'ARBs', style:'sub', drugs:['Valsartan','Candesartan','Losartan'] },
                { label:'ARNI', style:'sub', drugs:['Sacubitril + Valsartan'] },
                { label:'Beta blockers', style:'sub', drugs:['Carvedilol','Metoprolol succinate','Bisoprolol'] },
                { label:'Aldosterone antagonists', style:'sub', drugs:['Spironolactone','Eplerenone'] },
                { label:'SGLT2 inhibitors', style:'sub', drugs:['Dapagliflozin','Empagliflozin'] },
                { label:'Ivabradine', style:'sub', drugs:['Ivabradine'] },
                { label:'Inotropes (acute HF)', style:'sub', drugs:['Dobutamine','Dopamine','Milrinone','Levosimendan'] }
              ]
            },
            'Drugs for Peripheral Vascular Diseases': {
              rootChildren: [
                { label:'Vasodilators', style:'cat', children:[
                  { label:'Alpha blockers', style:'sub', drugs:['Prazosin','Phentolamine'] },
                  { label:'Calcium channel blockers', style:'sub', drugs:['Nifedipine','Amlodipine','Diltiazem'] },
                  { label:'Direct vasodilators', style:'sub', drugs:['Papaverine','Isoxsuprine','Buflomedil'] }
                ]},
                { label:'Antiplatelet agents', style:'sub', drugs:['Aspirin','Clopidogrel','Cilostazol','Ticlopidine'] },
                { label:'Hemorheological agents', style:'sub', drugs:['Pentoxifylline'] },
                { label:'Prostaglandins', style:'sub', drugs:['Alprostadil (PGE1)','Iloprost','Epoprostenol'] }
              ]
            }
          }
        },

        { cls:'CNS Drugs', icon:'🧠',
          subs:['Antianxiety Drugs','Antidepressants','Antiepileptic Drugs','Antiparkinsonian Drugs','Antipsychotic Drugs','CNS Stimulants','Cognition Enhancers','Drugs for Mania and Bipolar Disorder','General Anaesthetics','Hallucinogens','Opioid Analgesics and Antagonists','Preanaesthetic Medication Drugs','Sedative-Hypnotic Drugs'],
          related:['Autonomic Nervous System Drugs','Peripheral Nervous System Drugs','Autacoids and Related Drugs'],
          detail: {
            'Sedative-Hypnotic Drugs': {
              rootChildren: [
                { label:'Benzodiazepines', style:'cat', children:[
                  { label:'Long acting', style:'sub', drugs:['Diazepam','Chlordiazepoxide','Flurazepam','Nitrazepam','Clonazepam'] },
                  { label:'Intermediate acting', style:'sub', drugs:['Oxazepam','Lorazepam','Temazepam','Alprazolam'] },
                  { label:'Short acting', style:'sub', drugs:['Triazolam','Midazolam'] }
                ]},
                { label:'Z-drugs (Non-BZD hypnotics)', style:'sub', drugs:['Zolpidem','Zaleplon','Zopiclone','Eszopiclone'] },
                { label:'Barbiturates', style:'cat', children:[
                  { label:'Long acting', style:'sub', drugs:['Phenobarbitone'] },
                  { label:'Intermediate acting', style:'sub', drugs:['Amylobarbitone','Butobarbitone'] },
                  { label:'Short acting', style:'sub', drugs:['Pentobarbitone','Secobarbitone'] },
                  { label:'Ultra-short acting (IV anaesthetic)', style:'sub', drugs:['Thiopentone sodium'] }
                ]},
                { label:'Melatonin receptor agonists', style:'sub', drugs:['Ramelteon','Melatonin','Tasimelteon'] },
                { label:'Orexin receptor antagonists', style:'sub', drugs:['Suvorexant','Lemborexant'] },
                { label:'Older agents', style:'sub', drugs:['Chloral hydrate','Paraldehyde','Meprobamate','Buspirone (non-sedating)'] }
              ]
            },
            'Antianxiety Drugs': {
              rootChildren: [
                { label:'Benzodiazepines', style:'sub', drugs:['Diazepam','Alprazolam','Lorazepam','Clonazepam','Chlordiazepoxide','Oxazepam'] },
                { label:'Azapirones', style:'sub', drugs:['Buspirone','Gepirone','Tandospirone'] },
                { label:'SSRIs / SNRIs (first-line)', style:'sub', drugs:['Escitalopram','Paroxetine','Sertraline','Venlafaxine','Duloxetine'] },
                { label:'Beta blockers (situational anxiety)', style:'sub', drugs:['Propranolol'] },
                { label:'Antihistamines', style:'sub', drugs:['Hydroxyzine'] },
                { label:'Pregabalin / Gabapentin', style:'sub', drugs:['Pregabalin','Gabapentin'] }
              ]
            },
            'Antidepressants': {
              rootChildren: [
                { label:'Tricyclic antidepressants (TCAs)', style:'cat', children:[
                  { label:'Tertiary amines', style:'sub', drugs:['Imipramine','Amitriptyline','Clomipramine','Doxepin','Trimipramine'] },
                  { label:'Secondary amines', style:'sub', drugs:['Desipramine','Nortriptyline','Protriptyline'] }
                ]},
                { label:'SSRIs', style:'sub', drugs:['Fluoxetine','Sertraline','Paroxetine','Fluvoxamine','Citalopram','Escitalopram'] },
                { label:'SNRIs', style:'sub', drugs:['Venlafaxine','Desvenlafaxine','Duloxetine','Levomilnacipran'] },
                { label:'MAO Inhibitors (MAOIs)', style:'cat', children:[
                  { label:'Irreversible non-selective', style:'sub', drugs:['Phenelzine','Tranylcypromine','Isocarboxazid'] },
                  { label:'Reversible MAO-A (RIMAs)', style:'sub', drugs:['Moclobemide'] }
                ]},
                { label:'Atypical antidepressants', style:'sub', drugs:['Bupropion','Mirtazapine','Trazodone','Nefazodone','Vortioxetine','Vilazodone','Agomelatine'] },
                { label:'NaSSA', style:'sub', drugs:['Mirtazapine'] },
                { label:'Tetracyclics', style:'sub', drugs:['Maprotiline','Amoxapine','Mianserin'] }
              ]
            },
            'Antipsychotic Drugs': {
              subtitle: 'Neuroleptics / Major Tranquilisers',
              rootChildren: [
                { label:'Typical antipsychotics (First generation)', style:'cat', children:[
                  { label:'Phenothiazines', style:'cat', children:[
                    { label:'Aliphatic', style:'sub', drugs:['Chlorpromazine','Triflupromazine'] },
                    { label:'Piperidine', style:'sub', drugs:['Thioridazine','Mesoridazine'] },
                    { label:'Piperazine', style:'sub', drugs:['Trifluoperazine','Fluphenazine','Perphenazine','Prochlorperazine'] }
                  ]},
                  { label:'Butyrophenones', style:'sub', drugs:['Haloperidol','Droperidol','Trifluperidol'] },
                  { label:'Thioxanthenes', style:'sub', drugs:['Chlorprothixene','Thiothixene'] },
                  { label:'Diphenylbutylpiperidines', style:'sub', drugs:['Pimozide','Fluspirilene'] },
                  { label:'Others', style:'sub', drugs:['Loxapine','Molindone'] }
                ]},
                { label:'Atypical antipsychotics (Second generation)', style:'cat', children:[
                  { label:'Dibenzodiazepines', style:'sub', drugs:['Clozapine','Quetiapine','Olanzapine'] },
                  { label:'Benzisoxazoles', style:'sub', drugs:['Risperidone','Paliperidone','Ziprasidone','Iloperidone'] },
                  { label:'Quinolinones', style:'sub', drugs:['Aripiprazole','Brexpiprazole','Cariprazine'] },
                  { label:'Others', style:'sub', drugs:['Amisulpride','Sertindole','Asenapine','Lurasidone'] }
                ]}
              ]
            },
            'Antiepileptic Drugs': {
              rootChildren: [
                { label:'Hydantoins', style:'sub', drugs:['Phenytoin','Fosphenytoin','Mephenytoin'] },
                { label:'Barbiturates', style:'sub', drugs:['Phenobarbitone','Primidone'] },
                { label:'Iminostilbenes', style:'sub', drugs:['Carbamazepine','Oxcarbazepine','Eslicarbazepine'] },
                { label:'Succinimides', style:'sub', drugs:['Ethosuximide','Methsuximide'] },
                { label:'Valproate', style:'sub', drugs:['Sodium valproate','Valproic acid','Divalproex'] },
                { label:'Benzodiazepines', style:'sub', drugs:['Clonazepam','Diazepam','Lorazepam','Clobazam','Nitrazepam'] },
                { label:'Newer AEDs', style:'sub', drugs:['Lamotrigine','Gabapentin','Pregabalin','Levetiracetam','Topiramate','Tiagabine','Vigabatrin','Felbamate','Zonisamide','Lacosamide','Perampanel','Brivaracetam'] }
              ]
            },
            'Antiparkinsonian Drugs': {
              rootChildren: [
                { label:'Dopaminergic agents', style:'cat', children:[
                  { label:'Dopamine precursor', style:'sub', drugs:['Levodopa','Levodopa + Carbidopa','Levodopa + Benserazide'] },
                  { label:'Dopamine agonists', style:'cat', children:[
                    { label:'Ergot derivatives', style:'sub', drugs:['Bromocriptine','Cabergoline','Pergolide','Lisuride'] },
                    { label:'Non-ergot', style:'sub', drugs:['Pramipexole','Ropinirole','Rotigotine','Apomorphine','Piribedil'] }
                  ]},
                  { label:'MAO-B inhibitors', style:'sub', drugs:['Selegiline (Deprenyl)','Rasagiline','Safinamide'] },
                  { label:'COMT inhibitors', style:'sub', drugs:['Entacapone','Tolcapone','Opicapone'] }
                ]},
                { label:'Anticholinergic agents', style:'sub', drugs:['Trihexyphenidyl (Benzhexol)','Procyclidine','Biperiden','Orphenadrine'] },
                { label:'NMDA antagonist', style:'sub', drugs:['Amantadine'] }
              ]
            },
            'General Anaesthetics': {
              rootChildren: [
                { label:'Inhalational anaesthetics', style:'cat', children:[
                  { label:'Volatile liquids', style:'sub', drugs:['Halothane','Isoflurane','Enflurane','Sevoflurane','Desflurane','Diethyl ether','Chloroform'] },
                  { label:'Gases', style:'sub', drugs:['Nitrous oxide','Cyclopropane (obsolete)'] }
                ]},
                { label:'Intravenous anaesthetics', style:'cat', children:[
                  { label:'Barbiturates', style:'sub', drugs:['Thiopentone sodium','Methohexitone'] },
                  { label:'Benzodiazepines', style:'sub', drugs:['Midazolam','Diazepam'] },
                  { label:'Opioids', style:'sub', drugs:['Fentanyl','Alfentanil','Sufentanil','Remifentanil'] },
                  { label:'Others', style:'sub', drugs:['Propofol','Ketamine','Etomidate','Dexmedetomidine'] }
                ]}
              ]
            },
            'Opioid Analgesics and Antagonists': {
              rootChildren: [
                { label:'Strong agonists', style:'sub', drugs:['Morphine','Heroin (Diamorphine)','Pethidine (Meperidine)','Fentanyl','Alfentanil','Sufentanil','Remifentanil','Methadone','Levorphanol'] },
                { label:'Mild to moderate agonists', style:'sub', drugs:['Codeine','Tramadol','Dihydrocodeine','Propoxyphene','Oxycodone','Hydrocodone'] },
                { label:'Mixed agonist-antagonists', style:'sub', drugs:['Pentazocine','Nalbuphine','Butorphanol','Buprenorphine (partial agonist)'] },
                { label:'Antagonists', style:'sub', drugs:['Naloxone','Naltrexone','Nalmefene','Methylnaltrexone','Alvimopan'] }
              ]
            },
            'Preanaesthetic Medication Drugs': {
              rootChildren: [
                { label:'Sedatives / Anxiolytics', style:'sub', drugs:['Diazepam','Midazolam','Lorazepam','Promethazine'] },
                { label:'Opioid analgesics', style:'sub', drugs:['Morphine','Pethidine','Fentanyl'] },
                { label:'Anticholinergics', style:'sub', drugs:['Atropine','Glycopyrrolate','Hyoscine (Scopolamine)'] },
                { label:'Antiemetics', style:'sub', drugs:['Metoclopramide','Ondansetron','Domperidone','Promethazine'] },
                { label:'H2 blockers (aspiration prophylaxis)', style:'sub', drugs:['Ranitidine','Famotidine','Cimetidine'] },
                { label:'Antacids', style:'sub', drugs:['Sodium citrate','Magnesium trisilicate'] }
              ]
            },
            'CNS Stimulants': {
              rootChildren: [
                { label:'Amphetamines', style:'sub', drugs:['Amphetamine','Dextroamphetamine','Methamphetamine','Methylphenidate','Pemoline'] },
                { label:'Xanthines', style:'sub', drugs:['Caffeine','Theophylline','Aminophylline'] },
                { label:'Analeptics', style:'sub', drugs:['Doxapram','Nikethamide','Pentylenetetrazol','Bemegride'] },
                { label:'Modafinil group', style:'sub', drugs:['Modafinil','Armodafinil'] }
              ]
            },
            'Cognition Enhancers': {
              subtitle: 'Nootropics / Anti-dementia drugs',
              rootChildren: [
                { label:'Cholinesterase inhibitors', style:'sub', drugs:['Donepezil','Rivastigmine','Galantamine','Tacrine (withdrawn)'] },
                { label:'NMDA antagonist', style:'sub', drugs:['Memantine'] },
                { label:'Nootropics', style:'sub', drugs:['Piracetam','Aniracetam','Oxiracetam','Pramiracetam'] },
                { label:'Others', style:'sub', drugs:['Nicergoline','Vinpocetine','Ginkgo biloba extract','Selegiline'] }
              ]
            },
            'Drugs for Mania and Bipolar Disorder': {
              rootChildren: [
                { label:'Mood stabilisers', style:'sub', drugs:['Lithium carbonate','Lithium citrate'] },
                { label:'Antiepileptics (mood stabilisers)', style:'sub', drugs:['Valproate','Carbamazepine','Lamotrigine','Oxcarbazepine'] },
                { label:'Atypical antipsychotics', style:'sub', drugs:['Olanzapine','Quetiapine','Risperidone','Aripiprazole','Asenapine','Ziprasidone'] },
                { label:'Adjuncts (acute mania)', style:'sub', drugs:['Benzodiazepines (Lorazepam, Clonazepam)','Haloperidol'] }
              ]
            },
            'Hallucinogens': {
              notes: 'Drugs of abuse — listed for pharmacological knowledge only',
              rootChildren: [
                { label:'Indolealkylamines', style:'sub', drugs:['LSD (Lysergic acid diethylamide)','Psilocybin','DMT (Dimethyltryptamine)'] },
                { label:'Phenethylamines', style:'sub', drugs:['Mescaline','MDMA (Ecstasy)','DOM','MDA'] },
                { label:'Dissociative agents', style:'sub', drugs:['Phencyclidine (PCP)','Ketamine'] },
                { label:'Anticholinergic hallucinogens', style:'sub', drugs:['Atropine (high dose)','Scopolamine','Belladonna alkaloids'] },
                { label:'Cannabis group', style:'sub', drugs:['THC (Tetrahydrocannabinol)','Nabilone','Dronabinol'] }
              ]
            }
          }
        },

        { cls:'Drugs Acting on Kidney', icon:'🫘',
          subs:['Antidiuretics','Diuretics'],
          related:['Cardiovascular Drugs','Hormones and Related Drugs','Drugs Affecting Blood'],
          detail: {
            'Diuretics': {
              rootChildren: [
                { label:'High ceiling / Loop diuretics', style:'sub', drugs:['Furosemide','Ethacrynic acid','Bumetanide','Torsemide','Piretanide'] },
                { label:'Thiazides and related', style:'cat', children:[
                  { label:'Thiazides', style:'sub', drugs:['Hydrochlorothiazide','Benzthiazide','Cyclothiazide','Methylclothiazide'] },
                  { label:'Thiazide-like', style:'sub', drugs:['Chlorthalidone','Metolazone','Indapamide','Xipamide'] }
                ]},
                { label:'Potassium-sparing diuretics', style:'cat', children:[
                  { label:'Aldosterone antagonists', style:'sub', drugs:['Spironolactone','Eplerenone','Canrenone'] },
                  { label:'Na+ channel blockers', style:'sub', drugs:['Triamterene','Amiloride'] }
                ]},
                { label:'Carbonic anhydrase inhibitors', style:'sub', drugs:['Acetazolamide','Methazolamide','Dorzolamide','Brinzolamide'] },
                { label:'Osmotic diuretics', style:'sub', drugs:['Mannitol','Isosorbide','Urea','Glycerol'] },
                { label:'SGLT2 inhibitors (glucose-lowering + diuretic)', style:'sub', drugs:['Dapagliflozin','Empagliflozin','Canagliflozin','Ertugliflozin'] }
              ]
            },
            'Antidiuretics': {
              rootChildren: [
                { label:'Vasopressin (ADH) and analogues', style:'sub', drugs:['Vasopressin (ADH)','Desmopressin (DDAVP)','Lypressin','Terlipressin'] },
                { label:'Vasopressin receptor antagonists (Vaptans)', style:'sub', drugs:['Tolvaptan','Conivaptan','Satavaptan'] },
                { label:'Thiazides (paradoxical in DI)', style:'sub', drugs:['Hydrochlorothiazide','Chlorthalidone'] },
                { label:'NSAIDs (adjunct)', style:'sub', drugs:['Indomethacin'] },
                { label:'Chlorpropamide (enhances ADH action)', style:'sub', drugs:['Chlorpropamide'] }
              ]
            }
          }
        },

        { cls:'Drugs Affecting Blood', icon:'🩸',
          subs:['Anticoagulants','Antifibrinolytics','Antiplatelet Drugs','Coagulants','Fibrinolytics','Haematinics','Hypolipidaemic Drugs','Plasma Expanders'],
          related:['Cardiovascular Drugs','Anticancer Drugs','Drugs Acting on Kidney'],
          detail: {
            'Anticoagulants': {
              rootChildren: [
                { label:'Parenteral anticoagulants', style:'cat', children:[
                  { label:'Unfractionated heparin (UFH)', style:'sub', drugs:['Heparin sodium','Heparin calcium'] },
                  { label:'Low molecular weight heparins (LMWH)', style:'sub', drugs:['Enoxaparin','Dalteparin','Nadroparin','Tinzaparin','Reviparin'] },
                  { label:'Fondaparinux', style:'sub', drugs:['Fondaparinux (Factor Xa inhibitor)'] },
                  { label:'Direct thrombin inhibitors (IV)', style:'sub', drugs:['Argatroban','Bivalirudin','Desirudin','Lepirudin'] }
                ]},
                { label:'Oral anticoagulants', style:'cat', children:[
                  { label:'Coumarin derivatives (Vitamin K antagonists)', style:'sub', drugs:['Warfarin','Acenocoumarol','Phenprocoumon'] },
                  { label:'Direct oral anticoagulants (DOACs)', style:'cat', children:[
                    { label:'Direct thrombin inhibitors (DTIs)', style:'sub', drugs:['Dabigatran'] },
                    { label:'Factor Xa inhibitors', style:'sub', drugs:['Rivaroxaban','Apixaban','Edoxaban','Betrixaban'] }
                  ]}
                ]}
              ]
            },
            'Antiplatelet Drugs': {
              rootChildren: [
                { label:'COX inhibitors', style:'sub', drugs:['Aspirin'] },
                { label:'ADP receptor (P2Y12) antagonists', style:'cat', children:[
                  { label:'Thienopyridines (prodrugs)', style:'sub', drugs:['Clopidogrel','Ticlopidine','Prasugrel'] },
                  { label:'Direct P2Y12 blockers', style:'sub', drugs:['Ticagrelor','Cangrelor'] }
                ]},
                { label:'GPIIb/IIIa antagonists', style:'sub', drugs:['Abciximab','Tirofiban','Eptifibatide'] },
                { label:'PDE inhibitors', style:'sub', drugs:['Dipyridamole','Cilostazol'] },
                { label:'Thromboxane receptor antagonist', style:'sub', drugs:['Terutroban'] },
                { label:'PAR-1 antagonist', style:'sub', drugs:['Vorapaxar'] }
              ]
            },
            'Fibrinolytics': {
              rootChildren: [
                { label:'First generation', style:'sub', drugs:['Streptokinase','Urokinase'] },
                { label:'Second generation (tissue plasminogen activators)', style:'sub', drugs:['Alteplase (t-PA)'] },
                { label:'Third generation (modified t-PA)', style:'sub', drugs:['Reteplase','Tenecteplase','Lanoteplase'] },
                { label:'Other', style:'sub', drugs:['Anistreplase (APSAC)'] }
              ]
            },
            'Antifibrinolytics': {
              rootChildren: [
                { label:'Lysine analogues', style:'sub', drugs:['Tranexamic acid','Epsilon-aminocaproic acid (EACA)'] },
                { label:'Serine protease inhibitor', style:'sub', drugs:['Aprotinin'] }
              ]
            },
            'Coagulants': {
              rootChildren: [
                { label:'Systemic coagulants', style:'sub', drugs:['Vitamin K1 (Phytomenadione)','Vitamin K3 (Menadione)','Fresh frozen plasma','Prothrombin complex concentrate'] },
                { label:'Local haemostatics', style:'sub', drugs:['Thrombin','Fibrin sealant','Gelatin sponge','Oxidised cellulose','Aluminium chloride'] },
                { label:'Clotting factor concentrates', style:'sub', drugs:['Factor VIII (for haemophilia A)','Factor IX (for haemophilia B)','Factor VIIa (Eptacog alfa)'] }
              ]
            },
            'Haematinics': {
              rootChildren: [
                { label:'Iron preparations', style:'cat', children:[
                  { label:'Oral', style:'sub', drugs:['Ferrous sulphate','Ferrous gluconate','Ferrous fumarate','Ferric ammonium citrate','Iron polymaltose'] },
                  { label:'Parenteral', style:'sub', drugs:['Iron dextran','Iron sorbitol','Ferric carboxymaltose','Ferumoxytol','Iron sucrose'] }
                ]},
                { label:'Vitamins for erythropoiesis', style:'sub', drugs:['Folic acid','Folinic acid (Leucovorin)','Cyanocobalamin (Vit B12)','Hydroxocobalamin'] },
                { label:'Erythropoiesis-stimulating agents (ESAs)', style:'sub', drugs:['Erythropoietin (EPO)','Darbepoetin alfa','Epoetin alfa','Methoxy polyethylene glycol-epoetin beta'] }
              ]
            },
            'Hypolipidaemic Drugs': {
              rootChildren: [
                { label:'Statins (HMG-CoA reductase inhibitors)', style:'sub', drugs:['Lovastatin','Simvastatin','Pravastatin','Fluvastatin','Atorvastatin','Rosuvastatin','Pitavastatin'] },
                { label:'Bile acid sequestrants', style:'sub', drugs:['Cholestyramine','Colestipol','Colesevelam'] },
                { label:'Fibrates', style:'sub', drugs:['Gemfibrozil','Fenofibrate','Bezafibrate','Clofibrate','Ciprofibrate'] },
                { label:'Nicotinic acid and derivatives', style:'sub', drugs:['Nicotinic acid (Niacin)','Acipimox'] },
                { label:'Cholesterol absorption inhibitor', style:'sub', drugs:['Ezetimibe'] },
                { label:'PCSK9 inhibitors', style:'sub', drugs:['Alirocumab','Evolocumab','Inclisiran'] },
                { label:'Omega-3 fatty acids', style:'sub', drugs:['Omega-3-acid ethyl esters','Icosapent ethyl'] }
              ]
            },
            'Plasma Expanders': {
              rootChildren: [
                { label:'Crystalloids', style:'sub', drugs:['Normal saline (0.9% NaCl)','Ringer\'s lactate','Hartmann\'s solution','Dextrose solutions'] },
                { label:'Colloids', style:'cat', children:[
                  { label:'Natural', style:'sub', drugs:['Human albumin','Fresh frozen plasma','Whole blood'] },
                  { label:'Synthetic', style:'sub', drugs:['Dextran 40','Dextran 70','Gelatin (Haemaccel, Gelofusine)','Hydroxyethyl starch (HES)'] }
                ]}
              ]
            }
          }
        },

        { cls:'Drugs for Respiratory Disorders', icon:'🫁',
          subs:['Drugs for Bronchial Asthma','Drugs for Cough'],
          related:['Autonomic Nervous System Drugs','Autacoids and Related Drugs'],
          detail: {
            'Drugs for Bronchial Asthma': {
              rootChildren: [
                { label:'Bronchodilators', style:'cat', children:[
                  { label:'&#946;2 agonists', style:'cat', children:[
                    { label:'Short-acting (SABA)', style:'sub', drugs:['Salbutamol (Albuterol)','Terbutaline','Levosalbutamol','Fenoterol'] },
                    { label:'Long-acting (LABA)', style:'sub', drugs:['Salmeterol','Formoterol','Bambuterol'] },
                    { label:'Ultra-long-acting', style:'sub', drugs:['Indacaterol','Olodaterol','Vilanterol'] }
                  ]},
                  { label:'Methylxanthines', style:'sub', drugs:['Theophylline','Aminophylline','Doxofylline','Choline theophyllinate'] },
                  { label:'Anticholinergics', style:'cat', children:[
                    { label:'Short-acting (SAMA)', style:'sub', drugs:['Ipratropium bromide'] },
                    { label:'Long-acting (LAMA)', style:'sub', drugs:['Tiotropium','Aclidinium','Glycopyrronium','Umeclidinium'] }
                  ]}
                ]},
                { label:'Anti-inflammatory agents', style:'cat', children:[
                  { label:'Inhaled corticosteroids (ICS)', style:'sub', drugs:['Beclomethasone','Budesonide','Fluticasone','Mometasone','Ciclesonide','Flunisolide'] },
                  { label:'Systemic corticosteroids', style:'sub', drugs:['Prednisolone','Methylprednisolone','Hydrocortisone (IV)','Dexamethasone'] },
                  { label:'Mast cell stabilisers', style:'sub', drugs:['Sodium cromoglycate (Cromolyn)','Nedocromil'] },
                  { label:'Leukotriene antagonists', style:'sub', drugs:['Montelukast','Zafirlukast','Pranlukast'] },
                  { label:'5-Lipoxygenase inhibitor', style:'sub', drugs:['Zileuton'] }
                ]},
                { label:'Biological agents (severe asthma)', style:'sub', drugs:['Omalizumab (anti-IgE)','Mepolizumab (anti-IL-5)','Reslizumab','Benralizumab','Dupilumab (anti-IL-4/13)','Tezepelumab'] }
              ]
            },
            'Drugs for Cough': {
              rootChildren: [
                { label:'Antitussives (cough suppressants)', style:'cat', children:[
                  { label:'Centrally acting — opioid', style:'sub', drugs:['Codeine','Pholcodine','Dextromethorphan','Hydrocodone'] },
                  { label:'Centrally acting — non-opioid', style:'sub', drugs:['Noscapine','Benzonatate'] }
                ]},
                { label:'Expectorants', style:'sub', drugs:['Guaifenesin (Glycerol guaiacolate)','Potassium iodide','Ammonium chloride','Bromhexine','Ambroxol','Acetylcysteine','Carbocisteine'] },
                { label:'Mucolytics', style:'sub', drugs:['Acetylcysteine','Ambroxol','Bromhexine','Carbocisteine','Erdosteine','Dornase alfa'] },
                { label:'Antihistamines (sedating)', style:'sub', drugs:['Chlorpheniramine','Diphenhydramine','Promethazine'] },
                { label:'Decongestants', style:'sub', drugs:['Pseudoephedrine','Phenylephrine','Xylometazoline'] }
              ]
            }
          }
        },

        { cls:'Gastrointestinal Drugs', icon:'🫃',
          subs:['Antiemetics','Drugs for Diarrhoea','Drugs for Peptic Ulcer','Laxatives'],
          related:['Autonomic Nervous System Drugs','Hormones and Related Drugs'],
          detail: {
            'Drugs for Peptic Ulcer': {
              rootChildren: [
                { label:'Drugs reducing gastric acid secretion', style:'cat', children:[
                  { label:'H2 receptor antagonists', style:'sub', drugs:['Cimetidine','Ranitidine','Famotidine','Nizatidine','Roxatidine'] },
                  { label:'Proton pump inhibitors (PPIs)', style:'sub', drugs:['Omeprazole','Lansoprazole','Pantoprazole','Rabeprazole','Esomeprazole','Dexlansoprazole'] },
                  { label:'Potassium-competitive acid blockers (P-CABs)', style:'sub', drugs:['Vonoprazan','Tegoprazan'] },
                  { label:'Anticholinergics', style:'sub', drugs:['Pirenzepine','Propantheline','Dicyclomine'] }
                ]},
                { label:'Antacids', style:'cat', children:[
                  { label:'Systemic', style:'sub', drugs:['Sodium bicarbonate','Sodium citrate'] },
                  { label:'Non-systemic', style:'sub', drugs:['Aluminium hydroxide','Magnesium hydroxide (Milk of Magnesia)','Magnesium trisilicate','Calcium carbonate','Hydrotalcite','Alginate preparations'] }
                ]},
                { label:'Mucosal protective agents (Cytoprotectives)', style:'sub', drugs:['Sucralfate','Colloidal bismuth subcitrate (CBS)','Bismuth subsalicylate','Carbenoxolone','Misoprostol'] },
                { label:'Anti-H. pylori regimens', style:'cat', children:[
                  { label:'Triple therapy', style:'sub', drugs:['PPI + Clarithromycin + Amoxicillin','PPI + Clarithromycin + Metronidazole'] },
                  { label:'Quadruple therapy', style:'sub', drugs:['PPI + Bismuth + Tetracycline + Metronidazole'] }
                ]}
              ]
            },
            'Antiemetics': {
              rootChildren: [
                { label:'5-HT3 antagonists (Setrons)', style:'sub', drugs:['Ondansetron','Granisetron','Palonosetron','Tropisetron','Dolasetron'] },
                { label:'Dopamine D2 antagonists', style:'sub', drugs:['Metoclopramide','Domperidone','Prochlorperazine','Chlorpromazine','Haloperidol'] },
                { label:'NK1 receptor antagonists', style:'sub', drugs:['Aprepitant','Fosaprepitant','Netupitant','Rolapitant'] },
                { label:'Antihistamines (H1 antagonists)', style:'sub', drugs:['Promethazine','Cyclizine','Meclizine','Dimenhydrinate','Cinnarizine'] },
                { label:'Anticholinergics', style:'sub', drugs:['Hyoscine (Scopolamine)'] },
                { label:'Cannabinoids', style:'sub', drugs:['Dronabinol (THC)','Nabilone'] },
                { label:'Corticosteroids (adjunct)', style:'sub', drugs:['Dexamethasone','Methylprednisolone'] },
                { label:'Others', style:'sub', drugs:['Ginger','Pyridoxine (B6)','Trimethobenzamide'] }
              ]
            },
            'Laxatives': {
              rootChildren: [
                { label:'Bulk forming', style:'sub', drugs:['Ispaghula (Psyllium)','Methylcellulose','Sterculia','Bran'] },
                { label:'Osmotic laxatives', style:'cat', children:[
                  { label:'Saline purgatives', style:'sub', drugs:['Magnesium sulphate','Magnesium hydroxide','Sodium sulphate','Magnesium citrate'] },
                  { label:'Poorly absorbed sugars/alcohols', style:'sub', drugs:['Lactulose','Sorbitol','Mannitol','Glycerine'] },
                  { label:'Macrogols (PEG)', style:'sub', drugs:['Macrogol 3350','Polyethylene glycol'] }
                ]},
                { label:'Stimulant / irritant laxatives', style:'cat', children:[
                  { label:'Diphenylmethanes', style:'sub', drugs:['Bisacodyl','Sodium picosulphate'] },
                  { label:'Anthraquinones', style:'sub', drugs:['Senna','Cascara sagrada','Aloe','Rhubarb'] },
                  { label:'Ricinoleic acid', style:'sub', drugs:['Castor oil'] }
                ]},
                { label:'Stool softeners / Lubricants', style:'sub', drugs:['Docusate sodium (DSS)','Liquid paraffin (mineral oil)','Glycerine suppository'] },
                { label:'5-HT4 agonists (prokinetics)', style:'sub', drugs:['Prucalopride','Tegaserod','Mosapride'] },
                { label:'Chloride channel activators', style:'sub', drugs:['Lubiprostone','Linaclotide'] }
              ]
            },
            'Drugs for Diarrhoea': {
              rootChildren: [
                { label:'Oral rehydration (ORS)', style:'sub', drugs:['WHO-ORS (Na+, K+, Cl−, glucose, citrate)'] },
                { label:'Antimotility agents', style:'sub', drugs:['Loperamide','Diphenoxylate + Atropine','Codeine'] },
                { label:'Adsorbents', style:'sub', drugs:['Kaolin + Pectin','Activated charcoal','Attapulgite','Bismuth subsalicylate'] },
                { label:'Antisecretory agents', style:'sub', drugs:['Racecadotril (Enkephalinase inhibitor)','Bismuth subsalicylate'] },
                { label:'Bulk forming', style:'sub', drugs:['Ispaghula','Methylcellulose'] },
                { label:'Probiotics', style:'sub', drugs:['Lactobacillus','Saccharomyces boulardii','Bifidobacterium'] },
                { label:'Zinc supplementation', style:'sub', drugs:['Zinc sulphate (paediatric diarrhoea)'] }
              ]
            }
          }
        },

        { cls:'Hormones and Related Drugs', icon:'🔬',
          subs:['Androgens and Related Drugs','Anterior Pituitary Hormones','Corticosteroids','Drugs Altering Anterior Pituitary Hormone Secretion','Drugs for Erectile Dysfunction','Estrogens and Related Drugs','Hormonal Contraceptives','Insulins','Oral Antidiabetic Drugs','Progestins','Thyroid Hormones','Thyroid Inhibitors','Topical Steroids','Uterine Relaxants','Uterine Stimulants'],
          related:['Drugs Acting on Kidney','Cardiovascular Drugs','Drugs Affecting Blood'],
          detail: {
            'Insulins': {
              rootChildren: [
                { label:'Ultra-short acting (Rapid-acting analogues)', style:'sub', drugs:['Insulin lispro','Insulin aspart','Insulin glulisine','Faster-acting insulin aspart'] },
                { label:'Short acting (Regular insulin)', style:'sub', drugs:['Soluble insulin (Regular)','Neutral insulin'] },
                { label:'Intermediate acting', style:'sub', drugs:['Isophane insulin (NPH)','Insulin zinc suspension (Lente)'] },
                { label:'Long acting (Basal analogues)', style:'sub', drugs:['Insulin glargine U100','Insulin glargine U300','Insulin detemir','Insulin degludec'] },
                { label:'Premixed insulins', style:'sub', drugs:['Biphasic insulin aspart 30/70','Biphasic insulin lispro 25/75','Biphasic isophane 30/70'] }
              ]
            },
            'Oral Antidiabetic Drugs': {
              rootChildren: [
                { label:'Insulin secretagogues', style:'cat', children:[
                  { label:'Sulfonylureas', style:'cat', children:[
                    { label:'First generation', style:'sub', drugs:['Tolbutamide','Chlorpropamide','Tolazamide','Acetohexamide'] },
                    { label:'Second generation', style:'sub', drugs:['Glibenclamide (Glyburide)','Glipizide','Gliclazide','Glimepiride','Gliquidone'] }
                  ]},
                  { label:'Meglitinides / Glinides', style:'sub', drugs:['Repaglinide','Nateglinide','Mitiglinide'] }
                ]},
                { label:'Insulin sensitisers', style:'cat', children:[
                  { label:'Biguanides', style:'sub', drugs:['Metformin','Phenformin (withdrawn)','Buformin'] },
                  { label:'Thiazolidinediones (Glitazones)', style:'sub', drugs:['Pioglitazone','Rosiglitazone','Troglitazone (withdrawn)'] }
                ]},
                { label:'Alpha-glucosidase inhibitors', style:'sub', drugs:['Acarbose','Miglitol','Voglibose'] },
                { label:'DPP-4 inhibitors (Gliptins)', style:'sub', drugs:['Sitagliptin','Vildagliptin','Saxagliptin','Alogliptin','Teneligliptin','Linagliptin','Trelagliptin'] },
                { label:'GLP-1 receptor agonists', style:'sub', drugs:['Exenatide','Liraglutide','Dulaglutide','Semaglutide','Albiglutide','Lixisenatide'] },
                { label:'SGLT2 inhibitors (Gliflozins)', style:'sub', drugs:['Dapagliflozin','Empagliflozin','Canagliflozin','Ertugliflozin','Ipragliflozin'] },
                { label:'Amylin analogue', style:'sub', drugs:['Pramlintide'] },
                { label:'Bile acid sequestrant', style:'sub', drugs:['Colesevelam'] },
                { label:'Dopamine agonist', style:'sub', drugs:['Bromocriptine (Cycloset)'] }
              ]
            },
            'Corticosteroids': {
              rootChildren: [
                { label:'Glucocorticoids', style:'cat', children:[
                  { label:'Short acting', style:'sub', drugs:['Cortisol (Hydrocortisone)','Cortisone'] },
                  { label:'Intermediate acting', style:'sub', drugs:['Prednisolone','Prednisone','Methylprednisolone','Triamcinolone'] },
                  { label:'Long acting', style:'sub', drugs:['Dexamethasone','Betamethasone','Paramethasone'] }
                ]},
                { label:'Mineralocorticoids', style:'sub', drugs:['Fludrocortisone','Aldosterone','Desoxycorticosterone (DOCA)'] },
                { label:'Topical glucocorticoids (by potency)', style:'cat', children:[
                  { label:'Mild', style:'sub', drugs:['Hydrocortisone 1%','Fluocinolone 0.01%'] },
                  { label:'Moderate', style:'sub', drugs:['Betamethasone valerate 0.025%','Clobetasone butyrate 0.05%','Triamcinolone 0.1%'] },
                  { label:'Potent', style:'sub', drugs:['Betamethasone valerate 0.1%','Betamethasone dipropionate 0.05%','Mometasone furoate','Fluticasone propionate'] },
                  { label:'Very potent', style:'sub', drugs:['Clobetasol propionate 0.05%','Halcinonide','Diflucortolone valerate 0.3%'] }
                ]}
              ]
            },
            'Thyroid Hormones': {
              rootChildren: [
                { label:'Natural', style:'sub', drugs:['Desiccated thyroid (T3 + T4)'] },
                { label:'Synthetic T4', style:'sub', drugs:['Levothyroxine (L-thyroxine)'] },
                { label:'Synthetic T3', style:'sub', drugs:['Liothyronine (L-triiodothyronine)'] },
                { label:'Combined', style:'sub', drugs:['Liotrix (T4 + T3 combination)'] }
              ]
            },
            'Thyroid Inhibitors': {
              rootChildren: [
                { label:'Thionamides', style:'sub', drugs:['Carbimazole','Methimazole','Propylthiouracil (PTU)','Methylthiouracil'] },
                { label:'Iodine and iodides', style:'sub', drugs:['Lugol\'s iodine','Potassium iodide','Sodium iodide'] },
                { label:'Radioactive iodine', style:'sub', drugs:['Radioiodine (131I)'] },
                { label:'Ionic inhibitors (perchlorate)', style:'sub', drugs:['Potassium perchlorate','Potassium thiocyanate'] }
              ]
            },
            'Estrogens and Related Drugs': {
              rootChildren: [
                { label:'Natural estrogens', style:'sub', drugs:['Estradiol (E2)','Estrone (E1)','Estriol (E3)'] },
                { label:'Semisynthetic', style:'sub', drugs:['Ethinylestradiol','Mestranol'] },
                { label:'Synthetic non-steroidal', style:'sub', drugs:['Diethylstilbestrol (DES)','Stilbestrol'] },
                { label:'Selective Estrogen Receptor Modulators (SERMs)', style:'sub', drugs:['Tamoxifen','Raloxifene','Clomiphene','Toremifene','Ospemifene'] },
                { label:'Estrogen antagonist', style:'sub', drugs:['Fulvestrant'] }
              ]
            },
            'Progestins': {
              rootChildren: [
                { label:'Natural', style:'sub', drugs:['Progesterone'] },
                { label:'17&#945;-hydroxyprogesterone derivatives', style:'sub', drugs:['Medroxyprogesterone acetate','Megestrol','Hydroxyprogesterone caproate'] },
                { label:'19-Nortestosterone derivatives', style:'cat', children:[
                  { label:'Estranes', style:'sub', drugs:['Norethisterone (Norethindrone)','Norethindrone acetate','Ethynodiol diacetate','Lynestrenol'] },
                  { label:'Gonanes', style:'sub', drugs:['Norgestrel','Levonorgestrel','Desogestrel','Gestodene','Norgestimate'] }
                ]},
                { label:'Spirolactone derivative', style:'sub', drugs:['Drospirenone'] },
                { label:'Antiprogestins', style:'sub', drugs:['Mifepristone (RU-486)','Ulipristal acetate'] }
              ]
            },
            'Hormonal Contraceptives': {
              rootChildren: [
                { label:'Combined oral contraceptives (COCs)', style:'cat', children:[
                  { label:'Monophasic', style:'sub', drugs:['Ethinylestradiol + Levonorgestrel','Ethinylestradiol + Norethisterone','Ethinylestradiol + Desogestrel','Ethinylestradiol + Drospirenone'] },
                  { label:'Biphasic / Triphasic', style:'sub', drugs:['Ethinylestradiol + Norethisterone (triphasic)','Ethinylestradiol + Levonorgestrel (triphasic)'] }
                ]},
                { label:'Progestin-only pills (POPs / Mini-pills)', style:'sub', drugs:['Norethisterone','Levonorgestrel','Desogestrel','Lynestrenol'] },
                { label:'Injectable contraceptives', style:'sub', drugs:['Depot medroxyprogesterone acetate (DMPA)','Norethisterone enanthate (NET-EN)','Combined monthly injectables'] },
                { label:'Intrauterine devices (Hormonal)', style:'sub', drugs:['LNG-IUS (Mirena) — levonorgestrel 52 mg','LNG-IUS (Jaydess/Kyleena)'] },
                { label:'Subdermal implants', style:'sub', drugs:['Etonogestrel implant (Nexplanon/Implanon)','Levonorgestrel implant (Jadelle)'] },
                { label:'Emergency contraception', style:'sub', drugs:['Levonorgestrel (Plan B, I-pill)','Ulipristal acetate (EllaOne)','Mifepristone (low dose)','Yuzpe regimen (COC high dose)'] },
                { label:'Transdermal', style:'sub', drugs:['Ethinylestradiol + Norelgestromin patch (Evra)'] }
              ]
            },
            'Androgens and Related Drugs': {
              rootChildren: [
                { label:'Natural androgens', style:'sub', drugs:['Testosterone','Dihydrotestosterone (DHT)'] },
                { label:'Testosterone esters (injectable)', style:'sub', drugs:['Testosterone propionate','Testosterone enanthate','Testosterone cypionate','Testosterone undecanoate'] },
                { label:'Synthetic androgens / Anabolic steroids', style:'sub', drugs:['Stanozolol','Nandrolone','Oxandrolone','Oxymetholone','Methandienone'] },
                { label:'Antiandrogens', style:'sub', drugs:['Cyproterone acetate','Flutamide','Bicalutamide','Enzalutamide','Spironolactone','Finasteride','Dutasteride'] }
              ]
            },
            'Anterior Pituitary Hormones': {
              rootChildren: [
                { label:'Growth hormone (GH) and analogues', style:'sub', drugs:['Somatropin (rh-GH)','Somatrem','Mecasermin (IGF-1)'] },
                { label:'GH antagonist', style:'sub', drugs:['Pegvisomant'] },
                { label:'Gonadotrophins', style:'sub', drugs:['FSH (Follitropin alfa/beta)','LH','hCG (Choriogonadotropin)','Menotropins (hMG)'] },
                { label:'Corticotrophin (ACTH)', style:'sub', drugs:['Tetracosactide (Synacthen)'] },
                { label:'TSH', style:'sub', drugs:['Thyrotropin alfa'] },
                { label:'Prolactin inhibitors', style:'sub', drugs:['Bromocriptine','Cabergoline'] }
              ]
            },
            'Drugs Altering Anterior Pituitary Hormone Secretion': {
              rootChildren: [
                { label:'GnRH analogues', style:'cat', children:[
                  { label:'GnRH agonists (continuous → inhibit)', style:'sub', drugs:['Leuprolide','Goserelin','Buserelin','Triptorelin','Nafarelin','Histrelin'] },
                  { label:'GnRH antagonists', style:'sub', drugs:['Cetrorelix','Ganirelix','Degarelix','Relugolix'] }
                ]},
                { label:'Somatostatin analogues (↓GH, TSH)', style:'sub', drugs:['Octreotide','Lanreotide','Pasireotide'] },
                { label:'Dopamine agonists (↓Prolactin)', style:'sub', drugs:['Bromocriptine','Cabergoline','Quinagolide'] }
              ]
            },
            'Drugs for Erectile Dysfunction': {
              rootChildren: [
                { label:'PDE5 inhibitors', style:'sub', drugs:['Sildenafil','Tadalafil','Vardenafil','Avanafil','Udenafil'] },
                { label:'Prostaglandin E1', style:'sub', drugs:['Alprostadil (intracavernosal / intraurethral)'] },
                { label:'Alpha blockers (intracavernosal)', style:'sub', drugs:['Phentolamine'] },
                { label:'Central dopaminergic', style:'sub', drugs:['Apomorphine (sublingual)'] }
              ]
            },
            'Uterine Stimulants': {
              rootChildren: [
                { label:'Oxytocin and analogues', style:'sub', drugs:['Oxytocin','Carbetocin'] },
                { label:'Ergot alkaloids', style:'sub', drugs:['Ergometrine (Ergonovine)','Methylergometrine (Methylergonovine)'] },
                { label:'Prostaglandins', style:'sub', drugs:['Dinoprostone (PGE2)','Carboprost (PGF2&#945;)','Misoprostol (PGE1 analogue)'] },
                { label:'Oxytocin antagonist (used in PPH — off-label)', style:'sub', drugs:['Atosiban'] }
              ]
            },
            'Uterine Relaxants': {
              subtitle: 'Tocolytics',
              rootChildren: [
                { label:'&#946;2 agonists', style:'sub', drugs:['Ritodrine','Salbutamol','Terbutaline','Isoxsuprine'] },
                { label:'Calcium channel blockers', style:'sub', drugs:['Nifedipine'] },
                { label:'Oxytocin antagonists', style:'sub', drugs:['Atosiban'] },
                { label:'NSAIDs (COX inhibitors)', style:'sub', drugs:['Indomethacin'] },
                { label:'Nitric oxide donors', style:'sub', drugs:['Glyceryl trinitrate (GTN)'] },
                { label:'Progesterone', style:'sub', drugs:['Progesterone (vaginal)','17-OHPC (17&#945;-hydroxyprogesterone caproate)'] }
              ]
            },
            'Topical Steroids': {
              notes: 'See Corticosteroids → Topical glucocorticoids section for potency classification',
              rootChildren: [
                { label:'Mild potency', style:'sub', drugs:['Hydrocortisone 0.5–1%','Fluocinolone acetonide 0.01%'] },
                { label:'Moderate potency', style:'sub', drugs:['Betamethasone valerate 0.025%','Clobetasone butyrate 0.05%','Fluocinolone acetonide 0.025%','Triamcinolone acetonide 0.1%'] },
                { label:'Potent', style:'sub', drugs:['Betamethasone valerate 0.1%','Betamethasone dipropionate 0.05%','Mometasone furoate 0.1%','Fluticasone propionate 0.05%','Fluocinolone acetonide 0.1%'] },
                { label:'Very potent', style:'sub', drugs:['Clobetasol propionate 0.05%','Halobetasol propionate','Diflorasone diacetate'] }
              ]
            }
          }
        },

        { cls:'Miscellaneous Drugs', icon:'🔧',
          subs:['Antiseptics and Disinfectants','Antisera and Immune Globulins','Chelating Agents','Drugs for Acne Vulgaris','Ectoparasiticides','Immunosuppressant Drugs','Locally Acting Drugs on Skin and Mucous Membranes','Vaccines'],
          related:['Antibacterial Drugs','Anticancer Drugs','Antifungal, Antiviral & Antiprotozoal Drugs'],
          detail: {
            'Antiseptics and Disinfectants': {
              rootChildren: [
                { label:'Phenol and derivatives', style:'sub', drugs:['Phenol','Cresol','Chlorocresol','Chloroxylenol (Dettol)','Hexachlorophene','Triclosan'] },
                { label:'Halogens', style:'cat', children:[
                  { label:'Iodine compounds', style:'sub', drugs:['Iodine tincture','Povidone-iodine (Betadine)','Iodophors'] },
                  { label:'Chlorine compounds', style:'sub', drugs:['Sodium hypochlorite','Chloramine T','Bleaching powder','Eusol'] }
                ]},
                { label:'Alcohols', style:'sub', drugs:['Ethyl alcohol 70%','Isopropyl alcohol 70%'] },
                { label:'Aldehydes', style:'sub', drugs:['Formaldehyde (Formalin)','Glutaraldehyde','Ortho-phthalaldehyde (OPA)'] },
                { label:'Quaternary ammonium compounds (QACs)', style:'sub', drugs:['Benzalkonium chloride','Cetrimide','Cetylpyridinium chloride'] },
                { label:'Biguanides', style:'sub', drugs:['Chlorhexidine gluconate'] },
                { label:'Oxidising agents', style:'sub', drugs:['Hydrogen peroxide','Potassium permanganate','Sodium perborate'] },
                { label:'Heavy metals', style:'sub', drugs:['Silver nitrate','Mercurochrome','Thimerosal (Thiomersal)','Silver sulfadiazine'] },
                { label:'Dyes', style:'sub', drugs:['Acriflavine','Crystal violet (Gentian violet)','Brilliant green'] },
                { label:'Gases', style:'sub', drugs:['Ethylene oxide','Formaldehyde vapour','Beta-propiolactone'] }
              ]
            },
            'Chelating Agents': {
              rootChildren: [
                { label:'For lead poisoning', style:'sub', drugs:['Dimercaprol (BAL)','DMSA (Succimer)','CaNa2EDTA','D-Penicillamine','DMPS'] },
                { label:'For iron overload', style:'sub', drugs:['Deferoxamine (Desferrioxamine)','Deferasirox','Deferiprone'] },
                { label:'For arsenic / mercury / gold', style:'sub', drugs:['Dimercaprol (BAL)','DMSA','DMPS','D-Penicillamine'] },
                { label:'For copper (Wilson\'s disease)', style:'sub', drugs:['D-Penicillamine','Trientine','Zinc acetate'] },
                { label:'For radioactive metals', style:'sub', drugs:['Prussian blue (Cs, Tl)','DTPA (Pu, Am, Cm)'] }
              ]
            },
            'Immunosuppressant Drugs': {
              rootChildren: [
                { label:'Calcineurin inhibitors', style:'sub', drugs:['Cyclosporine (Ciclosporin)','Tacrolimus (FK506)'] },
                { label:'mTOR inhibitors', style:'sub', drugs:['Sirolimus (Rapamycin)','Everolimus','Temsirolimus'] },
                { label:'Antimetabolites', style:'sub', drugs:['Azathioprine','Mycophenolate mofetil (MMF)','Mycophenolate sodium','Methotrexate','Leflunomide'] },
                { label:'Corticosteroids', style:'sub', drugs:['Prednisolone','Methylprednisolone','Dexamethasone'] },
                { label:'Biological agents', style:'cat', children:[
                  { label:'Anti-CD20', style:'sub', drugs:['Rituximab','Ofatumumab'] },
                  { label:'Anti-CD25 (IL-2R)', style:'sub', drugs:['Basiliximab','Daclizumab'] },
                  { label:'T-cell inhibitor', style:'sub', drugs:['Belatacept (CTLA4-Ig)'] },
                  { label:'Polyclonal antisera', style:'sub', drugs:['Anti-thymocyte globulin (ATG)'] }
                ]},
                { label:'JAK inhibitors', style:'sub', drugs:['Tofacitinib','Baricitinib','Ruxolitinib'] },
                { label:'Alkylating agents', style:'sub', drugs:['Cyclophosphamide','Chlorambucil'] }
              ]
            },
            'Vaccines': {
              rootChildren: [
                { label:'Live attenuated vaccines', style:'sub', drugs:['BCG','OPV (Oral polio)','MMR','Varicella','Yellow fever','Rotavirus','Typhoid (Ty21a oral)','Influenza (intranasal)','Dengue (CYD-TDV)'] },
                { label:'Killed / inactivated vaccines', style:'sub', drugs:['IPV (Inactivated polio)','Whole-cell pertussis','Hepatitis A','Influenza (injectable)','Rabies','Japanese encephalitis','Cholera (oral killed)'] },
                { label:'Toxoid vaccines', style:'sub', drugs:['Tetanus toxoid','Diphtheria toxoid (DT, Td, Tdap)'] },
                { label:'Subunit / protein vaccines', style:'sub', drugs:['Hepatitis B (HBsAg)','Acellular pertussis','HPV (Gardasil, Cervarix)','Meningococcal (conjugate)','Pneumococcal (PCV, PPSV23)','Haemophilus influenzae b (Hib)','Typhoid Vi polysaccharide'] },
                { label:'mRNA vaccines', style:'sub', drugs:['COVID-19 BNT162b2 (Pfizer-BioNTech)','COVID-19 mRNA-1273 (Moderna)'] },
                { label:'Viral vector vaccines', style:'sub', drugs:['COVID-19 ChAdOx1 (AstraZeneca)','COVID-19 Sputnik V','Ebola rVSV-ZEBOV'] }
              ]
            },
            'Antisera and Immune Globulins': {
              rootChildren: [
                { label:'Hyperimmune globulins (specific)', style:'sub', drugs:['Anti-tetanus immunoglobulin (TIG)','Anti-rabies immunoglobulin (RIG)','Anti-hepatitis B immunoglobulin (HBIG)','Anti-varicella zoster immunoglobulin (VZIG)','Anti-D immunoglobulin','Botulinum antitoxin','Digoxin-specific Fab (Digibind)','Snake antivenom','Scorpion antivenom','Diphtheria antitoxin'] },
                { label:'Non-specific immunoglobulins', style:'sub', drugs:['Normal human immunoglobulin (NHIG)','IV immunoglobulin (IVIG)','Subcutaneous immunoglobulin (SCIG)'] }
              ]
            },
            'Drugs for Acne Vulgaris': {
              rootChildren: [
                { label:'Topical agents', style:'cat', children:[
                  { label:'Retinoids', style:'sub', drugs:['Tretinoin','Adapalene','Tazarotene'] },
                  { label:'Antibiotics', style:'sub', drugs:['Clindamycin','Erythromycin','Tetracycline'] },
                  { label:'Benzoyl peroxide', style:'sub', drugs:['Benzoyl peroxide 2.5–10%'] },
                  { label:'Others', style:'sub', drugs:['Azelaic acid','Salicylic acid','Dapsone topical','Niacinamide'] }
                ]},
                { label:'Systemic agents', style:'cat', children:[
                  { label:'Antibiotics (oral)', style:'sub', drugs:['Doxycycline','Minocycline','Tetracycline','Azithromycin','Trimethoprim-sulfamethoxazole'] },
                  { label:'Retinoids (oral)', style:'sub', drugs:['Isotretinoin (13-cis-retinoic acid)'] },
                  { label:'Hormonal', style:'sub', drugs:['Combined OCP (Drospirenone + EE)','Spironolactone','Cyproterone acetate + EE'] }
                ]}
              ]
            },
            'Ectoparasiticides': {
              rootChildren: [
                { label:'For scabies', style:'sub', drugs:['Permethrin 5% cream','Lindane (gamma-BHC)','Benzyl benzoate','Ivermectin (oral)','Crotamiton','Malathion','Sulfur ointment'] },
                { label:'For pediculosis (lice)', style:'sub', drugs:['Permethrin 1% lotion','Malathion','Lindane','Benzyl benzoate','Ivermectin (oral)','Spinosad','Dimethicone'] }
              ]
            },
            'Locally Acting Drugs on Skin and Mucous Membranes': {
              rootChildren: [
                { label:'Emollients and moisturisers', style:'sub', drugs:['Liquid paraffin','White soft paraffin','Glycerine','Urea cream','Aqueous cream','Coconut oil'] },
                { label:'Keratolytics', style:'sub', drugs:['Salicylic acid','Urea (high concentration)','Resorcinol','Lactic acid'] },
                { label:'Astringents', style:'sub', drugs:['Zinc oxide','Calamine','Aluminium acetate','Tannic acid'] },
                { label:'Protectives and adsorbents', style:'sub', drugs:['Zinc oxide paste','Calamine lotion','Dusting powders','Kaolin'] },
                { label:'Counterirritants / Rubefacients', style:'sub', drugs:['Methyl salicylate','Menthol','Camphor','Capsaicin','Turpentine oil'] },
                { label:'Sunscreens', style:'sub', drugs:['Para-aminobenzoic acid (PABA)','Benzophenones','Oxybenzone','Avobenzone','Octinoxate','Zinc oxide (physical)','Titanium dioxide (physical)'] }
              ]
            }
          }
        },

        { cls:'Peripheral Nervous System Drugs', icon:'🦿',
          subs:['Local Anaesthetics','Skeletal Muscle Relaxants'],
          related:['CNS Drugs','Autonomic Nervous System Drugs'],
          detail: {
            'Local Anaesthetics': {
              rootChildren: [
                { label:'Esters', style:'cat', children:[
                  { label:'Para-aminobenzoic acid (PABA) esters', style:'sub', drugs:['Procaine','Chloroprocaine','Tetracaine (Amethocaine)','Benzocaine'] },
                  { label:'Benzoic acid esters', style:'sub', drugs:['Cocaine'] }
                ]},
                { label:'Amides', style:'sub', drugs:['Lidocaine (Lignocaine)','Bupivacaine','Levobupivacaine','Ropivacaine','Mepivacaine','Prilocaine','Etidocaine','Articaine','Dibucaine (Cinchocaine)'] },
                { label:'Miscellaneous', style:'sub', drugs:['Pramoxine','Dyclonine','Phenol'] }
              ]
            },
            'Skeletal Muscle Relaxants': {
              rootChildren: [
                { label:'Neuromuscular blocking agents (NMBAs)', style:'cat', children:[
                  { label:'Non-depolarising (competitive) blockers', style:'cat', children:[
                    { label:'Long acting', style:'sub', drugs:['Tubocurarine','Pancuronium','Doxacurium','Pipecuronium'] },
                    { label:'Intermediate acting', style:'sub', drugs:['Vecuronium','Rocuronium','Atracurium','Cisatracurium','Mivacurium'] },
                    { label:'Short acting', style:'sub', drugs:['Rapacuronium (withdrawn)'] }
                  ]},
                  { label:'Depolarising blockers', style:'sub', drugs:['Succinylcholine (Suxamethonium)','Decamethonium'] }
                ]},
                { label:'Centrally acting muscle relaxants', style:'sub', drugs:['Mephenesin','Methocarbamol','Chlorzoxazone','Carisoprodol','Cyclobenzaprine','Tizanidine','Baclofen','Diazepam','Eperisone','Thiocolchicoside'] },
                { label:'Directly acting', style:'sub', drugs:['Dantrolene sodium'] }
              ]
            }
          }
        },
    ];

    // ── DRUG SYNONYM DATA ────────────────────────────────────────
    var DRUG_SYNONYM_DATA = [
        { id:'beta_blocker', name:'Beta Adrenergic Blocking Drugs', ci:4, si:5,
          synonyms:['beta blocker','beta blockers','bb','propranolol','atenolol','metoprolol','carvedilol','bisoprolol','beta adrenergic blocker','antihypertensive beta'] },
        { id:'cholinergic', name:'Cholinergic Drugs', ci:4, si:0,
          synonyms:['cholinergic','parasympathomimetic','acetylcholine','pilocarpine','muscarinic','neostigmine','physostigmine'] },
        { id:'anticholinergic', name:'Anticholinergic Drugs', ci:4, si:1,
          synonyms:['anticholinergic','antimuscarinic','atropine','hyoscine','scopolamine','ipratropium','parasympatholytic'] },
        { id:'adrenergic', name:'Adrenergic Drugs', ci:4, si:3,
          synonyms:['adrenergic','sympathomimetic','adrenaline','epinephrine','noradrenaline','dopamine','dobutamine'] },
        { id:'alpha_blocker', name:'Alpha Adrenergic Blocking Drugs', ci:4, si:4,
          synonyms:['alpha blocker','alpha adrenergic blocker','prazosin','doxazosin','tamsulosin','alpha antagonist'] },
        { id:'nsaid', name:'NSAIDs / Antipyretic Analgesics', ci:3, si:6,
          synonyms:['nsaid','nsaids','anti-inflammatory','aspirin','ibuprofen','diclofenac','naproxen','paracetamol','acetaminophen','analgesic','pain killer','antipyretic','non steroidal anti inflammatory'] },
        { id:'antihistamine', name:'H1 Antagonists', ci:3, si:4,
          synonyms:['antihistamine','h1 antagonist','cetirizine','loratadine','fexofenadine','chlorpheniramine','diphenhydryl','allergy tablet','h1 blocker','antiallergic'] },
        { id:'migraine_drug', name:'Drugs for Migraine', ci:3, si:3,
          synonyms:['migraine drug','migraine treatment','triptan','sumatriptan','ergotamine','anti migraine'] },
        { id:'antihypertensive', name:'Antihypertensive Drugs', ci:5, si:2,
          synonyms:['antihypertensive','bp drug','blood pressure drug','high bp medicine','hypertension drug','amlodipine','lisinopril','ramipril','losartan','telmisartan','ace inhibitor','arb','calcium channel blocker'] },
        { id:'antianginal', name:'Antianginal Drugs', ci:5, si:1,
          synonyms:['antianginal','angina drug','nitrate','nitroglycerine','isosorbide','chest pain drug','nitroglycerin'] },
        { id:'antiarrhythmic', name:'Antiarrhythmic Drugs', ci:5, si:0,
          synonyms:['antiarrhythmic','arrhythmia drug','amiodarone','digoxin','heart rhythm drug','af drug','atrial fibrillation drug'] },
        { id:'chf_drug', name:'Drugs for Congestive Heart Failure', ci:5, si:3,
          synonyms:['heart failure drug','chf drug','cardiac glycoside','digoxin','sacubitril','valsartan','entresto','heart failure medicine'] },
        { id:'antidepressant', name:'Antidepressants', ci:6, si:1,
          synonyms:['antidepressant','ssri','snri','tca','fluoxetine','sertraline','amitriptyline','depression drug','venlafaxine','escitalopram','anti depression'] },
        { id:'antianxiety', name:'Antianxiety Drugs', ci:6, si:0,
          synonyms:['antianxiety','anxiolytic','benzodiazepine','diazepam','alprazolam','lorazepam','clonazepam','anti anxiety','panic drug','buspirone'] },
        { id:'antipsychotic', name:'Antipsychotic Drugs', ci:6, si:4,
          synonyms:['antipsychotic','neuroleptic','haloperidol','olanzapine','risperidone','clozapine','quetiapine','schizophrenia drug','psychosis drug'] },
        { id:'antiepileptic', name:'Antiepileptic Drugs', ci:6, si:2,
          synonyms:['antiepileptic','anticonvulsant','seizure drug','phenytoin','valproate','carbamazepine','levetiracetam','lamotrigine','fits medicine','epilepsy drug'] },
        { id:'opioid', name:'Opioid Analgesics and Antagonists', ci:6, si:10,
          synonyms:['opioid','opiate','morphine','codeine','fentanyl','tramadol','naloxone','narcotic','pain relief strong','opioid analgesic'] },
        { id:'sedative', name:'Sedative-Hypnotic Drugs', ci:6, si:12,
          synonyms:['sedative','hypnotic','sleeping pill','sleep drug','zolpidem','nitrazepam','temazepam','barbiturate','insomnia drug'] },
        { id:'antiparkinsonian', name:'Antiparkinsonian Drugs', ci:6, si:3,
          synonyms:['antiparkinsonian','parkinson drug','levodopa','carbidopa','pramipexole','ropinirole','dopamine agonist','parkinson medicine'] },
        { id:'diuretic', name:'Diuretics', ci:7, si:1,
          synonyms:['diuretic','water pill','furosemide','spironolactone','hydrochlorothiazide','mannitol','loop diuretic','thiazide','water tablet','peshab ki dawa'] },
        { id:'anticoagulant', name:'Anticoagulants', ci:8, si:0,
          synonyms:['anticoagulant','blood thinner','warfarin','heparin','enoxaparin','rivaroxaban','apixaban','dabigatran','clot prevention'] },
        { id:'antiplatelet', name:'Antiplatelet Drugs', ci:8, si:2,
          synonyms:['antiplatelet','aspirin antiplatelet','clopidogrel','ticagrelor','prasugrel','platelet inhibitor','blood clot prevention tablet'] },
        { id:'haematinic', name:'Haematinics', ci:8, si:5,
          synonyms:['haematinic','iron supplement','folic acid','vitamin b12','anaemia drug','ferrous sulphate','iron tablet','khoon ki kami ki dawa'] },
        { id:'antidiabetic', name:'Oral Antidiabetic Drugs', ci:11, si:8,
          synonyms:['antidiabetic','oral hypoglycaemic','metformin','glibenclamide','sitagliptin','dapagliflozin','sugar tablet','diabetes tablet','madhumeh ki dawa'] },
        { id:'insulin', name:'Insulins', ci:11, si:7,
          synonyms:['insulin','insulin injection','rapid insulin','basal insulin','nph insulin','glargine','aspart','lispro','diabetes injection'] },
        { id:'steroid', name:'Corticosteroids', ci:11, si:2,
          synonyms:['steroid','corticosteroid','prednisolone','dexamethasone','hydrocortisone','methylprednisolone','anti inflammatory steroid','cortisone'] },
        { id:'thyroid_drug', name:'Thyroid Hormones', ci:11, si:10,
          synonyms:['thyroid drug','thyroxine','levothyroxine','t4','thyroid replacement','hypothyroid drug'] },
        { id:'thyroid_inhibitor', name:'Thyroid Inhibitors', ci:11, si:11,
          synonyms:['thyroid inhibitor','antithyroid','carbimazole','propylthiouracil','ptu','hyperthyroid drug','thyroid suppressor'] },
        { id:'contraceptive', name:'Hormonal Contraceptives', ci:11, si:12,
          synonyms:['contraceptive','birth control pill','oral contraceptive','oc pill','combined pill','emergency contraceptive','morning after pill','family planning'] },
        { id:'antibiotic', name:'Antibacterial Drugs', ci:0, si:null,
          synonyms:['antibiotic','antibacterial','antimicrobial','infection drug','bacteria drug','bacterial infection medicine'] },
        { id:'penicillin', name:'Penicillins', ci:0, si:12,
          synonyms:['penicillin','amoxicillin','ampicillin','flucloxacillin','co-amoxiclav','augmentin','beta lactam'] },
        { id:'cephalosporin', name:'Cephalosporins', ci:0, si:5,
          synonyms:['cephalosporin','ceftriaxone','cefalexin','cefuroxime','cefixime','third generation cephalosporin'] },
        { id:'quinolone', name:'Quinolone Antimicrobials', ci:0, si:14,
          synonyms:['quinolone','fluoroquinolone','ciprofloxacin','levofloxacin','ofloxacin','norfloxacin','cipro'] },
        { id:'antitb', name:'Antitubercular Drugs', ci:0, si:16,
          synonyms:['antitubercular','anti tb','tb drug','rifampicin','isoniazid','ethambutol','pyrazinamide','dots','tb treatment'] },
        { id:'antifungal', name:'Antifungal Drugs', ci:2, si:2,
          synonyms:['antifungal','fluconazole','itraconazole','voriconazole','amphotericin','clotrimazole','fungal drug','fungal infection medicine'] },
        { id:'antiviral', name:'Antiviral Drugs (Non-retroviral)', ci:2, si:3,
          synonyms:['antiviral','acyclovir','valacyclovir','oseltamivir','tamiflu','virus drug','herpes drug','influenza drug'] },
        { id:'antiretroviral', name:'Antiretroviral Drugs', ci:2, si:4,
          synonyms:['antiretroviral','arv','art','hiv drug','tenofovir','efavirenz','lopinavir','aids drug'] },
        { id:'antimalarial', name:'Antimalarial Drugs', ci:2, si:5,
          synonyms:['antimalarial','malaria drug','chloroquine','hydroxychloroquine','artemisinin','quinine','paludrine','malaria treatment'] },
        { id:'anthelmintic', name:'Anthelmintic Drugs', ci:2, si:8,
          synonyms:['anthelmintic','deworming','albendazole','mebendazole','ivermectin','worm tablet','intestinal worm drug','pet ke keede ki dawa'] },
        { id:'asthma_drug', name:'Drugs for Bronchial Asthma', ci:9, si:0,
          synonyms:['asthma drug','bronchodilator','salbutamol','budesonide','montelukast','ipratropium','inhaler drug','saans ki dawa','breathing drug'] },
        { id:'antiemetic', name:'Antiemetics', ci:10, si:0,
          synonyms:['antiemetic','anti vomiting','metoclopramide','ondansetron','domperidone','nausea drug','vomiting drug','ulti ki dawa'] },
        { id:'antacid', name:'Drugs for Peptic Ulcer', ci:10, si:2,
          synonyms:['antacid','ppi','proton pump inhibitor','omeprazole','pantoprazole','ranitidine','h2 blocker','peptic ulcer drug','acidity drug','pet ki dawa'] },
        { id:'laxative', name:'Laxatives', ci:10, si:3,
          synonyms:['laxative','stool softener','constipation drug','lactulose','senna','bisacodyl','ispaghula','qabz ki dawa'] },
        { id:'antidiarrheal', name:'Drugs for Diarrhoea', ci:10, si:1,
          synonyms:['antidiarrheal','diarrhoea drug','loperamide','codeine diarrhoea','loose motion drug','dast ki dawa'] },
        { id:'vaccine', name:'Vaccines', ci:12, si:6,
          synonyms:['vaccine','vaccination','immunization','anti','tetanus','hepatitis vaccine','covid vaccine','flu vaccine','tikka'] },
        { id:'antiseptic', name:'Antiseptics and Disinfectants', ci:12, si:1,
          synonyms:['antiseptic','disinfectant','povidone iodine','chlorhexidine','savlon','dettol','hydrogen peroxide','betadine'] },
        { id:'immunosuppressant', name:'Immunosuppressant Drugs', ci:12, si:5,
          synonyms:['immunosuppressant','tacrolimus','cyclosporine','azathioprine','transplant drug','mycophenolate','anti rejection drug'] },
        { id:'local_anaesthetic', name:'Local Anaesthetics', ci:13, si:0,
          synonyms:['local anaesthetic','local anesthetic','lignocaine','lidocaine','bupivacaine','benzocaine','regional anaesthesia','nerve block'] },
        { id:'muscle_relaxant', name:'Skeletal Muscle Relaxants', ci:13, si:1,
          synonyms:['muscle relaxant','baclofen','tizanidine','cyclobenzaprine','succinylcholine','vecuronium','spasm drug','muscle spasm tablet'] },
        { id:'hypolipidaemic', name:'Hypolipidaemic Drugs', ci:8, si:6,
          synonyms:['hypolipidaemic','statin','atorvastatin','rosuvastatin','cholesterol drug','lipid lowering','simvastatin','high cholesterol medicine'] },
        { id:'antiretrorheumatoid', name:'Antirheumatoid Drugs', ci:3, si:2,
          synonyms:['antirheumatoid','dmard','methotrexate','hydroxychloroquine','sulfasalazine','ra drug','rheumatoid drug'] },
        { id:'gout_drug', name:'Drugs for Gout', ci:3, si:7,
          synonyms:['gout drug','allopurinol','febuxostat','colchicine','uric acid drug','gout treatment','vaat rog ki dawa'] },
        { id:'general_anaesthetic', name:'General Anaesthetics', ci:6, si:8,
          synonyms:['general anaesthetic','general anesthesia','propofol','thiopentone','ketamine','sevoflurane','isoflurane','anaesthesia drug','surgery drug'] },
    ];

    // ── DRUG SEARCH HISTORY (shared with glossaryHistory array) ──

    // ── DRUG INLINE BROWSER RENDER ───────────────────────────────
    function drugInlineRender() {
        var list = document.getElementById('drugInlineList');
        if (!list) return;
        var html = '';
        DRUG_NAV.forEach(function(d, ci) {
            var isLast = ci === DRUG_NAV.length - 1;
            html += '<div' + (isLast ? '' : ' style="border-bottom:1px solid var(--border);"') + '>';
            html += '<button onclick="showDrugClassDetail(' + ci + ',null)" '
                  + 'style="width:100%;display:flex;align-items:center;justify-content:space-between;'
                  + 'padding:0.78rem 1rem;background:none;border:none;cursor:pointer;text-align:left;gap:0.5rem;'
                  + 'transition:background 0.15s;" '
                  + 'onmouseover="this.style.background=\'var(--background)\'" '
                  + 'onmouseout="this.style.background=\'none\'">';
            html += '<div style="display:flex;align-items:center;gap:0.65rem;flex:1;min-width:0;">';
            html += '<span style="font-size:1.15rem;flex-shrink:0;">' + d.icon + '</span>';
            html += '<span style="font-size:0.85rem;font-weight:700;color:var(--text-primary);line-height:1.3;">' + d.cls + '</span>';
            html += '</div>';
            html += '<span style="font-size:0.75rem;color:#7c3aed;flex-shrink:0;">›</span>';
            html += '</button></div>';
        });
        list.innerHTML = html;
    }

    // ── SHOW DRUG CLASS / SUBCLASS DETAIL ─────────────────────────
    // ci = DRUG_NAV index, si = subclass index (null = class level)
    function showDrugClassDetail(ci, si) {
        var cls = DRUG_NAV[ci];
        if (!cls) return;

        var isSub  = si !== null && si !== undefined;
        var title  = isSub ? cls.subs[si] : cls.cls;
        var icon   = cls.icon;
        var subLine = isSub ? cls.cls : (cls.subs.length + ' subclasses');

        if (isSub) {
            // ── Subclass detail page ──────────────────────────────
            var dsdIcon  = document.getElementById('dsdIcon');
            var dsdTitle = document.getElementById('dsdTitle');
            var dsdSub   = document.getElementById('dsdSub');
            if (dsdIcon)  dsdIcon.textContent  = icon;
            if (dsdTitle) dsdTitle.textContent = title;
            if (dsdSub)   dsdSub.textContent   = subLine;

            var dsdContent = document.getElementById('dsdContent');
            if (dsdContent) {
                // Use detailed data if available for this subclass
                var detailData = cls.detail && cls.detail[title];
                if (detailData) {
                    dsdContent.innerHTML = _drugSubDetailRich(title, icon, cls, detailData);
                } else {
                    dsdContent.innerHTML = _drugSubComingSoon(title, icon, cls);
                }
            }

            // Reset board — hide content until perfectly centered
            _dsd.scale = 1; _dsd.tx = 0; _dsd.ty = 0; _dsd.rot = 0;
            var dsdContentEl = document.getElementById('dsdContent');
            if (dsdContentEl) { dsdContentEl.style.transition = 'none'; dsdContentEl.style.opacity = '0'; }

            // Navigate instantly (suppress slide animation on this page)
            var dsdPageEl = document.getElementById('drugSubDetail');
            if (dsdPageEl) { dsdPageEl.style.transition = 'none'; }
            Nav.go('drugSubDetail');
            if (dsdPageEl) { void dsdPageEl.offsetWidth; dsdPageEl.style.transition = ''; }

            // Init board, fit to screen, then reveal
            _dsdInitBoard();
            requestAnimationFrame(function() {
                requestAnimationFrame(function() {
                    _dsdFitToScreen();
                    var c = document.getElementById('dsdContent');
                    if (c) { c.style.transition = 'none'; c.style.opacity = '1'; }
                });
            });
        } else {
            // ── Class detail page — list subclasses ───────────────
            var dcdIcon  = document.getElementById('dcdIcon');
            var dcdTitle = document.getElementById('dcdTitle');
            var dcdSub   = document.getElementById('dcdSub');
            if (dcdIcon)  dcdIcon.textContent  = icon;
            if (dcdTitle) dcdTitle.textContent = title;
            if (dcdSub)   dcdSub.textContent   = cls.subs.length + ' subclasses';

            var dcdContent = document.getElementById('dcdContent');
            if (dcdContent) {
                var html = '<div style="background:var(--surface);border:1px solid var(--border);border-radius:14px;overflow:hidden;box-shadow:var(--shadow);margin-bottom:1rem;">';
                cls.subs.forEach(function(s, si2) {
                    var isLast = si2 === cls.subs.length - 1;
                    html += '<div' + (isLast ? '' : ' style="border-bottom:1px solid var(--border);"') + '>';
                    html += '<button onclick="showDrugClassDetail(' + ci + ',' + si2 + ')" '
                          + 'style="width:100%;display:flex;align-items:center;justify-content:space-between;'
                          + 'padding:0.78rem 1rem;background:none;border:none;cursor:pointer;text-align:left;gap:0.5rem;'
                          + 'transition:background 0.15s;" '
                          + 'onmouseover="this.style.background=\'var(--background)\'" '
                          + 'onmouseout="this.style.background=\'none\'">';
                    html += '<div style="display:flex;align-items:center;gap:0.65rem;flex:1;min-width:0;">';
                    html += '<div style="width:30px;height:30px;border-radius:8px;background:rgba(124,58,237,0.1);display:flex;align-items:center;justify-content:center;font-size:0.9rem;flex-shrink:0;">' + icon + '</div>';
                    html += '<span style="font-size:0.85rem;font-weight:600;color:var(--text-primary);">' + s + '</span>';
                    html += '</div>';
                    html += '<span style="font-size:0.75rem;color:#7c3aed;">›</span>';
                    html += '</button></div>';
                });
                html += '</div>';
                // Related classes
                if (cls.related && cls.related.length) {
                    html += '<div style="margin-bottom:1rem;">';
                    html += '<div style="font-size:0.65rem;font-weight:700;text-transform:uppercase;letter-spacing:0.07em;color:var(--text-secondary);margin-bottom:0.5rem;">Related Drug Classes</div>';
                    html += '<div style="display:flex;flex-wrap:wrap;gap:0.4rem;">';
                    cls.related.forEach(function(r) {
                        var ri = DRUG_NAV.findIndex(function(d){ return d.cls === r; });
                        if (ri >= 0) {
                            html += '<button onclick="showDrugClassDetail(' + ri + ',null)" '
                                  + 'style="background:rgba(124,58,237,0.08);border:1px solid rgba(124,58,237,0.25);color:#7c3aed;'
                                  + 'padding:0.28rem 0.7rem;border-radius:12px;font-size:0.75rem;font-weight:600;cursor:pointer;">'
                                  + DRUG_NAV[ri].icon + ' ' + r + '</button>';
                        }
                    });
                    html += '</div></div>';
                }
                dcdContent.innerHTML = html;
            }
            Nav.go('drugClassDetail');
        }

        // Record in shared glossaryHistory
        var histEntry = { term: title, category: isSub ? cls.cls : (cls.subs.length + ' subclasses'),
                          type: 'drug', ci: ci, si: isSub ? si : null, icon: icon };
        glossaryHistory = glossaryHistory.filter(function(h){ return !(h.type === 'drug' && h.term === title); });
        glossaryHistory.unshift(histEntry);
        if (glossaryHistory.length > 20) glossaryHistory.pop();
        if (typeof glossaryUpdateHistory === 'function') glossaryUpdateHistory();
    }

    // ═══════════════════════════════════════════════════════════════
    // TREE DIAGRAM RENDERER — textbook-accurate, compact
    // ═══════════════════════════════════════════════════════════════
    var LC = '#c0392b';
    var HP = 4;    // horizontal space each side between siblings — tight
    var VD = 16;   // vertical drop height px

    var BS = {
        root: 'display:inline-block;background:#c0392b;color:#fff;font-size:14px;font-weight:900;padding:8px 24px;border-radius:4px;text-align:center;white-space:nowrap;line-height:1.5;text-transform:uppercase;letter-spacing:0.02em;',
        cat:  'display:inline-block;background:#c0392b;color:#fff;font-size:13px;font-weight:700;padding:5px 14px;border-radius:4px;text-align:center;white-space:nowrap;line-height:1.3;',
        catWithDrugs: 'display:block;background:#c0392b;color:#fff;font-size:13px;font-weight:700;padding:5px 14px;border:2px solid #c0392b;border-bottom:none;border-radius:3px 3px 0 0;text-align:center;white-space:nowrap;line-height:1.3;width:100%;box-sizing:border-box;',
        sub:  'display:block;background:#c0392b;color:#fff;font-size:13px;font-weight:700;padding:5px 12px;border:2px solid #c0392b;border-bottom:none;border-radius:3px 3px 0 0;text-align:center;white-space:nowrap;line-height:1.3;width:100%;box-sizing:border-box;',
        subNoChildren: 'display:block;background:#c0392b;color:#fff;font-size:13px;font-weight:700;padding:5px 12px;border:2px solid #c0392b;border-radius:3px;text-align:center;white-space:nowrap;line-height:1.3;width:100%;box-sizing:border-box;',
    };
    // Drug box — same 2px red border as sub box, flush continuation
    var DRUG_BOX_S = 'display:block;background:#fff;color:#111;font-size:13px;font-weight:400;padding:5px 12px;border:2px solid #c0392b;border-top:none;border-radius:0 0 3px 3px;text-align:left;line-height:1.85;white-space:nowrap;width:100%;box-sizing:border-box;';
    // Drug box for cat nodes
    var DRUG_BOX_C = 'display:inline-block;background:#fff;color:#111;font-size:13px;font-weight:400;padding:5px 12px;border:1.5px solid #888;border-radius:3px;text-align:left;line-height:1.85;white-space:nowrap;';
    var NOTE_S = 'display:inline-block;background:#fff;color:#333;font-size:12px;padding:6px 12px;border:1.5px solid #aaa;border-radius:3px;text-align:left;line-height:1.75;white-space:nowrap;';

    function vbar(h){
        return '<div style="width:2px;height:'+h+'px;background:'+LC+';margin:0 auto;flex-shrink:0;"></div>';
    }

    function renderNode(node, ctxLabel){
        if(!node) return '';
        var isSub = node.style === 'sub';
        var boxStyle = BS[node.style] || BS.cat;
        var h = '<div style="display:inline-flex;flex-direction:column;align-items:center;">';

        if(isSub){
            // Stretch wrapper: label and drug list both block+full-width → same width guaranteed
            var hasDrugs = node.drugs && node.drugs.length;
            var subStyle = hasDrugs ? BS.sub : BS.subNoChildren;
            h += '<div style="display:inline-flex;flex-direction:column;align-items:stretch;">';
            h += '<div style="'+subStyle+'">'+node.label+'</div>';
            if(hasDrugs){
                h += '<div style="'+DRUG_BOX_S+'">'+_renderDrugLinks(node.drugs, ctxLabel)+'</div>';
            }
            h += '</div>';
        } else {
            var hasCatDrugs = node.drugs && node.drugs.length;
            if(hasCatDrugs){
                // Render cat+drugs exactly like sub+drugs: flush red header onto white drug box
                h += '<div style="display:inline-flex;flex-direction:column;align-items:stretch;">';
                h += '<div style="'+BS.catWithDrugs+'">'+node.label+'</div>';
                h += '<div style="'+DRUG_BOX_S+'">'+_renderDrugLinks(node.drugs, ctxLabel)+'</div>';
                h += '</div>';
            } else {
                h += '<div style="'+boxStyle+'">'+node.label+'</div>';
            }
        }

        if(node.children && node.children.length){
            h += vbar(VD);
            h += renderLevel(node.children, ctxLabel);
        }

        h += '</div>';
        return h;
    }

    function renderLevel(nodes, ctxLabel){
        if(!nodes || !nodes.length) return '';
        if(nodes.length === 1) return renderNode(nodes[0], ctxLabel);
        var n = nodes.length;

        // padding:0 on ALL tds so arms fill 100% cell width — inner div carries HP
        var r1='<tr>', r2='<tr>', r3='<tr>';
        for(var i=0;i<n;i++){
            var first=i===0, last=i===n-1;
            var lc = first ? 'transparent' : LC;
            var rc = last  ? 'transparent' : LC;

            r1 += '<td style="padding:0;">'
                +'<div style="display:flex;width:100%;height:2px;">'
                +'<div style="flex:1;height:2px;background:'+lc+';"></div>'
                +'<div style="width:2px;height:2px;background:'+LC+';flex-shrink:0;"></div>'
                +'<div style="flex:1;height:2px;background:'+rc+';"></div>'
                +'</div></td>';

            r2 += '<td style="padding:0;text-align:center;">'
                +'<div style="width:2px;height:'+VD+'px;background:'+LC+';margin:0 auto;"></div>'
                +'</td>';

            r3 += '<td style="padding:0;vertical-align:top;text-align:center;">'
                +'<div style="display:inline-block;padding:0 '+HP+'px;">'
                +renderNode(nodes[i], ctxLabel)
                +'</div></td>';
        }
        r1+='</tr>'; r2+='</tr>'; r3+='</tr>';
        return '<table style="border-collapse:collapse;border-spacing:0;margin:0 auto;"><tbody>'+r1+r2+r3+'</tbody></table>';
    }

    function _drugSubDetailRich(title,icon,cls,data){
        var h = '<div style="display:inline-flex;flex-direction:column;align-items:center;padding:20px 28px 32px;font-family:Arial,sans-serif;">';
        if(data.subtitle){
            h += '<div style="'+BS.root+';display:inline-flex;flex-direction:column;align-items:center;gap:4px;">'+title+'<span style="font-size:12px;font-weight:400;letter-spacing:0;text-transform:none;">('+data.subtitle+')</span></div>';
        } else {
            h += '<div style="'+BS.root+'">'+title+'</div>';
        }
        if(data.rootChildren && data.rootChildren.length){
            h += vbar(VD);
            h += renderLevel(data.rootChildren, title);
        }
        if(data.notes){
            h += '<div style="align-self:flex-start;margin-top:20px;"><div style="'+NOTE_S+'">'+data.notes.replace(/\n/g,'<br>')+'</div></div>';
        }
        h += '</div>';
        if(cls.related && cls.related.length){
            h += '<div style="padding:0 28px 20px;"><div style="font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.07em;color:#888;margin-bottom:6px;">Related Drug Classes</div><div style="display:flex;flex-wrap:wrap;gap:6px;">';
            cls.related.forEach(function(r){
                var ri = DRUG_NAV.findIndex(function(d){ return d.cls===r; });
                if(ri>=0) h += '<button onclick="showDrugClassDetail('+ri+',null)" style="background:rgba(124,58,237,0.08);border:1px solid rgba(124,58,237,0.25);color:#7c3aed;padding:4px 10px;border-radius:12px;font-size:11px;font-weight:600;cursor:pointer;">'+DRUG_NAV[ri].icon+' '+r+'</button>';
            });
            h += '</div></div>';
        }
        return h;
    }


    // ══════════════════════════════════════════════════════════════
    // DRUG INFO PAGE — Offline drug detail viewer (ANS Drugs)
    // ══════════════════════════════════════════════════════════════

    var DRUG_INFO_DB = {
        // ── CHOLINERGIC AGONISTS ──────────────────────────────────
        'Acetylcholine': {
            class: 'Choline ester / Cholinergic agonist',
            mechanism: 'Directly activates both muscarinic and nicotinic receptors. Acts on all cholinergic synapses. Rapidly hydrolysed by acetylcholinesterase and plasma cholinesterase.',
            indications: ['Intraocular use to produce miosis during surgery', 'Rarely used systemically due to non-selectivity'],
            sideEffects: ['Bradycardia', 'Hypotension', 'Bronchoconstriction', 'Increased secretions', 'Miosis'],
            contraindications: ['Asthma', 'Peptic ulcer', 'Coronary insufficiency'],
            dose: '1% ophthalmic solution instilled into anterior chamber during surgery',
            mnemonics: 'SLUD: Salivation, Lacrimation, Urination, Defecation — classic muscarinic effects',
            notes: 'Has no therapeutic use systemically due to extreme brevity of action and non-selectivity. Only used intracamerally in eye surgery.'
        },
        'Methacholine': {
            class: 'Choline ester / Cholinergic agonist',
            mechanism: 'Selectively activates muscarinic receptors. Resistant to acetylcholinesterase but hydrolysed by plasma cholinesterase. Has predominantly cardiovascular effects.',
            indications: ['Bronchial provocation test (diagnosis of bronchial hyperreactivity / asthma)', 'Paroxysmal supraventricular tachycardia (historical)'],
            sideEffects: ['Bronchoconstriction', 'Bradycardia', 'Hypotension', 'Flushing', 'Excessive secretions'],
            contraindications: ['Known asthma (except for diagnostic use under supervision)', 'COPD', 'Active bronchospasm'],
            dose: 'Inhalation challenge: 0.025–25 mg/mL incremental doses',
            mnemonics: 'Methacholine = Muscarinic selective (M > N)',
            notes: 'Primarily used as a bronchoprovocation challenge agent. A positive methacholine challenge (>20% fall in FEV1) suggests bronchial hyperreactivity.'
        },
        'Carbachol': {
            class: 'Choline ester / Cholinergic agonist',
            mechanism: 'Activates both muscarinic and nicotinic receptors. Resistant to both acetylcholinesterase and plasma cholinesterase, giving it a longer duration of action.',
            indications: ['Glaucoma (topical)', 'Miosis induction during ocular surgery', 'Urinary retention (historical)'],
            sideEffects: ['Miosis', 'Ciliary spasm', 'Headache', 'Bradycardia', 'Hypotension'],
            contraindications: ['Asthma', 'Corneal abrasion (topical)', 'Hyperthyroidism'],
            dose: '0.75–3% eye drops; 0.01% intraocular solution',
            mnemonics: 'Carbachol = Carba(mate) stable — resistant to cholinesterase',
            notes: 'Longer acting than acetylcholine due to resistance to cholinesterases. Used in glaucoma when pilocarpine fails.'
        },
        'Bethanechol': {
            class: 'Choline ester / Cholinergic agonist (muscarinic selective)',
            mechanism: 'Selectively stimulates muscarinic receptors with predominant action on smooth muscle of the GI tract and urinary bladder. Resistant to cholinesterase hydrolysis.',
            indications: ['Urinary retention (non-obstructive)', 'Postoperative ileus', 'Gastro-oesophageal reflux (adjunct)', 'Neurogenic bladder'],
            sideEffects: ['Abdominal cramps', 'Diarrhoea', 'Nausea', 'Sweating', 'Flushing', 'Bradycardia'],
            contraindications: ['Mechanical obstruction of GI/urinary tract', 'Asthma', 'Peptic ulcer', 'Hyperthyroidism', 'Parkinsonism'],
            dose: '10–50 mg orally 3–4 times daily; 2.5–5 mg SC',
            mnemonics: 'Bethanechol = Bladder & Bowel drug (selective muscarinic, no nicotinic)',
            notes: 'Drug of choice for postoperative urinary retention and neurogenic bladder. Never give IV or IM — severe cardiovascular reactions can occur.'
        },
        'Muscarine': {
            class: 'Alkaloid / Cholinergic agonist (muscarinic)',
            mechanism: 'Selective muscarinic receptor agonist found in poisonous mushrooms (Amanita muscaria, Inocybe). Does not cross BBB significantly.',
            indications: ['No therapeutic use — toxicological importance only'],
            sideEffects: ['SLUD syndrome: Salivation, Lacrimation, Urination, Defecation', 'Bradycardia', 'Hypotension', 'Bronchospasm', 'Miosis'],
            contraindications: ['Not used therapeutically'],
            dose: 'Not used therapeutically',
            mnemonics: 'Muscarine → Muscarinic receptors named after it',
            notes: 'Prototype muscarinic agonist. Muscarine poisoning treated with atropine. Found in Inocybe and Clitocybe mushroom species.'
        },
        'Pilocarpine': {
            class: 'Alkaloid / Cholinergic agonist (muscarinic)',
            mechanism: 'Directly stimulates muscarinic receptors, especially M3 on exocrine glands and smooth muscle. In the eye, causes ciliary muscle contraction (accommodation) and miosis.',
            indications: ['Open-angle glaucoma (topical)', 'Angle-closure glaucoma (emergency)', 'Xerostomia (Sjogrens syndrome)', 'Reversal of mydriasis'],
            sideEffects: ['Miosis', 'Ciliary spasm / brow ache', 'Myopia', 'Sweating', 'Nausea', 'Retinal detachment risk'],
            contraindications: ['Iritis / uveitis', 'Lens adhesion', 'Asthma (systemic use)'],
            dose: '1–4% eye drops 3–4 times daily; 5 mg oral 3 times daily for xerostomia',
            mnemonics: 'PILocarpine = PILl for glaucoma and dry mouth',
            notes: 'Most widely used cholinergic drug in ophthalmology. Contracts ciliary muscle → opens trabecular meshwork → reduces IOP. Also used in Sjogrens syndrome for dry mouth and eyes.'
        },
        'Arecoline': {
            class: 'Alkaloid / Cholinergic agonist',
            mechanism: 'Stimulates both muscarinic and nicotinic receptors. Active ingredient of betel nut (Areca catechu). Also stimulates CNS.',
            indications: ['No therapeutic use', 'Veterinary anthelmintic (historical)'],
            sideEffects: ['Salivation', 'Sweating', 'Bradycardia', 'Oral submucous fibrosis (chronic betel nut use)', 'Oral cancer risk'],
            contraindications: ['Not used therapeutically'],
            dose: 'Not used therapeutically',
            mnemonics: 'Arecoline = Areca nut alkaloid',
            notes: 'Chronic betel nut chewing releases arecoline — associated with oral submucous fibrosis and significantly increased risk of oral cancer. Major public health concern in South/Southeast Asia.'
        },
        // ── ANTICHOLINESTERASES ───────────────────────────────────
        'Physostigmine (Eserine)': {
            class: 'Reversible anticholinesterase / Carbamate',
            mechanism: 'Reversibly inhibits acetylcholinesterase by forming a carbamylated enzyme complex. Tertiary amine — crosses blood-brain barrier. Increases ACh at all cholinergic synapses.',
            indications: ['Glaucoma (topical — historical)', 'Atropine/anticholinergic poisoning (antidote)', 'Tricyclic antidepressant overdose (CNS effects)', 'Alzheimers (historical)'],
            sideEffects: ['Bradycardia', 'Salivation', 'Lacrimation', 'Nausea', 'Seizures (overdose)', 'Miosis'],
            contraindications: ['Asthma', 'Mechanical bowel obstruction', 'Glaucoma due to iris adhesion'],
            dose: '0.5–2 mg IV/IM slowly; 0.25–0.5% ophthalmic ointment',
            mnemonics: 'Physostigmine = Physo (plant) + stigmine — from Calabar bean; crosses BBB',
            notes: 'Only anticholinesterase that reliably crosses BBB — therefore the antidote of choice for central anticholinergic toxicity (atropine poisoning with delirium, hallucinations). Duration ~1–2 hours.'
        },
        'Neostigmine': {
            class: 'Reversible anticholinesterase / Carbamate',
            mechanism: 'Reversibly inhibits acetylcholinesterase. Quaternary ammonium compound — does NOT cross BBB. Also has direct nicotinic agonist activity at NMJ.',
            indications: ['Reversal of non-depolarising neuromuscular blockade', 'Myasthenia gravis (diagnosis and treatment)', 'Postoperative urinary retention / ileus', 'Atropine overdose antidote (peripheral)'],
            sideEffects: ['Bradycardia', 'Increased secretions', 'Abdominal cramps', 'Fasciculations', 'Bronchospasm'],
            contraindications: ['Mechanical intestinal/urinary obstruction', 'Asthma', 'Depolarising NMB (suxamethonium)'],
            dose: '0.5–2.5 mg IV for reversal of NMB; 15–30 mg oral for myasthenia gravis',
            mnemonics: 'NEOstigmine = New (Quaternary) — No Entry to brain',
            notes: 'Must always give atropine (0.6–1.2 mg IV) before neostigmine when reversing NMB to prevent severe bradycardia. Duration of action ~20–30 min IV.'
        },
        'Pyridostigmine': {
            class: 'Reversible anticholinesterase / Carbamate',
            mechanism: 'Reversibly inhibits acetylcholinesterase. Quaternary compound, does not cross BBB. Longer acting than neostigmine.',
            indications: ['Myasthenia gravis (drug of choice for long-term management)', 'Reversal of non-depolarising NMB', 'Gulf War Syndrome prophylaxis (historical)'],
            sideEffects: ['Nausea', 'Diarrhoea', 'Increased bronchial secretions', 'Muscle cramps', 'Bradycardia'],
            contraindications: ['Mechanical bowel obstruction', 'Asthma', 'Renal failure (use cautiously)'],
            dose: '60 mg oral every 4–6 hours for myasthenia gravis; 0.1–0.25 mg/kg IV for NMB reversal',
            mnemonics: 'PYRIdostigmine = PRIMary drug for myasthenia gravis',
            notes: 'Drug of choice for long-term management of myasthenia gravis. Longer duration (~3–6 hours) than neostigmine. Overdose causes cholinergic crisis — treat with atropine.'
        },
        'Edrophonium': {
            class: 'Reversible anticholinesterase (short-acting)',
            mechanism: 'Ultra-short-acting anticholinesterase. Binds electrostatically (not covalently) to anionic site of cholinesterase. Onset in seconds, duration only 5–10 minutes.',
            indications: ['Diagnosis of myasthenia gravis (Tensilon test)', 'Differentiation of myasthenic vs cholinergic crisis', 'Reversal of curariform NMB (short procedures)'],
            sideEffects: ['Bradycardia', 'Excessive secretions', 'Fasciculations', 'Lacrimation', 'Bronchospasm'],
            contraindications: ['Asthma', 'Cardiac arrhythmias', 'Mechanical obstruction'],
            dose: '2 mg IV test dose, then 8 mg IV (Tensilon test); atropine must be ready',
            mnemonics: 'EDROphonium = EDROp — very short DROp in duration',
            notes: 'The Tensilon test: improvement in muscle weakness within 30 seconds = myasthenic crisis. No improvement or worsening = cholinergic crisis. Always have atropine and resuscitation facilities ready.'
        },
        'Rivastigmine': {
            class: 'Reversible anticholinesterase / Carbamate (pseudo-irreversible)',
            mechanism: 'Pseudo-irreversible inhibitor of both acetylcholinesterase and butyrylcholinesterase. Crosses BBB. Duration of inhibition ~10 hours (longer than simple reversible agents).',
            indications: ['Alzheimers dementia (mild to moderate)', "Parkinsons disease dementia", 'Dementia with Lewy bodies'],
            sideEffects: ['Nausea', 'Vomiting', 'Diarrhoea', 'Weight loss', 'Dizziness', 'Bradycardia', 'Application site reactions (patch)'],
            contraindications: ['Sick sinus syndrome', 'Severe hepatic impairment', 'Hypersensitivity to carbamates'],
            dose: '1.5–6 mg oral twice daily; 4.6–13.3 mg/24h transdermal patch',
            mnemonics: 'RIVAstigmine = RIVA = Reaches Inside (brain) Via patch',
            notes: 'Available as a transdermal patch which significantly reduces GI side effects. Inhibits both AChE and BuChE — may have advantage in Alzheimers where BuChE activity is increased.'
        },
        'Donepezil': {
            class: 'Reversible anticholinesterase (piperidine)',
            mechanism: 'Selective, reversible inhibitor of acetylcholinesterase in the CNS. Crosses BBB effectively. Long half-life (~70 hours) allows once-daily dosing.',
            indications: ['Alzheimers dementia (mild, moderate, and severe)', 'Vascular dementia', 'Dementia with Lewy bodies'],
            sideEffects: ['Nausea', 'Diarrhoea', 'Insomnia', 'Muscle cramps', 'Vivid dreams', 'Bradycardia', 'Syncope'],
            contraindications: ['Sick sinus syndrome / cardiac conduction defects', 'Active peptic ulcer', 'Asthma/COPD (use cautiously)'],
            dose: '5 mg orally once daily at bedtime (may increase to 10 mg after 4–6 weeks)',
            mnemonics: 'DONEpezil = DONE once daily (long half-life)',
            notes: 'Most widely prescribed drug for Alzheimers disease. Once-daily dosing improves compliance. Take at bedtime to reduce nausea. Does NOT slow disease progression — only symptomatic benefit.'
        },
        'Galantamine': {
            class: 'Reversible anticholinesterase + nicotinic allosteric modulator',
            mechanism: 'Reversibly inhibits acetylcholinesterase AND allosterically potentiates nicotinic ACh receptors. Dual mechanism may provide additional benefit. Derived from snowdrop bulb (Galanthus nivalis).',
            indications: ['Alzheimers dementia (mild to moderate)', 'Vascular dementia'],
            sideEffects: ['Nausea', 'Vomiting', 'Diarrhoea', 'Bradycardia', 'Weight loss', 'Dizziness'],
            contraindications: ['Severe renal/hepatic impairment', 'Sick sinus syndrome', 'Asthma'],
            dose: '8 mg once daily (extended release); titrate to 16–24 mg/day',
            mnemonics: 'GALAntamine = GALA (festive) — dual action (AChE + nicotinic)',
            notes: 'Unique dual mechanism: AChE inhibition + nicotinic receptor modulation. Natural origin (from Galanthus/snowdrop). Extended-release formulation available for once-daily dosing.'
        },
        'Tacrine': {
            class: 'Reversible anticholinesterase / Acridine',
            mechanism: 'Reversibly inhibits both acetylcholinesterase and butyrylcholinesterase. Crosses BBB well. Also blocks K+ channels and has other CNS effects.',
            indications: ['Alzheimers dementia (first approved drug — now largely abandoned)'],
            sideEffects: ['Hepatotoxicity (major — dose-dependent, reversible)', 'Nausea', 'Vomiting', 'Diarrhoea', 'Bradycardia', 'Seizures (high doses)'],
            contraindications: ['Hepatic disease', 'Previous tacrine-induced jaundice', 'Asthma'],
            dose: '10–40 mg four times daily (now rarely used)',
            mnemonics: 'TACrine = TACky (hepatotoxic) — first but now abandoned',
            notes: 'First drug approved for Alzheimers (1993) but now largely replaced due to significant hepatotoxicity. Requires weekly LFT monitoring. Mainly of historical importance.'
        },
        // ── IRREVERSIBLE ANTICHOLINESTERASES ─────────────────────
        'Dyflos (DFP)': {
            class: 'Irreversible anticholinesterase / Organophosphate',
            mechanism: 'Irreversibly phosphorylates the serine hydroxyl group at the active site of acetylcholinesterase. Enzyme activity only recovers with new enzyme synthesis (days to weeks). Highly lipid-soluble.',
            indications: ['Glaucoma (historical — ophthalmic use only)', 'Research tool'],
            sideEffects: ['Miosis', 'Ciliary spasm', 'Headache', 'Systemic absorption causes SLUDGE syndrome', 'Irreversible toxicity'],
            contraindications: ['Systemic use absolutely contraindicated', 'Inflammatory eye conditions'],
            dose: '0.025–0.1% ophthalmic ointment (historical use only)',
            mnemonics: 'DFP = Di-isopropyl Fluorophosphate = Deadly for AChE (Permanent)',
            notes: 'Prototype irreversible organophosphate. Historical use in glaucoma. Superseded by safer drugs. Aging (irreversible inactivation of enzyme-OP complex) occurs rapidly with DFP.'
        },
        'Echothiophate': {
            class: 'Irreversible anticholinesterase / Organophosphate',
            mechanism: 'Quaternary organophosphate that irreversibly inhibits acetylcholinesterase in the eye. Does not cross BBB significantly due to quaternary structure.',
            indications: ['Open-angle glaucoma (refractory cases)', 'Accommodative esotropia in children'],
            sideEffects: ['Miosis', 'Ciliary spasm', 'Iris cysts (children)', 'Risk of retinal detachment', 'Cataract formation (long-term)', 'Systemic absorption possible'],
            contraindications: ['Uveitis', 'Inflammatory eye conditions', 'Pre-surgery (prolongs suxamethonium effect)'],
            dose: '0.03–0.25% eye drops once or twice daily',
            mnemonics: 'ECHOthiophate = ECHO effect — long duration in the eye',
            notes: 'Important: inhibits plasma cholinesterase — greatly prolongs action of suxamethonium (succinylcholine) if given within 6 weeks of surgery. Must inform anaesthetist.'
        },
        'Malathion': {
            class: 'Irreversible anticholinesterase / Organophosphate insecticide',
            mechanism: 'Organophosphate insecticide that inhibits acetylcholinesterase. Relatively selective toxicity — humans have higher esterase activity to detoxify it faster than insects.',
            indications: ['Head lice (Pediculosis capitis) — topical', 'Scabies', 'Crop insecticide'],
            sideEffects: ['Topical: mild skin irritation', 'Systemic absorption: SLUDGE syndrome', 'CNS depression (large doses)'],
            contraindications: ['Hypersensitivity', 'Use near eyes'],
            dose: '0.5% lotion applied to dry hair, left 8–12 hours, then washed off',
            mnemonics: 'MALathion = MALicious to lice (relatively safe for humans)',
            notes: 'Relatively safe organophosphate insecticide for topical use. Selective toxicity due to rapid metabolism by mammalian carboxylesterases. Marked with * in ANS classification (insecticide).'
        },
        // ── ANTICHOLINERGIC DRUGS ─────────────────────────────────
        'Atropine': {
            class: 'Natural alkaloid / Competitive muscarinic antagonist',
            mechanism: 'Competitive antagonist at all muscarinic receptor subtypes (M1–M5). Derived from Atropa belladonna. Tertiary amine — crosses BBB. Blocks parasympathetic effects.',
            indications: ['Premedication (reduce secretions)', 'Bradycardia / AV block', 'Organophosphate poisoning (antidote)', 'Ophthalmic cycloplegia/mydriasis', 'Irritable bowel syndrome', 'Antidote for neostigmine-induced bradycardia'],
            sideEffects: ['Dry mouth', 'Blurred vision', 'Urinary retention', 'Tachycardia', 'Constipation', 'CNS: excitement, delirium, hallucinations (high doses)', 'Hyperthermia'],
            contraindications: ['Glaucoma', 'Prostatic hypertrophy', 'Pyloric stenosis', 'Tachyarrhythmias', 'Myasthenia gravis'],
            dose: '0.6–1.2 mg IV/IM for bradycardia; 2–4 mg IV for organophosphate poisoning (repeat until secretions dry)',
            mnemonics: 'Hot as a hare, Dry as a bone, Red as a beet, Blind as a bat, Mad as a hatter — classic atropine toxicity',
            notes: 'Prototype anticholinergic drug. In organophosphate poisoning, titrate atropine to drying of secretions (not heart rate). Central effects: low dose → sedation; high dose → excitement/delirium.'
        },
        'Hyoscine (Scopolamine)': {
            class: 'Natural alkaloid / Competitive muscarinic antagonist',
            mechanism: 'Similar to atropine but more potent CNS effects. Produces sedation and amnesia at therapeutic doses (unlike atropine which causes excitation). Also antiemetic via vestibular pathway blockade.',
            indications: ['Motion sickness (drug of choice)', 'Premedication (sedation + antisecretory)', 'Post-operative nausea/vomiting', 'Parkinsonism (rigidity/tremor)', 'Ophthalmology (cycloplegia)'],
            sideEffects: ['Sedation/drowsiness', 'Dry mouth', 'Blurred vision', 'Urinary retention', 'Confusion (elderly)', 'Hallucinations'],
            contraindications: ['Glaucoma', 'Prostatic hypertrophy', 'Elderly patients (confusion risk)', 'Paralytic ileus'],
            dose: '0.3–0.6 mg SC/IM as premedication; 1.5 mg transdermal patch for motion sickness',
            mnemonics: 'SCOPOlamine = SCOPE out nausea — best for motion sickness',
            notes: 'Unlike atropine, causes CNS depression (sedation/amnesia) at therapeutic doses. Drug of choice for motion sickness. Transdermal patch placed behind ear provides 72-hour protection.'
        },
        'Ipratropium bromide': {
            class: 'Semisynthetic / Quaternary anticholinergic bronchodilator',
            mechanism: 'Quaternary ammonium anticholinergic. Does not cross BBB. Blocks muscarinic receptors in bronchial smooth muscle → bronchodilation. Also reduces mucus secretion.',
            indications: ['COPD (first-line bronchodilator)', 'Asthma (add-on to beta-agonists)', 'Rhinorrhoea', 'Acute severe asthma (combined with salbutamol)'],
            sideEffects: ['Dry mouth', 'Urinary retention', 'Constipation', 'Blurred vision (if sprayed in eyes)', 'Paradoxical bronchospasm (rare)'],
            contraindications: ['Narrow-angle glaucoma (if nebulised)', 'Prostatic hypertrophy (use caution)', 'Hypersensitivity to atropine'],
            dose: '20–40 mcg inhaled 3–4 times daily; 0.25–0.5 mg nebulised in acute COPD',
            mnemonics: 'IPRAtropium = Inhaled PRAtropine for COPD',
            notes: 'Preferred bronchodilator in COPD over beta-agonists. Quaternary structure prevents systemic/CNS absorption. Onset slower than salbutamol (~15–30 min) but duration longer (~6 hours).'
        },
        'Tiotropium bromide': {
            class: 'Long-acting muscarinic antagonist (LAMA) / Quaternary anticholinergic',
            mechanism: 'Quaternary anticholinergic with kinetic selectivity for M3 receptors (dissociates very slowly from M3 but faster from M2). Once-daily dosing due to very slow dissociation.',
            indications: ['COPD (maintenance — first-line)', 'Asthma (add-on in severe cases)'],
            sideEffects: ['Dry mouth (most common)', 'Urinary retention', 'Constipation', 'Tachycardia', 'Nasopharyngitis'],
            contraindications: ['Narrow-angle glaucoma', 'Bladder neck obstruction', 'Hypersensitivity'],
            dose: '18 mcg inhaled once daily (HandiHaler) or 2.5/5 mcg (Respimat)',
            mnemonics: 'TIOtropium = TIO = Takes effect In One (daily dose)',
            notes: 'LAMA — mainstay of COPD maintenance therapy. Kinetic selectivity: slow off-rate at M3, faster at M2 → bronchodilation without excessive tachycardia. Significantly reduces COPD exacerbations.'
        },
        'Cyclopentolate': {
            class: 'Synthetic muscarinic antagonist / Mydriatic-cycloplegic',
            mechanism: 'Competitive muscarinic antagonist at iris sphincter and ciliary muscle. Produces mydriasis and cycloplegia. Faster onset and shorter duration than atropine.',
            indications: ['Refraction in children (cycloplegia)', 'Fundus examination (mydriasis)', 'Uveitis (prevent synechiae)'],
            sideEffects: ['Blurred vision', 'Photophobia', 'CNS effects in children (agitation, hallucinations)', 'Increased IOP'],
            contraindications: ['Narrow-angle glaucoma', 'Hypersensitivity'],
            dose: '0.5–2% eye drops; 1–2 drops, repeated after 5–10 min',
            mnemonics: 'CYCLOpentolate = CYCLOplegia (preferred for refraction in kids)',
            notes: 'Preferred cycloplegic for refraction in children due to adequate cycloplegia and shorter duration than atropine. CNS toxicity possible in children — use 0.5% in neonates.'
        },
        'Tropicamide': {
            class: 'Synthetic muscarinic antagonist / Shortest-acting mydriatic',
            mechanism: 'Short-acting competitive muscarinic antagonist. Produces rapid mydriasis with minimal cycloplegia. Shortest duration of all mydriatics.',
            indications: ['Fundus examination (mydriasis)', 'Diagnostic purposes in adults'],
            sideEffects: ['Blurred vision', 'Photophobia', 'Transient stinging', 'Increased IOP (angle-closure glaucoma risk)'],
            contraindications: ['Narrow-angle glaucoma', 'Contact lens wearers during instillation'],
            dose: '0.5–1% eye drops; 1–2 drops, repeated after 5 min',
            mnemonics: 'TROPicamide = TROPical (quick) — shortest duration mydriatic',
            notes: 'Drug of choice for routine fundus examination due to short duration (~3–6 hours). Inadequate cycloplegia for refraction in children. Recovery of vision faster than other mydriatics.'
        },
        'Oxybutynin': {
            class: 'Synthetic anticholinergic / Urinary antispasmodic',
            mechanism: 'Antimuscarinic (M1, M2, M3) with direct smooth muscle relaxant effect on bladder detrusor. Also local anaesthetic properties. Reduces uninhibited bladder contractions.',
            indications: ['Overactive bladder (urge incontinence)', 'Neurogenic bladder', 'Bladder spasms'],
            sideEffects: ['Dry mouth (very common)', 'Constipation', 'Blurred vision', 'CNS effects (confusion, cognitive impairment — especially elderly)', 'Urinary retention'],
            contraindications: ['Urinary retention', 'Gastric retention', 'Narrow-angle glaucoma', 'Myasthenia gravis'],
            dose: '5 mg oral 2–3 times daily (IR); 5–30 mg once daily (XL); 3.9 mg/day transdermal',
            mnemonics: 'OXYbutynin = OXY (oxidizes bladder spasms) — overactive bladder',
            notes: 'First-line for overactive bladder but high anticholinergic side effects (especially CNS in elderly). Extended-release and transdermal formulations improve tolerability. Avoid in elderly if possible.'
        },
        'Tolterodine': {
            class: 'Synthetic competitive muscarinic antagonist / Urinary antispasmodic',
            mechanism: 'Competitive antagonist at muscarinic receptors with relative selectivity for bladder over salivary glands. Metabolised to active 5-hydroxymethyl metabolite.',
            indications: ['Overactive bladder (urge incontinence)', 'Urinary frequency/urgency'],
            sideEffects: ['Dry mouth (less than oxybutynin)', 'Constipation', 'Headache', 'Blurred vision', 'Somnolence'],
            contraindications: ['Urinary retention', 'Gastric retention', 'Narrow-angle glaucoma'],
            dose: '2 mg oral twice daily; 4 mg extended-release once daily',
            mnemonics: 'TOLTEROdine = TOLERATE better — fewer side effects than oxybutynin',
            notes: 'Better tolerated than oxybutynin with similar efficacy. Relative bladder selectivity leads to less dry mouth. Extended-release formulation preferred for improved tolerability.'
        },
        'Trihexyphenidyl': {
            class: 'Synthetic anticholinergic / Antiparkinsonian',
            mechanism: 'Centrally acting muscarinic antagonist. Reduces relative cholinergic excess in striatum caused by dopamine deficiency in Parkinsonism. Also has antihistaminic and local anaesthetic properties.',
            indications: ['Parkinsonism (drug-induced — drug of choice)', 'Drug-induced extrapyramidal symptoms (EPS)', 'Parkinson disease (adjunct to levodopa)'],
            sideEffects: ['Dry mouth', 'Blurred vision', 'Urinary retention', 'Constipation', 'Confusion', 'Hallucinations', 'Euphoria/abuse potential'],
            contraindications: ['Narrow-angle glaucoma', 'Tardive dyskinesia (worsens)', 'Elderly (CNS side effects)', 'Prostatic hypertrophy'],
            dose: '1 mg orally daily, titrated to 6–10 mg/day in divided doses',
            mnemonics: 'TRIHEXYphenidyl = Try HEXING (blocking) cholinergic tremors',
            notes: 'Drug of choice for drug-induced Parkinsonism (e.g., from antipsychotics). Worsens tardive dyskinesia — never use for TD. Tremor responds better than bradykinesia/rigidity.'
        },
        'Glycopyrrolate': {
            class: 'Synthetic quaternary anticholinergic',
            mechanism: 'Quaternary ammonium compound — does not cross BBB (no CNS effects). Potent peripheral antimuscarinic. Long duration of action.',
            indications: ['Premedication (reduce secretions — preferred over atropine for no CNS effects)', 'Peptic ulcer (reduce acid secretion)', 'Excessive drooling (sialorrhea)', 'Used with neostigmine (prevents bradycardia)'],
            sideEffects: ['Dry mouth', 'Urinary retention', 'Constipation', 'Tachycardia', 'Blurred vision — but NO CNS effects'],
            contraindications: ['Glaucoma', 'Myasthenia gravis', 'Paralytic ileus'],
            dose: '0.2–0.4 mg IV/IM as premedication; 1–2 mg oral twice daily for drooling',
            mnemonics: 'GLYCOpyrrolate = GLYCO = No CNS (Quaternary = Quarantined from brain)',
            notes: 'Preferred over atropine as premedication when CNS effects are undesirable. Does not cause post-operative confusion. Given with neostigmine 1:5 ratio (0.2 mg glycopyrrolate : 1 mg neostigmine).'
        },
        'Dicyclomine': {
            class: 'Synthetic anticholinergic / Antispasmodic',
            mechanism: 'Antimuscarinic with direct smooth muscle relaxant effect on GI tract. Reduces intestinal motility and spasm. Less potent antimuscarinic than atropine.',
            indications: ['Irritable bowel syndrome', 'Infantile colic', 'Functional GI disorders'],
            sideEffects: ['Dry mouth', 'Dizziness', 'Blurred vision', 'Nausea', 'Tachycardia', 'Urinary retention'],
            contraindications: ['Infants under 6 months (respiratory depression risk)', 'Glaucoma', 'Myasthenia gravis'],
            dose: '10–20 mg oral 3–4 times daily (adults)',
            mnemonics: 'DICYCLOmine = Dial down CYCLIC bowel spasms',
            notes: 'Contraindicated in infants under 6 months — deaths reported due to respiratory distress and apnoea. Primary use is IBS. Less systemic anticholinergic effects due to low oral bioavailability.'
        },
        // ── GANGLIONIC DRUGS ──────────────────────────────────────
        'Nicotine (small dose)': {
            class: 'Ganglionic stimulant / Nicotinic agonist',
            mechanism: 'At low doses, stimulates nicotinic receptors at autonomic ganglia and NMJ. Initial depolarisation → ganglionic stimulation. Stimulates adrenal medulla to release catecholamines.',
            indications: ['Nicotine replacement therapy (patches, gum, lozenge)', 'Smoking cessation'],
            sideEffects: ['Nausea', 'Vomiting', 'Dizziness', 'Palpitations', 'Hypertension', 'Tachycardia'],
            contraindications: ['Recent MI', 'Severe arrhythmias', 'Pregnancy', 'Oropharyngeal inflammation (gum/lozenge)'],
            dose: 'NRT: 2–4 mg gum as needed; 7–21 mg/24h patches',
            mnemonics: 'Low Nicotine = Lights up ganglia (stimulates)',
            notes: 'Biphasic action: small dose stimulates ganglia; large dose blocks (depolarisation blockade). Nicotinic receptors named after nicotine. Important in smoking cessation NRT programs.'
        },
        'Nicotine (large dose)': {
            class: 'Ganglionic blocker / Persistent depolarizing blocker',
            mechanism: 'At large doses, causes persistent depolarisation of ganglionic nicotinic receptors → desensitisation and blockade. Follows initial stimulation phase. Can cause autonomic ganglionic paralysis.',
            indications: ['No therapeutic use — toxicological importance'],
            sideEffects: ['Ganglionic blockade', 'Hypotension', 'Bradycardia or tachycardia', 'Paralytic ileus', 'Urinary retention', 'Death from respiratory muscle paralysis'],
            contraindications: ['Not used therapeutically'],
            dose: 'Toxic dose: variable; acute nicotine poisoning can be fatal',
            mnemonics: 'High Nicotine = Halts ganglia (blocks — depolarising block)',
            notes: 'Nicotine poisoning (e.g., accidental ingestion of concentrated nicotine products) follows a biphasic course: initial stimulation then profound ganglionic blockade. Treatment is supportive.'
        },
        'Varenicline': {
            class: 'Partial nicotinic receptor agonist / Smoking cessation agent',
            mechanism: 'Selective partial agonist at α4β2 nicotinic ACh receptors. Partial agonism reduces withdrawal symptoms; competitive antagonism blocks nicotine binding from cigarettes, reducing reward.',
            indications: ['Smoking cessation (most effective pharmacotherapy)'],
            sideEffects: ['Nausea (most common)', 'Insomnia', 'Vivid/abnormal dreams', 'Headache', 'Neuropsychiatric effects (depression, suicidal ideation — black box warning, now updated)', 'Cardiovascular events (controversial)'],
            contraindications: ['Severe renal impairment (dose reduction)', 'Caution in psychiatric disorders', 'Pregnancy'],
            dose: '0.5 mg once daily for 3 days → 0.5 mg twice daily for 4 days → 1 mg twice daily for 12 weeks',
            mnemonics: 'VAREnicline = VARiable action — partial agonist (best for quitting)',
            notes: 'Most effective single pharmacotherapy for smoking cessation (superior to bupropion and NRT alone). Neuropsychiatric warnings have been updated — now considered acceptable even in patients with psychiatric disorders when properly monitored.'
        },
        'Hexamethonium': {
            class: 'Ganglionic blocker / Competitive nicotinic antagonist',
            mechanism: 'Competitive antagonist at nicotinic receptors in both sympathetic and parasympathetic ganglia. Blocks transmission at all autonomic ganglia simultaneously.',
            indications: ['Historical antihypertensive (now obsolete)', 'Research tool for studying autonomic function'],
            sideEffects: ['Orthostatic hypotension', 'Dry mouth', 'Blurred vision', 'Constipation', 'Urinary retention', 'Impotence', 'Severe postural hypotension'],
            contraindications: ['Not used clinically'],
            dose: 'Obsolete — not used clinically',
            mnemonics: 'HEXA = 6 carbon chain bis-quaternary ammonium',
            notes: 'Historical significance: first effective antihypertensive. Blocks both sympathetic (→ hypotension) and parasympathetic ganglia (→ dry mouth, constipation, urinary retention). Replaced by better drugs.'
        },
        'Mecamylamine': {
            class: 'Ganglionic blocker / Secondary amine (crosses BBB)',
            mechanism: 'Non-competitive ganglionic blocker. Secondary amine (tertiary actually) — crosses BBB unlike quaternary ganglionic blockers. Blocks both sympathetic and parasympathetic ganglia.',
            indications: ['Severe hypertension (historical)', 'Tourette syndrome (off-label)', 'Smoking cessation (investigational)'],
            sideEffects: ['Orthostatic hypotension', 'Constipation', 'Urinary retention', 'CNS effects (tremor, mental changes)', 'Dry mouth'],
            contraindications: ['Coronary insufficiency', 'Renal failure', 'Glaucoma'],
            dose: '2.5 mg oral twice daily initially (historical dosing)',
            mnemonics: 'MECAMYLamine = MECA — crosses brain (secondary amine)',
            notes: 'Unique among ganglionic blockers: crosses BBB (secondary amine). Currently being investigated for Tourette syndrome and as an aid for smoking cessation. Generally obsolete as antihypertensive.'
        },
        // ── ADRENERGIC DRUGS ─────────────────────────────────────
        'Adrenaline': {
            class: 'Catecholamine / Non-selective adrenergic agonist (α1, α2, β1, β2)',
            mechanism: 'Stimulates all adrenergic receptors (α1, α2, β1, β2). α effects: vasoconstriction, mydriasis. β1 effects: increased HR and contractility. β2 effects: bronchodilation, vasodilation, uterine relaxation. Releases catecholamines from adrenal medulla.',
            indications: ['Anaphylaxis (drug of choice — IM)', 'Cardiac arrest (IV)', 'Acute severe asthma', 'Local anaesthetic adjunct (prolongs duration)', 'Angiooedema', 'Glaucoma (topical)'],
            sideEffects: ['Palpitations', 'Hypertension', 'Anxiety/tremor', 'Headache', 'Arrhythmias', 'Pulmonary oedema (overdose)', 'Tissue necrosis (extravasation)'],
            contraindications: ['Narrow-angle glaucoma', 'Hypertension', 'Hyperthyroidism', 'Patients on MAOIs', 'Cocaine toxicity'],
            dose: 'Anaphylaxis: 0.5 mg (500 mcg) IM thigh; Cardiac arrest: 1 mg IV every 3–5 min',
            mnemonics: 'ADRENALINE = Acts on All adrenoceptors (α + β1 + β2)',
            notes: 'Life-saving in anaphylaxis — given IM in anterolateral thigh (not deltoid or buttock). For cardiac arrest, 1 mg IV alternate cycles. The "E" in EpiPen = epinephrine = adrenaline. Always have adrenaline in anaphylaxis kits.'
        },
        'Noradrenaline (Norepinephrine)': {
            class: 'Catecholamine / α1, α2, β1 agonist (no significant β2)',
            mechanism: 'Potent α1 and α2 agonist causing vasoconstriction. Also β1 agonist (cardiac stimulation). Minimal β2 activity. Causes reflex bradycardia due to marked rise in BP via baroreceptors.',
            indications: ['Septic shock (vasopressor of choice)', 'Severe hypotension', 'Norepinephrine reuptake inhibitor antidepressant target'],
            sideEffects: ['Severe hypertension', 'Reflex bradycardia', 'Tissue ischaemia/necrosis (extravasation — give via central line)', 'Reduced renal perfusion', 'Anxiety'],
            contraindications: ['Hypertension', 'Mesenteric/peripheral vascular thrombosis', 'Halothane anaesthesia (arrhythmias)'],
            dose: '0.01–3 mcg/kg/min IV infusion (titrate to MAP ≥65 mmHg in septic shock)',
            mnemonics: 'NorAdrenaline = No β2 (vasoconstriction dominant)',
            notes: 'First-line vasopressor for septic shock. Causes reflex bradycardia (baroreceptor response to hypertension). Marked peripheral vasoconstriction — must give via central venous catheter to avoid tissue necrosis.'
        },
        'Dopamine': {
            class: 'Catecholamine / Dose-dependent adrenergic agonist',
            mechanism: 'Dose-dependent receptor activity: Low (1–5 mcg/kg/min): D1/D2 dopaminergic → renal/mesenteric vasodilation. Moderate (5–10): β1 → cardiac stimulation. High (>10): α1 → vasoconstriction.',
            indications: ['Cardiogenic shock', 'Septic shock (second-line to noradrenaline)', 'Acute heart failure with hypotension', 'Oliguric renal failure (low dose — controversial)'],
            sideEffects: ['Tachyarrhythmias', 'Nausea/vomiting', 'Hypertension (high dose)', 'Tissue necrosis (extravasation)', 'Increased myocardial O2 demand'],
            contraindications: ['Phaeochromocytoma', 'Uncorrected tachyarrhythmias', 'Ventricular fibrillation'],
            dose: '2–20 mcg/kg/min IV infusion; titrate to response',
            mnemonics: 'Dopamine Doses: 1-2-3 rule: D1(renal), β1(cardiac), α1(vascular)',
            notes: 'Classic dose-dependent effects: "renal dose" dopamine concept is now controversial — no proven benefit on renal outcomes. Noradrenaline is now preferred over dopamine in septic shock (fewer arrhythmias).'
        },
        'Dobutamine': {
            class: 'Synthetic catecholamine / β1 selective agonist',
            mechanism: 'Primarily β1 agonist with some β2 and mild α1 activity. Increases cardiac contractility (inotropy) and heart rate. Net effect: increased cardiac output with modest reduction in peripheral resistance.',
            indications: ['Cardiogenic shock', 'Acute decompensated heart failure', 'Cardiac stress testing (dobutamine stress echo)', 'Septic shock with low cardiac output'],
            sideEffects: ['Tachycardia', 'Arrhythmias', 'Hypertension or hypotension', 'Angina', 'Headache', 'Tremor'],
            contraindications: ['Hypertrophic obstructive cardiomyopathy', 'Uncorrected hypovolaemia', 'Tachyarrhythmias'],
            dose: '2.5–20 mcg/kg/min IV infusion',
            mnemonics: 'DOBUTamine = DO BOOSTamine — Boosts cardiac output (β1 inotropy)',
            notes: 'Improves cardiac output without major vasoconstriction. Preferred inotrope in cardiogenic shock and acute heart failure. Half-life ~2 min (short — easily titrated). Used in dobutamine stress echocardiography to detect CAD.'
        },
        'Isoprenaline': {
            class: 'Catecholamine / Non-selective β agonist (β1 + β2)',
            mechanism: 'Equally potent at β1 and β2 receptors. No α activity. β1: increases HR and contractility. β2: bronchodilation and peripheral vasodilation. Net BP effect: systolic rises, diastolic falls.',
            indications: ['Complete heart block (temporary bridge)', 'Bradycardia refractory to atropine', 'Bronchospasm (historical — replaced by selective β2 agonists)', 'Torsades de Pointes'],
            sideEffects: ['Tachyarrhythmias', 'Palpitations', 'Tremor', 'Headache', 'Flushing', 'Hypotension (diastolic)'],
            contraindications: ['Angina pectoris', 'Tachyarrhythmias', 'Digitalis toxicity'],
            dose: '1–10 mcg/min IV infusion for bradycardia/heart block',
            mnemonics: 'ISOprenaline = ISOlated β (no alpha) — heart block bridge',
            notes: 'Increases both HR and contractility but vasodilates peripherally. Pulse pressure widens. Used as temporary bridge for complete heart block until pacing available. Now largely replaced for asthma by selective β2 agonists.'
        },
        'Salbutamol (Albuterol)': {
            class: 'Selective β2 adrenergic agonist (short-acting — SABA)',
            mechanism: 'Selective β2 agonist (β2:β1 selectivity ~1000:1). Relaxes bronchial smooth muscle via cAMP. Also stabilises mast cells. Uterine relaxation (tocolysis). Some metabolic effects (hypokalaemia, hyperglycaemia).',
            indications: ['Acute asthma (reliever — first-line)', 'COPD (bronchospasm relief)', 'Premature labour (tocolysis)', 'Hyperkalaemia (drives K+ into cells)', 'Exercise-induced bronchoconstriction'],
            sideEffects: ['Tremor', 'Tachycardia', 'Hypokalaemia (high doses)', 'Headache', 'Palpitations', 'Hyperglycaemia', 'Paradoxical bronchospasm (rare)'],
            contraindications: ['Hypersensitivity', 'Caution with tachyarrhythmias'],
            dose: '100–200 mcg inhaled as needed (MDI); 2.5–5 mg nebulised for acute asthma',
            mnemonics: 'SALButamol = SALvation for acute asthma (SABA)',
            notes: 'Most commonly used bronchodilator worldwide. Onset within 5 minutes (inhaled). Duration 4–6 hours. Overuse (>2 canisters/month) indicates poorly controlled asthma. Hypokalaemia risk with high-dose nebulisation — monitor electrolytes.'
        },
        'Salmeterol': {
            class: 'Selective β2 adrenergic agonist (long-acting — LABA)',
            mechanism: 'Long-acting selective β2 agonist. Has a long lipophilic side chain that anchors it to the receptor — provides ~12 hours of bronchodilation. Slow onset (~15 min).',
            indications: ['Asthma (add-on to ICS — never monotherapy)', 'COPD maintenance', 'Nocturnal asthma', 'Exercise-induced bronchoconstriction prevention'],
            sideEffects: ['Tremor', 'Palpitations', 'Headache', 'Hypokalaemia', 'Worsening of asthma control if used as monotherapy'],
            contraindications: ['Monotherapy in asthma (black box warning — must combine with ICS)', 'Tachyarrhythmias'],
            dose: '50 mcg inhaled twice daily (via Accuhaler)',
            mnemonics: 'SALMeterol = SALMON — stays long in bronchi (LABA)',
            notes: 'NEVER use as monotherapy in asthma — significantly increases risk of asthma-related death (SMART trial). Always combine with inhaled corticosteroid (ICS). Onset too slow for acute attacks — use SABA for rescue.'
        },
        'Ephedrine': {
            class: 'Indirect sympathomimetic (mixed acting)',
            mechanism: 'Indirect sympathomimetic: releases noradrenaline from sympathetic nerve terminals AND directly stimulates adrenergic receptors. Crosses BBB (CNS stimulant). Tachyphylaxis develops with repeated use.',
            indications: ['Spinal anaesthesia-induced hypotension', 'Nasal decongestant', 'Bronchospasm (historical — replaced)', 'Stress incontinence'],
            sideEffects: ['Hypertension', 'Tachycardia', 'Insomnia', 'Tremor', 'Anxiety', 'Urinary retention', 'Tachyphylaxis'],
            contraindications: ['MAOIs (hypertensive crisis)', 'Hypertension', 'Thyrotoxicosis', 'Ischaemic heart disease', 'Closed-angle glaucoma'],
            dose: '5–25 mg IV for spinal hypotension',
            mnemonics: 'EPHEDrine = EPH(emeral) — indirect, crosses BBB, tachyphylaxis',
            notes: 'Classic mixed-acting sympathomimetic. Tachyphylaxis (rapid tolerance) occurs with repeated doses as noradrenaline stores deplete. Unlike adrenaline, orally active and long-acting. Used in anaesthesia for spinal hypotension.'
        },
        'Amphetamine': {
            class: 'Indirect sympathomimetic / CNS stimulant',
            mechanism: 'Releases catecholamines (especially dopamine and noradrenaline) from nerve terminals, inhibits reuptake, and has weak MAO inhibition. Powerful CNS stimulant via dopaminergic and noradrenergic pathways.',
            indications: ['ADHD (controlled substance)', 'Narcolepsy', 'Historical: obesity, depression — now obsolete'],
            sideEffects: ['Insomnia', 'Anorexia', 'Hypertension', 'Tachycardia', 'Psychosis (with abuse)', 'Addiction/dependence', 'Stereotyped behavior'],
            contraindications: ['Cardiovascular disease', 'Hypertension', 'MAOIs', 'Anxiety disorders', 'Hyperthyroidism'],
            dose: 'ADHD: 5–60 mg/day orally (controlled substance)',
            mnemonics: 'AMPHETAMINE = AMPlifies noradrenaline/dopamine',
            notes: 'High abuse potential (Schedule II in USA). Dopamine release in nucleus accumbens mediates euphoria and addiction. Amphetamine psychosis resembles schizophrenia. Useful for ADHD (paradoxical calming effect) and narcolepsy.'
        },
        'Methylphenidate': {
            class: 'Indirect sympathomimetic / CNS stimulant',
            mechanism: 'Blocks reuptake of dopamine and noradrenaline from synaptic cleft. More dopamine-selective than amphetamine. CNS stimulant with less peripheral sympathomimetic activity.',
            indications: ['ADHD (drug of choice in children)', 'Narcolepsy'],
            sideEffects: ['Insomnia', 'Anorexia/growth suppression', 'Tachycardia', 'Headache', 'Tics (may exacerbate)', 'Hypertension'],
            contraindications: ['MAOIs', 'Glaucoma', 'Motor tics/Tourette syndrome', 'Severe anxiety', 'Cardiovascular disease'],
            dose: '5–10 mg oral twice daily (short-acting); 18–54 mg once daily (extended-release)',
            mnemonics: 'METHYLphenidate = METHYL-fix for ADHD (Ritalin)',
            notes: 'Drug of choice for ADHD in children. Works by reuptake inhibition (unlike amphetamine which causes release). Ritalin. Drug holiday (weekends/summer) may reduce growth suppression. Monitor height/weight in children.'
        },
        // ── ALPHA BLOCKERS ────────────────────────────────────────
        'Phenoxybenzamine': {
            class: 'Irreversible non-selective α-adrenergic blocker / β-haloalkylamine',
            mechanism: 'Alkylates α1 and α2 receptors irreversibly (covalent bond). Non-equilibrium blockade. Blocks α2 presynaptically → increased noradrenaline release → reflex tachycardia. Duration 24–48 hours.',
            indications: ['Phaeochromocytoma (preoperative preparation — drug of choice)', 'Inoperable phaeochromocytoma', 'Hypertensive crisis due to catecholamine excess'],
            sideEffects: ['Orthostatic hypotension', 'Reflex tachycardia', 'Nasal congestion', 'Miosis', 'Retrograde ejaculation', 'Fatigue'],
            contraindications: ['Hypotension', 'Compensatory hypertension', 'Severe atherosclerosis'],
            dose: '10 mg oral daily, titrated to 40–100 mg/day for phaeochromocytoma prep',
            mnemonics: 'PHENOXYbenzamine = PHENOmally long lasting (irreversible α blocker)',
            notes: 'Only irreversible α-blocker in clinical use. Drug of choice for preoperative preparation of phaeochromocytoma patients — started 1–2 weeks before surgery. β-blocker added after (never before) to control tachycardia. Never give β-blocker first — unopposed α stimulation causes hypertensive crisis.'
        },
        'Phentolamine': {
            class: 'Reversible non-selective α-adrenergic blocker / Imidazoline',
            mechanism: 'Competitive antagonist at α1 and α2 receptors. Short-acting. Blocks both pre- and post-synaptic α receptors → pronounced reflex tachycardia. Also has direct cardiac stimulant effects.',
            indications: ['Phaeochromocytoma (diagnostic test — historical)', 'Hypertensive crisis due to MAOIs + tyramine', 'Reversal of local anaesthetic (dental)', 'Clonidine withdrawal hypertension'],
            sideEffects: ['Hypotension', 'Reflex tachycardia', 'Nasal congestion', 'Nausea', 'Arrhythmias'],
            contraindications: ['Ischaemic heart disease (tachycardia)', 'Hypotension'],
            dose: '5 mg IV/IM for phaeochromocytoma crisis; 1.7–3.4 mg submucosal dental',
            mnemonics: 'PHENTolamine = Fast (reversible) PHENotype vs phenoxybenzamine',
            notes: 'Reversible, short-acting (unlike phenoxybenzamine). Regitine test (5 mg IV — fall >35/25 mmHg = phaeochromocytoma) is now largely replaced by biochemical testing. Still used for MAOI-induced hypertensive emergencies.'
        },
        'Prazosin': {
            class: 'Selective α1 adrenergic blocker (competitive)',
            mechanism: 'Competitive selective α1 antagonist (post-synaptic). Does not block presynaptic α2 — less reflex tachycardia than non-selective blockers. Reduces peripheral vascular resistance.',
            indications: ['Hypertension', 'Benign prostatic hyperplasia', 'Raynaud phenomenon', 'Congestive heart failure (adjunct)', 'PTSD nightmares'],
            sideEffects: ['First-dose phenomenon (severe orthostatic hypotension, syncope)', 'Dizziness', 'Headache', 'Palpitations', 'Fluid retention'],
            contraindications: ['Hypotension', 'Hypersensitivity'],
            dose: '0.5 mg at bedtime first dose; titrate to 2–20 mg/day in divided doses',
            mnemonics: 'PRAZosin = PRAZ (first-dose CRAZE) — first-dose hypotension!',
            notes: 'First-dose phenomenon: severe orthostatic hypotension, dizziness, syncope after first dose. Always start with small dose at bedtime. α1 selective → less reflex tachycardia. Selective α1 blockers also used in BPH to relax bladder neck/prostate smooth muscle.'
        },
        'Tamsulosin': {
            class: 'α1A-selective adrenergic blocker',
            mechanism: 'Highly selective for α1A subtype (predominant in prostate and bladder neck) over α1B (blood vessels). Relaxes smooth muscle in prostate and bladder neck → improved urine flow with minimal BP effect.',
            indications: ['Benign prostatic hyperplasia (drug of choice — uro-selective)', 'Ureteric stones (facilitates passage)'],
            sideEffects: ['Retrograde ejaculation', 'Dizziness', 'Rhinitis', 'Less orthostatic hypotension than non-selective α1 blockers', 'Intraoperative floppy iris syndrome (IFIS) in cataract surgery'],
            contraindications: ['Hypersensitivity', 'Severe hepatic impairment'],
            dose: '0.4 mg orally once daily after same meal each day',
            mnemonics: 'TAMsulosin = TAMe the prostate (uro-selective α1A)',
            notes: 'Preferred α-blocker for BPH due to uroselectivity (α1A > α1B) — less cardiovascular side effects. IMPORTANT: inform ophthalmologist before cataract surgery — causes intraoperative floppy iris syndrome (IFIS) even if stopped.'
        },
        'Ergotamine': {
            class: 'Ergot alkaloid / α-adrenergic partial agonist + 5-HT agonist',
            mechanism: 'Partial agonist/antagonist at α-adrenergic and 5-HT receptors. Causes prolonged vasoconstriction. At therapeutic doses, reverses dilated cranial vessels in migraine.',
            indications: ['Acute migraine (second-line — replaced by triptans)', 'Cluster headache'],
            sideEffects: ['Nausea/vomiting', 'Ergotism: peripheral vasoconstriction, gangrene', 'Fibrosis (retroperitoneal, cardiac valvular)', 'Rebound headache (medication overuse headache)', 'Coronary spasm'],
            contraindications: ['Pregnancy (oxytocic — causes abortion)', 'Peripheral vascular disease', 'Coronary artery disease', 'Hypertension', 'MAOIs', 'Strong CYP3A4 inhibitors (e.g. ketoconazole, erythromycin)'],
            dose: '1–2 mg oral/sublingual at onset of migraine; maximum 6 mg/attack, 10 mg/week',
            mnemonics: 'ERGOtamine = ERGO (energy) — old migraine drug with serious ergotism risk',
            notes: 'Ergotism (St Anthony\'s fire): burning pain in extremities, gangrene — historical epidemic from contaminated rye. Now rare with proper dosing. Replaced by triptans for migraine due to better safety profile. Strongly teratogenic/abortifacient.'
        },
        // ── BETA BLOCKERS ──────────────────────────────────────────
        'Propranolol': {
            class: 'Non-selective β-adrenergic blocker (β1 + β2) / First generation',
            mechanism: 'Non-selective competitive antagonist at β1 and β2 receptors. Reduces heart rate, contractility, and renin release. Membrane-stabilising activity (local anaesthetic). Lipophilic — crosses BBB.',
            indications: ['Hypertension', 'Angina pectoris', 'Post-MI (reduces mortality)', 'Arrhythmias (SVT, AF rate control)', 'Migraine prophylaxis', 'Thyrotoxicosis (symptom control)', 'Anxiety/performance fear', 'Essential tremor', 'Phaeochromocytoma (after α-blockade)'],
            sideEffects: ['Bradycardia', 'Bronchoconstriction (β2 blockade)', 'Cold extremities', 'Fatigue', 'Masking of hypoglycaemia symptoms', 'Vivid dreams/nightmares (lipophilic)', 'Impotence'],
            contraindications: ['Asthma/COPD', 'AV block (2nd/3rd degree)', 'Phaeochromocytoma without prior α-blockade', 'Uncontrolled heart failure', 'Severe bradycardia'],
            dose: 'Hypertension: 40–320 mg/day in divided doses; Migraine: 40–240 mg/day',
            mnemonics: 'PROPranolol = PROtotype beta blocker — blocks ALL β',
            notes: 'Prototype beta-blocker. Non-selective (β1+β2) — causes bronchoconstriction, avoid in asthma. Lipophilic — crosses BBB (CNS side effects). In thyrotoxicosis, controls sympathetic symptoms rapidly. MUST add α-blocker before propranolol in phaeochromocytoma.'
        },
        'Metoprolol': {
            class: 'Cardioselective β1 blocker / Second generation',
            mechanism: 'Selective β1 antagonist (cardioselective). Significantly less β2 blockade than propranolol. Lipophilic. Reduces HR, AV conduction, and renin release. No ISA.',
            indications: ['Hypertension', 'Angina', 'Heart failure (MERIT-HF — reduces mortality)', 'Post-MI', 'AF/flutter rate control', 'Migraine prophylaxis', 'SVT'],
            sideEffects: ['Bradycardia', 'Fatigue', 'Cold extremities', 'Dizziness', 'Bronchoconstriction (less than propranolol — still use caution in asthma)', 'Depression'],
            contraindications: ['Severe bradycardia', 'High-degree AV block', 'Cardiogenic shock', 'Decompensated heart failure (start low/slow in stable HF)'],
            dose: 'Hypertension: 50–200 mg/day; Heart failure: start 12.5–25 mg, titrate up slowly',
            mnemonics: 'METOprolol = METro card — mainly for the HEART (β1 selective)',
            notes: 'One of the most widely used beta-blockers. β1 selective — safer in mild asthma than propranolol (but still use with caution). Significantly reduces mortality in heart failure (use metoprolol succinate/extended release).'
        },
        'Atenolol': {
            class: 'Cardioselective β1 blocker / Second generation (hydrophilic)',
            mechanism: 'Selective β1 antagonist. Hydrophilic — does NOT cross BBB well. Excreted renally. Once-daily dosing. No membrane-stabilising activity. No ISA.',
            indications: ['Hypertension', 'Angina', 'Post-MI', 'AF/flutter rate control', 'Tachyarrhythmias'],
            sideEffects: ['Bradycardia', 'Fatigue', 'Cold extremities', 'Less CNS side effects (hydrophilic)', 'Bronchoconstriction (less risk)'],
            contraindications: ['Severe bradycardia', 'AV block', 'Asthma (use cautiously)', 'Renal failure (dose reduction)'],
            dose: '25–100 mg oral once daily',
            mnemonics: 'ATEnolol = A-Tenol — ATE once (once daily, hydrophilic)',
            notes: 'Hydrophilic — fewer CNS side effects (insomnia, nightmares) than propranolol/metoprolol. Renally excreted — dose reduce in renal failure. Once-daily dosing. Good compliance.'
        },
        'Labetalol': {
            class: 'Combined α1 and non-selective β blocker / Third generation',
            mechanism: 'Blocks α1, β1, and β2 receptors. Ratio α:β blockade = 1:3 (oral) to 1:7 (IV). Net effect: vasodilation (α1 blockade) + reduced cardiac output (β blockade) → BP falls without reflex tachycardia.',
            indications: ['Hypertensive emergencies', 'Hypertension in pregnancy (drug of choice for IV use)', 'Phaeochromocytoma', 'Aortic dissection', 'Post-operative hypertension'],
            sideEffects: ['Orthostatic hypotension', 'Bradycardia', 'Scalp tingling (IV)', 'Hepatotoxicity (rare)', 'Bronchoconstriction'],
            contraindications: ['Asthma/COPD', 'Severe bradycardia', 'Cardiogenic shock', 'AV block'],
            dose: 'Hypertensive emergency: 20 mg IV, then 40–80 mg every 10 min (max 300 mg); 100–400 mg oral twice daily',
            mnemonics: 'LABEtalol = LABEL says both α and β (combined blocker)',
            notes: 'Useful where both α and β blockade is needed (e.g., phaeochromocytoma surgery, cocaine-induced hypertension). Drug of choice for IV hypertensive emergency in pregnancy. Unlike pure β-blockers, does not increase peripheral resistance.'
        },
        'Carvedilol': {
            class: 'Combined α1 and non-selective β blocker / Third generation (antioxidant)',
            mechanism: 'Blocks α1, β1, and β2 receptors. Also has antioxidant properties. In heart failure, reduces preload (α1), afterload (α1+β), and HR/contractility (β). Improves LV remodelling.',
            indications: ['Heart failure (reduces mortality — COPERNICUS trial)', 'Post-MI LV dysfunction', 'Hypertension'],
            sideEffects: ['Dizziness', 'Fatigue', 'Hypotension', 'Bradycardia', 'Weight gain', 'Bronchoconstriction'],
            contraindications: ['Asthma', 'Severe bradycardia', 'Decompensated heart failure (start when stable)', 'AV block'],
            dose: 'Heart failure: 3.125 mg twice daily initially, titrate to 25–50 mg twice daily over weeks',
            mnemonics: 'CARVEdilol = CARVEs out heart failure (combined α+β, antioxidant)',
            notes: 'Preferred beta-blocker for heart failure over non-selective ones. Antioxidant properties may contribute to benefit. Must start at very low dose in heart failure and titrate slowly. Proven mortality benefit in systolic heart failure.'
        },
        'Bisoprolol': {
            class: 'Highly cardioselective β1 blocker / Second generation',
            mechanism: 'Highly selective β1 antagonist (highest β1 selectivity among clinical beta-blockers). No ISA, no MSA. Hydrophilic. Once-daily dosing.',
            indications: ['Heart failure (CIBIS-II — mortality reduction)', 'Hypertension', 'Angina', 'AF rate control'],
            sideEffects: ['Bradycardia', 'Fatigue', 'Cold extremities', 'Dizziness', 'Minimal bronchoconstriction risk'],
            contraindications: ['AV block', 'Severe bradycardia', 'Sick sinus syndrome', 'Cardiogenic shock'],
            dose: 'Heart failure: 1.25 mg once daily initially, titrate to 10 mg once daily; Hypertension: 5–10 mg once daily',
            mnemonics: 'BISOProlol = BISO = β1 Isolator (most cardioselective)',
            notes: 'One of three beta-blockers with proven mortality benefit in heart failure (with carvedilol and metoprolol succinate). Most cardioselective — can be used cautiously in mild asthma. Hydrophilic — fewer CNS effects.'
        },
        'Esmolol': {
            class: 'Ultra-short-acting cardioselective β1 blocker',
            mechanism: 'Selective β1 blocker with extremely short half-life (~9 minutes). Rapidly hydrolysed by red blood cell esterases. Allows precise titration and quick offset.',
            indications: ['Acute rate control (SVT, AF/flutter)', 'Perioperative tachycardia/hypertension', 'Aortic dissection (acute)', 'Thyroid storm'],
            sideEffects: ['Bradycardia', 'Hypotension', 'Injection site reactions', 'Bronchospasm'],
            contraindications: ['Severe bradycardia', 'AV block', 'Asthma', 'Cardiogenic shock'],
            dose: '500 mcg/kg IV loading dose over 1 min, then 50–200 mcg/kg/min infusion',
            mnemonics: 'ESMolol = ESCapable (easily reversible) — ultra short acting',
            notes: 'Drug of choice when titratability and reversibility are needed (e.g. perioperative). Metabolised by plasma esterases (not liver) — safe in hepatic impairment. If adverse effects occur, stop infusion — resolves in ~20 minutes.'
        },
        'Nebivolol': {
            class: 'Cardioselective β1 blocker + NO-releasing vasodilator / Third generation',
            mechanism: 'Highly selective β1 blocker that also stimulates release of nitric oxide (NO) from endothelium → vasodilation. Net effect: reduced BP with less bradycardia and peripheral vasoconstriction. Also antioxidant.',
            indications: ['Hypertension', 'Heart failure (elderly patients)', 'Angina'],
            sideEffects: ['Headache', 'Dizziness', 'Fatigue', 'Bradycardia', 'Paraesthesia'],
            contraindications: ['AV block', 'Severe bradycardia', 'Cardiogenic shock', 'Asthma (use cautiously)'],
            dose: '5 mg oral once daily (2.5 mg in elderly/hepatic impairment)',
            mnemonics: 'NEBIvolol = NEBI = NO-Enhanced Beta Inhibitor (vasodilator)',
            notes: 'Unique vasodilating property via NO release differentiates it from other β-blockers. Better tolerated with less cold extremities and erectile dysfunction than older beta-blockers. Third-generation beta-blocker.'
        },
        'Pindolol': {
            class: 'Non-selective β blocker with intrinsic sympathomimetic activity (ISA)',
            mechanism: 'Non-selective β blocker that also has partial β agonist activity (ISA). At rest: partial agonism → less bradycardia and fewer metabolic effects. Under stress: acts as antagonist.',
            indications: ['Hypertension', 'Angina (where bradycardia is problematic)'],
            sideEffects: ['Less bradycardia (due to ISA)', 'Less cold extremities', 'Less lipid effects', 'Bronchoconstriction (non-selective)', 'Insomnia'],
            contraindications: ['Post-MI (ISA drugs not beneficial)', 'Heart failure (ISA may worsen)', 'Asthma'],
            dose: '5–30 mg oral twice daily',
            mnemonics: 'PINDolol = PARTIAL (ISA) INhibitor = PIND = Partial agonist INcluded',
            notes: 'ISA (intrinsic sympathomimetic activity) = partial agonism. Causes less resting bradycardia. NOT recommended post-MI — ISA may negate cardioprotective benefit. Less metabolic side effects (less hypertriglyceridaemia).'
        },
        'Sotalol': {
            class: 'Non-selective β blocker + Class III antiarrhythmic (K+ channel blocker)',
            mechanism: 'Non-selective β blocker PLUS blocks rapid outward K+ channels (Ikr) → prolongs action potential duration and QT interval. Class II + Class III antiarrhythmic properties.',
            indications: ['Ventricular arrhythmias', 'Atrial fibrillation/flutter (maintenance of sinus rhythm)', 'SVT prevention'],
            sideEffects: ['QT prolongation', 'Torsades de Pointes (proarrhythmia — dose-dependent)', 'Bradycardia', 'Bronchoconstriction', 'Fatigue'],
            contraindications: ['QT prolongation', 'Asthma', 'Hypokalaemia/hypomagnesaemia', 'CrCl <40 ml/min', 'AV block'],
            dose: '80–160 mg oral twice daily; hospital initiation required due to proarrhythmia risk',
            mnemonics: 'SOTAlol = SOTA = Stops Other Tachyarrhythmias (Class II+III)',
            notes: 'Unique dual mechanism. Torsades de Pointes is the most dangerous side effect — risk increases with dose, renal impairment, hypokalaemia. Must be initiated in hospital with ECG monitoring. Correct electrolytes before starting.'
        },
        'Timolol': {
            class: 'Non-selective β blocker (ophthalmic and systemic)',
            mechanism: 'Non-selective β blocker. In the eye, reduces aqueous humour production by ciliary body (β2 blockade). No significant effect on aqueous outflow or pupil size.',
            indications: ['Glaucoma (topical — reduces IOP)', 'Hypertension', 'Post-MI prophylaxis', 'Migraine prophylaxis'],
            sideEffects: ['Topical: Bradycardia, bronchospasm (systemic absorption)', 'Fatigue', 'Cold extremities', 'Depression', 'Masking of hypoglycaemia'],
            contraindications: ['Asthma/COPD', 'AV block', 'Sick sinus syndrome', 'Severe heart failure'],
            dose: '0.25–0.5% eye drops twice daily (glaucoma); 10–60 mg oral/day (systemic)',
            mnemonics: 'TIMolol = TIMe the eye drops (glaucoma beta blocker)',
            notes: 'Most commonly used topical beta-blocker for glaucoma. Significant systemic absorption through nasolacrimal duct → can cause bradycardia and bronchospasm. Nasolacrimal occlusion after instillation reduces systemic absorption.'
        },
        // ── TOPICAL DRUGS FOR GLAUCOMA ────────────────────────────
        'Latanoprost': {
            class: 'Prostaglandin analogue (FP receptor agonist) / Antiglaucoma',
            mechanism: 'Selective FP (prostaglandin F) receptor agonist. Increases uveoscleral outflow of aqueous humour (main mechanism — unlike conventional outflow). Reduces IOP by ~25–35%.',
            indications: ['Open-angle glaucoma (first-line)', 'Ocular hypertension'],
            sideEffects: ['Iris pigmentation (permanent — brown pigment in blue/hazel eyes)', 'Eyelash growth/darkening (hypertrichosis)', 'Conjunctival hyperaemia', 'Periorbital fat atrophy', 'Macular oedema (aphakic eyes)'],
            contraindications: ['Active intraocular inflammation', 'Aphakic/pseudophakic patients at risk for CME'],
            dose: '50 mcg/mL (0.005%) eye drops — ONE drop at NIGHT',
            mnemonics: 'LATAnoprost = LATA (lash — increases lash growth) PRoSTaglandin',
            notes: 'Most widely prescribed IOP-lowering drug globally. Given once at night (evening) — prostaglandin receptors more responsive nocturnally. Iris colour change is permanent — important to warn patients. Can be used in combination with beta-blockers.'
        },
        'Brimonidine': {
            class: 'Selective α2 adrenergic agonist / Antiglaucoma',
            mechanism: 'Selective α2 agonist. Reduces aqueous humour formation AND increases uveoscleral outflow. Also has neuroprotective effects on retinal ganglion cells.',
            indications: ['Open-angle glaucoma (second/third line)', 'Ocular hypertension', 'Adjunct to other antiglaucoma drugs'],
            sideEffects: ['Ocular allergy (common — ~10–20%)', 'Dry mouth', 'Fatigue/drowsiness', 'CNS depression in infants (systemic absorption)', 'Conjunctival hyperaemia'],
            contraindications: ['MAOIs', 'Infants/young children (CNS depression)', 'Cardiovascular disease'],
            dose: '0.1–0.2% eye drops twice to three times daily',
            mnemonics: 'BRIMOnidine = BRIM = BR(eye)M — α2 agonist for glaucoma',
            notes: 'α2 selectivity means no α1 effects (no mydriasis/vasoconstriction). Potential neuroprotection is a researched advantage. Systemic absorption can cause severe CNS depression in infants — AVOID under 2 years. Allergy is common with chronic use.'
        },
        'Dorzolamide': {
            class: 'Topical carbonic anhydrase inhibitor / Antiglaucoma',
            mechanism: 'Inhibits carbonic anhydrase II in ciliary body epithelium → reduces bicarbonate formation → reduced aqueous humour production → decreased IOP. Topical — avoids systemic side effects of oral acetazolamide.',
            indications: ['Open-angle glaucoma (adjunct)', 'Ocular hypertension', 'Glaucoma where beta-blockers are contraindicated'],
            sideEffects: ['Stinging/burning on instillation', 'Bitter taste', 'Superficial punctate keratopathy', 'Allergic reaction', 'Mild systemic sulfonamide effects (rare)'],
            contraindications: ['Sulfonamide allergy (cross-reactivity)', 'Severe renal impairment'],
            dose: '2% eye drops three times daily (monotherapy) or twice daily (adjunct)',
            mnemonics: 'DORZolamide = DORSal to CArbonic anhydrase — topical CAI',
            notes: 'Topical CAI — avoids systemic metabolic acidosis and renal stones of oral acetazolamide. Often combined with timolol (Cosopt = dorzolamide + timolol combination). Does not cause sulfonamide systemic side effects at therapeutic doses.'
        },
        // ── IRREVERSIBLE ANTICHOLINESTERASES (Insecticides/Warfare) ─
        'Carbaryl* (Sevin)': {
            class: 'Irreversible anticholinesterase / Carbamate insecticide',
            mechanism: 'Irreversibly carbamylates the serine hydroxyl group of acetylcholinesterase. Enzyme recovery requires synthesis of new enzyme. Selective insect toxicity due to faster recovery in mammals.',
            indications: ['No therapeutic use — agricultural insecticide', 'Topical: head lice (historical)'],
            sideEffects: ['Organophosphate-like toxicity: SLUDGE syndrome', 'Muscle fasciculations', 'Seizures', 'Respiratory failure (severe poisoning)'],
            contraindications: ['Not used therapeutically'],
            dose: 'Not used therapeutically. Toxic exposure treated with atropine + pralidoxime.',
            mnemonics: 'CARBaryl = CARBamate insecticide (marked * = insecticide)',
            notes: 'Marked with * in ANS classification indicating insecticide. Relatively less toxic to mammals than organophosphates due to faster spontaneous reactivation. Poisoning treated with atropine (for muscarinic effects) and supportive care.'
        },
        'Propoxur* (Baygon)': {
            class: 'Irreversible anticholinesterase / Carbamate insecticide',
            mechanism: 'Carbamate insecticide that carbamylates acetylcholinesterase. Used in household insecticide products. Similar mechanism to carbaryl but more potent.',
            indications: ['No therapeutic use — household insecticide (cockroaches, mosquitoes)'],
            sideEffects: ['Cholinergic toxicity: sweating, salivation, miosis', 'Nausea, vomiting', 'Bradycardia', 'Seizures in severe poisoning'],
            contraindications: ['Not used therapeutically'],
            dose: 'Not used therapeutically. Poisoning: atropine + supportive care.',
            mnemonics: 'PROPoxur = PROPerty pest control (Baygon brand) — carbamate *',
            notes: 'Baygon is the trade name. Household insecticide marked * in ANS classification. Carbamate poisoning responds well to atropine. Pralidoxime is less effective for carbamates than for organophosphates.'
        },
        'Diazinon* (TIK-20)': {
            class: 'Irreversible anticholinesterase / Organophosphate insecticide',
            mechanism: 'Organophosphate that irreversibly phosphorylates acetylcholinesterase. Bioactivated to diazoxon (active form) by hepatic cytochrome P450. Accumulation of ACh at all cholinergic synapses.',
            indications: ['No therapeutic use — agricultural and household insecticide'],
            sideEffects: ['SLUDGE: Salivation, Lacrimation, Urination, Defecation, GI cramps, Emesis', 'Muscle weakness/paralysis', 'Seizures', 'Respiratory failure'],
            contraindications: ['Not used therapeutically'],
            dose: 'Not used therapeutically. Treatment: atropine + pralidoxime + diazepam for seizures.',
            mnemonics: 'DIAZinon = DIAZepam needed for seizures (organophosphate poisoning treatment)',
            notes: 'Marked * (insecticide) in ANS classification. TIK-20 is the trade name used in India. Organophosphate poisoning: "DUMP" the toxin — atropine for secretions, pralidoxime to reactivate cholinesterase (within 24–48 hrs before aging).'
        },
        'Tabun &#163;': {
            class: 'Irreversible anticholinesterase / Organophosphate nerve agent',
            mechanism: 'First synthesised nerve agent (1936, Schrader). Irreversibly inhibits acetylcholinesterase via phosphorylation. Extremely potent — lethal in microgram quantities. Both inhalation and skin absorption.',
            indications: ['No therapeutic use — chemical warfare agent (£ = nerve gas)'],
            sideEffects: ['Immediate: miosis, rhinorrhoea, bronchospasm', 'Systemic: seizures, loss of consciousness, respiratory paralysis', 'Death within minutes at high doses'],
            contraindications: ['Not used therapeutically — weapon of mass destruction'],
            dose: 'Not used therapeutically. Antidotes: atropine + pralidoxime + diazepam.',
            mnemonics: '£ symbol = Chemical warfare nerve gas (Tabun, Sarin, Soman)',
            notes: 'Chemical warfare agent — marked £ in ANS classification. GA in NATO designation. First nerve agent developed. Treated with autoinjectors containing atropine + pralidoxime (Mark 1 kit). Banned under Chemical Weapons Convention.'
        },
        'Sarin &#163;': {
            class: 'Irreversible anticholinesterase / Organophosphate nerve agent',
            mechanism: 'Extremely potent irreversible AChE inhibitor. Binds faster and more tightly than tabun. Very volatile — primarily inhalation exposure. Ages (becomes irreversible) within minutes — pralidoxime must be given IMMEDIATELY.',
            indications: ['No therapeutic use — chemical warfare agent (£ = nerve gas)'],
            sideEffects: ['Pinpoint pupils (miosis)', 'Copious secretions', 'Bronchospasm', 'Seizures', 'Flaccid paralysis', 'Death from respiratory failure'],
            contraindications: ['Not used therapeutically'],
            dose: 'Not used therapeutically. Emergency: atropine 2–4 mg IV repeated, pralidoxime, diazepam.',
            mnemonics: 'SARIn = SARIn = Seriously Acute Respiratory Inhibitor (nerve gas)',
            notes: 'GB in NATO designation. Used in Tokyo subway attack (1995) and Syrian civil war. Most volatile nerve agent — greatest inhalation hazard. Aging occurs within minutes — pralidoxime effectiveness time-critical. Antidote kits: atropine + pralidoxime autoinjectors.'
        },
        'Soman &#163;': {
            class: 'Irreversible anticholinesterase / Organophosphate nerve agent',
            mechanism: 'Most rapidly aging nerve agent — phosphorylated enzyme becomes permanently irreversible within 2–6 minutes. This makes pralidoxime almost useless. Extremely lipophilic — penetrates CNS rapidly.',
            indications: ['No therapeutic use — chemical warfare agent (£ = nerve gas)'],
            sideEffects: ['Same as other nerve agents but faster onset', 'Seizures prominent', 'Rapid death without treatment'],
            contraindications: ['Not used therapeutically'],
            dose: 'Not used therapeutically. Prophylaxis: pyridostigmine pre-treatment (partial protection). Treatment: atropine + diazepam.',
            mnemonics: 'SOMan = SOon permanent (ages fastest — pralidoxime ineffective)',
            notes: 'GD in NATO designation. Fastest aging nerve agent — pralidoxime has minimal benefit. Pyridostigmine bromide used as prophylaxis (pre-treatment) — reversible AChE inhibition protects some enzyme from soman. Diazepam critical for seizure control.'
        },

        // ── ANTICHOLINERGIC — SEMISYNTHETIC ──────────────────────
        'Atropine methonitrate': {
            class: 'Semisynthetic quaternary anticholinergic',
            mechanism: 'Quaternary ammonium derivative of atropine. Does not cross BBB — no CNS effects. Peripheral antimuscarinic actions: reduces secretions, GI spasm, bronchospasm.',
            indications: ['Premedication (reduce salivary/bronchial secretions)', 'Peptic ulcer (adjunct)', 'GI hypermotility'],
            sideEffects: ['Dry mouth', 'Urinary retention', 'Constipation', 'Tachycardia — NO CNS effects (quaternary)'],
            contraindications: ['Glaucoma', 'Prostatic hypertrophy', 'Paralytic ileus'],
            dose: '1–2 mg oral or IM as premedication',
            mnemonics: 'Atropine METHOnitrate = METHO = Quaternary (no CNS)',
            notes: 'Quaternary derivative of atropine — same peripheral effects without CNS actions (no sedation, no confusion). Preferred when CNS side effects of atropine are undesirable.'
        },
        'Homatropine': {
            class: 'Semisynthetic muscarinic antagonist / Mydriatic-cycloplegic',
            mechanism: 'Competitive muscarinic antagonist. Shorter duration than atropine (24–48 hrs vs 7–10 days for atropine). Produces mydriasis and cycloplegia.',
            indications: ['Fundus examination (mydriasis)', 'Cycloplegia for refraction (intermediate duration)', 'Uveitis (prevent posterior synechiae)'],
            sideEffects: ['Blurred vision', 'Photophobia', 'Increased IOP', 'Systemic: dry mouth, tachycardia (if absorbed)'],
            contraindications: ['Narrow-angle glaucoma', 'Hypersensitivity'],
            dose: '1–2% eye drops; 1–2 drops, repeated after 10 min if needed',
            mnemonics: 'HOMAtropine = HOME (intermediate) duration mydriatic',
            notes: 'Intermediate duration (24–48 hours) between tropicamide (short) and atropine (very long). Good for uveitis management where sustained dilation needed. Less suitable for routine fundus exam due to prolonged blurring.'
        },
        'Hyoscine butyl bromide': {
            class: 'Semisynthetic quaternary anticholinergic / Antispasmodic',
            mechanism: 'Quaternary ammonium derivative of hyoscine (scopolamine). Does not cross BBB — purely peripheral action. Relaxes smooth muscle of GI tract, biliary system, and urinary tract.',
            indications: ['IBS and GI spasm (Buscopan)', 'Biliary colic', 'Renal colic (adjunct)', 'Dysmenorrhoea', 'Smooth muscle spasm'],
            sideEffects: ['Dry mouth', 'Tachycardia', 'Urinary retention', 'Constipation — NO CNS effects'],
            contraindications: ['Mechanical bowel obstruction', 'Myasthenia gravis', 'Glaucoma', 'Tachyarrhythmias'],
            dose: '10–20 mg oral/IM/IV; 10 mg 3 times daily for IBS',
            mnemonics: 'Hyoscine BUTYL bromide = BUSCOPAN = Belly cramp buster (quaternary)',
            notes: 'Buscopan — one of the most widely used antispasmodics globally. Quaternary structure means no sedation (unlike parent hyoscine). IV form can cause transient tachycardia — give slowly. Very safe for routine GI spasm.'
        },

        // ── ANTICHOLINERGIC — SYNTHETIC ───────────────────────────
        'Flavoxate': {
            class: 'Urinary antispasmodic / Flavone derivative',
            mechanism: 'Direct smooth muscle relaxant with weak anticholinergic and local anaesthetic properties. Acts on detrusor muscle of bladder. Mechanism not fully understood — may inhibit PDEs.',
            indications: ['Overactive bladder', 'Urinary urgency/frequency/incontinence', 'Dysuria', 'Bladder spasm'],
            sideEffects: ['Nausea', 'Dry mouth', 'Blurred vision', 'Drowsiness', 'Tachycardia'],
            contraindications: ['GI/urinary obstruction', 'GI haemorrhage', 'Myasthenia gravis'],
            dose: '100–200 mg oral 3–4 times daily',
            mnemonics: 'FLAVoxate = FLAVour the bladder calm (direct muscle relaxant)',
            notes: 'Weaker anticholinergic than oxybutynin — fewer side effects but less efficacious. Used in patients who cannot tolerate stronger anticholinergics. Direct antispasmodic mechanism makes it distinct from pure antimuscarinics.'
        },
        'Procyclidine': {
            class: 'Synthetic anticholinergic / Antiparkinsonian',
            mechanism: 'Centrally acting muscarinic antagonist. Reduces dopamine/acetylcholine imbalance in striatum in Parkinsonism. Also has some antihistaminic properties.',
            indications: ['Drug-induced Parkinsonism (EPS)', 'Parkinson disease (adjunct)', 'Acute dystonia'],
            sideEffects: ['Dry mouth', 'Blurred vision', 'Urinary retention', 'Confusion (elderly)', 'Euphoria/abuse potential', 'Hallucinations'],
            contraindications: ['Glaucoma', 'Tardive dyskinesia (worsens)', 'Prostatic hypertrophy'],
            dose: '2.5 mg oral 3 times daily, titrated to 15–30 mg/day',
            mnemonics: 'PROCYclidine = PROtect against CYclical EPS',
            notes: 'Similar to trihexyphenidyl. Used for drug-induced EPS from antipsychotics. Worsens tardive dyskinesia — never use for TD. High abuse potential due to euphoric effects at high doses.'
        },
        'Biperiden': {
            class: 'Synthetic anticholinergic / Antiparkinsonian',
            mechanism: 'Centrally acting selective muscarinic antagonist with some antinicotinic properties. Good CNS penetration. Slightly more selective for M1 receptors.',
            indications: ['Drug-induced Parkinsonism', 'Parkinson disease', 'Acute dystonic reactions'],
            sideEffects: ['Dry mouth', 'Blurred vision', 'Urinary retention', 'Confusion', 'Euphoria', 'Tachycardia'],
            contraindications: ['Narrow-angle glaucoma', 'Tardive dyskinesia', 'Ileus'],
            dose: '1–2 mg oral 3 times daily; 2–4 mg IM/IV for acute dystonia',
            mnemonics: 'BIPERiden = BI-PERiod — given in divided doses for EPS',
            notes: 'Available as IV/IM for acute dystonic reactions — one of the fastest ways to relieve acute drug-induced dystonia. Akineton is the brand name. Comparable efficacy to trihexyphenidyl and procyclidine.'
        },
        'Propantheline': {
            class: 'Synthetic quaternary anticholinergic / Antisecretory-antispasmodic',
            mechanism: 'Quaternary ammonium anticholinergic. Blocks muscarinic receptors in GI tract → reduces gastric acid secretion and GI motility. Does not cross BBB.',
            indications: ['Peptic ulcer (adjunct — now historical)', 'Irritable bowel syndrome', 'Hyperhidrosis (excessive sweating)', 'Enuresis'],
            sideEffects: ['Dry mouth', 'Constipation', 'Urinary retention', 'Blurred vision', 'Tachycardia'],
            contraindications: ['Glaucoma', 'Prostatic hypertrophy', 'Paralytic ileus', 'Tachyarrhythmias'],
            dose: '15 mg oral 3 times daily before meals + 30 mg at bedtime',
            mnemonics: 'PROPantheline = PROPs up gut — antisecretory antispasmodic (quaternary)',
            notes: 'Pro-Banthine is the brand name. One of the older quaternary anticholinergics. Now largely replaced by PPIs for peptic ulcer. Still used for hyperhidrosis and IBS. Quaternary — no CNS effects.'
        },
        'Oxyphenonium': {
            class: 'Synthetic quaternary anticholinergic / Antispasmodic',
            mechanism: 'Quaternary ammonium anticholinergic with antispasmodic action on GI smooth muscle. Reduces gastric acid secretion and GI hypermotility.',
            indications: ['Peptic ulcer (adjunct)', 'IBS', 'GI spasm', 'Hyperhidrosis'],
            sideEffects: ['Dry mouth', 'Constipation', 'Urinary retention', 'Blurred vision'],
            contraindications: ['Glaucoma', 'Prostatic hypertrophy', 'Paralytic ileus'],
            dose: '5–10 mg oral 3–4 times daily',
            mnemonics: 'OXYphenonium = OXY (clean) gut — quaternary antispasmodic',
            notes: 'Similar to propantheline in pharmacological profile. Quaternary compound — no CNS penetration. Used mainly as adjunct in peptic ulcer and functional GI disorders.'
        },
        'Clidinium': {
            class: 'Synthetic quaternary anticholinergic / Antispasmodic',
            mechanism: 'Quaternary ammonium anticholinergic. Reduces GI smooth muscle tone and secretions. Often used in combination with chlordiazepoxide (Librax) for IBS with anxiety.',
            indications: ['IBS (in combination with chlordiazepoxide — Librax)', 'Peptic ulcer (adjunct)', 'GI spasm with anxiety'],
            sideEffects: ['Dry mouth', 'Constipation', 'Urinary retention', 'Blurred vision'],
            contraindications: ['Glaucoma', 'Prostatic hypertrophy', 'Paralytic ileus'],
            dose: '2.5–5 mg oral 3–4 times daily (combined as Librax)',
            mnemonics: 'CLIDinium = CLIDs (closes) spasms — combined in Librax',
            notes: 'Clinically important as component of Librax (clidinium + chlordiazepoxide). The combination addresses both GI spasm (clidinium) and anxiety component (chlordiazepoxide) of IBS. Widely prescribed in India and developing countries.'
        },
        'Pipenzolate methyl bromide': {
            class: 'Synthetic quaternary anticholinergic / Antispasmodic',
            mechanism: 'Quaternary ammonium anticholinergic that inhibits muscarinic receptors in GI smooth muscle. Reduces gastric secretion and intestinal motility.',
            indications: ['Peptic ulcer (adjunct)', 'GI hypermotility', 'IBS'],
            sideEffects: ['Dry mouth', 'Constipation', 'Blurred vision', 'Urinary retention'],
            contraindications: ['Glaucoma', 'Prostatic hypertrophy', 'Obstruction'],
            dose: '5 mg oral 3 times daily before meals',
            mnemonics: 'PIPEnzolate = PIPE (blocks) GI pipe spasms',
            notes: 'Quaternary anticholinergic — peripheral action only, no CNS effects. Used mainly as adjunct therapy for peptic ulcer disease and functional GI disorders. Less commonly used now due to availability of superior agents.'
        },
        'Isopropamide': {
            class: 'Synthetic quaternary anticholinergic / Long-acting antispasmodic',
            mechanism: 'Long-acting quaternary anticholinergic. Duration of action 10–12 hours — allows twice-daily dosing. Reduces gastric secretion and GI motility.',
            indications: ['Peptic ulcer', 'IBS', 'Gastric hypersecretion', 'GI spasm'],
            sideEffects: ['Dry mouth', 'Constipation', 'Urinary retention', 'Blurred vision', 'Tachycardia'],
            contraindications: ['Glaucoma', 'Prostatic hypertrophy', 'Paralytic ileus'],
            dose: '5–10 mg oral twice daily',
            mnemonics: 'ISOPROPamide = ISOlated PROperties — long acting (twice daily)',
            notes: 'Distinguished by its long duration (10–12 hours) compared to other quaternary anticholinergics. Twice-daily dosing improves compliance. Quaternary — no CNS side effects.'
        },
        'Valethamate': {
            class: 'Synthetic quaternary anticholinergic / Cervical dilator',
            mechanism: 'Quaternary anticholinergic with antispasmodic action. Used in obstetrics to facilitate cervical dilation by relaxing smooth muscle of cervix. Also reduces uterine contractions.',
            indications: ['Facilitation of cervical dilation in labour', 'Dysmenorrhoea', 'IBS (antispasmodic)'],
            sideEffects: ['Dry mouth', 'Tachycardia', 'Blurred vision', 'Urinary retention', 'Flushing'],
            contraindications: ['Glaucoma', 'Tachyarrhythmias', 'Prostatic hypertrophy'],
            dose: '8 mg IM during labour (cervical dilation); 10 mg oral 3 times daily',
            mnemonics: 'VALEthamate = VALEt opens the door (cervical dilation)',
            notes: 'Widely used in India during labour to promote cervical dilation and shorten first stage of labour. Given IM intramuscularly with oxytocin. Epidemiological evidence of benefit is limited but remains common practice in South Asia.'
        },
        'Pirenzepine': {
            class: 'Selective M1 muscarinic antagonist / Antiulcer',
            mechanism: 'Selective M1 receptor antagonist. M1 receptors on gastric parietal cells and ganglia mediate acid secretion. Pirenzepine blocks M1 → reduces gastric acid secretion with fewer peripheral (M2/M3) side effects.',
            indications: ['Peptic ulcer disease', 'Gastric hypersecretion', 'Zollinger-Ellison syndrome (adjunct)'],
            sideEffects: ['Dry mouth (less than non-selective)', 'Blurred vision', 'Constipation — fewer side effects due to M1 selectivity'],
            contraindications: ['Glaucoma', 'Pyloric stenosis', 'Pregnancy'],
            dose: '50 mg oral twice daily (before meals)',
            mnemonics: 'PIREnzepine = PIRE = Precisely targets M1 (selective antiulcer)',
            notes: 'Only M1-selective anticholinergic used clinically. Better tolerated than non-selective anticholinergics for peptic ulcer. Now largely replaced by H2 blockers and PPIs. Historically important as first selective muscarinic antagonist.'
        },

        // ── GANGLIONIC DRUGS ──────────────────────────────────────
        'Lobeline': {
            class: 'Ganglionic stimulant / Nicotinic partial agonist',
            mechanism: 'Partial agonist at nicotinic receptors. Stimulates autonomic ganglia and carotid body chemoreceptors → reflex respiratory stimulation. Also releases catecholamines from adrenal medulla.',
            indications: ['Respiratory stimulant (historical — neonatal asphyxia)', 'Smoking cessation (historical)', 'Research tool'],
            sideEffects: ['Nausea', 'Vomiting', 'Tachycardia', 'Hypertension', 'Respiratory depression (high doses)'],
            contraindications: ['Not used therapeutically now'],
            dose: 'Historical: 1–3 mg SC/IV as respiratory stimulant',
            mnemonics: 'LOBEline = LOBE of lung stimulant (respiratory stimulant historically)',
            notes: 'Derived from Lobelia inflata plant. Historical use as respiratory stimulant and smoking cessation aid. Now obsolete — replaced by safer alternatives. Stimulates carotid chemoreceptors → respiratory centre activation.'
        },
        'Dimethyl phenyl piperazinium (DMPP)': {
            class: 'Ganglionic stimulant / Selective nicotinic agonist',
            mechanism: 'Selective nicotinic agonist at autonomic ganglia. Does not significantly stimulate NMJ or CNS receptors. Used primarily as a research tool to study ganglionic transmission.',
            indications: ['Research tool — no therapeutic use'],
            sideEffects: ['Ganglionic stimulation: hypertension, tachycardia', 'Increased secretions'],
            contraindications: ['Not used clinically'],
            dose: 'Research use only',
            mnemonics: 'DMPP = Defined for ganglionic research (selective nicotinic)',
            notes: 'Important pharmacological tool for studying nicotinic ganglionic receptors selectively. Has higher selectivity for ganglionic nicotinic receptors over NMJ receptors compared to other nicotinic agonists.'
        },
        'Tetramethyl ammonium (TMA)': {
            class: 'Ganglionic stimulant / Nicotinic agonist',
            mechanism: 'Quaternary ammonium compound that stimulates nicotinic receptors at autonomic ganglia. Does not cross BBB. Predominantly ganglionic stimulant effect.',
            indications: ['Research tool — no therapeutic use'],
            sideEffects: ['Ganglionic stimulation effects', 'Hypertension', 'Tachycardia'],
            contraindications: ['Not used clinically'],
            dose: 'Research use only',
            mnemonics: 'TMA = Tiny Molecule Activates ganglia',
            notes: 'Mainly of research and pharmacological interest. Used to study autonomic ganglionic transmission. Quaternary structure prevents CNS entry. Historical importance in understanding nicotinic receptor pharmacology.'
        },
        'MCN 343-A': {
            class: 'Ganglionic stimulant / Muscarinic agonist (M1 selective)',
            mechanism: 'Selective M1 muscarinic agonist that stimulates sympathetic ganglia via M1 receptors on postganglionic neurons. Represents the muscarinic component of ganglionic transmission.',
            indications: ['Research tool — no therapeutic use'],
            sideEffects: ['Ganglionic activation effects'],
            contraindications: ['Not used clinically'],
            dose: 'Research use only',
            mnemonics: 'MCN 343-A = Muscarinic Component of Nicotinic ganglion (M1)',
            notes: 'Research compound demonstrating that autonomic ganglia have both nicotinic AND muscarinic (M1) receptors. M1 receptors contribute to the slow EPSP in ganglionic transmission. Important for understanding ganglionic pharmacology.'
        },
        'Pentolinium': {
            class: 'Ganglionic blocker / Competitive nicotinic antagonist',
            mechanism: 'Bis-quaternary ammonium ganglionic blocker. Competitive antagonist at nicotinic receptors of autonomic ganglia. Blocks both sympathetic and parasympathetic transmission.',
            indications: ['Hypertensive emergencies (historical — now obsolete)', 'Controlled hypotension during surgery (historical)'],
            sideEffects: ['Severe orthostatic hypotension', 'Dry mouth', 'Urinary retention', 'Constipation', 'Blurred vision', 'Impotence'],
            contraindications: ['Not used clinically'],
            dose: 'Obsolete — not used clinically',
            mnemonics: 'PENTolinium = PENTA (5) — pentamethylene bis-quaternary blocker',
            notes: 'Historical ganglionic blocker used before modern antihypertensives. Blocks all autonomic ganglia simultaneously causing unpredictable effects on multiple organ systems. Completely replaced by more selective antihypertensive agents.'
        },
        'Pempidine': {
            class: 'Ganglionic blocker / Competitive nicotinic antagonist',
            mechanism: 'Tertiary amine ganglionic blocker (unlike most which are quaternary). Competitive antagonist at nicotinic ganglionic receptors. Oral bioavailability better than quaternary compounds.',
            indications: ['Severe hypertension (historical — now obsolete)'],
            sideEffects: ['Orthostatic hypotension', 'Dry mouth', 'Constipation', 'Urinary retention', 'Impotence', 'CNS effects (tertiary amine)'],
            contraindications: ['Not used clinically'],
            dose: 'Obsolete — not used clinically',
            mnemonics: 'PEMPidine = PEMPhigus of side effects — tertiary amine blocker',
            notes: 'One of few tertiary amine ganglionic blockers — better oral absorption than quaternary compounds. Now completely obsolete. Historical interest as orally active ganglionic blocker.'
        },
        'Trimethaphan-camforsulfonate': {
            class: 'Ganglionic blocker / Monosulfonium compound',
            mechanism: 'Short-acting ganglionic blocker. Non-depolarising competitive antagonist at nicotinic ganglionic receptors. Also directly dilates vessels and releases histamine. Ultra-short action — IV infusion only.',
            indications: ['Hypertensive emergencies (historical)', 'Controlled hypotension during surgery (historical)', 'Aortic dissection (historical — now replaced by nitroprusside/labetalol)'],
            sideEffects: ['Severe orthostatic hypotension', 'Tachycardia (reflex)', 'Dry mouth', 'Urinary retention', 'Ileus', 'Histamine release'],
            contraindications: ['Not used clinically in modern practice'],
            dose: '0.5–5 mg/min IV infusion (historical dosing)',
            mnemonics: 'TRIMethaphan = TRIM blood pressure (ultra-short IV ganglionic blocker)',
            notes: 'Arfonad is the brand name. One of few monosulfonium ganglionic blockers. Ultra-short action requires continuous IV infusion. Largely replaced by sodium nitroprusside, labetalol, and nicardipine for hypertensive emergencies.'
        },

        // ── ADRENERGIC DRUGS ─────────────────────────────────────
        'Phenylephrine': {
            class: 'Selective α1 adrenergic agonist',
            mechanism: 'Selective α1 agonist — causes vasoconstriction without significant β activity. Raises BP → reflex bradycardia (baroreceptor response). In eye: dilates pupil (mydriasis) without cycloplegia.',
            indications: ['Nasal decongestant (topical)', 'Mydriasis without cycloplegia (ophthalmic)', 'Hypotension (vasopressor — adjunct)', 'Haemorrhoids (topical)', 'Paroxysmal SVT (vagal — historical)'],
            sideEffects: ['Hypertension', 'Reflex bradycardia', 'Headache', 'Rebound congestion (prolonged nasal use)', 'Arrhythmias'],
            contraindications: ['Severe hypertension', 'MAOIs', 'Narrow-angle glaucoma (ophthalmic)', 'Thyrotoxicosis'],
            dose: 'Nasal: 0.25–0.5% drops/spray; Ophthalmic: 2.5–10%; IV: 50–200 mcg bolus for hypotension',
            mnemonics: 'PHENYLephrine = PHENY(l) = Pure α1 (no beta — just vasoconstriction)',
            notes: 'Pure α1 agonist — causes reflex bradycardia (used historically to terminate SVT by increasing vagal tone). No cardiac stimulation. Ophthalmic use: wide dilation without cycloplegia (useful for fundus exam when cycloplegia not needed). Common in OTC cold/decongestant preparations.'
        },
        'Methoxamine': {
            class: 'Selective α1 adrenergic agonist',
            mechanism: 'Selective α1 agonist causing peripheral vasoconstriction. Longer duration than phenylephrine. Causes marked reflex bradycardia due to hypertension. No β activity — no cardiac stimulation.',
            indications: ['Hypotension during spinal/epidural anaesthesia', 'SVT (historical — reflex vagal stimulation)', 'Maintenance of BP during surgery'],
            sideEffects: ['Hypertension', 'Reflex bradycardia', 'Headache', 'Nausea', 'Piloerection'],
            contraindications: ['Severe hypertension', 'Thyrotoxicosis', 'MAOIs'],
            dose: '5–20 mg IM; 3–5 mg IV slowly for hypotension',
            mnemonics: 'METHOXamine = METHO = More alpha (selective α1, no beta)',
            notes: 'Similar to phenylephrine but longer acting. Historically used to terminate SVT via vagal stimulation from hypertension. Now largely replaced by adenosine for SVT. Still used in anaesthesia for spinal hypotension.'
        },
        'Mephentermine': {
            class: 'Indirect sympathomimetic / Mixed acting adrenergic agonist',
            mechanism: 'Releases noradrenaline from sympathetic nerve terminals (indirect) AND has some direct α and β agonist activity. Increases BP primarily by increasing cardiac output and heart rate. Crosses BBB.',
            indications: ['Hypotension (spinal anaesthesia)', 'Hypotension during surgery', 'Orthostatic hypotension'],
            sideEffects: ['Hypertension', 'Tachycardia', 'Anxiety', 'CNS stimulation', 'Arrhythmias'],
            contraindications: ['Hypertension', 'MAOIs', 'Thyrotoxicosis', 'Phenothiazine therapy'],
            dose: '15–45 mg IM or 10–30 mg IV slowly',
            mnemonics: 'MEPHentermine = MEPHedrine (similar to ephedrine — indirect sympathomimetic)',
            notes: 'Mixed direct/indirect sympathomimetic — preferred over pure vasoconstrictors in some obstetric cases because it maintains cardiac output without reducing uterine blood flow as much. Less tachyphylaxis than ephedrine.'
        },
        'Terbutaline': {
            class: 'Selective β2 adrenergic agonist (SABA)',
            mechanism: 'Selective β2 agonist causing bronchial smooth muscle relaxation. Also relaxes uterine smooth muscle (tocolytic). Similar to salbutamol but longer duration.',
            indications: ['Asthma (acute bronchospasm)', 'COPD', 'Premature labour (tocolysis)', 'Hyperkalaemia'],
            sideEffects: ['Tremor', 'Tachycardia', 'Hypokalaemia', 'Headache', 'Palpitations', 'Nausea'],
            contraindications: ['Tachyarrhythmias', 'Thyrotoxicosis', 'Caution in pregnancy beyond tocolysis'],
            dose: '250–500 mcg SC for acute asthma; 2.5–5 mg nebulised; 5 mg oral 3 times daily',
            mnemonics: 'TERButaline = TERrific for Bronchi & TERm prevention (tocolysis)',
            notes: 'Available SC which makes it useful when inhaled route unavailable. Used IV for tocolysis in premature labour. Hypokalaemia risk with high doses — monitor electrolytes. Similar profile to salbutamol.'
        },
        'Formoterol': {
            class: 'Selective β2 adrenergic agonist (long-acting — LABA)',
            mechanism: 'Long-acting selective β2 agonist with fast onset (unlike salmeterol). Duration ~12 hours. Binds to β2 receptors in airway smooth muscle → bronchodilation via cAMP.',
            indications: ['Asthma maintenance (always with ICS)', 'COPD maintenance', 'Nocturnal asthma', 'Prevention of exercise-induced bronchoconstriction'],
            sideEffects: ['Tremor', 'Palpitations', 'Tachycardia', 'Hypokalaemia', 'Headache'],
            contraindications: ['Monotherapy in asthma (must combine with ICS)', 'Tachyarrhythmias'],
            dose: '6–12 mcg inhaled twice daily (Turbuhaler/Aerolizer)',
            mnemonics: 'FORMoterol = FAST Onset + LONG duration LABA (best of both worlds)',
            notes: 'Unique LABA: fast onset (3–5 min) like SABAs AND long duration (12 hr) like salmeterol. Can be used as both maintenance AND reliever in SMART therapy (Symbicort Maintenance And Reliever Therapy) when combined with budesonide. Never monotherapy in asthma.'
        },
        'Bambuterol': {
            class: 'Prodrug of terbutaline / β2 agonist',
            mechanism: 'Prodrug — converted to terbutaline by plasma cholinesterase. Long-acting due to slow conversion. Once-daily oral dosing. Selectively accumulated in lungs.',
            indications: ['Asthma (maintenance — oral, once daily)', 'COPD', 'Night-time asthma'],
            sideEffects: ['Tremor', 'Tachycardia', 'Headache', 'Hypokalaemia — same as terbutaline after conversion'],
            contraindications: ['Tachyarrhythmias', 'Liver disease (impairs conversion)', 'Cholinesterase deficiency'],
            dose: '10–20 mg oral once daily at bedtime',
            mnemonics: 'BAMBUterol = BAMBOO grows slowly (prodrug, slow release, once daily)',
            notes: 'Prodrug converted to terbutaline. Plasma cholinesterase inhibitors (e.g., echothiophate eye drops) impair conversion — drug interaction. Once-daily oral dosing improves compliance for maintenance. Lung-selective accumulation reduces systemic side effects.'
        },
        'Dexamphetamine': {
            class: 'CNS stimulant / Indirect sympathomimetic (d-isomer of amphetamine)',
            mechanism: 'D-isomer of amphetamine — 3–4× more potent CNS stimulant than l-isomer. Releases dopamine and noradrenaline from nerve terminals. Inhibits reuptake. Weak MAO inhibition.',
            indications: ['ADHD (second-line in UK)', 'Narcolepsy', 'Treatment-resistant depression (historical)'],
            sideEffects: ['Insomnia', 'Anorexia', 'Hypertension', 'Tachycardia', 'Psychosis', 'High abuse potential', 'Growth suppression in children'],
            contraindications: ['Cardiovascular disease', 'MAOIs', 'Glaucoma', 'Anxiety/psychosis', 'Hyperthyroidism'],
            dose: '5–20 mg oral daily in divided doses (ADHD)',
            mnemonics: 'DEXamphetamine = DEXtro (right) = more potent CNS isomer',
            notes: 'D-isomer of amphetamine with greater CNS:peripheral ratio than racemic amphetamine. Schedule II controlled substance. Used for ADHD (especially in UK where methylphenidate fails) and narcolepsy. High addiction potential.'
        },
        'Methamphetamine': {
            class: 'CNS stimulant / Indirect sympathomimetic',
            mechanism: 'Releases massive amounts of dopamine (more than amphetamine), noradrenaline, and serotonin. Inhibits reuptake of all monoamines. More lipophilic than amphetamine — faster CNS entry and more intense euphoria.',
            indications: ['ADHD (very limited medical use — Schedule II)', 'Obesity (historical — Desoxyn)', 'Narcolepsy (very rarely)'],
            sideEffects: ['Severe psychological dependence', 'Psychosis', 'Severe dental decay (meth mouth)', 'Cardiovascular: arrhythmias, MI, stroke', 'Neurotoxicity', 'Weight loss'],
            contraindications: ['Cardiovascular disease', 'Hypertension', 'MAOIs', 'History of drug abuse'],
            dose: 'Medical: 5–25 mg oral daily (very limited) — primarily known as drug of abuse',
            mnemonics: 'METHamphetamine = METH = Massive (dopamine surge) Euphoric Toxicity to Health',
            notes: 'Primarily known as a major drug of abuse (crystal meth, ice, tik). Causes severe neurological and cardiovascular damage. "Meth mouth" from xerostomia + teeth grinding + poor hygiene. Medical use extremely limited. Major public health problem globally.'
        },
        'Ritodrine': {
            class: 'Selective β2 agonist / Tocolytic agent',
            mechanism: 'Selective β2 agonist — primary action is uterine smooth muscle relaxation (tocolysis). Reduces frequency and intensity of uterine contractions via cAMP in myometrium.',
            indications: ['Premature labour (tocolysis — delay delivery ≥48 hours to allow corticosteroids)', 'Preterm labour between 20–36 weeks'],
            sideEffects: ['Maternal tachycardia', 'Palpitations', 'Tremor', 'Hypokalaemia', 'Hyperglycaemia', 'Pulmonary oedema (serious)', 'Neonatal hypoglycaemia'],
            contraindications: ['Antepartum haemorrhage', 'Eclampsia', 'Intrauterine infection', 'Cardiac disease', 'Diabetes mellitus'],
            dose: '50–100 mcg/min IV infusion, titrated; 10 mg oral every 2 hours',
            mnemonics: 'RITOdrine = RITO (Relax) uTerus tOcolytic agent',
            notes: 'First FDA-approved tocolytic agent. Primary goal is to delay delivery 48 hours to allow antenatal corticosteroids (to mature fetal lungs). Pulmonary oedema is a serious complication — monitor fluid balance carefully. Largely replaced by nifedipine and atosiban.'
        },
        'Isoxsuprine': {
            class: 'β2 agonist + direct vasodilator / Uterine relaxant',
            mechanism: 'β2 agonist with direct vasodilatory effect on blood vessels. Relaxes uterine smooth muscle. Also used for peripheral vascular disease — increases blood flow to limbs.',
            indications: ['Premature labour (tocolysis — in developing countries)', 'Peripheral vascular disease (Buerger disease, Raynaud)', 'Threatened abortion'],
            sideEffects: ['Tachycardia', 'Hypotension', 'Palpitations', 'Nausea', 'Flushing', 'Tremor'],
            contraindications: ['Antepartum haemorrhage', 'Recent MI', 'Hypotension', 'Tachyarrhythmias'],
            dose: '10–20 mg oral 3–4 times daily; 2–4 mg IM for acute tocolysis',
            mnemonics: 'ISOXsuprine = ISOX = uterus-relaXing and vasodilatIng',
            notes: 'Widely used in India and developing countries for premature labour and threatened abortion. Also used for peripheral vascular disease (Duvadilan). Cheaper than newer tocolytics. Vasodilatory effect may cause hypotension — monitor BP.'
        },
        'Xylometazoline': {
            class: 'Selective α1 agonist / Imidazoline nasal decongestant',
            mechanism: 'Selective α1 and partial α2 agonist. Applied topically to nasal mucosa → vasoconstriction → decongestion. Imidazoline derivative. Duration 8–10 hours.',
            indications: ['Nasal congestion (rhinitis, common cold, sinusitis)', 'Nasal decongestant before otoscopy'],
            sideEffects: ['Rebound congestion (rhinitis medicamentosa) with >3–5 days use', 'Burning/stinging', 'Sneezing', 'Systemic: tachycardia, hypertension (rare)', 'CNS stimulation in children'],
            contraindications: ['MAOIs', 'Hypertension', 'Children <2 years', 'Narrow-angle glaucoma'],
            dose: '0.05% (children) or 0.1% (adults) nasal spray/drops; max 3–5 days',
            mnemonics: 'XYLOmetazoline = XYLO (dry up) nasal congestion — 10h duration',
            notes: 'Longer duration (8–10 hours) than oxymetazoline-like agents. Rhinitis medicamentosa (rebound congestion) is the major concern — limit use to ≤5 days. Imidazoline structure — CNS depression possible in children/toddlers after accidental ingestion.'
        },
        'Oxymetazoline': {
            class: 'Selective α1 agonist / Imidazoline nasal decongestant',
            mechanism: 'Potent α1 and α2 agonist. Topical nasal decongestant causing vasoconstriction of nasal vasculature. Also used ophthalmically for conjunctival redness. Duration 12 hours.',
            indications: ['Nasal congestion (Otrivin, Afrin)', 'Conjunctival redness (ophthalmic — Visine)', 'Epistaxis (vasoconstriction)'],
            sideEffects: ['Rebound congestion >5 days use', 'Stinging/burning', 'Systemic absorption: hypertension, tachycardia', 'CNS toxicity in infants'],
            contraindications: ['MAOIs', '<2 years of age', 'Hypertension', 'Thyrotoxicosis'],
            dose: '0.025% (children) or 0.05% (adults) nasal spray twice daily; max 3–5 days',
            mnemonics: 'OXYmetazoline = OXY = 12-hour OXYgen (longest nasal decongestant)',
            notes: 'Longest-acting topical nasal decongestant (~12 hours — twice daily dosing). Same rebound congestion risk as xylometazoline — limit to 3–5 days max. Life-threatening CNS depression in toddlers from accidental ingestion — keep out of reach of children.'
        },
        'Naphazoline': {
            class: 'α adrenergic agonist / Imidazoline nasal and ophthalmic decongestant',
            mechanism: 'Imidazoline α agonist causing vasoconstriction. Used topically in nose and eyes. Shorter duration than xylometazoline/oxymetazoline. Also has some α2 agonist activity.',
            indications: ['Nasal congestion', 'Conjunctival hyperaemia (eye redness — Clear Eyes)', 'Allergic rhinitis (adjunct)'],
            sideEffects: ['Rebound congestion', 'Eye: transient stinging, rebound redness', 'Systemic: bradycardia, hypotension (α2 effect)', 'CNS depression in children'],
            contraindications: ['Narrow-angle glaucoma', 'MAOIs', 'Children <6 years', 'Contact lens wearers (ophthalmic)'],
            dose: '0.05–0.1% nasal drops; 0.012–0.1% ophthalmic drops',
            mnemonics: 'NAPHazoline = NAPH = Nose And PHarynx constriction',
            notes: 'Shortest duration among imidazoline decongestants — more frequent dosing needed. Ophthalmic use (eye drops for redness) is common OTC. Bradycardia and hypotension can occur due to α2 activity — paradoxical cardiovascular effects possible.'
        },
        'Phenylpropanolamine': {
            class: 'Indirect sympathomimetic / α and β agonist',
            mechanism: 'Releases noradrenaline from nerve terminals (indirect). Has direct α1 agonist activity. Nasal decongestant and appetite suppressant. CNS stimulant (crosses BBB).',
            indications: ['Nasal decongestant (historical)', 'Appetite suppressant (historical)', 'Stress urinary incontinence (α1 mediated urethral tone)'],
            sideEffects: ['Hypertension', 'Haemorrhagic stroke (women — reason for withdrawal)', 'Tachycardia', 'Insomnia', 'Anxiety'],
            contraindications: ['Hypertension', 'MAOIs', 'History of stroke', 'Women (haemorrhagic stroke risk)'],
            dose: 'Withdrawn from most markets — not currently used for decongestant/appetite suppression',
            mnemonics: 'PHENYLpropanolamine = PHENYL = Formerly Helpful, Now Yanked (stroke risk)',
            notes: 'WITHDRAWN from US market in 2000 due to increased risk of haemorrhagic stroke in women (particularly with appetite suppressant doses). Still available in some countries. Important historical drug — illustrates pharmacovigilance importance.'
        },
        'Pseudoephedrine': {
            class: 'Indirect sympathomimetic / Nasal decongestant',
            mechanism: 'Releases noradrenaline from sympathetic nerve terminals. Also has direct α and β agonist activity. Oral nasal decongestant. Stereoisomer of ephedrine with less CNS activity.',
            indications: ['Nasal congestion (oral decongestant — Sudafed)', 'Sinusitis', 'Eustachian tube dysfunction', 'Stress urinary incontinence'],
            sideEffects: ['Hypertension', 'Tachycardia', 'Insomnia', 'Headache', 'Urinary retention (men)', 'Anxiety'],
            contraindications: ['Hypertension', 'MAOIs', 'Thyrotoxicosis', 'Ischaemic heart disease', 'BPH'],
            dose: '60 mg oral every 4–6 hours (max 240 mg/day)',
            mnemonics: 'PSEUDOephedrine = PSEUDO (fake) — not as stimulating as ephedrine; used for PSEUDO-nasal relief',
            notes: 'Precursor chemical for methamphetamine synthesis — sales regulated (behind pharmacy counter in many countries, purchase limits). Less CNS stimulation than ephedrine but similar decongestant effect. Common in OTC cold preparations (e.g. Sudafed).'
        },
        'Fenfluramine': {
            class: 'Serotonergic/adrenergic / Anorectic agent (withdrawn)',
            mechanism: 'Releases serotonin (primarily) and dopamine from nerve terminals. Reduces appetite via serotonergic effects on hypothalamus. Less CNS stimulation than amphetamine.',
            indications: ['Obesity (withdrawn from market)', 'Current research: Dravet syndrome (fenfluramine — Fintepla, reapproved)'],
            sideEffects: ['Cardiac valvulopathy (mitral/aortic — reason for 1997 withdrawal)', 'Pulmonary hypertension', 'Drowsiness', 'Diarrhoea', 'Dry mouth'],
            contraindications: ['Cardiovascular disease', 'Pulmonary hypertension', 'MAOIs', 'History of valvulopathy'],
            dose: 'Withdrawn for obesity. For Dravet syndrome: 0.1–0.35 mg/kg/day',
            mnemonics: 'FENfluramine = FEN-phen disaster (cardiac valves) — now reborn for epilepsy',
            notes: 'Part of "fen-phen" combination (fenfluramine + phentermine) withdrawn in 1997 due to cardiac valvulopathy and pulmonary hypertension. Remarkably, fenfluramine has been reapproved for treatment-resistant Dravet syndrome epilepsy at low doses (Fintepla). Important pharmacological comeback story.'
        },
        'Dexfenfluramine': {
            class: 'Serotonergic anorectic agent (withdrawn)',
            mechanism: 'D-isomer of fenfluramine. More selective serotonin releaser/reuptake inhibitor than racemic fenfluramine. Reduces appetite via 5-HT2C receptors in hypothalamus.',
            indications: ['Obesity (withdrawn from market in 1997 along with fenfluramine)'],
            sideEffects: ['Cardiac valvulopathy', 'Primary pulmonary hypertension', 'Drowsiness', 'Diarrhoea'],
            contraindications: ['Withdrawn — not used'],
            dose: 'Withdrawn from all markets',
            mnemonics: 'DEXfenfluramine = DEX = D-isomer fenfluramine (same cardiac risk)',
            notes: 'Was marketed as Redux before withdrawal. D-isomer believed to be more selective for serotonin with fewer side effects than racemic fenfluramine — but same cardiac valve problems emerged. Withdrawn simultaneously with fenfluramine. Classic cautionary tale in pharmacology.'
        },
        'Sibutramine': {
            class: 'Serotonin-noradrenaline reuptake inhibitor / Anorectic (withdrawn)',
            mechanism: 'Inhibits reuptake of serotonin and noradrenaline (and dopamine to lesser extent). Reduces appetite by enhancing satiety signals. Does not release monoamines (unlike fenfluramine).',
            indications: ['Obesity (withdrawn from most markets due to cardiovascular risk)'],
            sideEffects: ['Hypertension', 'Tachycardia', 'MI and stroke (reason for withdrawal)', 'Dry mouth', 'Constipation', 'Insomnia'],
            contraindications: ['Cardiovascular disease', 'Uncontrolled hypertension', 'MAOIs', 'History of stroke/MI'],
            dose: 'Withdrawn from most markets (EU 2010, US 2010). Was: 10–15 mg oral once daily.',
            mnemonics: 'SIBUtramine = SIBU = Seriously Increases Blood pressure (Unsafe — withdrawn)',
            notes: 'SCOUT trial showed increased cardiovascular events → withdrawn from EU and US markets. Still available in some countries. Unlike fenfluramine, does NOT cause valvulopathy but causes significant cardiovascular events. Important contrast with fenfluramine mechanism.'
        },

        // ── ALPHA BLOCKERS — MISSING ──────────────────────────────
        'Ergotoxine': {
            class: 'Non-selective α-adrenergic blocker / Ergot alkaloid mixture',
            mechanism: 'Mixture of three ergot alkaloids (ergocornine, ergocristine, ergocryptine). Partial agonist/antagonist at α receptors and 5-HT receptors. Causes vasodilation and α-blockade.',
            indications: ['Historical: peripheral vascular disorders', 'Cognitive disorders in elderly (dihydrogenated form — codergocrine)'],
            sideEffects: ['Nausea', 'Vomiting', 'Ergotism with prolonged use', 'Hypotension', 'Peripheral vasoconstriction'],
            contraindications: ['Pregnancy', 'Peripheral vascular disease', 'Hepatic impairment'],
            dose: 'Historical use — largely obsolete as individual drug',
            mnemonics: 'ERGOtoxine = ERGO TOXIC — mixture of ergot alkaloids (toxic)',
            notes: 'Ergotoxine is actually a mixture of 3 ergot alkaloids. The dihydrogenated form (dihydroergotoxine = codergocrine = Hydergine) was used for dementia. Largely obsolete. Historical importance in development of ergot alkaloid pharmacology.'
        },
        'Chlorpromazine': {
            class: 'Typical antipsychotic / Phenothiazine (with α-blocking property)',
            mechanism: 'Primarily D2 dopamine receptor antagonist (antipsychotic). Also blocks α1 adrenoceptors → hypotension. Antihistaminic, anticholinergic, and antiserotonergic properties. Listed under alpha-blockers due to α1 antagonism.',
            indications: ['Schizophrenia and psychoses', 'Nausea/vomiting', 'Hiccups', 'Sedation (pre-anaesthetic)', 'Mania'],
            sideEffects: ['EPS (Parkinsonism, dystonia, akathisia, tardive dyskinesia)', 'Orthostatic hypotension (α1 blockade)', 'Anticholinergic effects', 'Sedation', 'Neuroleptic malignant syndrome', 'Photosensitivity'],
            contraindications: ['CNS depression', 'Bone marrow depression', 'Phaeochromocytoma', 'Comatose states'],
            dose: '25–100 mg oral/IM 2–3 times daily (schizophrenia)',
            mnemonics: 'CHLORpromazine = CHLOR = Classic Haloperidol-Like Original antipsychotic',
            notes: 'Listed under α-blockers in ANS classification due to its α1 adrenergic blocking property (causing orthostatic hypotension). Primary classification is antipsychotic. First antipsychotic drug (1952) — revolutionised psychiatry. Prototype phenothiazine.'
        },
        'Terazosin': {
            class: 'Selective α1 adrenergic blocker',
            mechanism: 'Selective competitive α1 antagonist. Blocks α1 receptors in vascular smooth muscle → vasodilation → reduced peripheral resistance. Also relaxes prostate/bladder neck smooth muscle (BPH).',
            indications: ['Hypertension', 'Benign prostatic hyperplasia (BPH)', 'Urinary retention due to BPH'],
            sideEffects: ['First-dose hypotension', 'Dizziness', 'Headache', 'Asthenia', 'Nasal congestion', 'Retrograde ejaculation'],
            contraindications: ['Hypotension', 'Hypersensitivity to quinazolines'],
            dose: '1 mg at bedtime initially; titrate to 2–10 mg once daily (hypertension); 5–10 mg once daily (BPH)',
            mnemonics: 'TERazosin = TERminal α1 blocker (once daily, for Htn + BPH)',
            notes: 'Similar to prazosin but longer-acting (once daily). First-dose phenomenon — start with 1 mg at bedtime. Used for both hypertension and BPH. Less uro-selective than tamsulosin but effective for both conditions.'
        },
        'Doxazosin': {
            class: 'Selective α1 adrenergic blocker (longest-acting)',
            mechanism: 'Selective α1 antagonist with longest duration of action among α1 blockers (~22-hour half-life). Improves insulin sensitivity. Also may slow progression of BPH.',
            indications: ['Hypertension', 'BPH', 'Chronic pelvic pain syndrome', 'Raynaud phenomenon'],
            sideEffects: ['First-dose hypotension', 'Dizziness', 'Oedema', 'Retrograde ejaculation', 'Intraoperative floppy iris syndrome (IFIS)'],
            contraindications: ['Hypotension', 'Hypersensitivity', 'Concomitant PDE5 inhibitors (sildenafil — severe hypotension)'],
            dose: '1 mg once daily initially; titrate to 2–16 mg once daily',
            mnemonics: 'DOXazosin = DOX = Daily Once (longest acting α1 blocker)',
            notes: 'Longest half-life of selective α1 blockers — once-daily dosing. ALLHAT trial showed doxazosin inferior to chlorthalidone for hypertension (increased HF risk). Now preferred for BPH over hypertension. Like tamsulosin, causes IFIS — warn ophthalmologist before cataract surgery.'
        },
        'Alfuzosin': {
            class: 'Selective α1 adrenergic blocker (uro-selective)',
            mechanism: 'Selective α1 antagonist with relative uroselectivity (especially α1A in prostate). Extended-release formulation available. Relaxes smooth muscle of prostate and bladder neck.',
            indications: ['BPH (primary indication)', 'Urinary retention due to BPH', 'Ureteric stones (facilitates expulsion)'],
            sideEffects: ['Dizziness', 'Headache', 'Hypotension (less than non-selective)', 'Retrograde ejaculation (less than tamsulosin)', 'QT prolongation (rare)'],
            contraindications: ['Moderate-severe hepatic impairment', 'QT prolongation', 'Hypersensitivity'],
            dose: '10 mg oral once daily (extended-release, after same meal)',
            mnemonics: 'ALFuzosin = ALF = α1 Lower-urinary Function (uro-selective BPH)',
            notes: 'Uro-selective α1 blocker — less cardiovascular hypotension than non-selective agents. Less retrograde ejaculation than tamsulosin. Can prolong QT interval — avoid with other QT-prolonging drugs. Good option for elderly BPH patients with cardiovascular comorbidity.'
        },
        'Yohimbine': {
            class: 'Selective α2 adrenergic blocker',
            mechanism: 'Selective competitive α2 antagonist. Blocks presynaptic α2 autoreceptors → increases noradrenaline release. Also has some serotonin receptor antagonism and MAO inhibition. Crosses BBB → central effects.',
            indications: ['Erectile dysfunction (historical, limited evidence)', 'Orthostatic hypotension', 'Research tool for studying α2 receptors', 'Xerostomia (dry mouth)'],
            sideEffects: ['Hypertension', 'Tachycardia', 'Anxiety/panic attacks', 'Insomnia', 'Tremor', 'Increased urinary frequency'],
            contraindications: ['Hypertension', 'MAOIs', 'Psychiatric disorders (anxiety, psychosis)', 'Renal/hepatic disease'],
            dose: '5.4 mg oral 3 times daily (erectile dysfunction)',
            mnemonics: 'YOHimbine = YO (HE) — old aphrodisiac / α2 blocker (increases NA)',
            notes: 'Selective α2 blocker — only one listed in ANS classification. Increases noradrenaline by blocking presynaptic inhibitory α2 autoreceptors. Used as research tool to study α2 receptors. Available as supplement for ED but evidence is weak. Can cause severe anxiety and hypertensive episodes.'
        },
        'Dihydroergotamine (DHE)': {
            class: 'Hydrogenated ergot alkaloid / α-adrenergic blocker + vasoconstrictor',
            mechanism: 'Hydrogenation of ergotamine reduces uterotonic effects but retains vasoconstriction via α-adrenergic and 5-HT1B/1D receptor agonism. Less peripheral vasoconstriction than ergotamine. Venoconstrictive effect useful in orthostasis.',
            indications: ['Acute migraine (IM, IV, nasal — second-line)', 'Cluster headache', 'Orthostatic hypotension', 'Prevention of DVT post-surgery (venoconstrictor)'],
            sideEffects: ['Nausea/vomiting', 'Ergotism (less than ergotamine)', 'Vasoconstriction', 'Peripheral ischaemia', 'Rhinitis (nasal spray)'],
            contraindications: ['Pregnancy', 'Coronary artery disease', 'Uncontrolled hypertension', 'Peripheral vascular disease', 'Within 24 hrs of triptans or other ergots'],
            dose: '0.5–1 mg IM/IV; 0.5 mg nasal spray each nostril (DHE nasal = Migranal)',
            mnemonics: 'DHE = Di-Hydro = Detoxified Ergotamine (safer, less uterotonic)',
            notes: 'Hydrogenation reduces uterotonic and peripheral vasoconstrictive effects compared to ergotamine. Still useful in acute migraine not responding to triptans (IV in clinic). DVT prophylaxis (promotes venous tone → reduces venous stasis).'
        },
        'Dihydroergotoxine (Codergocrine)': {
            class: 'Hydrogenated ergot alkaloid mixture / Vasodilator',
            mechanism: 'Mixture of dihydrogenated ergotoxine alkaloids (dihydroergocornine, dihydroergocristine, dihydroergocryptine). Peripheral vasodilator and weak α-blocker. Claimed nootropic effects (disputed).',
            indications: ['Age-related cognitive decline (dementia — evidence disputed)', 'Peripheral vascular disorders', 'Hypertension in elderly (historical)'],
            sideEffects: ['Nausea', 'Bradycardia', 'Hypotension', 'Nasal stuffiness'],
            contraindications: ['Hypotension', 'Bradycardia', 'Psychosis'],
            dose: '1–2 mg oral 3 times daily or 4.5 mg sustained-release once daily (Hydergine)',
            mnemonics: 'CODErgocrine = COgnitive Decline Ergot mixture (Hydergine)',
            notes: 'Hydergine is the brand name. Widely prescribed for senile dementia in the 1980s–90s but evidence of benefit is weak and disputed. Still available in some countries. Dihydrogenation makes it a pure vasodilator/α-blocker without ergot toxicity of parent compounds.'
        },

        // ── BETA BLOCKERS — MISSING ───────────────────────────────
        'Acebutolol': {
            class: 'Cardioselective β1 blocker with ISA / Second generation',
            mechanism: 'Cardioselective β1 antagonist with intrinsic sympathomimetic activity (ISA) and mild membrane-stabilising activity. ISA causes less resting bradycardia. Also has Class II antiarrhythmic properties.',
            indications: ['Hypertension', 'Angina', 'Cardiac arrhythmias (SVT, ventricular arrhythmias)', 'Post-MI (with preserved EF)'],
            sideEffects: ['Less resting bradycardia (ISA)', 'Fatigue', 'Dizziness', 'Drug-induced lupus (unique — anti-nuclear antibodies)', 'Bronchoconstriction (less risk)'],
            contraindications: ['AV block', 'Cardiogenic shock', 'Sick sinus syndrome', 'Asthma (use cautiously)', 'Lupus (risk of exacerbation)'],
            dose: '200–400 mg oral twice daily (hypertension/arrhythmia)',
            mnemonics: 'ACEbutolol = ACE = Active (ISA) Cardioselective beta-1 bEta blocker',
            notes: 'Unique among beta-blockers: associated with drug-induced lupus erythematosus (anti-nuclear antibodies, anti-histone antibodies). Check ANA if lupus symptoms develop. ISA reduces resting bradycardia — advantage in patients with borderline low HR.'
        },
        'Betaxolol': {
            class: 'Cardioselective β1 blocker (ophthalmic and systemic)',
            mechanism: 'Selective β1 antagonist. Reduces aqueous humour production when applied topically to eye. Systemic use for hypertension. β1 selectivity means less risk of bronchospasm than timolol.',
            indications: ['Glaucoma (topical β-blocker)', 'Hypertension (systemic)', 'Angina'],
            sideEffects: ['Topical: local stinging, systemic absorption (bradycardia, bronchospasm — less than timolol)', 'Systemic: fatigue, bradycardia, cold extremities'],
            contraindications: ['AV block', 'Severe bradycardia', 'Asthma (use with caution — safer than timolol)'],
            dose: '0.25–0.5% ophthalmic drops twice daily; 10–20 mg oral once daily (systemic)',
            mnemonics: 'BETAxolol = BETAxolol = BETA1 selective for eyes (safer in asthma)',
            notes: 'Preferred over timolol for glaucoma in patients with mild asthma/COPD due to β1 selectivity. Less systemic bronchospasm risk. However, β1 selectivity is relative — still use with caution in asthma. Cardioselective unlike timolol (non-selective).'
        },
        'Celiprolol': {
            class: 'Cardioselective β1 blocker with β2 partial agonism / Third generation',
            mechanism: 'Cardioselective β1 blocker with partial β2 agonist activity → mild bronchodilation. Also has α2 antagonist properties → vasodilation. Net effect: antihypertensive with neutral/beneficial effect on airways.',
            indications: ['Hypertension', 'Angina', 'COPD patients requiring beta-blockade'],
            sideEffects: ['Less bradycardia', 'Less bronchospasm (β2 partial agonism)', 'Less cold extremities', 'Headache', 'Dizziness'],
            contraindications: ['AV block', 'Severe bradycardia', 'Cardiogenic shock'],
            dose: '200–400 mg oral once daily',
            mnemonics: 'CELIprolol = CELL = Cardiovascular Epitome of β1 + β2 agonism (unique)',
            notes: 'Unique profile: β1 blocker + β2 partial agonist → may be safer in COPD/mild asthma patients who need beta-blockade. Third-generation beta-blocker. Less metabolic side effects than older agents. Less commonly used than other beta-blockers.'
        },

        // ── TOPICAL DRUGS FOR GLAUCOMA — MISSING ─────────────────
        'Levobunolol': {
            class: 'Non-selective β adrenergic blocker / Topical antiglaucoma',
            mechanism: 'Non-selective β1 and β2 blocker applied topically. Reduces aqueous humour production by ciliary body. Long duration (12–24 hours) allows once or twice daily dosing.',
            indications: ['Open-angle glaucoma', 'Ocular hypertension'],
            sideEffects: ['Systemic: bradycardia, bronchospasm (more risk than betaxolol)', 'Local: stinging, burning, corneal anaesthesia'],
            contraindications: ['Asthma/COPD', 'AV block', 'Sinus bradycardia', 'Heart failure'],
            dose: '0.25–0.5% eye drops once or twice daily',
            mnemonics: 'LEVObunolol = LEVO = Left (non-selective) eye drops (non-selective β blocker)',
            notes: 'Non-selective β-blocker — more systemic side effects than betaxolol (β1 selective). Long duration allows once-daily dosing in some patients. Systemic absorption through nasolacrimal duct is significant — nasolacrimal occlusion reduces systemic side effects.'
        },
        'Carteolol': {
            class: 'Non-selective β adrenergic blocker with ISA / Topical antiglaucoma',
            mechanism: 'Non-selective β blocker with intrinsic sympathomimetic activity (ISA). ISA may reduce systemic side effects (less bradycardia, less effect on lipids). Reduces aqueous humour production.',
            indications: ['Open-angle glaucoma', 'Ocular hypertension', 'Systemic: hypertension, angina'],
            sideEffects: ['Less bradycardia than timolol (ISA)', 'Bronchospasm', 'Local: stinging', 'Systemic absorption effects'],
            contraindications: ['Asthma/COPD', 'Severe bradycardia', 'AV block'],
            dose: '1–2% ophthalmic solution twice daily; 2.5–10 mg oral daily (systemic)',
            mnemonics: 'CARTeolol = CART (carries ISA) = less bradycardia beta blocker',
            notes: 'ISA may provide advantage of fewer cardiovascular side effects compared to timolol. Less bradycardia and less dyslipidaemia than non-ISA beta-blockers. Available in both ophthalmic and oral forms.'
        },
        'Dipivefrine': {
            class: 'Prodrug of adrenaline / α and β agonist for glaucoma',
            mechanism: 'Prodrug of adrenaline (epinephrine). Dipivaloyl ester improves corneal penetration 17× better than adrenaline. Converted to adrenaline by corneal esterases → reduces aqueous production (β2) and increases outflow (α1).',
            indications: ['Open-angle glaucoma (mild to moderate)', 'Ocular hypertension'],
            sideEffects: ['Mydriasis (avoid in angle-closure risk)', 'Conjunctival hyperaemia', 'Tachycardia', 'Headache', 'Black deposits (adrenochrome) with long-term use'],
            contraindications: ['Narrow-angle glaucoma', 'Aphakia (macular oedema risk)', 'MAOIs'],
            dose: '0.1% eye drops twice daily',
            mnemonics: 'DIPIvefrine = DIPI = Drug (prodrug) Improves Penetration Into eye',
            notes: 'Prodrug strategy: dipivaloyl esterification increases lipophilicity → 17× better corneal penetration than adrenaline. Converted to active adrenaline inside eye. Less systemic side effects than systemic adrenaline. Long-term use → adrenochrome (brown/black) deposits in conjunctiva.'
        },
        'Apraclonidine': {
            class: 'Selective α2 adrenergic agonist / Topical antiglaucoma',
            mechanism: 'Selective α2 agonist (related to clonidine). Reduces aqueous humour formation by α2-mediated reduction of cAMP in ciliary body. Also some α1 vasoconstriction. Minimal systemic absorption compared to clonidine.',
            indications: ['Prevention of IOP spike after laser eye procedures', 'Short-term glaucoma management', 'Adjunct to other antiglaucoma drugs'],
            sideEffects: ['Ocular allergy (very common — ~30–40%)', 'Conjunctival blanching', 'Eyelid retraction', 'Dry mouth', 'Drowsiness (α2 central effect)'],
            contraindications: ['MAOIs', 'Hypersensitivity (high allergy rate limits long-term use)', 'Infants'],
            dose: '0.5–1% eye drops 2–3 times daily; 1% before/after laser procedures',
            mnemonics: 'APRACLOnidine = APproximates CLOnidine (related compound) for eye',
            notes: 'Related to clonidine but more selective for eye (less systemic). Very high rate of ocular allergy with chronic use (~40%) — limits long-term use. Best reserved for short-term or perioperative IOP control. 1% used specifically to prevent post-laser IOP spike.'
        },
        'Travoprost': {
            class: 'Prostaglandin analogue (FP receptor agonist) / Antiglaucoma',
            mechanism: 'Selective FP prostanoid receptor agonist. Increases uveoscleral aqueous outflow. Similar mechanism to latanoprost. Contains benzalkonium chloride preservative (or preservative-free formulation).',
            indications: ['Open-angle glaucoma', 'Ocular hypertension'],
            sideEffects: ['Iris pigmentation (permanent)', 'Eyelash changes (growth/darkening)', 'Conjunctival hyperaemia', 'Periorbital fat atrophy', 'CME in aphakic eyes'],
            contraindications: ['Uveitis', 'Aphakia/pseudophakia at risk of CME', 'Pregnancy'],
            dose: '40 mcg/mL (0.004%) eye drops once daily at night',
            mnemonics: 'TRAVOprost = TRAVels through uveoscleral route (prostaglandin)',
            notes: 'Similar efficacy to latanoprost. Available in preservative-free formulation (Travatan Z) — advantage for patients with preservative sensitivity. Benzalkonium chloride in standard formulation can damage corneal epithelium with long-term use.'
        },
        'Bimatoprost': {
            class: 'Prostamide / FP receptor agonist (synthetic prostamide)',
            mechanism: 'Structurally similar to prostaglandin F2α amide (prostamide). Agonist at FP receptors AND prostamide receptors. Increases both uveoscleral AND trabecular outflow — dual outflow mechanism. Most IOP-lowering efficacy of all prostaglandin analogues.',
            indications: ['Open-angle glaucoma (most effective prostaglandin analogue for IOP reduction)', 'Ocular hypertension', 'Eyelash hypotrichosis (Latisse — cosmetic eyelash growth)'],
            sideEffects: ['Iris pigmentation', 'Eyelash growth/darkening (exploited as cosmetic Latisse)', 'Periorbital fat atrophy', 'Conjunctival hyperaemia (most among PG analogues)', 'Periocular skin darkening'],
            contraindications: ['Uveitis', 'Aphakia/pseudophakia', 'Pregnancy', 'Contact lens wearers during instillation'],
            dose: '100 mcg/mL (0.01%) or 300 mcg/mL (0.03%) once daily at night',
            mnemonics: 'BIMAtoprost = BIMAx eyelash growth (Latisse) + MAX IOP reduction',
            notes: 'Most potent IOP-lowering among prostaglandin analogues (~33% reduction). Dual mechanism: uveoscleral + trabecular outflow. Interesting cosmetic application: bimatoprost 0.03% (Latisse) FDA-approved for eyelash hypotrichosis. Periorbital fat atrophy can cause sunken eye appearance.'
        },
        'Brinzolamide': {
            class: 'Topical carbonic anhydrase inhibitor / Antiglaucoma',
            mechanism: 'Inhibits carbonic anhydrase II in ciliary body → reduces aqueous humour secretion. Similar to dorzolamide but available as suspension (less stinging, better tolerated). pH closer to physiological (7.5 vs 5.65 for dorzolamide).',
            indications: ['Open-angle glaucoma (adjunct)', 'Ocular hypertension', 'Alternative when dorzolamide causes stinging'],
            sideEffects: ['Blurred vision (suspension formulation)', 'Bitter taste', 'Less stinging than dorzolamide', 'Transient corneal effects'],
            contraindications: ['Sulfonamide allergy', 'Severe renal impairment'],
            dose: '10 mg/mL (1%) suspension — one drop 2–3 times daily',
            mnemonics: 'BRINZolamide = BRING (suspension) ZONE (pH neutral) — less stinging CAI',
            notes: 'Suspension formulation with physiological pH (7.5) causes significantly less stinging than dorzolamide solution (pH 5.65). Advantage in patients with stinging from dorzolamide. Blurred vision transiently due to suspension — shake well before use. Combined with timolol (Azarga) available.'
        },


        // ═══════════════════════════════════════════════════════════
        // CARDIOVASCULAR DRUGS
        // ═══════════════════════════════════════════════════════════

        // ── ANTIARRHYTHMIC DRUGS ─────────────────────────────────
        'Quinidine': {
            class: 'Class IA antiarrhythmic / Na+ channel blocker',
            mechanism: 'Blocks fast Na+ channels (open state), slowing phase 0 depolarisation. Also blocks K+ channels → prolongs APD and QT interval. Has antimuscarinic and alpha-blocking properties.',
            indications: ['Atrial fibrillation (conversion and maintenance)', 'Atrial flutter', 'Ventricular tachycardia', 'WPW syndrome'],
            sideEffects: ['Cinchonism (tinnitus, headache, blurred vision, vertigo)', 'Diarrhoea', 'QT prolongation / Torsades de pointes', 'Thrombocytopenia', 'Hypotension', 'Lupus-like syndrome'],
            contraindications: ['Complete heart block', 'Long QT syndrome', 'Digoxin toxicity', 'Myasthenia gravis'],
            dose: '200–400 mg orally every 6–8 hours (sulphate); therapeutic level 2–5 mg/L',
            mnemonics: 'QUINIDINE → QUINine derivative → QT prolongation → Quinidine syncope',
            notes: 'Increases digoxin levels by 50% (reduces renal clearance) — reduce digoxin dose when starting quinidine. "Quinidine syncope" = Torsades de pointes causing sudden syncope. Has vagolytic effect — pretreat with digoxin for AF to prevent paradoxical ventricular acceleration.'
        },
        'Procainamide': {
            class: 'Class IA antiarrhythmic / Na+ channel blocker',
            mechanism: 'Blocks Na+ channels like quinidine but less vagolytic. Active metabolite NAPA (N-acetylprocainamide) has Class III properties. Both parent and metabolite contribute to antiarrhythmic effect.',
            indications: ['Ventricular arrhythmias (acute, IV)', 'Atrial fibrillation / flutter', 'WPW with AF', 'Digoxin-induced arrhythmias'],
            sideEffects: ['Drug-induced lupus (30–50% long-term — antinuclear antibodies)', 'Agranulocytosis', 'QT prolongation', 'Hypotension (IV)', 'GI upset'],
            contraindications: ['Complete heart block', 'Systemic lupus erythematosus', 'Torsades de pointes history', 'Myasthenia gravis'],
            dose: '50 mg/min IV (max 17 mg/kg); 500 mg–1 g orally every 4–6 hours',
            mnemonics: 'PROCAINamide = PROCAINE (local anaesthetic) + amide → Na+ blocker → LUPUS risk',
            notes: 'Most common cause of drug-induced lupus among antiarrhythmics. ANA positive in 80% of patients on long-term therapy; clinical lupus in ~30%. Slow acetylators are at higher risk. Check ANA periodically. NAPA metabolite accumulates in renal failure.'
        },
        'Disopyramide': {
            class: 'Class IA antiarrhythmic / Na+ channel blocker',
            mechanism: 'Similar to quinidine but with pronounced anticholinergic (antimuscarinic) effects. Negative inotrope — strongest of Class I agents. Prolongs APD and effective refractory period.',
            indications: ['Ventricular arrhythmias', 'Atrial fibrillation (maintenance)', 'Hypertrophic obstructive cardiomyopathy (HOCM)'],
            sideEffects: ['Dry mouth', 'Urinary retention', 'Constipation', 'Blurred vision (all anticholinergic)', 'Heart failure (negative inotrope)', 'QT prolongation', 'Hypoglycaemia'],
            contraindications: ['Heart failure', 'Glaucoma', 'Urinary retention / BPH', 'Myasthenia gravis', 'Long QT syndrome'],
            dose: '100–200 mg orally every 6 hours; 2 mg/kg IV over 5 min',
            mnemonics: 'DISopyramide = DISease of heart failure risk + DIScomfort (anticholinergic SE)',
            notes: 'Most anticholinergic of all antiarrhythmics — avoid in elderly and in patients with prostate enlargement or glaucoma. Strongest negative inotrope among antiarrhythmics — can precipitate heart failure. Useful in HOCM due to negative inotropic and vasoconstrictive effects.'
        },
        'Lidocaine': {
            class: 'Class IB antiarrhythmic / Na+ channel blocker',
            mechanism: 'Preferentially binds Na+ channels in inactivated state (use-dependent block). Shortens APD and effective refractory period in ischaemic tissue. Minimal effect on normal tissue. Crosses BBB → CNS effects at high doses.',
            indications: ['Ventricular tachycardia (acute, IV)', 'Ventricular fibrillation (post-defibrillation)', 'Digitalis-induced ventricular arrhythmias', 'Local anaesthesia'],
            sideEffects: ['CNS: dizziness, paraesthesia, slurred speech, seizures (dose-dependent)', 'Cardiovascular: bradycardia, hypotension (high doses)', 'Respiratory depression'],
            contraindications: ['Heart block (2nd/3rd degree)', 'Sino-atrial disease', 'Adams-Stokes syndrome'],
            dose: '1–1.5 mg/kg IV bolus then 1–4 mg/min infusion; therapeutic level 1.5–5 mg/L',
            mnemonics: 'LIDOCAINE → L = Local anaesthetic + antiarrhythmic → IB (Inactivated state Block)',
            notes: 'IV use only for arrhythmias (extensive first-pass metabolism). Effective primarily for ventricular arrhythmias in the setting of acute MI. CNS toxicity appears before cardiac toxicity — early warning sign. Not effective for supraventricular arrhythmias.'
        },
        'Mexiletine': {
            class: 'Class IB antiarrhythmic / Na+ channel blocker (oral)',
            mechanism: 'Oral analogue of lidocaine. Binds Na+ channels in inactivated state. Shortens APD. Available as oral formulation unlike lidocaine.',
            indications: ['Chronic ventricular arrhythmias (oral prophylaxis)', 'Long QT syndrome (adjunct)', 'Myotonic disorders (off-label)'],
            sideEffects: ['Nausea', 'Vomiting', 'Tremor', 'Dizziness', 'Ataxia', 'Diplopia', 'Confusion'],
            contraindications: ['Cardiogenic shock', '2nd/3rd degree AV block', 'Severe hepatic impairment'],
            dose: '150–300 mg orally every 8 hours (with food)',
            mnemonics: 'MEXiletine = MEX (oral form of liDEX/lidocaine) → oral IB antiarrhythmic',
            notes: 'Oral lidocaine equivalent. GI side effects minimised by taking with food. Useful for long-term ventricular arrhythmia suppression. Also used in Long QT syndrome (especially LQT3) to shorten QT interval.'
        },
        'Flecainide': {
            class: 'Class IC antiarrhythmic / Na+ channel blocker',
            mechanism: 'Most potent Na+ channel blocker — slow onset, slow offset (use-dependent). Markedly slows conduction (widening QRS). Minimal effect on APD. Strong negative inotrope.',
            indications: ['Paroxysmal AF/flutter (pill-in-the-pocket)', 'SVT (WPW)', 'Ventricular arrhythmias in structurally normal heart'],
            sideEffects: ['Proarrhythmia (lethal in structural heart disease — CAST trial)', 'Blurred vision', 'Dizziness', 'Dyspnoea', 'QRS widening', 'Heart failure'],
            contraindications: ['Structural heart disease', 'Post-MI', 'Heart failure', 'Significant LV dysfunction', 'AV block'],
            dose: '50–150 mg orally twice daily',
            mnemonics: 'FLECAINIDE → FLEXI (flexible — slow on/off) → CAST = Catastrophic in structural heart disease',
            notes: 'CAST trial (1989): Flecainide and encainide increased mortality after MI despite suppressing arrhythmias. Now restricted to patients WITHOUT structural heart disease. "Pill-in-the-pocket" approach: patient takes flecainide at AF onset in appropriate patients.'
        },
        'Propafenone': {
            class: 'Class IC antiarrhythmic / Na+ channel blocker (also weak beta-blocker)',
            mechanism: 'Potent Na+ channel blocker with additional weak beta-adrenoceptor and calcium channel blocking activity. Slows conduction and prolongs refractoriness in atria, ventricles, and AV node.',
            indications: ['Paroxysmal AF/flutter', 'SVT (WPW)', 'Ventricular arrhythmias (structurally normal heart)'],
            sideEffects: ['Metallic taste', 'Nausea', 'Dizziness', 'Bronchospasm (beta-blocking effect)', 'Proarrhythmia', 'Worsening heart failure'],
            contraindications: ['Structural heart disease', 'Post-MI', 'Heart failure', 'Asthma/COPD', 'Severe bradycardia'],
            dose: '150–300 mg orally every 8 hours',
            mnemonics: 'PROPAfenone = PROPranolol-like (has beta-blocking property) + IC Na+ blocker',
            notes: 'Unique among Class IC drugs — has additional weak beta-blocking activity. Contraindicated in asthma due to this beta-blocking effect. Like flecainide, avoid in structural heart disease. Active metabolite (5-hydroxypropafenone) also contributes to effect.'
        },
        'Amiodarone': {
            class: 'Class III antiarrhythmic / K+ channel blocker (also I, II, IV effects)',
            mechanism: 'Blocks K+ channels → prolongs APD and QT interval. Also blocks Na+ and Ca2+ channels and has non-competitive beta-blocking activity. "Broadest spectrum" antiarrhythmic.',
            indications: ['Ventricular fibrillation / pulseless VT (IV — ACLS)', 'Refractory VT/VF', 'AF (rate and rhythm control)', 'SVT', 'WPW'],
            sideEffects: ['Pulmonary toxicity (pneumonitis/fibrosis)', 'Thyroid dysfunction (hyper or hypo)', 'Photosensitivity / skin discolouration (blue-grey)', 'Corneal microdeposits', 'Peripheral neuropathy', 'Hepatotoxicity', 'QT prolongation'],
            contraindications: ['Sinus bradycardia / SA block', 'Iodine allergy (relative)', 'Thyroid disease (relative)', 'Severe pulmonary disease'],
            dose: 'VF/VT: 300 mg IV bolus; AF: 200 mg oral 3 times/day (loading) then 100–200 mg/day (maintenance)',
            mnemonics: 'AMIODARONE = A Most Irritating Or Dangerous A(rrythmia) Remedy — O(rgan toxicity) N(umerous)',
            notes: 'Most effective antiarrhythmic but most toxic. Half-life 40–55 days (stored in fat/organs). Check TFTs, LFTs, PFTs, and eyes every 6 months. Contains 37% iodine by weight — hence thyroid effects. Drug of choice in ACLS for shock-refractory VF/pulseless VT.'
        },
        'Adenosine': {
            class: 'Endogenous nucleoside / Class V antiarrhythmic',
            mechanism: 'Activates cardiac A1 adenosine receptors → hyperpolarises SA and AV nodes (via GIRK channels) → transient AV block. Half-life <10 seconds. Terminates re-entrant tachycardias that involve the AV node.',
            indications: ['Paroxysmal SVT (drug of choice for acute termination)', 'Diagnosis of SVT vs VT (differential)', 'Diagnostic agent during EP studies'],
            sideEffects: ['Transient flushing', 'Chest tightness / dyspnoea', 'Bradycardia / asystole (seconds)', 'Bronchospasm (avoid in asthma)'],
            contraindications: ['Asthma / COPD (bronchospasm risk)', '2nd/3rd degree AV block', 'Sick sinus syndrome', 'WPW with AF (can accelerate conduction)'],
            dose: '6 mg rapid IV bolus; if no effect after 1–2 min: 12 mg; use largest available vein + flush immediately',
            mnemonics: 'ADENOSINE = A DENse Node-Slowing drug → terminates SVT in seconds',
            notes: 'Ultra-short half-life (<10 seconds) — must be given as rapid IV bolus followed immediately by 20 mL saline flush. Warn patient of transient distressing chest tightness. Theophylline/caffeine antagonise its effects (competitive A1 receptor blockade). Dipyridamole potentiates it.'
        },
        'Digoxin': {
            class: 'Cardiac glycoside / Positive inotrope + antiarrhythmic',
            mechanism: 'Inhibits Na+/K+-ATPase pump → raises intracellular Na+ → reduces Na+/Ca2+ exchange → increases intracellular Ca2+ → positive inotropy. Enhances vagal tone → slows SA and AV nodes (rate control). Narrow therapeutic index.',
            indications: ['Heart failure (with AF — rate control + inotropy)', 'Atrial fibrillation / flutter (rate control)', 'SVT (second-line)'],
            sideEffects: ['GI: nausea, vomiting, anorexia (early toxicity)', 'CNS: visual disturbances (yellow-green halos), confusion', 'Cardiac: any arrhythmia possible — PAT with block is classic', 'Hypokalaemia potentiates toxicity'],
            contraindications: ['WPW syndrome (accelerates accessory pathway)', 'Hypertrophic obstructive cardiomyopathy', 'AV block (2nd/3rd degree)', 'Ventricular fibrillation'],
            dose: '0.125–0.25 mg orally daily; therapeutic level 0.5–2 ng/mL',
            mnemonics: 'DIGOXIN = DIG out the toxicity (narrow TI) → Yellow-green vision + PAT with Block = toxicity',
            notes: 'Therapeutic range 0.5–0.9 ng/mL in HF (higher levels increase mortality). Toxicity potentiated by hypokalaemia, hypomagnesaemia, hypercalcaemia. Quinidine, verapamil, amiodarone all increase digoxin levels. Antidote: Digibind (digoxin-specific Fab fragments). Hypokalaemia is the most common precipitant of toxicity.'
        },
        'Verapamil': {
            class: 'Class IV antiarrhythmic / Non-dihydropyridine calcium channel blocker',
            mechanism: 'Blocks L-type Ca2+ channels in SA and AV nodes — slows rate and conduction. Also vasodilates. Negative chronotrope, dromotrope, and inotrope. Does not affect accessory pathways.',
            indications: ['SVT (acute termination)', 'AF/flutter (rate control)', 'Hypertension', 'Stable angina', 'Hypertrophic cardiomyopathy'],
            sideEffects: ['Bradycardia', 'AV block', 'Hypotension', 'Constipation', 'Peripheral oedema', 'Worsening heart failure'],
            contraindications: ['WPW + AF (accelerates accessory pathway if blocks AV node)', 'Severe LV dysfunction', 'Concomitant beta-blocker (IV — fatal bradycardia)', 'Sick sinus syndrome'],
            dose: '5–10 mg IV over 2 min (SVT); 40–120 mg oral 3 times daily',
            mnemonics: 'VERApamil = VERy good for SVT + Rate control but beware WPW (Ventricular acceleration risk)',
            notes: 'Never use IV verapamil + IV beta-blocker simultaneously — severe bradycardia/asystole risk. Contraindicated in WPW + AF because blocking the AV node can force all conduction through the accessory pathway, causing ventricular fibrillation. Constipation is the most common side effect.'
        },
        'Diltiazem': {
            class: 'Class IV antiarrhythmic / Non-dihydropyridine calcium channel blocker',
            mechanism: 'Blocks L-type Ca2+ channels in SA node, AV node, and vascular smooth muscle. Less negative inotropic than verapamil. Slows heart rate and AV conduction. Vasodilates coronary and peripheral vessels.',
            indications: ['AF/flutter (rate control)', 'SVT', 'Hypertension', 'Angina (stable and vasospastic)'],
            sideEffects: ['Bradycardia', 'AV block', 'Hypotension', 'Peripheral oedema', 'Dizziness', 'Constipation (less than verapamil)'],
            contraindications: ['WPW with AF', 'Sick sinus syndrome', 'Severe LV dysfunction', 'Concurrent IV beta-blocker', '2nd/3rd degree AV block'],
            dose: '0.25 mg/kg IV bolus (rate control); 30–90 mg oral 3–4 times daily',
            mnemonics: 'DILTiazem = DILaTes vessels + drops rate (less constipation than Verapamil)',
            notes: 'Less constipating and less negatively inotropic than verapamil — preferred in patients with mild LV dysfunction. Same contraindication as verapamil for WPW + AF. Both verapamil and diltiazem are safe in supraventricular arrhythmias but both contraindicated in WPW + AF.'
        },

        // ── ANTIANGINAL DRUGS ─────────────────────────────────────
        'Glyceryl trinitrate (GTN)': {
            class: 'Organic nitrate / Antianginal vasodilator',
            mechanism: 'Converted to nitric oxide (NO) in vascular smooth muscle → activates guanylyl cyclase → ↑cGMP → dephosphorylation of myosin light chain → vasodilation. Primarily venodilator → reduces preload. At higher doses dilates arterioles → reduces afterload. Dilates coronary vessels.',
            indications: ['Acute angina (sublingual — drug of choice)', 'Angina prophylaxis (transdermal, oral SR)', 'Acute heart failure (IV)', 'Hypertensive emergency (IV)', 'Oesophageal spasm'],
            sideEffects: ['Headache (most common — due to meningeal vasodilation)', 'Flushing', 'Postural hypotension', 'Reflex tachycardia', 'Tolerance (with continuous use)'],
            contraindications: ['PDE5 inhibitors (sildenafil, tadalafil — severe hypotension)', 'Severe hypotension / hypovolaemia', 'Hypertrophic obstructive cardiomyopathy', 'Increased ICP'],
            dose: 'Sublingual: 0.3–0.6 mg (repeat every 5 min, max 3 doses); IV: 5–200 mcg/min; Transdermal: 5–15 mg/24h patch',
            mnemonics: 'GTN = Goes To Nitric oxide → Headache + Hypotension + Helps angina STAT',
            notes: 'Drug of choice for acute angina attack. Sublingual onset: 1–2 minutes, duration: 20–30 minutes. Tolerance develops with continuous/high-dose use (from depletion of sulfhydryl groups) — use nitrate-free interval of 8–12 hours daily. Absolutely contraindicated with PDE5 inhibitors (life-threatening hypotension).'
        },
        'Isosorbide dinitrate': {
            class: 'Organic nitrate / Antianginal (long-acting)',
            mechanism: 'Prodrug metabolised to active isosorbide-2-mononitrate and isosorbide-5-mononitrate (ISMN). ISMN is the active form. Same mechanism as GTN — releases NO → vasodilation. Oral bioavailability ~20–25% (first-pass).',
            indications: ['Angina prophylaxis (oral)', 'Heart failure (adjunct, with hydralazine)', 'Oesophageal spasm'],
            sideEffects: ['Headache', 'Flushing', 'Postural hypotension', 'Tolerance', 'Dizziness'],
            contraindications: ['PDE5 inhibitors', 'Hypovolaemia', 'Severe anaemia', 'HOCM'],
            dose: '5–40 mg orally 3 times daily (allow nitrate-free interval); 2.5–10 mg sublingual',
            mnemonics: 'ISDN → IS-Di-Nitrate → metabolised to ISMN (active) → intermediate duration',
            notes: 'Sublingual ISDN onset 2–5 min (slower than GTN). V-HeFT trial: hydralazine + ISDN reduced mortality in heart failure patients who cannot tolerate ACE inhibitors — particularly beneficial in African-American patients.'
        },
        'Isosorbide mononitrate': {
            class: 'Organic nitrate / Antianginal (active metabolite)',
            mechanism: 'Active metabolite of isosorbide dinitrate. Not subject to first-pass metabolism — 100% bioavailability. Releases NO → vasodilation. Longer half-life than ISDN (4–5 hours).',
            indications: ['Angina prophylaxis', 'Heart failure (adjunct)'],
            sideEffects: ['Headache', 'Flushing', 'Hypotension', 'Tolerance', 'Dizziness'],
            contraindications: ['PDE5 inhibitors', 'Cardiomyopathy with obstruction', 'Severe hypotension'],
            dose: '20–40 mg orally twice daily (eccentric dosing: 8 AM and 3 PM to allow nitrate-free interval); SR: 30–120 mg once daily',
            mnemonics: 'ISMN = Is Most Notable for bioavailability (100%) — No first-pass',
            notes: 'Preferred oral nitrate due to complete bioavailability and predictable effect. Eccentric dosing (morning and early afternoon — not evening) creates a nitrate-free interval to prevent tolerance.'
        },
        'Amlodipine': {
            class: 'Dihydropyridine calcium channel blocker / Antianginal + Antihypertensive',
            mechanism: 'Blocks L-type Ca2+ channels in vascular smooth muscle and cardiac muscle. Predominantly vasodilatory with minimal cardiac conduction effects. Long half-life (~35–50 hours) → once daily dosing, smooth BP control, no reflex tachycardia with slow onset.',
            indications: ['Hypertension', 'Stable angina', 'Vasospastic (Prinzmetal) angina', 'Coronary artery disease'],
            sideEffects: ['Peripheral oedema (most common — dose-dependent)', 'Flushing', 'Headache', 'Palpitations', 'Gingival hyperplasia (rare)'],
            contraindications: ['Cardiogenic shock', 'Unstable angina (alone)', 'Severe aortic stenosis'],
            dose: '5–10 mg orally once daily',
            mnemonics: 'AMLodipine = A Most Loved drug — long half-life, once daily, well tolerated',
            notes: 'Most widely prescribed calcium channel blocker. Peripheral oedema (ankle swelling) is dose-dependent and common — can reduce by using lowest effective dose or adding ACE inhibitor. ACCOMPLISH trial: amlodipine + benazepril superior to HCTZ + benazepril. Safe in HF (PRAISE trial — neutral/beneficial in non-ischaemic HF).'
        },
        'Nifedipine': {
            class: 'Dihydropyridine calcium channel blocker (short-acting)',
            mechanism: 'Potent L-type Ca2+ channel blocker in vascular smooth muscle. Rapid vasodilation → reflex tachycardia (especially short-acting formulation). Little cardiac conduction effect.',
            indications: ['Hypertensive emergency (oral SR/SL — controversial)', 'Vasospastic angina (drug of choice)', 'Raynaud phenomenon', 'Hypertension (SR/LA formulation)', 'Preterm labour (tocolysis)'],
            sideEffects: ['Reflex tachycardia (especially short-acting)', 'Flushing', 'Headache', 'Peripheral oedema', 'Worsening angina (short-acting — contraindicated post-MI)'],
            contraindications: ['Acute MI / unstable angina (short-acting)', 'Severe aortic stenosis', 'Cardiogenic shock'],
            dose: 'SR: 30–90 mg once daily; immediate-release: 10–20 mg 3 times daily (avoid)',
            mnemonics: 'NIFEdipine = Nasty IF short-acting (reflex tachycardia) → NICE in SR formulation',
            notes: 'Short-acting nifedipine capsules associated with increased mortality post-MI — BANNED for hypertensive emergencies by most guidelines. SR/LA formulation safe and effective. Drug of choice for vasospastic (Prinzmetal) angina — most potent coronary vasodilator among CCBs.'
        },
        'Ranolazine': {
            class: 'Late Na+ current inhibitor / Antianginal (metabolic)',
            mechanism: 'Inhibits the late inward Na+ current (late INa) in ischaemic myocardium → reduces intracellular Na+ accumulation → reduces Ca2+ overload via Na+/Ca2+ exchange → reduces diastolic wall stress and O2 demand. Does not affect heart rate or blood pressure.',
            indications: ['Chronic stable angina (add-on therapy when other agents insufficient)', 'Angina in patients who cannot tolerate beta-blockers or CCBs'],
            sideEffects: ['QT prolongation', 'Dizziness', 'Headache', 'Constipation', 'Nausea'],
            contraindications: ['Long QT syndrome', 'Hepatic cirrhosis', 'Concurrent strong CYP3A4 inhibitors (ketoconazole, clarithromycin)'],
            dose: '500–1000 mg orally twice daily (must swallow whole — do not crush)',
            mnemonics: 'RANOLAZINE = RANge extender for angina — does NOT change rate or BP',
            notes: 'Unique antianginal — no effect on heart rate or BP, making it suitable as add-on therapy. Metabolised by CYP3A4 and CYP2D6. Simvastatin dose should be limited to 20 mg when combined with ranolazine. Approved as second-line add-on for refractory angina.'
        },
        'Nicorandil': {
            class: 'K+-ATP channel opener + nitrate / Antianginal',
            mechanism: 'Dual mechanism: (1) Opens ATP-sensitive K+ channels in vascular smooth muscle → hyperpolarisation → vasodilation. (2) Contains nitrate moiety → releases NO → additional vasodilation. Dilates both coronary arteries and veins.',
            indications: ['Stable angina (second-line)', 'Refractory angina', 'Acute coronary syndrome (IV in some guidelines)', 'Cardioprotection (ischaemic preconditioning)'],
            sideEffects: ['Headache', 'Flushing', 'Hypotension', 'GI ulceration (mucosal — buccal, anal, intestinal)', 'Palpitations'],
            contraindications: ['PDE5 inhibitors', 'Cardiogenic shock', 'Left ventricular failure'],
            dose: '10–30 mg orally twice daily',
            mnemonics: 'NICORANDIL = NICO (nicotinamide) + RANDIL (vasodilator) = Nitrate + K-channel opener',
            notes: 'Unique dual mechanism provides vasodilation of both arteries and veins (reducing both afterload and preload). GI ulceration (buccal, anal, intestinal) is a rare but important adverse effect — may be severe. IONA trial showed mortality benefit in angina patients.'
        },
        'Ivabradine': {
            class: 'Selective If (funny current) inhibitor / Heart rate-lowering agent',
            mechanism: 'Selectively inhibits the hyperpolarisation-activated cyclic nucleotide-gated (HCN) channels (If current) in SA node pacemaker cells → slows spontaneous diastolic depolarisation → reduces heart rate. No effect on contractility, conduction, or blood pressure.',
            indications: ['Stable angina (heart rate reduction)', 'Heart failure with reduced EF (HR >70/min, already on beta-blocker)', 'Inappropriate sinus tachycardia'],
            sideEffects: ['Bradycardia', 'Phosphenes (luminous visual phenomena)', 'Visual disturbances', 'Atrial fibrillation', 'Headache'],
            contraindications: ['Resting HR <60 bpm', 'Sick sinus syndrome', 'AF (requires sinus rhythm to work)', 'Severe hepatic impairment', 'Pregnancy'],
            dose: '2.5–7.5 mg orally twice daily',
            mnemonics: 'IVABRADINE = IVA BRADycardia (reduces rate) → funny (If) current blocker',
            notes: 'Only works in sinus rhythm. SHIFT trial: ivabradine reduced hospitalisation for HF worsening. SIGNIFY trial: ivabradine worsened outcomes in stable CAD without HF — restrict to HF indication. Phosphenes (luminous visual phenomena) occur in ~14% — usually mild and transient.'
        },

        // ── ANTIHYPERTENSIVE DRUGS ────────────────────────────────
        'Captopril': {
            class: 'ACE inhibitor / Antihypertensive (prototype)',
            mechanism: 'Competitively inhibits angiotensin-converting enzyme (ACE) → prevents conversion of Ang I → Ang II. Also inhibits bradykinin breakdown (bradykinin accumulation → cough and angioedema). Reduces aldosterone → reduces Na+/water retention.',
            indications: ['Hypertension', 'Heart failure', 'Post-MI (LV dysfunction)', 'Diabetic nephropathy (reduces proteinuria)', 'CKD with proteinuria'],
            sideEffects: ['Dry cough (10–15% — bradykinin mediated)', 'Hyperkalaemia', 'First-dose hypotension', 'Angioedema (rare — life-threatening)', 'Rash', 'Taste disturbances (dysgeusia)', 'Renal impairment (bilateral RAS)'],
            contraindications: ['Bilateral renal artery stenosis', 'Pregnancy (all trimesters)', 'Prior ACE inhibitor-induced angioedema', 'Concurrent aliskiren in DM/CKD'],
            dose: '6.25–50 mg orally 2–3 times daily (short half-life — multiple daily dosing)',
            mnemonics: 'CAPTOPRIL = CAPTURES Ang I → II conversion + COUGH (its calling card)',
            notes: 'First ACE inhibitor — prototype. Short acting (3× daily dosing) unlike newer agents. CONSENSUS and SOLVD trials established ACE inhibitors in HF. Cough occurs in 10–15% (more common in Asians/Africans) — switch to ARB. Angioedema most dangerous SE — can be life-threatening. Avoid NSAIDs (blunt antihypertensive effect + increase nephrotoxicity risk).'
        },
        'Enalapril': {
            class: 'ACE inhibitor / Antihypertensive (prodrug)',
            mechanism: 'Prodrug — hydrolysed to active enalaprilat. Inhibits ACE → reduces Ang II formation. Longer acting than captopril — twice-daily dosing. No sulfhydryl group (unlike captopril) → fewer rash/taste side effects.',
            indications: ['Hypertension', 'Heart failure', 'Asymptomatic LV dysfunction (post-MI)', 'Diabetic nephropathy'],
            sideEffects: ['Dry cough', 'Hyperkalaemia', 'First-dose hypotension', 'Angioedema', 'Renal impairment'],
            contraindications: ['Bilateral RAS', 'Pregnancy', 'Prior ACE inhibitor angioedema'],
            dose: '2.5–40 mg orally once or twice daily',
            mnemonics: 'ENALAPRIL = ENAmided prodrug (ENALAPRILAT active) → Twice daily unlike captopril',
            notes: 'CONSENSUS trial: enalapril reduced mortality by 40% in severe HF. SOLVD trial: enalapril reduced mortality and hospitalisation in mild-moderate HF and asymptomatic LV dysfunction. No sulfhydryl group → less rash and dysgeusia than captopril.'
        },
        'Ramipril': {
            class: 'ACE inhibitor / Antihypertensive + cardioprotective',
            mechanism: 'Prodrug (ramiprilat active form). Long-acting ACE inhibitor. High tissue ACE affinity. Reduces Ang II, aldosterone, and bradykinin degradation.',
            indications: ['Hypertension', 'Post-MI heart failure', 'High cardiovascular risk (prevention)', 'Diabetic and non-diabetic nephropathy'],
            sideEffects: ['Dry cough', 'Hyperkalaemia', 'Angioedema', 'Renal impairment', 'First-dose hypotension'],
            contraindications: ['Bilateral RAS', 'Pregnancy', 'Prior ACE inhibitor angioedema'],
            dose: '1.25–10 mg orally once daily',
            mnemonics: 'RAMIPRIL = RAM (long-lasting, charges through) → HOPE trial hero',
            notes: 'HOPE trial: ramipril reduced MI, stroke, and cardiovascular death by 22% in high-risk patients WITHOUT heart failure or LV dysfunction — establishing ACE inhibitors for cardiovascular prevention. One of the most evidence-based drugs in medicine.'
        },
        'Losartan': {
            class: 'Angiotensin II receptor blocker (ARB) / AT1 receptor antagonist',
            mechanism: 'Selectively blocks AT1 receptors → blocks vasoconstriction, aldosterone secretion, and sympathetic activation by Ang II. Unlike ACE inhibitors, does NOT affect bradykinin → NO cough or angioedema. Ang II levels actually rise (stimulates AT2 → potentially beneficial vasodilation).',
            indications: ['Hypertension', 'Heart failure (intolerant to ACE inhibitors)', 'Diabetic nephropathy (in type 2 DM — preferred)', 'Post-MI LV dysfunction', 'Prevention of AF recurrence', 'Hypertension + LVH (LIFE trial)'],
            sideEffects: ['Hyperkalaemia', 'Renal impairment', 'Hypotension', 'Dizziness', 'Rarely angioedema (much less than ACE inhibitors)'],
            contraindications: ['Bilateral RAS', 'Pregnancy', 'Concurrent aliskiren (in DM/CKD)', 'Dual blockade with ACE inhibitor (avoid generally)'],
            dose: '25–100 mg orally once daily',
            mnemonics: 'LOSARTAN = LOSes cough (no bradykinin effect) → AT1 blocker → LIFE trial for LVH',
            notes: 'Drug of choice in hypertension + type 2 DM with nephropathy (RENAAL trial). LIFE trial: losartan superior to atenolol for LVH regression and stroke prevention. Does not cause cough — preferred when ACE inhibitor cough is intolerable. Has additional uricosuric effect (lowers uric acid) — unique among ARBs.'
        },
        'Telmisartan': {
            class: 'Angiotensin II receptor blocker (ARB) / AT1 antagonist',
            mechanism: 'Selective AT1 receptor antagonist with longest half-life among ARBs (24 hours). Also partial PPAR-gamma agonist → potential metabolic benefits (reduces insulin resistance). High lipophilicity → good tissue penetration.',
            indications: ['Hypertension', 'Cardiovascular risk reduction (ONTARGET)', 'Diabetic nephropathy', 'HF intolerant to ACE inhibitors'],
            sideEffects: ['Hyperkalaemia', 'Renal impairment', 'Hypotension', 'Dizziness', 'Back pain'],
            contraindications: ['Bilateral RAS', 'Pregnancy', 'Severe hepatic impairment (biliary excretion)'],
            dose: '20–80 mg orally once daily',
            mnemonics: 'TELMIsartan = TELescopic long half-life (24h) → once daily → ONTARGET trial',
            notes: 'Longest half-life among ARBs → sustained 24-hour BP control, particularly important for early morning BP surge. ONTARGET trial: telmisartan non-inferior to ramipril for cardiovascular outcomes in high-risk patients. Excreted almost entirely in bile (hepatic elimination) — safe in renal impairment but use caution in hepatic disease.'
        },
        'Hydrochlorothiazide': {
            class: 'Thiazide diuretic / Antihypertensive',
            mechanism: 'Inhibits Na+/Cl− cotransporter in distal convoluted tubule → reduces Na+ and water reabsorption. Initially reduces plasma volume; long-term antihypertensive effect due to peripheral vasodilation (mechanism unclear). Increases Ca2+ reabsorption (useful in hypercalciuria). Increases uric acid (reduces excretion).',
            indications: ['Hypertension (first-line)', 'Oedema (mild-moderate)', 'Heart failure (adjunct)', 'Nephrogenic diabetes insipidus (paradoxical)'],
            sideEffects: ['Hypokalaemia (most common electrolyte SE)', 'Hyperuricaemia / gout', 'Hyperglycaemia', 'Hyperlipidaemia', 'Hyponatraemia', 'Hypomagnesaemia', 'Hypercalcaemia', 'Erectile dysfunction', 'Photosensitivity'],
            contraindications: ['Gout', 'Anuria', 'Hyponatraemia / hypokalaemia', 'Sulfonamide allergy'],
            dose: '12.5–25 mg orally once daily (antihypertensive effect maxed at 25 mg)',
            mnemonics: 'THIAZIDE → Think HyperGLUC (Glucose↑, Lipids↑, Uric acid↑, Ca2+↑) + HypoNaKMg',
            notes: 'JNC guidelines recommend thiazides as first-line for uncomplicated hypertension. Antihypertensive ceiling at 25 mg/day — higher doses increase side effects without additional BP reduction. Paradoxically reduces urine volume in nephrogenic DI by causing mild volume depletion → proximal tubule reabsorption compensates. Preferred in osteoporosis (increases Ca2+ reabsorption).'
        },
        'Furosemide': {
            class: 'Loop diuretic / Antihypertensive + decongestive',
            mechanism: 'Inhibits Na+/K+/2Cl− cotransporter (NKCC2) in thick ascending limb of loop of Henle → most potent diuretic. Also vasodilates renal afferent arterioles (acute effect, prostaglandin-mediated). Can work in severe renal impairment (unlike thiazides).',
            indications: ['Acute pulmonary oedema (IV — first-line)', 'Chronic heart failure oedema', 'Hypertension (renal impairment)', 'Hypercalcaemia (forced diuresis)', 'Nephrotic syndrome', 'Cirrhotic ascites'],
            sideEffects: ['Hypokalaemia', 'Hyponatraemia', 'Hypomagnesaemia', 'Hypocalcaemia (unlike thiazides)', 'Hyperuricaemia / gout', 'Ototoxicity (high IV doses — with aminoglycosides)', 'Dehydration', 'Metabolic alkalosis'],
            contraindications: ['Anuria', 'Hepatic coma', 'Sulfonamide allergy', 'Hypovolaemia / dehydration'],
            dose: '20–80 mg IV/oral (acute oedema); 40–80 mg oral once or twice daily (chronic)',
            mnemonics: 'FUROSEMIDE = FURious diuresis + FURther (ascending) Loop of Henle → potent + LOSES Ca2+',
            notes: 'Most potent diuretic class. Unlike thiazides, loses calcium (increases hypercalciuria). Effective even in severe renal impairment (GFR <30 mL/min). IV furosemide for acute pulmonary oedema: onset 5 min (vasodilation), diuresis within 30 min. Ototoxicity risk with rapid IV injection or concurrent aminoglycosides — infuse slowly.'
        },
        'Spironolactone': {
            class: 'Potassium-sparing diuretic / Aldosterone antagonist',
            mechanism: 'Competitive antagonist of aldosterone at mineralocorticoid receptors in collecting duct → blocks aldosterone-mediated Na+ reabsorption and K+ excretion → retains K+, excretes Na+. Also blocks androgen receptors (antiandrogenic side effects). Reduces cardiac fibrosis in HF.',
            indications: ['Primary hyperaldosteronism (diagnostic + treatment)', 'Heart failure with reduced EF (mortality reduction)', 'Resistant hypertension (4th line)', 'Cirrhotic ascites', 'Nephrotic syndrome', 'Acne / hirsutism in females'],
            sideEffects: ['Hyperkalaemia (most dangerous)', 'Gynaecomastia (males — antiandrogenic)', 'Menstrual irregularities (females)', 'Metabolic acidosis', 'GI upset'],
            contraindications: ['Hyperkalaemia', 'Severe renal impairment (CrCl <30 mL/min)', 'Concurrent ACE inhibitor/ARB (monitor K+ carefully)', 'Anuria'],
            dose: '25–50 mg daily (HF); 100–400 mg daily (hyperaldosteronism, ascites)',
            mnemonics: 'SPIRONOLACTONE = SPIRO = Saves K+ (K+-sparing) + Stops aldosterone + Side effect: gynecomastia',
            notes: 'RALES trial: spironolactone 25 mg reduced mortality by 30% in severe HF (NYHA III-IV) — one of landmark HF trials. Monitor K+ closely especially with ACE inhibitors/ARBs. Gynecomastia is the main reason for switching to eplerenone (more selective mineralocorticoid antagonist, no androgenic SE). Monitor renal function.'
        },
        'Hydralazine': {
            class: 'Direct arteriolar vasodilator / Antihypertensive',
            mechanism: 'Directly relaxes arteriolar smooth muscle (mechanism unclear — may open K+ channels and/or increase cGMP). Selective arterial dilation → reflex tachycardia, increased cardiac output. Does not dilate veins → no postural hypotension.',
            indications: ['Hypertensive emergency (IV)', 'Severe hypertension in pregnancy (IV)', 'Heart failure with nitrates (V-HeFT — in black patients)', 'Hypertension resistant to other agents'],
            sideEffects: ['Reflex tachycardia', 'Sodium/water retention (fluid retention)', 'Drug-induced lupus (SLE — slow acetylators, high dose >200 mg/day)', 'Headache', 'Angina (tachycardia)', 'Peripheral neuropathy (pyridoxine deficiency — treat with B6)'],
            contraindications: ['Dissecting aortic aneurysm', 'Coronary artery disease (reflex tachycardia worsens)', 'Systemic lupus erythematosus', 'Mitral valve disease'],
            dose: '10–50 mg oral every 6 hours; 5–20 mg IV/IM (hypertensive emergency)',
            mnemonics: 'HYDRALAZINE = HYDRAulic pressure LAZE (reduces) → LUPUS risk (slow acetylators)',
            notes: 'Drug-induced lupus: occurs with doses >200 mg/day, in slow acetylators (HLA-DR4). ANA positive in >80%, clinical SLE in ~20%. Peripheral neuropathy due to pyridoxine deficiency — supplement B6 in patients at risk. V-HeFT: hydralazine + ISDN reduced mortality in black patients with HF (even more than in white patients).'
        },
        'Methyldopa': {
            class: 'Central alpha-2 agonist / Antihypertensive',
            mechanism: 'Prodrug — converted to alpha-methylnoradrenaline in CNS → stimulates central alpha-2 receptors → reduces sympathetic outflow → lowers BP, HR. Also stimulates peripheral presynaptic alpha-2 receptors → reduces NA release.',
            indications: ['Hypertension in pregnancy (drug of choice)', 'Hypertensive emergencies (historical)', 'Renal hypertension'],
            sideEffects: ['Sedation (most common)', 'Dry mouth', 'Positive Coombs test (up to 20%)', 'Haemolytic anaemia (2%)', 'Hepatotoxicity', 'Hyperprolactinaemia (gynaecomastia, galactorrhoea)', 'Drug-induced lupus'],
            contraindications: ['Liver disease (active)', 'Pheochromocytoma', 'Concurrent MAOIs', 'Depression'],
            dose: '250–1000 mg orally 2–3 times daily; 250–500 mg IV every 6 hours',
            mnemonics: 'METHYLDOPA = METH (CNS drug) → alpha-2 agonist → MATERNAL drug of choice (pregnancy)',
            notes: 'Drug of choice for hypertension in pregnancy (most evidence for safety). Positive Coombs test in 20% but clinical haemolytic anaemia in only 2%. Long track record of fetal safety. Sedation is significant and limits use in non-pregnant patients.'
        },
        'Clonidine': {
            class: 'Central alpha-2 agonist / Antihypertensive (imidazoline)',
            mechanism: 'Stimulates central alpha-2 adrenoceptors and imidazoline I1 receptors in rostral ventrolateral medulla → reduces sympathetic outflow → decreases BP, HR. Also stimulates peripheral alpha-2 receptors.',
            indications: ['Hypertension (2nd/3rd line)', 'Hypertensive urgency (oral clonidine loading)', 'Opioid/alcohol withdrawal (reduces autonomic symptoms)', 'ADHD (Kapvay)', 'Menopausal hot flushes', 'Tourette syndrome'],
            sideEffects: ['Sedation (marked)', 'Dry mouth', 'Rebound hypertension on abrupt withdrawal (dangerous)', 'Bradycardia', 'Constipation', 'Sexual dysfunction'],
            contraindications: ['Sick sinus syndrome', 'AV block', 'Depression', 'Concurrent beta-blocker (withdrawal — rebound hypertension)'],
            dose: '0.1–0.3 mg orally twice daily; transdermal patch (weekly)',
            mnemonics: 'CLONIDINE = CLamping ON (the sympathetic system) + CAUTION on withdrawal (rebound)',
            notes: 'Rebound hypertension on abrupt withdrawal is dangerous (hypertensive crisis) — must taper slowly. Never stop abruptly, especially if also on beta-blocker (beta-blocker blocks the vasodilatory reflex, leaving vasoconstriction unopposed). Transdermal patch reduces compliance issues.'
        },
        'Sacubitril': {
            class: 'Neprilysin inhibitor (combined with Valsartan as ARNI)',
            mechanism: 'Sacubitril (prodrug → sacubitrilat) inhibits neprilysin → reduces breakdown of natriuretic peptides (BNP, ANP), bradykinin, and other vasoactive peptides → vasodilation, natriuresis, anti-fibrotic effects. Combined with valsartan (AT1 blocker) in Entresto to prevent excess Ang II accumulation.',
            indications: ['Heart failure with reduced ejection fraction (HFrEF) — replacing ACE inhibitors/ARBs as standard of care'],
            sideEffects: ['Hypotension (most common)', 'Hyperkalaemia', 'Renal impairment', 'Angioedema (do not use within 36h of ACE inhibitor)', 'Dizziness'],
            contraindications: ['Concurrent ACE inhibitor (36h washout required — angioedema risk)', 'History of angioedema', 'Pregnancy', 'Severe hepatic impairment'],
            dose: 'Sacubitril/Valsartan (Entresto): 24/26 mg → 49/51 mg → 97/103 mg twice daily (target dose)',
            mnemonics: 'SACUBITRIL = SAve the heart (ARNI) → SHIFT to this from ACE inhibitors in HFrEF',
            notes: 'PARADIGM-HF trial: sacubitril/valsartan (Entresto) reduced CV mortality and HF hospitalisation by 20% vs enalapril — landmark trial. Must wait 36 hours after stopping ACE inhibitor before starting (both inhibit bradykinin breakdown → additive angioedema risk). Now recommended over ACE inhibitors as preferred therapy in HFrEF.'
        },

        // ── DRUGS FOR HEART FAILURE ───────────────────────────────
        'Milrinone': {
            class: 'Phosphodiesterase-3 (PDE3) inhibitor / Positive inotrope + vasodilator',
            mechanism: 'Inhibits PDE3 in cardiac muscle and vascular smooth muscle → accumulation of cAMP → positive inotropy + vasodilation. "Inodilator" — increases CO while reducing SVR. Does not act on adrenergic receptors.',
            indications: ['Acute decompensated HF (short-term IV support)', 'Cardiogenic shock', 'Refractory HF unresponsive to dobutamine', 'Bridge to transplantation'],
            sideEffects: ['Ventricular arrhythmias (more than dobutamine)', 'Hypotension (vasodilation)', 'Thrombocytopenia', 'Headache'],
            contraindications: ['Severe aortic/pulmonary stenosis', 'Hypovolaemia', 'Severe renal impairment (dose reduction needed)'],
            dose: '50 mcg/kg IV bolus (optional) then 0.375–0.75 mcg/kg/min infusion',
            mnemonics: 'MILRINONE = MILlion cAMPs → PDE3 inhibitor → iNOdilator (inotrope + vasodilator)',
            notes: 'Particularly useful when dobutamine tolerance has developed or when beta-blocker therapy makes adrenergic agents less effective (milrinone works independently of adrenergic receptors). OPTIME-CHF trial: routine use in acute HF not beneficial and possibly harmful. Increased arrhythmia risk vs dobutamine. Renally cleared — reduce dose in renal impairment.'
        },
        'Levosimendan': {
            class: 'Calcium sensitiser + K+-ATP channel opener / Positive inotrope',
            mechanism: 'Binds troponin C in a Ca2+-dependent manner → increases myofilament sensitivity to Ca2+ (positive inotropy without increasing intracellular Ca2+ or O2 consumption). Also opens K+-ATP channels in vascular smooth muscle → vasodilation. Active metabolite OR-1896 has long half-life (~80 hours).',
            indications: ['Acute decompensated HF (especially when conventional inotropes insufficient)', 'Cardiogenic shock post-cardiac surgery'],
            sideEffects: ['Hypotension', 'Headache', 'Tachycardia', 'Hypokalaemia', 'Nausea'],
            contraindications: ['Severe renal/hepatic impairment', 'Severe hypotension', 'Tachyarrhythmias'],
            dose: '12 mcg/kg IV loading dose over 10 min (optional) then 0.1 mcg/kg/min (24h infusion)',
            mnemonics: 'LEVOSIMENDAN = LEVO (left-hand, sensitive) → Ca2+ sensitiser → does NOT waste O2',
            notes: 'Haemodynamic effects persist for up to 7–9 days after infusion due to active metabolite OR-1896. Unlike dobutamine and milrinone, does not increase myocardial O2 consumption. SURVIVE trial: levosimendan non-inferior to dobutamine for acute HF. Some centres use for "periodic" therapy in refractory HF.'
        },

        // ── DRUGS FOR PERIPHERAL VASCULAR DISEASES ───────────────
        'Cilostazol': {
            class: 'PDE3 inhibitor / Antiplatelet + vasodilator',
            mechanism: 'Inhibits phosphodiesterase 3 (PDE3) → ↑cAMP in platelets (inhibits aggregation) and vascular smooth muscle (vasodilation). Improves blood viscosity. Increases walking distance in PAD.',
            indications: ['Intermittent claudication (peripheral arterial disease)', 'Prevention of stroke recurrence', 'Coronary stent restenosis (adjunct)'],
            sideEffects: ['Headache (most common)', 'Palpitations', 'Diarrhoea', 'Tachycardia', 'Peripheral oedema'],
            contraindications: ['Heart failure (any severity — PDE3 inhibitors increase mortality in HF)', 'Active bleeding', 'Severe hepatic/renal impairment'],
            dose: '100 mg orally twice daily (on empty stomach — avoid grapefruit)',
            mnemonics: 'CILOSTAZOL = CIL (similar to milrinone — PDE3) → Claudication treatment → Contraindicated in HF',
            notes: 'Absolute contraindication in heart failure (same mechanism as milrinone — PDE3 inhibition increases mortality in HF). Improves maximum walking distance by ~40–50%. CYP3A4 substrate — avoid grapefruit juice. Second-line after supervised exercise and lifestyle modification for claudication.'
        },
        'Pentoxifylline': {
            class: 'Xanthine derivative / Haemorrheological agent',
            mechanism: 'Increases RBC deformability and reduces blood viscosity by increasing cAMP → RBCs flow more easily through narrowed vessels. Mild antiplatelet effect. Anti-inflammatory effects.',
            indications: ['Peripheral arterial disease / intermittent claudication', 'Venous leg ulcers (adjunct)', 'Sickle cell disease (adjunct)', 'Alcoholic hepatitis (off-label)'],
            sideEffects: ['Nausea', 'Vomiting', 'Dizziness', 'Flushing', 'Headache'],
            contraindications: ['Recent cerebral/retinal haemorrhage', 'Allergy to xanthines (theophylline, caffeine)'],
            dose: '400 mg orally 3 times daily with meals',
            mnemonics: 'PENTOXIFYLLINE = PENTO = PAD treatment → Pentox = xanthine → Pliable RBCs',
            notes: 'Modest benefit in claudication — less effective than cilostazol. Inexpensive and well-tolerated. Xanthine derivative (related to theophylline) — avoid in xanthine-sensitive patients. Also used in alcoholic hepatitis with TNF-alpha inhibitory effects (Cochrane reviews show modest benefit).'
        },

        // ═══════════════════════════════════════════════════════════
        // CNS DRUGS
        // ═══════════════════════════════════════════════════════════

        'Diazepam': {
            class: 'Benzodiazepine / Sedative-hypnotic, Anxiolytic, Anticonvulsant',
            mechanism: 'Positive allosteric modulator of GABA-A receptors → increases frequency of Cl− channel opening → neuronal hyperpolarisation → CNS depression. Does not activate GABA-A directly — requires GABA. Long-acting with active metabolites.',
            indications: ['Anxiety disorders', 'Status epilepticus (IV)', 'Alcohol withdrawal (drug of choice)', 'Muscle spasm', 'Premedication', 'Acute panic attacks'],
            sideEffects: ['Sedation', 'Anterograde amnesia', 'Psychomotor impairment', 'Respiratory depression (with opioids)', 'Dependence / tolerance', 'Paradoxical excitement (elderly)'],
            contraindications: ['Myasthenia gravis', 'Sleep apnoea', 'Severe respiratory depression', 'Acute narrow-angle glaucoma', 'Pregnancy (first trimester)'],
            dose: '2–10 mg orally 2–4 times daily; 5–10 mg IV for status epilepticus (repeat every 10–15 min)',
            mnemonics: 'DIAZEPAM = DIAZEd (sedated) + PAM → GABA-A frequency increaser → Drug of choice for alcohol withdrawal',
            notes: 'Prototype benzodiazepine. Active metabolite desmethyldiazepam (t½ 36–200 hours) contributes to prolonged action — advantage in alcohol withdrawal (self-tapering). Flumazenil is the antagonist. Never stop abruptly after prolonged use — life-threatening withdrawal seizures. Synergistic respiratory depression with opioids/alcohol.'
        },
        'Midazolam': {
            class: 'Short-acting benzodiazepine / Sedative-hypnotic',
            mechanism: 'Positive allosteric modulator of GABA-A receptors. Water-soluble at acidic pH but lipophilic at physiological pH → rapid CNS penetration. Very short half-life (1.5–2.5 hours). Produces profound anterograde amnesia.',
            indications: ['Procedural sedation / conscious sedation', 'Premedication before anaesthesia', 'Status epilepticus (IV, IM, intranasal, buccal)', 'ICU sedation', 'Induction of anaesthesia'],
            sideEffects: ['Respiratory depression', 'Amnesia (anterograde — desired)', 'Hypotension', 'Paradoxical agitation (children)', 'Hiccups'],
            contraindications: ['Acute narrow-angle glaucoma', 'Myasthenia gravis', 'Uncontrolled pain without sedation'],
            dose: 'Procedural: 1–2.5 mg IV slowly; Premedication: 0.07–0.08 mg/kg IM; Status epilepticus: 0.1–0.2 mg/kg IM/IV',
            mnemonics: 'MIDAZOLAM = MIDnight (fast onset/offset) + Amnesia → short-acting BZD for procedures',
            notes: 'Most commonly used benzodiazepine for procedural sedation. Water-soluble at pH <4 → lipophilic at body pH → rapid CNS penetration. Profound anterograde amnesia is an advantage for uncomfortable procedures. CYP3A4 substrate — azole antifungals and macrolides increase levels significantly.'
        },
        'Alprazolam': {
            class: 'Short-acting benzodiazepine / Anxiolytic',
            mechanism: 'Potent positive allosteric modulator of GABA-A receptors. High potency, short-to-intermediate half-life (6–27 hours). Rapid onset. Higher abuse potential than longer-acting benzodiazepines.',
            indications: ['Panic disorder (drug of choice among benzodiazepines)', 'Generalised anxiety disorder', 'Social anxiety disorder', 'Agoraphobia'],
            sideEffects: ['Sedation', 'Physical dependence (high risk due to potency)', 'Withdrawal seizures on abrupt discontinuation', 'Cognitive impairment', 'Paradoxical anxiety / aggression'],
            contraindications: ['History of substance abuse', 'Sleep apnoea', 'Acute narrow-angle glaucoma', 'Pregnancy'],
            dose: '0.25–0.5 mg orally 3 times daily (anxiety); 0.5–1 mg orally 3 times daily (panic disorder)',
            mnemonics: 'ALPRAZOLAM = Alpha (high potency) → XANAX → anxiety + panic → high dependence risk',
            notes: 'High potency → high abuse and dependence potential. Abrupt discontinuation after prolonged use can cause severe withdrawal including seizures — must taper slowly. XR formulation available for once-daily dosing in panic disorder.'
        },
        'Zolpidem': {
            class: 'Non-benzodiazepine hypnotic (Z-drug) / GABA-A modulator',
            mechanism: 'Binds selectively to omega-1 (BZ1) subunit of GABA-A receptors → sedation and hypnosis with less anxiolytic, anticonvulsant, and muscle-relaxant effects than benzodiazepines. Short half-life (2–3 hours).',
            indications: ['Short-term treatment of insomnia (sleep onset and maintenance)'],
            sideEffects: ['Somnolence', 'Anterograde amnesia', 'Parasomnias (sleep-walking, sleep-eating, sleep-driving without awareness)', 'Dizziness', 'Rebound insomnia on discontinuation', 'Dependence (less than BZDs)'],
            contraindications: ['Respiratory depression', 'Sleep apnoea', 'Myasthenia gravis', 'Pregnancy', 'Severe hepatic impairment'],
            dose: '5–10 mg orally at bedtime (5 mg in elderly); CR: 6.25–12.5 mg',
            mnemonics: 'ZOLPIDEM = Z-drug → selective omega-1 → sleep without muscle relaxation or anxiolysis',
            notes: 'Parasomnias (sleep-walking, sleep-eating, sleep-driving) occur without patient awareness — must warn patients. Lower dependence risk than benzodiazepines but still exists. Women metabolise zolpidem slower — 5 mg recommended for women (FDA directive). Do not take unless 7–8 hours available for sleep.'
        },
        'Phenobarbitone': {
            class: 'Barbiturate / Anticonvulsant + sedative-hypnotic',
            mechanism: 'Positive allosteric modulator of GABA-A receptors → increases duration of Cl− channel opening (unlike BZDs which increase frequency). At high concentrations, directly activates GABA-A without GABA. Also blocks AMPA/kainate glutamate receptors.',
            indications: ['Epilepsy (tonic-clonic, partial)', 'Status epilepticus (IV)', 'Neonatal seizures (drug of choice)', 'Febrile seizures (prophylaxis)', 'Alcohol withdrawal (second-line)'],
            sideEffects: ['Sedation / cognitive impairment', 'Tolerance and dependence', 'Paradoxical hyperactivity (children)', 'Enzyme induction (many DDIs)', 'Megaloblastic anaemia (folate depletion)', 'Osteoporosis (reduces Vit D)', 'Teratogenicity'],
            contraindications: ['Acute intermittent porphyria', 'Severe respiratory depression', 'Severe hepatic impairment'],
            dose: '60–180 mg orally at night; 3–5 mg/kg/day (neonates); 10–20 mg/kg IV (status epilepticus)',
            mnemonics: 'PHENObarbitone = PHENomenal enzyme inducer → DURATION of Cl− channel opening',
            notes: 'Potent inducer of CYP1A2, CYP2C9, CYP3A4 → reduces warfarin, OCP, phenytoin, carbamazepine, steroid levels. Drug of choice for neonatal seizures. Long half-life (72–96 hours) allows once-daily dosing. Withdrawal can be fatal — taper slowly.'
        },
        'Thiopentone sodium': {
            class: 'Ultra-short-acting barbiturate / IV anaesthetic induction agent',
            mechanism: 'Highly lipophilic → rapid CNS penetration. Enhances GABA-A and blocks glutamate receptors. Rapid redistribution from brain to peripheral tissues explains ultra-short action. Reduces cerebral metabolic rate and ICP.',
            indications: ['Induction of general anaesthesia', 'Status epilepticus (refractory)', 'Raised intracranial pressure (neuroprotection)', 'Barbiturate coma'],
            sideEffects: ['Respiratory depression / apnoea', 'Laryngospasm / bronchospasm', 'Cardiovascular depression', 'Tissue necrosis (intra-arterial injection)', 'Porphyria crisis', 'Hangover effect'],
            contraindications: ['Acute intermittent porphyria (absolute)', 'Airway obstruction', 'Cardiovascular instability'],
            dose: '3–5 mg/kg IV (induction); reconstituted as 2.5% solution',
            mnemonics: 'THIOPENTONE = lipid soluble → REDISTRIBUTION (not metabolism) → Ultra-short',
            notes: 'Short action due to redistribution not metabolism — accumulates in fat with repeated doses. NEVER inject intra-arterially → severe arterial spasm, thrombosis, gangrene. Absolute contraindication in porphyria — may precipitate fatal crisis.'
        },
        'Buspirone': {
            class: '5-HT1A partial agonist / Anxiolytic (non-sedating)',
            mechanism: 'Partial agonist at 5-HT1A receptors → reduces serotonergic transmission. Also partial agonist at D2 receptors. Does NOT act on GABA-A — no sedation, dependence, or withdrawal.',
            indications: ['Generalised anxiety disorder (GAD — chronic, not acute)', 'Augmentation in depression'],
            sideEffects: ['Dizziness', 'Nausea', 'Headache', 'Nervousness', 'Restlessness', 'No sedation', 'No dependence'],
            contraindications: ['Concurrent MAOIs', 'Acute anxiety needing rapid relief (delayed onset)'],
            dose: '5–10 mg orally 3 times daily (takes 2–4 weeks to work)',
            mnemonics: 'BUSPIRONE = BUS (takes time to arrive — delayed onset) → 5-HT1A → No sedation, no dependence',
            notes: 'Key advantage: no sedation, no dependence, no withdrawal. Key disadvantage: delayed onset (2–4 weeks). Patients previously on benzodiazepines may not perceive benefit (no euphoria). Ineffective for panic disorder and acute situational anxiety.'
        },
        'Fluoxetine': {
            class: 'SSRI / Antidepressant (prototype)',
            mechanism: 'Selectively inhibits serotonin reuptake transporter (SERT) → increases synaptic serotonin. Long half-life (1–4 days for fluoxetine; 4–16 days for active metabolite norfluoxetine).',
            indications: ['Major depressive disorder', 'OCD', 'Panic disorder', 'Bulimia nervosa (only SSRI approved)', 'PMDD', 'Social anxiety disorder'],
            sideEffects: ['Nausea (early)', 'Sexual dysfunction (up to 70%)', 'Insomnia', 'Agitation/anxiety (early)', 'Headache', 'Weight gain (long-term)', 'Serotonin syndrome (with MAOIs)', 'Increased suicidality (adolescents — Black Box warning)'],
            contraindications: ['Concurrent MAOIs (5-week washout after fluoxetine)', 'Concurrent thioridazine or pimozide', 'Uncontrolled bipolar disorder'],
            dose: '20 mg orally once daily (morning); range 20–80 mg/day',
            mnemonics: 'FLUOXETINE = FLUid (longest half-life) → Fewest withdrawal effects → Bulimia + Depression',
            notes: 'Longest half-life among SSRIs → least discontinuation syndrome. 5-week washout needed before MAOI. Only SSRI approved for bulimia nervosa. OCD requires higher doses (40–80 mg). CYP2D6 inhibitor — multiple drug interactions.'
        },
        'Sertraline': {
            class: 'SSRI / Antidepressant',
            mechanism: 'Selective serotonin reuptake inhibitor. Intermediate half-life (26 hours). Minimal drug interactions (weak CYP enzyme inhibition).',
            indications: ['Major depressive disorder', 'OCD', 'Panic disorder', 'PTSD', 'Social anxiety disorder', 'PMDD'],
            sideEffects: ['Nausea', 'Diarrhoea (more than other SSRIs)', 'Sexual dysfunction', 'Insomnia', 'Weight gain'],
            contraindications: ['Concurrent MAOIs (14-day washout)', 'Pimozide'],
            dose: '50 mg orally once daily; range 50–200 mg/day',
            mnemonics: 'SERTRALINE = SERious treatment → Safest SSRI (fewest DDIs) → PTSD + OCD + MDD',
            notes: 'Generally considered safest SSRI in terms of drug interactions (weakest CYP inhibitor). First-line for PTSD. Safe in cardiac disease (SADHART trial). Preferred in elderly due to minimal drug interactions.'
        },
        'Paroxetine': {
            class: 'SSRI / Antidepressant (most anticholinergic)',
            mechanism: 'SSRI with additional muscarinic antagonism and noradrenaline reuptake inhibition. Most potent SERT inhibitor. Shortest half-life among SSRIs (21 hours). Potent CYP2D6 inhibitor.',
            indications: ['Major depressive disorder', 'Social anxiety disorder (first-line)', 'Panic disorder', 'OCD', 'PTSD', 'PMDD', 'Menopausal hot flushes'],
            sideEffects: ['Worst discontinuation syndrome among SSRIs', 'Most weight gain among SSRIs', 'Worst sexual dysfunction', 'Sedation', 'Dry mouth (anticholinergic)', 'Teratogenicity (cardiac defects)'],
            contraindications: ['Concurrent MAOIs', 'Pregnancy (especially first trimester)', 'Concurrent thioridazine / pimozide'],
            dose: '20 mg orally once daily; range 20–60 mg/day',
            mnemonics: 'PAROXETINE = PAROxysmal discontinuation (worst withdrawal) + weight gain',
            notes: 'Most side effects of all SSRIs: most weight gain, most sexual dysfunction, worst withdrawal. Avoid in pregnancy (cardiac septal defects). Potent CYP2D6 inhibitor — avoid tamoxifen (reduces active metabolite endoxifen).'
        },
        'Escitalopram': {
            class: 'SSRI / Antidepressant (most selective)',
            mechanism: 'S-enantiomer of citalopram — most selective SSRI. Least drug interactions. Well-tolerated.',
            indications: ['Major depressive disorder', 'Generalised anxiety disorder', 'Social anxiety disorder', 'OCD', 'Panic disorder'],
            sideEffects: ['Nausea (mild)', 'Sexual dysfunction', 'QT prolongation (dose-dependent)', 'Insomnia', 'Headache'],
            contraindications: ['Concurrent MAOIs', 'Concurrent pimozide', 'Doses >20 mg/day in elderly or hepatic impairment', 'Congenital long QT'],
            dose: '10 mg orally once daily; range 10–20 mg/day',
            mnemonics: 'ESCITALOPRAM = ESsentially most selective SSRI → least DDIs → Easy tolerability',
            notes: 'Most selective SSRI — fewest drug interactions. QT prolongation is dose-dependent — maximum 10 mg/day in elderly and hepatic impairment. Consistently ranked among most effective and best-tolerated antidepressants in meta-analyses.'
        },
        'Amitriptyline': {
            class: 'Tricyclic antidepressant (TCA) — tertiary amine',
            mechanism: 'Inhibits reuptake of serotonin and noradrenaline. Also blocks H1 (sedation, weight gain), muscarinic (anticholinergic), and alpha-1 (postural hypotension) receptors. Prolongs QT interval.',
            indications: ['Major depressive disorder', 'Neuropathic pain (drug of choice at low doses)', 'Migraine prophylaxis', 'Tension headache prophylaxis', 'Fibromyalgia', 'Enuresis', 'IBS', 'Insomnia'],
            sideEffects: ['Sedation (most sedating antidepressant)', 'Dry mouth', 'Constipation', 'Urinary retention', 'Blurred vision', 'Weight gain', 'QT prolongation / arrhythmias', 'Orthostatic hypotension', 'Cardiotoxic in overdose'],
            contraindications: ['Recent MI', 'Arrhythmias', 'Closed-angle glaucoma', 'BPH', 'MAOIs', 'Mania'],
            dose: 'Depression: 75–150 mg at night; Neuropathic pain: 10–75 mg at night; Migraine: 10–50 mg at night',
            mnemonics: 'AMITRIPTYLINE = A-MITrip → 3 Cs: Cardiac, Cognitive, Constipation toxicity in overdose',
            notes: 'Most dangerous in overdose: 3 Cs of TCA toxicity: Cardiovascular (QRS widening, VT), CNS (seizures, coma), Anticholinergic. Treat TCA overdose with sodium bicarbonate. Low-dose (10–25 mg) for pain and migraine is safe. Do NOT stop abruptly.'
        },
        'Imipramine': {
            class: 'Tricyclic antidepressant (TCA) — tertiary amine (prototype)',
            mechanism: 'Inhibits NA and serotonin reuptake (NET > SERT). First TCA discovered (1958). Strong anticholinergic, antihistaminic, and alpha-blocking effects.',
            indications: ['Major depressive disorder', 'Panic disorder', 'Childhood enuresis (bedwetting)', 'Chronic pain', 'ADHD (second-line)'],
            sideEffects: ['Sedation', 'Dry mouth', 'Constipation', 'Urinary retention', 'Orthostatic hypotension', 'QT prolongation', 'Weight gain'],
            contraindications: ['Recent MI', 'Arrhythmias', 'Closed-angle glaucoma', 'MAOIs', 'BPH'],
            dose: '75–200 mg orally at night (depression); 25 mg at night (enuresis in children)',
            mnemonics: 'IMIPRAMINE = IMIGRANT (first TCA — pioneer) → enuresis in children',
            notes: 'First antidepressant discovered. Used for childhood enuresis (anticholinergic effects on bladder). Active metabolite is desipramine. Cardiotoxic in overdose — limit prescription quantity in suicidal patients.'
        },
        'Venlafaxine': {
            class: 'SNRI / Antidepressant',
            mechanism: 'Inhibits serotonin reuptake (potent at all doses) and noradrenaline reuptake (only at doses ≥150 mg). No significant receptor binding (unlike TCAs).',
            indications: ['Major depressive disorder', 'GAD', 'Social anxiety disorder', 'Panic disorder', 'PTSD', 'Neuropathic pain', 'Menopausal hot flushes'],
            sideEffects: ['Nausea', 'Hypertension (dose-dependent)', 'Sexual dysfunction', 'Discontinuation syndrome (severe — short half-life)', 'Sweating', 'Insomnia'],
            contraindications: ['Concurrent MAOIs', 'Uncontrolled hypertension'],
            dose: '37.5–75 mg twice daily (start); XR: 75–225 mg once daily (target)',
            mnemonics: 'VENLAFAXINE = dose-dependent NE at ≥150 mg → SEVERE discontinuation syndrome',
            notes: 'Noradrenergic effect only at doses ≥150 mg/day. Check BP during treatment. Severe discontinuation syndrome due to short half-life — brain-zaps, dizziness, flu-like symptoms. Must taper very slowly. XR formulation preferred.'
        },
        'Duloxetine': {
            class: 'SNRI / Antidepressant + analgesic',
            mechanism: 'Balanced inhibitor of serotonin and noradrenaline reuptake at all doses. Inhibits pain pathways via noradrenergic descending inhibition.',
            indications: ['Major depressive disorder', 'GAD', 'Diabetic peripheral neuropathy (FDA approved)', 'Fibromyalgia', 'Chronic musculoskeletal pain', 'Stress urinary incontinence'],
            sideEffects: ['Nausea (most common)', 'Dry mouth', 'Constipation', 'Hypertension', 'Insomnia', 'Sweating', 'Hepatotoxicity (rare)'],
            contraindications: ['Hepatic impairment / alcohol use', 'Concurrent MAOIs', 'Uncontrolled narrow-angle glaucoma'],
            dose: '30–60 mg orally once daily (depression/GAD); 60–120 mg/day (pain)',
            mnemonics: 'DULOXETINE = DUAL action equally (5-HT + NA) → pain + depression',
            notes: 'Balanced 5-HT/NA effect at all doses (unlike venlafaxine). FDA approved for diabetic neuropathy AND fibromyalgia AND musculoskeletal pain AND MDD AND GAD. Hepatotoxicity risk — avoid in heavy alcohol users.'
        },
        'Mirtazapine': {
            class: 'NaSSA / Noradrenergic and Specific Serotonergic Antidepressant',
            mechanism: 'Blocks presynaptic alpha-2 autoreceptors → increases NA and 5-HT release. Selectively blocks 5-HT2 and 5-HT3 receptors. Potent H1 antagonist → sedation. Paradox: lower doses MORE sedating (H1 dominates).',
            indications: ['MDD with insomnia and weight loss', 'Anxiety with depression', 'Nausea (5-HT3 block)', 'PTSD', 'Appetite stimulation'],
            sideEffects: ['Sedation (most common — especially at low doses)', 'Weight gain (increased appetite)', 'Dry mouth', 'Constipation', 'Agranulocytosis (rare)'],
            contraindications: ['Concurrent MAOIs', 'Pheochromocytoma'],
            dose: '15–45 mg orally at night (sedation decreases at higher doses)',
            mnemonics: 'MIRTAZAPINE = MORE sedation at 15 mg than 45 mg (paradox) → weight GAIN + SLEEP aid',
            notes: 'Paradox: 15 mg more sedating than 45 mg (at 45 mg, NA activity overcomes H1 sedation). Ideal for depressed patients with insomnia, anxiety, poor appetite. No sexual side effects. Agranulocytosis — check FBC if sore throat. Good antiemetic for chemotherapy nausea.'
        },
        'Phenelzine': {
            class: 'MAOI (irreversible, non-selective) / Antidepressant',
            mechanism: 'Irreversibly inhibits both MAO-A (NA, 5-HT, tyramine) and MAO-B (dopamine, tyramine). Effects last 2–3 weeks after stopping (until new MAO synthesised).',
            indications: ['Treatment-resistant depression', 'Atypical depression (drug of choice)', 'Social anxiety disorder (most effective drug)', 'Panic disorder'],
            sideEffects: ['Hypertensive crisis with tyramine-rich foods (cheese reaction)', 'Insomnia', 'Weight gain', 'Sexual dysfunction', 'Postural hypotension', 'Hepatotoxicity'],
            contraindications: ['Tyramine-rich foods (absolute)', 'Concurrent SSRIs/SNRIs/TCAs (serotonin syndrome)', 'Pheochromocytoma', 'Cerebrovascular disease'],
            dose: '15 mg orally 3 times daily (increase to 60–90 mg/day)',
            mnemonics: 'PHENELZINE = cheese reaction (TYRAMINE crisis) → irreversible MAO inhibitor',
            notes: 'Cheese reaction: MAO inhibited → tyramine absorbed → releases stored NA → severe hypertensive crisis. Dietary restriction mandatory: avoid aged cheese, wine, beer, cured meats, yeast extract. 2-week washout before SSRIs (5 weeks for fluoxetine). Most effective for atypical depression and social phobia.'
        },
        'Moclobemide': {
            class: 'RIMA (Reversible Inhibitor of MAO-A) / Antidepressant',
            mechanism: 'Reversibly and selectively inhibits MAO-A → increases 5-HT and NA. Tyramine displaces moclobemide from MAO → dietary restriction much less strict than irreversible MAOIs.',
            indications: ['Major depressive disorder', 'Social anxiety disorder', 'Bipolar depression'],
            sideEffects: ['Insomnia (most common)', 'Nausea', 'Headache', 'Agitation', 'Minimal tyramine interaction'],
            contraindications: ['Concurrent SSRIs/SNRIs (serotonin syndrome)', 'Pheochromocytoma'],
            dose: '150 mg orally twice daily after meals (range 300–600 mg/day)',
            mnemonics: 'MOCLOBEMIDE = MOCkingly easy (reversible MAOI) → No strict cheese restriction → RIMA',
            notes: 'Much safer than irreversible MAOIs — no strict dietary restriction needed. Only RIMA available clinically. Only 24-hour washout before SSRIs (vs 14 days for irreversible MAOIs). Take after meals.'
        },
        'Bupropion': {
            class: 'NDRI / Atypical antidepressant (noradrenaline-dopamine reuptake inhibitor)',
            mechanism: 'Inhibits reuptake of noradrenaline (NET) and dopamine (DAT) — no serotonin activity. Also nicotinic receptor antagonist → aids smoking cessation.',
            indications: ['MDD (especially with fatigue)', 'Smoking cessation (Zyban)', 'ADHD (off-label)', 'Seasonal affective disorder', 'Obesity (with naltrexone)'],
            sideEffects: ['Seizures (dose-dependent — dose-related)', 'Insomnia', 'Agitation', 'Dry mouth', 'Hypertension', 'NO sexual dysfunction (advantage)', 'NO weight gain'],
            contraindications: ['Seizure disorder', 'Bulimia / anorexia nervosa', 'Abrupt alcohol/BZD withdrawal', 'MAOIs'],
            dose: '150 mg once daily (week 1) → 150 mg twice daily; SR: 150 → 300 mg/day',
            mnemonics: 'BUPROPION = BUPropion Breaks (smoking) + No sexual SE → DA + NA → seizure risk',
            notes: 'Only antidepressant without sexual side effects. Causes weight loss (contrast with SSRIs/TCAs). Maximum 150 mg per dose — do not crush SR tablets. Approved for smoking cessation. Contraindicated in eating disorders (lowers seizure threshold).'
        },
        'Haloperidol': {
            class: 'Butyrophenone / First-generation (typical) antipsychotic — high potency',
            mechanism: 'Potent, selective D2 receptor blocker. High potency → less anticholinergic/sedative but higher EPS risk than chlorpromazine.',
            indications: ['Schizophrenia', 'Acute mania/psychosis (IM)', 'Tourette syndrome (drug of choice)', 'Delirium (acute management)', 'Refractory nausea/vomiting', 'Huntington\'s disease'],
            sideEffects: ['EPS (highest risk)', 'Tardive dyskinesia', 'Hyperprolactinaemia', 'NMS', 'QT prolongation', 'Minimal sedation'],
            contraindications: ['Parkinson\'s disease', 'QT prolongation', 'CNS depression', 'Lewy body dementia'],
            dose: '0.5–5 mg orally 2–3 times daily; 5–10 mg IM (acute); depot: 50–200 mg every 4 weeks',
            mnemonics: 'HALOPERIDOL = HALO = High potency → High EPS → HALts psychosis fast',
            notes: 'Drug of choice for Tourette syndrome. Available as long-acting depot (haloperidol decanoate). High EPS risk — give prophylactic anticholinergic when using high doses IM. QT prolongation risk — ECG monitoring for IV use. Delirium: small doses (0.5–1 mg) safe and effective.'
        },
        'Clozapine': {
            class: 'Dibenzodiazepine / Second-generation (atypical) antipsychotic — prototype',
            mechanism: 'Broad receptor blockade: D4 > D2, 5-HT2A, H1, alpha-1, muscarinic. Weak D2 blockade → minimal EPS. High 5-HT2A/D2 ratio = atypical profile.',
            indications: ['Treatment-resistant schizophrenia (only indication if ≥2 antipsychotics failed)', 'Schizophrenia with suicidal behaviour'],
            sideEffects: ['Agranulocytosis (1–2% — mandatory WBC monitoring)', 'Seizures (dose-dependent)', 'Weight gain (most among antipsychotics)', 'Metabolic syndrome', 'Hypersalivation', 'Myocarditis', 'Constipation (severe)', 'Sedation', 'Postural hypotension'],
            contraindications: ['History of clozapine-induced agranulocytosis', 'Active bone marrow suppression', 'Uncontrolled epilepsy', 'Severe cardiac disease'],
            dose: '12.5 mg once daily (start) → titrate slowly to 300–450 mg/day (max 900 mg)',
            mnemonics: 'CLOZAPINE = No EPS → Gold standard resistant schizophrenia → AGRANULOCYTOSIS watch',
            notes: 'Only antipsychotic proven to reduce suicidal behaviour and superior in treatment-resistant schizophrenia. Mandatory WBC monitoring: weekly for 18 weeks, then fortnightly, then monthly. Must be registered with CPMS. No EPS or tardive dyskinesia (very weak D2 affinity). Weight gain averages 5–10 kg.'
        },
        'Olanzapine': {
            class: 'Thienobenzodiazepine / Second-generation (atypical) antipsychotic',
            mechanism: 'Blocks D2, 5-HT2A, H1, muscarinic, and alpha-1 receptors. 5-HT2A/D2 ratio > 1 → fewer EPS. Potent H1 blockade → sedation and weight gain.',
            indications: ['Schizophrenia', 'Acute mania', 'Bipolar disorder (maintenance)', 'Treatment-resistant depression (with fluoxetine)', 'Acute agitation (IM)'],
            sideEffects: ['Weight gain (2nd only to clozapine)', 'Metabolic syndrome / diabetes (highest risk)', 'Sedation', 'Dyslipidaemia', 'Anticholinergic effects', 'Rare tardive dyskinesia'],
            contraindications: ['Narrow-angle glaucoma', 'Paralytic ileus', 'Pheochromocytoma'],
            dose: '5–10 mg once daily (start); range 10–20 mg/day; 10 mg IM (acute agitation)',
            mnemonics: 'OLANZAPINE = metabolic risk → weight + glucose up',
            notes: 'Highly effective but worst metabolic profile among SGAs (except clozapine). Monitor weight, BMI, fasting glucose, lipids. Do NOT give IM olanzapine with IM lorazepam → severe cardiorespiratory depression risk.'
        },
        'Risperidone': {
            class: 'Benzisoxazole / Second-generation (atypical) antipsychotic',
            mechanism: 'Potent 5-HT2A and D2 antagonist. At higher doses (>6 mg), D2 blockade becomes significant → EPS increases. Also blocks alpha-1 and H1 receptors.',
            indications: ['Schizophrenia', 'Bipolar disorder (mania, maintenance)', 'Irritability in autism spectrum disorder', 'Delirium (elderly)'],
            sideEffects: ['Highest prolactin elevation among SGAs', 'EPS (dose-dependent)', 'Weight gain (moderate)', 'Postural hypotension', 'QT prolongation', 'Insomnia'],
            contraindications: ['QT prolongation', 'Parkinson\'s disease', 'Dementia with Lewy bodies'],
            dose: '2 mg twice daily (start) → 4–6 mg/day (target); depot: 25–50 mg IM every 2 weeks',
            mnemonics: 'RISPERIDONE = RISE in prolactin → highest prolactin among SGAs → dose-dependent EPS',
            notes: 'Highest hyperprolactinaemia among SGAs (gynecomastia, galactorrhoea, sexual dysfunction, osteoporosis). Long-acting injectable (Risperdal Consta) improves compliance. FDA-approved for autism irritability. Keep dose ≤6 mg to maintain atypical profile.'
        },
        'Quetiapine': {
            class: 'Dibenzothiazepine / Second-generation (atypical) antipsychotic',
            mechanism: 'Broad receptor antagonism: 5-HT2A, D2 (loose "hit-and-run" binding), H1, alpha-1. Rapid D2 dissociation → minimal EPS and minimal prolactin. Active metabolite norquetiapine has SNRI properties.',
            indications: ['Schizophrenia', 'Bipolar disorder (mania, depression, maintenance)', 'MDD (adjunct)', 'GAD and insomnia (off-label — widely misused)'],
            sideEffects: ['Sedation', 'Weight gain', 'Metabolic syndrome', 'Orthostatic hypotension', 'QT prolongation', 'Cataracts (slit-lamp at baseline)', 'Minimal EPS', 'Minimal prolactin elevation'],
            contraindications: ['QT prolongation', 'Concurrent strong CYP3A4 inhibitors'],
            dose: 'Psychosis: 150–750 mg/day in 2 doses; Bipolar depression: 50–300 mg at night (XR); Adjunct MDD: 50–150 mg at night',
            mnemonics: 'QUETIAPINE = QUIET (sedating) + hit-and-run D2 → no EPS + no prolactin',
            notes: '"Hit-and-run" D2 binding → minimal EPS. Widely used off-label for insomnia/anxiety at low doses (25–100 mg) — metabolic risk still present. FDA-approved for bipolar depression. Slit-lamp examination recommended at baseline.'
        },
        'Aripiprazole': {
            class: 'Quinolinone / Second-generation (atypical) antipsychotic — partial D2 agonist',
            mechanism: 'Partial agonist at D2 and D3 receptors. Partial 5-HT1A agonist. 5-HT2A antagonist. "Dopamine stabiliser" → minimal EPS and metabolic effects.',
            indications: ['Schizophrenia', 'Bipolar disorder (mania, maintenance)', 'Adjunct for MDD', 'Irritability in autism', 'Tourette syndrome'],
            sideEffects: ['Akathisia (most common — restlessness)', 'Insomnia', 'Nausea', 'Anxiety/agitation', 'Minimal weight gain', 'Minimal metabolic effects', 'Minimal prolactin elevation'],
            contraindications: [],
            dose: '10–15 mg once daily (start); range 10–30 mg/day; depot: 300–400 mg IM monthly',
            mnemonics: 'ARIPIPRAZOLE = Partial agonist = Akathisia + Activating (insomnia) → best metabolic profile',
            notes: 'Only partial D2 agonist — stabilises dopamine transmission. Best metabolic profile among SGAs. Most common SE is akathisia — treat with propranolol or dose reduction. Does not raise prolactin (may lower it). Activating — give in morning.'
        },
        'Phenytoin': {
            class: 'Hydantoin / Antiepileptic (Na+ channel stabiliser)',
            mechanism: 'Blocks voltage-gated Na+ channels in inactivated state (use-dependent). Prevents high-frequency repetitive firing. Zero-order (saturation) kinetics at therapeutic concentrations.',
            indications: ['Tonic-clonic seizures', 'Partial/focal seizures', 'Status epilepticus (IV fosphenytoin preferred)', 'Trigeminal neuralgia (second-line)'],
            sideEffects: ['Dose-related: nystagmus → ataxia → diplopia → confusion (in order of toxicity)', 'Gingival hyperplasia (most characteristic chronic SE)', 'Hirsutism', 'Coarsening of facial features', 'Megaloblastic anaemia', 'Peripheral neuropathy', 'Teratogenicity (foetal hydantoin syndrome)', 'IV: cardiovascular collapse'],
            contraindications: ['Absence seizures (may worsen)', 'Sinus bradycardia / AV block (IV)', 'Porphyria', 'Pregnancy'],
            dose: '4–8 mg/kg/day oral; loading: 15–20 mg/kg IV (≤50 mg/min); therapeutic level: 10–20 mg/L',
            mnemonics: 'PHENYTOIN = Gingival hyperplasia + Hirsutism + Zero-order kinetics (nonlinear)',
            notes: 'Saturation kinetics → small dose increments cause disproportionate level rises. Gingival hyperplasia in 20% — improved with oral hygiene. Strong enzyme inducer — reduces OCP, warfarin levels. IV must be given slowly (≤50 mg/min). Fosphenytoin preferred IV (no propylene glycol vehicle).'
        },
        'Carbamazepine': {
            class: 'Iminostilbene / Antiepileptic + mood stabiliser',
            mechanism: 'Blocks voltage-gated Na+ channels in inactivated state. Enhances GABA neurotransmission. Structurally related to TCAs.',
            indications: ['Partial (focal) seizures (drug of choice)', 'Tonic-clonic seizures', 'Trigeminal neuralgia (drug of choice)', 'Bipolar disorder (mood stabiliser)', 'Diabetic neuropathy'],
            sideEffects: ['Diplopia / nystagmus', 'Ataxia', 'Drowsiness', 'Hyponatraemia (SIADH)', 'Aplastic anaemia', 'Agranulocytosis', 'Stevens-Johnson syndrome (HLA-B*1502)', 'Teratogenicity (spina bifida)', 'Autoinduction'],
            contraindications: ['Absence seizures', 'AV block', 'Bone marrow depression', 'MAOIs', 'HLA-B*1502 positive (screen Asians)'],
            dose: '100–200 mg twice daily (start) → 400–1600 mg/day; therapeutic level: 4–12 mg/L',
            mnemonics: 'CARBAMAZEPINE = AUTOINDUCTION → trigeminal neuralgia DOC → SJS risk in Asians (screen HLA-B*1502)',
            notes: 'Autoinduction: induces own metabolism → levels fall over first 4–6 weeks. Screen Asian patients for HLA-B*1502 (SJS risk 10×). Monitor FBC, LFTs, Na+. SIADH causing hyponatraemia especially in elderly. Reduces OCP efficacy.'
        },
        'Valproate': {
            class: 'Branched-chain fatty acid / Broad-spectrum antiepileptic + mood stabiliser',
            mechanism: 'Multiple mechanisms: blocks Na+ channels, enhances GABA, blocks T-type Ca2+ channels (absence seizures), blocks glutamate. Broadest-spectrum antiepileptic.',
            indications: ['Absence seizures (DOC)', 'Myoclonic seizures (DOC)', 'Juvenile myoclonic epilepsy (DOC)', 'Tonic-clonic seizures', 'Partial seizures', 'Bipolar disorder (acute mania + maintenance)', 'Migraine prophylaxis'],
            sideEffects: ['Hepatotoxicity (fatal in children <2 years)', 'Neural tube defects (spina bifida 2–3%)', 'Teratogenicity (highest among AEDs)', 'Weight gain', 'Tremor', 'Hair loss', 'Thrombocytopenia', 'Pancreatitis', 'Hyperammonaemia'],
            contraindications: ['Pregnancy (major teratogen)', 'Liver disease', 'Urea cycle disorders', 'Mitochondrial disorders'],
            dose: '500–2000 mg/day in 2–3 divided doses; therapeutic level: 50–100 mg/L',
            mnemonics: 'VALPROATE = VALet (broad-spectrum) → HAIR loss + HEPATO + TERATOGEN (spina bifida)',
            notes: 'Broadest-spectrum AED — only drug effective in all seizure types. AVOID in women of childbearing age if possible (spina bifida 2–3%, cognitive impairment in offspring). Fatal hepatotoxicity in young children. Carbapenems dramatically reduce valproate levels — avoid combination.'
        },
        'Levetiracetam': {
            class: 'Pyrrolidine / Broad-spectrum antiepileptic (newer generation)',
            mechanism: 'Binds synaptic vesicle protein SV2A → modulates neurotransmitter release. Unique mechanism unlike other AEDs. Also inhibits N-type Ca2+ channels.',
            indications: ['Partial seizures (adjunct and monotherapy)', 'Myoclonic seizures (juvenile myoclonic epilepsy)', 'Tonic-clonic seizures', 'Status epilepticus (IV)'],
            sideEffects: ['Behavioural/psychiatric effects (irritability, aggression, depression — "levetiracetam rage")', 'Somnolence', 'Dizziness', 'No hepatotoxicity', 'No drug interactions'],
            contraindications: ['Severe renal impairment (dose reduction needed)', 'Known psychiatric disorders (use with caution)'],
            dose: '250–500 mg twice daily (start) → 1000–3000 mg/day',
            mnemonics: 'LEVETIRACETAM = LEVEL (no DDIs) → SV2A binding → RAGE (behavioural SE)',
            notes: 'Major advantages: no drug interactions, no enzyme induction, no hepatotoxicity, wide therapeutic index, available IV. Major disadvantage: psychiatric/behavioural side effects in 10–15%. Supplement pyridoxine (B6) to reduce psychiatric SE. Renal elimination — dose reduce in renal impairment.'
        },
        'Lamotrigine': {
            class: 'Phenyltriazine / Broad-spectrum antiepileptic + mood stabiliser',
            mechanism: 'Blocks voltage-sensitive Na+ channels. Also blocks Ca2+ channels and inhibits glutamate release.',
            indications: ['Partial seizures', 'Tonic-clonic seizures', 'Absence seizures (Lennox-Gastaut)', 'Bipolar disorder (maintenance — especially depressive phase)', 'Lennox-Gastaut syndrome'],
            sideEffects: ['Stevens-Johnson syndrome / TEN (serious rash — especially with rapid titration or concurrent valproate)', 'Dizziness', 'Diplopia', 'Headache', 'Insomnia', 'Ataxia'],
            contraindications: ['History of SJS with lamotrigine'],
            dose: 'Alone: 25 mg daily (start) → 100–200 mg twice daily; With valproate: 12.5 mg every other day (start) → 100–150 mg/day',
            mnemonics: 'LAMOTRIGINE = LAMent (slow titration needed) → SJS rash risk → bipolar DEPRESSION',
            notes: 'SJS risk highest with rapid dose escalation and concurrent valproate — always titrate slowly. Valproate doubles lamotrigine levels → halve lamotrigine dose. Enzyme inducers halve lamotrigine levels → double the dose. Best tolerated AED. Only AED approved for bipolar depression maintenance.'
        },
        'Ethosuximide': {
            class: 'Succinimide / Antiepileptic (absence seizures only)',
            mechanism: 'Selectively blocks T-type Ca2+ channels in thalamic neurons → interrupts 3-Hz spike-and-wave discharge of absence seizures. No effect on Na+ channels.',
            indications: ['Absence seizures (drug of choice — pure absence)', 'Childhood absence epilepsy'],
            sideEffects: ['GI upset (nausea, vomiting — most common)', 'Hiccups', 'Drowsiness', 'Headache', 'Lupus-like syndrome (rare)', 'Aplastic anaemia (rare)'],
            contraindications: ['Hepatic/renal impairment (dose adjustment)'],
            dose: '250 mg twice daily (start) → 500–750 mg twice daily; therapeutic level: 40–100 mg/L',
            mnemonics: 'ETHOSUXIMIDE = T-type Ca2+ blocker → Exclusively absence seizures only',
            notes: 'Drug of choice for pure childhood absence epilepsy. If absence seizures accompany tonic-clonic seizures, use valproate (covers both). Does NOT protect against tonic-clonic seizures. Well-established safety in children.'
        },
        'Topiramate': {
            class: 'Sulfamate monosaccharide / Broad-spectrum antiepileptic',
            mechanism: 'Multiple mechanisms: blocks Na+ channels, enhances GABA-A, antagonises AMPA/kainate glutamate receptors, inhibits carbonic anhydrase.',
            indications: ['Partial seizures', 'Generalised tonic-clonic seizures', 'Lennox-Gastaut syndrome', 'Migraine prophylaxis', 'Obesity (with phentermine)'],
            sideEffects: ['Cognitive impairment/"Dopamax" (word-finding difficulty)', 'Weight loss', 'Kidney stones (carbonic anhydrase inhibition)', 'Metabolic acidosis', 'Acute angle-closure glaucoma', 'Paraesthesia'],
            contraindications: ['History of kidney stones', 'Metabolic acidosis', 'Pregnancy (cleft palate risk)'],
            dose: '25 mg once daily (start, very slow titration) → 100–400 mg/day in 2 divided doses',
            mnemonics: 'TOPIRAMATE = "DOPAMAX" → cognitive blunting + kidney stOnes + weight lOSS',
            notes: '"Dopamax" nickname — word-finding difficulty is commonest reason for discontinuation. Causes weight loss. Kidney stones due to carbonic anhydrase inhibition → hydrate well. Acute angle-closure glaucoma (rare but serious) — stop immediately.'
        },
        'Levodopa': {
            class: 'Dopamine precursor / Antiparkinsonian (most effective)',
            mechanism: 'Crosses BBB → decarboxylated to dopamine in striatum. Always combined with carbidopa/benserazide (peripheral DOPA decarboxylase inhibitor) to reduce peripheral conversion and side effects.',
            indications: ['Parkinson\'s disease (most effective drug for motor symptoms)', 'Parkinsonian syndromes', 'Dopa-responsive dystonia'],
            sideEffects: ['Short-term: nausea, postural hypotension, arrhythmias', 'Long-term (>5 years): wearing-off, on-off fluctuations, dyskinesias (involuntary movements), psychosis (hallucinations)'],
            contraindications: ['Concurrent non-selective MAOIs (hypertensive crisis)', 'Narrow-angle glaucoma', 'Psychosis', 'Malignant melanoma (theoretical)'],
            dose: 'Levodopa/carbidopa (Sinemet): 100/25 mg 3 times daily (start) → titrate to response',
            mnemonics: 'LEVODOPA = needs CARBIDOPA to get to brain → 5-year honeymoon then wearing-off',
            notes: '"Honeymoon period" — excellent response for 3–5 years, then motor complications emerge. Wearing-off: add COMT inhibitor. Dyskinesias (peak-dose): reduce each dose. Protein in meals reduces absorption. Avoid pyridoxine (enhances peripheral decarboxylation).'
        },
        'Carbidopa': {
            class: 'Peripheral DOPA decarboxylase inhibitor / Levodopa adjunct',
            mechanism: 'Inhibits aromatic L-amino acid decarboxylase peripherally — does NOT cross BBB. Prevents peripheral conversion of levodopa → reduces peripheral SE, allows lower levodopa dose, improves CNS delivery.',
            indications: ['Always combined with levodopa (Sinemet, Madopar)', 'Reduces levodopa dose by 75%'],
            sideEffects: ['By itself: none significant', 'In combination: same as levodopa (central dopaminergic effects)'],
            contraindications: ['Same as levodopa'],
            dose: 'Combined with levodopa in 1:4 ratio (carbidopa:levodopa); minimum 70 mg/day carbidopa needed',
            mnemonics: 'CARBIDOPA = blocks peripheral DOPA decarboxylase → keeps L-DOPA for brain',
            notes: 'Without peripheral inhibition, 95% of levodopa is converted peripherally. Minimum 70 mg carbidopa/day for full peripheral inhibition. Benserazide (in Madopar) serves the same function.'
        },
        'Selegiline': {
            class: 'Selective MAO-B inhibitor / Antiparkinsonian',
            mechanism: 'Selectively and irreversibly inhibits MAO-B → reduces dopamine degradation → prolongs levodopa effect. At therapeutic doses, no MAO-A inhibition → no tyramine cheese reaction. Metabolised to amphetamine.',
            indications: ['Parkinson\'s disease (early — possible neuroprotection; adjunct to levodopa)', 'Depression (at higher doses — loses selectivity)'],
            sideEffects: ['Insomnia (amphetamine metabolite — give in morning)', 'Nausea', 'Dry mouth', 'Dyskinesias (if added to levodopa)', 'Confusion (elderly)'],
            contraindications: ['Concurrent meperidine/pethidine (fatal reaction)', 'Concurrent SSRIs/SNRIs (serotonin syndrome)', 'Non-selective MAOIs'],
            dose: '5 mg orally with breakfast and lunch (do NOT give after noon — insomnia)',
            mnemonics: 'SELEGILINE = SELEctive MAO-B → take in MORNING (amphetamine insomnia)',
            notes: 'No tyramine cheese reaction at recommended doses. Absolutely contraindicated with meperidine — fatal hyperthermia. Rasagiline (irreversible MAO-B inhibitor) similar but without amphetamine metabolite. May slow disease progression (neuroprotection hypothesis — unproven).'
        },
        'Pramipexole': {
            class: 'Non-ergot dopamine agonist (D3 > D2) / Antiparkinsonian',
            mechanism: 'Directly stimulates D3 and D2 receptors in striatum — does not require conversion. Longer duration than levodopa. Works independently of remaining dopaminergic neurons.',
            indications: ['Parkinson\'s disease (early monotherapy or adjunct)', 'Restless legs syndrome (RLS)'],
            sideEffects: ['Impulse control disorders (gambling, hypersexuality, binge eating, compulsive shopping)', 'Nausea', 'Somnolence / sudden sleep attacks (driving warning)', 'Hallucinations (elderly)', 'Oedema', 'Orthostatic hypotension'],
            contraindications: ['Concurrent antipsychotics (D2 antagonists)', 'Severe renal impairment (dose adjust)'],
            dose: 'PD: 0.125 mg 3 times daily (start) → 1.5–4.5 mg/day; RLS: 0.125–0.5 mg at bedtime',
            mnemonics: 'PRAMIPEXOLE = Impulse control disorders warning → D3/D2 agonist → Gambling warning',
            notes: 'Impulse control disorders are class effects of dopamine agonists — screen patients actively. Sudden sleep attacks — patients must not drive until aware of drug effect. Augmentation in RLS with long-term use. Non-ergot → no fibrosis risk.'
        },
        'Entacapone': {
            class: 'COMT inhibitor (peripheral) / Levodopa adjunct',
            mechanism: 'Inhibits catechol-O-methyltransferase peripherally → prevents O-methylation of levodopa → increases levodopa half-life and bioavailability → extends duration of action. Does NOT cross BBB.',
            indications: ['Parkinson\'s disease — adjunct to levodopa/carbidopa to reduce wearing-off'],
            sideEffects: ['Dyskinesias (increased levodopa effect)', 'Diarrhoea', 'Urine discolouration (orange — harmless)', 'Nausea', 'Hallucinations'],
            contraindications: ['Non-selective MAOIs', 'Phaeochromocytoma', 'History of NMS'],
            dose: '200 mg with each levodopa dose (max 8 doses = 1600 mg/day)',
            mnemonics: 'ENTACAPONE = peripheral COMT inhibitor → ORANGE urine → extends levodopa effect',
            notes: 'Always given WITH each levodopa dose. Orange discolouration of urine, sweat, saliva — warn patients (harmless). Combined formulation Stalevo = levodopa + carbidopa + entacapone. Reduces wearing-off effectively.'
        },
        'Amantadine': {
            class: 'NMDA antagonist + dopaminergic / Antiparkinsonian + antiviral',
            mechanism: 'Blocks NMDA glutamate receptors → reduces excitotoxicity. Also releases dopamine from vesicles and inhibits reuptake. Antiviral: blocks M2 ion channels of influenza A.',
            indications: ['Parkinson\'s disease (early mild symptoms)', 'Levodopa-induced dyskinesias (specific indication)', 'Influenza A (historical)', 'Drug-induced EPS'],
            sideEffects: ['Livedo reticularis (purple mottling of skin — characteristic)', 'Ankle oedema', 'Confusion / hallucinations', 'Insomnia', 'Nausea'],
            contraindications: ['Severe renal impairment', 'History of psychosis', 'Epilepsy'],
            dose: '100 mg orally twice daily',
            mnemonics: 'AMANTADINE = LIVEDO reticularis (purple skin) → NMDA blocker → dyskinesia treatment',
            notes: 'Livedo reticularis is characteristic and harmless — warn patients. Most useful for levodopa-induced dyskinesias (only drug with evidence). Also for early mild PD. Sudden withdrawal can cause NMS-like syndrome.'
        },
        'Propofol': {
            class: 'IV anaesthetic / Sedative-hypnotic (phenol derivative)',
            mechanism: 'Potentiates GABA-A receptors → CNS depression. Rapid onset (30–45 seconds), ultra-short duration due to rapid redistribution and hepatic metabolism. Formulated in soy/egg lipid emulsion.',
            indications: ['Induction and maintenance of general anaesthesia', 'Procedural sedation', 'ICU sedation (short-term)', 'Refractory status epilepticus'],
            sideEffects: ['Propofol infusion syndrome (PRIS — fatal with prolonged high-dose infusion: metabolic acidosis, rhabdomyolysis, cardiac failure)', 'Apnoea on induction', 'Hypotension', 'Pain on injection', 'Hypertriglyceridaemia', 'Green discolouration of urine (harmless)'],
            contraindications: ['Egg/soy allergy (relative)', 'Prolonged high-dose ICU sedation in children (PRIS)', 'Hypertriglyceridaemia'],
            dose: 'Induction: 1.5–2.5 mg/kg IV; Maintenance: 4–12 mg/kg/h; Sedation: 0.5–1 mg/kg/h',
            mnemonics: 'PROPOFOL = WHITE MILK → rapid on/off → PRIS with prolonged use',
            notes: 'Most commonly used IV induction agent worldwide. PRIS: limit ICU use to ≤4 mg/kg/h. Green urine is harmless. Pain on injection — pretreat with lidocaine 40 mg IV. Anti-emetic properties at sub-anaesthetic doses.'
        },
        'Ketamine': {
            class: 'Dissociative anaesthetic / NMDA receptor antagonist',
            mechanism: 'Non-competitive antagonist of NMDA glutamate receptors → dissociative anaesthesia. Stimulates cardiovascular system (↑BP, ↑HR) — unique among anaesthetics. Preserves airway reflexes. Provides analgesia.',
            indications: ['Anaesthesia in haemodynamically unstable patients', 'Procedural sedation (paediatrics)', 'Analgesia (subanesthetic doses)', 'Refractory depression (IV ketamine, intranasal esketamine)', 'Bronchospasm during anaesthesia'],
            sideEffects: ['Emergence phenomena (hallucinations, vivid dreams — 10–30%)', 'Tachycardia/hypertension', 'Increased ICP and IOP', 'Increased secretions', 'Nausea/vomiting'],
            contraindications: ['Uncontrolled hypertension', 'Raised ICP / head injury', 'Active psychosis', 'Coronary artery disease'],
            dose: 'IV: 1–2 mg/kg; IM: 4–8 mg/kg; Analgesia: 0.1–0.5 mg/kg; Antidepressant: 0.5 mg/kg over 40 min',
            mnemonics: 'KETAMINE = Keeps BP up → Keeps airway → Kaleidoscope (hallucinations) → NMDA antagonist',
            notes: 'Only anaesthetic that stimulates cardiovascular system — drug of choice in haemodynamic shock. Preserves airway reflexes. Premedicate with midazolam to reduce emergence phenomena. Esketamine (Spravato) approved for treatment-resistant depression.'
        },
        'Halothane': {
            class: 'Halogenated volatile anaesthetic / Inhalational agent',
            mechanism: 'Enhances GABA-A, inhibits NMDA receptors. Potent, non-pungent. Good for mask induction especially in children.',
            indications: ['Inhalational induction of anaesthesia (especially paediatrics)', 'Maintenance of anaesthesia (rare in developed countries)'],
            sideEffects: ['Halothane hepatitis (rare but potentially fatal — 1:35,000 — Type II immune-mediated)', 'Malignant hyperthermia (trigger)', 'Myocardial sensitisation to catecholamines (avoid adrenaline)', 'Cardiovascular depression', 'Hypotension'],
            contraindications: ['Previous halothane exposure within 3 months (hepatitis risk)', 'Personal/family history of malignant hyperthermia', 'Phaeochromocytoma'],
            dose: 'Induction: 3–4%; Maintenance: 0.5–2%',
            mnemonics: 'HALOTHANE = HEPATITIS risk + Malignant Hyperthermia trigger',
            notes: 'Largely replaced by sevoflurane in modern practice. Halothane hepatitis Type II: fulminant necrosis (immune-mediated by trifluoroacetyl metabolite). Malignant hyperthermia: all volatile agents are triggers — treat with dantrolene. Avoid adrenaline (sensitises myocardium).'
        },
        'Sevoflurane': {
            class: 'Fluorinated volatile anaesthetic / Inhalational agent',
            mechanism: 'Enhances GABA-A, inhibits NMDA receptors. Non-pungent, sweet-smelling. Low blood:gas partition coefficient (0.65) → rapid induction and recovery.',
            indications: ['Induction of anaesthesia by inhalation (especially paediatrics)', 'Maintenance of anaesthesia', 'Day-case surgery'],
            sideEffects: ['Malignant hyperthermia (trigger)', 'Compound A formation (nephrotoxic at high concentrations with low flow)', 'Agitation on emergence in children'],
            contraindications: ['Personal/family history of malignant hyperthermia', 'Severe renal impairment'],
            dose: 'Induction: 4–8%; Maintenance: 0.5–3% (MAC 2%)',
            mnemonics: 'SEVOFLURANE = SEVO sweet-smelling → rapid on/off → SAFE for kids (mask induction)',
            notes: 'Agent of choice for gaseous induction in children. Most widely used volatile agent worldwide. Rapid emergence — ideal for day-case surgery. Use minimum 2 L/min fresh gas flow to minimise Compound A. Malignant hyperthermia — treat with dantrolene.'
        },
        'Nitrous oxide': {
            class: 'Inorganic gas / Inhalational anaesthetic + analgesic',
            mechanism: 'Primarily antagonises NMDA glutamate receptors → analgesia and anaesthesia. Activates opioid receptors. Very low potency (MAC 104% — cannot produce anaesthesia alone at 1 atm).',
            indications: ['Supplement to other anaesthetics', 'Analgesia (Entonox: 50% N2O + 50% O2 — labour, procedural pain)', 'Dental anaesthesia'],
            sideEffects: ['Diffusion hypoxia on discontinuation', 'Expansion of gas-filled cavities (bowel, pneumothorax)', 'Bone marrow depression (chronic — B12 deficiency)', 'PONV', 'Environmental (greenhouse gas)', 'Subacute combined degeneration (prolonged use)'],
            contraindications: ['Pneumothorax', 'Bowel obstruction', 'Middle ear surgery', 'Vitamin B12 deficiency', 'Air embolism', 'Retinal surgery with gas bubble'],
            dose: '50–70% with O2 (anaesthesia supplement); 50% with O2 = Entonox (analgesia)',
            mnemonics: 'NITROUS OXIDE = LAUGHING gas → expands GAS cavities → B12 depletion',
            notes: 'Cannot produce anaesthesia alone (MAC 104%). Diffusion hypoxia: give 100% O2 for 5 min at end of anaesthesia. Inhibits methionine synthase (requires B12) → bone marrow and neurological damage with prolonged exposure. Contraindicated when gas expansion is dangerous.'
        },
        'Morphine': {
            class: 'Natural opioid agonist / Strong analgesic (prototype)',
            mechanism: 'Full agonist at mu (μ), kappa (κ), and delta (δ) opioid receptors. Mu receptors: analgesia, euphoria, respiratory depression, reduced GI motility, miosis. Active metabolite M6G contributes to analgesia; M3G causes neuroexcitatory effects.',
            indications: ['Severe acute pain', 'Cancer pain (WHO step 3)', 'Dyspnoea in palliative care', 'Acute pulmonary oedema (IV)', 'Chronic severe pain (modified release)'],
            sideEffects: ['Respiratory depression (most dangerous)', 'Nausea/vomiting', 'Constipation (tolerance does NOT develop)', 'Miosis (pinpoint pupils)', 'Sedation', 'Pruritus (histamine release)', 'Urinary retention', 'Tolerance and dependence'],
            contraindications: ['Head injury/raised ICP', 'Respiratory depression', 'MAOIs', 'Acute abdomen (relative)'],
            dose: 'Acute: 2.5–10 mg IV/IM/SC every 4h; Oral: 10–30 mg every 4h; MST: 30–100+ mg twice daily',
            mnemonics: 'MORPHINE = Mu agonist → Miosis + no Motility (constipation) + respiratory depression',
            notes: 'Prototype opioid. Constipation is the only SE to which tolerance does NOT develop — always prescribe laxatives. Antidote: naloxone (titrate carefully). M6G accumulates in renal failure. Opioid toxicity triad: pinpoint pupils + respiratory depression + coma.'
        },
        'Fentanyl': {
            class: 'Synthetic opioid agonist / Ultra-potent mu agonist',
            mechanism: 'Highly selective mu opioid receptor agonist. 100 times more potent than morphine. Lipophilic → rapid CNS penetration. Short IV duration due to redistribution. Does not release histamine.',
            indications: ['Intraoperative analgesia', 'Postoperative pain (PCA)', 'Chronic cancer pain (transdermal patch)', 'Breakthrough cancer pain (buccal/sublingual/intranasal)', 'ICU analgesia'],
            sideEffects: ['Respiratory depression (potent)', 'Rigidity ("wooden chest" with high doses)', 'Bradycardia', 'Nausea', 'No histamine release (advantage)'],
            contraindications: ['Respiratory depression', 'MAOIs', 'Fever (increases transdermal absorption)'],
            dose: 'IV: 1–2 mcg/kg; Transdermal: 12–100 mcg/h (changed every 72h)',
            mnemonics: 'FENTANYL = 100× morphine → wooden chest → Patch for cancer pain',
            notes: 'Transdermal patch takes 12–24 hours to reach steady state — not for acute pain. Fever increases transdermal absorption — dangerous. "Wooden chest" with rapid high-dose IV — treat with succinylcholine/rocuronium. No histamine release → preferred in asthmatics.'
        },
        'Tramadol': {
            class: 'Weak opioid agonist + SNRI / Moderate analgesic',
            mechanism: 'Dual mechanism: (1) Weak mu opioid receptor agonist (active metabolite O-desmethyltramadol has stronger opioid activity); (2) Inhibits 5-HT and NA reuptake. CYP2D6 metabolises to active form.',
            indications: ['Moderate to moderately-severe pain', 'Neuropathic pain', 'Fibromyalgia', 'Osteoarthritis'],
            sideEffects: ['Nausea/vomiting', 'Dizziness', 'Constipation (less than morphine)', 'Seizures (lowers threshold)', 'Serotonin syndrome (with SSRIs/MAOIs)', 'Mild respiratory depression', 'Dependence (less than strong opioids)'],
            contraindications: ['Epilepsy', 'Concurrent SSRIs/SNRIs/MAOIs (serotonin syndrome)', 'CYP2D6 ultra-rapid metabolisers', 'Severe renal/hepatic impairment'],
            dose: '50–100 mg orally every 4–6 hours (max 400 mg/day)',
            mnemonics: 'TRAMADOL = TRAM (two tracks — opioid + SNRI) → serotonin syndrome + seizures risk',
            notes: 'Seizure risk higher than pure opioids — avoid in epilepsy. Serotonin syndrome with SSRIs is a real risk. CYP2D6 polymorphism: poor metabolisers → less effect; ultra-rapid → toxicity (dangerous in breastfed infants). Less constipating and less addictive than strong opioids.'
        },
        'Naloxone': {
            class: 'Pure opioid antagonist (competitive) / Antidote',
            mechanism: 'Competitive antagonist at all opioid receptors (mu, kappa, delta) — highest affinity for mu. Rapidly reverses opioid-induced respiratory depression, sedation, and miosis. Short half-life (30–90 min) — shorter than most opioids.',
            indications: ['Opioid overdose (reversal of respiratory depression)', 'Postoperative opioid reversal', 'Diagnosis of opioid dependence', 'Pruritus from intrathecal opioids'],
            sideEffects: ['Acute opioid withdrawal (in dependent patients — agitation, pain, vomiting, tachycardia, pulmonary oedema)', 'Re-narcotisation (opioid returns when naloxone wears off)', 'Nausea/vomiting'],
            contraindications: ['No absolute contraindications', 'Caution in opioid-dependent patients'],
            dose: '0.4–2 mg IV/IM/SC/intranasal; repeat every 2–3 min; infusion if recurring overdose',
            mnemonics: 'NALOXONE = NAL (neutralises) opioids → antidote → SHORT half-life → repeat dosing needed',
            notes: 'Half-life shorter than most opioids — re-narcotisation occurs when naloxone wears off — monitor ≥4–6 hours. Titrate in opioid-dependent patients (just enough to restore breathing). Intranasal Narcan available for community use. Never IM in bleeding disorders — use IV.'
        },
        'Buprenorphine': {
            class: 'Partial mu opioid agonist + kappa antagonist / Opioid dependence + pain',
            mechanism: 'Partial agonist at mu receptors (high affinity, low intrinsic activity) — ceiling effect on respiratory depression. Antagonist at kappa receptors. Very high receptor affinity → displaces full agonists. Long half-life (24–60 hours).',
            indications: ['Opioid use disorder (substitution therapy — Subutex; with naloxone: Suboxone)', 'Moderate-severe pain (transdermal, sublingual)', 'Opioid withdrawal management'],
            sideEffects: ['Precipitates withdrawal if given before moderate withdrawal', 'Nausea', 'Headache', 'Constipation'],
            contraindications: ['Severe hepatic impairment', 'Concurrent full opioid agonists (ceiling effect)', 'MAOIs'],
            dose: 'OUD: 8–24 mg sublingual daily (Subutex); Suboxone: 2/0.5–16/4 mg/day',
            mnemonics: 'BUPRENORPHINE = ceiling on respiratory depression → safer OUD treatment',
            notes: 'Ceiling effect on respiratory depression makes it safer than methadone in OUD. Must wait until patient is in moderate withdrawal before first dose (otherwise precipitates severe withdrawal). Naloxone added in Suboxone to deter IV abuse (poorly absorbed sublingually but active if injected).'
        },
        'Caffeine': {
            class: 'Xanthine / CNS stimulant (adenosine receptor antagonist)',
            mechanism: 'Non-selective competitive antagonist of adenosine A1 and A2A receptors → blocks inhibitory adenosine → increases alertness. Also inhibits PDE → increases cAMP.',
            indications: ['Neonatal apnoea (drug of choice — IV citrate)', 'Headache preparations (adjunct)', 'Migraine (adjunct)'],
            sideEffects: ['Insomnia', 'Anxiety / jitteriness', 'Tachycardia', 'Tremor', 'Diuresis', 'Withdrawal headache on cessation'],
            contraindications: ['Anxiety disorders', 'Severe cardiac arrhythmias', 'Peptic ulcer'],
            dose: 'Neonatal apnoea: loading 20 mg/kg caffeine citrate IV then 5–10 mg/kg/day',
            mnemonics: 'CAFFEINE = blocks adenosine → drug of choice for NEONATAL apnoea',
            notes: 'Drug of choice for neonatal apnoea of prematurity. Available as caffeine citrate (Cafcit) for IV use in neonates. Commonest psychoactive substance worldwide. Withdrawal headache after regular consumption.'
        },
        'Modafinil': {
            class: 'Wakefulness-promoting agent / CNS stimulant (atypical)',
            mechanism: 'Exact mechanism unclear — weak DAT inhibitor, increases dopamine, noradrenaline, histamine, and orexin. Promotes wakefulness without significant euphoria or classic sympathomimetic effects.',
            indications: ['Narcolepsy', 'Obstructive sleep apnoea (daytime sleepiness)', 'Shift work sleep disorder', 'Fatigue in MS / cancer (off-label)'],
            sideEffects: ['Headache', 'Nausea', 'Insomnia', 'Anxiety', 'Stevens-Johnson syndrome (rare)', 'Reduced OCP efficacy (CYP3A4 inducer)'],
            contraindications: ['Hypersensitivity to modafinil', 'History of SJS with modafinil'],
            dose: '100–200 mg orally in the morning; 200 mg taken 1h before work shift',
            mnemonics: 'MODAFINIL = Wakefulness without amphetamine buzz → OCP interaction (CYP3A4)',
            notes: 'Less abuse potential than amphetamines (Schedule IV vs II). Reduces efficacy of hormonal contraceptives — alternative contraception needed. Does not treat underlying sleep disorder — only manages daytime sleepiness.'
        },
        'Memantine': {
            class: 'NMDA receptor antagonist / Anti-dementia drug',
            mechanism: 'Voltage-dependent, moderate-affinity, uncompetitive NMDA receptor antagonist → blocks pathological glutamate overactivation (excitotoxicity) while preserving normal synaptic function.',
            indications: ['Moderate-to-severe Alzheimer\'s dementia (alone or with donepezil)', 'Vascular dementia'],
            sideEffects: ['Dizziness', 'Headache', 'Confusion', 'Constipation', 'Hypertension', 'Hallucinations (especially Lewy body dementia)'],
            contraindications: ['Severe renal impairment (dose adjust)', 'Renal tubular acidosis'],
            dose: '5 mg once daily (start) → 10 mg twice daily (target — titrate over 4 weeks)',
            mnemonics: 'MEMANTINE = anti-NMDA → different from AChE inhibitors → combine both in moderate-severe AD',
            notes: 'Complementary mechanism to AChE inhibitors — combine with donepezil in moderate-severe Alzheimers. Does NOT slow disease progression — only symptomatic. Renally eliminated — dose reduce in renal impairment. No GI side effects (unlike AChE inhibitors).'
        },
        'Lithium': {
            class: 'Mood stabiliser / Antimanic agent (monovalent cation)',
            mechanism: 'Mechanism incompletely understood: inhibits inositol monophosphatase (depletes inositol → reduces IP3/DAG second messengers) and GSK-3β. Modulates NA, 5-HT, and DA. Narrow therapeutic index.',
            indications: ['Bipolar disorder (acute mania + prophylaxis — gold standard)', 'Unipolar depression (augmentation)', 'Schizoaffective disorder', 'Cluster headache prophylaxis', 'Reducing suicidal behaviour'],
            sideEffects: ['Therapeutic: fine tremor, polyuria/polydipsia (nephrogenic DI), nausea, weight gain, acne, hypothyroidism', 'Toxicity (>1.5 mmol/L): coarse tremor, ataxia, dysarthria, confusion', 'Severe toxicity (>2 mmol/L): seizures, coma, cardiac arrhythmias, death'],
            contraindications: ['Renal failure', 'Cardiac disease', 'Dehydration/sodium depletion (↑lithium reabsorption)', 'Pregnancy (Ebstein\'s anomaly)'],
            dose: 'Acute mania: 800–1800 mg/day; Prophylaxis: 400–1200 mg/day; therapeutic level: 0.6–1.0 mmol/L (prophylaxis); 0.8–1.2 mmol/L (acute)',
            mnemonics: 'LITHIUM = Narrow TI → check LEVELS + TFTs + Renal + Tremor',
            notes: 'Lithium levels drawn 12 hours after last dose. NSAIDs and thiazides increase lithium levels — dangerous DDI. Dehydration/Na restriction → lithium retention → toxicity. Monitor: levels quarterly, TFTs 6-monthly, renal function, calcium. Fine tremor treated with propranolol. Only drug proven to reduce suicide in bipolar disorder.'
        },

        // ── BATCH 2: ANTIBACTERIAL DRUGS (51–100) ───────────────────
        'Bacampicillin': {
            class: 'Aminopenicillin prodrug / Beta-lactam antibiotic',
            mechanism: 'Ester prodrug of ampicillin — hydrolysed by intestinal esterases to ampicillin after absorption. Better oral bioavailability (~90%) than ampicillin (~40%).',
            indications: ['RTIs, UTIs, skin infections (same as ampicillin)', 'Used where better oral absorption is desired over ampicillin'],
            sideEffects: ['GI upset', 'Ampicillin rash', 'Hypersensitivity', 'Diarrhoea'],
            contraindications: ['Penicillin allergy', 'Infectious mononucleosis'],
            dose: '400–800 mg orally twice daily',
            mnemonics: 'BacAMPicillin = BACK to ampicillin after hydrolysis (prodrug)',
            notes: 'Prodrug of ampicillin with improved bioavailability. Less commonly used now as amoxicillin offers similar advantages with simpler dosing. No advantage over amoxicillin for most indications.'
        },
        'Mezlocillin': {
            class: 'Ureidopenicillin / Extended-spectrum penicillin',
            mechanism: 'Inhibits PBPs → cell wall synthesis inhibition. Extended spectrum including Pseudomonas and gram-negative enteric organisms.',
            indications: ['Serious gram-negative infections', 'Pseudomonas infections (historical — now replaced by piperacillin-tazobactam)'],
            sideEffects: ['Hypersensitivity', 'GI upset', 'Hypokalemia', 'Bleeding tendency'],
            contraindications: ['Penicillin allergy'],
            dose: '3–4 g IV every 4–6 hours',
            mnemonics: 'MEZlocillin = MEZ(zy) spectrum (between ampicillin and piperacillin)',
            notes: 'Largely replaced by piperacillin-tazobactam. Historically used for Pseudomonas and gram-negative serious infections before broader-spectrum agents became available.'
        },
        'Carbenicillin': {
            class: 'Carboxypenicillin / Extended-spectrum penicillin',
            mechanism: 'Inhibits PBPs. First penicillin with Pseudomonas activity. Beta-lactamase labile.',
            indications: ['Historical — Pseudomonas UTI (oral indanyl ester form)', 'Now largely replaced by piperacillin'],
            sideEffects: ['High sodium load (sodium salt — risk of hypernatraemia, fluid overload)', 'Bleeding (platelet dysfunction)', 'Hypokalaemia', 'Hypersensitivity'],
            contraindications: ['Penicillin allergy', 'Heart failure (high sodium load)'],
            dose: 'Historical — largely obsolete',
            mnemonics: 'CARBEnicillin = CARBon copy of early anti-Pseudomonas penicillin',
            notes: 'First anti-pseudomonal penicillin — historical importance. Very high sodium content caused fluid retention. Replaced by ticarcillin, then piperacillin. Oral indanyl ester form used for Pseudomonas UTI historically.'
        },
        'Sulfadoxine': {
            class: 'Long-acting sulfonamide / Antibacterial-antiprotozoal',
            mechanism: 'Inhibits dihydropteroate synthase → blocks folate synthesis. Very long half-life (~7–9 days) allows weekly dosing.',
            indications: ['Malaria prophylaxis and treatment (combined with pyrimethamine — Fansidar)', 'Toxoplasmosis prophylaxis (in HIV)', 'Pneumocystis prophylaxis (alternative)'],
            sideEffects: ['Stevens-Johnson syndrome (serious — especially with pyrimethamine combination)', 'Haemolytic anaemia (G6PD)', 'Crystalluria', 'Bone marrow suppression'],
            contraindications: ['Sulfonamide allergy', 'G6PD deficiency', 'Pregnancy (near term)', 'Infants <2 months'],
            dose: 'Malaria (Fansidar): 3 tablets (sulfadoxine 500 mg + pyrimethamine 25 mg) single dose',
            mnemonics: 'SulFADOXINE = FAR (long-acting) + DOXINE = weekly dosing with pyrimethamine',
            notes: 'Used almost exclusively with pyrimethamine (Fansidar) for malaria. Resistance is widespread in many endemic regions. Risk of severe cutaneous reactions (SJS/TEN) — stop immediately if rash develops.'
        },
        'Sulfasalazine': {
            class: 'Sulfonamide + salicylate / Anti-inflammatory-antibacterial hybrid',
            mechanism: 'Cleaved by colonic bacteria into sulfapyridine (antibacterial) + 5-aminosalicylic acid (5-ASA — anti-inflammatory). The 5-ASA component provides most therapeutic benefit in IBD.',
            indications: ['Ulcerative colitis (first-line)', 'Crohns disease (colonic)', 'Rheumatoid arthritis (DMARD)', 'Juvenile idiopathic arthritis'],
            sideEffects: ['GI upset (nausea, anorexia — take with food)', 'Orange-yellow discolouration of urine and skin', 'Oligospermia (reversible male infertility)', 'Folate deficiency', 'Hypersensitivity', 'Agranulocytosis (rare)'],
            contraindications: ['Sulfonamide or salicylate allergy', 'G6PD deficiency', 'Severe renal/hepatic impairment', 'Intestinal or urinary obstruction'],
            dose: 'IBD: 1–2 g orally 3–4 times/day; RA: 500 mg/day escalating to 1–3 g/day',
            mnemonics: 'SulfaSALAzine = SALA(d) = colon drug split into 2 active parts',
            notes: 'Give folic acid supplements to all patients on sulfasalazine. Oligospermia is reversible on stopping. Enteric-coated tablets reduce GI side effects. Largely replaced by mesalazine (5-ASA alone) for IBD — less sulfapyridine-related side effects.'
        },
        'Silver sulfadiazine': {
            class: 'Topical sulfonamide-silver combination / Antimicrobial',
            mechanism: 'Silver ions disrupt bacterial cell membrane and DNA. Sulfadiazine provides additional antibacterial action. Broad-spectrum topical coverage.',
            indications: ['Burns (prophylaxis and treatment of infection)', 'Skin grafts', 'Chronic wounds', 'Decubitus ulcers'],
            sideEffects: ['Argyria (blue-grey discolouration — with extensive use)', 'Leucopenia (transient)', 'Burning/itching at application site', 'Sulfonamide sensitivity reactions'],
            contraindications: ['Sulfonamide allergy', 'Neonates <2 months', 'Pregnancy (near term)', 'G6PD deficiency', 'Application to face'],
            dose: '1% cream applied 1–2 times daily to affected area',
            mnemonics: 'Silver SulfaDIAZINE = SSD = Standard for Skin/Burns Dressing',
            notes: 'Standard of care for burn wound management. Apply with sterile gloves. Leucopenia occurs in ~3–5% of patients — usually transient but monitor CBC. Does not penetrate eschar well — debridement important. Some centres now prefer other dressings (mafenide for eschar penetration).'
        },
        'Mafenide': {
            class: 'Topical sulfonamide / Antimicrobial for burns',
            mechanism: 'Sulfonamide that penetrates burn eschar effectively (unlike silver sulfadiazine). Inhibits dihydropteroate synthase in bacteria.',
            indications: ['Burns with thick eschar (better penetration than silver sulfadiazine)', 'Infected burns', 'Gram-negative burn infections including Pseudomonas'],
            sideEffects: ['Pain/burning on application (significant)', 'Metabolic acidosis (inhibits carbonic anhydrase → bicarbonate loss)', 'Hypersensitivity', 'Sulfonamide reactions'],
            contraindications: ['Sulfonamide allergy', 'Pulmonary or renal failure (acidosis risk)', 'Neonates'],
            dose: '11.2% cream or 5% solution applied once or twice daily',
            mnemonics: 'MAFenide = MAkes A Fire on application + Metabolic Acidosis',
            notes: 'Key advantage over silver sulfadiazine: penetrates eschar effectively. Key disadvantage: painful on application and causes metabolic acidosis (carbonic anhydrase inhibition). Monitor acid-base balance in extensive burns.'
        },
        'Norfloxacin': {
            class: 'Second-generation fluoroquinolone',
            mechanism: 'Inhibits DNA gyrase and topoisomerase IV. Limited to urinary tract concentrations — does not achieve adequate systemic levels.',
            indications: ['Uncomplicated UTI', 'Uncomplicated gonorrhoea (historical)', 'Travellers diarrhoea (prophylaxis)', 'Spontaneous bacterial peritonitis prophylaxis'],
            sideEffects: ['GI upset', 'Headache', 'Tendinopathy', 'Photosensitivity', 'CNS effects'],
            contraindications: ['Children', 'Pregnancy', 'QT prolongation', 'Myasthenia gravis'],
            dose: '400 mg orally twice daily',
            mnemonics: 'NORfloxacin = NORth (restricted) to urinary tract only',
            notes: 'Does not achieve adequate systemic/tissue concentrations — only suitable for UTI and GI infections. Largely replaced by ciprofloxacin and levofloxacin for most indications. Still used for SBP prophylaxis in cirrhosis.'
        },
        'Ofloxacin': {
            class: 'Second-generation fluoroquinolone',
            mechanism: 'Inhibits DNA gyrase and topoisomerase IV. Racemic mixture — L-isomer (levofloxacin) is the active component.',
            indications: ['UTI', 'RTIs', 'STIs (Chlamydia, gonorrhoea — historical)', 'Multidrug-resistant TB (second-line, Group III)', 'Leprosy (as part of MDT)'],
            sideEffects: ['GI upset', 'CNS effects', 'QT prolongation', 'Tendinopathy', 'Photosensitivity'],
            contraindications: ['Children', 'Pregnancy', 'QT prolongation', 'Epilepsy'],
            dose: '200–400 mg orally twice daily',
            mnemonics: 'OFLoxacin = OF-spring of nalidixic acid + Levofloxacin parent',
            notes: 'Racemic mixture of levofloxacin (active L-isomer) and D-isomer. Largely replaced by levofloxacin (which has twice the potency and once-daily dosing). Key role in MDR-TB treatment as Group III drug.'
        },
        'Ethionamide': {
            class: 'Second-line antitubercular drug / Thioamide',
            mechanism: 'Prodrug — activated by EtaA monooxygenase → inhibits InhA (same target as isoniazid) → blocks mycolic acid synthesis. Bacteriostatic.',
            indications: ['MDR-TB (Group IV second-line oral drug)', 'Leprosy (second-line)'],
            sideEffects: ['GI intolerance (severe — nausea, vomiting, anorexia — main limiting factor)', 'Hepatotoxicity', 'Peripheral neuropathy (give pyridoxine B6)', 'Hypothyroidism (prolonged use)', 'CNS effects (depression, psychosis)', 'Gynaecomastia'],
            contraindications: ['Severe hepatic disease', 'Psychiatric illness', 'Pregnancy'],
            dose: '15–20 mg/kg/day orally in 2–3 divided doses (max 1 g/day); start low, titrate up',
            mnemonics: 'ETHIOnamide = ETHIOpia (second-line TB) + Nausea (major SE)',
            notes: 'Very poorly tolerated — GI side effects are dose-limiting. Take with food to reduce nausea. Cross-resistance with prothionamide (same target). Causes hypothyroidism — monitor thyroid function every 3–6 months.'
        },
        'Cycloserine': {
            class: 'Second-line antitubercular drug / D-alanine analogue',
            mechanism: 'Structural analogue of D-alanine → inhibits D-alanine racemase and D-Ala-D-Ala ligase → blocks peptidoglycan synthesis in mycobacteria. Bacteriostatic.',
            indications: ['MDR-TB (Group IV)', 'UTI (gram-negative — historical, rarely used now)'],
            sideEffects: ['CNS toxicity (major — seizures, psychosis, depression, peripheral neuropathy)', 'Headache', 'Dizziness', 'Suicidal ideation'],
            contraindications: ['Epilepsy', 'Severe psychiatric illness', 'Alcoholism', 'Severe renal failure', 'Pregnancy'],
            dose: '10–15 mg/kg/day orally in 2 divided doses (max 1 g/day)',
            mnemonics: 'CYCLOserine = CYCLOne in CNS (seizures, psychosis)',
            notes: 'Always give pyridoxine (B6) to reduce CNS toxicity. Psychiatric monitoring essential — can cause severe depression and suicidality. Monitor serum levels to prevent toxicity (target peak <35 mcg/mL). Avoid alcohol absolutely.'
        },
        'Paraaminosalicylic acid (PAS)': {
            class: 'Second-line antitubercular drug / Folate synthesis inhibitor',
            mechanism: 'Structural analogue of PABA → competitively inhibits dihydropteroate synthase → blocks folate synthesis in mycobacteria. Bacteriostatic.',
            indications: ['MDR-TB (Group IV)', 'Mycobacterium avium complex infections'],
            sideEffects: ['GI intolerance (very common — nausea, vomiting, diarrhoea)', 'Hypersensitivity reactions', 'Hepatotoxicity', 'Hypothyroidism', 'Malabsorption (of vitamin B12)'],
            contraindications: ['Severe hepatic/renal disease', 'G6PD deficiency', 'Peptic ulcer'],
            dose: '4 g orally 3 times/day with food (granule sachets preferred)',
            mnemonics: 'PAS = Para-Amino-Salicylate = PASSable GI tolerance (take with food)',
            notes: 'Granule sachets (Paser) have better GI tolerability than tablets. Take with acidic food/drink. Causes hypothyroidism — monitor TFTs. Reduces absorption of rifampin — separate by 8–12 hours.'
        },
        'Rifabutin': {
            class: 'Rifamycin antibiotic / Antitubercular',
            mechanism: 'Binds bacterial RNA polymerase beta-subunit → inhibits transcription. Less potent CYP450 inducer than rifampin. Active against some rifampin-resistant mycobacteria.',
            indications: ['MAC prophylaxis and treatment in HIV (preferred over rifampin — fewer drug interactions)', 'MDR-TB (rifampin-sensitive strains)', 'Used with antiretrovirals (less interaction than rifampin)'],
            sideEffects: ['Orange-brown discolouration of body fluids', 'Uveitis (unique to rifabutin — dose-related)', 'Arthralgia', 'Neutropenia', 'Hepatotoxicity'],
            contraindications: ['Active TB (as monotherapy — resistance)', 'Concurrent strong CYP3A4 inhibitors (increases rifabutin levels → uveitis)'],
            dose: 'MAC prophylaxis: 300 mg orally once daily; if on PIs: reduce to 150 mg every other day',
            mnemonics: 'RifaBUTIN = BUTIN (Button eye) = Uveitis risk unique to this drug',
            notes: 'Preferred over rifampin for HIV/TB co-infection because it is a weaker CYP inducer — better antiretroviral compatibility. Uveitis (painful red eye) is a distinctive adverse effect — stop drug if it occurs. Dose reduce significantly when given with ritonavir-boosted PIs.'
        },
        'Kanamycin': {
            class: 'Aminoglycoside antibiotic / Injectable antitubercular',
            mechanism: 'Binds 30S ribosomal subunit → causes mRNA misreading → bactericidal. Concentration-dependent killing.',
            indications: ['MDR-TB (Group II injectable drug)', 'Gram-negative infections (historical)', 'Bowel decontamination (oral, not absorbed)'],
            sideEffects: ['Ototoxicity (cochlear — hearing loss, mainly high-frequency)', 'Nephrotoxicity', 'Neuromuscular blockade'],
            contraindications: ['Pre-existing hearing loss', 'Renal failure', 'Myasthenia gravis', 'Pregnancy'],
            dose: '15 mg/kg IM/IV once daily (max 1 g/day) for MDR-TB',
            mnemonics: 'KANAmycin = KAN (CAN cause) EAR damage (cochleotoxic)',
            notes: 'Injectable second-line antitubercular. Audiometry mandatory before and during treatment. Cross-resistance with amikacin (same ribosomal binding site). Now largely replaced by bedaquiline and delamanid in newer MDR-TB regimens.'
        },
        'Amikacin': {
            class: 'Semi-synthetic aminoglycoside / Injectable antitubercular',
            mechanism: 'Binds 30S ribosomal subunit; resistant to most aminoglycoside-inactivating enzymes → active against gentamicin/tobramycin-resistant organisms.',
            indications: ['MDR-TB (Group II injectable)', 'Serious gram-negative infections resistant to gentamicin', 'Pseudomonas, Klebsiella, Enterobacter infections', 'Nocardiosis'],
            sideEffects: ['Nephrotoxicity', 'Ototoxicity (cochlear)', 'Neuromuscular blockade'],
            contraindications: ['Myasthenia gravis', 'Renal failure (dose reduce)', 'Pre-existing hearing loss', 'Pregnancy'],
            dose: '15 mg/kg IV/IM once daily; MDR-TB: 15 mg/kg IM once daily',
            mnemonics: 'AMIkacin = AMI = Anti-resistant Microbe Injection (resists inactivating enzymes)',
            notes: 'Broadest-spectrum aminoglycoside — resistant to most aminoglycoside-modifying enzymes. Preferred for gram-negative organisms resistant to gentamicin. Monitor peak and trough levels. Cross-resistance with kanamycin for TB (same rrs mutation).'
        },
        'Capreomycin': {
            class: 'Cyclic polypeptide antibiotic / Injectable antitubercular',
            mechanism: 'Binds 16S rRNA of 30S subunit (and possibly 70S initiation) → inhibits protein synthesis. Mechanism similar to aminoglycosides but structurally distinct.',
            indications: ['MDR-TB (Group II injectable — alternative to kanamycin/amikacin)', 'Used when aminoglycoside resistance/toxicity precludes their use'],
            sideEffects: ['Nephrotoxicity (major)', 'Ototoxicity (vestibular and cochlear)', 'Hypokalemia and hypomagnesemia (renal tubular damage)', 'Electrolyte disturbances', 'Pain at injection site'],
            contraindications: ['Severe renal failure', 'Pre-existing auditory/vestibular dysfunction', 'Pregnancy'],
            dose: '15 mg/kg IM once daily (max 1 g/day)',
            mnemonics: 'CAPReomycin = CAPture electrolytes (K+, Mg2+ wasted by kidneys)',
            notes: 'Distinctive electrolyte wasting — monitor K+, Mg2+, Ca2+ regularly. No cross-resistance with aminoglycosides at molecular level (different binding site) — can use when aminoglycoside-resistant TB. Given IM only. Being phased out by newer MDR-TB regimens.'
        },
        'Dapsone': {
            class: 'Sulfone antibiotic / Antileprotic drug',
            mechanism: 'Inhibits dihydropteroate synthase (same mechanism as sulfonamides) → blocks folate synthesis. Bacteriostatic against M. leprae.',
            indications: ['Leprosy (cornerstone of WHO MDT for all forms)', 'Dermatitis herpetiformis (drug of choice)', 'PCP prophylaxis (alternative to Co-trimoxazole)', 'Malaria prophylaxis (with pyrimethamine — Maloprim)', 'Toxoplasmosis prophylaxis (alternative)'],
            sideEffects: ['Haemolytic anaemia (dose-dependent; severe in G6PD deficiency)', 'Methaemoglobinaemia', 'Peripheral neuropathy', 'Agranulocytosis (rare)', 'Dapsone syndrome (hypersensitivity — fever, rash, hepatitis — within 6 weeks)'],
            contraindications: ['G6PD deficiency (severe haemolysis)', 'Sulfonamide allergy', 'Severe anaemia'],
            dose: 'Leprosy: 100 mg orally once daily; PCP prophylaxis: 100 mg once daily',
            mnemonics: 'DAPSONE = D = Dermatitis herpetiformis + A = Anti-leprosy + P = PCP prophylaxis',
            notes: 'Check G6PD before starting. Dapsone syndrome (weeks 2–6): fever, rash, lymphadenopathy, hepatitis — stop immediately. Drug of choice for dermatitis herpetiformis (gluten-sensitive enteropathy skin manifestation). WHO MDT for leprosy: dapsone + rifampin (PB); dapsone + rifampin + clofazimine (MB).'
        },
        'Clofazimine': {
            class: 'Riminophenazine antibiotic / Antileprotic drug',
            mechanism: 'Binds mycobacterial DNA → inhibits template function. Also has anti-inflammatory properties. Bacteriostatic and slowly bactericidal against M. leprae.',
            indications: ['Leprosy (part of WHO MDT for multibacillary leprosy)', 'MDR-TB (Group C — newer regimens)', 'Erythema nodosum leprosum (ENL — anti-inflammatory effect)'],
            sideEffects: ['Red-brown to black discolouration of skin, conjunctiva, body fluids (reversible but takes years to fade)', 'GI upset (especially with large doses)', 'Ichthyosis and dry skin', 'Crystal deposition in gut (enteropathy with very high doses)'],
            contraindications: ['GI obstruction (crystal deposition risk at high doses)'],
            dose: 'Leprosy: 50 mg daily + 300 mg monthly supervised; MDR-TB: 100 mg daily',
            mnemonics: 'CLOFAzimine = CLOAK (discolouration cloaks the skin in red-brown)',
            notes: 'Skin discolouration can be cosmetically distressing — counsel patients before starting. Discolouration is dose and duration dependent — may take 1–2 years to fade after stopping. Has unique dual role: antibacterial + anti-inflammatory (useful in leprosy reactions).'
        },
        'Cefadroxil': {
            class: 'First-generation oral cephalosporin / Beta-lactam antibiotic',
            mechanism: 'Inhibits PBPs → bactericidal. Similar spectrum to cephalexin but longer half-life allowing twice-daily dosing.',
            indications: ['Skin and soft tissue infections (MSSA, Strep)', 'Pharyngitis and tonsillitis', 'UTI (uncomplicated)', 'Rheumatic fever prophylaxis (alternative)'],
            sideEffects: ['GI upset', 'Hypersensitivity', 'Diarrhoea', 'Positive Coombs test'],
            contraindications: ['Cephalosporin allergy'],
            dose: '500 mg–1 g orally twice daily',
            mnemonics: 'CefADROXil = ADROX(yl) = twice-daily (more convenient than cephalexin)',
            notes: 'Advantage over cephalexin: twice-daily dosing. Comparable efficacy for skin and streptococcal infections. Can be taken with or without food. No MRSA activity.'
        },
        'Cefaclor': {
            class: 'Second-generation oral cephalosporin / Beta-lactam antibiotic',
            mechanism: 'Inhibits PBPs. Extended gram-negative coverage vs 1st-gen — includes H. influenzae (including some beta-lactamase producers).',
            indications: ['Otitis media', 'Sinusitis', 'Pharyngitis', 'Lower RTI', 'UTI', 'Skin infections'],
            sideEffects: ['GI upset', 'Hypersensitivity', 'Serum sickness-like reaction (unique to cefaclor — arthralgia, rash, fever)', 'Diarrhoea'],
            contraindications: ['Cephalosporin allergy'],
            dose: '250–500 mg orally 3 times/day; extended release: 375–500 mg twice daily',
            mnemonics: 'CefACLOR = ACLO(R) = Aches Like serum sickness reaction (unique SE)',
            notes: 'Serum sickness-like reaction (SSLR) is distinctive — arthralgia, rash, fever without true immune complex deposition. More common in children. NOT a true allergy. SSLR resolves on stopping. Cefprozil or cefuroxime axetil preferred if SSLR history.'
        },
        'Cefixime': {
            class: 'Third-generation oral cephalosporin / Beta-lactam antibiotic',
            mechanism: 'Inhibits PBPs. Extended gram-negative spectrum, stable to many beta-lactamases. Poor gram-positive activity.',
            indications: ['Uncomplicated gonorrhoea (alternative to ceftriaxone — oral option)', 'UTI', 'Otitis media', 'Pharyngitis', 'Typhoid fever (oral step-down)'],
            sideEffects: ['GI upset (diarrhoea common)', 'Hypersensitivity', 'Elevated LFTs'],
            contraindications: ['Cephalosporin allergy'],
            dose: '200–400 mg orally once or twice daily; Gonorrhoea: 400 mg single dose',
            mnemonics: 'CefIXIME = FIX (fixes gram-negative) with oral route',
            notes: 'Widely used oral 3rd-gen cephalosporin. Excellent for UTI and respiratory infections. Gonorrhoea: now 400 mg oral (preferred: 500 mg ceftriaxone IM for higher cure rates). Step-down oral therapy for typhoid after IV treatment.'
        },
        'Cefotaxime': {
            class: 'Third-generation parenteral cephalosporin / Beta-lactam antibiotic',
            mechanism: 'Inhibits PBPs. Broad gram-negative coverage including Enterobacteriaceae. Good CSF penetration. Active metabolite (desacetylcefotaxime) provides additional antibacterial activity.',
            indications: ['Bacterial meningitis', 'Neonatal sepsis (drug of choice)', 'CAP (hospitalised)', 'Intra-abdominal infections', 'Gonococcal infections', 'Typhoid fever'],
            sideEffects: ['GI upset', 'Hypersensitivity', 'Superinfection', 'Injection site reactions'],
            contraindications: ['Cephalosporin allergy', 'Dose reduction in renal failure'],
            dose: '1–2 g IV every 6–8 hours; Meningitis: 2 g every 4–6 hours; Neonates: 50 mg/kg/day',
            mnemonics: 'CefOTAXIME = OTAX = Optimal for neonaTAl sepsis and meningitis',
            notes: 'Drug of choice for neonatal meningitis and sepsis. Active desacetyl metabolite adds to spectrum. Must be dosed every 6–8 hours (shorter half-life than ceftriaxone). No biliary sludge issue unlike ceftriaxone.'
        },
        'Cefoperazone': {
            class: 'Third-generation anti-pseudomonal cephalosporin / Beta-lactam antibiotic',
            mechanism: 'Inhibits PBPs. Extended spectrum including Pseudomonas. Excreted primarily in bile — dose adjustment in hepatic (not renal) failure.',
            indications: ['Pseudomonas infections', 'Intra-abdominal infections (biliary — high biliary levels)', 'Hospital-acquired pneumonia'],
            sideEffects: ['Bleeding tendency (inhibits vitamin K-dependent clotting factors — disulfiram-like reaction with alcohol)', 'GI upset', 'Hypersensitivity', 'Diarrhoea (biliary excretion disrupts gut flora)'],
            contraindications: ['Cephalosporin allergy', 'Alcohol use (disulfiram reaction)', 'Biliary obstruction (dose adjustment)'],
            dose: '1–2 g IV every 8–12 hours; severe: 2–4 g every 8 hours',
            mnemonics: 'CefOPERAzone = OPERAting theatre (surgical) + anti-Pseudomonas + Alcohol reaction',
            notes: 'Contains methylthiotetrazole (MTT) side chain — causes disulfiram-like reaction with alcohol and inhibits vitamin K-dependent clotting. Monitor PT/INR. High biliary concentrations — useful for biliary tract infections. Primarily hepatic excretion — use in renal failure without dose reduction.'
        },
        'Cefpirome': {
            class: 'Fourth-generation cephalosporin / Beta-lactam antibiotic',
            mechanism: 'Inhibits PBPs. Broad spectrum: gram-negative including Pseudomonas + good gram-positive coverage + AmpC stability.',
            indications: ['Hospital-acquired infections', 'Febrile neutropenia', 'Serious gram-negative infections'],
            sideEffects: ['GI upset', 'Hypersensitivity', 'Neurotoxicity (high doses in renal failure)'],
            contraindications: ['Cephalosporin allergy', 'Dose reduction in renal failure'],
            dose: '1–2 g IV every 12 hours',
            mnemonics: 'CefPIROME = PIROMEthean (4th gen, broad spectrum fire power)',
            notes: 'Similar to cefepime but less widely available. Fourth-generation cephalosporins are preferred over 3rd-gen for hospital-acquired infections due to better gram-positive and AmpC stability.'
        },
        'Neomycin': {
            class: 'Aminoglycoside antibiotic (topical/oral)',
            mechanism: 'Binds 30S ribosomal subunit → inhibits protein synthesis. Too toxic for systemic use — used only topically or orally (not absorbed).',
            indications: ['Hepatic encephalopathy (oral — reduces ammonia-producing gut bacteria)', 'Bowel preparation before surgery (oral)', 'Topical skin infections (in combination preparations)', 'Ophthalmic infections (topical)'],
            sideEffects: ['Contact dermatitis (very common with topical use)', 'Malabsorption (oral — high doses)', 'Ototoxicity and nephrotoxicity (if absorbed — small bowel disease)', 'Neuromuscular blockade'],
            contraindications: ['Systemic use (too toxic)', 'Inflammatory bowel disease (increased absorption → toxicity)', 'Renal failure', 'Myasthenia gravis'],
            dose: 'Hepatic encephalopathy: 1–2 g orally every 6 hours (short-term); Topical: 0.5% cream/ointment',
            mnemonics: 'NEOmycin = NOT for systemic use (too NEOphyte-level dangerous systemically)',
            notes: 'Never give systemically — severe ototoxicity and nephrotoxicity. Oral use is safe in normal bowel (not absorbed). Most common cause of contact allergy in topical antibiotic preparations. Largely replaced by lactulose/rifaximin for hepatic encephalopathy.'
        },
        'Netilmicin': {
            class: 'Semi-synthetic aminoglycoside antibiotic',
            mechanism: 'Binds 30S ribosomal subunit → inhibits protein synthesis. Resistant to several aminoglycoside-inactivating enzymes.',
            indications: ['Gram-negative infections resistant to gentamicin (some)', 'UTI, septicaemia, RTI (gram-negative)', 'Historical use — largely replaced by amikacin'],
            sideEffects: ['Nephrotoxicity (less than gentamicin in some studies)', 'Ototoxicity (less cochleotoxic)', 'Neuromuscular blockade'],
            contraindications: ['Myasthenia gravis', 'Renal failure', 'Pregnancy'],
            dose: '4–6 mg/kg/day IV/IM in divided doses',
            mnemonics: 'NETilmicin = NET (catches some gentamicin-resistant bugs)',
            notes: 'Claimed to have less nephrotoxicity and ototoxicity than gentamicin — disputed in literature. Not widely available. Largely replaced by amikacin for resistant gram-negative infections.'
        },
        'Thiamphenicol': {
            class: 'Chloramphenicol analogue / Broad-spectrum bacteriostatic antibiotic',
            mechanism: 'Same as chloramphenicol — binds 50S ribosomal subunit → blocks peptide bond formation. Bacteriostatic.',
            indications: ['Alternative to chloramphenicol in some countries', 'Gonorrhoea (historical)', 'Typhoid', 'RTIs, UTIs'],
            sideEffects: ['Bone marrow suppression (reversible — unlike chloramphenicol)', 'GI upset', 'Peripheral neuropathy'],
            contraindications: ['Pregnancy', 'Neonates', 'Severe renal failure'],
            dose: '750 mg–1.5 g orally/IM daily in divided doses',
            mnemonics: 'THIAMphenicol = THIA = THIAzol group prevents aplastic anaemia (reversible only)',
            notes: 'Unlike chloramphenicol, aplastic anaemia has NOT been reported — bone marrow suppression is reversible and dose-dependent. Used in some European and Asian countries. Widely used for gonorrhoea and respiratory infections in some regions.'
        },
        'Bacitracin': {
            class: 'Polypeptide antibiotic (topical)',
            mechanism: 'Inhibits bacterial cell wall synthesis by blocking lipid pyrophosphate dephosphorylation → prevents peptidoglycan precursor recycling. Bactericidal against gram-positive bacteria.',
            indications: ['Minor skin infections (topical)', 'Eye infections (topical)', 'Bowel decontamination (oral — not absorbed)', 'Prevention of skin wound infections'],
            sideEffects: ['Contact dermatitis (with topical use)', 'Severe nephrotoxicity (with systemic use — reason it is only used topically)', 'Neuromuscular blockade (systemic)'],
            contraindications: ['Systemic use (nephrotoxic)', 'Known hypersensitivity'],
            dose: 'Topical: 500 units/g ointment applied 1–3 times daily',
            mnemonics: 'BACItracin = BACK on skin only (topical) — too nephrotoxic for systemic',
            notes: 'Systemic use is abandoned due to severe nephrotoxicity. Topical bacitracin (often in combination with neomycin + polymyxin B = Neosporin/triple antibiotic) is widely used for minor skin wounds. Gram-positive spectrum only.'
        },
        'Tigecycline': {
            class: 'Glycylcycline / Modified tetracycline antibiotic',
            mechanism: 'Binds 30S ribosomal subunit — same site as tetracyclines but with 5x higher affinity. Overcomes tetracycline resistance mechanisms (efflux pumps and ribosomal protection).',
            indications: ['Complicated skin and soft tissue infections (MRSA, VRE)', 'Complicated intra-abdominal infections', 'CAP (non-ICU)', 'MDR gram-negative infections (last resort — off-label)'],
            sideEffects: ['GI upset (severe nausea and vomiting — major limitation)', 'Increased all-cause mortality (vs comparators in clinical trials — FDA black box warning)', 'Hepatotoxicity', 'Photosensitivity', 'Pancreatitis'],
            contraindications: ['Pregnancy (fetal harm — like tetracyclines)', 'Children <8 years', 'Avoid in ventilator-associated pneumonia (higher mortality shown)'],
            dose: '100 mg IV loading dose, then 50 mg IV every 12 hours',
            mnemonics: 'TIGEcycline = TIGER = Tetracycline that Ignores Gram-negative resistance Efflux',
            notes: 'FDA black box warning: increased mortality compared to other antibiotics — reserve for infections with no alternatives. Does NOT cover Pseudomonas. Achieves very low serum levels (high tissue distribution) — not suitable for bloodstream infections. Nausea is major clinical problem.'
        },
        'Fosfomycin': {
            class: 'Phosphonic acid antibiotic',
            mechanism: 'Inhibits MurA (UDP-N-acetylglucosamine-3-enolpyruvyl transferase) → blocks first step of peptidoglycan synthesis. Bactericidal. Unique mechanism — no cross-resistance.',
            indications: ['Uncomplicated UTI in women (single 3 g oral dose)', 'ESBL-producing E. coli UTI', 'MRSA infections (IV — off-label combination)', 'MDR gram-negative infections (IV, combination)'],
            sideEffects: ['GI upset (diarrhoea, nausea)', 'Headache', 'Vaginal candidiasis', 'High sodium content (IV — caution in CHF/hypertension)'],
            contraindications: ['Severe renal failure (oral form)', 'Sodium-restricted diet (IV form)'],
            dose: 'Uncomplicated UTI: 3 g oral granules as single dose; IV: 12–24 g/day in divided doses',
            mnemonics: 'FOSFOmycin = FOSS (fossil) old drug, new use for resistant UTI — single DOSE',
            notes: 'Single 3 g oral dose for uncomplicated UTI — excellent compliance. Useful for ESBL-producing E. coli UTI. IV form used for MDR infections in combination. Unique mechanism means no cross-resistance with other classes. Dissolve granules in water before taking.'
        },
        'Roxithromycin': {
            class: 'Semi-synthetic macrolide antibiotic',
            mechanism: 'Binds 50S ribosomal subunit → inhibits protein synthesis. Improved acid stability and oral bioavailability compared to erythromycin.',
            indications: ['RTIs (CAP, bronchitis, sinusitis)', 'Skin and soft tissue infections', 'Atypical pneumonias', 'STIs (Chlamydia)'],
            sideEffects: ['GI upset (less than erythromycin)', 'QT prolongation (less than erythromycin)', 'Hepatotoxicity', 'Drug interactions (moderate CYP3A4 inhibitor)'],
            contraindications: ['Macrolide allergy', 'QT prolongation', 'Severe hepatic disease'],
            dose: '150 mg orally twice daily or 300 mg once daily',
            mnemonics: 'ROXIthromycin = ROXI = ROCKS at acid stability (better than erythromycin)',
            notes: 'Better acid stability and oral bioavailability than erythromycin. Fewer GI side effects. Widely used in Europe and Asia. Not available in the US. Moderate CYP3A4 inhibitor — fewer drug interactions than clarithromycin.'
        },
        'Telithromycin': {
            class: 'Ketolide antibiotic (modified macrolide)',
            mechanism: 'Binds 50S ribosomal subunit at two sites → overcomes macrolide resistance. Active against macrolide-resistant streptococci.',
            indications: ['CAP (macrolide-resistant strains)', 'Acute exacerbation of chronic bronchitis', 'Acute sinusitis'],
            sideEffects: ['Hepatotoxicity (severe — rare but potentially fatal; black box warning)', 'Visual disturbances (blurred vision, difficulty focussing)', 'QT prolongation', 'Diarrhoea', 'Nausea', 'Worsening of myasthenia gravis'],
            contraindications: ['Hepatic disease', 'Myasthenia gravis (can be fatal — black box warning)', 'QT prolongation', 'Concurrent CYP3A4 inducers'],
            dose: '800 mg orally once daily for 5–10 days',
            mnemonics: 'TELIthromycin = TELI = TELl your doctor if you have liver or eye problems',
            notes: 'Black box warnings: (1) Fatal hepatotoxicity — do not use if liver disease; (2) Contraindicated in myasthenia gravis — can cause acute respiratory failure. FDA severely restricted its use. Visual disturbances can impair driving — unique adverse effect. Largely abandoned due to safety profile.'
        },
        'Lincomycin': {
            class: 'Lincosamide antibiotic (natural)',
            mechanism: 'Binds 50S ribosomal subunit → inhibits translocation. Same mechanism and cross-resistance as clindamycin. Bacteriostatic.',
            indications: ['Gram-positive infections (penicillin-allergic patients)', 'Anaerobic infections', 'Bone and joint infections (historical — replaced by clindamycin)'],
            sideEffects: ['GI upset', 'C. difficile colitis (same risk as clindamycin)', 'Hypersensitivity', 'Hepatotoxicity'],
            contraindications: ['History of C. difficile colitis', 'Hepatic disease'],
            dose: '500 mg orally 3 times/day; 600 mg IM/IV every 8–12 hours',
            mnemonics: 'LINCOmycin = LINCO = LINKed to C. diff (parent of clindamycin)',
            notes: 'Natural parent compound of clindamycin. Largely replaced by clindamycin (better bioavailability, less GI upset). Same spectrum, cross-resistance, and C. diff risk as clindamycin. Rarely used today.'
        },
        'Tedizolid': {
            class: 'Second-generation oxazolidinone antibiotic',
            mechanism: 'Binds 23S rRNA of 50S subunit → inhibits translation initiation. More potent than linezolid; active against some linezolid-resistant strains.',
            indications: ['Acute bacterial skin and skin structure infections (ABSSSI) — MRSA, VRE', 'Alternative to linezolid with better tolerability'],
            sideEffects: ['Thrombocytopenia (less than linezolid)', 'Nausea', 'Headache', 'Diarrhoea', 'Peripheral neuropathy (less than linezolid — shorter courses)'],
            contraindications: ['Concurrent serotonergic drugs (serotonin syndrome risk)', 'Immunosuppressed patients (neutropenia — caution in clinical trials)'],
            dose: '200 mg orally/IV once daily for 6 days',
            mnemonics: 'TEDIzolid = TEDIOUS (once daily 6 days = less tedious than linezolid)',
            notes: 'Advantages over linezolid: once-daily dosing, 6-day course, less bone marrow toxicity. Same mechanism — reserve for resistant gram-positive infections. More expensive than linezolid. Less clinical experience than linezolid.'
        },
        'Telavancin': {
            class: 'Lipoglycopeptide antibiotic (semi-synthetic vancomycin derivative)',
            mechanism: 'Dual mechanism: (1) Binds D-Ala-D-Ala → inhibits cell wall synthesis; (2) Disrupts bacterial membrane potential. Rapidly bactericidal.',
            indications: ['Hospital-acquired and ventilator-associated bacterial pneumonia (HABP/VABP) — MRSA', 'Complicated skin and soft tissue infections (MRSA)'],
            sideEffects: ['Nephrotoxicity (significant — FDA black box warning)', 'QT prolongation', 'Red Man syndrome', 'Foetal harm (embryofetal toxicity — black box warning)', 'Interference with coagulation tests (laboratory artefact)'],
            contraindications: ['Pregnancy (embryofetal toxicity)', 'Renal failure (accumulates)', 'Concurrent nephrotoxins', 'QT-prolonging drugs'],
            dose: '10 mg/kg IV once daily for 7–21 days',
            mnemonics: 'TELAvancin = TEL (telephone vancomycin — upgraded version with dual action)',
            notes: 'FDA black box warnings: nephrotoxicity and embryofetal toxicity. Interferes with INR, PT, aPTT assays — collect samples before dose. Once-daily dosing advantage. Reserved for serious MRSA infections when other options fail.'
        },
        'Dalbavancin': {
            class: 'Lipoglycopeptide antibiotic (long-acting)',
            mechanism: 'Binds D-Ala-D-Ala of peptidoglycan → inhibits cell wall synthesis. Long half-life (346 hours) allows weekly dosing.',
            indications: ['Acute bacterial skin and skin structure infections (ABSSSI) — MRSA, streptococci', 'Allows outpatient/single-dose management of serious gram-positive infections'],
            sideEffects: ['Nausea', 'Diarrhoea', 'Headache', 'Hypersensitivity', 'Flushing'],
            contraindications: ['Glycopeptide allergy', 'Severe hepatic disease'],
            dose: '1500 mg IV single dose OR 1000 mg IV day 1 + 500 mg IV day 8',
            mnemonics: 'DALBAvancin = DALBA = DAys Less Battles with Antibiotic dosing (weekly)',
            notes: 'Game-changing pharmacokinetics — single or two-dose regimen treats 2-week course. Enables outpatient parenteral therapy, reduces hospital stay. No therapeutic drug monitoring needed. Only for gram-positive skin infections — no gram-negative activity.'
        },
        'Oritavancin': {
            class: 'Lipoglycopeptide antibiotic (single-dose)',
            mechanism: 'Triple mechanism: (1) Inhibits cell wall synthesis (D-Ala-D-Ala binding); (2) Disrupts membrane integrity; (3) Inhibits transglycosylation. Bactericidal.',
            indications: ['ABSSSI due to MRSA and other gram-positive organisms (single-dose treatment)'],
            sideEffects: ['Infusion reactions', 'Headache', 'Nausea', 'Limb and chest pain', 'Interference with coagulation tests (up to 120 hours post-dose)'],
            contraindications: ['Concurrent unfractionated heparin (interaction with aPTT assay for 120 hours)', 'Glycopeptide allergy'],
            dose: '1200 mg IV single dose over 3 hours',
            mnemonics: 'ORITAvancin = ONE shot (single dose) ORITA-cle for MRSA skin',
            notes: 'Single-dose treatment for ABSSSI — revolutionary convenience. Interferes with coagulation tests (PT, aPTT, INR) for up to 120 hours — document and inform lab. Cannot use unfractionated heparin for 120 hours after dose (use LMWH instead). Extremely long half-life (245 hours).'
        },
        'Ertapenem': {
            class: 'Carbapenem / Beta-lactam antibiotic (once-daily)',
            mechanism: 'Inhibits PBPs → cell wall synthesis inhibition. Broad spectrum including ESBL producers but NO Pseudomonas or Acinetobacter activity.',
            indications: ['Community-acquired and healthcare-associated infections (ESBL organisms)', 'Complicated UTI and pyelonephritis', 'Complicated intra-abdominal infections', 'Complicated skin and soft tissue infections', 'Community-acquired pneumonia', 'Diabetic foot infections', 'Surgical prophylaxis (colorectal)'],
            sideEffects: ['GI upset', 'Diarrhoea', 'Hypersensitivity', 'Seizures (less than imipenem)'],
            contraindications: ['Penicillin anaphylaxis (caution)', 'Lidocaine allergy (IM formulation contains lidocaine)'],
            dose: '1 g IV/IM once daily',
            mnemonics: 'ERTApenem = ERTA = Every-day (once daily) but no-Pseudomonas',
            notes: 'Key distinction: NO Pseudomonas/Acinetobacter activity — do not use for nosocomial infections where these are suspected. Once-daily dosing allows outpatient IV therapy. IM formulation available (with lidocaine diluent — check lidocaine allergy). Good for ESBL-producing Enterobacteriaceae in community/HCAI.'
        },
        'Doripenem': {
            class: 'Carbapenem / Beta-lactam antibiotic',
            mechanism: 'Inhibits PBPs → cell wall synthesis inhibition. Broad spectrum including Pseudomonas. Lower epileptogenic potential than imipenem.',
            indications: ['Hospital-acquired pneumonia (Pseudomonas coverage)', 'Complicated intra-abdominal infections', 'Complicated UTI'],
            sideEffects: ['GI upset', 'Headache', 'Hypersensitivity', 'Seizures (less than imipenem)'],
            contraindications: ['Penicillin anaphylaxis (caution)', 'Severe renal failure (dose reduction)'],
            dose: '500 mg IV every 8 hours (4-hour extended infusion for resistant organisms)',
            mnemonics: 'DORIpenem = DORI = DOes the Resistant Infections (Pseudomonas)',
            notes: 'Similar to meropenem in spectrum and tolerability. Extended infusion (4 hours) recommended for resistant Pseudomonas. Less commonly used than meropenem due to limited additional benefits. Do not use valproic acid concurrently (carbapenem reduces valproate levels → seizure risk).'
        },
        'Spectinomycin': {
            class: 'Aminocyclitol antibiotic (structurally related to aminoglycosides)',
            mechanism: 'Binds 16S rRNA of 30S ribosomal subunit → inhibits translocation but NOT mRNA misreading (unlike aminoglycosides). Bacteriostatic.',
            indications: ['Gonorrhoea (alternative when ceftriaxone cannot be used)', 'Disseminated gonococcal infection'],
            sideEffects: ['Injection site pain', 'Nausea', 'Dizziness', 'Urticaria', 'Fever'],
            contraindications: ['Known hypersensitivity'],
            dose: '2 g IM single dose; disseminated: 2 g IM twice daily for 3 days',
            mnemonics: 'SPECTinomycin = SPECific for gonorrhoea (when other options fail)',
            notes: 'Not an aminoglycoside — structurally an aminocyclitol. No ototoxicity or nephrotoxicity. Reserved for gonorrhoea when cephalosporins or fluoroquinolones are contraindicated. Poor activity against Treponema pallidum — cannot treat concurrent syphilis. Limited availability in many countries.'
        },
        'Methenamine': {
            class: 'Urinary antiseptic / Formaldehyde precursor',
            mechanism: 'Hydrolysed to formaldehyde and ammonia in acidic urine (pH <5.5) → formaldehyde denatures bacterial proteins non-selectively. No systemic antibacterial activity.',
            indications: ['Recurrent UTI prophylaxis (long-term)', 'Used with urinary acidifiers (ascorbic acid, ammonium chloride) to ensure pH <5.5'],
            sideEffects: ['GI irritation (nausea)', 'Bladder irritation (haematuria, dysuria)', 'Rash', 'Elevated LFTs (prolonged use)'],
            contraindications: ['Renal failure (ammonia accumulation)', 'Hepatic failure (ammonia metabolism impaired)', 'Concurrent sulfonamides (precipitates in urine)', 'Indwelling urinary catheter', 'Metabolic acidosis'],
            dose: 'Methenamine hippurate: 1 g orally twice daily',
            mnemonics: 'METHEnamine = METHANE (formaldehyde precursor) + acidic urine needed',
            notes: 'No antimicrobial resistance develops (formaldehyde kills by protein denaturation). Requires acid urine (pH <5.5) — may need acidifying agent. Avoid alkalinising agents (bicarbonate, citrate). Useful for long-term UTI prophylaxis in patients who cannot tolerate antibiotics.'
        },
        'Nitrofurazone': {
            class: 'Nitrofuran antibiotic (topical)',
            mechanism: 'Reduced by bacterial nitroreductases to reactive intermediates → disrupts multiple metabolic pathways. Broad-spectrum topical antimicrobial.',
            indications: ['Topical treatment of wounds and burns (bacteriostatic/bactericidal)', 'Skin grafts', 'Second-degree burns'],
            sideEffects: ['Contact dermatitis (allergic sensitisation)', 'Local irritation', 'Rarely: blood dyscrasias with systemic absorption from large wounds'],
            contraindications: ['Renal failure (if significant systemic absorption)', 'G6PD deficiency (with large surface area application)', 'Hypersensitivity to nitrofurans'],
            dose: '0.2% cream, ointment or solution applied to affected area once daily',
            mnemonics: 'NitroFURAzone = FUR(nace) = burns management (topical)',
            notes: 'Topical use only. Contact sensitisation is common — can cause allergic dermatitis on repeated exposure. Less used now due to concerns about mutagenicity in animal studies. Some countries have withdrawn it.'
        },

        // ── BATCH 2: ANTIBACTERIAL DRUGS (51–100) ───────────────────
        'Benzyl penicillin (Penicillin G)': {
            class: 'Natural penicillin / Beta-lactam antibiotic',
            mechanism: 'Inhibits bacterial cell wall synthesis by binding to penicillin-binding proteins (PBPs), blocking transpeptidation of peptidoglycan. Bactericidal.',
            indications: ['Streptococcal infections (pharyngitis, pneumonia, endocarditis)', 'Meningococcal meningitis', 'Syphilis (drug of choice)', 'Gas gangrene (Clostridium)', 'Actinomycosis', 'Diphtheria', 'Leptospirosis'],
            sideEffects: ['Hypersensitivity reactions (rash, urticaria, anaphylaxis)', 'Jarisch-Herxheimer reaction (in syphilis)', 'Neurotoxicity at high doses (seizures)', 'Electrolyte imbalance (K+ load with high IV doses)'],
            contraindications: ['Penicillin allergy', 'History of anaphylaxis to beta-lactams'],
            dose: 'IM/IV: 0.6–2.4 MU every 4–6 hours; Syphilis: 2.4 MU IM weekly x3',
            mnemonics: 'Pen G = Gold standard for Gram+ cocci and spirochetes',
            notes: 'Acid labile — destroyed by gastric acid, so given parenterally. Drug of choice for syphilis, meningococcal meningitis, and Group A Strep. Cross-allergenicity with other penicillins and partial cross with cephalosporins.'
        },
        'Phenoxymethyl penicillin (Penicillin V)': {
            class: 'Acid-resistant natural penicillin / Beta-lactam antibiotic',
            mechanism: 'Same as Penicillin G — inhibits PBPs, blocks peptidoglycan cross-linking. Bactericidal. Acid stable due to phenoxymethyl side chain.',
            indications: ['Streptococcal pharyngitis', 'Rheumatic fever prophylaxis', 'Pneumococcal prophylaxis in asplenia', 'Mild skin infections'],
            sideEffects: ['GI upset (nausea, diarrhoea)', 'Hypersensitivity reactions', 'Oral candidiasis with prolonged use'],
            contraindications: ['Penicillin allergy'],
            dose: '250–500 mg orally every 6 hours; Rheumatic fever prophylaxis: 250 mg twice daily',
            mnemonics: 'Pen V = Oral Penicillin (V = oral, Ventral route)',
            notes: 'Oral form of penicillin. Narrower spectrum than ampicillin. Preferred for rheumatic fever prophylaxis and mild streptococcal infections. Less active than Pen G against gram-negative organisms.'
        },
        'Methicillin': {
            class: 'Penicillinase-resistant penicillin / Beta-lactam antibiotic',
            mechanism: 'Inhibits PBPs like other penicillins. Bulky side chain provides steric protection against beta-lactamase. Active against S. aureus.',
            indications: ['Historical — S. aureus infections (now replaced by flucloxacillin/oxacillin)', 'Methicillin-sensitive S. aureus (MSSA) — prototype drug for this group'],
            sideEffects: ['Interstitial nephritis (major toxicity — class effect)', 'Hypersensitivity', 'Bone marrow suppression'],
            contraindications: ['Penicillin allergy', 'Renal impairment'],
            dose: 'Withdrawn from clinical use — historical reference only',
            mnemonics: 'Methicillin = MRSA is Methicillin-Resistant S. Aureus (defines resistance)',
            notes: 'No longer used clinically due to nephrotoxicity. Historically significant as it defined MRSA (Methicillin-Resistant Staphylococcus aureus). Replaced by flucloxacillin and oxacillin.'
        },
        'Cloxacillin': {
            class: 'Penicillinase-resistant penicillin / Beta-lactam antibiotic',
            mechanism: 'Inhibits PBPs; resistant to staphylococcal beta-lactamase. Bactericidal against MSSA.',
            indications: ['MSSA infections (skin, soft tissue, bone, joint)', 'Staphylococcal endocarditis (MSSA)', 'Impetigo', 'Cellulitis'],
            sideEffects: ['GI upset', 'Hypersensitivity', 'Hepatotoxicity (elevated LFTs)', 'Cholestatic jaundice'],
            contraindications: ['Penicillin allergy'],
            dose: '250–500 mg orally every 6 hours (fasting); 0.25–1 g IV every 6 hours',
            mnemonics: 'Clox = CLOse the beta-lactamase door for Staph',
            notes: 'Must be taken on empty stomach (food reduces absorption). Drug of choice for MSSA infections in many countries. Not active against MRSA. Hepatotoxicity is a class concern — monitor LFTs.'
        },
        'Dicloxacillin': {
            class: 'Penicillinase-resistant penicillin / Beta-lactam antibiotic',
            mechanism: 'Inhibits PBPs; resists staphylococcal beta-lactamase. More acid-stable and better oral bioavailability than cloxacillin.',
            indications: ['MSSA skin and soft tissue infections', 'Staphylococcal osteomyelitis', 'Septic arthritis (MSSA)'],
            sideEffects: ['GI intolerance', 'Hypersensitivity', 'Hepatotoxicity'],
            contraindications: ['Penicillin allergy'],
            dose: '125–500 mg orally every 6 hours on empty stomach',
            mnemonics: 'Di-clox = Double-substituted cloxacillin = better oral absorption',
            notes: 'Better oral bioavailability than cloxacillin. Used mainly for outpatient MSSA infections. Like all penicillinase-resistant penicillins, inactive against MRSA and gram-negative organisms.'
        },
        'Ampicillin': {
            class: 'Aminopenicillin / Beta-lactam antibiotic (broad-spectrum penicillin)',
            mechanism: 'Inhibits PBPs; extended spectrum covers gram-negative rods (H. influenzae, E. coli, Listeria). Destroyed by beta-lactamases.',
            indications: ['Listeria meningitis (drug of choice)', 'Enterococcal infections', 'UTIs (E. coli — if sensitive)', 'Typhoid fever', 'Otitis media', 'Sinusitis', 'IV route for serious infections'],
            sideEffects: ['Ampicillin rash (maculopapular — NOT allergy, especially in EBV/CLL)', 'GI upset', 'Diarrhoea', 'Hypersensitivity', 'Pseudomembranous colitis'],
            contraindications: ['Penicillin allergy', 'Infectious mononucleosis (guaranteed rash)'],
            dose: '250–500 mg orally 4 times/day; IV: 1–2 g every 4–6 hours',
            mnemonics: 'AMPicillin = AMPlified spectrum (gram+ AND gram-)',
            notes: 'Ampicillin rash in EBV (mono) is immune-mediated, not true allergy. Drug of choice for Listeria monocytogenes (unique among penicillins). Often combined with sulbactam (Unasyn) to overcome beta-lactamase resistance.'
        },
        'Amoxicillin': {
            class: 'Aminopenicillin / Beta-lactam antibiotic',
            mechanism: 'Inhibits PBPs; broader spectrum than penicillin V. Better oral absorption than ampicillin (food does not affect absorption).',
            indications: ['Streptococcal pharyngitis', 'Otitis media', 'Sinusitis', 'Community-acquired pneumonia (mild)', 'H. pylori eradication (in triple therapy)', 'Lyme disease (early)', 'Dental procedures (endocarditis prophylaxis)'],
            sideEffects: ['GI upset', 'Diarrhoea', 'Maculopapular rash', 'Hypersensitivity', 'Oral candidiasis'],
            contraindications: ['Penicillin allergy', 'Infectious mononucleosis'],
            dose: '250–500 mg orally 3 times/day; H. pylori: 1 g twice daily (with PPI + clarithromycin)',
            mnemonics: 'AMOXicillin = AMOS loves oral route (better bioavailability than ampicillin)',
            notes: 'Most commonly prescribed antibiotic worldwide. Better GI absorption than ampicillin — can be taken with food. Combined with clavulanic acid (Co-amoxiclav/Augmentin) for beta-lactamase-producing organisms.'
        },
        'Piperacillin': {
            class: 'Ureidopenicillin / Extended-spectrum penicillin',
            mechanism: 'Inhibits PBPs with extended spectrum including Pseudomonas aeruginosa. Synergistic with aminoglycosides against Pseudomonas.',
            indications: ['Pseudomonas infections (combined with tazobactam)', 'Hospital-acquired pneumonia', 'Intra-abdominal infections', 'Severe UTI', 'Febrile neutropenia (empirical)'],
            sideEffects: ['Hypersensitivity', 'GI upset', 'Hypokalemia (large doses)', 'Bleeding tendency (platelet dysfunction)', 'Neurotoxicity (high doses)'],
            contraindications: ['Penicillin allergy'],
            dose: 'Usually as piperacillin-tazobactam: 4.5 g IV every 6–8 hours',
            mnemonics: 'PIPEracillin = PIPES through Pseudomonas',
            notes: 'Almost always used as piperacillin-tazobactam (Tazocin/Zosyn). Beta-lactamase labile alone — tazobactam provides protection. First-line empirical therapy for hospital-acquired and nosocomial infections.'
        },
        'Clavulanic acid': {
            class: 'Beta-lactamase inhibitor (suicide inhibitor)',
            mechanism: 'Irreversibly inhibits beta-lactamases produced by resistant bacteria. No intrinsic antibacterial activity — used only in combination to protect beta-lactam partners.',
            indications: ['Combined with amoxicillin (Co-amoxiclav) for beta-lactamase-producing H. influenzae, E. coli, S. aureus', 'Animal bites', 'Sinusitis, otitis media (resistant strains)', 'Community-acquired pneumonia'],
            sideEffects: ['GI upset (nausea, diarrhoea — common)', 'Cholestatic jaundice (clavulanate component)', 'Hepatotoxicity'],
            contraindications: ['Penicillin allergy', 'History of jaundice with co-amoxiclav'],
            dose: 'As co-amoxiclav: 625 mg (500/125) orally 3 times/day; 1.2 g (1000/200) IV every 8 hours',
            mnemonics: 'Clavulanate = CLAVe (key) that unlocks beta-lactamase resistance',
            notes: 'Suicide inhibitor — binds irreversibly to beta-lactamase, sacrificing itself to protect the antibiotic. Combined preparations: Augmentin (amoxicillin + clavulanate), Timentin (ticarcillin + clavulanate). Clavulanate causes most of the GI side effects.'
        },
        'Sulbactam': {
            class: 'Beta-lactamase inhibitor',
            mechanism: 'Irreversible inhibitor of beta-lactamases. Also has intrinsic activity against Acinetobacter baumannii (unique among BLIs).',
            indications: ['Combined with ampicillin (Unasyn) for mixed infections', 'Acinetobacter baumannii infections (high-dose sulbactam)', 'Intra-abdominal infections', 'Gynaecological infections'],
            sideEffects: ['GI upset', 'Injection site reactions', 'Hypersensitivity'],
            contraindications: ['Penicillin allergy'],
            dose: 'As ampicillin-sulbactam: 1.5–3 g IV every 6 hours',
            mnemonics: 'SULbactam = SUL (soul) of Acinetobacter therapy',
            notes: 'Unique among beta-lactamase inhibitors for intrinsic activity against Acinetobacter. High-dose sulbactam (9–12 g/day) used for MDR Acinetobacter. Combined as Unasyn (ampicillin-sulbactam).'
        },
        'Tazobactam': {
            class: 'Beta-lactamase inhibitor (triazolylmethyl penicillanic acid)',
            mechanism: 'Irreversible inhibitor of extended-spectrum beta-lactamases (ESBLs) and AmpC. Most potent BLI against ESBLs.',
            indications: ['Combined with piperacillin (Tazocin/Zosyn) for nosocomial infections', 'Febrile neutropenia (empirical)', 'Hospital-acquired pneumonia', 'Complicated intra-abdominal infections', 'ESBL-producing Enterobacteriaceae'],
            sideEffects: ['GI upset', 'Hypersensitivity', 'Neurotoxicity at high doses'],
            contraindications: ['Penicillin allergy'],
            dose: 'As piperacillin-tazobactam: 4.5 g IV every 6–8 hours (extended infusion over 4 hours for serious infections)',
            mnemonics: 'TAZObactam = TAZes the ESBLs',
            notes: 'Most potent beta-lactamase inhibitor. Piperacillin-tazobactam is the gold standard empirical therapy for hospitalised patients with sepsis. Extended 4-hour infusion improves PK/PD target attainment.'
        },
        'Sulfadiazine': {
            class: 'Short-acting sulfonamide / Antibacterial',
            mechanism: 'Competitive inhibitor of dihydropteroate synthase — blocks folate synthesis in bacteria by competing with PABA. Bacteriostatic.',
            indications: ['Toxoplasmosis (with pyrimethamine — drug of choice)', 'Nocardiosis', 'Rheumatic fever prophylaxis (if penicillin allergic)', 'Burns (silver sulfadiazine topical form)'],
            sideEffects: ['Crystalluria and renal stones (drink plenty of water)', 'Hypersensitivity (Stevens-Johnson syndrome)', 'Haemolytic anaemia (G6PD deficiency)', 'Kernicterus (neonates)', 'Bone marrow suppression'],
            contraindications: ['G6PD deficiency', 'Neonates and late pregnancy', 'Severe renal/hepatic impairment', 'Sulfonamide allergy'],
            dose: 'Toxoplasmosis: 1–1.5 g orally 4 times/day (with pyrimethamine + leucovorin)',
            mnemonics: 'Sulfa-DIAZINE = Di (2) letters from DIAZ = drug for Toxo with pyrimethamine',
            notes: 'Drug of choice for toxoplasmosis when combined with pyrimethamine. Leucovorin (folinic acid) given concurrently to prevent bone marrow toxicity. Adequate hydration essential to prevent crystalluria.'
        },
        'Sulfamethoxazole': {
            class: 'Intermediate-acting sulfonamide / Antibacterial',
            mechanism: 'Inhibits dihydropteroate synthase. Almost always combined with trimethoprim (Co-trimoxazole/TMP-SMX) for synergistic sequential blockade of folate synthesis.',
            indications: ['UTIs (as Co-trimoxazole)', 'Pneumocystis jirovecii pneumonia (PCP) — treatment and prophylaxis', 'Toxoplasmosis prophylaxis', 'Nocardiosis', 'Travellers diarrhoea', 'MRSA skin infections (Co-trimoxazole)'],
            sideEffects: ['Hypersensitivity reactions (common in HIV)', 'Stevens-Johnson syndrome', 'Bone marrow suppression', 'Crystalluria', 'Haemolysis (G6PD)', 'Hyperkalemia (trimethoprim component)'],
            contraindications: ['Sulfonamide allergy', 'Severe renal/hepatic failure', 'Pregnancy (third trimester)', 'Neonates', 'G6PD deficiency'],
            dose: 'Co-trimoxazole: 960 mg (800/160) orally twice daily; PCP treatment: double strength 4 times/day',
            mnemonics: 'SMX + TMP = Sequential blockade (SMX blocks step 1, TMP blocks step 2 of folate synthesis)',
            notes: 'Most important sulfonamide — used as co-trimoxazole (TMP-SMX). Drug of choice for PCP prophylaxis and treatment. High rate of adverse reactions in HIV patients. Trimethoprim component can raise serum creatinine without true GFR reduction.'
        },
        'Nalidixic acid': {
            class: 'First-generation quinolone / Non-fluorinated quinolone',
            mechanism: 'Inhibits DNA gyrase (topoisomerase II) — prevents DNA supercoiling relaxation. Bactericidal. Narrow spectrum (gram-negative only).',
            indications: ['Uncomplicated UTIs due to gram-negative bacteria (historical)', 'Shigellosis (historical, resistance now common)'],
            sideEffects: ['GI upset', 'CNS effects (headache, dizziness, seizures)', 'Phototoxicity', 'Haemolytic anaemia (G6PD)', 'Intracranial hypertension'],
            contraindications: ['G6PD deficiency', 'Epilepsy', 'Children (arthropathy risk)', 'Pregnancy'],
            dose: '1 g orally 4 times/day for 7–14 days',
            mnemonics: 'NALidixic = NALa UTI drug (old, now replaced by fluoroquinolones)',
            notes: 'Prototype quinolone — largely obsolete, replaced by fluoroquinolones. Active only against gram-negative bacteria. High resistance rates. Of historical importance as the parent compound of the quinolone class.'
        },
        'Ciprofloxacin': {
            class: 'Second-generation fluoroquinolone',
            mechanism: 'Inhibits DNA gyrase (gram-negative) and topoisomerase IV (gram-positive). Prevents DNA replication. Bactericidal, concentration-dependent killing.',
            indications: ['UTIs (uncomplicated and complicated)', 'Prostatitis', 'Gonorrhoea', 'Travellers diarrhoea', 'Typhoid fever', 'Anthrax (drug of choice)', 'Pseudomonas infections', 'Bone and joint infections', 'Ophthalmic infections (topical)'],
            sideEffects: ['GI upset (nausea, diarrhoea)', 'CNS effects (headache, seizures, psychosis — rare)', 'Tendinopathy and tendon rupture (esp. Achilles, especially in elderly/steroids)', 'QT prolongation', 'Phototoxicity', 'Cartilage damage in children', 'C. difficile colitis'],
            contraindications: ['Children and adolescents (cartilage toxicity — except anthrax)', 'Pregnancy and lactation', 'Myasthenia gravis (worsens neuromuscular blockade)', 'QT prolongation/drugs prolonging QT'],
            dose: '250–750 mg orally twice daily; IV: 200–400 mg every 8–12 hours',
            mnemonics: 'CIPRO = C = Concentration-dependent, I = Inhibits gyrase, P = Pseudomonas, R = Resistant in children, O = Oral (excellent bioavailability)',
            notes: 'Most widely used fluoroquinolone for gram-negative infections. Best fluoroquinolone for Pseudomonas. Excellent oral bioavailability (70–80%) — oral equals IV. Black box warning: tendon rupture and peripheral neuropathy. Anthrax post-exposure prophylaxis: 500 mg twice daily x 60 days.'
        },
        'Levofloxacin': {
            class: 'Third-generation fluoroquinolone (respiratory quinolone)',
            mechanism: 'L-isomer of ofloxacin. Inhibits both DNA gyrase and topoisomerase IV. Enhanced gram-positive activity compared to ciprofloxacin.',
            indications: ['Community-acquired pneumonia (CAP)', 'Hospital-acquired pneumonia', 'Complicated UTI', 'Pyelonephritis', 'Sinusitis', 'Skin and soft tissue infections', 'TB (second-line)', 'Atypical pneumonias (Mycoplasma, Chlamydia, Legionella)'],
            sideEffects: ['GI upset', 'Tendinopathy', 'QT prolongation', 'CNS effects', 'Hypoglycaemia (especially with sulfonylureas)', 'C. difficile'],
            contraindications: ['QT prolongation', 'Children', 'Pregnancy', 'Myasthenia gravis'],
            dose: '500–750 mg orally/IV once daily',
            mnemonics: 'LEVO = LEVOfloxacin = LEVO (left) = Lung infections (respiratory quinolone)',
            notes: 'Called a "respiratory quinolone" due to enhanced S. pneumoniae coverage. Once-daily dosing improves compliance. Used as second-line antitubercular drug. Bioavailability ~99% — oral and IV equivalent.'
        },
        'Moxifloxacin': {
            class: 'Fourth-generation fluoroquinolone (respiratory quinolone)',
            mechanism: 'Inhibits both DNA gyrase and topoisomerase IV with balanced affinity. Enhanced gram-positive and anaerobic coverage. Concentration-dependent.',
            indications: ['CAP (including atypicals)', 'Acute exacerbation of chronic bronchitis', 'Complicated intra-abdominal infections (anaerobic coverage)', 'TB (second-line, Group III)', 'Skin and soft tissue infections'],
            sideEffects: ['QT prolongation (significant — more than levofloxacin)', 'GI upset', 'Hepatotoxicity', 'Tendinopathy', 'CNS effects'],
            contraindications: ['QT prolongation', 'Hepatic failure', 'Children', 'Pregnancy', 'Myasthenia gravis'],
            dose: '400 mg orally/IV once daily',
            mnemonics: 'MOXi = MOX(i) = Maximum spectrum (anaerobes + gram+ + gram-)',
            notes: 'Broadest-spectrum fluoroquinolone with anaerobic activity. NOT recommended for UTI (inadequate urinary concentration). Significant QT prolongation risk — avoid with other QT-prolonging drugs. Second-line antitubercular (Group III WHO).'
        },
        'Isoniazid': {
            class: 'First-line antitubercular drug / Isonicotinic acid hydrazide (INH)',
            mechanism: 'Prodrug — activated by KatG (catalase-peroxidase) in mycobacteria → inhibits InhA (enoyl-ACP reductase) → blocks mycolic acid synthesis → disrupts mycobacterial cell wall. Bactericidal for actively dividing bacilli.',
            indications: ['Tuberculosis (first-line — backbone of all TB regimens)', 'Latent TB infection (LTBI) prophylaxis (9 months monotherapy)', 'TB meningitis (penetrates CSF well)'],
            sideEffects: ['Peripheral neuropathy (pyridoxine/B6 deficiency — prevent with B6 supplementation)', 'Hepatotoxicity (drug-induced hepatitis — monitor LFTs)', 'CNS effects (psychosis, seizures — especially with B6 deficiency)', 'Lupus-like syndrome', 'Haemolytic anaemia (G6PD)'],
            contraindications: ['Active liver disease', 'Previous INH-induced hepatitis', 'Acute porphyria'],
            dose: '5 mg/kg/day (max 300 mg/day) orally once daily; LTBI: 300 mg/day for 9 months',
            mnemonics: 'INH = Inhibits INH(a) enzyme → B6 depletion → Neuropathy (give B6!)',
            notes: 'Most important antitubercular drug. Always given with pyridoxine (B6) 10–25 mg/day to prevent peripheral neuropathy. Resistance = mutation in KatG or InhA. Slow acetylators (genetic) have higher plasma levels and more side effects. Penetrates all body compartments including CSF.'
        },
        'Rifampin': {
            class: 'First-line antitubercular drug / Rifamycin antibiotic',
            mechanism: 'Binds to beta-subunit of bacterial DNA-dependent RNA polymerase → inhibits transcription → bactericidal. Also active against Mycobacterium leprae and some gram-positive cocci.',
            indications: ['Tuberculosis (cornerstone of short-course therapy)', 'Leprosy (multidrug therapy)', 'Meningococcal prophylaxis (chemoprophylaxis)', 'MRSA (combination)', 'Brucellosis', 'Legionnaires disease (combination)'],
            sideEffects: ['Orange-red discolouration of urine, tears, sweat, sputum (harmless — warn patient)', 'Hepatotoxicity (transient transaminase elevation)', 'Flu-like syndrome (intermittent dosing)', 'Thrombocytopenia', 'Drug interactions (potent CYP450 inducer)'],
            contraindications: ['Severe hepatic disease', 'Concurrent saquinavir or ritonavir (without boosting)'],
            dose: '10 mg/kg/day (max 600 mg/day) orally once daily on empty stomach',
            mnemonics: 'RIFAMPIN = Red-orange Imbued Fluids And Most Pigmented secrINs',
            notes: 'Potent inducer of CYP3A4, CYP2C9, P-glycoprotein — reduces levels of OCP, warfarin, antiretrovirals, many other drugs. Orange discolouration is harmless but permanent staining of contact lenses occurs. Must be taken on empty stomach. Resistance develops rapidly if used alone.'
        },
        'Pyrazinamide': {
            class: 'First-line antitubercular drug / Nicotinamide analogue',
            mechanism: 'Prodrug — converted to pyrazinoic acid by mycobacterial pyrazinamidase (pncA gene product). Active only in acidic pH (within phagolysosomes). Sterilising activity against semi-dormant bacilli.',
            indications: ['Tuberculosis (initial 2-month intensive phase only — RIPE regimen)', 'TB meningitis (good CSF penetration)'],
            sideEffects: ['Hepatotoxicity (dose-dependent — most hepatotoxic first-line drug)', 'Hyperuricaemia (inhibits uric acid excretion) → gout', 'Arthralgia (non-gouty)', 'GI upset', 'Photosensitivity'],
            contraindications: ['Severe hepatic disease', 'Gout', 'Acute porphyria'],
            dose: '25–35 mg/kg/day (max 2 g/day) orally once daily for first 2 months only',
            mnemonics: 'PZA = Pyrazinamide = PhZ = pHaZe 1 drug + Uric acid ↑',
            notes: 'Used only in the initial 2-month phase (RIPE: Rifampin, Isoniazid, Pyrazinamide, Ethambutol). Responsible for shortening TB treatment from 9 to 6 months due to its sterilising activity in acidic macrophage environment. Monitor uric acid and LFTs. Resistance = pncA mutation.'
        },
        'Ethambutol': {
            class: 'First-line antitubercular drug / Synthetic bacteriostatic agent',
            mechanism: 'Inhibits arabinosyl transferase (embB gene product) → blocks arabinogalactan synthesis → disrupts mycobacterial cell wall. Bacteriostatic. Prevents emergence of resistance to other agents.',
            indications: ['Tuberculosis (initial phase and as resistance-preventer)', 'Mycobacterium avium complex (MAC) infections'],
            sideEffects: ['Optic neuritis (retrobulbar — dose-dependent, may be irreversible)', 'Red-green colour blindness', 'Visual field defects', 'Hyperuricaemia', 'GI upset'],
            contraindications: ['Pre-existing optic neuritis', 'Children too young for visual acuity testing (<6 years)', 'Severe renal failure (dose reduction needed)'],
            dose: '15 mg/kg/day (max 1.6 g/day) orally once daily',
            mnemonics: 'ETHambutol = EYE(thambutol) = EYES affected (optic neuritis)',
            notes: 'Mandatory to test visual acuity and colour discrimination BEFORE starting and monthly during treatment. Optic neuritis is dose-dependent and usually reversible if caught early. Reduce dose in renal failure. The "E" in RIPE regimen.'
        },
        'Streptomycin': {
            class: 'First-line antitubercular aminoglycoside / Injectable antitubercular',
            mechanism: 'Binds 30S ribosomal subunit (16S rRNA) → causes misreading of mRNA → inhibits protein synthesis. Bactericidal. Only active extracellularly (poor intracellular penetration).',
            indications: ['Tuberculosis (injectable, alternative first-line)', 'Plague (Yersinia pestis — drug of choice)', 'Tularaemia', 'Brucellosis (with doxycycline)', 'Infective endocarditis due to Enterococcus (synergy with penicillin)'],
            sideEffects: ['Ototoxicity (vestibulotoxic > cochleotoxic — affects vestibular before hearing)', 'Nephrotoxicity', 'Neuromuscular blockade', 'Hypersensitivity'],
            contraindications: ['Myasthenia gravis', 'Pre-existing auditory/vestibular dysfunction', 'Pregnancy (VIII nerve damage in fetus)', 'Severe renal failure'],
            dose: '15 mg/kg IM once daily (max 1 g/day); elderly: 10 mg/kg',
            mnemonics: 'STREPTOMYCIN = STREPtomycin kills STREP + TB but causes STREPping of hearing (ototoxic)',
            notes: 'First antibiotic discovered (Waksman, 1943). Primarily vestibulotoxic (vs gentamicin which is cochleotoxic). Given IM only (not oral — not absorbed; not IT). Poor CSF penetration. Monitor vestibular function. Used as injectable in DOTS-Plus regimens for MDR-TB.'
        },
        'Doxycycline': {
            class: 'Long-acting tetracycline / Broad-spectrum bacteriostatic antibiotic',
            mechanism: 'Binds 30S ribosomal subunit → blocks aminoacyl-tRNA binding to A site → inhibits protein synthesis. Bacteriostatic. Excellent intracellular penetration.',
            indications: ['Atypical pneumonia (Mycoplasma, Chlamydia, Legionella)', 'Lyme disease (early — drug of choice)', 'Rickettsial infections (Rocky Mountain spotted fever — drug of choice)', 'Brucellosis (with rifampin)', 'Malaria prophylaxis and treatment', 'Chlamydial infections (STI)', 'Acne vulgaris', 'MRSA skin infections (alternative)', 'Anthrax (alternative to ciprofloxacin)', 'Q fever', 'Cholera'],
            sideEffects: ['Photosensitivity (use sunscreen)', 'GI irritation (take with food/water)', 'Oesophageal ulceration (take upright with water)', 'Tooth discolouration and enamel hypoplasia (children <8 yrs)', 'Hepatotoxicity (high doses)', 'Intracranial hypertension (pseudotumour cerebri)'],
            contraindications: ['Children <8 years (tooth/bone toxicity)', 'Pregnancy (last trimester)', 'Severe hepatic disease', 'Concurrent antacids (chelation reduces absorption)'],
            dose: '100 mg orally twice daily (loading: 200 mg on day 1); malaria prophylaxis: 100 mg/day',
            mnemonics: 'DOXY = Doxycycline covers Diseases Of eXtra-cellular and intracellular organisms (atypicals, rickettsias, spirochetes)',
            notes: 'Most widely used tetracycline — better oral absorption, longer half-life, can take with food. Avoid antacids, dairy, iron within 2 hours. Important note: calcium/dairy causes chelation — separates absorption. Essential drug for travel medicine (malaria prophylaxis). Unlike other tetracyclines, safe in renal failure.'
        },
        'Clarithromycin': {
            class: 'Semi-synthetic macrolide antibiotic',
            mechanism: 'Binds 50S ribosomal subunit (23S rRNA, 2058 position) → blocks translocation → inhibits protein synthesis. Bacteriostatic (bactericidal at high concentrations). Acid-stable derivative of erythromycin.',
            indications: ['CAP (atypical and typical)', 'H. pylori eradication (triple therapy)', 'MAC infection (prophylaxis and treatment in HIV)', 'Sinusitis', 'Skin and soft tissue infections', 'Leprosy (second-line)', 'Pertussis'],
            sideEffects: ['GI upset (less than erythromycin)', 'Metallic taste', 'QT prolongation', 'Hepatotoxicity', 'Drug interactions (CYP3A4 inhibitor)', 'Cholestatic jaundice'],
            contraindications: ['QT prolongation', 'Concurrent ergot alkaloids, statins (rhabdomyolysis risk)', 'Severe hepatic disease', 'Macrolide allergy'],
            dose: '250–500 mg orally twice daily; extended-release: 500 mg once daily',
            mnemonics: 'CLARithromycin = CLEAR H. pylori (key role in triple therapy)',
            notes: 'Key component of H. pylori triple therapy (PPI + clarithromycin + amoxicillin/metronidazole). Potent CYP3A4 inhibitor — major drug interaction concern (statins, warfarin, carbamazepine). Resistance to clarithromycin is increasing, now checked before use in H. pylori therapy.'
        },
        'Cephalexin': {
            class: 'First-generation oral cephalosporin / Beta-lactam antibiotic',
            mechanism: 'Binds PBPs → inhibits cell wall synthesis (transpeptidation). Bactericidal. Excellent gram-positive coverage; limited gram-negative spectrum.',
            indications: ['Skin and soft tissue infections (MSSA, Strep)', 'Mild bone and joint infections', 'Streptococcal pharyngitis (penicillin alternative)', 'UTI (gram-negative — E. coli, Klebsiella)', 'Dental infections'],
            sideEffects: ['GI upset', 'Hypersensitivity (cross-reactivity with penicillin ~1–2%)', 'Diarrhoea', 'Positive Coombs test'],
            contraindications: ['Cephalosporin allergy', 'Caution in penicillin anaphylaxis'],
            dose: '250–1000 mg orally 4 times/day',
            mnemonics: 'CEPHALEXIN = CEPHAl(o) for skin + Lexin = Lexis (dictionary of gram+ bugs)',
            notes: 'Most commonly prescribed oral 1st-gen cephalosporin. Excellent for MSSA skin infections. Poor CNS penetration. 1–2% cross-reactivity with penicillin (avoid in anaphylaxis). No MRSA activity.'
        },
        'Cefazolin': {
            class: 'First-generation parenteral cephalosporin / Beta-lactam antibiotic',
            mechanism: 'Inhibits PBPs → bactericidal. Good gram-positive and limited gram-negative activity. Achieves high tissue concentrations.',
            indications: ['Surgical prophylaxis (drug of choice for most procedures)', 'MSSA bacteraemia and endocarditis', 'Bone and joint infections (MSSA)', 'Cellulitis', 'UTIs (parenteral)'],
            sideEffects: ['Injection site reactions', 'Hypersensitivity', 'GI disturbance', 'Positive Coombs test'],
            contraindications: ['Cephalosporin allergy'],
            dose: 'Surgical prophylaxis: 1–2 g IV 30–60 min before incision; Treatment: 1–2 g IV every 8 hours',
            mnemonics: 'CEFAzolin = CEFAl + Surgical prophylaxis CZAR',
            notes: 'Gold standard for surgical prophylaxis. Drug of choice for MSSA bacteraemia and endocarditis (when patient can tolerate). Longer half-life than cephalexin — dosed 3 times/day IV. No CNS penetration — cannot treat meningitis.'
        },
        'Cefuroxime': {
            class: 'Second-generation cephalosporin / Beta-lactam antibiotic',
            mechanism: 'Inhibits PBPs → bactericidal. Broader gram-negative coverage than 1st-gen (includes H. influenzae beta-lactamase producers). Good gram-positive activity maintained.',
            indications: ['Community-acquired pneumonia (mild-moderate)', 'Sinusitis, otitis media', 'UTI', 'Lyme disease (early — oral cefuroxime axetil)', 'Surgical prophylaxis (alternative)'],
            sideEffects: ['GI upset', 'Hypersensitivity', 'Diarrhoea', 'Injection site reactions (IV)'],
            contraindications: ['Cephalosporin allergy'],
            dose: 'Oral (axetil): 250–500 mg twice daily; IV: 750 mg–1.5 g every 8 hours',
            mnemonics: 'CefURoxime = URinary + URespiratory infections (2nd gen bridge)',
            notes: 'Available as oral (cefuroxime axetil — prodrug) and parenteral forms. Extended spectrum includes beta-lactamase producing H. influenzae and M. catarrhalis. One of few cephalosporins recommended for early Lyme disease.'
        },
        'Ceftriaxone': {
            class: 'Third-generation parenteral cephalosporin / Beta-lactam antibiotic',
            mechanism: 'Inhibits PBPs → bactericidal. Extended gram-negative spectrum including Enterobacteriaceae. Excellent CNS penetration — achieves therapeutic CSF levels.',
            indications: ['Bacterial meningitis (drug of choice for community-acquired)', 'Gonorrhoea (drug of choice — single IM dose)', 'Community-acquired pneumonia (hospitalised patients)', 'Typhoid fever', 'Septicaemia', 'Intra-abdominal infections', 'Lyme disease (neurological — IV)'],
            sideEffects: ['Biliary sludge/pseudolithiasis (chelates calcium in bile)', 'GI upset', 'Hypersensitivity', 'Precipitation with calcium-containing IV fluids (neonates — potentially fatal)'],
            contraindications: ['Cephalosporin allergy', 'Neonates with hyperbilirubinaemia (displaces bilirubin)', 'Concurrent calcium-containing IV fluids in neonates'],
            dose: '1–2 g IV/IM once daily; Meningitis: 2–4 g IV once daily; Gonorrhoea: 500 mg IM single dose',
            mnemonics: 'CEFTRIAXONE = CEF + TRI (3rd gen) + Once daily AXONE (axis = once)',
            notes: 'Most versatile and widely used cephalosporin. Once-daily dosing (long half-life ~8 hours). Drug of choice for gonorrhoea. DO NOT mix with calcium-containing solutions (precipitates). Excellent CSF penetration — first-line for bacterial meningitis. Biliary sludge is reversible on stopping.'
        },
        'Ceftazidime': {
            class: 'Third-generation cephalosporin with Pseudomonas activity / Beta-lactam antibiotic',
            mechanism: 'Inhibits PBPs. Similar 3rd-gen spectrum but with additional Pseudomonas aeruginosa activity. Less gram-positive than other 3rd-gen agents.',
            indications: ['Pseudomonas aeruginosa infections', 'Hospital-acquired pneumonia', 'Febrile neutropenia', 'Meningitis (gram-negative, including Pseudomonas)', 'Complicated UTI'],
            sideEffects: ['GI upset', 'Hypersensitivity', 'Neurotoxicity (high doses — especially renal failure)', 'Injection site reactions'],
            contraindications: ['Cephalosporin allergy', 'Dose reduction in renal failure'],
            dose: '1–2 g IV every 8–12 hours; Pseudomonas: 2 g every 8 hours',
            mnemonics: 'CefTAZidime = TAZ = TAckling Pseudomonas (Z = Pseudomonas)',
            notes: 'Key anti-pseudomonal cephalosporin. Now often used as ceftazidime-avibactam (Avycaz) for carbapenem-resistant Enterobacteriaceae and Pseudomonas. Less active against gram-positives compared to other 3rd-gen cephalosporins.'
        },
        'Cefepime': {
            class: 'Fourth-generation cephalosporin / Beta-lactam antibiotic',
            mechanism: 'Inhibits PBPs. Extended spectrum: broad gram-negative coverage + Pseudomonas + enhanced stability against AmpC beta-lactamases. Good gram-positive activity.',
            indications: ['Febrile neutropenia (empirical monotherapy)', 'Hospital-acquired and ventilator-associated pneumonia', 'Pseudomonas infections', 'Complicated UTI', 'Meningitis (gram-negative)'],
            sideEffects: ['Neurotoxicity (encephalopathy, seizures — especially in renal failure)', 'GI upset', 'Hypersensitivity', 'Positive Coombs test'],
            contraindications: ['Cephalosporin allergy', 'Dose reduction essential in renal failure (neurotoxicity)'],
            dose: '1–2 g IV every 8–12 hours; Febrile neutropenia: 2 g every 8 hours',
            mnemonics: 'CEFEPIME = Four (4th gen) = Febrile neutropenia Empiric',
            notes: 'Anti-pseudomonal 4th-gen cephalosporin — preferred over ceftazidime for empirical coverage (better gram-positive activity). Neurotoxicity (encephalopathy, myoclonus, seizures) is a serious risk in renal failure — always dose-adjust. Not active against MRSA or Enterococcus.'
        },
        'Gentamicin': {
            class: 'Aminoglycoside antibiotic',
            mechanism: 'Binds 30S ribosomal subunit (16S rRNA) → causes misreading of mRNA → inhibits protein synthesis. Bactericidal, concentration-dependent. Requires O2 for uptake — inactive against anaerobes.',
            indications: ['Gram-negative sepsis (combination with beta-lactam)', 'Infective endocarditis (synergy — low-dose)', 'Pyelonephritis', 'Intra-abdominal infections (combination)', 'Ophthalmia neonatorum (topical)', 'Plague (alternative to streptomycin)'],
            sideEffects: ['Nephrotoxicity (reversible — monitor creatinine)', 'Cochlear ototoxicity (high-frequency hearing loss — may be irreversible)', 'Neuromuscular blockade (rare)', 'Vestibular toxicity (less than streptomycin)'],
            contraindications: ['Myasthenia gravis', 'Pre-existing renal failure (use with extreme caution)', 'Concurrent nephrotoxic/ototoxic drugs'],
            dose: 'Standard dosing: 3–5 mg/kg/day IV in 3 divided doses; Once-daily dosing: 5–7 mg/kg IV every 24 hours',
            mnemonics: 'GENTAmicin = GENTle on vestibule but hits Cochlea (hearing)',
            notes: 'Most commonly used aminoglycoside for gram-negative infections. Once-daily dosing preferred (better PK/PD, less nephrotoxicity). Monitor trough levels (standard dosing) or Hartford nomogram (once-daily). Synergistic with cell-wall-active antibiotics (penicillins, vancomycin).'
        },
        'Tobramycin': {
            class: 'Aminoglycoside antibiotic',
            mechanism: 'Same mechanism as gentamicin — 30S ribosomal binding, concentration-dependent bactericidal activity.',
            indications: ['Pseudomonas aeruginosa infections (more active than gentamicin)', 'Cystic fibrosis pulmonary exacerbations (inhaled tobramycin)', 'Gram-negative sepsis', 'Ophthalmic infections (topical)'],
            sideEffects: ['Nephrotoxicity', 'Ototoxicity (cochlear)', 'Neuromuscular blockade'],
            contraindications: ['Myasthenia gravis', 'Severe renal failure', 'Concurrent ototoxic drugs (furosemide)'],
            dose: 'IV: 5–7 mg/kg once daily; Inhaled (CF): 300 mg nebulised twice daily (alternate months)',
            mnemonics: 'TOBRAmycin = TOBRAsco for Pseudomonas (spicier/more active than gentamicin)',
            notes: 'More active than gentamicin against Pseudomonas aeruginosa — preferred in cystic fibrosis. Inhaled tobramycin (TOBI) is standard care for Pseudomonas lung colonisation in CF. Similar toxicity profile to gentamicin — monitor levels and renal function.'
        },
        'Chloramphenicol': {
            class: 'Chloramphenicol / Broad-spectrum bacteriostatic antibiotic',
            mechanism: 'Binds 50S ribosomal subunit (23S rRNA, peptidyl transferase centre) → blocks peptide bond formation → inhibits protein synthesis. Bacteriostatic (bactericidal for H. influenzae, S. pneumoniae, N. meningitidis).',
            indications: ['Bacterial meningitis (when other drugs cannot be used)', 'Typhoid fever (historical — now replaced by fluoroquinolones)', 'Rickettsial infections (in pregnancy where doxycycline contraindicated)', 'Brain abscess', 'Ophthalmic infections (topical — still widely used)'],
            sideEffects: ['Aplastic anaemia (idiosyncratic — rare but fatal; 1:10,000–1:40,000)', 'Bone marrow suppression (dose-dependent, reversible)', 'Grey baby syndrome (neonates — accumulation due to absent glucuronyl transferase)', 'GI upset'],
            contraindications: ['Neonates (grey baby syndrome)', 'Bone marrow disease', 'Pregnancy and breastfeeding', 'Concurrent myelosuppressive drugs'],
            dose: '500 mg orally/IV every 6 hours; Meningitis: 75–100 mg/kg/day IV in 4 divided doses',
            mnemonics: 'CHLORAMPHENICOL = CHLORide of AMPhora = APLASTIC anaemia + Grey baby',
            notes: 'Grey baby syndrome: vomiting, abdominal distension, blue-grey cyanosis, cardiovascular collapse in neonates — due to failure to conjugate chloramphenicol + immature renal excretion. Aplastic anaemia is idiosyncratic, not dose-related, and irreversible. Limited systemic use in developed countries but still used topically.'
        },
        'Vancomycin': {
            class: 'Glycopeptide antibiotic',
            mechanism: 'Binds D-Ala-D-Ala terminus of peptidoglycan precursor → inhibits transglycosylation and transpeptidation → cell wall synthesis blocked. Bactericidal. Active against gram-positive only.',
            indications: ['MRSA infections (drug of choice)', 'Gram-positive endocarditis (penicillin-allergic patients)', 'C. difficile colitis (oral — not absorbed, acts locally)', 'Febrile neutropenia (gram-positive cover)', 'Staphylococcal meningitis', 'Enterococcal infections (with aminoglycoside)'],
            sideEffects: ['Red Man syndrome (infusion reaction — slow infusion rate, premedicate with antihistamine)', 'Nephrotoxicity (especially with aminoglycosides)', 'Ototoxicity', 'Thrombophlebitis (IV infusion)'],
            contraindications: ['Avoid rapid infusion (Red Man syndrome)', 'Caution with concurrent nephrotoxins'],
            dose: 'IV: 15–20 mg/kg every 8–12 hours (target AUC/MIC ≥400); Oral for C. diff: 125 mg 4 times/day',
            mnemonics: 'VANCO = V = Very important for MRSA; Red MAN = Rapid infusion reaction',
            notes: 'Red Man syndrome is NOT an allergy — it is histamine-mediated from rapid infusion. Slow infusion to >60 min prevents it. Monitor vancomycin AUC (not just trough) per current guidelines. Oral vancomycin is NOT absorbed — acts locally in gut for C. diff. VRE (vancomycin-resistant Enterococcus) is a major concern.'
        },
        'Teicoplanin': {
            class: 'Glycopeptide antibiotic',
            mechanism: 'Same as vancomycin — binds D-Ala-D-Ala terminus of peptidoglycan → inhibits cell wall synthesis. Longer half-life allows once-daily dosing.',
            indications: ['MRSA infections (alternative to vancomycin)', 'Gram-positive endocarditis', 'Bone and joint infections (S. aureus)', 'Skin and soft tissue infections'],
            sideEffects: ['Nephrotoxicity (less than vancomycin)', 'Ototoxicity (less common)', 'Red Man syndrome (rare — does not typically cause it)', 'Thrombocytopenia', 'Injection site reactions'],
            contraindications: ['Glycopeptide allergy'],
            dose: 'Loading: 6 mg/kg IV every 12 hours x 3 doses; Maintenance: 6 mg/kg IV/IM once daily',
            mnemonics: 'TEICO = TEICO-planin = Twice-Easier-than-vancomycin (once daily, less Red Man)',
            notes: 'Advantage over vancomycin: once-daily dosing, can give IM, less Red Man syndrome. Monitor trough levels (target >10 mg/L general; >15–20 mg/L for serious infections). Not widely available in all countries.'
        },
        'Imipenem + Cilastatin': {
            class: 'Carbapenem / Beta-lactam antibiotic + dehydropeptidase inhibitor',
            mechanism: 'Imipenem: binds PBPs → inhibits cell wall synthesis. Broadest beta-lactam spectrum. Cilastatin: inhibits renal dehydropeptidase-I which inactivates imipenem — co-administration required for adequate urinary levels.',
            indications: ['Severe hospital-acquired infections (last resort)', 'ESBL-producing Enterobacteriaceae', 'Polymicrobial infections', 'Febrile neutropenia', 'Intra-abdominal infections', 'Nosocomial pneumonia'],
            sideEffects: ['Seizures (lowers seizure threshold — most epileptogenic carbapenem)', 'GI upset', 'Hypersensitivity', 'Thrombophlebitis'],
            contraindications: ['History of seizures (use meropenem instead)', 'Penicillin anaphylaxis (cross-reactivity ~1%)'],
            dose: '500 mg–1 g IV every 6–8 hours',
            mnemonics: 'IMIPENEM = I Make Intense PEN (beta-lactam) Needing cilastatin',
            notes: 'Broadest spectrum beta-lactam. Most epileptogenic carbapenem — avoid in CNS infections or seizure history; use meropenem instead. Always given with cilastatin to prevent renal inactivation. Carbapenem-resistant Enterobacteriaceae (CRE) is an emerging threat.'
        },
        'Meropenem': {
            class: 'Carbapenem / Beta-lactam antibiotic',
            mechanism: 'Binds PBPs → inhibits cell wall synthesis. Stable to renal dehydropeptidase-I — does not require cilastatin. Better gram-negative/Pseudomonas activity than imipenem.',
            indications: ['Bacterial meningitis (preferred carbapenem for CNS — less epileptogenic)', 'ESBL and carbapenem-susceptible gram-negative infections', 'Febrile neutropenia', 'Hospital-acquired pneumonia', 'Severe intra-abdominal infections'],
            sideEffects: ['GI upset', 'Hypersensitivity', 'Seizures (much less than imipenem)', 'Headache'],
            contraindications: ['Penicillin anaphylaxis (caution)', 'Severe renal failure (dose reduction)'],
            dose: '500 mg–1 g IV every 8 hours; Meningitis: 2 g IV every 8 hours',
            mnemonics: 'MEROpenem = MEningitis-Eligible (lower seizure risk) caRbapenem',
            notes: 'Preferred carbapenem for CNS infections (less epileptogenic than imipenem). Does not need cilastatin. Better Pseudomonas coverage than imipenem. Extended infusion (3–4 hours) optimises PK/PD against resistant organisms.'
        },
        'Aztreonam': {
            class: 'Monobactam / Beta-lactam antibiotic',
            mechanism: 'Binds PBP3 of gram-negative bacteria → inhibits cell wall synthesis. Active ONLY against aerobic gram-negative bacteria. No gram-positive or anaerobic activity.',
            indications: ['Gram-negative infections in penicillin/cephalosporin-allergic patients', 'UTI, intra-abdominal infections (gram-negative)', 'Pseudomonas infections (combination)', 'Cystic fibrosis (inhaled form)'],
            sideEffects: ['GI upset', 'Injection site reactions', 'Hypersensitivity (NO cross-reactivity with penicillins — safe in penicillin allergy)'],
            contraindications: ['Aztreonam allergy (but not penicillin cross-reactive)'],
            dose: '500 mg–2 g IV/IM every 6–12 hours',
            mnemonics: 'AZtreonam = AZ = A-to-Z gram-negatives only + Zero gram+ or anaerobes',
            notes: 'Unique among beta-lactams — NO cross-reactivity with penicillin/cephalosporins. Safe to use in severe penicillin allergy for gram-negative infections. Limited to aerobic gram-negatives. Inhaled form (Cayston) approved for Pseudomonas in CF.'
        },
        'Erythromycin': {
            class: 'First-generation macrolide antibiotic',
            mechanism: 'Binds 50S ribosomal subunit (23S rRNA at 2058 position) → blocks translocation → inhibits protein synthesis. Bacteriostatic. Also has prokinetic activity (motilin receptor agonist).',
            indications: ['Atypical pneumonia (Mycoplasma, Chlamydia, Legionella)', 'Streptococcal infections (penicillin-allergic patients)', 'Campylobacter enteritis', 'Pertussis (whooping cough)', 'Diphtheria (as adjunct)', 'Gastroparesis (prokinetic)', 'Chlamydial infections in pregnancy'],
            sideEffects: ['GI upset (most common — nausea, vomiting, abdominal cramps; due to motilin agonism)', 'Cholestatic jaundice (estolate form)', 'QT prolongation', 'Drug interactions (CYP3A4 inhibitor)', 'Thrombophlebitis (IV)', 'Ototoxicity (high doses)'],
            contraindications: ['QT prolongation', 'Concurrent CYP3A4 substrates (statins, ergotamine)', 'Hepatic failure'],
            dose: '250–500 mg orally every 6 hours; Prokinetic: 125–250 mg before meals',
            mnemonics: 'ERYthromycin = ERY (Every Retch Yields) GI side effects',
            notes: 'Original macrolide — largely replaced by clarithromycin and azithromycin due to better GI tolerability. Drug of choice for Legionella (with rifampin). Used as prokinetic at low doses. Avoid estolate form in pregnancy and liver disease. CYP3A4 inhibitor — multiple drug interactions.'
        },
        'Azithromycin': {
            class: 'Azalide macrolide antibiotic',
            mechanism: 'Binds 50S ribosomal subunit → inhibits protein synthesis. Long tissue half-life (2–5 days) → short treatment courses. Better gram-negative activity than erythromycin.',
            indications: ['CAP (mild — outpatient)', 'Atypical pneumonias', 'Chlamydia trachomatis (single 1 g dose)', 'Gonorrhoea (with ceftriaxone)', 'MAC prophylaxis in HIV', 'Pertussis', 'Travellers diarrhoea', 'Trachoma'],
            sideEffects: ['GI upset (less than erythromycin)', 'QT prolongation (dose-dependent)', 'Hepatotoxicity (rare)', 'Hearing loss (high doses)'],
            contraindications: ['QT prolongation', 'Hepatic impairment', 'Macrolide allergy'],
            dose: 'Z-pack: 500 mg day 1, then 250 mg days 2–5; Chlamydia: 1 g single dose; MAC prophylaxis: 1.2 g once weekly',
            mnemonics: 'AZithromycin = AZure sky = 5 days short course (Z-pack)',
            notes: 'Tissue concentrations 10–100x plasma — short course effective. Single 1 g dose for uncomplicated chlamydia. Significant QT prolongation risk — FDA warning. Azithromycin resistance in gonorrhoea is increasing. Broad use during COVID-19 pandemic (no proven benefit, increased cardiac events).'
        },
        'Linezolid': {
            class: 'Oxazolidinone antibiotic',
            mechanism: 'Binds 23S rRNA of 50S subunit → prevents formation of 70S initiation complex → inhibits translation initiation. Unique mechanism — no cross-resistance with other antibiotic classes.',
            indications: ['MRSA pneumonia (drug of choice — better lung penetration than vancomycin)', 'VRE infections', 'MRSA skin and soft tissue infections', 'MDR-TB (Group C)', 'Diabetic foot infections'],
            sideEffects: ['Thrombocytopenia (dose and duration dependent — monitor CBC weekly)', 'Anaemia', 'Peripheral neuropathy (prolonged use)', 'Optic neuropathy', 'Serotonin syndrome (with serotonergic drugs — MAOIs, SSRIs)', 'Lactic acidosis (mitochondrial toxicity)'],
            contraindications: ['Concurrent serotonergic drugs (serotonin syndrome risk)', 'Uncontrolled hypertension (weak MAO inhibition)', 'Carcinoid syndrome', 'Pheochromocytoma'],
            dose: '600 mg orally/IV every 12 hours; max 28 days (extended use increases toxicity)',
            mnemonics: 'LINEzolid = LINE in bone marrow (thrombocytopenia) + LINE in nerve (neuropathy)',
            notes: '100% oral bioavailability — IV and oral are equivalent. Only approved oral drug for MRSA pneumonia. Weekly CBC mandatory due to thrombocytopenia risk. Weak MAO inhibitor — avoid tyramine-rich foods and serotonergic drugs. Expensive — reserve for resistant organisms.'
        },
        'Clindamycin': {
            class: 'Lincosamide antibiotic',
            mechanism: 'Binds 50S ribosomal subunit (23S rRNA — same site as macrolides) → blocks transpeptidation and translocation. Bacteriostatic. Excellent bone and anaerobic penetration.',
            indications: ['Anaerobic infections (intra-abdominal, aspiration pneumonia)', 'MRSA skin infections (oral — community-acquired MRSA)', 'Bone and joint infections', 'Pelvic inflammatory disease (with gentamicin)', 'Malaria (with quinine for severe)', 'Toxoplasmosis (alternative)', 'Babesiosis'],
            sideEffects: ['Pseudomembranous colitis / C. difficile (highest risk among antibiotics)', 'GI upset', 'Rash', 'Hepatotoxicity'],
            contraindications: ['History of C. difficile colitis', 'Inflammatory bowel disease', 'Diarrhoeal illness'],
            dose: '150–450 mg orally every 6–8 hours; IV: 600–900 mg every 8 hours',
            mnemonics: 'CLINDamycin = CLIND(ICATED) for MRSA skin + ANAerobes but causes C. DIFF',
            notes: 'Highest risk of C. difficile-associated diarrhoea/colitis among all antibiotics. Excellent bone penetration — used for osteomyelitis. Key oral MRSA drug for community-acquired MRSA (CA-MRSA) skin infections. Covers most anaerobes including Bacteroides fragilis.'
        },
        'Nitrofurantoin': {
            class: 'Urinary antiseptic / Nitrofuran derivative',
            mechanism: 'Reduced by bacterial nitroreductases to reactive intermediates → multiple targets (DNA, ribosomes, cell wall enzymes). Bactericidal in urine. Active mainly in urine (achieves therapeutic levels only in urine).',
            indications: ['Uncomplicated lower UTI (cystitis)', 'UTI prophylaxis (long-term, low-dose)', 'Pregnancy-related UTI (safe in 1st and 2nd trimester)'],
            sideEffects: ['GI upset (take with food)', 'Pulmonary reactions (acute: hypersensitivity pneumonitis; chronic: pulmonary fibrosis)', 'Peripheral neuropathy (prolonged use)', 'Haemolytic anaemia (G6PD)', 'Brown discolouration of urine'],
            contraindications: ['GFR <30 mL/min (inadequate urinary levels + drug accumulation)', 'Term pregnancy (>38 weeks — haemolytic anaemia in neonate)', 'G6PD deficiency', 'Pulmonary disease'],
            dose: 'Treatment: 100 mg (modified-release) twice daily for 5–7 days; Prophylaxis: 50–100 mg at night',
            mnemonics: 'NITROfurantoin = NITRO = Urinary NITRO(bomb) for UTI only',
            notes: 'Active only in urine — cannot treat pyelonephritis or upper tract infections. Ineffective if GFR <30. Chronic pulmonary toxicity occurs with prolonged prophylactic use (monitor chest X-ray and LFTs). Safe in pregnancy except near term. Macrocrystalline formulation causes less GI upset.'
        },
        'Trimethoprim': {
            class: 'Diaminopyrimidine / Antifolate antibacterial',
            mechanism: 'Inhibits dihydrofolate reductase (DHFR) → blocks tetrahydrofolate synthesis → inhibits purine and DNA synthesis. Bacteriostatic. Selective for bacterial DHFR (1000x more affinity than human DHFR).',
            indications: ['Uncomplicated UTI (as monotherapy)', 'Combination with sulfamethoxazole (Co-trimoxazole) for PCP, UTI, MRSA skin infections', 'Pneumocystis prophylaxis'],
            sideEffects: ['Megaloblastic anaemia (folate depletion)', 'Thrombocytopenia', 'Hyperkalaemia (blocks renal K+ excretion — similar to amiloride)', 'Raised serum creatinine (blocks tubular creatinine secretion — NOT true renal failure)', 'GI upset'],
            contraindications: ['Folate deficiency', 'Megaloblastic anaemia', 'Pregnancy (1st trimester — teratogenic)', 'Severe renal failure'],
            dose: '200 mg orally once daily or 100 mg twice daily for UTI',
            mnemonics: 'TMP = TeMPorary creatinine rise + K+ rise (not true renal failure)',
            notes: 'TMP raises serum creatinine by ~15% by blocking tubular secretion — this is not true worsening of GFR. Similarly raises potassium — monitor in renal impairment. Often combined with SMX (co-trimoxazole) for sequential folate pathway blockade. Drug of choice for PCP when combined with SMX.'
        },
        'Tetracycline': {
            class: 'Short-acting tetracycline / Broad-spectrum bacteriostatic antibiotic',
            mechanism: 'Binds 30S ribosomal subunit → blocks aminoacyl-tRNA binding at A site → inhibits protein synthesis. Bacteriostatic. Chelated by divalent cations (Ca2+, Mg2+, Al3+, Fe2+).',
            indications: ['Acne vulgaris', 'H. pylori eradication (quadruple therapy)', 'Brucellosis (with doxycycline)', 'Rickettsial infections', 'Chlamydial infections', 'Syphilis (penicillin-allergic)', 'Cholera'],
            sideEffects: ['GI upset (nausea, vomiting)', 'Tooth discolouration and enamel defects (children <8 yrs)', 'Photosensitivity', 'Oesophageal ulceration', 'Hepatotoxicity (high doses, IV)', 'Antianabolic effect (increases BUN)'],
            contraindications: ['Children <8 years', 'Pregnancy', 'Breastfeeding', 'Renal failure (accumulates — use doxycycline instead)', 'Concurrent antacids, dairy, iron'],
            dose: '250–500 mg orally every 6 hours on empty stomach',
            mnemonics: 'TEETH = Tetracycline Effects: Enamel, Tooth, Hepato, Photosensitivity',
            notes: 'Must be taken on empty stomach — food and divalent cations (dairy, antacids, iron) chelate tetracycline and drastically reduce absorption. Accumulates in renal failure (unlike doxycycline). Largely replaced by doxycycline for most indications due to better pharmacokinetics.'
        },
        'Minocycline': {
            class: 'Long-acting tetracycline / Broad-spectrum bacteriostatic antibiotic',
            mechanism: 'Same as tetracycline — 30S ribosomal subunit binding. Enhanced lipid solubility → better tissue distribution, CNS penetration.',
            indications: ['Acne vulgaris (commonly used)', 'MRSA infections (oral — skin/soft tissue)', 'Nocardiosis', 'Leprosy (second-line)', 'Meningococcal carrier state', 'Chlamydial infections'],
            sideEffects: ['Vestibular toxicity (dizziness, ataxia — unique to minocycline)', 'Blue-grey pigmentation of skin/mucous membranes/teeth (prolonged use)', 'GI upset', 'Photosensitivity (less than tetracycline)', 'Drug-induced lupus', 'Tooth discolouration (children)'],
            contraindications: ['Children <8 years', 'Pregnancy', 'Vestibular disease'],
            dose: '100 mg orally twice daily',
            mnemonics: 'MINOcycline = MINOtaur (dizziness/vertigo) + blue MINO pigment',
            notes: 'Best CNS penetrating tetracycline — used for meningococcal carrier state. Vestibular toxicity (dizziness, tinnitus, ataxia) is unique to minocycline — improves on stopping. Blue-grey pigmentation can be permanent. Useful for MRSA skin infections.'
        },
        'Polymyxin B': {
            class: 'Polypeptide antibiotic / Polymyxin',
            mechanism: 'Binds lipopolysaccharide (LPS) and phospholipids of gram-negative outer membrane → disrupts membrane integrity → leakage of cell contents. Bactericidal, concentration-dependent.',
            indications: ['Carbapenem-resistant gram-negative infections (last resort)', 'MDR Pseudomonas, Acinetobacter, Klebsiella', 'Ophthalmic infections (topical combination)', 'Meningitis due to MDR gram-negatives (intrathecal)'],
            sideEffects: ['Nephrotoxicity (major — dose-limiting)', 'Neurotoxicity (paraesthesias, dizziness, neuromuscular blockade)', 'Injection site pain (IM)', 'Hypersensitivity'],
            contraindications: ['Renal failure (accumulates)', 'Myasthenia gravis', 'Pregnancy'],
            dose: 'IV: 1.5–2.5 mg/kg/day in 2 divided doses (dosed in polymyxin B units)',
            mnemonics: 'POLYmyxin = POLYcationic = destroys POLY-anionic LPS membrane',
            notes: 'Last-resort antibiotic for MDR gram-negative infections. Nephrotoxicity is major concern — monitor renal function closely. Often used in combination with other agents (rifampin, carbapenems) to prevent resistance. NOT absorbed orally — systemic use requires IV or IM.'
        },
        'Colistin (Polymyxin E)': {
            class: 'Polypeptide antibiotic / Polymyxin',
            mechanism: 'Same as polymyxin B — disrupts gram-negative outer membrane by binding LPS. Used as prodrug colistimethate sodium (CMS) for IV/inhaled use.',
            indications: ['MDR gram-negative infections (Pseudomonas, Acinetobacter, Klebsiella — last resort)', 'Inhaled form for Pseudomonas in cystic fibrosis', 'Bowel decontamination (oral)'],
            sideEffects: ['Nephrotoxicity (major)', 'Neurotoxicity (paraesthesias, slurred speech, neuromuscular blockade)', 'Bronchospasm (inhaled form)'],
            contraindications: ['Renal failure', 'Myasthenia gravis', 'Neuromuscular diseases'],
            dose: 'IV (as CMS): 9 MIU loading, then 4.5 MIU every 12 hours; Inhaled: 1–2 MIU twice daily',
            mnemonics: 'COListin = COL(o) last resort = COLonize resistant bugs can be killed',
            notes: 'Critical last-resort antibiotic. IV given as prodrug colistimethate sodium (CMS) — less nephrotoxic than polymyxin B. Resistance to colistin (mcr-1 gene) is emerging worldwide. PK is complex — loading dose essential. Often combined with other agents for MDR gram-negatives.'
        },

        // ── BATCH 3: ANTIBACTERIAL (remaining) + ANTIFUNGAL/ANTIVIRAL ──
        'Sulfamethopyrazine': { class:'Very long-acting sulfonamide', mechanism:'Inhibits dihydropteroate synthase. Ultra-long half-life (~65 hours) → once-weekly dosing.', indications:['Malaria prophylaxis (with pyrimethamine)'], sideEffects:['Stevens-Johnson syndrome','Haemolytic anaemia (G6PD)','Crystalluria'], contraindications:['Sulfonamide allergy','G6PD deficiency','Pregnancy near term'], dose:'500 mg orally once weekly (with pyrimethamine)', mnemonics:'SulfaMETHOPYRAzine = weekly dosing like a pyramid', notes:'Used with pyrimethamine for malaria. Serious SJS risk — stop at first sign of rash.' },
        'Sulfacetamide sod.': { class:'Topical sulfonamide / Ophthalmic', mechanism:'Inhibits dihydropteroate synthase topically with minimal systemic absorption.', indications:['Bacterial conjunctivitis','Blepharitis','Acne (topical)'], sideEffects:['Local stinging','Hypersensitivity'], contraindications:['Sulfonamide allergy'], dose:'10% eye drops 1-2 drops every 2-4 hours', mnemonics:'SulfaCETAMIDE = OCULAR sulfa (eye drops)', notes:'Primarily ophthalmic. Minimal systemic absorption. Brief stinging normal.' },
        'Pefloxacin': { class:'Second-generation fluoroquinolone', mechanism:'Inhibits DNA gyrase and topoisomerase IV.', indications:['UTIs','RTIs','Typhoid fever'], sideEffects:['Tendinopathy (highest tendon rupture risk among quinolones)','GI upset','Photosensitivity','QT prolongation'], contraindications:['Children','Pregnancy','Previous tendon disorders'], dose:'400 mg twice daily', mnemonics:'PEFloxacin = Pulls Every Fibre = highest tendon rupture risk', notes:'Highest tendon rupture risk among fluoroquinolones. Largely replaced by ciprofloxacin.' },
        'Gemifloxacin': { class:'Fourth-generation fluoroquinolone', mechanism:'Inhibits DNA gyrase and topoisomerase IV. Enhanced S. pneumoniae activity.', indications:['CAP (including PRSP)','Acute exacerbation of chronic bronchitis'], sideEffects:['Rash (women <40 on HRT - 9%)','GI upset','QT prolongation'], contraindications:['QT prolongation','Children','Pregnancy'], dose:'320 mg once daily for 5-7 days', mnemonics:'GEMIfloxacin = GEM = Great Enhanced activity against PRSP', notes:'Highest potency against S. pneumoniae. High rash rate in young women on HRT.' },
        'Sparfloxacin': { class:'Third-generation fluoroquinolone', mechanism:'Inhibits DNA gyrase and topoisomerase IV. Long half-life once-daily dosing.', indications:['CAP','Leprosy (second-line)'], sideEffects:['Phototoxicity (most phototoxic fluoroquinolone)','QT prolongation (significant)'], contraindications:['QT prolongation','Children','Pregnancy'], dose:'400 mg loading day 1 then 200 mg once daily', mnemonics:'SPARfloxacin = SPARK = avoid sunSPARKs (most phototoxic)', notes:'Must avoid all sun exposure. Significant QT risk. Largely abandoned.' },
        'Prulifloxacin': { class:'Second-generation fluoroquinolone prodrug', mechanism:'Prodrug of ulifloxacin. Inhibits DNA gyrase and topoisomerase IV.', indications:['UTI','RTIs'], sideEffects:['GI upset','QT prolongation','Tendinopathy'], contraindications:['Children','Pregnancy','QT prolongation'], dose:'600 mg once daily', mnemonics:'PRULIfloxacin = PRULI (prodrug) to ulifloxacin', notes:'Once-daily. Used in Europe and Asia. Not available in the US/UK.' },
        'Lomefloxacin': { class:'Second-generation fluoroquinolone', mechanism:'Inhibits DNA gyrase and topoisomerase IV. Difluorinated quinolone.', indications:['UTI','RTIs'], sideEffects:['Phototoxicity (high - second to sparfloxacin)','GI upset','QT prolongation'], contraindications:['Children','Pregnancy','QT prolongation'], dose:'400 mg once daily', mnemonics:'LOMEfloxacin = Lots Of More phototoxic Effects', notes:'High phototoxicity - strict sun avoidance. Largely replaced by newer quinolones.' },
        'Prothionamide': { class:'Second-line antitubercular / Thioamide', mechanism:'Propyl analogue of ethionamide. Activated by EtaA → inhibits InhA → blocks mycolic acid synthesis. Bacteriostatic.', indications:['MDR-TB (Group IV)','Leprosy (alternative)'], sideEffects:['GI intolerance (severe)','Hepatotoxicity','Neuropathy','Hypothyroidism'], contraindications:['Severe hepatic disease','Pregnancy'], dose:'15-20 mg/kg/day divided (max 1 g/day)', mnemonics:'PROTHIOnamide = PROTO-ethionamide (same side effect profile)', notes:'Cross-resistance with ethionamide. Give pyridoxine. Monitor TFTs and LFTs.' },
        'Terizidone': { class:'Second-line antitubercular / Cycloserine dimer', mechanism:'Two cycloserine molecules linked - hydrolysed to cycloserine in vivo. Inhibits D-alanine racemase.', indications:['MDR-TB (Group IV)'], sideEffects:['CNS toxicity (seizures, psychosis, depression)','Peripheral neuropathy'], contraindications:['Epilepsy','Psychiatric illness','Severe renal failure'], dose:'10-15 mg/kg/day divided (max 1 g/day)', mnemonics:'TERIzidone = Two cycloRIne molecules dimer', notes:'Prodrug of cycloserine. Give pyridoxine. Cross-resistance with cycloserine.' },
        'Thiacetazone': { class:'Second-line antitubercular / Thiosemicarbazone', mechanism:'Inhibits mycolic acid synthesis. Bacteriostatic against M. tuberculosis.', indications:['MDR-TB (historical)'], sideEffects:['Stevens-Johnson syndrome (very high risk in HIV)','GI intolerance','Hepatotoxicity'], contraindications:['HIV infection (CONTRAINDICATED - fatal SJS)','G6PD deficiency'], dose:'150 mg orally once daily', mnemonics:'THIAcetazone = HIV Adversely reacts = fatal SJS in HIV', notes:'ABSOLUTELY CONTRAINDICATED in HIV. WHO removed from recommended regimens.' },
        'Sisomicin': { class:'Aminoglycoside antibiotic', mechanism:'Binds 30S ribosomal subunit → mRNA misreading → bactericidal. Similar to gentamicin.', indications:['Gram-negative infections (historical)'], sideEffects:['Nephrotoxicity','Ototoxicity (cochlear)','Neuromuscular blockade'], contraindications:['Myasthenia gravis','Renal failure','Pregnancy'], dose:'3 mg/kg/day IM/IV divided', mnemonics:'SISOmicin = Sister Of gentamicin', notes:'Very similar to gentamicin. Largely replaced.' },
        'Oxytetracycline': { class:'Short-acting tetracycline', mechanism:'Binds 30S ribosomal subunit → blocks aminoacyl-tRNA binding. First naturally produced tetracycline.', indications:['Acne (topical)','Brucellosis','Rickettsial infections'], sideEffects:['GI upset','Photosensitivity','Tooth discolouration (children)'], contraindications:['Children <8 years','Pregnancy','Renal failure'], dose:'250-500 mg every 6 hours on empty stomach', mnemonics:'OXYtetracycline = OXY = Original first natural tetracycline', notes:'First naturally produced tetracycline. Largely replaced by doxycycline.' },
        'Chlortetracycline': { class:'First tetracycline ever discovered (1945)', mechanism:'Binds 30S ribosomal subunit → inhibits protein synthesis.', indications:['Topical eye infections','Topical skin infections'], sideEffects:['Local irritation','Photosensitivity','Tooth discolouration (oral)'], contraindications:['Children <8 years (systemic)','Pregnancy'], dose:'3% ophthalmic ointment; topical skin preparations', mnemonics:'CHLORtetracycline = CHLOR = first tetracycline (Aureomycin)', notes:'First tetracycline 1945. Trade name Aureomycin. Now mainly topical.' },
        'Demeclocycline': { class:'Intermediate tetracycline / ADH antagonist', mechanism:'Binds 30S ribosomal subunit (bacteriostatic). Antagonises ADH on renal collecting duct → nephrogenic DI (therapeutic in SIADH).', indications:['SIADH (to correct hyponatraemia)'], sideEffects:['Photosensitivity (most severe tetracycline)','Nephrotoxicity (especially cirrhosis)'], contraindications:['Children <8 years','Renal/hepatic failure','Pregnancy'], dose:'SIADH: 300-600 mg twice daily', mnemonics:'DEMECLOcycline = DEMO nephrogenic DI = treats SIADH', notes:'Unique ADH antagonism for SIADH. Now largely replaced by vaptans. Avoid in liver disease.' },
        'Methacycline': { class:'Intermediate-acting tetracycline', mechanism:'Binds 30S ribosomal subunit → inhibits protein synthesis. Semi-synthetic with longer half-life than tetracycline.', indications:['Acne vulgaris','RTIs (historical)'], sideEffects:['GI upset','Photosensitivity','Tooth discolouration (children)'], contraindications:['Children <8 years','Pregnancy','Renal failure'], dose:'150-300 mg twice daily', mnemonics:'METHAcycline = intermediate between tetracycline and doxycycline', notes:'Largely replaced by doxycycline. Precursor to doxycycline. Rarely used today.' },
        'Dirithromycin': { class:'Semi-synthetic macrolide (prodrug)', mechanism:'Prodrug hydrolysed to erythromycylamine. Binds 50S ribosomal subunit. Very long tissue half-life.', indications:['CAP (mild-moderate)','RTIs'], sideEffects:['GI upset','Headache','QT prolongation'], contraindications:['Macrolide allergy','QT prolongation'], dose:'500 mg once daily for 5-7 days', mnemonics:'DIRIthromycin = once-DIRectly daily (long tissue half-life)', notes:'Once-daily dosing. Withdrawn in many markets. Largely replaced by azithromycin.' },
        'Cefuroxime axetil': { class:'Second-generation oral cephalosporin prodrug', mechanism:'Ester prodrug hydrolysed to cefuroxime after absorption. Inhibits PBPs. Food significantly enhances absorption.', indications:['Otitis media','Sinusitis','CAP (mild)','UTI','Early Lyme disease'], sideEffects:['GI upset','Hypersensitivity','Bitter taste (do not crush tablets)'], contraindications:['Cephalosporin allergy'], dose:'250-500 mg twice daily WITH food', mnemonics:'Cefuroxime AXEtil = AXE cleaves ester to active form', notes:'Must be taken WITH food. Do NOT crush - very bitter. One of few oral cephalosporins for early Lyme disease.' },
        'Cefprozil': { class:'Second-generation oral cephalosporin', mechanism:'Inhibits PBPs. Extended spectrum vs 1st-gen. Twice-daily dosing.', indications:['Otitis media','Sinusitis','Pharyngitis','Skin infections'], sideEffects:['GI upset','Hypersensitivity','Diarrhoea'], contraindications:['Cephalosporin allergy','Phenylketonuria (suspension has aspartame)'], dose:'250-500 mg twice daily', mnemonics:'CefPROZil = PRO = twice daily (convenient)', notes:'Twice-daily improves compliance over cefaclor. Oral suspension has phenylalanine - avoid in PKU.' },
        'Cefoxitin': { class:'Second-generation cephamycin cephalosporin', mechanism:'Inhibits PBPs. Resistant to many beta-lactamases. Anaerobic coverage including Bacteroides fragilis.', indications:['Intra-abdominal infections','PID','Colorectal surgical prophylaxis'], sideEffects:['GI upset','Hypersensitivity','False creatinine elevation (Jaffe assay)'], contraindications:['Cephalosporin allergy'], dose:'1-2 g IV every 6-8 hours; Prophylaxis: 2 g IV before incision', mnemonics:'CefOXitin = anaerOXic coverage (B. fragilis)', notes:'Unique B. fragilis coverage. Useful for abdominal/pelvic infections. False creatinine elevation with Jaffe method.' },
        'Cefpodoxime proxetil': { class:'Third-generation oral cephalosporin prodrug', mechanism:'Prodrug hydrolysed to cefpodoxime. Inhibits PBPs. Extended spectrum including H. influenzae.', indications:['CAP (mild)','Otitis media','Sinusitis','UTI','Gonorrhoea (oral)'], sideEffects:['GI upset (diarrhoea common)','Hypersensitivity'], contraindications:['Cephalosporin allergy'], dose:'100-400 mg twice daily with food', mnemonics:'CefPODOXime = POD = best oral 3rd-gen spectrum', notes:'One of best oral 3rd-gen cephalosporins. Take with food. Active against gonorrhoea.' },
        'Cefdinir': { class:'Third-generation oral cephalosporin', mechanism:'Inhibits PBPs. Good bioavailability. Extended gram-negative and respiratory coverage.', indications:['CAP (outpatient)','Otitis media','Sinusitis','Pharyngitis','Skin infections'], sideEffects:['GI upset','Diarrhoea','Red stools with iron (harmless)'], contraindications:['Cephalosporin allergy'], dose:'300 mg twice daily or 600 mg once daily', mnemonics:'CefDINIR = flexible dosing (once or twice daily)', notes:'Red stools with iron supplements - harmless complex. Widely used in paediatrics. Flexible dosing.' },
        'Ceftibuten': { class:'Third-generation oral cephalosporin', mechanism:'Inhibits PBPs. Excellent gram-negative coverage. Poor streptococcal activity.', indications:['UTI (gram-negative)','Otitis media','RTIs'], sideEffects:['GI upset (diarrhoea)','Hypersensitivity'], contraindications:['Cephalosporin allergy'], dose:'400 mg once daily', mnemonics:'CefTIBUten = Take It once daily', notes:'Once-daily convenience. Poor streptococcal activity. Good for gram-negative RTIs/UTIs.' },
        'Ceftamet pivoxil': { class:'Third-generation oral cephalosporin prodrug', mechanism:'Pivoxil ester prodrug hydrolysed to ceftamet. Inhibits PBPs.', indications:['RTIs','UTI','Otitis media','Sinusitis'], sideEffects:['GI upset','Carnitine deficiency (pivoxil depletes carnitine)'], contraindications:['Cephalosporin allergy','Carnitine deficiency'], dose:'500 mg twice daily with food', mnemonics:'CeftAMET PIVOxil = PIVOT = pivoxil depletes carnitine', notes:'Pivoxil prodrugs deplete carnitine - supplement in children. Take with food.' },
        'Ceftizoxime': { class:'Third-generation parenteral cephalosporin', mechanism:'Inhibits PBPs. Broad gram-negative spectrum. Resistant to many beta-lactamases.', indications:['Serious gram-negative infections','Intra-abdominal infections','Meningitis','Gonorrhoea'], sideEffects:['GI upset','Hypersensitivity','Injection site reactions'], contraindications:['Cephalosporin allergy'], dose:'1-2 g IV every 8-12 hours', mnemonics:'CeftIZOXime = no biliary sludge (unlike ceftriaxone)', notes:'Similar to ceftriaxone without once-daily advantage. No biliary sludge - preferred over ceftriaxone in neonatal jaundice.' },
        'Tyrothricin': { class:'Polypeptide antibiotic mixture (topical)', mechanism:'Tyrocidine + gramicidin mixture - disrupts gram-positive cell membranes. Bactericidal.', indications:['Topical throat infections (lozenges)','Oral cavity infections'], sideEffects:['Local irritation','Haemolytic if swallowed'], contraindications:['Systemic use (haemolytic)'], dose:'Throat lozenges: dissolve slowly in mouth every 3-4 hours; do not swallow', mnemonics:'TYROthricin = THROAT only (toxic if swallowed)', notes:'Too toxic for systemic use. Topical only. Not to be swallowed.' },

        // ── BATCH 3: ANTIFUNGAL / ANTIVIRAL / ANTIPROTOZOAL (1-25) ──
        'Amphotericin B': { class:'Polyene antifungal antibiotic', mechanism:'Binds ergosterol in fungal cell membrane → forms pores → membrane disruption → fungicidal. Also binds cholesterol (basis of toxicity).', indications:['Invasive aspergillosis','Cryptococcal meningitis (with flucytosine)','Invasive candidiasis','Mucormycosis (drug of choice)','Leishmaniasis (liposomal)'], sideEffects:['Infusion reactions (fever, chills - premedicate)','Nephrotoxicity (major - saline loading reduces risk)','Hypokalaemia/hypomagnesaemia','Anaemia'], contraindications:['Concurrent nephrotoxins','Severe renal failure (relative)'], dose:'Conventional: 0.5-1 mg/kg IV daily; Liposomal (AmBisome): 3-5 mg/kg IV daily', mnemonics:'Ampho-TERRIBLE = conventional; Ampho-TOLERABLE = liposomal', notes:'Gold standard for serious fungal infections. Liposomal form much less nephrotoxic. Saline loading reduces nephrotoxicity. Drug of choice for mucormycosis.' },
        'Fluconazole': { class:'Triazole antifungal', mechanism:'Inhibits fungal CYP51 (14-alpha-demethylase) → blocks ergosterol synthesis → disrupts fungal membrane. Fungistatic (fungicidal against Candida at high concentrations).', indications:['Vulvovaginal candidiasis (single 150 mg dose)','Oropharyngeal/oesophageal candidiasis','Candidaemia','Cryptococcal meningitis (maintenance)','Prophylaxis in immunocompromised'], sideEffects:['GI upset','Hepatotoxicity','QT prolongation','Drug interactions (CYP2C9 + CYP3A4 inhibitor)'], contraindications:['QT prolongation','Pregnancy (prolonged systemic use)','Significant hepatic impairment'], dose:'VVC: 150 mg single oral dose; Candidaemia: 400 mg loading then 200-400 mg/day', mnemonics:'FLUconazole = most widely used oral antifungal (single dose for VVC)', notes:'NOT active against Aspergillus or Mucor. C. krusei intrinsically resistant. Potent CYP2C9 inhibitor - increases warfarin and phenytoin levels significantly.' },
        'Itraconazole': { class:'Triazole antifungal', mechanism:'Inhibits fungal CYP51 → blocks ergosterol synthesis. Broader spectrum than fluconazole (includes Aspergillus). Highly lipophilic → high tissue concentrations.', indications:['Aspergillosis (oral step-down)','Onychomycosis','Sporotrichosis','Histoplasmosis','Candidiasis (fluconazole-resistant)'], sideEffects:['GI upset','Hepatotoxicity','Negative inotropic effect (CHF - black box)','Potent CYP3A4 inhibitor','Peripheral oedema'], contraindications:['Heart failure (black box)','Pregnancy'], dose:'Capsules: 100-200 mg twice daily WITH fatty meal; Solution: 100-200 mg/day fasted', mnemonics:'ITRAconazole = It Takes Really Acidic stomach for capsule absorption', notes:'Capsules need food AND acid. Oral solution: take fasted (opposite to capsules). Negative inotrope - avoid in CHF. Nail pulse therapy: 200 mg twice daily 1 week/month.' },
        'Voriconazole': { class:'Second-generation triazole antifungal', mechanism:'Inhibits fungal CYP51 with greater potency. Active against Aspergillus, fluconazole-resistant Candida, Fusarium, Scedosporium.', indications:['Invasive aspergillosis (drug of choice)','Non-albicans Candida','Fusariosis','Scedosporiosis'], sideEffects:['Visual disturbances/photopsia (30% - transient)','Hepatotoxicity','QT prolongation','Phototoxicity/squamous cell carcinoma (long-term)','Hallucinations','Periostitis (long-term)'], contraindications:['Concurrent rifampin or carbamazepine','QT prolongation','Pregnancy'], dose:'IV: 6 mg/kg q12h x2 loading then 4 mg/kg q12h; Oral: 200-300 mg twice daily', mnemonics:'VORIconazole = VORtex of VISion changes (photopsia ~30 min post-dose)', notes:'Drug of choice for invasive aspergillosis. Visual disturbances in ~30% - transient. TDM recommended (trough 1-5.5 mg/L). Long-term: squamous cell carcinoma and periostitis risk.' },
        'Caspofungin': { class:'Echinocandin antifungal', mechanism:'Inhibits beta-(1,3)-D-glucan synthase → blocks fungal cell wall synthesis (no human equivalent of target). Fungicidal vs Candida, fungistatic vs Aspergillus.', indications:['Invasive candidiasis (first-line in ICU)','Candidaemia','Aspergillosis (salvage)','Febrile neutropenia (empirical)'], sideEffects:['GI upset','Hepatotoxicity','Infusion reactions','Hypokalaemia'], contraindications:['Severe hepatic failure','Concurrent cyclosporine (hepatotoxicity)'], dose:'70 mg IV loading day 1 then 50 mg IV once daily', mnemonics:'CASPofungin = Cell wAll Synthesis Prevention', notes:'Excellent safety vs amphotericin B. Not active against Cryptococcus or Mucor. IV only. Good for Candida biofilms.' },
        'Terbinafine': { class:'Allylamine antifungal', mechanism:'Inhibits squalene epoxidase → blocks ergosterol synthesis → squalene accumulates (toxic). Fungicidal against dermatophytes.', indications:['Onychomycosis (drug of choice)','Tinea pedis/cruris/corporis','Tinea capitis (oral)'], sideEffects:['GI upset','Hepatotoxicity (rare - monitor LFTs)','Taste disturbance (dysgeusia - may persist months)'], contraindications:['Pre-existing liver disease','CYP2D6 substrates (inhibitor)'], dose:'Onychomycosis: 250 mg once daily for 6 weeks (fingernails) to 12 weeks (toenails)', mnemonics:'TERBInafine = Tinea and nails = drug of choice for onychomycosis', notes:'Drug of choice for onychomycosis - superior cure rates to azoles. Taste disturbance may persist after stopping. CYP2D6 inhibitor.' },
        'Griseofulvin': { class:'Antifungal antibiotic / Antimitotic', mechanism:'Binds fungal tubulin → inhibits mitosis. Deposits in keratin of growing hair, skin, nails.', indications:['Tinea capitis (drug of choice in children)','Tinea corporis/cruris/pedis (oral when topical fails)'], sideEffects:['GI upset','Headache (common)','Photosensitivity','CYP inducer (reduces warfarin/OCP)','Porphyria precipitation'], contraindications:['Pregnancy','Porphyria','Hepatic failure'], dose:'Tinea capitis: 10-20 mg/kg/day with fatty food for 6-12 weeks', mnemonics:'GRISEOfulvin = GRISLY scalp = tinea capitis drug of choice', notes:'Take with fatty food (fat-dependent absorption). CYP inducer - reduces warfarin and OCP. Not active against Candida or Aspergillus.' },
        'Flucytosine (5-FC)': { class:'Pyrimidine analogue antifungal', mechanism:'Enters fungal cells via cytosine permease → deaminated to 5-FU → inhibits thymidylate synthase → blocks DNA synthesis. Fungistatic. Never used alone (rapid resistance).', indications:['Cryptococcal meningitis (combined with amphotericin B)','Candida infections (combination)'], sideEffects:['Bone marrow suppression (converted to 5-FU - monitor CBC)','GI upset','Hepatotoxicity'], contraindications:['Severe renal failure (dose-adjust by GFR)','Concurrent myelosuppressives'], dose:'100 mg/kg/day in 4 divided doses for 2 weeks (with amphotericin B)', mnemonics:'5-FC = Fungi Convert to 5-FU inside cells', notes:'Never monotherapy. Combination with amphotericin B essential for cryptococcal meningitis. Monitor blood levels (25-50 mcg/mL) and CBC.' },
        'Nystatin': { class:'Polyene antifungal (topical/mucosal)', mechanism:'Binds ergosterol → forms membrane pores → cell lysis. Too toxic for systemic use. Not absorbed orally.', indications:['Oropharyngeal candidiasis (swish and swallow)','Vaginal candidiasis (pessaries)','Skin candidiasis (topical)'], sideEffects:['GI upset (high oral doses)','Local irritation'], contraindications:['Systemic use (haemolytic)'], dose:'Oral: 500,000 units swish and swallow 4 times daily; Topical: 100,000 units/g cream', mnemonics:'NYSTatin = NY STAYS in gut (not absorbed = safe mucosal use)', notes:'Not absorbed - safe for mucosal candidiasis without systemic toxicity. Swish and swallow for oral thrush.' },
        'Chloroquine': { class:'4-Aminoquinoline antimalarial', mechanism:'Concentrates in Plasmodium food vacuole → inhibits haem polymerisation → toxic haem accumulates → kills parasite.', indications:['Malaria (chloroquine-sensitive P. vivax/ovale/malariae)','Malaria prophylaxis','RA (DMARD)','SLE/DLE','Amoebic hepatitis'], sideEffects:['GI upset','Pruritus (especially Africans)','Retinopathy (prolonged - irreversible)','QT prolongation/cardiomyopathy','Psychosis/seizures'], contraindications:['Retinal changes','P. falciparum (widespread resistance)','QT prolongation'], dose:'Treatment: 600 mg day 1, 300 mg at 6 hrs then 300 mg days 2-3; Prophylaxis: 300 mg weekly', mnemonics:'CHLOROquine = CHLORO(phyll) green = retina damage (annual eye check)', notes:'P. falciparum resistance widespread. Safe in pregnancy. Annual ophthalmology for long-term use (>5 mg/kg/day).' },
        'Metronidazole': { class:'Nitroimidazole antibiotic/antiprotozoal', mechanism:'Reduced by anaerobic organisms to cytotoxic nitro radicals → DNA strand breaks → cell death. Active only under anaerobic conditions.', indications:['Anaerobic bacterial infections','C. difficile colitis (oral)','Bacterial vaginosis (drug of choice)','Trichomonas vaginalis (drug of choice)','Amoebiasis','Giardiasis (drug of choice)','H. pylori eradication'], sideEffects:['Metallic taste (characteristic)','GI upset','Disulfiram-like reaction with alcohol','Peripheral neuropathy (prolonged)','Dark urine (harmless)'], contraindications:['First trimester pregnancy','Alcohol consumption','Concurrent lithium'], dose:'Anaerobic: 500 mg IV/oral every 8 hours; Giardia: 2 g single dose; BV: 400 mg twice daily x7 days', mnemonics:'METRO = Metallic taste + Reacts with alcohol + Treats anaerobes/protozoa', notes:'STRICT alcohol prohibition during and 48 hours after treatment. Safe after first trimester pregnancy. Oral equals IV efficacy.' },

        // ── BATCH 4: ANTIFUNGAL / ANTIVIRAL / ANTIPROTOZOAL (1–50) ──
        'Hamycin': { class:'Polyene antifungal antibiotic', mechanism:'Binds ergosterol in fungal membrane → forms pores → cell lysis. Similar to amphotericin B but used topically only.', indications:['Vaginal candidiasis (pessaries)','Oral candidiasis (lozenges)','Skin candidiasis (topical)'], sideEffects:['Local irritation','GI upset (if swallowed)'], contraindications:['Systemic use'], dose:'Vaginal pessaries: 1 pessary at night for 14 days; Topical: apply twice daily', mnemonics:'HAMycin = HAMster-sized spectrum (topical polyene like nystatin)', notes:'Mainly used in India and Southeast Asia. Similar to nystatin — not absorbed, used only topically/mucosally. Not used systemically due to toxicity.' },
        'Clotrimazole': { class:'Imidazole antifungal (topical)', mechanism:'Inhibits fungal CYP51 → blocks ergosterol synthesis → membrane disruption. Fungistatic at low, fungicidal at high concentrations.', indications:['Vulvovaginal candidiasis (topical/pessary)','Oropharyngeal candidiasis (oral troches)','Tinea pedis/cruris/corporis (topical)','Pityriasis versicolor'], sideEffects:['Local burning/irritation','Erythema','Peeling'], contraindications:['Systemic use (hepatotoxic)','First trimester pregnancy (pessary — caution)'], dose:'VVC: 500 mg pessary single dose or 100 mg for 6 nights; Topical: 1% cream twice daily for 2–4 weeks', mnemonics:'CLOTRIMAzole = CLOT = CLOse The Ring (azole ring blocks ergosterol)', notes:'Most widely used topical antifungal. No significant systemic absorption from skin/vaginal use. Oral troches for OPC: dissolve slowly in mouth 5 times/day. Avoid use during menstruation (pessaries). Do not use latex condoms/diaphragms with topical clotrimazole (oil base damages latex).' },
        'Miconazole': { class:'Imidazole antifungal (topical/oral gel)', mechanism:'Inhibits fungal CYP51 → blocks ergosterol synthesis. Also disrupts fungal cell wall.', indications:['Oropharyngeal candidiasis (oral gel)','Vaginal candidiasis (cream/ovules)','Tinea infections (topical)','Nappy rash (Candida)'], sideEffects:['Local irritation','GI upset (oral gel)','Drug interactions (oral gel — absorbed enough to inhibit CYP2C9/CYP3A4 → increases warfarin significantly)'], contraindications:['Oral gel in infants <4 months (aspiration risk)','Concurrent warfarin (significant interaction with oral gel)'], dose:'Oral gel: 2.5 mL 4 times daily; VVC: 1200 mg ovule single dose or 200 mg for 3 nights', mnemonics:'MICONazole = MICRO absorbed = oral gel has systemic drug interactions', notes:'Oral gel has significant systemic absorption — warfarin interaction is clinically important (can double INR). Inform patients on anticoagulants. Topical cream has minimal absorption. Available OTC in many countries.' },
        'Econazole': { class:'Imidazole antifungal (topical)', mechanism:'Inhibits fungal CYP51 → blocks ergosterol synthesis. Good penetration through skin.', indications:['Tinea pedis/cruris/corporis','Pityriasis versicolor','Cutaneous candidiasis','Vaginal candidiasis (pessary)'], sideEffects:['Local burning/itching','Erythema','Contact dermatitis (rare)'], contraindications:['Known imidazole allergy'], dose:'1% cream applied twice daily for 2–4 weeks; Pessary: 150 mg for 3 nights', mnemonics:'ECONazole = ECONomical broad antifungal (cheap and effective topically)', notes:'Good penetration through stratum corneum. Effective against dermatophytes and Candida. Less available in some countries but widely used in Europe. No significant systemic absorption.' },
        'Ketoconazole': { class:'Imidazole antifungal (oral/topical)', mechanism:'Inhibits fungal CYP51 → blocks ergosterol synthesis. Also inhibits adrenal and gonadal steroidogenesis at high doses.', indications:['Seborrhoeic dermatitis (shampoo/cream — topical)', 'Pityriasis versicolor (topical)', 'Cushings syndrome (off-label — inhibits cortisol synthesis)', 'Prostate cancer (off-label — anti-androgen)'], sideEffects:['Hepatotoxicity (serious — FDA black box warning; oral use restricted)','Adrenal suppression','Gynaecomastia (anti-androgen effect)','Drug interactions (potent CYP3A4 inhibitor)','QT prolongation'], contraindications:['Oral use in fungal infections (FDA restricted to last resort only)','Concurrent CYP3A4 substrates (QT-prolonging drugs)','Hepatic disease'], dose:'Shampoo: 2% apply twice weekly; Cream: 2% once or twice daily; Oral: 200–400 mg once daily (restricted)', mnemonics:'KETOconazole = KETO = KETOsteroid inhibitor (cortisol, testosterone)', notes:'Oral use severely restricted by FDA due to fatal hepatotoxicity. 2% shampoo remains widely used for seborrhoeic dermatitis and dandruff — minimal systemic absorption. Topical cream still used for skin fungal infections. Historical first-line systemic azole — now replaced by fluconazole and itraconazole.' },
        'Posaconazole': { class:'Second-generation triazole antifungal', mechanism:'Inhibits fungal CYP51 with high potency. Broadest-spectrum triazole — active against Aspergillus, Candida, Mucor, Fusarium, Zygomycetes.', indications:['Prophylaxis in high-risk haematology patients (neutropenia, GVHD)','Aspergillosis (salvage)','Mucormycosis (drug of choice — oral alternative to amphotericin B)','Candidiasis (refractory)'], sideEffects:['GI upset','Hepatotoxicity','QT prolongation','Drug interactions (CYP3A4 inhibitor)','Headache'], contraindications:['Concurrent ergot alkaloids, sirolimus, CYP3A4 substrates causing QT prolongation','Pregnancy'], dose:'Prophylaxis: 300 mg IV/delayed-release tablet once daily; Suspension: 200 mg 3 times daily with full meal', mnemonics:'POSAconazole = POSA = POSAd (covers Mucor — broadest triazole)', notes:'Only oral triazole with meaningful activity against Mucorales — important alternative to IV amphotericin B for mucormycosis. Delayed-release tablets and IV formulation have better bioavailability than oral suspension. Suspension requires fatty meal for absorption. Major prophylaxis drug for neutropenic haematology patients.' },
        'Micafungin': { class:'Echinocandin antifungal', mechanism:'Inhibits beta-(1,3)-D-glucan synthase → blocks fungal cell wall synthesis. Fungicidal against Candida, fungistatic against Aspergillus.', indications:['Invasive candidiasis including candidaemia','Oesophageal candidiasis','Prophylaxis in HSCT recipients','Aspergillosis (salvage)'], sideEffects:['GI upset','Hepatotoxicity (elevated LFTs)','Infusion reactions','Hypokalaemia'], contraindications:['Severe hepatic failure'], dose:'Invasive candidiasis: 100 mg IV once daily; HSCT prophylaxis: 50 mg IV once daily', mnemonics:'MICAFungin = MICA = Meets Invasive Candida Always (echinocandin)', notes:'Similar to caspofungin — same class, same mechanism. No oral formulation. IV only. No dose adjustment needed for renal failure. Approved for HSCT prophylaxis. Minimal drug interactions compared to azoles.' },
        'Anidulafungin': { class:'Echinocandin antifungal', mechanism:'Inhibits beta-(1,3)-D-glucan synthase → blocks fungal cell wall synthesis. Unique PK: hepatic metabolism NOT required — degraded chemically in plasma.', indications:['Invasive candidiasis including candidaemia','Oesophageal candidiasis'], sideEffects:['GI upset','Hepatotoxicity (less than caspofungin)','Infusion reactions (histamine-like)'], contraindications:['Hypersensitivity to echinocandins'], dose:'Loading: 200 mg IV day 1; Maintenance: 100 mg IV once daily', mnemonics:'ANIDULAfungin = ANID = No hepatic metabolism (plasma degradation — unique)', notes:'Unique pharmacokinetics — undergoes slow chemical degradation in plasma, not hepatic metabolism. No dose adjustment in hepatic impairment. Minimal drug interactions. No oral form. Slightly longer loading dose regimen than other echinocandins.' },
        'Naftifine': { class:'Allylamine antifungal (topical)', mechanism:'Inhibits squalene epoxidase → blocks ergosterol synthesis → squalene accumulates (toxic). Fungicidal against dermatophytes. Fungistatic against Candida.', indications:['Tinea pedis/cruris/corporis (topical)','Cutaneous candidiasis (topical)'], sideEffects:['Local burning/itching','Dryness','Erythema'], contraindications:['Known allylamine allergy'], dose:'1% cream/gel: apply once daily for 2–4 weeks', mnemonics:'NAFTIfine = NAFTI = NAil and Foot TInea (topical allylamine)', notes:'Topical allylamine — same mechanism as terbinafine. Anti-inflammatory properties in addition to antifungal. Once-daily application convenient. Not absorbed systemically to significant levels. Less widely used than terbinafine cream.' },
        'Ciclopirox': { class:'Hydroxypyridinone antifungal (topical)', mechanism:'Chelates polyvalent metal ions → inhibits metal-dependent enzymes in fungi → disrupts multiple metabolic pathways. Broad-spectrum fungicidal.', indications:['Onychomycosis (nail lacquer)', 'Tinea pedis/cruris/corporis', 'Cutaneous candidiasis', 'Seborrhoeic dermatitis (shampoo)', 'Pityriasis versicolor'], sideEffects:['Local irritation','Periungual erythema (nail lacquer)'], contraindications:['Hypersensitivity'], dose:'Nail lacquer (8%): apply daily for up to 48 weeks; Cream (1%): twice daily', mnemonics:'CICLOpirox = CICLO = CIrcular nail (nail lacquer antifungal)', notes:'Nail lacquer (8% ciclopirox) is the only topical treatment approved for mild-moderate onychomycosis — inferior to oral terbinafine/itraconazole for severe cases. Apply to nail and 5 mm of surrounding skin. Remove weekly with alcohol. Broad spectrum — covers dermatophytes, Candida, and some bacteria.' },
        'Tolnaftate': { class:'Thiocarbamate antifungal (topical)', mechanism:'Inhibits squalene epoxidase in dermatophytes → blocks ergosterol synthesis. Active only against dermatophytes — NOT Candida.', indications:['Tinea pedis (athletes foot)', 'Tinea cruris (jock itch)', 'Tinea corporis (ringworm)', 'Prevention of tinea pedis recurrence'], sideEffects:['Mild local irritation'], contraindications:['Candidal infections (inactive against Candida)','Nail infections (poor penetration)'], dose:'1% cream/powder/spray: apply twice daily for 2–4 weeks', mnemonics:'TOLNAFtate = TOL(d) NAil Fungi Away (dermatophytes only)', notes:'OTC antifungal widely available. Active ONLY against dermatophytes — ineffective for Candida infections (unlike azoles). Good for athletes foot and jock itch. Powder formulation useful for prevention. Not effective for nail infections.' },
        'Undecylenic acid': { class:'Fatty acid antifungal (topical)', mechanism:'Disrupts fungal membrane integrity. Fungistatic. Active against dermatophytes only.', indications:['Tinea pedis (mild)','Tinea cruris','Prevention of fungal infections (feet)'], sideEffects:['Local irritation','Skin sensitisation'], contraindications:['Nail infections','Broken/inflamed skin','Children <2 years'], dose:'Topical preparations: apply twice daily', mnemonics:'UNDECYLenic = UNDER your feet (old-fashioned foot fungus treatment)', notes:'One of the oldest antifungals. Weaker than modern azoles and allylamines. Found in many OTC foot powders and sprays. Mainly used for mild tinea pedis or prevention. Not for nail infections.' },
        'Amodiaquine': { class:'4-Aminoquinoline antimalarial', mechanism:'Same as chloroquine — inhibits haem polymerisation in Plasmodium food vacuole → toxic haem accumulates.', indications:['Uncomplicated P. falciparum malaria (in combination with artesunate — ASAQ)','Used in sub-Saharan Africa where chloroquine resistance is high'], sideEffects:['GI upset','Agranulocytosis (rare but serious — limits prophylactic use)','Hepatotoxicity','Pruritus'], contraindications:['Not for prophylaxis (agranulocytosis risk)','Hepatic disease','Previous amodiaquine toxicity'], dose:'ASAQ combination: amodiaquine 10 mg/kg/day for 3 days', mnemonics:'AMODIAquine = AMODI = AMOre active than chloroquine against resistant strains', notes:'Not used as monotherapy or prophylaxis due to agranulocytosis risk. Used in combination with artesunate (ASAQ) — a WHO-recommended ACT for falciparum malaria in Africa. Partially active against chloroquine-resistant strains.' },
        'Quinine': { class:'Quinoline methanol antimalarial', mechanism:'Inhibits haem polymerisation in Plasmodium → toxic haem accumulates. Also intercalates DNA. Mechanism not fully elucidated.', indications:['Severe/complicated P. falciparum malaria (IV — with doxycycline or clindamycin)','Uncomplicated malaria (oral — when ACT not available)','Nocturnal leg cramps (historical — now avoided due to toxicity)'], sideEffects:['Cinchonism (tinnitus, headache, nausea, visual disturbances — dose-related)','QT prolongation (cardiac arrhythmias)','Hypoglycaemia (stimulates insulin secretion)','Haemolysis (G6PD deficiency)','Blackwater fever (massive haemolysis)'], contraindications:['QT prolongation','Myasthenia gravis','Optic neuritis','G6PD deficiency (relative)'], dose:'Severe malaria: 20 mg/kg IV loading then 10 mg/kg every 8 hours; Oral: 600 mg every 8 hours for 7 days', mnemonics:'QUINine = QUINessential old antimalarial — QUIN(ch) = cinchonism side effects', notes:'Oldest antimalarial — from cinchona bark. IV quinine still used for severe malaria (alongside IV artesunate). Cinchonism at therapeutic doses — tinnitus is an early warning sign. Hypoglycaemia especially in pregnancy. Replaced by ACTs for uncomplicated malaria. QT monitoring essential with IV use.' },
        'Mefloquine': { class:'Aryl amino alcohol antimalarial', mechanism:'Inhibits haem polymerisation. Mechanism not fully understood. Active against asexual blood stages of P. falciparum including multidrug-resistant strains.', indications:['Malaria prophylaxis (areas with chloroquine-resistant P. falciparum)','Uncomplicated P. falciparum malaria (treatment)'], sideEffects:['Neuropsychiatric effects (nightmares, anxiety, depression, psychosis, seizures — black box warning)','GI upset','QT prolongation','Dizziness'], contraindications:['Psychiatric disorders (black box)','Seizure disorders','Cardiac conduction abnormalities','Jobs requiring fine coordination (pilots, divers)'], dose:'Prophylaxis: 250 mg orally once weekly (start 2 weeks before travel); Treatment: 25 mg/kg in divided doses over 24 hours', mnemonics:'MEFLOquine = MEFLO = Mental Effects (neuro-psychiatric — black box warning)', notes:'Black box warning: serious neuropsychiatric adverse effects — depression, psychosis, suicidal ideation. May persist after stopping. Once-weekly prophylaxis convenience but side effects limit use. Must start 2 weeks before travel. Not for aviation or diving personnel. Avoid in first trimester pregnancy (limited data).' },
        'Halofantrine': { class:'Phenanthrene methanol antimalarial', mechanism:'Inhibits haem polymerisation. Active against multidrug-resistant P. falciparum.', indications:['Uncomplicated P. falciparum malaria (largely abandoned due to cardiac toxicity)'], sideEffects:['QT prolongation (serious — potentially fatal cardiac arrhythmias)', 'GI upset', 'Abdominal pain'], contraindications:['QT prolongation (absolute)', 'Family history of cardiac arrhythmias', 'Concurrent mefloquine (fatal cardiac interaction)', 'Pregnancy'], dose:'500 mg orally every 6 hours for 3 doses; repeat in 1 week (fasted)', mnemonics:'HALOfantrine = HALO of HARM to heart (QT prolongation — cardiac risk)', notes:'Largely abandoned due to unpredictable QT prolongation and fatal arrhythmias. Cannot be predicted even with ECG screening. Particularly dangerous when combined with mefloquine. WHO does not recommend for routine use. Only used when no alternatives available with full cardiac monitoring.' },
        'Lumefantrine': { class:'Aryl amino alcohol antimalarial', mechanism:'Inhibits haem polymerisation. Always used in combination with artemether (never alone). Provides long-lasting blood schizonticidal activity.', indications:['Uncomplicated P. falciparum malaria (only as artemether-lumefantrine — Coartem, the most widely used ACT)'], sideEffects:['GI upset','Headache','Dizziness','QT prolongation (less than halofantrine)'], contraindications:['QT prolongation (caution)','First trimester pregnancy (limited data — use if benefit outweighs risk)'], dose:'Artemether-lumefantrine (Coartem): 4 tablets at 0, 8, 24, 36, 48, 60 hours (adult dose); take with fatty food', mnemonics:'LUMEfantrine = LUME = LUMinary partner of artemether (Coartem)', notes:'Never used as monotherapy — always with artemether. Coartem (artemether-lumefantrine) is the most widely used ACT globally. Must be taken with fatty food (increases lumefantrine absorption 16-fold). 6-dose regimen over 3 days. Preferred ACT in many countries including WHO first-line recommendation.' },
        'Artemisinin': { class:'Sesquiterpene lactone endoperoxide antimalarial', mechanism:'Activated by intraparasitic haem → produces free radicals → alkylates parasite proteins → rapid schizonticidal effect. Fastest-acting antimalarial. Active against all Plasmodium stages.', indications:['Base compound — clinical use via derivatives (artesunate, artemether, dihydroartemisinin)','Used in traditional Chinese medicine'], sideEffects:['GI upset','Neurotoxicity (animal data — not confirmed in humans)','QT prolongation (mild)'], contraindications:['First trimester pregnancy (animal teratogenicity — use if life-threatening)'], dose:'Not used clinically — precursor to derivatives', mnemonics:'ARTEMIsinin = ARTEMI = ARTEMIs (goddess of the moon) — derived from sweet wormwood', notes:'Isolated from Artemisia annua (sweet wormwood). Nobel Prize 2015 (Tu Youyou). Not used directly — clinical use via water-soluble artesunate (IV) and lipid-soluble artemether (oral/IM). Short half-life necessitates combination with longer-acting partner drugs (ACT).' },
        'Artesunate': { class:'Artemisinin derivative / Water-soluble endoperoxide antimalarial', mechanism:'Prodrug hydrolysed to dihydroartemisinin → free radical generation → kills parasite rapidly. IV formulation penetrates brain — useful in cerebral malaria.', indications:['Severe/complicated P. falciparum malaria (IV — drug of choice, replaced quinine)','Uncomplicated malaria (oral — as part of ACT)'], sideEffects:['GI upset','Haemolysis (delayed — post-artesunate delayed haemolysis in severe malaria treated with IV artesunate)','Neurotoxicity (animal — not confirmed in clinical doses)'], contraindications:['Allergy to artemisinins','First trimester pregnancy (relative — use if life-threatening)'], dose:'Severe malaria: 2.4 mg/kg IV at 0, 12, 24 hours then once daily; switch to oral ACT when able', mnemonics:'ARTEsunate = ARTE = IV ARTE for severe malaria (replaced IV quinine)', notes:'IV artesunate is now WHO first-line for severe malaria, replacing IV quinine (more effective, safer). Delayed haemolysis occurs 2–3 weeks after IV treatment — monitor Hb at weeks 2–4. Post-artesunate delayed haemolysis: occurs in hyperparasitaemic patients — explain to patients before discharge.' },
        'Artemether': { class:'Artemisinin derivative / Lipid-soluble endoperoxide antimalarial', mechanism:'Prodrug hydrolysed to dihydroartemisinin. Lipid-soluble — good IM bioavailability and oral absorption. Rapid schizonticidal effect.', indications:['Uncomplicated P. falciparum malaria (oral — as artemether-lumefantrine, Coartem)','Severe malaria (IM — when IV artesunate not available)'], sideEffects:['GI upset','Dizziness','QT prolongation (mild)','Neurotoxicity (animal — debated in humans)'], contraindications:['First trimester pregnancy (relative)','Known artemisinin allergy'], dose:'Severe malaria (IM): 3.2 mg/kg loading then 1.6 mg/kg daily; Oral (Coartem): 4 tablets twice daily for 3 days', mnemonics:'ARTEMether = ARTEM = ARTEMether = Lipid partner in Coartem', notes:'IM artemether is an alternative to IV artesunate when IV access not available. Oral form exclusively used as artemether-lumefantrine (Coartem). Take with fatty food. Shorter half-life than lumefantrine — the lumefantrine component prevents recrudescence.' },
        'Pyrimethamine': { class:'Dihydrofolate reductase inhibitor / Antiprotozoal-antimalarial', mechanism:'Inhibits plasmodial dihydrofolate reductase (DHFR) → blocks folate synthesis → inhibits DNA synthesis. Synergistic with sulfonamides (sequential blockade of folate pathway).', indications:['Toxoplasmosis (with sulfadiazine + leucovorin — drug of choice)','Malaria prophylaxis (with sulfadoxine — Fansidar, historical)','PCP prophylaxis (alternative)'], sideEffects:['Bone marrow suppression (folate deficiency — give leucovorin)','Megaloblastic anaemia','Thrombocytopenia','GI upset','Rash'], contraindications:['Megaloblastic anaemia','First trimester pregnancy','Folate deficiency'], dose:'Toxoplasmosis: 200 mg loading then 75 mg/day orally (with sulfadiazine + leucovorin 10–25 mg/day)', mnemonics:'PYRImethamine = PYRI = PYRImidine blocker (DHFR inhibitor) + leucovorin rescue', notes:'Always give leucovorin (folinic acid) to prevent bone marrow suppression — pyrimethamine blocks folate reduction, so leucovorin (pre-reduced folate) bypasses the block. Does NOT affect humans significantly (our DHFR has much lower affinity). Drug of choice for toxoplasmosis in combination.' },
        'Proguanil': { class:'Biguanide antimalarial / DHFR inhibitor (prodrug)', mechanism:'Prodrug — cycloguanil (active metabolite, via CYP2C19) inhibits plasmodial DHFR → blocks folate synthesis. Also has direct antiparasitic effect independent of cycloguanil.', indications:['Malaria prophylaxis (combined with atovaquone — Malarone)','Malaria prophylaxis (historical alone or with chloroquine)'], sideEffects:['GI upset (mouth ulcers, nausea)','Alopecia (rare, with long-term use)'], contraindications:['Severe renal failure (as Malarone — reduce dose)','CYP2C19 poor metabolisers (reduced efficacy — parent compound still has some activity)'], dose:'Malarone (atovaquone 250 mg + proguanil 100 mg): 1 tablet daily (start 1–2 days before, continue 7 days after travel)', mnemonics:'PROguanil = PRO = PROdrug → cycloguanil; MALARONE with atovaquone', notes:'As Malarone (with atovaquone): first-line malaria prophylaxis — start 1–2 days before travel (vs 1–2 weeks for mefloquine). Well tolerated. CYP2C19 poor metabolisers make less cycloguanil — proguanil itself retains some efficacy.' },
        'Atovaquone': { class:'Hydroxynaphthoquinone antiprotozoal-antimalarial', mechanism:'Inhibits mitochondrial electron transport (cytochrome bc1 complex/Complex III) → disrupts mitochondrial membrane potential → blocks pyrimidine synthesis in Plasmodium and Pneumocystis.', indications:['Malaria prophylaxis and treatment (with proguanil — Malarone)','PCP treatment and prophylaxis (with proguanil — Mepron)','Toxoplasmosis (alternative)','Babesiosis (with azithromycin)'], sideEffects:['GI upset (nausea, diarrhoea — take with fatty food)','Headache','Rash','Elevated LFTs'], contraindications:['Severe renal failure (not studied)','Concurrent rifampin/rifabutin (reduces atovaquone levels by 50%)'], dose:'Malarone: 250 mg/100 mg once daily; PCP treatment: 750 mg twice daily with food', mnemonics:'ATOVAquone = ATOVA = ATP(mitochondrial) Obliterator (blocks electron transport)', notes:'Must be taken with fatty food — bioavailability doubles with high-fat meal. Rifampin dramatically reduces levels — avoid combination. Resistance develops rapidly as monotherapy — always combine. Oral suspension (Mepron) for PCP has better bioavailability than tablets.' },
        'Primaquine': { class:'8-Aminoquinoline antimalarial / Gametocytocidal', mechanism:'Mechanism not fully understood — metabolites disrupt mitochondrial electron transport. Unique: active against dormant liver stages (hypnozoites) of P. vivax/ovale AND gametocytes of P. falciparum.', indications:['Radical cure of P. vivax and P. ovale (prevents relapse — kills hypnozoites)','Malaria prophylaxis (terminal prophylaxis after travel)','Gametocytocidal — reduces transmission of P. falciparum'], sideEffects:['Haemolytic anaemia (G6PD deficiency — MUST test G6PD before use)','Methaemoglobinaemia','GI upset (abdominal cramps, nausea)','Leucopenia'], contraindications:['G6PD deficiency (absolute — severe haemolysis)','Pregnancy (G6PD status of fetus unknown)','Autoimmune conditions'], dose:'P. vivax radical cure: 15 mg base/day for 14 days (or 30 mg/day for 7 days in Oceania); with chloroquine/ACT', mnemonics:'PRIMAquine = PRIMA = Primum (first) to kill hypnozoites + G6PD screen essential', notes:'MUST check G6PD before prescribing — haemolysis in G6PD deficiency can be severe/fatal. Only drug active against dormant hypnozoites (P. vivax/ovale liver stages) — essential for preventing relapse. Tafenoquine is a newer alternative (single dose). Give with meals to reduce GI upset.' },
        'Tafenoquine': { class:'8-Aminoquinoline antimalarial (long-acting)', mechanism:'Same as primaquine — metabolites disrupt mitochondrial function. Kills hypnozoites of P. vivax/ovale and gametocytes. Single-dose regimen due to very long half-life (~14–19 days).', indications:['Radical cure of P. vivax malaria (single dose — alternative to 14-day primaquine)','Malaria prophylaxis'], sideEffects:['Haemolytic anaemia (G6PD deficiency — MUST test G6PD before use)','Methaemoglobinaemia','GI upset','Psychiatric effects (anxiety, depression)','Vortex keratopathy (corneal deposits — reversible)'], contraindications:['G6PD deficiency (absolute)','Pregnancy and breastfeeding','Psychiatric disorders'], dose:'Radical cure: 300 mg single dose (with chloroquine); Prophylaxis: 200 mg weekly', mnemonics:'TAFEnoquine = TAFE = Take A Few (1 dose) — single dose instead of 14-day course', notes:'Major advantage over primaquine: single dose for radical cure (vs 14 days). G6PD testing mandatory — even intermediate G6PD deficiency can cause haemolysis (tafenoquine is more haemolytic than primaquine). Corneal deposits (vortex keratopathy) — cosmetically concerning but reversible. Not recommended in G6PD <70% normal.' },
        'Zidovudine (AZT)': { class:'Nucleoside Reverse Transcriptase Inhibitor (NRTI) / Antiretroviral', mechanism:'Thymidine analogue — phosphorylated to triphosphate → incorporated into viral DNA → chain termination (lacks 3-OH group → no further extension). Inhibits HIV reverse transcriptase.', indications:['HIV infection (part of ART combinations)','Prevention of mother-to-child transmission (PMTCT) of HIV','Post-exposure prophylaxis (PEP)'], sideEffects:['Bone marrow suppression (anaemia, neutropenia — major dose-limiting toxicity)','Lactic acidosis with hepatic steatosis (class effect — mitochondrial toxicity)','Lipoatrophy (fat loss from face, limbs — cosmetically distressing)','Nausea/GI upset','Headache','Myopathy (long-term)'], contraindications:['Severe anaemia or neutropenia','Concurrent stavudine (antagonistic)'], dose:'300 mg orally twice daily (as part of ART)', mnemonics:'ZIDOvudine = ZID = Zero In DNA (chain terminator) + haematological toxicity', notes:'First antiretroviral approved (1987). Now mainly used in PMTCT and PEP — replaced in standard ART by tenofovir (less toxic). Anaemia occurs in ~1–4% — monitor CBC. Antagonistic with stavudine (d4T) — never combine. Mitochondrial toxicity causes lactic acidosis and lipoatrophy with long-term use.' },
        'Lamivudine (3TC)': { class:'Nucleoside Reverse Transcriptase Inhibitor (NRTI) / Antiretroviral', mechanism:'Cytidine analogue — phosphorylated to triphosphate → chain termination of HIV reverse transcriptase. Also active against HBV reverse transcriptase.', indications:['HIV infection (backbone of many ART regimens)','Hepatitis B infection (suppresses HBV replication)'], sideEffects:['Well tolerated — minimal toxicity profile','Headache','GI upset (mild)','Lactic acidosis (rare — class effect)'], contraindications:['Hepatitis B patients: do not stop abruptly (HBV flare on discontinuation)'], dose:'HIV: 300 mg once daily or 150 mg twice daily; HBV: 100 mg once daily', mnemonics:'LAMIVudine = LAMI = Least Adverse NRTI (best tolerated)', notes:'Most well-tolerated NRTI. Dual activity: HIV and HBV. Resistance develops rapidly if used as HBV monotherapy (M204V/I mutation). In HIV/HBV coinfected patients, always use tenofovir-based regimen (tenofovir covers both). Abrupt discontinuation in HBV: risk of HBV flare — taper or switch.' },
        'Tenofovir (TDF)': { class:'Nucleotide Reverse Transcriptase Inhibitor (NtRTI) / Antiretroviral', mechanism:'Tenofovir disoproxil fumarate (prodrug) — hydrolysed to tenofovir → phosphorylated to diphosphate (active form) → competes with dATP → chain termination of HIV and HBV reverse transcriptase.', indications:['HIV infection (preferred backbone NRTI — most guidelines)', 'Hepatitis B infection (first-line — superior to lamivudine)','HIV pre-exposure prophylaxis (PrEP) — with emtricitabine'], sideEffects:['Nephrotoxicity (proximal tubular toxicity — Fanconi syndrome)','Decreased bone mineral density','GI upset','Lactic acidosis (rare)'], contraindications:['Severe renal failure (CrCl <30 mL/min — dose reduction or switch to TAF)','Concurrent nephrotoxins'], dose:'TDF: 300 mg orally once daily; TAF (tenofovir alafenamide): 25 mg once daily (newer, safer for bone/kidney)', mnemonics:'TENOfovir = TENO = TENOrus (bone) and rENO (kidney) — watch bone density and renal function', notes:'Preferred NRTI in most HIV guidelines. TDF (300 mg) vs TAF (25 mg — tenofovir alafenamide): TAF achieves higher intracellular levels with 90% lower plasma levels → less bone and kidney toxicity. Both active against HBV. PrEP: TDF/FTC (Truvada) reduces HIV acquisition by >90% in MSM.' },
        'Abacavir (ABC)': { class:'Nucleoside Reverse Transcriptase Inhibitor (NRTI) / Antiretroviral', mechanism:'Guanosine analogue — phosphorylated to carbovir triphosphate → chain termination of HIV reverse transcriptase.', indications:['HIV infection (part of ART — especially in patients with renal impairment where TDF is contraindicated)'], sideEffects:['Hypersensitivity reaction (HLA-B*5701 — potentially fatal; fever, rash, GI, respiratory symptoms in first 6 weeks)','GI upset','Increased cardiovascular risk (some studies)'], contraindications:['HLA-B*5701 positive (ABSOLUTE — fatal hypersensitivity)','Moderate-severe hepatic impairment'], dose:'600 mg once daily or 300 mg twice daily', mnemonics:'ABACavir = ABAC = ABC Always test Before Commencing (HLA-B*5701 test)', notes:'MUST test HLA-B*5701 before prescribing — if positive, NEVER use (fatal hypersensitivity reaction). If negative, risk is <1%. Hypersensitivity occurs in first 6 weeks — fever, rash, GI and respiratory symptoms. If suspected, stop immediately and NEVER rechallenge (fatal). Record allergy in notes permanently.' },
        'Emtricitabine (FTC)': { class:'Nucleoside Reverse Transcriptase Inhibitor (NRTI) / Antiretroviral', mechanism:'Cytidine analogue (fluorinated) — same mechanism as lamivudine but more potent. Active against HIV and HBV.', indications:['HIV infection (standard NRTI in most ART regimens — usually with TDF)', 'HIV PrEP (with TDF — Truvada)', 'Hepatitis B (alternative)'], sideEffects:['Skin hyperpigmentation (palms/soles — more common in non-white patients — benign)','GI upset (mild)','Lactic acidosis (rare — class effect)'], contraindications:['HBV coinfection: do not stop abruptly (HBV flare)','Severe renal failure (dose reduce)'], dose:'200 mg orally once daily', mnemonics:'EMTRIcitabine = EMTRI = Excellent Most Tolerated NRTI (like lamivudine but better)', notes:'Very similar to lamivudine — same resistance mutation (M184V). More potent against HIV. Well tolerated. Skin hyperpigmentation in darker-skinned patients is benign and not a reason to stop. Available as fixed-dose combinations: Truvada (TDF/FTC), Atripla (EFV/TDF/FTC), Biktarvy (BIC/TAF/FTC).' },
        'Stavudine (d4T)': { class:'Nucleoside Reverse Transcriptase Inhibitor (NRTI) / Antiretroviral', mechanism:'Thymidine analogue — phosphorylated to triphosphate → chain termination. Strong mitochondrial toxicity due to inhibition of mitochondrial DNA polymerase gamma.', indications:['HIV infection (historical — now phased out due to toxicity)', 'Still used in some resource-limited settings due to low cost'], sideEffects:['Peripheral neuropathy (dose-dependent — most common reason for discontinuation)','Lactic acidosis (highest risk among NRTIs)','Lipoatrophy (severe facial fat loss — disfiguring)','Lipodystrophy'], contraindications:['Concurrent zidovudine (antagonistic)','Pre-existing peripheral neuropathy','Pregnancy (lactic acidosis risk)'], dose:'30–40 mg orally twice daily', mnemonics:'STAvudine = STA = Scary Toxicity Alert (neuropathy + lipoatrophy + lactic acidosis)', notes:'WHO and most guidelines recommend phasing out d4T due to severe mitochondrial toxicity. Lipoatrophy is often irreversible even after stopping. Peripheral neuropathy improves slowly on stopping. Lactic acidosis can be fatal. Cheap — still used in some low-income countries.' },
        'Nevirapine': { class:'Non-nucleoside Reverse Transcriptase Inhibitor (NNRTI) / Antiretroviral', mechanism:'Non-competitive inhibitor — binds directly to HIV-1 reverse transcriptase at allosteric site (NNRTI binding pocket) → causes conformational change → reduces catalytic activity. NOT active against HIV-2.', indications:['HIV-1 infection (part of ART — now less preferred due to toxicity)','PMTCT — single dose at delivery (historical, now replaced by better regimens)'], sideEffects:['Rash (common — can progress to SJS/TEN — black box warning)', 'Hepatotoxicity (potentially fatal — especially in women with CD4 >250 and men with CD4 >400)', 'Drug interactions (CYP3A4 inducer + substrate)'], contraindications:['Women with CD4 >250 cells/μL (hepatotoxicity risk — black box warning)','Men with CD4 >400 cells/μL','Moderate-severe hepatic impairment','Concurrent rifampin (reduces NVP levels)'], dose:'Lead-in: 200 mg once daily for 14 days then 200 mg twice daily (or 400 mg XR once daily)', mnemonics:'NEVIRApine = NEVIRA = NEVER start in high CD4 females (hepatotoxicity)', notes:'Two-week lead-in dose required — reduces rash incidence. Black box warnings: (1) fatal hepatotoxicity, especially high CD4 patients; (2) severe rash including SJS. Largely replaced by efavirenz and newer NNRTIs. Single-dose NVP for PMTCT no longer recommended (resistance).' },
        'Efavirenz': { class:'Non-nucleoside Reverse Transcriptase Inhibitor (NNRTI) / Antiretroviral', mechanism:'Allosteric inhibitor of HIV-1 reverse transcriptase. Long half-life (~52 hours) allows once-daily dosing. Potent and durable.', indications:['HIV-1 infection (backbone NNRTI in many guidelines — especially resource-limited settings)','Available as fixed-dose Atripla (EFV + TDF + FTC)'], sideEffects:['CNS side effects (vivid dreams, dizziness, insomnia, impaired concentration — occur in 50%, usually resolve in 2–4 weeks)','Rash (less severe than nevirapine)','Teratogenicity (neural tube defects in animals — avoid in first trimester)','Dyslipidaemia'], contraindications:['First trimester pregnancy (teratogenicity — animal data)','Psychiatric disorders (psychosis, severe depression)','Concurrent drugs metabolised by CYP3A4/2B6'], dose:'600 mg orally once daily at bedtime (on empty stomach reduces CNS effects)', mnemonics:'EFAVIRenz = EFA = Evening (bedtime) Fix — CNS effects worst at bedtime so take then', notes:'Take at bedtime on empty stomach — CNS effects peak at 1–3 hours, sleep through them. CNS effects usually resolve by 2–4 weeks — counsel patients to persist. Long half-life = forgiving if dose missed. Now used less in high-income countries (replaced by integrase inhibitors) but remains WHO first-line in many resource-limited settings.' },
        'Etravirine': { class:'Second-generation NNRTI / Antiretroviral', mechanism:'Allosteric inhibitor of HIV-1 RT. Flexible binding — adapts to resistance mutations. Active against many NNRTI-resistant HIV strains.', indications:['HIV-1 infection in treatment-experienced patients with NNRTI resistance','Used with other active ARVs in salvage regimens'], sideEffects:['Rash (common — usually mild, self-limiting; SJS rare)','GI upset','Peripheral neuropathy','Drug interactions (complex — both inducer and inhibitor of CYP)'], contraindications:['Concurrent full-dose ritonavir, atazanavir/ritonavir, fosamprenavir/ritonavir (pharmacokinetic interactions)'], dose:'200 mg orally twice daily after meal', mnemonics:'ETRAVirine = EXTRA = EXTRAordinary flexibility against NNRTI-resistant strains', notes:'Must be taken after a meal (food increases absorption). Flexible benzimidazole ring adapts to RT mutations — overcomes common NNRTI resistance (K103N, Y181C). Used in treatment-experienced patients. Requires two or more other active ARVs for efficacy.' },
        'Rilpivirine': { class:'Second-generation NNRTI / Antiretroviral', mechanism:'Allosteric inhibitor of HIV-1 RT. Active against many first-generation NNRTI-resistant strains. More potent than efavirenz with better CNS tolerability.', indications:['HIV-1 infection (treatment-naive — with viral load <100,000 copies/mL and CD4 >200)','Long-acting injectable (with cabotegravir — monthly or every 2 months)'], sideEffects:['Depression','Insomnia','Rash (less than efavirenz/nevirapine)','QT prolongation','Drug interactions (acid-suppressing drugs reduce absorption)'], contraindications:['Baseline viral load >100,000 copies/mL (higher virological failure)','Concurrent PPIs (reduce rilpivirine absorption — cannot overcome with timing)','Rifampin (induces CYP3A4)'], dose:'25 mg orally once daily with a substantial meal (>533 kcal)', mnemonics:'RILPIVirine = RILPI = Rash Is Less Potent In (vs efavirenz CNS effects)', notes:'Must be taken with substantial meal — acid needed for absorption (PPIs are contraindicated, H2 antagonists only if spaced 12 hours). Long-acting injectable rilpivirine + cabotegravir (Cabenuva): monthly or every 2-month injection — revolutionary for adherence. Cannot use if baseline VL >100,000 or resistance to either drug.' },
        'Ritonavir': { class:'HIV Protease Inhibitor (PI) / Antiretroviral', mechanism:'Inhibits HIV-1 and HIV-2 aspartyl protease → prevents cleavage of Gag-Pol polyprotein → produces immature, non-infectious viral particles. Also: potent CYP3A4 inhibitor → used as pharmacokinetic booster for other PIs.', indications:['HIV infection (rarely used at full dose — GI toxicity)','Pharmacokinetic booster (100–200 mg/day) for other PIs (lopinavir, atazanavir, darunavir)'], sideEffects:['GI upset (severe at full dose — nausea, vomiting, diarrhoea, circumoral paraesthesias)','Lipodystrophy','Dyslipidaemia','Hepatotoxicity','Numerous drug interactions (potent CYP3A4 inhibitor)'], contraindications:['Full dose: GI intolerance is often limiting','Concurrent drugs metabolised by CYP3A4 (many — check interactions)'], dose:'Booster dose: 100 mg once or twice daily (with another PI); Full dose: 600 mg twice daily (rarely used)', mnemonics:'RITONavir = RITO = RITual boOster (CYP3A4 inhibitor that boosts other PIs)', notes:'Low-dose ritonavir (100 mg) used as pharmacokinetic booster — inhibits CYP3A4 → increases levels of co-administered PI → allows once-daily dosing and improved efficacy. Full therapeutic dose causes severe GI side effects. Cobicistat now preferred as a "cleaner" booster (no antiretroviral activity, fewer drug interactions).' },
        'Lopinavir': { class:'HIV Protease Inhibitor (PI) / Antiretroviral', mechanism:'Inhibits HIV aspartyl protease → immature viral particles. Available only as lopinavir/ritonavir (LPV/r) — ritonavir boosts lopinavir levels.', indications:['HIV infection (part of ART — especially in resource-limited settings and paediatrics)','Was used for COVID-19 (no proven benefit)'], sideEffects:['GI upset (diarrhoea — common)','Lipodystrophy','Dyslipidaemia (elevated triglycerides)','QT prolongation','PR interval prolongation','Drug interactions (CYP3A4 inducer + inhibitor)'], contraindications:['Concurrent rifampin (reduces LPV levels dramatically)','Complete heart block','Severe hepatic failure'], dose:'LPV/r 400/100 mg (2 tablets) orally twice daily with food', mnemonics:'LOPINavir = LOPI = LOng-standing PI (paired always with ritonavir)', notes:'Always co-formulated with ritonavir (Kaletra). Must be taken with food. High pill burden. Resistance barrier is high — genetic barrier similar to darunavir. Widely used in paediatrics and resource-limited settings. Preferred in pregnancy (most data). COVID-19 trials showed no benefit.' },
        'Darunavir': { class:'HIV Protease Inhibitor (PI) / Antiretroviral', mechanism:'Inhibits HIV aspartyl protease with very high binding affinity. Active against many PI-resistant strains. Always boosted with ritonavir or cobicistat.', indications:['HIV infection — preferred PI in most guidelines (treatment-naive and experienced)','Active against many PI-resistant HIV strains'], sideEffects:['GI upset (diarrhoea, nausea — less than lopinavir)','Rash (contains sulfonamide moiety — caution in sulfa allergy)','Hepatotoxicity','Drug interactions (CYP3A4 inhibitor via ritonavir/cobicistat)'], contraindications:['Severe hepatic failure','Concurrent rifampin','Sulfonamide allergy (caution — contains sulfa group)'], dose:'Treatment-naive: 800 mg + ritonavir 100 mg once daily; Treatment-experienced: 600 mg + ritonavir 100 mg twice daily; with food', mnemonics:'DARunavir = DAR = DAaRing once-daily PI (preferred modern PI)', notes:'Preferred boosted PI in most international guidelines. High genetic barrier to resistance — requires multiple mutations. Must be taken with food and ritonavir or cobicistat. Contains sulfonamide group — use caution in sulfa-allergic patients (rash more common). Now available as fixed-dose Symtuza (DRV/COBI/FTC/TAF).' },
        'Raltegravir': { class:'HIV Integrase Strand Transfer Inhibitor (INSTI) / Antiretroviral', mechanism:'Inhibits HIV integrase — specifically the strand transfer step → prevents integration of viral DNA into host chromosome → no provirus formation.', indications:['HIV infection (all antiretroviral-naive and experienced patients)','First approved INSTI'], sideEffects:['Well tolerated overall','Myopathy/rhabdomyolysis (rare)','CPK elevation','Nausea','Headache','Insomnia'], contraindications:['Concurrent rifampin (reduces RAL levels — use rifabutin instead or double RAL dose)'], dose:'400 mg orally twice daily; HD formulation: 1200 mg once daily (2 x 600 mg tablets)', mnemonics:'RALTEgravir = RALTE = RALTE out of HIV cycle (blocks integration step)', notes:'First-in-class INSTI — excellent tolerability. Twice-daily dosing (standard) improved to once-daily with HD formulation. Rapid viral load decline — ideal for post-exposure prophylaxis. No major drug interactions via CYP (not metabolised by CYP). Resistance barrier lower than dolutegravir.' },
        'Dolutegravir': { class:'Second-generation HIV INSTI / Antiretroviral', mechanism:'Inhibits HIV integrase strand transfer. Higher binding affinity than raltegravir and elvitegravir → much higher genetic barrier to resistance.', indications:['HIV infection — preferred first-line INSTI in most global guidelines','Available as Triumeq (DTG/ABC/3TC) and Dovato (DTG/3TC)'], sideEffects:['Weight gain (significant — especially with TDF/FTC)','Insomnia','Headache','GI upset','Neural tube defects (periconceptional exposure — risk ~0.1% vs 0.05% background)','Drug interactions (inhibits OCT2 — raises serum creatinine without true GFR reduction)'], contraindications:['Periconception in women planning pregnancy (neural tube defect risk — counsel and use alternative or ensure folate supplementation)','Concurrent dofetilide'], dose:'50 mg orally once daily (twice daily if certain interactions or resistance)', mnemonics:'DOLUTEgravir = DOLUT = Dominant Once-daily integrase with Low resistance barrier', notes:'Preferred INSTI globally due to high genetic barrier, once-daily dosing, and excellent tolerability. Weight gain is a real concern — especially in women and Black patients. Neural tube defect risk: counsel women of childbearing potential — prescribe with high-dose folic acid. Raises serum creatinine ~0.1 mg/dL — this is not real nephrotoxicity (OCT2 inhibition blocks tubular secretion).' },
        'Acyclovir': { class:'Nucleoside analogue antiviral / Anti-herpes drug', mechanism:'Prodrug — phosphorylated by viral thymidine kinase (TK) to monophosphate → cellular kinases → triphosphate → inhibits viral DNA polymerase and causes chain termination. Selective for virus-infected cells (requires viral TK for first phosphorylation).', indications:['Herpes simplex virus (HSV) infections — genital herpes, oral herpes, herpes encephalitis','Herpes zoster (shingles)','Varicella (chickenpox — severe or immunocompromised)','HSV prophylaxis in immunocompromised patients'], sideEffects:['GI upset (oral)','Nephrotoxicity (IV — crystalluria; adequate hydration essential)','Neurotoxicity (IV — encephalopathy, especially in renal failure)','Phlebitis (IV)','Rash'], contraindications:['Severe renal failure (dose reduction essential)','Concurrent nephrotoxins'], dose:'HSV genital (primary): 400 mg 3 times/day for 7–10 days; IV (encephalitis): 10 mg/kg every 8 hours for 14–21 days', mnemonics:'ACYClovir = ACYCle = Stops viral DNA cycle (requires viral TK = selective)', notes:'First antiviral to demonstrate clinical efficacy against HSV. Selective toxicity — requires viral TK (not present in uninfected cells). Resistance = TK mutation (acyclovir-resistant HSV) — use foscarnet. IV: maintain adequate hydration to prevent crystalluria (slow infusion over 1 hour). Valacyclovir is oral prodrug with superior bioavailability.' },
        'Oseltamivir': { class:'Neuraminidase inhibitor / Anti-influenza antiviral', mechanism:'Inhibits influenza neuraminidase → prevents release of new viral particles from infected cells → limits spread. Active against influenza A and B.', indications:['Influenza treatment (within 48 hours of symptom onset — reduces duration by ~1 day)','Influenza prophylaxis (post-exposure)','Severe influenza requiring hospitalisation (treat regardless of time since onset)'], sideEffects:['GI upset (nausea, vomiting — take with food)','Neuropsychiatric events (reported in children — self-harm, confusion; causal relationship debated)','Headache'], contraindications:['Severe renal failure (dose reduction; CrCl 10–30: 75 mg once daily for treatment)'], dose:'Treatment: 75 mg orally twice daily for 5 days; Prophylaxis: 75 mg once daily for 10 days', mnemonics:'OSELTAmivir = OSELT = Oral Stops sElf-replication (Tamiflu — neuraminidase inhibitor)', notes:'Most widely used anti-influenza drug. MUST start within 48 hours for maximum benefit in uncomplicated influenza. For hospitalised patients, start regardless of time since onset. Take with food to reduce nausea. Resistance (H275Y mutation in H1N1) is monitored globally. Baloxavir is a newer single-dose alternative.' },
        'Sofosbuvir': { class:'NS5B polymerase inhibitor / Direct-acting antiviral (DAA) for HCV', mechanism:'Nucleotide prodrug — phosphorylated to sofosbuvir triphosphate → inhibits HCV NS5B RNA-dependent RNA polymerase → chain termination → stops HCV replication. Pan-genotypic.', indications:['Hepatitis C (all genotypes — as part of DAA combination)','Sofosbuvir + velpatasvir (Epclusa) — pan-genotypic','Sofosbuvir + ledipasvir (Harvoni) — genotype 1,4,5,6','Sofosbuvir + daclatasvir — genotype 3'], sideEffects:['Fatigue','Headache','Nausea','Insomnia','Bradycardia (serious when combined with amiodarone — black box warning)'], contraindications:['Concurrent amiodarone (serious bradycardia — black box warning)','Severe renal failure (GFR <30 — limited data for some combinations)'], dose:'400 mg orally once daily (always in combination with another DAA)', mnemonics:'SOFOSbuvir = SOFOS = SOFtball-sized breakthrough — cures HCV in 8–12 weeks', notes:'Transformative drug — cures HCV in >95% patients in 8–12 weeks vs previous 48-week interferon-based regimens. Always used in combination (never monotherapy). CRITICAL: serious bradycardia with amiodarone — monitor for 48 hours if must co-administer. Barrier to resistance high. Pan-genotypic activity with velpatasvir.' },
        'Tinidazole': { class:'Nitroimidazole antiprotozoal/antibacterial', mechanism:'Same as metronidazole — reduced to cytotoxic nitro radicals → DNA damage. Longer half-life than metronidazole → shorter treatment courses.', indications:['Giardiasis (single 2 g dose — preferred over metronidazole)','Amoebiasis (intestinal and hepatic)','Trichomoniasis (single dose)','Bacterial vaginosis (single dose)','Anaerobic infections'], sideEffects:['Metallic taste (less than metronidazole)','GI upset','Disulfiram-like reaction with alcohol','Dark urine'], contraindications:['First trimester pregnancy','Alcohol consumption','Neurological disorders'], dose:'Giardiasis: 2 g single dose; Amoebiasis: 2 g/day for 2–3 days; Trichomoniasis: 2 g single dose', mnemonics:'TINIdazole = TINI = Tiniest course (single dose for several infections)', notes:'Preferred over metronidazole for giardiasis (single dose, better tolerated). Longer half-life allows single or short-course treatment. Same disulfiram reaction with alcohol. Better CNS penetration than metronidazole. Active against metronidazole-resistant Trichomonas in some cases.' },
        'Ivermectin': { class:'Macrocyclic lactone antiparasitic', mechanism:'Binds glutamate-gated chloride ion channels (invertebrate-specific) → hyperpolarisation → paralysis and death of parasite. Also potentiates GABA. Mammals lack these channels (BBB prevents CNS access in humans).', indications:['Strongyloidiasis (drug of choice)','Onchocerciasis (river blindness — drug of choice for mass drug administration)','Lymphatic filariasis (with albendazole/DEC)','Scabies (oral — for crusted/Norwegian scabies or treatment failures)','Lice (head lice — topical lotion)'], sideEffects:['Mazzotti reaction (onchocerciasis — fever, rash, oedema from dying microfilariae — not drug toxicity)','GI upset','Dizziness','Pruritis'], contraindications:['Concurrent drugs that inhibit P-glycoprotein (increase CNS levels — e.g., ketoconazole)','Loa loa co-infection (Mazzotti-like reaction can cause encephalopathy in high Loa microfilaraemia)','Pregnancy','Children <15 kg'], dose:'Strongyloidiasis: 200 mcg/kg single dose (repeat in 2 weeks); Onchocerciasis: 150 mcg/kg single dose annually', mnemonics:'IVERmectin = IVER = Invertebrate chloride channel blocker (parasite-specific)', notes:'No significant toxicity in mammals — target channels absent in vertebrates and BBB prevents CNS entry. Mazzotti reaction is from dying parasites (Jarisch-Herxheimer-like) — not direct drug toxicity. Mass drug administration program for onchocerciasis (Mectizan Donation Program — hundreds of millions treated). Crusted scabies requires multiple oral doses + topical permethrin.' },
        'Albendazole': { class:'Benzimidazole anthelmintic', mechanism:'Binds beta-tubulin → inhibits microtubule polymerisation → disrupts cell division and glucose uptake → parasite death. Metabolised to albendazole sulfoxide (active).', indications:['Nematode infections (roundworm, hookworm, whipworm, pinworm)','Larva migrans (cutaneous and visceral)','Hydatid disease (echinococcosis — medical therapy)','Neurocysticercosis (Taenia solium in brain)','Giardiasis (alternative)','Lymphatic filariasis (with ivermectin/DEC)'], sideEffects:['GI upset','Elevated LFTs (monitor with prolonged use)','Bone marrow suppression (prolonged high-dose use)','Alopecia (prolonged use)','Teratogenicity'], contraindications:['Pregnancy (teratogenic — avoid in first trimester)','Severe hepatic disease'], dose:'Roundworm: 400 mg single dose; Hydatid: 400 mg twice daily for 28 days (cycles with 14-day break); Neurocysticercosis: 15 mg/kg/day in 2 doses for 8–30 days (with steroids)', mnemonics:'ALBENDazole = ALBEN = Attacks Little Blind Ends (tubules) of worm', notes:'Broad-spectrum anthelmintic. Take with fatty food (increases absorption of sulfoxide metabolite). Neurocysticercosis: always give with steroids (dexamethasone) to prevent inflammatory reaction from dying cysts. Hydatid: albendazole used to reduce cyst viability before/after surgery or as primary treatment in inoperable cases.' },
        'Praziquantel': { class:'Pyrazinoisoquinoline anthelmintic / Antitrematodal-anticestodal', mechanism:'Increases permeability of fluke/tapeworm cell membrane to Ca2+ → muscle contraction and spastic paralysis → worm disintegration and immune-mediated killing.', indications:['Schistosomiasis (drug of choice for all species)','Tapeworm infections (Taenia saginata, T. solium — intestinal)','Liver flukes (Clonorchis, Opisthorchis)','Neurocysticercosis (for intestinal Taenia only — not for brain cysts — use albendazole)'], sideEffects:['GI upset (nausea, abdominal pain)','Dizziness','Headache','Drowsiness','Temporary ECG changes'], contraindications:['Ocular cysticercosis (killing parasites in eye causes inflammation and blindness)','Pregnancy (first trimester — limited data)'], dose:'Schistosomiasis: 40–60 mg/kg in 2–3 divided doses over 1 day; Tapeworm: 10–20 mg/kg single dose', mnemonics:'PRAZIquantel = PRAZI = PRoduces Zinc-like Ca influx (spastic paralysis of flukes)', notes:'Highly effective against schistosomes — single-day treatment. Drug of choice for all schistosomal infections. Not effective against larval stages (cysts). For neurocysticercosis: controversy — some use albendazole + praziquantel combined. Ocular cysticercosis is a strict contraindication (paradoxical worsening). Take with food and water.' },
        'Nitazoxanide': { class:'Thiazolide antiprotozoal/anthelmintic', mechanism:'Inhibits pyruvate:ferredoxin oxidoreductase (PFOR) enzyme → disrupts anaerobic energy metabolism. Broad spectrum: protozoa, helminths, bacteria, some viruses.', indications:['Giardiasis (alternative to metronidazole)','Cryptosporidiosis (only approved drug — especially in HIV)','C. difficile (alternative)','Rotavirus diarrhoea','Isosporiasis'], sideEffects:['GI upset (nausea, abdominal pain — common)','Yellow discolouration of urine (harmless)','Headache'], contraindications:['Severe hepatic or renal disease'], dose:'Giardiasis: 500 mg twice daily for 3 days; Cryptosporidiosis: 500 mg twice daily for 3 days (HIV: longer course needed)', mnemonics:'NITAZoxanide = NITAZ = Niches in proTAZoa energy chain', notes:'Only licensed treatment for cryptosporidiosis. Unique mechanism (PFOR inhibition) — no cross-resistance with other antiprotozoals. Yellow urine is harmless metabolite — warn patients. Take with food (improves tolerability). Antiretroviral therapy is essential alongside nitazoxanide for HIV-associated cryptosporidiosis — immune reconstitution crucial.' },
        'Miltefosine': { class:'Alkylphosphocholine antiprotozoal', mechanism:'Inhibits phosphatidylcholine biosynthesis and signal transduction → disrupts parasite membrane → induces apoptosis-like death in Leishmania.', indications:['Visceral leishmaniasis (kala-azar — oral treatment)','Cutaneous leishmaniasis (some species)','Free-living amoeba infections (Naegleria, Acanthamoeba — off-label)'], sideEffects:['GI upset (nausea, vomiting, diarrhoea — very common — take with food)','Teratogenicity (prolonged contraception required)','Hepatotoxicity','Nephrotoxicity','Elevated creatinine'], contraindications:['Pregnancy (teratogenic — absolute contraindication)','Women of childbearing age without effective contraception (continue 5 months after last dose)','Breastfeeding','Severe renal/hepatic failure'], dose:'2.5 mg/kg/day orally for 28 days (max 150 mg/day in 3 divided doses)', mnemonics:'MILTEfosine = MILTE = Milte (oral) treatment for Leishmania (only oral option)', notes:'Only oral treatment for visceral leishmaniasis. Teratogenicity is major concern — contraception must continue for 5 months after last dose (long tissue half-life). GI side effects are very common — take with food. Emerging resistance in Indian subcontinent (Bihar). Also shows activity against free-living amoeba encephalitis.' },
        'Pentamidine': { class:'Aromatic diamidine antiprotozoal', mechanism:'Multiple mechanisms: inhibits DNA topoisomerase II, RNA synthesis, folate transformation and polyamine synthesis in protozoa. Selective uptake by parasites.', indications:['PCP treatment (IV/IM — second-line after TMP-SMX)','PCP prophylaxis (inhaled — monthly)','Visceral leishmaniasis (alternative)','Trypanosomiasis (African sleeping sickness — early stage)'], sideEffects:['Hypoglycaemia (damages pancreatic beta cells — can cause diabetes)','Hyperglycaemia (late — beta cell destruction)','Nephrotoxicity (dose-limiting)','QT prolongation (cardiac arrhythmias)','Hypotension (infuse slowly)','Pancreatitis','Inhaled: bronchospasm, cough (premedicate with salbutamol)'], contraindications:['Renal failure (accumulates)','QT prolongation','Concurrent nephrotoxins'], dose:'PCP treatment: 4 mg/kg IV/IM once daily for 21 days; PCP prophylaxis: 300 mg inhaled monthly', mnemonics:'PENTAmidine = PENTA = Pancreas ENTers danger zone (hypoglycaemia → diabetes)', notes:'Pancreatic beta cell toxicity — early hypoglycaemia then late hyperglycaemia/diabetes. Monitor blood glucose daily during IV treatment. Inhaled formulation for PCP prophylaxis is less systemic (fewer side effects) but less effective than oral TMP-SMX for prophylaxis. IV infusion: give over 60+ minutes to prevent hypotension.' }
    };

    function showDrugInfo(drugName, classLabel) {
        var nameEl = document.getElementById('drugInfoName');
        var clsEl  = document.getElementById('drugInfoClass');
        if (nameEl) nameEl.textContent = drugName;
        if (clsEl)  clsEl.textContent  = classLabel || 'Drug Information';

        var contentEl = document.getElementById('drugInfoContent');
        contentEl.style.display = 'none';
        contentEl.innerHTML = '';

        Nav.go('drugInfoPage');

        var info = DRUG_INFO_DB[drugName];
        if (info) {
            _renderDrugInfo(drugName, info);
        } else {
            _renderDrugNotFound(drugName, classLabel);
        }
    }

    function _renderDrugNotFound(drugName, classLabel) {
        var contentEl = document.getElementById('drugInfoContent');
        contentEl.innerHTML = '<div style="background:var(--surface);border:1px solid var(--border);border-radius:12px;padding:1.5rem;text-align:center;color:var(--text-secondary);">'
            + '<div style="font-size:2rem;margin-bottom:0.5rem;">📋</div>'
            + '<div style="font-weight:600;color:var(--text-primary);margin-bottom:0.4rem;">' + drugName + '</div>'
            + '<div style="font-size:0.82rem;">Detailed information for this drug is not yet available in the offline database.</div>'
            + '<div style="font-size:0.75rem;margin-top:0.75rem;color:var(--text-secondary);">Classified under: ' + (classLabel || 'ANS Drugs') + '</div>'
            + '</div>';
        contentEl.style.display = 'block';
    }

    function _renderDrugInfo(drugName, info) {
        var _esc = function(s){ return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;'); };
        var sec = function(icon, title, content) {
            return '<div style="background:var(--surface);border:1px solid var(--border);border-radius:12px;padding:0.9rem 1rem;margin-bottom:0.75rem;box-shadow:var(--shadow);">'
                 + '<div style="display:flex;align-items:center;gap:0.45rem;margin-bottom:0.5rem;">'
                 + '<span style="font-size:1rem;">' + icon + '</span>'
                 + '<span style="font-size:0.7rem;font-weight:700;text-transform:uppercase;letter-spacing:0.07em;color:var(--text-secondary);">' + title + '</span>'
                 + '</div>' + content + '</div>';
        };
        var pill = function(txt, color) {
            return '<span style="display:inline-block;background:' + color + '22;color:' + color + ';border:1px solid ' + color + '44;padding:0.2rem 0.6rem;border-radius:20px;font-size:0.78rem;margin:0.18rem 0.2rem 0.18rem 0;">' + _esc(txt) + '</span>';
        };

        var html = '';

        if (info.class) {
            html += '<div style="display:inline-block;background:rgba(124,58,237,0.1);color:#7c3aed;border:1px solid rgba(124,58,237,0.25);padding:0.25rem 0.75rem;border-radius:20px;font-size:0.78rem;font-weight:600;margin-bottom:0.75rem;">' + _esc(info.class) + '</div>';
        }
        if (info.mechanism) {
            html += sec('⚙️', 'Mechanism of Action', '<p style="font-size:0.85rem;color:var(--text-primary);line-height:1.6;margin:0;">' + _esc(info.mechanism) + '</p>');
        }
        if (info.indications && info.indications.length) {
            html += sec('✅', 'Indications', '<div>' + info.indications.map(function(i){ return pill(i, '#10b981'); }).join('') + '</div>');
        }
        if (info.sideEffects && info.sideEffects.length) {
            html += sec('⚠️', 'Side Effects', '<div>' + info.sideEffects.map(function(i){ return pill(i, '#ef4444'); }).join('') + '</div>');
        }
        if (info.contraindications && info.contraindications.length) {
            html += sec('🚫', 'Contraindications', '<div>' + info.contraindications.map(function(i){ return pill(i, '#f59e0b'); }).join('') + '</div>');
        }
        if (info.dose) {
            html += sec('💉', 'Typical Dose', '<p style="font-size:0.85rem;color:var(--text-primary);line-height:1.6;margin:0;font-weight:500;">' + _esc(info.dose) + '</p>');
        }
        if (info.mnemonics) {
            html += sec('🧠', 'Memory Tip', '<p style="font-size:0.85rem;color:var(--text-primary);line-height:1.6;margin:0;font-style:italic;">' + _esc(info.mnemonics) + '</p>');
        }
        if (info.notes) {
            html += '<div style="background:linear-gradient(135deg,rgba(124,58,237,0.08),rgba(99,102,241,0.06));border:1.5px solid rgba(124,58,237,0.2);border-radius:12px;padding:0.9rem 1rem;margin-bottom:0.75rem;">'
                 + '<div style="display:flex;align-items:center;gap:0.45rem;margin-bottom:0.4rem;">'
                 + '<span style="font-size:1rem;">💎</span>'
                 + '<span style="font-size:0.7rem;font-weight:700;text-transform:uppercase;letter-spacing:0.07em;color:#7c3aed;">Clinical Pearl</span>'
                 + '</div>'
                 + '<p style="font-size:0.85rem;color:var(--text-primary);line-height:1.6;margin:0;">' + _esc(info.notes) + '</p>'
                 + '</div>';
        }

        html += '<p style="font-size:0.68rem;color:var(--text-secondary);text-align:center;margin-top:0.5rem;">For educational use only. Always verify with authoritative clinical references.</p>';

        var contentEl = document.getElementById('drugInfoContent');
        contentEl.innerHTML = html;
        contentEl.style.display = 'block';
    }

    // Helper: render a list of drug names as clickable links for the tree
    function _renderDrugLinks(drugs, classLabel) {
        return drugs.map(function(d) {
            // Strip HTML entities for display but keep full name for click
            var safeName = d.replace(/&[^;]+;/g, '').replace(/<[^>]+>/g, '').trim();
            return '<span onclick="showDrugInfo(\'' + safeName.replace(/'/g, '\\\'') + '\',\'' + (classLabel || '').replace(/'/g, '\\\'') + '\')" '
                 + 'style="cursor:pointer;color:#1a1a1a;text-decoration:none;border-bottom:1.5px dotted #c0392b;transition:color 0.15s,border-color 0.15s;" '
                 + 'onmouseover="this.style.color=\'#c0392b\';this.style.borderBottomStyle=\'solid\';" '
                 + 'onmouseout="this.style.color=\'#1a1a1a\';this.style.borderBottomStyle=\'dotted\';" '
                 + 'title="View ' + safeName + ' details">'
                 + d + '</span>';
        }).join('<br>');
    }

    // ── BOARD CANVAS PAN / ZOOM / ROTATE ─────────────────────────
    // Architecture:
    //   dsdContent  = position:absolute; top:0; left:0; transform-origin:top left
    //   transform   = translate(tx,ty) rotate(rot) scale(s)
    //   tx,ty       = pixel offset of the content's top-left from canvas top-left
    //   rot         = CSS rotation applied at content's top-left corner
    //   After rotation, we compensate tx/ty so the tree stays centered in canvas.
    //
    // Centering formula (origin = top left):
    //   0°  → tx = (cw - tw*s)/2        ty = (ch - th*s)/2
    //   90° → tx = (cw + tw*s)/2        ty = (ch - th*s)/2   [box shifts right by tw*s after CW rot]
    //  180° → tx = (cw + tw*s)/2        ty = (ch + th*s)/2
    //  270° → tx = (cw - tw*s)/2        ty = (ch + th*s)/2

    var _dsd = { scale:1, tx:0, ty:0, rot:0 };

    function _dsdApply(c) {
        c = c || document.getElementById('dsdContent');
        if (c) c.style.transform =
            'translate('+_dsd.tx+'px,'+_dsd.ty+'px) rotate('+_dsd.rot+'deg) scale('+_dsd.scale+')';
    }

    // Compute tx/ty so the (possibly rotated+scaled) tree is centered in canvas.
    function _dsdComputeCenter(cw, ch, tw, th, s, rot) {
        // After CSS rotate(Ndeg) with transform-origin:top-left:
        //   0°  : visible box = tw*s wide, th*s tall  → top-left at (tx, ty)
        //   90° : visible box = th*s wide, tw*s tall  → top-left of box shifts to (tx+tw*s, ty)
        //  180° : visible box = tw*s wide, th*s tall  → top-left shifts to (tx+tw*s, ty+th*s)
        //  270° : visible box = th*s wide, tw*s tall  → top-left shifts to (tx, ty+tw*s)
        // We want the visible box centered in canvas.
        var tx, ty;
        if (rot === 0) {
            tx = (cw - tw * s) / 2;
            ty = (ch - th * s) / 2;
        } else if (rot === 90) {
            // visible width = th*s, visible height = tw*s
            tx = (cw - th * s) / 2 + th * s;   // shift right by th*s (origin displacement)
            ty = (ch - tw * s) / 2;
        } else if (rot === 180) {
            tx = (cw - tw * s) / 2 + tw * s;
            ty = (ch - th * s) / 2 + th * s;
        } else { // 270
            // visible width = th*s, visible height = tw*s
            tx = (cw - th * s) / 2;
            ty = (ch - tw * s) / 2 + tw * s;
        }
        return { tx: tx, ty: ty };
    }

    function _dsdFitToScreen() {
        var canvas  = document.getElementById('dsdCanvas');
        var content = document.getElementById('dsdContent');
        if (!canvas || !content) return;
        var cw = canvas.offsetWidth, ch = canvas.offsetHeight;
        var tw = content.scrollWidth,  th = content.scrollHeight;
        if (!tw || !th) return;
        var pad = 24;
        // For 90/270 the visible tree is rotated: effective dims swap
        var isFlipped = _dsd.rot === 90 || _dsd.rot === 270;
        var effW = isFlipped ? th : tw;
        var effH = isFlipped ? tw : th;
        var s = Math.max(0.08, Math.min(1.5, (cw - pad*2) / effW, (ch - pad*2) / effH));
        _dsd.scale = s;
        var c = _dsdComputeCenter(cw, ch, tw, th, s, _dsd.rot);
        _dsd.tx = c.tx;
        _dsd.ty = c.ty;
        _dsdApply(content);
    }

    function dsdZoom(delta) {
        var canvas  = document.getElementById('dsdCanvas');
        var content = document.getElementById('dsdContent');
        if (!canvas || !content) return;
        var pivotX = canvas.offsetWidth  / 2;
        var pivotY = canvas.offsetHeight / 2;
        var s0 = _dsd.scale;
        var s1 = Math.min(4, Math.max(0.08, s0 + delta));
        var ratio = s1 / s0;
        _dsd.tx = ((_dsd.tx - pivotX) * ratio) + pivotX;
        _dsd.ty = ((_dsd.ty - pivotY) * ratio) + pivotY;
        _dsd.scale = s1;
        content.style.transition = 'transform 0.22s cubic-bezier(0.25,0.46,0.45,0.94)';
        _dsdApply(content);
        setTimeout(function(){ content.style.transition = 'none'; }, 260);
    }

    function dsdRotate(dir) {
        var canvas  = document.getElementById('dsdCanvas');
        var content = document.getElementById('dsdContent');
        if (!canvas || !content) return;
        _dsd.rot = ((_dsd.rot + dir * 90) % 360 + 360) % 360;
        // Re-fit to screen so rotated tree is centered
        var cw = canvas.offsetWidth, ch = canvas.offsetHeight;
        var tw = content.scrollWidth,  th = content.scrollHeight;
        var pad = 24;
        var isFlipped = _dsd.rot === 90 || _dsd.rot === 270;
        var effW = isFlipped ? th : tw;
        var effH = isFlipped ? tw : th;
        var s = Math.max(0.08, Math.min(1.5, (cw - pad*2) / effW, (ch - pad*2) / effH));
        _dsd.scale = s;
        var c = _dsdComputeCenter(cw, ch, tw, th, s, _dsd.rot);
        _dsd.tx = c.tx;
        _dsd.ty = c.ty;
        _dsdApply(content);
    }

    function dsdResetView() {
        var content = document.getElementById('dsdContent');
        _dsd.rot = 0;
        if (content) { content.style.transition = 'transform 0.35s cubic-bezier(0.25,0.46,0.45,0.94)'; }
        _dsdFitToScreen();
        if (content) { setTimeout(function(){ content.style.transition = 'none'; }, 400); }
    }

    function _dsdInitBoard() {
        var canvas = document.getElementById('dsdCanvas');
        var content = document.getElementById('dsdContent');
        if (!canvas || !content) return;

        // Clean up old listeners
        if (window._dsdCleanup) { window._dsdCleanup(); window._dsdCleanup = null; }

        // GPU acceleration — keep transform-origin:top left (set in HTML)
        content.style.willChange = 'transform';

        // Fade hint
        setTimeout(function(){
            var h = document.getElementById('dsdHint');
            if (h) h.style.opacity = '0';
        }, 2500);

        // ── Core state ────────────────────────────────────────────
        var ptrs = {};
        var pids = [];
        var prevMid = null, prevDist = 0;

        function npts() { return pids.length; }
        function mid() {
            var a = ptrs[pids[0]], b = ptrs[pids[1]];
            return { x:(a.x+b.x)/2, y:(a.y+b.y)/2 };
        }
        function dist() {
            var a = ptrs[pids[0]], b = ptrs[pids[1]];
            return Math.hypot(b.x-a.x, b.y-a.y);
        }

        // ── Momentum ──────────────────────────────────────────────
        var vx=0, vy=0, rafId=null;
        var FRICTION = 0.92;

        function stopMomentum() {
            vx=0; vy=0;
            if (rafId) { cancelAnimationFrame(rafId); rafId=null; }
        }

        function startMomentum() {
            if (rafId) cancelAnimationFrame(rafId);
            function tick() {
                if (Math.abs(vx)<0.3 && Math.abs(vy)<0.3) { stopMomentum(); return; }
                _dsd.tx += vx; _dsd.ty += vy;
                vx *= FRICTION; vy *= FRICTION;
                applyNow();
                rafId = requestAnimationFrame(tick);
            }
            rafId = requestAnimationFrame(tick);
        }

        // Velocity tracking
        var velBuf = [];
        function trackVel(dx, dy) {
            velBuf.push({dx:dx, dy:dy, t:performance.now()});
            if (velBuf.length > 5) velBuf.shift();
        }
        function computeVel() {
            if (velBuf.length < 2) return;
            var last = velBuf[velBuf.length-1], first = velBuf[0];
            var dt = last.t - first.t;
            if (dt < 1) return;
            var sumX=0, sumY=0;
            velBuf.forEach(function(v){ sumX+=v.dx; sumY+=v.dy; });
            vx = (sumX/velBuf.length) * (16/Math.max(dt/velBuf.length,1));
            vy = (sumY/velBuf.length) * (16/Math.max(dt/velBuf.length,1));
            var spd = Math.hypot(vx,vy);
            if (spd > 25) { vx=vx/spd*25; vy=vy/spd*25; }
        }

        // ── Direct apply ──────────────────────────────────────────
        function applyNow() {
            content.style.transform =
                'translate('+_dsd.tx+'px,'+_dsd.ty+'px) rotate('+_dsd.rot+'deg) scale('+_dsd.scale+')';
        }

        // ── Pointer down ──────────────────────────────────────────
        function onDown(e) {
            e.preventDefault();
            canvas.setPointerCapture(e.pointerId);
            ptrs[e.pointerId] = {x:e.clientX, y:e.clientY};
            if (pids.indexOf(e.pointerId) < 0) pids.push(e.pointerId);
            stopMomentum();
            velBuf = [];
            // Disable CSS transition during drag for zero-lag response
            content.style.transition = 'none';
            if (npts()===2) { prevMid = mid(); prevDist = dist(); }
            canvas.style.cursor = 'grabbing';
        }

        // ── Pointer move ──────────────────────────────────────────
        function onMove(e) {
            e.preventDefault();
            if (!ptrs[e.pointerId]) return;
            var prev = ptrs[e.pointerId];
            var dx = e.clientX - prev.x;
            var dy = e.clientY - prev.y;
            ptrs[e.pointerId] = {x:e.clientX, y:e.clientY};

            if (npts()===1) {
                _dsd.tx += dx;
                _dsd.ty += dy;
                trackVel(dx, dy);
                applyNow();

            } else if (npts()>=2) {
                var newMid  = mid();
                var newDist = dist();
                if (prevDist > 0) {
                    var rect   = canvas.getBoundingClientRect();
                    // Pivot = pinch midpoint in canvas-local coords (top-left origin)
                    var pivotX = prevMid.x - rect.left;
                    var pivotY = prevMid.y - rect.top;
                    var factor = newDist / prevDist;
                    var s0     = _dsd.scale;
                    var s1     = Math.min(4, Math.max(0.08, s0 * factor));
                    var panDx  = newMid.x - prevMid.x;
                    var panDy  = newMid.y - prevMid.y;
                    _dsd.tx    = (_dsd.tx - pivotX) * (s1/s0) + pivotX + panDx;
                    _dsd.ty    = (_dsd.ty - pivotY) * (s1/s0) + pivotY + panDy;
                    _dsd.scale = s1;
                    applyNow();
                }
                prevMid  = newMid;
                prevDist = newDist;
            }
        }

        // ── Pointer up ────────────────────────────────────────────
        function onUp(e) {
            e.preventDefault();
            delete ptrs[e.pointerId];
            var idx = pids.indexOf(e.pointerId);
            if (idx>=0) pids.splice(idx,1);
            if (npts()===0) {
                canvas.style.cursor = 'grab';
                // Re-enable smooth transition for zoom/fit buttons
                content.style.transition = 'transform 0.38s cubic-bezier(0.25,0.46,0.45,0.94)';
                computeVel();
                if (Math.abs(vx)>0.5 || Math.abs(vy)>0.5) startMomentum();
                velBuf = [];
            } else if (npts()===1) {
                prevDist = 0; prevMid = null; velBuf = [];
            }
        }

        // ── Wheel zoom ────────────────────────────────────────────
        function onWheel(e) {
            e.preventDefault();
            stopMomentum();
            var rect   = canvas.getBoundingClientRect();
            // Pivot = mouse position in canvas-local coords (top-left origin)
            var pivotX = e.clientX - rect.left;
            var pivotY = e.clientY - rect.top;
            var factor = e.deltaY < 0 ? 1.12 : 0.89;
            var s0     = _dsd.scale;
            var s1     = Math.min(4, Math.max(0.08, s0 * factor));
            _dsd.tx    = (_dsd.tx - pivotX) * (s1/s0) + pivotX;
            _dsd.ty    = (_dsd.ty - pivotY) * (s1/s0) + pivotY;
            _dsd.scale = s1;
            applyNow();
        }

        canvas.addEventListener('pointerdown',  onDown,  {passive:false});
        canvas.addEventListener('pointermove',  onMove,  {passive:false});
        canvas.addEventListener('pointerup',    onUp,    {passive:false});
        canvas.addEventListener('pointercancel',onUp,    {passive:false});
        canvas.addEventListener('wheel',        onWheel, {passive:false});

        // Wire global functions to the live applyNow
        _dsdApply = applyNow;

        window._dsdCleanup = function() {
            stopMomentum();
            canvas.removeEventListener('pointerdown',  onDown);
            canvas.removeEventListener('pointermove',  onMove);
            canvas.removeEventListener('pointerup',    onUp);
            canvas.removeEventListener('pointercancel',onUp);
            canvas.removeEventListener('wheel',        onWheel);
        };
    }
    function _drugSubComingSoon(title, icon, cls) {
        var relatedHtml = '';
        if (cls.related && cls.related.length) {
            relatedHtml += '<div style="margin-top:1.5rem;padding-top:1.25rem;border-top:1px solid var(--border);">';
            relatedHtml += '<div style="font-size:0.65rem;font-weight:700;text-transform:uppercase;letter-spacing:0.07em;color:#888;margin-bottom:0.5rem;">Related Classes</div>';
            relatedHtml += '<div style="display:flex;flex-wrap:wrap;gap:0.4rem;justify-content:center;">';
            cls.related.forEach(function(r) {
                var ri = DRUG_NAV.findIndex(function(d){ return d.cls === r; });
                if (ri >= 0) {
                    relatedHtml += '<button onclick="showDrugClassDetail(' + ri + ',null)" '
                        + 'style="background:rgba(124,58,237,0.08);border:1px solid rgba(124,58,237,0.25);color:#7c3aed;'
                        + 'padding:0.28rem 0.7rem;border-radius:12px;font-size:0.75rem;font-weight:600;cursor:pointer;">'
                        + DRUG_NAV[ri].icon + ' ' + r + '</button>';
                }
            });
            relatedHtml += '</div></div>';
        }
        return '<div style="width:300px;background:var(--surface);border:1.5px solid var(--border);border-radius:16px;padding:2rem 1.5rem;box-shadow:var(--shadow-lg);text-align:center;">'
             + '<div style="font-size:3.5rem;margin-bottom:0.75rem;">' + icon + '</div>'
             + '<div style="font-size:1rem;font-weight:800;color:var(--text-primary);margin-bottom:0.5rem;">' + title + '</div>'
             + '<div style="display:inline-block;background:rgba(124,58,237,0.1);border:1px solid rgba(124,58,237,0.3);'
             + 'color:#7c3aed;font-size:0.72rem;font-weight:700;padding:0.25rem 0.9rem;border-radius:20px;margin-bottom:1rem;">🚧 Coming Soon</div>'
             + '<div style="font-size:0.8rem;color:var(--text-secondary);line-height:1.6;">'
             + 'Drug classification tree, mechanism of action and full drug list will be added here soon.'
             + '</div>'
             + relatedHtml
             + '</div>';
    }

    // ── DRUG SEARCH ───────────────────────────────────────────────
    function drugSearch() {
        var inp = document.getElementById('drug_input');
        if (!inp) return;
        var term = inp.value.trim();
        if (!term) { inp.placeholder = 'Please type a drug class or name...'; inp.focus(); return; }
        drugLookup(term);
    }

    function drugLookup(term) {
        var resultEl = document.getElementById('drug_result');
        if (!resultEl) return;
        var q = term.toLowerCase().trim();

        // Search DRUG_NAV class names
        var classMatch = null;
        DRUG_NAV.forEach(function(d, ci) {
            if (!classMatch && d.cls.toLowerCase().includes(q)) classMatch = { ci: ci, si: null };
            if (!classMatch) d.subs.forEach(function(s, si) {
                if (!classMatch && s.toLowerCase().includes(q)) classMatch = { ci: ci, si: si };
            });
        });

        // Search DRUG_SYNONYM_DATA
        if (!classMatch) {
            var synMatch = _drugSynonymSearch(q);
            if (synMatch) classMatch = { ci: synMatch.ci, si: synMatch.si, redirectFrom: term, redirectTo: synMatch.name };
        }

        if (classMatch) {
            if (classMatch.redirectFrom) {
                resultEl.innerHTML = _drugRedirectCard(classMatch.redirectTo, DRUG_NAV[classMatch.ci].icon, classMatch.redirectFrom);
                setTimeout(function(){ showDrugClassDetail(classMatch.ci, classMatch.si); }, 500);
            } else {
                showDrugClassDetail(classMatch.ci, classMatch.si);
            }
            drugBrowseHide();
            return;
        }

        // No match — show suggestions
        var suggestions = [];
        DRUG_SYNONYM_DATA.forEach(function(d) {
            var all = [d.name.toLowerCase()].concat(d.synonyms);
            if (all.some(function(t){ return t.includes(q) || (q.length > 2 && t.startsWith(q[0])); }) && suggestions.length < 6)
                suggestions.push(d.name);
        });
        resultEl.innerHTML = '<div style="background:var(--surface);border:1px solid var(--border);border-radius:14px;padding:1.25rem;text-align:center;">'
            + '<div style="font-size:1.5rem;margin-bottom:0.5rem;">💊</div>'
            + '<div style="font-size:0.88rem;font-weight:700;color:var(--text-primary);margin-bottom:0.3rem;">No match for &quot;' + term + '&quot;</div>'
            + '<div style="font-size:0.75rem;color:var(--text-secondary);margin-bottom:0.75rem;">Did you mean?</div>'
            + '<div style="display:flex;flex-wrap:wrap;gap:0.4rem;justify-content:center;">'
            + suggestions.map(function(s){ return '<button onclick="drugLookup(\'' + s.replace(/'/g,"\\'") + '\')" style="background:rgba(124,58,237,0.1);border:1px solid rgba(124,58,237,0.3);color:#7c3aed;padding:0.3rem 0.75rem;border-radius:12px;font-size:0.75rem;font-weight:600;cursor:pointer;">' + s + '</button>'; }).join('')
            + '</div></div>';
        drugBrowseHide();
    }

    function _drugSynonymSearch(q) {
        var best = null, bestScore = 0;
        DRUG_SYNONYM_DATA.forEach(function(d) {
            var score = 0;
            var name = d.name.toLowerCase();
            if (name === q)              score = 100;
            else if (name.startsWith(q)) score = 80;
            else if (name.includes(q))   score = 60;
            else if (q.includes(name) && name.length > 3) score = 55;
            d.synonyms.forEach(function(s) {
                var sl = s.toLowerCase();
                if (sl === q)              score = Math.max(score, 95);
                else if (sl.startsWith(q)) score = Math.max(score, 70);
                else if (sl.includes(q))   score = Math.max(score, 50);
                else if (q.includes(sl) && sl.length > 3) score = Math.max(score, 45);
            });
            q.split(' ').forEach(function(w) {
                if (w.length < 3) return;
                if (name.includes(w)) score += 8;
                d.synonyms.forEach(function(s){ if (s.toLowerCase().includes(w)) score += 5; });
            });
            if (score > bestScore) { bestScore = score; best = d; }
        });
        return bestScore >= 45 ? best : null;
    }

    function _drugRedirectCard(name, icon, searched) {
        return '<div style="background:var(--surface);border:1.5px solid rgba(124,58,237,0.4);border-radius:14px;'
             + 'padding:1rem 1.1rem;margin-bottom:0.75rem;box-shadow:var(--shadow);display:flex;align-items:center;gap:0.75rem;">'
             + '<div style="width:38px;height:38px;border-radius:10px;background:rgba(124,58,237,0.1);'
             + 'display:flex;align-items:center;justify-content:center;font-size:1.25rem;flex-shrink:0;">' + icon + '</div>'
             + '<div style="flex:1;min-width:0;">'
             + '<div style="font-size:0.7rem;color:#7c3aed;font-weight:700;margin-bottom:0.15rem;">Redirecting…</div>'
             + '<div style="font-size:0.88rem;font-weight:800;color:var(--text-primary);">' + name + '</div>'
             + '<div style="font-size:0.7rem;color:var(--text-secondary);">Searched: "' + searched + '"</div>'
             + '</div></div>';
    }

    function drugBrowseHide() { var b = document.getElementById('drug_browse'); if (b) b.style.display = 'none'; }
    function drugBrowseShow() { var b = document.getElementById('drug_browse'); if (b) b.style.display = ''; }

    // ── DRUG AUTOCOMPLETE ─────────────────────────────────────────
    var _drugAcIdx = null, _drugAcSel = -1;

    function _drugBuildIndex() {
        if (_drugAcIdx) return _drugAcIdx;
        var idx = [];
        DRUG_NAV.forEach(function(d, ci) {
            idx.push({ type:'class', icon:d.icon, label:d.cls, sub:d.subs.length + ' subclasses',
                keywords: d.cls.toLowerCase(),
                action: function(i){ return function(){ drugAcClose(); showDrugClassDetail(i, null); }; }(ci) });
            d.subs.forEach(function(s, si) {
                idx.push({ type:'sub', icon:d.icon, label:s, sub:d.cls,
                    keywords: s.toLowerCase() + ' ' + d.cls.toLowerCase(),
                    action: function(i,j){ return function(){ drugAcClose(); showDrugClassDetail(i, j); }; }(ci, si) });
            });
        });
        DRUG_SYNONYM_DATA.forEach(function(d) {
            var sys = DRUG_NAV[d.ci];
            idx.push({ type:'drug', icon: sys ? sys.icon : '💊', label:d.name,
                sub: (sys ? sys.cls : '') + ' · ' + d.synonyms.slice(0,3).join(', '),
                keywords: d.name.toLowerCase() + ' ' + d.synonyms.join(' ').toLowerCase(),
                action: function(ci,si){ return function(){ drugAcClose(); showDrugClassDetail(ci, si); }; }(d.ci, d.si) });
        });
        _drugAcIdx = idx;
        return idx;
    }

    function drugAutoComplete(val) {
        var drop = document.getElementById('drug_ac');
        if (!drop) return;
        _drugAcSel = -1;
        var q = val.trim().toLowerCase();
        if (!q) { drugAcClose(); return; }
        var idx = _drugBuildIndex();
        var results = idx.map(function(item) {
            var lbl = item.label.toLowerCase(), kw = item.keywords, score = 0;
            if (lbl === q) score = 100;
            else if (lbl.startsWith(q)) score = 60;
            else if (lbl.includes(q)) score = 30;
            if (kw.includes(q)) score += 15;
            q.split(' ').forEach(function(w){ if (w.length > 1 && kw.includes(w)) score += 5; });
            if (item.type === 'drug') score += 6;
            if (item.type === 'class') score += 2;
            return { item:item, score:score };
        }).filter(function(x){ return x.score > 0; })
          .sort(function(a,b){ return b.score - a.score; })
          .slice(0, 8);
        if (!results.length) { drugAcClose(); return; }

        var typeOrder = ['drug','class','sub'];
        var typeLabels = { drug:'Drugs & Synonyms', class:'Drug Classes', sub:'Subclasses' };
        var groups = {};
        results.forEach(function(r){ var t = r.item.type; if (!groups[t]) groups[t] = []; groups[t].push(r.item); });

        function esc(s){ return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;'); }
        function hi(text, q) {
            var re = new RegExp('(' + q.replace(/[.*+?^${}()|[\]\\]/g,'\\$&') + ')','gi');
            return esc(text).replace(re,'<mark style="background:rgba(124,58,237,0.18);color:#7c3aed;border-radius:2px;padding:0 1px;font-weight:700;">$1</mark>');
        }
        var html = '', itemIdx = 0, flatItems = [];
        typeOrder.forEach(function(t) {
            if (!groups[t]) return;
            html += '<div style="padding:0.3rem 0.8rem 0.15rem;font-size:0.65rem;font-weight:700;text-transform:uppercase;letter-spacing:0.08em;color:var(--text-secondary);background:var(--background);">' + typeLabels[t] + '</div>';
            groups[t].forEach(function(item) {
                var i = itemIdx++;
                flatItems.push(item);
                html += '<div class="dac-item" onmousedown="event.preventDefault();_drugAcPick(' + i + ')" '
                      + 'style="display:flex;align-items:center;gap:0.6rem;padding:0.5rem 0.8rem;cursor:pointer;transition:background 0.12s;" '
                      + 'onmouseover="this.style.background=\'var(--background)\'" onmouseout="this.style.background=\'\'">';
                html += '<div style="width:28px;height:28px;border-radius:7px;background:rgba(124,58,237,0.1);display:flex;align-items:center;justify-content:center;font-size:0.9rem;flex-shrink:0;">' + item.icon + '</div>';
                html += '<div style="flex:1;min-width:0;"><div style="font-size:0.82rem;font-weight:600;color:var(--text-primary);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">' + hi(item.label, q) + '</div>';
                html += '<div style="font-size:0.68rem;color:var(--text-secondary);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">' + esc(item.sub) + '</div></div>';
                html += '<span style="font-size:0.7rem;color:#7c3aed;">›</span></div>';
            });
        });
        drop._flatItems = flatItems;
        drop.innerHTML = html;
        drop.style.display = 'block';
    }

    function _drugAcPick(idx) {
        var drop = document.getElementById('drug_ac');
        var items = drop && drop._flatItems;
        if (!items || !items[idx]) return;
        var inp = document.getElementById('drug_input');
        if (inp) inp.value = items[idx].label;
        drugAcClose();
        items[idx].action();
    }

    function drugInputKey(e) {
        var drop = document.getElementById('drug_ac');
        if (e.key === 'Enter') {
            if (drop && drop.style.display !== 'none' && _drugAcSel >= 0) { e.preventDefault(); _drugAcPick(_drugAcSel); }
            else drugSearch();
            return;
        }
        if (e.key === 'Escape') { drugAcClose(); return; }
        if (!drop || drop.style.display === 'none') return;
        var items = drop.querySelectorAll('.dac-item');
        if (!items.length) return;
        if (e.key === 'ArrowDown') { e.preventDefault(); _drugAcSel = Math.min(_drugAcSel + 1, items.length - 1); }
        else if (e.key === 'ArrowUp') { e.preventDefault(); _drugAcSel = Math.max(_drugAcSel - 1, 0); }
        else return;
        items.forEach(function(el, i){ el.style.background = i === _drugAcSel ? 'var(--background)' : ''; });
        items[_drugAcSel].scrollIntoView({ block:'nearest' });
    }

    function drugAcClose() {
        var drop = document.getElementById('drug_ac');
        if (drop) { drop.style.display = 'none'; drop._flatItems = null; }
        _drugAcSel = -1;
    }

    document.addEventListener('click', function(e) {
        if (!e.target.closest('#drug_input') && !e.target.closest('#drug_ac')) drugAcClose();
    });

    // ── DRUG PAGE RESET ───────────────────────────────────────────
    function drugPageReset() {
        var inp      = document.getElementById('drug_input');
        var resultEl = document.getElementById('drug_result');
        var histEl   = document.getElementById('drug_history');
        if (inp)      { inp.value = ''; inp.placeholder = 'e.g. beta blocker, antibiotic, antifungal...'; }
        if (resultEl) resultEl.innerHTML = '';
        if (histEl)   histEl.style.display = 'none';
        drugAcClose();
        _drugAcIdx = null;
        drugBrowseShow();
        drugInlineRender();
    }

    // ── DRUG HISTORY CHIPS (shown below search bar) ───────────────
    function drugUpdateHistory() {
        var el = document.getElementById('drug_history');
        if (!el) return;
        var drugItems = glossaryHistory.filter(function(h){ return h.type === 'drug'; }).slice(0, 8);
        if (!drugItems.length) { el.style.display = 'none'; return; }
        el.style.display = 'block';
        el.innerHTML = '<div style="font-size:0.65rem;font-weight:700;text-transform:uppercase;letter-spacing:0.06em;color:var(--text-secondary);margin-bottom:0.4rem;">Recent</div>'
            + '<div style="display:flex;flex-wrap:wrap;gap:0.3rem;">'
            + drugItems.map(function(h) {
                return '<button onclick="showDrugClassDetail(' + h.ci + ',' + (h.si === null ? 'null' : h.si) + ')" '
                    + 'style="background:var(--background);border:1px solid var(--border);color:var(--text-secondary);padding:0.2rem 0.55rem;border-radius:10px;font-size:0.7rem;cursor:pointer;">'
                    + (h.icon || '💊') + ' ' + h.term + '</button>';
            }).join('') + '</div>';
    }

// Rich Static Syllabus Explainers keyed by Article ID + Subject Fallbacks
// Kept separate so both curated briefs and live/synthesized briefs open detailed static notes on demand.

window.CIVILS_SUBJECT_NORMALIZE = {
  'Polity & Governance': 'Polity',
  'Polity': 'Polity',
  'Economy': 'Economy',
  'Environment & Ecology': 'Environment',
  'Environment': 'Environment',
  'Culture & Heritage': 'Art & Culture',
  'Art & Culture': 'Art & Culture',
  'International Relations': 'International Relations',
  'Science & Tech': 'Science & Tech',
  'Agriculture': 'Agriculture',
  'Society & Social Justice': 'Society',
  'Society': 'Society',
  'Defence & Security': 'Defence & Security',
  'Ethics & Integrity': 'Ethics',
  'Ethics': 'Ethics',
  'History': 'History',
  'Geography': 'Geography'
};

window.CIVILS_SUBJECT_META = {
  'Polity': { color: '#2b4f9e', soft: '#e9effa', icon: '⚖️', gsHint: 'GS-II' },
  'Economy': { color: '#b85316', soft: '#fdf0e7', icon: '📈', gsHint: 'GS-III' },
  'Environment': { color: '#1b6f4a', soft: '#e5f4ec', icon: '🌿', gsHint: 'GS-III' },
  'Art & Culture': { color: '#a3324d', soft: '#fbecef', icon: '🏛️', gsHint: 'GS-I' },
  'International Relations': { color: '#116979', soft: '#e4f3f6', icon: '🌐', gsHint: 'GS-II' },
  'Science & Tech': { color: '#3b4cca', soft: '#eceffd', icon: '🔬', gsHint: 'GS-III' },
  'Agriculture': { color: '#7a6c11', soft: '#f7f4e1', icon: '🌾', gsHint: 'GS-III' },
  'Society': { color: '#7b3575', soft: '#f6ebf5', icon: '👥', gsHint: 'GS-I' },
  'Defence & Security': { color: '#8f2d2d', soft: '#f9eaea', icon: '🛡️', gsHint: 'GS-III' },
  'Ethics': { color: '#5c4b23', soft: '#f4f0e4', icon: '🧭', gsHint: 'GS-IV' },
  'History': { color: '#8c4f1e', soft: '#f9efe6', icon: '📜', gsHint: 'GS-I' },
  'Modern History': { color: '#8c4f1e', soft: '#f9efe6', icon: '📜', gsHint: 'GS-I' },
  'Ancient & Medieval History': { color: '#6b3e26', soft: '#f5ece6', icon: '🏺', gsHint: 'GS-I' },
  'Geography': { color: '#1e5f74', soft: '#e6f2f6', icon: '🗺️', gsHint: 'GS-I' }
};

window.CIVILS_STATIC_EXPLAINERS = {
  'ca-19': {
    topicTitle: 'Western Disturbances, Himalayan Fragility & Disaster Management Act, 2005',
    subject: 'Environment',
    summary: 'Jammu & Kashmir lies in the young fold Western Himalayas — formed by ongoing Indian–Eurasian plate collision — making slopes inherently steep, fractured, and prone to landslides, flash floods, and earthquakes. Weather extremes driven by Western Disturbances interact directly with these fragile slopes.',
    keyPoints: [
      'Western Disturbances (WDs): Extratropical low-pressure storms originating over the Mediterranean/Caspian region, steered eastward into NW India by the Subtropical Westerly Jet Stream. Essential for winter snowpack (feeding Himalayan rivers) and Rabi wheat.',
      'Cloudburst Definition (IMD): Extreme localised precipitation exceeding 100 mm per hour over a small area (~20–30 sq km), commonly triggered by orographic lifting of warm moist air up steep mountain valleys.',
      'Jhelum Basin & Wetlands: Jhelum rises at Verinag Spring (Anantnag), flows through Srinagar and Wular Lake (Ramsar site, tectonic origin), creating a gentle valley gradient susceptible to prolonged waterlogging when flood-spill channels clog.',
      'Disaster Management Act, 2005: Establishes three-tier statutory architecture — NDMA (chaired by Prime Minister), SDMA (chaired by Chief Minister / LG in UTs), and DDMA (chaired by District Collector/DM). Also created NDRF (under MHA) and NIDM.',
      'Sendai Framework (2015–2030): Global UN DRR blueprint shifting focus from post-disaster response to 4 priorities — understanding disaster risk, strengthening governance, investing in resilience, and "Build Back Better".'
    ],
    referenceBooks: 'NCERT Class XI India: Physical Environment (Physiography & Climate); NDMA Guidelines on Landslides & Urban Floods',
    examTip: 'Prelims favourite: Distinguish tropical cyclones (easterly flow, warm ocean, have an eye) vs Western Disturbances (extratropical, westerly jet stream, Mediterranean origin, NO eye).'
  },
  'ca-01': {
    topicTitle: 'Article 21, Right to Privacy & Statutory Regulation',
    subject: 'Polity',
    summary: 'Under the Indian Constitution, Article 21 ("Protection of life and personal liberty") has been progressively widened through judicial interpretation from Maneka Gandhi (1978) to K.S. Puttaswamy (2017). The 9-judge Puttaswamy bench unanimously held that the Right to Privacy is intrinsic to life and liberty under Part III.',
    keyPoints: [
      'Three-fold Proportionality Test (Puttaswamy): Any State restriction on privacy must satisfy (1) Legality (backed by a valid law), (2) Legitimate State Aim (necessity in a democratic society), and (3) Proportionality (rational nexus & least intrusive means) plus procedural safeguards.',
      'Reasonable Restrictions vs Absolute Rights: Fundamental Rights are not absolute; Article 21 allows deprivation only by "procedure established by law", which after Maneka Gandhi must be fair, just, and reasonable (substantive due process).',
      'Constitutional vs Statutory Bodies: Bodies created by an Act of Parliament (like DPBI under DPDP Act, 2023 or CIC under RTI Act, 2005) are statutory bodies — their powers, tenure, and removal rules are set by statute rather than the Constitution.',
      'Right to Information (RTI Act, 2005) is derived from Article 19(1)(a) (freedom of speech and expression). Amending Section 8(1)(j) directly recalibrates the balance between transparency and individual privacy.'
    ],
    referenceBooks: 'M. Laxmikanth — Fundamental Rights (Ch. 7) & Statutory Bodies; NCERT Class XI Indian Constitution at Work',
    examTip: 'UPSC frequently tests the distinction between Constitutional, Statutory, and Executive bodies — and asks whether a right (like Privacy or Information) is explicitly written in the text or judicially inferred.'
  },
  'ca-02': {
    topicTitle: 'Fiscal Federalism, Article 280 & Centre-State Financial Relations',
    subject: 'Polity',
    summary: 'Part XII of the Constitution (Articles 264–293) allocates taxation powers and revenue-sharing rules between the Union and States. Because the Constitution assigns buoyant, broad-based taxes largely to the Union while States bear heavy social-sector expenditure, vertical fiscal imbalance is corrected by the Finance Commission.',
    keyPoints: [
      'Article 280: President constitutes the Finance Commission every 5 years (1 Chairperson + 4 other members). Parliament determines their qualifications via the Finance Commission (Miscellaneous Provisions) Act, 1951.',
      'Article 270 (Divisible Pool): Union taxes distributed between Centre and States, EXCLUDING cesses, surcharges (Article 271), and cost of collection — which is why rising cesses shrink States’ effective share.',
      'Article 275 vs Article 282: Article 275 covers statutory grants-in-aid recommended by the Finance Commission (charged on Consolidated Fund of India). Article 282 allows discretionary grants for public purposes (used for Centrally Sponsored Schemes).',
      'Article 280(3)(bb) & (c): Added by 73rd and 74th Amendments (1992) to augment Consolidated Fund of a State for Panchayats and Municipalities based on State Finance Commission reports.'
    ],
    referenceBooks: 'M. Laxmikanth — Centre-State Relations & Finance Commission; Indian Economy by Ramesh Singh (Public Finance)',
    examTip: 'Remember: Surcharges (Art. 271) and Cesses are NOT part of the divisible pool under Art. 270. Also distinguish Art. 275 (FC statutory grants) from Art. 282 (discretionary grants).'
  },
  'ca-03': {
    topicTitle: 'Carbon Markets, Climate Mitigation & Hydrogen Classification',
    subject: 'Environment',
    summary: 'Carbon pricing works on the "polluter pays" principle using two main static mechanisms: a Carbon Tax (price fixed, emission quantity varies) and a Cap-and-Trade / Emissions Trading System (quantity capped, permit price discovered by the market).',
    keyPoints: [
      'Hydrogen Colour Spectrum: Grey H2 (fossil fuels/steam methane reforming with CO2 released), Blue H2 (fossil fuels + Carbon Capture, Utilisation & Storage), Green H2 (water electrolysis powered by renewable energy — near-zero lifecycle emissions), Pink/Purple H2 (nuclear-powered electrolysis).',
      'Energy Conservation Act, 2001 (amended 2022): Empowers the Central Government to notify energy efficiency standards, mandate non-fossil energy shares, and specify Carbon Credit Trading Schemes via BEE.',
      'India’s Updated NDCs (Paris Agreement): (1) Reduce emissions intensity of GDP by 45% by 2030 (2005 level); (2) ~50% cumulative electric power installed capacity from non-fossil sources by 2030; (3) Create 2.5–3 billion tonnes CO2 equivalent carbon sink; (4) Net Zero by 2070 (Panchamrit).',
      'Border Carbon Adjustments: Aim to prevent "carbon leakage" (industries relocating to regions with looser emission rules) — raising WTO compatibility debates for developing nations under CBDR-RC.'
    ],
    referenceBooks: 'Shankar IAS Environment — Climate Change Mitigation & India’s Policies; NCERT Class XII Biology (Environmental Issues)',
    examTip: 'Learn the exact difference between PAT (energy-saving certificates / ESCerts), CCTS (carbon credits / GHG intensity), and Green Credit Programme (voluntary eco-actions administered by ICFRE).'
  },
  'ca-04': {
    topicTitle: 'Inflation Types, Price Indices & RBI Monetary Policy Instruments',
    subject: 'Economy',
    summary: 'Inflation measures the sustained rise in the general price level. Static macroeconomics distinguishes Demand-Pull inflation (excess money/spending chasing limited goods) from Cost-Push inflation (supply shocks like oil spikes or monsoons). Monetary policy directly cools demand-pull pressure but has limited direct control over supply-side food spikes.',
    keyPoints: [
      'Quantitative Tools of RBI: Repo Rate (short-term lending against G-Sec collateral), Reverse Repo / SDF (absorbing surplus liquidity; SDF is collateral-free), MSF (penal ceiling rate for emergency overnight borrowing), CRR (cash parked with RBI; earns NO interest), SLR (liquid reserves held by banks themselves; earns return).',
      'CPI vs WPI: CPI-Combined (base 2011–12, compiled by NSO/MoSPI) tracks retail prices including services and assigns ~45.86% weight to food & beverages. WPI (base 2011–12, compiled by DPIIT) tracks wholesale goods only (zero services weight).',
      'GDP Deflator: Nominal GDP ÷ Real GDP × 100 — covers ALL domestically produced goods & services, unlike CPI which includes imported consumer goods.',
      'Headline vs Core Inflation: Core inflation excludes volatile food and fuel categories to reveal persistent underlying demand pressures.'
    ],
    referenceBooks: 'NCERT Class XII Introductory Macroeconomics (Money & Banking); Vivek Singh / Ramesh Singh Indian Economy',
    examTip: 'Classic Prelims traps: (1) CRR earns NO interest; (2) WPI excludes services; (3) Raising Repo Rate reduces money supply and strengthens the currency; (4) SDF requires NO collateral.'
  },
  'ca-05': {
    topicTitle: 'Orbits, Launch Vehicles & Propulsion Fundamentals',
    subject: 'Science & Tech',
    summary: 'Every space mission pairs an orbit type with the right launch-vehicle propulsion stage. Lower orbits (LEO) support observation satellites, ISS, and crewed capsules; higher geostationary orbits (GSO/GEO) match Earth’s 24-hour rotation for continuous telecom and weather coverage.',
    keyPoints: [
      'Orbit Types: LEO (~160–2,000 km; high speed, low latency, earth observation & Gaganyaan at ~400 km); MEO (~2,000–35,786 km; navigation satellites like GPS/NavIC MEO components); GEO (~35,786 km equatorial; appears stationary over one point on Earth).',
      'ISRO Launch Vehicles: SSLV (small satellites up to 500 kg to LEO); PSLV (4-stage S-L-S-L workhorse; Sun-Synchronous Polar Orbits & interplanetary boosts like MOM/Aditya-L1); GSLV Mk-II (3-stage with indigenous CE-7.5 cryo); LVM3 / Mk-III (heavy lift ~4T to GTO, ~8–10T to LEO; Chandrayaan-3 & HLVM3 for Gaganyaan).',
      'Propulsion Basics: Solid fuels (high thrust, cannot be throttled/shut off mid-burn); Liquid fuels (storable hypergolic Vikas engine, throttleable); Cryogenic (Liquid O2 at −183°C & Liquid H2 at −253°C — highest specific impulse/efficiency); Semi-cryogenic (LOX + refined kerosene/methane).',
      'Lagrange Points (L1–L5): Positions in a two-body gravitational system where gravitational pulls balance centripetal force, letting spacecraft hold station with minimal fuel (Aditya-L1 at L1; James Webb Telescope at L2).'
    ],
    referenceBooks: 'ISRO official mission brochures; NCERT Class XI Physics (Gravitation)',
    examTip: 'Know exact differences between PSLV (polar/Sun-synchronous) vs GSLV/LVM3 (geostationary/heavy lift) and why cryogenic engines use LOX + LH2 at ultra-low temperatures.'
  },
  'ca-06': {
    topicTitle: 'Indian Foreign Policy Doctrines & Bay of Bengal Geography',
    subject: 'International Relations',
    summary: 'India’s neighbourhood policy builds on layered doctrines: Gujral Doctrine (1996 — non-reciprocity with smaller neighbours), Look East → Act East (economic + strategic connectivity with ASEAN), Neighbourhood First, and SAGAR (Security and Growth for All in the Region).',
    keyPoints: [
      'SAARC vs BIMSTEC: SAARC (1985, Dhaka Declaration, Secretariat in Kathmandu, 8 members incl. Pakistan, Afghanistan, Maldives) is stalled by bilateral friction. BIMSTEC (1997, Bangkok Declaration, Secretariat in Dhaka, 7 members) bridges South & Southeast Asia around the Bay of Bengal.',
      'Key Strategic Map Points: Sittwe Port (Kaladan River, Rakhine State, Myanmar), Chittagong & Mongla ports (Bangladesh), Hambantota & Trincomalee (Sri Lanka), Andaman & Nicobar Islands guarding the Six Degree Channel / Malacca Strait approaches.',
      'India’s Northeast Geo-economics: The narrow Siliguri Corridor ("Chicken’s Neck", ~22 km wide) makes multimodal access through Bangladesh and Myanmar vital for Northeast integration.'
    ],
    referenceBooks: 'Rajiv Sikri / NCERT Class XII Contemporary World Politics; Oxford Student Atlas (Bay of Bengal & ASEAN)',
    examTip: 'Always double-check groupings in Prelims: Maldives and Pakistan are in SAARC (NOT BIMSTEC); Myanmar and Thailand are in BIMSTEC & ASEAN (NOT SAARC).'
  },
  'ca-07': {
    topicTitle: 'Basics of Quantum Mechanics & Cryptography',
    subject: 'Science & Tech',
    summary: 'Classical computers store information as deterministic bits (0 or 1). Quantum computers use qubits governed by quantum mechanics — unlocking exponential parallelism for specific optimisation, simulation, and factoring problems.',
    keyPoints: [
      'Superposition: A qubit can exist in a linear combination (coherence) of both 0 and 1 simultaneously until measured.',
      'Entanglement: Two or more qubits become quantum-linked so the state of one instantaneously correlates with the other regardless of physical distance.',
      'Quantum Decoherence: External thermal/electromagnetic noise destroys fragile quantum states — requiring extreme dilution refrigeration near absolute zero (~15 millikelvin) for superconducting qubits.',
      'Asymmetric Cryptography Risk: Public-key RSA/ECC encryption relies on the difficulty of factoring giant numbers. Shor’s algorithm on a fault-tolerant quantum computer could break RSA — driving Post-Quantum Cryptography (PQC) and QKD.'
    ],
    referenceBooks: 'DST National Quantum Mission brief; NCERT Class XII Physics (Dual Nature of Matter)',
    examTip: 'Distinguish between QKD (physics-based key exchange detecting eavesdroppers) and PQC (classical mathematical algorithms resistant to quantum attacks).'
  },
  'ca-08': {
    topicTitle: 'Wetland Ecology, Ramsar Criteria & Eutrophication',
    subject: 'Environment',
    summary: 'Wetlands are transitional ecosystems (ecotones) between terrestrial and aquatic systems, characterised by hydric soils, hydrophytic vegetation, and seasonal or permanent water saturation.',
    keyPoints: [
      'Ecotone & Edge Effect: Transitional zones between two biomes often display higher species richness and density ("edge effect") than adjacent habitats.',
      'Eutrophication Process: Excess nitrate/phosphate sewage or fertiliser runoff → rapid algal bloom → sunlight blocked & submerged plants die → bacterial decomposition consumes dissolved oxygen (high BOD) → hypoxic dead zones & fish kills.',
      'Ramsar Convention (1971, Iran): Uses 9 criteria for designation (representative wetland, threatened species, ≥20,000 waterbirds, ≥1% of a waterbird population, fish spawning).',
      'Montreux Record: A subset register of Ramsar sites undergoing or threatened by adverse ecological change due to pollution, encroachment, or development (India: Keoladeo NP & Loktak Lake).'
    ],
    referenceBooks: 'Shankar IAS Environment — Aquatic Ecosystem & Wetlands; NCERT Class XII Biology (Ecosystem)',
    examTip: 'Remember: Biological Oxygen Demand (BOD) measures organic pollution — HIGHER BOD means LOWER dissolved oxygen and MORE polluted water.'
  },
  'ca-09': {
    topicTitle: 'Eighth Schedule, Official Languages & Ancient Scripts',
    subject: 'Art & Culture',
    summary: 'Language governance in India splits across two distinct frameworks: constitutional Official Language provisions (Part XVII, Articles 343–351 & Eighth Schedule) and cultural heritage designation (Classical Language status granted by the Ministry of Culture).',
    keyPoints: [
      'Eighth Schedule: Originally listed 14 languages (1950); expanded via Amendments to 22 languages — 21st (Sindhi, 1967), 71st (Konkani, Manipuri, Nepali, 1992), 92nd (Bodo, Dogri, Maithili, Santhali, 2003). English is NOT in the Eighth Schedule!',
      'Article 343: Official language of the Union is Hindi in Devanagari script (numerals: international form of Indian numerals).',
      'Article 350A: Facilities for instruction in mother-tongue at primary stage to linguistic minorities; Article 351: Directive for development of Hindi.',
      'Ancient Literary Traditions: Pali (Theravada Buddhist Tripitaka — Sutta, Vinaya, Abhidhamma), Prakrit (Jain Agamas, Ashokan edicts in Brahmi/Kharoshthi scripts, Gathasattasai), Sanskrit (Vedas, Upanishads, Sangam-era contemporaries & classical drama), Tamil (Sangam literature — Tolkappiyam, Tirukkural, Silappatikaram).'
    ],
    referenceBooks: 'Nitin Singhania — Indian Art & Culture (Languages & Literature); M. Laxmikanth (Official Language)',
    examTip: 'High-yield trap: English, Pali, and Prakrit are NOT in the Eighth Schedule. Also remember 21st, 71st, and 92nd Amendments (trick: 21 + 71 = 92!).'
  },
  'ca-10': {
    topicTitle: 'Parliamentary Tenure, Dissolution & Constitutional Amendment Procedure',
    subject: 'Polity',
    summary: 'India’s parliamentary system operates on responsible government — the Council of Ministers stays in office only while commanding confidence of the Lok Sabha (Article 75(3)) or State Assembly (Article 164(2)). Fixed 5-year tenures can therefore end prematurely via dissolution.',
    keyPoints: [
      'Articles 83 & 172: Normal duration of Lok Sabha / State Legislative Assembly is 5 years from its first meeting; extendable by up to 1 year at a time during National Emergency (Art. 352).',
      'Rajya Sabha & State Legislative Councils: Permanent Houses (not subject to dissolution); 1/3rd of members retire every 2 years (Article 83(1) & 172(2)).',
      'Article 368 Amendment Types: (1) Special majority of Parliament (2/3rd present & voting + >50% total strength); (2) Special majority + ratification by at least HALF of State Legislatures (for federal provisions like President election, Supreme Court, 7th Schedule, Art. 368 itself).',
      'Basic Structure Doctrine (Kesavananda Bharati, 1973): Parliament cannot alter essential features such as federalism, democracy, free & fair elections, judicial review, and secularism.'
    ],
    referenceBooks: 'M. Laxmikanth — Amendment of the Constitution, Parliament & State Legislature',
    examTip: 'Remember: No prior presidential permission is needed to introduce a Constitutional Amendment Bill, and there is NO Joint Sitting under Article 108 if Houses disagree on it.'
  },
  'ca-11': {
    topicTitle: 'Cropping Seasons, MSP Formula & Agricultural Geography',
    subject: 'Agriculture',
    summary: 'India’s three cropping seasons align with the monsoon calendar. While the 1960s Green Revolution transformed wheat and rice output in irrigated belts, pulse and oilseed acreage stagnated in rainfed regions due to skewed procurement and price-risk differences.',
    keyPoints: [
      'Cropping Seasons: Kharif (June–Oct, monsoon: paddy, soyabean, groundnut, cotton, bajra); Rabi (Oct–April, winter: wheat, mustard/rapeseed, gram, barley); Zaid (March–June, short summer: watermelon, cucumber, moong).',
      'MSP Cost Concepts (CACP): A2 (actual paid-out cash/kind costs); A2+FL (paid-out + imputed value of unpaid family labour — current MSP benchmark at 1.5x); C2 (comprehensive cost including imputed rent on owned land & interest on fixed capital — Swaminathan Commission formula).',
      'Ideal Agro-Climate for Oilseeds: Groundnut (tropical sandy loam, moderate rainfall 50–75 cm); Mustard (cool Rabi crop, Rajasthan leads production); Soybean (warm Kharif, Madhya Pradesh & Maharashtra); Oil Palm (equatorial wet tropical, >200 cm rainfall).'
    ],
    referenceBooks: 'NCERT Class X Geography (Agriculture) & Class XII India People & Economy',
    examTip: 'Prelims often mixes up Kharif vs Rabi crops (e.g., Soybean & Groundnut = Kharif; Mustard & Linseed = Rabi) and asks whether MSP has statutory legal guarantee (currently NO).'
  },
  'ca-12': {
    topicTitle: 'Rio Earth Summit (1992), Biodiversity Hotspots & Conservation Modes',
    subject: 'Environment',
    summary: 'Modern global biodiversity law traces directly to the 1992 Rio Earth Summit, which produced three legally binding sister conventions ("Rio Conventions"): UNFCCC (climate), CBD (biodiversity), and UNCCD (desertification).',
    keyPoints: [
      'In-situ vs Ex-situ Conservation: In-situ protects species in natural habitats (National Parks, Wildlife Sanctuaries, Biosphere Reserves, Sacred Groves). Ex-situ conserves outside natural habitat (Botanical gardens, Zoos, Seed banks, Cryopreservation).',
      'India’s 4 Biodiversity Hotspots (Norman Myers criteria: ≥1,500 endemic vascular plants + ≥70% habitat loss): Himalaya, Indo-Burma, Western Ghats, and Sundaland (Nicobar Islands).',
      'CBD Objectives (3): (1) Conservation of biological diversity; (2) Sustainable use of its components; (3) Fair & equitable sharing of benefits from genetic resources.',
      'India’s Biological Diversity Act, 2002 (amended 2023): Three-tier structure — National Biodiversity Authority (NBA, Chennai), State Biodiversity Boards (SBBs), and local Biodiversity Management Committees (BMCs) maintaining People’s Biodiversity Registers (PBRs).'
    ],
    referenceBooks: 'Shankar IAS Environment — Biodiversity & Indian Environmental Legislations',
    examTip: 'Check the exact 4 biodiversity hotspots in India — the Eastern Ghats are NOT a hotspot, while Nicobar (Sundaland) IS!'
  },
  'ca-13': {
    topicTitle: 'Foundations of AI, Machine Learning & Constitutional Free Speech',
    subject: 'Science & Tech',
    summary: 'Modern generative AI rests on neural networks trained on massive datasets. Understanding the static layers — AI → Machine Learning → Deep Learning → Large Language Models (LLMs) — clarifies why compute (GPUs), clean datasets, and regulation matter.',
    keyPoints: [
      'AI Hierarchy: AI (broad goal of intelligent systems) ⊃ Machine Learning (algorithms learning patterns from data) ⊃ Deep Learning (multi-layer artificial neural networks) ⊃ Generative AI / LLMs (predicting text/images/code using transformer architectures).',
      'Key Risks: Algorithmic Bias (reflecting skewed training data), Hallucination (fabricating plausible-sounding falsehoods), Deepfakes (synthetic media impersonation), and Black-Box Opacity (lack of explainability).',
      'Article 19(1)(a) & 19(2): AI content moderation and deepfake takedowns must stay within the 8 reasonable restrictions listed under Article 19(2) (sovereignty, security, public order, decency, defamation, etc.).',
      'IT Act, 2000 Section 79: Grants "safe harbour" immunity to intermediaries only while they comply with due-diligence rules (IT Intermediary Rules, 2021).'
    ],
    referenceBooks: 'MeitY AI Governance notes; Science & Tech current compendium',
    examTip: 'Note the distinction between Section 66A of IT Act (struck down in Shreya Singhal, 2015) and Section 79 (intermediary safe harbour conditional on due diligence).'
  },
  'ca-14': {
    topicTitle: 'Bretton Woods Institutions, Balance of Payments & IMF Quotas',
    subject: 'Economy',
    summary: 'Established in 1944 at Bretton Woods (New Hampshire, USA), the IMF and World Bank divide global economic stabilization and long-term development mandates.',
    keyPoints: [
      'IMF vs World Bank: IMF provides short-to-medium-term Balance of Payments (BoP) crisis financing, exchange-rate surveillance, and technical advice. World Bank provides long-term infrastructure, poverty-alleviation, and climate-development loans/grants.',
      'IBRD vs IDA: IBRD lends to creditworthy middle-income nations at near-market terms; IDA ("soft loan window") offers concessional/interest-free credits to the world’s poorest nations.',
      'SDR (Special Drawing Right): NOT a currency or claim on IMF directly, but an international reserve asset ("paper gold") giving holders potential claim on freely usable currencies of IMF members.',
      'Exchange Rate & BoP Link: Current Account Deficit (CAD) occurs when imports of goods, services & net transfers exceed exports; financed by Capital Account inflows (FDI, FPI, ECBs, NRI deposits) or forex reserve drawdown.'
    ],
    referenceBooks: 'NCERT Class XII Macroeconomics (Open Economy); Ramesh Singh (International Economic Organisations)',
    examTip: 'Remember the exact 5 SDR basket currencies: USD, EUR, CNY, JPY, GBP (added CNY in 2016). Indian Rupee is NOT included.'
  },
  'ca-15': {
    topicTitle: 'Demographic Transition Theory & DPSP Social Security Articles',
    subject: 'Society',
    summary: 'Demographic Transition Theory maps how societies shift from high birth & death rates (Stage 1) → falling death rates & population boom (Stage 2) → falling birth rates & demographic dividend (Stage 3) → low birth/death rates & ageing populations (Stage 4/5).',
    keyPoints: [
      'Demographic Dividend: Economic growth window when the working-age population (15–64 years) dominates relative to dependent children (0–14) and elderly (65+) — i.e., a low Dependency Ratio.',
      'Total Fertility Rate (TFR): Average number of children born per woman across her reproductive life. Replacement level = 2.1 (accounts for infant/child mortality). India’s NFHS-5 TFR = 2.0.',
      'Constitutional Mandate: Article 41 (DPSP) directs State assistance for old age/unemployment/sickness; Article 46 covers weaker sections; Entry 23 of Concurrent List covers Social Security & Social Insurance.'
    ],
    referenceBooks: 'NCERT Class XII Indian Society (Demographic Structure); M. Laxmikanth (DPSP)',
    examTip: 'Know the difference between Replacement Fertility (2.1), Crude Birth Rate (births per 1,000 population), and Dependency Ratio.'
  },
  'ca-16': {
    topicTitle: 'Indian Ocean Chokepoints, Maritime Law (UNCLOS) & Defence Triad',
    subject: 'Defence & Security',
    summary: 'Maritime strategy rests on Sea Lines of Communication (SLOCs) and strategic straits ("chokepoints") connecting major oceans. Understanding UNCLOS maritime zones clarifies naval transit rights and resource sovereignty.',
    keyPoints: [
      'UNCLOS (1982) Zones measured from baseline: Territorial Sea (12 NM — full sovereignty + innocent passage); Contiguous Zone (24 NM — customs/fiscal/immigration enforcement); Exclusive Economic Zone / EEZ (200 NM — exclusive resource/economic rights, freedom of navigation for all); High Seas (beyond 200 NM — global commons).',
      'Key Chokepoints (West to East): Strait of Gibraltar → Suez Canal → Bab-el-Mandeb (Red Sea/Gulf of Aden) → Strait of Hormuz (Persian Gulf/Gulf of Oman) → Strait of Malacca (Andaman Sea/South China Sea) → Sunda & Lombok Straits.',
      'Nuclear Doctrine of India (2003): Credible Minimum Deterrence, No First Use (NFU), massive retaliation against nuclear/biological/chemical attack, civilian political control (Nuclear Command Authority chaired by PM).'
    ],
    referenceBooks: 'Oxford Student Atlas (Indian Ocean Chokepoints); Challenge & Strategy (Internal/External Security)',
    examTip: 'Keep the 12 NM / 24 NM / 200 NM zones crystal clear! India grants "innocent passage" in Territorial Sea and freedom of navigation in EEZ.'
  },
  'ca-17': {
    topicTitle: 'Court Hierarchy, Writs & Alternative Dispute Resolution (ADR)',
    subject: 'Polity',
    summary: 'India has an integrated, unified judiciary — Supreme Court at the apex, High Courts at the state level, and Subordinate Courts below. To uphold speedy justice (part of Article 21), statutory ADR mechanisms divert suitable disputes outside formal trials.',
    keyPoints: [
      'Constitutional Articles: Supreme Court (Art. 124–147); High Courts (Art. 214–231); Subordinate Courts (Art. 233–237); Judicial independence ensured via security of tenure, charged expenditure on Consolidated Fund, and ban on discussion of judge conduct (Art. 121/211).',
      'Article 39A (42nd Amendment, 1976): Equal justice and free legal aid — statutory backbone of NALSA, State Legal Services Authorities, and Lok Adalats (Legal Services Authorities Act, 1987).',
      '4 Primary ADR Modes: (1) Arbitration (binding private award); (2) Mediation (neutral facilitator helps parties reach voluntary settlement); (3) Conciliation (active neutral proposes settlement terms); (4) Lok Adalat (final, non-appealable settlement award with refunded court fee).'
    ],
    referenceBooks: 'M. Laxmikanth — Supreme Court, High Court, Subordinate Courts & Lok Adalats',
    examTip: 'Classic Prelims trap: A Lok Adalat award is deemed a civil court decree and NO appeal lies against it in any court!'
  },
  'ca-18': {
    topicTitle: 'Foundational Values of Civil Services & Moral Thinkers',
    subject: 'Ethics',
    summary: 'GS-IV Ethics bridges philosophical frameworks (Deontology, Utilitarianism, Virtue Ethics) with practical administrative conduct (Rule of Law, Impartiality, Empathy, Accountability).',
    keyPoints: [
      'Nolan’s Seven Principles (1995): Selflessness, Integrity, Objectivity, Accountability, Openness, Honesty, Leadership.',
      '2nd ARC Ethics in Governance Principles: Integrity, Impartiality, Commitment to public service, Empathy & compassion toward weaker sections, Devotion to duty.',
      'Key Thinker Lenses: Immanuel Kant (Duty/Categorical Imperative — treat humans as ends, never merely as means); J.S. Mill/Bentham (Utilitarianism — greatest good of greatest number); Gandhi’s Antyodaya & Talisman (prioritise the weakest citizen); John Rawls (Veil of Ignorance — fairness for the least advantaged).'
    ],
    referenceBooks: '2nd ARC 4th Report (Ethics in Governance); Lexicon Ethics, Integrity & Aptitude',
    examTip: 'In GS-IV case studies, explicitly balance "Rule of Law / Efficiency" with "Empathy & Equity" using frameworks like Rawls’ Veil of Ignorance or Gandhi’s Talisman.'
  }
};

window.getStaticExplainerForBrief = function (brief) {
  if (!brief) return null;
  if (window.CIVILS_STATIC_EXPLAINERS[brief.id]) {
    return window.CIVILS_STATIC_EXPLAINERS[brief.id];
  }
  const subj = window.CIVILS_SUBJECT_NORMALIZE[brief.subject] || brief.subject || 'Polity';
  const templates = {
    'Polity': {
      topicTitle: `Core Static Foundation: ${subj}`,
      summary: 'Link this current governance development with constitutional Articles, Supreme Court doctrines, separation of powers, and statutory vs constitutional body distinctions.',
      keyPoints: [
        'Check which Part/Article/Schedule of the Constitution applies and whether any Amendment (e.g., 42nd, 44th, 73rd, 74th, 101st) is involved.',
        'Identify whether the nodal institution is Constitutional, Statutory, or Executive/Extra-constitutional.',
        'Verify federalism impact (Union, State, or Concurrent List under the Seventh Schedule).'
      ],
      referenceBooks: 'M. Laxmikanth — Indian Polity; NCERT Class XI Indian Constitution at Work'
    },
    'Economy': {
      topicTitle: `Core Static Foundation: ${subj}`,
      summary: 'Connect this economic update with macro fundamentals: fiscal vs monetary policy levers, inflation indices, GDP components, banking regulation, and Balance of Payments effects.',
      keyPoints: [
        'Trace whether the policy works via Fiscal Policy (Union Budget, taxes, subsidies) or Monetary Policy (RBI Repo, SDF, CRR/SLR).',
        'Assess impact on inflation, growth, fiscal deficit, exchange rate, and external sector stability.',
        'Check compiling/regulatory agencies (NSO, DPIIT, RBI, SEBI, Finance Commission).'
      ],
      referenceBooks: 'NCERT Class XII Macroeconomics; Ramesh Singh / Vivek Singh Indian Economy'
    },
    'Environment': {
      topicTitle: `Core Static Foundation: ${subj}`,
      summary: 'Link this environmental update to Indian statutory laws (EPA 1986, WPA 1972, FCA 1980, BD Act 2002), IUCN statuses, and Rio/UN multilateral treaties.',
      keyPoints: [
        'Check exact legal backing, nodal ministry/authority (MoEFCC, NTCA, CPCB, BEE, ICFRE, NBA).',
        'Note IUCN Red List category and Schedule under Wildlife (Protection) Act, 1972 if a species is mentioned.',
        'Link to global agreements (UNFCCC, Paris Agreement, CBD, Ramsar, CITES, BRS Conventions).'
      ],
      referenceBooks: 'Shankar IAS Environment; NCERT Class XII Biology (Ecology chapters)'
    },
    'Art & Culture': {
      topicTitle: `Core Static Foundation: ${subj}`,
      summary: 'Connect this heritage update to chronological dynasties, regional architectural styles (Nagara, Dravida, Vesara), literary texts, inscriptions, and UNESCO/GI frameworks.',
      keyPoints: [
        'Identify patronage dynasty, period (Ancient/Medieval/Modern), geographic region, and distinctive architectural/artistic features.',
        'Note script/language connections (Brahmi, Kharoshthi, Sanskrit, Pali, Prakrit, Tamil).',
        'Distinguish Ministry of Culture heritage tags from UNESCO World Heritage criteria.'
      ],
      referenceBooks: 'NCERT Class XI Fine Arts; Nitin Singhania — Indian Art & Culture'
    },
    'International Relations': {
      topicTitle: `Core Static Foundation: ${subj}`,
      summary: 'Map this diplomatic update onto India’s core doctrines (Neighbourhood First, Act East, Strategic Autonomy, Global South) and key multilateral groupings/chokepoints.',
      keyPoints: [
        'Verify exact membership, founding declaration, and headquarters/secretariat of any grouping mentioned.',
        'Locate bordering countries, straits, ports, and strategic corridors on the atlas.',
        'Assess trade, energy security, diaspora, and Indo-Pacific strategic implications.'
      ],
      referenceBooks: 'NCERT Class XII Contemporary World Politics; Oxford Student Atlas'
    },
    'Science & Tech': {
      topicTitle: `Core Static Foundation: ${subj}`,
      summary: 'Focus on fundamental scientific principles, real-world dual-use applications, nodal Indian agencies (ISRO, DST, DBT, DRDO, MeitY), and ethical/safety governance.',
      keyPoints: [
        'Break down the core working principle (e.g., orbit type, gene editing mechanism, AI/quantum architecture).',
        'Identify key Indian implementing ministries, missions, and private-sector ecosystem roles.',
        'Flag common Prelims distractors (overly broad claims like "first in world", "zero risk", or "only India").'
      ],
      referenceBooks: 'NCERT Science (Classes IX–XII selected chapters); Official DST/ISRO/MeitY briefs'
    }
  };
  const base = templates[subj] || templates['Polity'];
  return {
    ...base,
    subject: subj,
    examTip: `Pair this live/recent update under ${subj} with its static textbook chapter above — UPSC Prelims routinely turns a current headline into a static concept question.`
  };
};

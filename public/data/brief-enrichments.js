// Deep UPSC Explanations, Recurring News Timelines & Prelims Trap vs Reality Tables
// Attached dynamically to curated briefs (with smart subject fallbacks for live RSS articles).

window.CIVILS_BRIEF_ENRICHMENTS = {
  'ca-19': {
    whatsGoingOn: 'Jammu & Kashmir is experiencing more frequent, intense, and erratic extreme weather — sudden cloudbursts, unseasonal heavy rain/snow, severe winter dry spells followed by abrupt downpours, flash floods in river valleys, and highway-crippling landslides. Instead of isolated events, each shock now cascades across roads, power lines, hospitals, apple orchards, and tourism simultaneously.',
    whyHappening: [
      'Accelerated Himalayan Warming: Higher-altitude mountain belts are warming faster than the global average, accelerating glacier melt, shifting snow to rain, and destabilising permafrost slopes.',
      'Erratic Western Disturbances: Changing jet-stream patterns trigger stronger, off-season Western Disturbances colliding with warm Arabian Sea/monsoon moisture — generating intense cloudbursts.',
      'Anthropogenic Terrain Stress: Aggressive slope-cutting for highway widening, unscientific hill construction, and deforestation loosen fragile young fold rock strata.',
      'Loss of Natural Sponges: Encroachment and siltation inside Srinagar’s wetlands (Wular, Dal, Hokersar) and Jhelum floodplains strip away natural flood-absorption capacity.'
    ],
    challenges: [
      'Monitoring Blind Spots: Rugged topography creates radar shadows; dense Automatic Weather Stations (AWS) and Glacial Lake Outburst Flood (GLOF) sensors remain inadequate in upper catchments.',
      'Single-Corridor Fragility: Heavy dependence on NH-44 (Jammu–Srinagar) means a single Ramban landslide paralyses food, fuel, medicine, and fruit-truck movement across the Valley.',
      'Development vs Ecology Conflict: Expanding hotels, pilgrimage/tourist footfall, and river-valley hydropower often outpace carrying-capacity assessments and building-code enforcement.',
      'Institutional Fragmentation: Coordination delays across IMD (forecasts), CWC (river levels), BRO (highways), NDMA/SDMA (relief), and municipal bodies hinder last-mile evacuation.'
    ],
    govtShouldDo: [
      'Deploy Hyper-Local Early Warning: Add X-band Doppler radars, high-altitude AWS grids, SMS/cell-broadcast alerts, and real-time GLOF sensors on vulnerable proglacial lakes.',
      'Mandate Slope & Carrying-Capacity Audits: Make rigorous geotechnical, hydrological, and cumulative environmental audits compulsory before clearing hill roads, tunnels, and resorts.',
      'Restore Wetlands & Drainage: Reclaim and de-silt Jhelum flood-spill channels, enforce zero-construction buffers around Wular/Dal/Hokersar, and upgrade Srinagar stormwater drainage.',
      'Climate-Proof Economy & Lifelines: Promote hail-nets, micro-irrigation, and parametric insurance for apple/saffron growers; decentralise solar battery backup for hospitals and telecom towers.',
      'Empower Local Response: Expand trained village volunteers (Aapda Mitra), stock prepositioned winter rations/medicines in cut-off districts, and integrate multi-hazard zoning into UT Master Plans.'
    ],
    deepExplanation: [
      'Understanding "Cascading Risks": A conventional disaster hits one sector (e.g., flood damages houses). A cascading disaster amplifies through tightly coupled systems — landslide blocks highway → fuel runs out → diesel generators stop → hospital/telecom fails → rescue coordination breaks down → orchard harvest rots → rural debt spikes.'
    ],
    yearTimeline: [
      { period: 'Sep 2014', event: 'Historic Kashmir floods submerge Srinagar after intense rain on saturated Jhelum basin — exposing encroached flood channels.' },
      { period: '2015', event: 'India adopts the Sendai Framework for Disaster Risk Reduction (2015–2030) emphasising prevention and early warning over post-disaster relief.' },
      { period: '2023–25', event: 'Frequent cloudbursts, Ramban NH-44 landslides, erratic winter dry spells affecting Gulmarg snowfall & saffron yields, and NDMA GLOF risk mapping across Himalayan states.' },
      { period: '2026', event: 'Renewed focus on integrated cascading-risk preparedness across Jammu & Kashmir’s infrastructure, drainage, wetlands, and early-warning architecture.' }
    ],
    prelimsTraps: [
      { trap: 'Western Disturbances originate over the Bay of Bengal during summer.', reality: 'They are extratropical storms originating over the Mediterranean Sea, arriving in NW India in winter via the Subtropical Westerly Jet Stream.' },
      { trap: 'Disaster Management Act, 2005 gives NDMA Chairpersonship to the Union Home Minister.', reality: 'The Prime Minister is ex-officio Chairperson of NDMA (Union Home Minister heads the National Executive Committee / NEC framework).' },
      { trap: 'Jhelum River originates in Nepal and flows westward into Pakistan.', reality: 'Jhelum originates at Verinag Spring (Anantnag, J&K) and passes through Wular Lake before flowing into Pakistan.' },
      { trap: 'Wular Lake is a saltwater lagoon on the Gujarat coast.', reality: 'Wular Lake (Bandipora, J&K) is one of Asia’s largest freshwater lakes (tectonic origin) and a Ramsar site.' }
    ],
    mnemonic: 'J&K Preparedness 4-R: Radar (Early Warning) · Restore (Wetlands/Jhelum) · Regulate (Carrying Capacity) · Resilient (Orchards & Lifelines).'
  },
  'ca-01': {
    deepExplanation: [
      'Why this matters beyond headlines: Digital India now runs on population-scale Digital Public Infrastructure (DPI) — Aadhaar, UPI, DigiLocker, CoWIN, and Account Aggregators. Without a strong privacy statute, citizen trust and global data-trade agreements (EU, UK) face legal friction.',
      'Operational mechanics: Entities determining the "purpose and means" of processing are called Data Fiduciaries (significant platforms like big tech/banks face extra obligations as Significant Data Fiduciaries — DPO, Data Auditor, and Data Protection Impact Assessments). Citizens are "Data Principals" who exercise rights through Consent Managers — neutral, interoperable dashboards.',
      'Core tension under scrutiny: Section 17 grants wide exemptions to notified State instrumentalities on grounds of sovereignty, security, and public order, while amending Section 8(1)(j) of the RTI Act, 2005 bars disclosure of personal information even where earlier public-interest overrides applied.'
    ],
    yearTimeline: [
      { period: '2017', event: '9-judge SC bench in K.S. Puttaswamy v. Union of India affirms Privacy as intrinsic to Article 21.' },
      { period: '2018–22', event: 'Justice B.N. Srikrishna Committee report → 2019 Bill withdrawn → revised draft opens for public consultation.' },
      { period: 'Aug 2023', event: 'Parliament enacts the Digital Personal Data Protection (DPDP) Act, 2023 (President’s assent).' },
      { period: '2025–26', event: 'Operational rules for Consent Managers, breach notice windows, children’s data consent, and DPBI digital office keep privacy law in regular exam focus.' }
    ],
    prelimsTraps: [
      { trap: 'DPDP Act regulates both personal and non-personal anonymised data.', reality: 'Applies ONLY to digital personal data (not non-personal data or offline records unless digitised).' },
      { trap: 'DPDP mandates strict localisation of all data inside India.', reality: 'Adopts a negative-list (blacklist) model — cross-border transfers are allowed unless explicitly barred by notification.' },
      { trap: 'Appeals against DPBI orders go directly to the Supreme Court.', reality: 'Appeals lie with TDSAT (Telecom Disputes Settlement and Appellate Tribunal) first.' },
      { trap: 'Right to be Forgotten is explicitly listed as an independent right.', reality: 'Act lists Rights to Access, Correction/Erasure, Grievance Redressal, and Nomination — not standalone "Right to be Forgotten".' }
    ],
    mnemonic: 'P-C-D-T: Puttaswamy (2017) → Consent Manager → DPBI (₹250 cr max penalty) → TDSAT appeals.'
  },
  'ca-02': {
    deepExplanation: [
      'Why Finance Commission recurs every year in news: India’s Constitution creates a structural "vertical imbalance" — the Union collects ~60–65% of combined taxes (GST, income tax, customs, corporate tax), while States deliver ~60%+ of expenditure on health, education, policing, agriculture, and local infrastructure.',
      'How the divisible pool works: First, Vertical Devolution sets the share of net Union tax proceeds going to States (41% under the 15th FC). Second, Horizontal Devolution splits that 41% among 28 States using objective weights balancing Equity (Income Distance — helping poorer states) vs Efficiency (Demographic Performance & Tax Effort — rewarding states that controlled fertility and boosted collections).',
      'Why States keep raising objections: Non-shareable cesses and surcharges (Article 271) rose sharply in recent years, shrinking the effective share States receive from gross tax revenue below 41%. Meanwhile, 1971 vs 2011 census population shifts redistribute funds away from southern states toward higher-fertility northern states.'
    ],
    yearTimeline: [
      { period: '2019–20', event: '15th FC (N.K. Singh) adjusts vertical share from 42% (14th FC) to 41% to reflect J&K/Ladakh UT status.' },
      { period: 'Dec 2023', event: 'President constitutes the 16th Finance Commission under Dr. Arvind Panagariya (Article 280).' },
      { period: '2024–25', event: '16th FC conducts nationwide consultations across States on cesses, debt limits, ULB funds, and Disaster Management financing.' },
      { period: 'Apr 2026', event: 'Five-year award period of the 16th Finance Commission (2026–27 to 2030–31) commences.' }
    ],
    prelimsTraps: [
      { trap: 'Finance Commission is a statutory body whose award is binding on Parliament.', reality: 'It is a CONSTITUTIONAL quasi-judicial body (Article 280); its recommendations are advisory, not legally binding.' },
      { trap: 'All cesses and surcharges are shared equally in the divisible pool.', reality: 'Cesses and surcharges (Art. 271) are EXCLUDED from the divisible pool under Art. 270.' },
      { trap: 'Population carries the single largest weight in horizontal devolution.', reality: 'Income Distance (45%) carries the highest weight in the 15th FC formula — Population (2011) is 15%.' }
    ],
    mnemonic: '15th FC Weights: I-P-A-D-F-T → Income (45), Pop (15), Area (15), Demographic (12.5), Forest (10), Tax effort (2.5) = 100.'
  },
  'ca-03': {
    deepExplanation: [
      'Why Green Hydrogen + CCTS are linked: Decarbonising electricity with solar/wind is easy compared to "hard-to-abate" heavy industries — steelmaking (coking coal), ammonia/urea fertilisers (natural gas), refining, and shipping. Green hydrogen replaces fossil feedstocks while the Carbon Credit Trading Scheme (CCTS) penalises carbon-intensive producers and rewards cleaner ones.',
      'How CCTS operates: Unlike earlier voluntary pledges, CCTS sets mandatory Greenhouse Gas Emission Intensity (GEI) targets (tonnes CO2 eq per tonne of output) for obligated industrial sectors. Entities beating their target earn Carbon Credit Certificates (CCCs) they can sell; entities missing targets must buy CCCs to comply.',
      'International trade pressure: The EU’s Carbon Border Adjustment Mechanism (CBAM) taxes embedded carbon in imported steel, aluminium, cement, and fertilisers. Having a credible domestic carbon price under CCTS lets India retain carbon revenue domestically rather than exporting it as EU border tariffs.'
    ],
    yearTimeline: [
      { period: 'Nov 2021', event: 'COP26 Glasgow: India announces Panchamrit goals including Net Zero by 2070.' },
      { period: 'Dec 2022', event: 'Energy Conservation (Amendment) Act, 2022 authorises a domestic Carbon Credit Trading Scheme.' },
      { period: 'Jan 2023', event: 'Cabinet clears National Green Hydrogen Mission (₹19,744 cr; 5 MMT/yr target by 2030).' },
      { period: '2024–26', event: 'SIGHT electrolyser/production tenders, CCTS compliance/offset rules, and EU CBAM transition keep clean-industry policy continuously in news.' }
    ],
    prelimsTraps: [
      { trap: 'CCTS is notified under the Environment (Protection) Act, 1986.', reality: 'CCTS is notified under the Energy Conservation (Amendment) Act, 2022 (whereas Green Credit Programme is under EPA, 1986).' },
      { trap: 'Blue Hydrogen is produced solely from solar/wind water electrolysis.', reality: 'Green H2 = renewables + electrolysis (≤ 2 kg CO2 eq/kg H2). Blue H2 = fossil fuel + Carbon Capture (CCUS).' },
      { trap: 'CERC administers the CCTS registry and targets.', reality: 'BEE administers CCTS; Grid-India runs the registry; CERC regulates trading.' }
    ],
    mnemonic: 'B-G-C triad: BEE (Admin) · Grid-India (Registry) · CERC (Trading Regulator).'
  },
  'ca-04': {
    deepExplanation: [
      'Why RBI MPC decisions make headlines every 2 months: Under India’s Flexible Inflation Targeting (FIT) framework, the 6-member MPC meets bi-monthly to set the Repo Rate balancing two mandates — price stability (4% ± 2% Headline CPI) and supporting growth.',
      'The core food-price dilemma: Nearly 46% of India’s CPI-Combined basket is food and beverages (compared to ~15% in advanced economies). Raising interest rates cools home loans and corporate capex, NOT tomato/onion crop failures caused by heatwaves or erratic monsoons — yet dropping food from the target risks losing credibility with households whose inflation expectations hinge on grocery bills.',
      'Transmission upgrade: Linking retail loans (home, auto, MSME) to External Benchmarks (like Repo Rate) rather than slow internal MCLR made rate hikes and cuts pass through to borrowers far faster.'
    ],
    yearTimeline: [
      { period: '2016', event: 'RBI Act, 1934 amended (Section 45ZB) creating the 6-member Monetary Policy Committee.' },
      { period: '2021', event: 'Centre retains 4% ± 2% CPI inflation target for another 5 years (2021–2026).' },
      { period: '2022', event: 'Inflation exceeds 6% for 3 consecutive quarters — triggering RBI’s first mandatory written explanation to Government.' },
      { period: '2024–26', event: 'Economic Survey debates Headline vs Core CPI; review of FIT framework and CPI base-year update using HCES data dominate economy pages.' }
    ],
    prelimsTraps: [
      { trap: 'WPI covers retail prices of both goods and services.', reality: 'WPI covers ONLY wholesale GOODS (no services). CPI-Combined includes both goods and services.' },
      { trap: 'If MPC votes tie 3–3, the Finance Minister casts the deciding vote.', reality: 'The RBI Governor (Chairperson) holds the second/casting vote.' },
      { trap: 'Banks must pledge G-Secs to park surplus cash under SDF.', reality: 'Standing Deposit Facility (SDF) is COLLATERAL-FREE (unlike Reverse Repo).' }
    ],
    mnemonic: 'CPI = Consumer + Services (NSO/MoSPI). WPI = Wholesale Goods Only (DPIIT/Commerce).'
  },
  'ca-05': {
    deepExplanation: [
      'Why ISRO appears nearly every month: India’s space programme shifted from launch-only independence toward a full human-rated, reusable, and commercial ecosystem. Every milestone connects together like Lego blocks: orbital docking (SpaDeX) is needed to assemble the Bharatiya Antariksh Station (BAS) module by module AND to execute Chandrayaan-4 lunar sample return.',
      'Safety engineering in Gaganyaan: Unlike uncrewed satellites, crewed missions demand "human rating" (extreme redundancy in LVM3 → HLVM3), an abort-ready Crew Escape System (CES) that pulls astronauts safely away if a booster fails, and an Environmental Control & Life Support System (ECLSS) managing oxygen, CO2 scrubbing, and cabin pressure.',
      'Institutional separation: ISRO focuses on frontier R&D; IN-SPACe acts as the single-window regulator/promoter for private rockets (Skyroot, Agnikul) & satellites; NSIL monetises launches and transponder fleets commercially.'
    ],
    yearTimeline: [
      { period: 'Aug–Sep 2023', event: 'Chandrayaan-3 lands near lunar south pole; Aditya-L1 launches toward Sun–Earth L1.' },
      { period: 'Feb–Sep 2024', event: 'Gaganyaan astronauts named; Cabinet clears Chandrayaan-4, Venus Orbiter, NGLV (Soorya) & BAS-1.' },
      { period: 'Dec 2024–25', event: 'SpaDeX docking experiment launched — demonstrating autonomous rendezvous & docking in orbit.' },
      { period: '2026–35', event: 'Uncrewed Gaganyaan trials → Crewed flight → BAS-1 module (2028) → Full BAS (2035).' }
    ],
    prelimsTraps: [
      { trap: 'NSIL regulates private space start-ups in India.', reality: 'IN-SPACe is the regulator/promoter for private entities; NSIL is the commercial PSU arm.' },
      { trap: 'PSLV is primarily used to place heavy 4-tonne satellites into Geostationary Transfer Orbit.', reality: 'PSLV is the polar/Sun-synchronous workhorse; GSLV Mk-II & LVM3 handle heavy GTO payloads.' },
      { trap: 'Aditya-L1 landed on the Sun’s outer atmosphere.', reality: 'It orbits around the Sun–Earth Lagrange Point 1 (~1.5 million km from Earth, ~1% of Earth–Sun distance).' }
    ],
    mnemonic: 'I-N-I: ISRO (R&D) · NSIL (Commerce) · IN-SPACe (Private Regulator).'
  },
  'ca-06': {
    deepExplanation: [
      'Why BIMSTEC keeps returning in IR editorials: SAARC has held no summit since 2014 due to India–Pakistan bilateral tensions. BIMSTEC offers India a clean institutional forum spanning South Asia and Southeast Asia around the Bay of Bengal — linking landlocked Northeast India directly to ASEAN maritime markets.',
      'Charter milestone: Entry into force of the BIMSTEC Charter turned an informal 1997 declaration into a rules-based international organisation with legal personality, defined admission rules, and thematic sector leadership (India leads Security: counter-terrorism, disaster management, energy).',
      'Connectivity realism: Physical projects — Kaladan Multi-Modal Transit (Kolkata → Sittwe port, Myanmar → Mizoram) and India–Myanmar–Thailand Trilateral Highway — face security delays inside Myanmar, making power-grid integration and digital payments faster near-term wins.'
    ],
    yearTimeline: [
      { period: '1997', event: 'Bangkok Declaration establishes BIST-EC (later BIMSTEC with Nepal & Bhutan in 2004).' },
      { period: '2022', event: '5th BIMSTEC Summit (Colombo) adopts the formal Charter.' },
      { period: 'May 2024', event: 'BIMSTEC Charter officially enters into force after all 7 members ratify.' },
      { period: '2025–26', event: 'Summit momentum pushes Maritime Transport Agreement, energy grid trade, and Bay of Bengal blue economy.' }
    ],
    prelimsTraps: [
      { trap: 'Maldives and Pakistan are members of BIMSTEC.', reality: 'Neither Maldives nor Pakistan is in BIMSTEC. Members: India, Nepal, Bhutan, Bangladesh, Sri Lanka, Myanmar, Thailand.' },
      { trap: 'BIMSTEC Secretariat is headquartered in Kathmandu.', reality: 'Dhaka (Bangladesh) hosts BIMSTEC; Kathmandu hosts SAARC.' }
    ],
    mnemonic: 'B-B-I-M-N-S-T (7) — Think "Bay of Bengal minus Pakistan, Afghanistan, Maldives; plus Myanmar & Thailand".'
  },
  'ca-07': {
    deepExplanation: [
      'Why Quantum matters strategically: Classical encryption (RSA/ECC protecting banking, UPI, defence links, and Aadhaar data) relies on multiplying huge prime numbers being hard for normal computers. A future fault-tolerant quantum computer running Shor’s algorithm breaks RSA in hours — motivating "Harvest Now, Decrypt Later" cyber fears today.',
      'Two distinct solutions: (1) QKD (Quantum Key Distribution) uses photon physics (no-cloning theorem) so eavesdropping disturbs the key and alerts users; (2) Post-Quantum Cryptography (PQC) deploys new mathematical algorithms on normal hardware resistant to quantum attack.',
      'Mission architecture: DST’s ₹6,003.65 crore NQM avoids spreading grants thinly by anchoring 4 national Thematic Hubs (T-Hubs) linking academia, DRDO/ISRO, and start-ups.'
    ],
    yearTimeline: [
      { period: 'Apr 2023', event: 'Union Cabinet approves National Quantum Mission (2023–31; ₹6,003.65 cr outlay).' },
      { period: 'Sep 2024', event: 'DST announces 4 Thematic Hubs (IISc Bengaluru, IIT Madras, IIT Bombay, IIT Delhi).' },
      { period: '2025–26', event: 'India showcases indigenous quantum computing/QKD demos and aligns telecom/banking PQC readiness.' }
    ],
    prelimsTraps: [
      { trap: 'NQM is implemented by MeitY.', reality: 'Implemented by Department of Science & Technology (DST), Ministry of Science & Technology.' },
      { trap: 'Quantum computers speed up every everyday app equally.', reality: 'They excel at specific problems (simulation, factoring, optimisation), NOT routine word processing or web browsing.' }
    ],
    mnemonic: 'T-Hubs: C-C-S-M → Computing (IISc) · Comm (IIT-M) · Sensing (IIT-B) · Materials (IIT-D).'
  },
  'ca-08': {
    deepExplanation: [
      'Why wetlands dominate Environment questions: Coastal and inland wetlands store huge carbon stocks, filter sewage naturally, recharge urban aquifers, and act as flood sponges. Yet rapid urbanisation converts unnotified floodplains and lakes into real estate — directly worsening Chennai, Bengaluru, and Delhi-NCR flash floods.',
      'Designation vs Enforcement gap: India celebrates Asia’s highest count of Ramsar sites (85+), yet Wetlands (Conservation & Management) Rules, 2017 give State Wetland Authorities wide discretion and exclude paddy fields, river channels, and man-made drinking-water/aquaculture ponds from statutory protection.',
      'Montreux Record significance: When a Ramsar site suffers severe ecological change (siltation, invasive weeds, salinity imbalance), it is placed on the Montreux Record to prioritise international conservation aid.'
    ],
    yearTimeline: [
      { period: '1971 / 1982', event: 'Ramsar Convention signed in Iran (1971); India accedes in 1982.' },
      { period: '2017', event: 'Wetlands (Conservation and Management) Rules notified under EPA, 1986.' },
      { period: '2023–24', event: 'Amrit Dharohar launched; India’s Ramsar count expands past 80–85+ sites (Tamil Nadu leads).' },
      { period: '2025–26', event: 'Recurring urban flood audits highlight satellite boundary demarcation and sewage-diversion gaps.' }
    ],
    prelimsTraps: [
      { trap: 'Ramsar Convention is a UN treaty administered by UNEP.', reality: 'It is an independent intergovernmental treaty — NOT part of the UN MEA system.' },
      { trap: 'Chilika Lake is currently on the Montreux Record.', reality: 'Chilika was REMOVED in 2002 after successful restoration. Only Keoladeo NP & Loktak Lake remain.' },
      { trap: 'Uttar Pradesh has the largest number of Ramsar sites in India.', reality: 'Tamil Nadu holds the highest number of Ramsar sites among Indian states.' }
    ],
    mnemonic: 'Montreux India = K-L (Keoladeo + Loktak); Chilika = Cleared!'
  },
  'ca-09': {
    deepExplanation: [
      'Why Classical Languages stayed in headlines: India jumped from 6 to 11 Classical Languages after revising recognition criteria to reflect ancient epigraphic/prose evidence and distinct classical heritage — notably recognising Pali and Prakrit, which link directly to Buddhist Tripitaka, Ashokan edicts, and Jain Agamas.',
      'Two separate lists people always confuse: (1) Eighth Schedule (22 Official/Scheduled languages — Articles 344 & 351; under Ministry of Home Affairs); (2) Classical Languages (11 heritage languages — Ministry of Culture). Both English and Pali/Prakrit are NOT in the Eighth Schedule!',
      'Soft-power & preservation angle: Recognition funds university Chairs, Centres of Excellence, and digital archiving of fragile palm-leaf manuscripts.'
    ],
    yearTimeline: [
      { period: '2004–2014', event: 'Six languages recognised: Tamil (2004), Sanskrit (2005), Kannada (2008), Telugu (2008), Malayalam (2013), Odia (2014).' },
      { period: 'Oct 2024', event: 'Union Cabinet adds 5 more: Marathi, Pali, Prakrit, Assamese, and Bengali — total reaches 11.' },
      { period: '2025–26', event: 'Manuscript digitisation missions (Gyan Bharatam) & classical university centres rolled out.' }
    ],
    prelimsTraps: [
      { trap: 'All 11 Classical Languages are included in the Eighth Schedule.', reality: 'Pali and Prakrit are NOT in the Eighth Schedule (only 9 of the 11 are).' },
      { trap: 'English is one of the 22 Eighth Schedule languages.', reality: 'English is NOT in the Eighth Schedule (though it is an associate official language of the Union).' },
      { trap: 'Ministry of Home Affairs notifies Classical Language status.', reality: 'Ministry of Culture is the nodal ministry.' }
    ],
    mnemonic: '8th Schedule Amendments: 21st (Sindhi) + 71st (KMN) = 92nd (BDMS).'
  },
  'ca-10': {
    deepExplanation: [
      'Why ONOE is a classic GS-II constitutional question: India naturally held simultaneous Lok Sabha & State Assembly elections from 1951–52 through 1967. Premature dissolutions broke the cycle. Restoring synchronisation requires inserting a new "appointed date" mechanism (proposed Article 82A) and shortening certain state assembly terms to align cycles.',
      'Constitutional ratification nuance: Amendments changing ONLY Lok Sabha & State Assembly schedules (Articles 83, 172) differ from syncing Panchayat/Municipal elections, which touch Entry 5 of the State List and therefore require ratification by at least HALF of State Legislatures under Article 368(2).',
      'Federal vs Efficiency debate: Proponents cite lower logistics costs and fewer Model Code of Conduct pauses; critics cite voter coattail bias favouring dominant national parties and curtailment of democratically elected state mandates.'
    ],
    yearTimeline: [
      { period: '1952–67', event: 'First four general elections held simultaneously with most state assemblies.' },
      { period: '2018', event: 'Law Commission draft report backs simultaneous polls with constitutional safeguards.' },
      { period: 'Mar 2024', event: 'Ram Nath Kovind High-Level Committee submits its 18,000+ page report.' },
      { period: 'Dec 2024–26', event: 'Constitution (129th Amendment) Bill introduced and referred to Joint Parliamentary Committee (JPC).' }
    ],
    prelimsTraps: [
      { trap: 'Model Code of Conduct (MCC) is legally enforced under the Representation of the People Act, 1951.', reality: 'MCC has NO statutory backing — it is a voluntary consensus code enforced via Article 324.' },
      { trap: 'India has never conducted simultaneous Lok Sabha and Assembly elections before.', reality: 'India held them simultaneously in 1951–52, 1957, 1962, and 1967.' }
    ],
    mnemonic: 'Duration Articles: 83 (Parliament) · 172 (State Legislature); Dissolution: 85 & 174.'
  },
  'ca-11': {
    deepExplanation: [
      'Why edible oils keep straining India’s macroeconomy: India imports over 55% of its edible oil demand — spending over ₹1.3–1.5 lakh crore in forex annually. Unlike cereals where open-ended FCI procurement incentivised wheat and rice monoculture, oilseeds faced yield gaps, rainfed exposure, and volatile import-duty swings.',
      'NMEO-Oilseeds strategy: Shifts focus from raw acreage alone to certified high-yielding seeds (via SATHI portal), 600+ FPO-led value-chain clusters, and secondary oils (rice bran, cottonseed) — aiming for 72% domestic self-reliance by 2030–31 while conserving groundwater.',
      'Ecological balance: Complementing NMEO-Oil Palm requires careful zoning in Northeast India and Andaman & Nicobar so monoculture oil-palm plantations do not replace native biodiversity.'
    ],
    yearTimeline: [
      { period: '1986', event: 'Technology Mission on Oilseeds (TMO) achieves near self-sufficiency in the early 1990s before tariff liberalisation.' },
      { period: 'Aug 2021', event: 'NMEO-Oil Palm launched with focus on Northeast & A&N Islands.' },
      { period: 'Oct 2024', event: 'Union Cabinet approves NMEO-Oilseeds (₹10,103 cr; 2024–25 to 2030–31).' }
    ],
    prelimsTraps: [
      { trap: 'Soybean oil accounts for the largest share of India’s edible oil imports.', reality: 'PALM OIL accounts for the largest share (>55%), mainly from Indonesia & Malaysia.' },
      { trap: 'MSP has a statutory legal guarantee enforced by courts.', reality: 'MSP is currently an administrative policy announcement (except Sugarcane FRP under Sugarcane Control Order, 1966).' }
    ],
    mnemonic: 'Top Oil Imports: P-S-S → Palm (#1, Indo/Malay) · Soybean (#2, Brazil/Arg) · Sunflower (#3, Ukraine/Russia).'
  },
  'ca-12': {
    deepExplanation: [
      'Why DSI & the Cali Fund are revolutionary: Historically under the Nagoya Protocol, benefit-sharing required shipping physical plant/animal samples across borders. Today, pharma and biotech firms download DNA sequences straight from online databases — Digital Sequence Information (DSI) — bypassing physical biopiracy checks.',
      'Cali Fund breakthrough: Agreed at CBD COP16 (Colombia), large commercial users of DSI across pharmaceuticals, cosmetics, and agri-biotech are called upon to share a small portion of profits/revenues into a multilateral fund benefiting conservation and Indigenous communities.',
      'India’s domestic alignment: Updated NBSAP integrates 30x30 targets with India’s Biological Diversity (Amendment) Act, 2023 and three-tier NBA → SBB → BMC governance.'
    ],
    yearTimeline: [
      { period: '1992', event: 'CBD signed at Rio Earth Summit alongside UNFCCC & UNCCD.' },
      { period: 'Dec 2022', event: 'COP15 adopts Kunming-Montreal Global Biodiversity Framework (23 targets; 30x30).' },
      { period: 'Oct–Nov 2024', event: 'COP16 (Cali, Colombia) creates Cali Fund (DSI) & permanent Article 8(j) IPLC body.' },
      { period: '2025–26', event: 'Countries align NBSAPs and biodiversity finance reporting toward 2030 goals.' }
    ],
    prelimsTraps: [
      { trap: 'Cartagena Protocol deals with fair benefit-sharing from genetic resources.', reality: 'Cartagena = Biosafety (LMOs); Nagoya = Access & Benefit-Sharing (ABS).' },
      { trap: 'Eastern Ghats are one of India’s four recognised global biodiversity hotspots.', reality: 'India’s 4 hotspots: Himalaya, Indo-Burma, Western Ghats, and Sundaland (Nicobar).' }
    ],
    mnemonic: 'C = Cartagena (Containment/Biosafety); N = Nagoya (Negotiated Benefit-Sharing).'
  },
  'ca-13': {
    deepExplanation: [
      'Why sovereign AI is strategic: Proprietary frontier LLMs trained predominantly on English internet data suffer cultural bias, weak performance on Indic scripts, and high per-token costs. IndiaAI Mission democratises 10,000+ GPUs as shared public-private compute, pools non-personal Indian data via AIKosh, and builds multilingual Small/Foundation Models.',
      'Governance contrast: EU AI Act uses strict risk-tier bans; US leans on market innovation plus sector rules; India follows a balanced "techno-legal" approach pairing existing statutes (IT Act, DPDP, BNS) with watermarking, provenance, and an AI Safety Institute.'
    ],
    yearTimeline: [
      { period: 'Mar 2024', event: 'Cabinet approves ₹10,371.92 crore IndiaAI Mission across 7 pillars.' },
      { period: '2024–25', event: 'GPU empanelment tenders & AIKosh national non-personal datasets portal roll out.' },
      { period: '2025–26', event: 'Global AI safety summits & indigenous Indic foundation model benchmarks keep AI governance in focus.' }
    ],
    prelimsTraps: [
      { trap: 'AIKosh is a mandatory licensing regulator banning open-source models.', reality: 'It is a curated national NON-PERSONAL datasets platform supporting researchers & start-ups.' },
      { trap: 'Section 66A of the IT Act is actively used to prosecute deepfake creators.', reality: 'Section 66A was struck down as unconstitutional in Shreya Singhal v. Union of India (2015).' }
    ],
    mnemonic: 'IndiaAI Pillars: Compute · Innovation · Datasets (AIKosh) · Apps · Skills · Startups · Safe AI.'
  },
  'ca-14': {
    deepExplanation: [
      'Why Bretton Woods reform recurs at G20/BRICS summits: Over 50 developing nations spend more servicing external debt than on health or education. Yet IMF voting quotas still reflect post-WWII power structures rather than today’s emerging-market GDP share.',
      'MDB evolution: Rather than demanding purely huge cash injections from rich nations, Capital Adequacy Framework (CAF) reforms optimise existing callable capital and balance sheets to unlock billions in concessional climate & global-public-good lending.'
    ],
    yearTimeline: [
      { period: '1944', event: 'Bretton Woods Conference creates IMF & IBRD (World Bank).' },
      { period: 'Sep 2023', event: 'G20 New Delhi Summit inducts African Union & endorses NK Singh–Summers MDB roadmap.' },
      { period: 'Dec 2023–25', event: 'IMF 16th Quota Review boosts quota size 50% equiproportionally WITHOUT changing voting shares.' }
    ],
    prelimsTraps: [
      { trap: 'Indian Rupee is part of the IMF’s SDR currency basket.', reality: 'Only 5 currencies: USD, Euro, Chinese Renminbi, Japanese Yen, British Pound.' },
      { trap: 'India is a member of all five institutions of the World Bank Group.', reality: 'India is NOT a member of ICSID (investor-state dispute tribunal).' }
    ],
    mnemonic: 'SDR = U-E-C-J-B (USD, EUR, CNY, JPY, GBP). World Bank minus India = ICSID.'
  },
  'ca-15': {
    deepExplanation: [
      'Why India faces asymmetric ageing: National demographics average out stark state differences — southern states (Kerala, Tamil Nadu) already have sub-replacement TFR (~1.6–1.8) and growing elderly shares, while northern states (Bihar, UP) retain young working-age cohorts.',
      'Care-economy & gender link: Women live longer on average yet hold lower formal pensions and perform disproportionate unpaid elderly care — risking lower Female Labour Force Participation unless formal geriatric care & community centres expand.'
    ],
    yearTimeline: [
      { period: '2019–21', event: 'NFHS-5 records India’s national TFR dropping to 2.0 (below replacement level of 2.1).' },
      { period: '2023', event: 'UNFPA India Ageing Report projects 60+ share doubling from 10.5% to 20.8% by 2050.' },
      { period: 'Sep 2024', event: 'AB PM-JAY expanded universally to ALL senior citizens aged 70+ irrespective of income.' }
    ],
    prelimsTraps: [
      { trap: 'Replacement level Total Fertility Rate is exactly 2.0.', reality: 'Replacement level is 2.1 (accounts for infant/child mortality before reproductive age).' },
      { trap: 'AB PM-JAY 70+ cover is restricted only to BPL households.', reality: 'Universal for ALL citizens aged 70+ regardless of income.' }
    ],
    mnemonic: 'Article 41 (DPSP): Old age, sickness, unemployment, disablement.'
  },
  'ca-16': {
    deepExplanation: [
      'Why chokepoints & theatre commands converge: Drone, USV, and missile disruptions in the Red Sea (Bab-el-Mandeb) drove shipping detours around Africa’s Cape of Good Hope, hiking freight insurance and fertiliser costs. Securing Indian Ocean trade requires joint multi-domain tri-service commands plus domestic drone/missile/submarine production.',
      'Strategic Nuclear Triad: INS Arighaat joining INS Arihant ensures survivable second-strike sea-based deterrence alongside land-based Agni ballistic missiles and air-delivered platforms.'
    ],
    yearTimeline: [
      { period: '2019–20', event: 'Department of Military Affairs (DMA) & CDS created to drive tri-service jointness.' },
      { period: 'Aug 2024', event: 'India commissions second SSBN INS Arighaat, strengthening the Nuclear Triad.' },
      { period: '2024–26', event: 'Red Sea chokepoint crisis & Positive Indigenisation Lists accelerate naval & UAV preparedness.' }
    ],
    prelimsTraps: [
      { trap: 'Bab-el-Mandeb connects the Persian Gulf and Gulf of Oman.', reality: 'Bab-el-Mandeb connects Red Sea ↔ Gulf of Aden. Hormuz connects Persian Gulf ↔ Gulf of Oman.' },
      { trap: 'Under UNCLOS, Exclusive Economic Zone (EEZ) extends to 12 nautical miles.', reality: 'Territorial Sea = 12 NM; Contiguous Zone = 24 NM; EEZ = 200 NM.' }
    ],
    mnemonic: 'Zones: 12 (Territorial) · 24 (Contiguous) · 200 (EEZ).'
  },
  'ca-17': {
    deepExplanation: [
      'Why pendency is a structural economic & rights issue: Over 85% of India’s 5+ crore pending cases sit in District & Subordinate Courts — driving huge undertrial incarceration and weak contract enforcement.',
      'Tech + ADR synergy: e-Courts Phase III digitises legacy case records and adds AI translation (SUVAS) and cloud filing; Mediation Act, 2023 institutionalises time-bound civil/commercial settlements enforceable like court decrees.'
    ],
    yearTimeline: [
      { period: '1976', event: '42nd Amendment adds Article 39A (equal justice & free legal aid).' },
      { period: 'Sep 2023', event: 'Cabinet approves ₹7,210 cr e-Courts Phase III; Mediation Act, 2023 enacted.' },
      { period: '2024–26', event: 'Rollout of paperless district courts, Tele-Law & Mediation Council frameworks.' }
    ],
    prelimsTraps: [
      { trap: 'Mediation Act, 2023 makes pre-litigation mediation mandatory for all civil cases.', reality: 'It is VOLUNTARY in the enacted Act (changed from the original 2021 Bill).' },
      { trap: 'Parties unhappy with a Lok Adalat award can appeal to the High Court.', reality: 'Lok Adalat awards are final and binding — NO appeal lies in any court.' }
    ],
    mnemonic: 'ADR = A-M-C-L: Arbitration · Mediation · Conciliation · Lok Adalat (No appeal!).'
  },
  'ca-18': {
    deepExplanation: [
      'Why Ethics links directly to Digital India: When automated systems (biometric e-KYC, automated credit scoring, deceptive checkout UIs) make decisions affecting livelihoods or consumer consent, administrative indifference hides behind "the computer said no".',
      'Balancing efficiency and empathy: Good governance requires fraud controls WITHOUT stripping vulnerable citizens of offline human-in-the-loop appeal channels — applying Gandhi’s Antyodaya and Nolan’s Openness/Accountability.'
    ],
    yearTimeline: [
      { period: 'Nov 2023', event: 'CCPA notifies Guidelines on Prevention & Regulation of Dark Patterns listing 13 deceptive UI tactics.' },
      { period: '2024–26', event: 'Debates over biometric welfare exclusions, algorithmic transparency, and e-commerce dark patterns intensify.' }
    ],
    prelimsTraps: [
      { trap: 'Dark Patterns Guidelines were notified by TRAI under the IT Act.', reality: 'Notified by CCPA (Central Consumer Protection Authority) under the Consumer Protection Act, 2019.' }
    ],
    mnemonic: 'Nolan’s 7 = S-I-O-A-O-H-L (Selflessness, Integrity, Objectivity, Accountability, Openness, Honesty, Leadership).'
  }
};

window.getBriefEnrichment = function (brief) {
  if (!brief) return null;
  if (window.CIVILS_BRIEF_ENRICHMENTS[brief.id]) {
    return window.CIVILS_BRIEF_ENRICHMENTS[brief.id];
  }
  return null;
};

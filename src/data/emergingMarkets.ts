export interface EmergingMarket {
  rank: number;
  id: string;
  title: string;
  category: 'Energy & Climate' | 'Consumer & Health' | 'Fintech & Banking' | 'Tech & Software' | 'Logistics & Infra';
  currentSizeInr: string; // e.g. "₹1,420 Cr"
  currentSizeUsd: string; // e.g. "$170M"
  projected2028Inr: string; // e.g. "₹12,500 Cr"
  projected2028Usd: string; // e.g. "$1.5B"
  growthRateYoY: string; // e.g. "+142% YoY"
  growthNumber: number; // e.g. 142
  period: string; // e.g. "FY24-25 Run-Rate"
  scope: string; // What the business actually is
  whyNowCatalyst: string; // What unlocked this in the last 12-24 months
  unitEconomics: string; // Gross margin, who pays, working capital
  keyPlayers: string[]; // Active startups or corporate divisions
  sourceName: string;
  sourceUrl: string;
  sourceDetail: string;
  tags: string[];
}

export const emergingMarketsEdition = {
  editionNumber: "01",
  weekOf: "December 3, 2026",
  curator: "Dinesh Pai",
  totalMarkets: 10,
  minGrowth: "+44% YoY",
  maxGrowth: "+142% YoY",
  maxSizeFilter: "Under ₹5,000 Cr ($600M)",
  notes: "Screened for small market bases under ₹5,000 Cr with verifiable 40% to 140%+ annual compounding, backed by regulatory filings, gazette orders, or audited industry registries."
};

export const emergingMarketsData: EmergingMarket[] = [
  {
    rank: 1,
    id: "grid-bess-storage",
    title: "Grid Battery Energy Storage (BESS) EPC & Operations",
    category: "Energy & Climate",
    currentSizeInr: "₹1,420 Cr",
    currentSizeUsd: "$170M",
    projected2028Inr: "₹12,500 Cr",
    projected2028Usd: "$1.50B",
    growthRateYoY: "+142% YoY",
    growthNumber: 142,
    period: "FY24-25 Tenders",
    scope: "Turnkey engineering, procurement, and operations of utility-scale containerized lithium-ion and flow battery storage facilities for 2-hour and 4-hour evening peak discom supply.",
    whyNowCatalyst: "Battery cell prices fell below $75/kWh, while the Central Electricity Authority (CEA) legally mandated a 4% Energy Storage Obligation (ESO) for all state distribution companies by 2029-30. Standalone BESS monthly capacity tariffs dropped below ₹3.80/kWh.",
    unitEconomics: "Capex sits at ₹1.8 Cr to ₹2.2 Cr per MWh installed. EPC integrators earn 12% to 16% gross margin, while storage asset operators earn predictable monthly availability capacity charges from SECI and state discoms.",
    keyPlayers: ["Delectrik Systems", "IndiGrid BESS", "JSW Neo Energy", "Sterling & Wilson BESS", "Gensol Engineering"],
    sourceName: "Central Electricity Authority (CEA) & SECI",
    sourceUrl: "https://seci.co.in/",
    sourceDetail: "SECI Standalone BESS Tariff Notifications & CEA National Electricity Plan (Storage Regulations)",
    tags: ["bess", "battery storage", "energy", "cleantech", "grid", "seci", "solar"]
  },
  {
    rank: 2,
    id: "edge-ai-vision-inspection",
    title: "Edge AI Optical Vision for Assembly Lines & Mandis",
    category: "Tech & Software",
    currentSizeInr: "₹520 Cr",
    currentSizeUsd: "$62M",
    projected2028Inr: "₹2,900 Cr",
    projected2028Usd: "$350M",
    growthRateYoY: "+110% YoY",
    growthNumber: 110,
    period: "FY24-25 Deployments",
    scope: "Local-first neural processing hardware appliances running high-speed computer vision at >30 FPS to spot micron-level manufacturing flaws and grade farm-gate agricultural crops without sending video frames to cloud servers.",
    whyNowCatalyst: "Sub-15W dedicated edge NPU chips (Hailo, Rockchip, Nvidia Jetson) dropped below $60 per board. Factories running 3 shifts can now flag manufacturing defects in under 20 milliseconds on spotty industrial networks without cloud latency.",
    unitEconomics: "Startups sell appliance hardware and license software at ₹2.5 Lakh to ₹6.0 Lakh per conveyor inspection station, followed by an annual recurring software license of ₹60,000 to ₹1,20,000. Customer payback is under 5 months by replacing manual inspection lines.",
    keyPlayers: ["Krop AI", "Smartbox AI", "Cynlr", "Cognex India Integrators"],
    sourceName: "Ministry of Food Processing & NASSCOM DeepTech",
    sourceUrl: "https://mofpi.gov.in/",
    sourceDetail: "MoFPI Farm-Gate Assaying Guidelines & NASSCOM Deeptech Club Annual Review",
    tags: ["edge ai", "computer vision", "manufacturing", "deeptech", "mandis", "inspection", "hardware"]
  },
  {
    rank: 3,
    id: "pm-surya-ghar-solar-epc",
    title: "PM Surya Ghar Residential Rooftop Solar EPC & Inverters",
    category: "Energy & Climate",
    currentSizeInr: "₹4,200 Cr",
    currentSizeUsd: "$505M",
    projected2028Inr: "₹22,000 Cr",
    projected2028Usd: "$2.65B",
    growthRateYoY: "+95% YoY",
    growthNumber: 95,
    period: "FY24-25 Run-Rate",
    scope: "1 kW to 5 kW on-grid residential rooftop photovoltaic systems, cyclone-rated mounting structures, and bi-directional smart net-metering installations for urban homes.",
    whyNowCatalyst: "The launch of the ₹75,021 Cr PM Surya Ghar Muft Bijli Yojana provides an unencumbered direct bank transfer (DBT) subsidy of up to ₹78,000 per home, compressing payback to under 3 years in high-tariff states like Maharashtra and Gujarat.",
    unitEconomics: "A typical 3 kW system retails at ₹1.95 Lakh. After the ₹78,000 central subsidy, homeowner out-of-pocket is ~₹1.17 Lakh. Installation EPCs operate at 18% to 22% gross margin, with string/micro inverters accounting for ~15% of system BOM.",
    keyPlayers: ["SolarSquare", "Freyr Energy", "Fenice Energy", "Tata Power Solar Residential"],
    sourceName: "Ministry of New & Renewable Energy (MNRE)",
    sourceUrl: "https://pmsuryaghar.gov.in/",
    sourceDetail: "National Portal for Rooftop Solar DBT Dashboard & Mercom India Solar Research",
    tags: ["solar", "rooftop solar", "pm surya ghar", "energy", "inverters", "cleantech"]
  },
  {
    rank: 4,
    id: "commercial-fleet-charging-depots",
    title: "Commercial EV Fleet Fast-DC Charging Depots",
    category: "Energy & Climate",
    currentSizeInr: "₹820 Cr",
    currentSizeUsd: "$98M",
    projected2028Inr: "₹4,800 Cr",
    projected2028Usd: "$580M",
    growthRateYoY: "+82% YoY",
    growthNumber: 82,
    period: "FY24-25",
    scope: "Dedicated 60 kW to 180 kW CCS2 DC fast-charging hubs built on city periphery logistics nodes to power delivery 3-wheelers, small commercial cargo vans, and ride-hailing electric cabs.",
    whyNowCatalyst: "State EV aggregator mandates (Delhi, Maharashtra, Karnataka) require 100% electrification of commercial delivery fleets by 2027-28. Fleets cannot rely on slow AC home plugs due to mandatory 45-minute vehicle turnaround times.",
    unitEconomics: "Hub operators purchase industrial electricity at ₹7.50 to ₹9.00/kWh and dispense at ₹16.00 to ₹19.00/kWh, yielding an operating spread of ₹8 to ₹10 per unit dispensed. A 120 kW dual-gun fast charger achieves capex payback in ~22 months at 25% utilization.",
    keyPlayers: ["Kazam EV", "ChargeZone", "Statiq", "Magenta Mobility Hubs"],
    sourceName: "Delhi Transport Department & CEA",
    sourceUrl: "https://transport.delhi.gov.in/",
    sourceDetail: "Delhi Motor Vehicle Aggregator and Delivery Service Provider Scheme (Gazette) & CEA Standards",
    tags: ["ev charging", "electric fleet", "depots", "logistics", "fast charger", "mobility"]
  },
  {
    rank: 5,
    id: "spacetech-propulsion-energetics",
    title: "Indigenous Spacecraft Propulsion & Energetics",
    category: "Tech & Software",
    currentSizeInr: "₹890 Cr",
    currentSizeUsd: "$107M",
    projected2028Inr: "₹4,200 Cr",
    projected2028Usd: "$505M",
    growthRateYoY: "+78% YoY",
    growthNumber: 78,
    period: "FY24-25 Contracts",
    scope: "Design, casting, and hot-fire manufacturing of modular solid rocket propulsion, aerospike thrusters, carbon composite motor casings, and green satellite bipropellants.",
    whyNowCatalyst: "The Indian Space Policy 2023 and IN-SPACe single-window authorisations permitted private commercial rocket launches, while the Ministry of Defence Positive Indigenisation Lists strictly barred foreign import of rocket motors and propellant subsystems.",
    unitEconomics: "Contracts run on milestone-based advance funding from defense forces and satellite constellation operators. EBITDA margins reach 24% to 32% once propulsion stages are static hot-fire qualified and flight-proven.",
    keyPlayers: ["Spacefields", "Skyroot Aerospace", "Agnikul Cosmos", "Bellatrix Aerospace"],
    sourceName: "IN-SPACe & Ministry of Defence",
    sourceUrl: "https://www.inspace.gov.in/",
    sourceDetail: "IN-SPACe Authorisation Registry & SRIJAN Defence Positive Indigenisation List",
    tags: ["spacetech", "defense", "propulsion", "rockets", "aerospace", "energetics"]
  },
  {
    rank: 6,
    id: "glp1-cold-chain-fulfillment",
    title: "Specialized GLP-1 Cold-Chain Logistics & Adherence",
    category: "Consumer & Health",
    currentSizeInr: "₹1,750 Cr",
    currentSizeUsd: "$210M",
    projected2028Inr: "₹7,800 Cr",
    projected2028Usd: "$940M",
    growthRateYoY: "+72% YoY",
    growthNumber: 72,
    period: "FY24-25",
    scope: "Strict 2°C to 8°C temperature-monitored refrigerated last-mile delivery, active battery-powered transport boxes, and digital dosage titration nurse programs for semaglutide and tirzepatide weight-loss injectables.",
    whyNowCatalyst: "The upcoming semaglutide patent cliff is opening domestic generic manufacturing across major Indian pharmaceutical players (Dr Reddy's, Cipla, Zydus). Because oral pills are ineffective for GLP-1 peptides, high-integrity cold-chain autoinjector fulfillment is the core bottleneck.",
    unitEconomics: "Specialty cold-chain fulfillment commands a 14% to 18% distribution margin compared to 6% to 8% for standard room-temperature medications, complemented by a recurring monthly patient subscription fee of ₹1,200 to ₹2,500 for dosage monitoring.",
    keyPlayers: ["Blackfrog Technologies (Emvólio)", "Biddano Specialty", "Entero Healthcare Logistics", "Tata 1mg Specialty"],
    sourceName: "Central Drugs Standard Control Organisation (CDSCO)",
    sourceUrl: "https://cdsco.gov.in/",
    sourceDetail: "CDSCO Clinical Trial Approvals for Peptide Therapeutics & NPPA Notifications",
    tags: ["glp1", "cold chain", "pharma", "weight loss", "diabetes", "healthcare", "logistics"]
  },
  {
    rank: 7,
    id: "soundbox-merchant-credit",
    title: "QR Soundbox-Telemetry Underwritten MSME Credit",
    category: "Fintech & Banking",
    currentSizeInr: "₹4,600 Cr",
    currentSizeUsd: "$550M",
    projected2028Inr: "₹21,000 Cr",
    projected2028Usd: "$2.50B",
    growthRateYoY: "+68% YoY",
    growthNumber: 68,
    period: "FY24-25 Disbursements",
    scope: "Short-tenure (60 to 180 days) micro working capital loans of ₹25,000 to ₹1,50,000 extended to neighborhood retail merchants, collected via automated daily deductions from incoming UPI settlements.",
    whyNowCatalyst: "Over 90% of small merchants lack filed ITRs or audited balance sheets. Active QR audio soundboxes generating 40 to 150 daily chimes provide tamper-proof, real-time revenue telemetry that acts as an automated digital collection escrow.",
    unitEconomics: "Lending platforms and their partner NBFCs charge 22% to 28% annualized APR with automated daily deduction sweeps of ₹150 to ₹400 from QR settlement funds. Non-performing asset (NPA) rates stay under 3.2% while delivering net interest margins of 9% to 12%.",
    keyPlayers: ["BharatPe Merchant Lending", "PhonePe Credit", "Paytm Soundbox Lending", "Dhiway / NBFC Partners"],
    sourceName: "Reserve Bank of India (RBI)",
    sourceUrl: "https://rbi.org.in/",
    sourceDetail: "RBI Report on Trend and Progress of Banking & CRIF High Mark MSME Pulse",
    tags: ["fintech", "lending", "soundbox", "upi", "credit", "msme", "banking"]
  },
  {
    rank: 8,
    id: "bio-fermented-protein-ingredients",
    title: "Bio-Fermented Alternative Protein & Clean Ingredients",
    category: "Consumer & Health",
    currentSizeInr: "₹620 Cr",
    currentSizeUsd: "$75M",
    projected2028Inr: "₹3,100 Cr",
    projected2028Usd: "$370M",
    growthRateYoY: "+58% YoY",
    growthNumber: 58,
    period: "FY24-25",
    scope: "Precision biomass fermentation of single-cell yeast and fungal strains producing complete functional protein powders and natural taste-masking ingredients for packaged food and nutrition brands.",
    whyNowCatalyst: "More than 70% of Indian diets face a structural protein deficit, while imported dairy whey protein carries 40% customs duties and digestive intolerance. Domestic microbial fermentation produces clean protein at under ₹850/kg with zero chalkiness.",
    unitEconomics: "B2B ingredient gross margins reach 38% to 48% at fermentation titers above 40g/L. Packaged consumer food brands incorporate the isolate at 15% to 25% formulation ratios to sell high-protein snacks at ₹120 to ₹180 per pack.",
    keyPlayers: ["SuperYou", "String Bio", "Perfect Day India", "Arboreal Bio"],
    sourceName: "FSSAI & ICMR National Institute of Nutrition",
    sourceUrl: "https://fssai.gov.in/",
    sourceDetail: "FSSAI Non-Specified Food Regulations & ICMR Dietary Guidelines for Indians",
    tags: ["protein", "fermentation", "foodtech", "clean label", "health", "nutrition"]
  },
  {
    rank: 9,
    id: "in-home-geriatric-continuum-care",
    title: "Organized In-Home Geriatric & Step-Down Clinical Care",
    category: "Consumer & Health",
    currentSizeInr: "₹1,150 Cr",
    currentSizeUsd: "$138M",
    projected2028Inr: "₹5,400 Cr",
    projected2028Usd: "$650M",
    growthRateYoY: "+48% YoY",
    growthNumber: 48,
    period: "FY24-25",
    scope: "Out-of-hospital clinical rehabilitation, 24/7 in-home emergency response triage, and post-operative nursing infrastructure for elderly parents living in urban metros.",
    whyNowCatalyst: "More than 18 million urban elderly citizens in India now live in solitary or nuclear homes without family caregiver support. Private acute hospital ICU beds cost ₹15,000 to ₹25,000 per day, whereas home clinical care with IoT vitals monitoring costs ₹2,500 to ₹4,000 per day.",
    unitEconomics: "Monthly recurring subscription fees average ₹8,000 to ₹25,000 per household based on required clinical nurse hours. Gross margins after nurse payroll sit at 40% to 50%, with high annual retention rates exceeding 80%.",
    keyPlayers: ["Emoha Elder Care", "Sukino Healthcare", "Portea Medical", "Care24"],
    sourceName: "Ministry of Health & Family Welfare",
    sourceUrl: "https://main.mohfw.gov.in/",
    sourceDetail: "Longitudinal Ageing Study in India (LASI) & National Health Accounts",
    tags: ["geriatric", "elder care", "healthcare", "hospitals", "home care", "nursing"]
  },
  {
    rank: 10,
    id: "inland-container-triangulation",
    title: "Inland Shipping Container Triangulation Software",
    category: "Logistics & Infra",
    currentSizeInr: "₹1,550 Cr",
    currentSizeUsd: "$186M",
    projected2028Inr: "₹5,800 Cr",
    projected2028Usd: "$700M",
    growthRateYoY: "+44% YoY",
    growthNumber: 44,
    period: "FY24-25 Optimization Pool",
    scope: "Algorithmic interchange matching that pairs empty import shipping containers arriving at inland dry ports (ICDs in NCR, Ludhiana, Pune) with domestic export cargo instead of hauling empty steel 800+ km back to ports.",
    whyNowCatalyst: "Historically, up to 28% of inland trucked container mileage ran empty on the return leg, burning diesel and racking up demurrage fines. Global container lines now officially permit digital interchange matching to cut deadhead mileage.",
    unitEconomics: "Software platforms charge shipping lines and exporters ₹3,500 to ₹6,000 per triangulated container, while generating verified haulage and fuel cost savings of ₹18,000 to ₹25,000 per trip.",
    keyPlayers: ["Matchlog Solutions", "Cogoport Container Ops", "Freight Tiger Triangulation"],
    sourceName: "Container Corporation of India (CONCOR)",
    sourceUrl: "https://concorindia.co.in/",
    sourceDetail: "CONCOR Operational Statistics & National Logistics Portal (Marine)",
    tags: ["logistics", "freight", "containers", "shipping", "trucking", "supply chain"]
  }
];

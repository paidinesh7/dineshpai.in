export interface SubSectorBreakdown {
  label: string;
  pct: number;
  amountFormatted?: string;
  note?: string;
}

export interface MarketItem {
  id: string;
  title: string;
  category: 'Fintech & Banking' | 'Consumer & Retail' | 'Healthcare & Pharma' | 'Energy & Climate' | 'Software & Cloud' | 'Logistics & Infra';
  geography: 'India' | 'Global';
  sizeInr: string; // e.g. "₹52 Lakh Cr"
  sizeUsd: string; // e.g. "$620B"
  period: string; // e.g. "FY24-25"
  growthRate: string; // e.g. "8% YoY"
  growthType: 'fast' | 'moderate' | 'mature'; // fast = >=25% YoY
  isLargestSpend: boolean;
  isFastestGrowing: boolean;
  oneLiner: string;
  breakdown: SubSectorBreakdown[];
  unitMetric: string;
  sourceName: string;
  sourceUrl?: string;
  sourceDetail: string;
  tags: string[];
}

export const marketsData: MarketItem[] = [
  // --- LARGEST SPEND POOLS ---
  {
    id: "bank-credit-outstanding",
    title: "Indian Bank Credit (Gross Loan Book)",
    category: "Fintech & Banking",
    geography: "India",
    sizeInr: "₹178 Lakh Cr",
    sizeUsd: "$2.14T",
    period: "FY24-25 (Nov 2024)",
    growthRate: "14.5% YoY",
    growthType: "moderate",
    isLargestSpend: true,
    isFastestGrowing: false,
    oneLiner: "Total gross bank credit deployed across industry, services, personal loans, and agriculture in India.",
    breakdown: [
      { label: "Personal Loans (Housing, Vehicle, Unsecured)", pct: 33, note: "Housing alone accounts for 14.2%" },
      { label: "Services (NBFCs, Trade, Commercial Real Estate)", pct: 28, note: "NBFC bank borrowings are the largest chunk" },
      { label: "Industry (Large Corporates & MSMEs)", pct: 22, note: "Working capital and term loans" },
      { label: "Agriculture & Allied Activities", pct: 17, note: "Priority sector lending targets" }
    ],
    unitMetric: "Bank credit to GDP ratio sits at ~54%, compared to ~180% in China and ~215% in the US.",
    sourceName: "Reserve Bank of India (RBI)",
    sourceUrl: "https://rbi.org.in/",
    sourceDetail: "RBI Sectoral Deployment of Bank Credit, Table 1 & Monthly Bulletin",
    tags: ["credit", "banking", "loans", "nbfc", "mortgage", "rbi"]
  },
  {
    id: "food-grocery-retail",
    title: "Food & Grocery Retail Spend",
    category: "Consumer & Retail",
    geography: "India",
    sizeInr: "₹52 Lakh Cr",
    sizeUsd: "$620B",
    period: "FY24-25",
    growthRate: "8.0% YoY",
    growthType: "mature",
    isLargestSpend: true,
    isFastestGrowing: false,
    oneLiner: "Total household expenditure on staples, fresh produce, dairy, packaged foods, and household essentials.",
    breakdown: [
      { label: "Traditional Unorganized Retail (Kiranas)", pct: 86, note: "~12 million neighborhood mom-and-pop stores" },
      { label: "Modern Trade (Supermarkets & Hypermarkets)", pct: 11, note: "DMart, Reliance Retail, Spencer's" },
      { label: "Quick Commerce & Slotted E-Grocery", pct: 3, note: "Blinkit, Zepto, Instamart, BigBasket" }
    ],
    unitMetric: "Food and grocery accounts for ~60% of all Indian retail spend and ~39% of total household monthly consumption expenditure.",
    sourceName: "Ministry of Statistics & Programme Implementation (MoSPI)",
    sourceUrl: "https://mospi.gov.in/",
    sourceDetail: "NSSO Household Consumption Expenditure Survey (HCES)",
    tags: ["grocery", "retail", "fmcg", "kirana", "consumption", "food"]
  },
  {
    id: "logistics-and-freight",
    title: "Freight Transport & Logistics Spend",
    category: "Logistics & Infra",
    geography: "India",
    sizeInr: "₹28 Lakh Cr",
    sizeUsd: "$335B",
    period: "FY24",
    growthRate: "9.8% YoY",
    growthType: "mature",
    isLargestSpend: true,
    isFastestGrowing: false,
    oneLiner: "Total spend on moving cargo and goods across road trucking, rail freight, coastal shipping, and warehousing.",
    breakdown: [
      { label: "Road Freight (Trucking & Fleet)", pct: 66, note: "Over 85% dominated by small fleet owners with <5 trucks" },
      { label: "Rail Freight (Bulk Commodities)", pct: 27, note: "Coal, iron ore, cement, and foodgrains" },
      { label: "Coastal Shipping & Inland Waterways", pct: 5, note: "Bulk coastal coal and container feeder" },
      { label: "Air Cargo", pct: 2, note: "High-value, perishable, and express electronics" }
    ],
    unitMetric: "Logistics cost is ~13% of India's GDP, compared to ~8% in the United States and Germany.",
    sourceName: "Ministry of Commerce & Industry",
    sourceUrl: "https://dpiit.gov.in/",
    sourceDetail: "National Logistics Policy Framework & NCAER Logistics Report",
    tags: ["logistics", "trucking", "freight", "warehousing", "rail", "supply chain"]
  },
  {
    id: "mutual-fund-aum",
    title: "Mutual Funds Asset Under Management (AUM)",
    category: "Fintech & Banking",
    geography: "India",
    sizeInr: "₹68 Lakh Cr",
    sizeUsd: "$815B",
    period: "FY24-25 (Q3)",
    growthRate: "35.0% YoY",
    growthType: "fast",
    isLargestSpend: true,
    isFastestGrowing: true,
    oneLiner: "Total assets managed across active equity, debt, liquid, hybrid, and passive index mutual funds.",
    breakdown: [
      { label: "Active Equity Funds (Flexi, Mid, Small, Large)", pct: 56, note: "Fuelled by record domestic SIP inflows" },
      { label: "Debt & Liquid Funds", pct: 26, note: "Treasury management for corporates and family offices" },
      { label: "Hybrid & Multi-Asset Allocation Funds", pct: 12, note: "Balanced advantage and conservative equity hybrids" },
      { label: "Passive ETFs & Index Funds", pct: 6, note: "Nifty 50, Sensex, and EPFO mandate allocation" }
    ],
    unitMetric: "Monthly SIP contributions crossed ₹25,000 Cr, but unique PAN mutual fund investors number only ~5.2 Cr out of 140 Cr citizens.",
    sourceName: "Association of Mutual Funds in India (AMFI)",
    sourceUrl: "https://www.amfiindia.com/",
    sourceDetail: "AMFI Monthly Industry Data and Folio Reports",
    tags: ["mutual funds", "aum", "sip", "investing", "equities", "amfi"]
  },
  {
    id: "life-insurance-premiums",
    title: "Life Insurance Premium Pool",
    category: "Fintech & Banking",
    geography: "India",
    sizeInr: "₹8.3 Lakh Cr",
    sizeUsd: "$100B",
    period: "FY23-24",
    growthRate: "12.8% YoY",
    growthType: "moderate",
    isLargestSpend: true,
    isFastestGrowing: false,
    oneLiner: "Total annual first-year and renewal premiums collected across public and private life insurance companies.",
    breakdown: [
      { label: "LIC (Public Sector)", pct: 64, note: "Dominates through 1.3 million tied agents and rural reach" },
      { label: "Private Insurers (HDFC Life, SBI Life, ICICI Pru)", pct: 36, note: "Bancassurance channels through partner bank networks" },
      { label: "Endowment & ULIP Products", pct: 88, note: "Traditional savings masquerading as protection" },
      { label: "Pure Term Life Protection", pct: 12, note: "Real risk coverage remains under 12% of premiums" }
    ],
    unitMetric: "Less than 3.5% of Indian breadwinners hold adequate pure term insurance coverage (at least 10x annual income).",
    sourceName: "Insurance Regulatory & Development Authority (IRDAI)",
    sourceUrl: "https://irdai.gov.in/",
    sourceDetail: "IRDAI Annual Report, Life Insurance Statistics",
    tags: ["insurance", "life insurance", "lic", "premiums", "term plan", "irdai"]
  },
  {
    id: "apparel-footwear-retail",
    title: "Apparel & Footwear Retail Market",
    category: "Consumer & Retail",
    geography: "India",
    sizeInr: "₹7.8 Lakh Cr",
    sizeUsd: "$94B",
    period: "FY23-24",
    growthRate: "10.2% YoY",
    growthType: "moderate",
    isLargestSpend: true,
    isFastestGrowing: false,
    oneLiner: "Total retail spend across menswear, womenswear, kids clothing, and footwear in India.",
    breakdown: [
      { label: "Menswear", pct: 39, note: "Shirts, trousers, denim, and innerwear" },
      { label: "Womenswear", pct: 38, note: "Ethnic wear and fast-growing Western casuals" },
      { label: "Kidswear", pct: 16, note: "Fast replacement cycle driven by child growth" },
      { label: "Footwear", pct: 7, note: "Open footwear, sports sneakers, and formal shoes" }
    ],
    unitMetric: "Unbranded local retail still commands ~62% of volume, while organized branded retail and online platforms make up ~38%.",
    sourceName: "Clothing Manufacturers Association of India (CMAI)",
    sourceUrl: "https://cmai.in/",
    sourceDetail: "CMAI Domestic Apparel Consumption Survey & MoSPI",
    tags: ["apparel", "clothing", "fashion", "footwear", "retail", "consumer"]
  },
  {
    id: "ci-electricity-spend",
    title: "Commercial & Industrial (C&I) Power Spend",
    category: "Energy & Climate",
    geography: "India",
    sizeInr: "₹5.6 Lakh Cr",
    sizeUsd: "$67B",
    period: "FY23-24",
    growthRate: "7.5% YoY",
    growthType: "mature",
    isLargestSpend: true,
    isFastestGrowing: false,
    oneLiner: "Annual electricity charges paid by factories, data centers, textile mills, and commercial establishments.",
    breakdown: [
      { label: "State Discom Grid Supply", pct: 74, note: "High industrial tariffs of ₹8 to ₹11 per kWh" },
      { label: "Captive Thermal/Gas Power Plants", pct: 18, note: "Dedicated on-site industrial generation" },
      { label: "Open Access & Group Captive Solar/Wind", pct: 8, note: "Off-site green energy delivered via wheeling contracts" }
    ],
    unitMetric: "Indian industrial consumers pay up to 40% in cross-subsidy surcharges to fund free electricity for agricultural pump sets and domestic users.",
    sourceName: "Central Electricity Authority (CEA)",
    sourceUrl: "https://cea.nic.in/",
    sourceDetail: "CEA Executive Summary on Power Sector & State Tariff Orders",
    tags: ["energy", "electricity", "power", "solar", "tariffs", "c&i", "cleantech"]
  },
  {
    id: "out-of-pocket-healthcare",
    title: "Out-of-Pocket Healthcare Spend (OOPE)",
    category: "Healthcare & Pharma",
    geography: "India",
    sizeInr: "₹4.1 Lakh Cr",
    sizeUsd: "$49B",
    period: "FY23-24",
    growthRate: "11.0% YoY",
    growthType: "moderate",
    isLargestSpend: true,
    isFastestGrowing: false,
    oneLiner: "Direct out-of-pocket spending by Indian households on medicines, doctor visits, hospital bills, and diagnostics.",
    breakdown: [
      { label: "Retail Pharmacies & Prescription Medicines", pct: 47, note: "Largest ongoing medical drain for households" },
      { label: "Private Hospital Inpatient Care", pct: 31, note: "Surgeries, ICU stays, and emergency admissions" },
      { label: "Diagnostic Tests & Pathology", pct: 12, note: "Blood tests, scans, and routine imaging" },
      { label: "Outpatient Doctor Consultations", pct: 10, note: "OPD clinic visits and dental care" }
    ],
    unitMetric: "Despite government schemes and corporate health covers, direct out-of-pocket expenditure still pays for ~48% of total healthcare spend in India.",
    sourceName: "National Health Systems Resource Centre (NHSRC)",
    sourceUrl: "https://nhsrcindia.org/",
    sourceDetail: "National Health Accounts (NHA) Estimates for India",
    tags: ["healthcare", "hospitals", "pharma", "medical", "insurance", "diagnostics"]
  },
  {
    id: "gold-jewellery-consumption",
    title: "Gold & Jewellery Annual Retail Demand",
    category: "Consumer & Retail",
    geography: "India",
    sizeInr: "₹5.1 Lakh Cr",
    sizeUsd: "$61B",
    period: "2024",
    growthRate: "12.0% YoY",
    growthType: "moderate",
    isLargestSpend: true,
    isFastestGrowing: false,
    oneLiner: "Total annual value of physical gold jewellery, bars, and coins purchased by Indian households.",
    breakdown: [
      { label: "Bridal & Wedding Jewellery", pct: 55, note: "Cultural mandatory purchases for ~10 million weddings a year" },
      { label: "Daily Wear & Fashion Jewellery", pct: 30, note: "Lightweight 18k and 22k yellow gold" },
      { label: "Investment Bars & Coins", pct: 15, note: "Inflation hedge and rural wealth preservation" }
    ],
    unitMetric: "Indian households hold an estimated 25,000 tonnes of physical gold, representing more than 40% of the country's annual GDP.",
    sourceName: "World Gold Council (WGC)",
    sourceUrl: "https://www.gold.org/",
    sourceDetail: "WGC Gold Demand Trends Full Year Report",
    tags: ["gold", "jewellery", "retail", "consumer", "titan", "wealth"]
  },
  {
    id: "domestic-pharma-ipm",
    title: "Indian Domestic Formulations Market (IPM)",
    category: "Healthcare & Pharma",
    geography: "India",
    sizeInr: "₹2.2 Lakh Cr",
    sizeUsd: "$26B",
    period: "FY23-24",
    growthRate: "9.5% YoY",
    growthType: "mature",
    isLargestSpend: true,
    isFastestGrowing: false,
    oneLiner: "Total finished prescription pharmaceutical sales across retail chemists and hospital pharmacies in India.",
    breakdown: [
      { label: "Acute Therapies (Infectives, Gastro, Pain, Respiratory)", pct: 60, note: "Driven by seasonal infections and doctor clinics" },
      { label: "Chronic Therapies (Cardiac, Diabetes, Oncology, CNS)", pct: 40, note: "Fastest compounding recurring daily medications" },
      { label: "Branded Generics", pct: 85, note: "Prescribed by brand name with 60%+ gross margins" },
      { label: "Trade Generics & Generic-Generic", pct: 15, note: "Distributed via wholesale discounts to chemists" }
    ],
    unitMetric: "India produces 20% of global generic supply by volume, yet domestic per-capita spending on medicines is only ~$18 per person annually.",
    sourceName: "Department of Pharmaceuticals / AIOCD-AWACS",
    sourceUrl: "https://pharmaceuticals.gov.in/",
    sourceDetail: "AIOCD Pharmasofttech AWACS Monthly Data",
    tags: ["pharma", "healthcare", "medicines", "chronic", "generics", "doctors"]
  },
  {
    id: "global-enterprise-software",
    title: "Global Enterprise Software & Public Cloud",
    category: "Software & Cloud",
    geography: "Global",
    sizeInr: "₹76 Lakh Cr",
    sizeUsd: "$910B",
    period: "2024",
    growthRate: "11.5% YoY",
    growthType: "moderate",
    isLargestSpend: true,
    isFastestGrowing: false,
    oneLiner: "Worldwide corporate spending on enterprise applications, infrastructure platforms, and public cloud services.",
    breakdown: [
      { label: "Enterprise Applications (ERP, CRM, Supply Chain)", pct: 38, note: "SAP, Salesforce, Workday, Microsoft Dynamics" },
      { label: "Cloud Infrastructure as a Service (IaaS/PaaS)", pct: 34, note: "AWS, Microsoft Azure, Google Cloud" },
      { label: "System Infrastructure & Database Software", pct: 16, note: "Oracle, Snowflake, MongoDB, Datadog" },
      { label: "Cybersecurity & Identity", pct: 12, note: "CrowdStrike, Palo Alto Networks, Okta" }
    ],
    unitMetric: "The top 3 hyperscalers (AWS, Azure, GCP) command 66% of all global cloud infrastructure revenue.",
    sourceName: "Gartner / IDC",
    sourceUrl: "https://www.gartner.com/",
    sourceDetail: "Gartner Worldwide IT Spending Forecast & IDC Semiannual Software Tracker",
    tags: ["software", "saas", "cloud", "aws", "enterprise", "global", "b2b"]
  },
  {
    id: "beauty-personal-care",
    title: "Beauty & Personal Care (BPC) Market",
    category: "Consumer & Retail",
    geography: "India",
    sizeInr: "₹1.65 Lakh Cr",
    sizeUsd: "$20B",
    period: "FY24-25",
    growthRate: "11.0% YoY",
    growthType: "moderate",
    isLargestSpend: true,
    isFastestGrowing: false,
    oneLiner: "Consumer spend on soaps, haircare, skincare serums, color cosmetics, and personal grooming products.",
    breakdown: [
      { label: "Personal Care Essentials (Soaps, Shampoos, Oral Care)", pct: 62, note: "Mass penetration dominated by HUL, Godrej, Colgate" },
      { label: "Skincare (Moisturizers, Sunscreens, Serums)", pct: 24, note: "Fastest growing category with active ingredient trends" },
      { label: "Color Cosmetics (Lipsticks, Foundation, Eye Makeup)", pct: 10, note: "Nykaa, Lakme, Sugar, Maybelline" },
      { label: "Fragrances & Deodorants", pct: 4, note: "Fogg, Wild Stone, Bella Vita, luxury perfumes" }
    ],
    unitMetric: "Per capita spend on personal care in India is ~$14 annually, compared to ~$50 in Indonesia and ~$310 in the United States.",
    sourceName: "Kantar Worldpanel / Company Filings",
    sourceUrl: "https://www.kantar.com/",
    sourceDetail: "Kantar Beauty Trends & Nykaa Annual Investor Presentations",
    tags: ["bpc", "beauty", "cosmetics", "skincare", "personal care", "fmcg"]
  },

  // --- FASTEST GROWING MARKETS ---
  {
    id: "quick-commerce-gmv",
    title: "Quick Commerce Gross Merchandise Value (GMV)",
    category: "Consumer & Retail",
    geography: "India",
    sizeInr: "₹68,000 Cr",
    sizeUsd: "$8.1B",
    period: "FY24-25 Run-Rate",
    growthRate: "85.0% YoY",
    growthType: "fast",
    isLargestSpend: false,
    isFastestGrowing: true,
    oneLiner: "10-minute grocery and household delivery through hyperlocal dark store networks.",
    breakdown: [
      { label: "Blinkit (Zomato)", pct: 42, note: "~1,000+ dark stores with average throughput of 1,200 orders/day" },
      { label: "Zepto", pct: 31, note: "Pure-play quick commerce expanding dark store square footage" },
      { label: "Instamart (Swiggy)", pct: 27, note: "Integrated into Swiggy food delivery user base" }
    ],
    unitMetric: "Quick commerce average order value is ₹480 to ₹550, with dark store density reaching 1 store per 2.5 km radius in top 8 Indian metros.",
    sourceName: "Zomato & Swiggy Public Filings",
    sourceUrl: "https://bseindia.com/",
    sourceDetail: "Zomato Shareholder Letters & Swiggy DRHP Prospectus",
    tags: ["quick commerce", "blinkit", "zepto", "instamart", "dark stores", "retail", "growth"]
  },
  {
    id: "rooftop-solar-installations",
    title: "Rooftop Solar Annual Installations",
    category: "Energy & Climate",
    geography: "India",
    sizeInr: "₹24,500 Cr",
    sizeUsd: "$2.95B",
    period: "FY24-25",
    growthRate: "72.0% YoY",
    growthType: "fast",
    isLargestSpend: false,
    isFastestGrowing: true,
    oneLiner: "Annual capex spent on residential and commercial rooftop photovoltaic systems (~4.2 GW added per year).",
    breakdown: [
      { label: "Residential Homes (<10 kW systems)", pct: 48, note: "Surging under the PM Surya Ghar 1 Crore Homes scheme" },
      { label: "Commercial & Industrial On-Site Roofs", pct: 42, note: "Direct power bill reduction for factories and malls" },
      { label: "Government & Institutional Buildings", pct: 10, note: "Railways, universities, and municipal offices" }
    ],
    unitMetric: "Payback period for residential solar dropped from 6 years to 2.8 to 3.2 years in high-tariff states like Maharashtra and Karnataka.",
    sourceName: "Ministry of New & Renewable Energy (MNRE)",
    sourceUrl: "https://mnre.gov.in/",
    sourceDetail: "MNRE National Portal for Rooftop Solar & Mercom India Research",
    tags: ["solar", "rooftop solar", "renewables", "pm surya ghar", "energy", "cleantech"]
  },
  {
    id: "grid-battery-storage-bess",
    title: "Grid Battery Energy Storage (BESS) Awards",
    category: "Energy & Climate",
    geography: "India",
    sizeInr: "₹9,800 Cr",
    sizeUsd: "$1.18B",
    period: "FY24-25 Tenders",
    growthRate: "140.0% YoY",
    growthType: "fast",
    isLargestSpend: false,
    isFastestGrowing: true,
    oneLiner: "Capital awarded across government and utility tenders for utility-scale lithium-ion battery storage systems.",
    breakdown: [
      { label: "Standalone Grid Ancillary Storage (SECI / NTPC)", pct: 55, note: "Peak power supply and grid frequency stabilization" },
      { label: "Renewable RTC Hybrid (Solar + Wind + BESS)", pct: 35, note: "Firm dispatchable round-the-clock green energy" },
      { label: "Industrial & Commercial Behind-the-Meter", pct: 10, note: "Diesel generator replacement and demand charge shaving" }
    ],
    unitMetric: "Discovered standalone battery storage tariffs dropped below ₹3.80 per unit per month for 2-hour and 4-hour discharge capacity.",
    sourceName: "Central Electricity Authority (CEA) / SECI",
    sourceUrl: "https://seci.co.in/",
    sourceDetail: "SECI Tender Discovered Tariffs & National Electricity Plan",
    tags: ["bess", "battery", "storage", "grid", "seci", "clean energy"]
  },
  {
    id: "upi-merchant-turnover",
    title: "UPI Merchant (P2M) Payments Turnover",
    category: "Fintech & Banking",
    geography: "India",
    sizeInr: "₹62 Lakh Cr",
    sizeUsd: "$745B",
    period: "FY24-25 Run-Rate",
    growthRate: "48.0% YoY",
    growthType: "fast",
    isLargestSpend: true,
    isFastestGrowing: true,
    oneLiner: "Total annual payments made by consumers directly to merchants via QR codes and online UPI intent flows.",
    breakdown: [
      { label: "Offline Store QR Codes & Soundboxes", pct: 68, note: "Across 40 million+ physical merchant counters" },
      { label: "Online E-Commerce Checkouts", pct: 32, note: "UPI intent replacing debit cards and netbanking" }
    ],
    unitMetric: "Zero merchant discount rate (0% MDR) is mandated by law on UPI, forcing payment companies to monetize through monthly soundbox hardware rentals (₹100 to ₹125/month) and merchant credit.",
    sourceName: "National Payments Corporation of India (NPCI)",
    sourceUrl: "https://www.npci.org.in/",
    sourceDetail: "NPCI Monthly UPI Product Statistics & RBI Payment System Indicators",
    tags: ["upi", "npci", "payments", "soundbox", "qr code", "fintech"]
  },
  {
    id: "ev-two-wheelers",
    title: "Electric Two-Wheeler (EV 2W) Retail Sales",
    category: "Energy & Climate",
    geography: "India",
    sizeInr: "₹14,200 Cr",
    sizeUsd: "$1.70B",
    period: "FY24-25 (~11.5L units)",
    growthRate: "34.0% YoY",
    growthType: "fast",
    isLargestSpend: false,
    isFastestGrowing: true,
    oneLiner: "Total retail sales value of electric scooters and motorcycles registered on Indian roads.",
    breakdown: [
      { label: "High-Speed Commuter Scooters (>60 km/h)", pct: 82, note: "Ola Electric, TVS iQube, Bajaj Chetak, Ather" },
      { label: "Commercial Fleet & Last-Mile Delivery", pct: 14, note: "Zomato, Swiggy, and Amazon delivery partner fleets" },
      { label: "Electric Motorcycles", pct: 4, note: "Still nascent due to battery packaging and pricing constraints" }
    ],
    unitMetric: "EV penetration reached ~6.2% of all two-wheeler registrations in India, with running costs of ~₹0.35/km vs ~₹2.40/km for petrol.",
    sourceName: "Ministry of Road Transport & Highways (MoRTH)",
    sourceUrl: "https://vahan.parivahan.gov.in/",
    sourceDetail: "Vahan Vehicle Dashboard 4.0 Monthly Registrations",
    tags: ["ev", "electric vehicles", "two wheeler", "ather", "ola", "vahan", "mobility"]
  },
  {
    id: "retail-health-insurance",
    title: "Retail Standalone Health Insurance Premiums",
    category: "Fintech & Banking",
    geography: "India",
    sizeInr: "₹42,500 Cr",
    sizeUsd: "$5.1B",
    period: "FY24-25",
    growthRate: "23.5% YoY",
    growthType: "moderate",
    isLargestSpend: false,
    isFastestGrowing: true,
    oneLiner: "Annual individual and family floater health insurance policies bought directly by individuals (excluding corporate group covers).",
    breakdown: [
      { label: "Standalone Health Insurers (Star Health, Care, Niva Bupa)", pct: 54, note: "Specialized underwriting with tied hospital networks" },
      { label: "Multi-line General Insurers (ICICI Lombard, Bajaj, HDFC ERGO)", pct: 46, note: "Distributed via bank branches and digital brokers" }
    ],
    unitMetric: "Medical inflation in Indian private hospitals runs at 13% to 15% annually, driving double-digit policy premium hikes and higher claim rejections.",
    sourceName: "General Insurance Council (GI Council)",
    sourceUrl: "https://www.gicouncil.in/",
    sourceDetail: "GI Council Monthly Underwriting Performance & IRDAI Handbook",
    tags: ["health insurance", "insurance", "medical", "hospital", "irdai", "fintech"]
  },
  {
    id: "global-ai-compute-spend",
    title: "Global AI Accelerator & GPU Datacenter Spend",
    category: "Software & Cloud",
    geography: "Global",
    sizeInr: "₹11.8 Lakh Cr",
    sizeUsd: "$142B",
    period: "2024",
    growthRate: "64.0% YoY",
    growthType: "fast",
    isLargestSpend: false,
    isFastestGrowing: true,
    oneLiner: "Worldwide capital expenditures on AI GPUs, custom ASICs, high-bandwidth memory, and datacenter networking.",
    breakdown: [
      { label: "AI Processors (Nvidia GPUs, AMD, Google TPU, AWS Trainium)", pct: 58, note: "Nvidia commands ~85% share of commercial training clusters" },
      { label: "High-Bandwidth Memory (HBM3e / HBM4)", pct: 18, note: "SK Hynix, Samsung, Micron memory stacks" },
      { label: "Ultra-High-Speed Networking (InfiniBand & 800G Ethernet)", pct: 14, note: "Cluster interconnect fabrics" },
      { label: "Liquid Cooling & High-Density Power Distribution", pct: 10, note: "Rack-level direct-to-chip cooling" }
    ],
    unitMetric: "Modern frontier AI training clusters consume 30 to 100 megawatts of power per facility, shifting the bottleneck from chip supply to local grid substation connections.",
    sourceName: "Dell'Oro Group / Semiconductor Filings",
    sourceUrl: "https://www.delloro.com/",
    sourceDetail: "Dell'Oro Datacenter Capex Quarterly Report & TSMC Earnings Releases",
    tags: ["ai", "gpu", "nvidia", "datacenter", "compute", "global", "semiconductors"]
  },
  {
    id: "global-glp1-medications",
    title: "Global GLP-1 Weight Loss & Diabetes Therapies",
    category: "Healthcare & Pharma",
    geography: "Global",
    sizeInr: "₹4.0 Lakh Cr",
    sizeUsd: "$48B",
    period: "2024",
    growthRate: "52.0% YoY",
    growthType: "fast",
    isLargestSpend: false,
    isFastestGrowing: true,
    oneLiner: "Global prescription sales of semaglutide and tirzepatide treatments for obesity and type-2 diabetes.",
    breakdown: [
      { label: "Novo Nordisk (Ozempic & Wegovy)", pct: 58, note: "Pioneered commercial semaglutide formulations" },
      { label: "Eli Lilly (Mounjaro & Zepbound)", pct: 40, note: "Dual GIP and GLP-1 receptor agonist tirzepatide" },
      { label: "Other Pharma & Compounded Formulations", pct: 2, note: "Generic compounders bridging severe drug shortages" }
    ],
    unitMetric: "Sterile pre-filled syringe manufacturing capacity and autoinjector pen assemblies remain the primary growth bottleneck rather than patient demand.",
    sourceName: "SEC Filings (Novo Nordisk & Eli Lilly)",
    sourceUrl: "https://www.sec.gov/edgar",
    sourceDetail: "Form 20-F (Novo Nordisk) & Form 10-K (Eli Lilly) Annual Reports",
    tags: ["glp1", "obesity", "pharma", "diabetes", "healthcare", "global", "biotech"]
  },
  {
    id: "domestic-solar-manufacturing",
    title: "Indian Solar PV Module Manufacturing Shipments",
    category: "Energy & Climate",
    geography: "India",
    sizeInr: "₹32,000 Cr",
    sizeUsd: "$3.85B",
    period: "FY24-25 (~38 GW capacity)",
    growthRate: "58.0% YoY",
    growthType: "fast",
    isLargestSpend: false,
    isFastestGrowing: true,
    oneLiner: "Domestic solar module factory shipments supported by trade barriers and the ALMM mandate.",
    breakdown: [
      { label: "TOPCon (Tunnel Oxide Passivated Contact) Modules", pct: 52, note: "Higher efficiency standard replacing older lines" },
      { label: "Mono PERC Modules", pct: 44, note: "Workhorse technology across Indian utility parks" },
      { label: "Legacy Polycrystalline", pct: 4, note: "Phased out from grid-scale tenders" }
    ],
    unitMetric: "The government's ALMM (Approved List of Models and Manufacturers) enforces domestic module sourcing for all state-subsidized and grid-connected projects.",
    sourceName: "Ministry of New & Renewable Energy (MNRE)",
    sourceUrl: "https://mnre.gov.in/",
    sourceDetail: "ALMM Order Gazette Updates & Mercom India Solar Market Tracker",
    tags: ["solar", "manufacturing", "pv modules", "almm", "clean energy", "climate"]
  },
  {
    id: "d2c-clean-label-foods",
    title: "Clean-Label & Functional Packaged Foods",
    category: "Consumer & Retail",
    geography: "India",
    sizeInr: "₹18,500 Cr",
    sizeUsd: "$2.2B",
    period: "FY24-25",
    growthRate: "28.0% YoY",
    growthType: "fast",
    isLargestSpend: false,
    isFastestGrowing: true,
    oneLiner: "Fast-growing branded packaged food brands with zero artificial preservatives, hidden sugars, or palm oil.",
    breakdown: [
      { label: "Healthier Snacks & Dry Fruit Formulations", pct: 34, note: "Makhana, roasted seeds, and clean trail mixes" },
      { label: "Daily Protein Bars & Plant/Whey Powders", pct: 26, note: "Bridging India's severe dietary protein deficiency" },
      { label: "Cold-Pressed Oils & Unrefined Sweeteners", pct: 24, note: "Wood-pressed mustard/groundnut oils, native jaggery" },
      { label: "Organic Dairy & Probiotic Drinks", pct: 16, note: "Antibiotic-free milk, Greek yogurt, and kombucha" }
    ],
    unitMetric: "Contribution margin after digital customer acquisition costs (CAC) and marketplace cuts sits at 8% to 14% unless offline modern trade distribution is unlocked.",
    sourceName: "FSSAI & Industry Research",
    sourceUrl: "https://fssai.gov.in/",
    sourceDetail: "FSSAI Brand Registrations & Consumer Goods Market Analysis",
    tags: ["d2c", "clean label", "food", "nutrition", "protein", "consumer", "organic"]
  },
  {
    id: "online-food-delivery",
    title: "Online Restaurant Food Delivery GMV",
    category: "Consumer & Retail",
    geography: "India",
    sizeInr: "₹44,000 Cr",
    sizeUsd: "$5.3B",
    period: "FY24-25 Run-Rate",
    growthRate: "22.0% YoY",
    growthType: "moderate",
    isLargestSpend: false,
    isFastestGrowing: false,
    oneLiner: "Gross order value of meals ordered from restaurants via mobile delivery apps.",
    breakdown: [
      { label: "Zomato", pct: 56, note: "Higher order frequency in metro clusters" },
      { label: "Swiggy", pct: 44, note: "Bundled alongside Swiggy One membership benefits" }
    ],
    unitMetric: "Platform take rates average 23% to 25% of gross order value across restaurant commissions, customer platform fees, and delivery charges.",
    sourceName: "Zomato & Swiggy Public Reports",
    sourceUrl: "https://bseindia.com/",
    sourceDetail: "Zomato Quarterly Financial Results & Swiggy Prospectus",
    tags: ["food delivery", "zomato", "swiggy", "restaurants", "consumer", "internet"]
  },
  {
    id: "pathology-diagnostics",
    title: "Medical Diagnostics & Pathology Market",
    category: "Healthcare & Pharma",
    geography: "India",
    sizeInr: "₹85,000 Cr",
    sizeUsd: "$10.2B",
    period: "FY24-25",
    growthRate: "12.0% YoY",
    growthType: "moderate",
    isLargestSpend: false,
    isFastestGrowing: false,
    oneLiner: "Clinical testing spend across blood pathology, biochemistry, ultrasound, CT scans, and MRI imaging.",
    breakdown: [
      { label: "Unorganized Standalone Local Labs", pct: 48, note: "Single-doctor labs and nursing home collections" },
      { label: "Hospital-Attached In-House Laboratories", pct: 34, note: "Testing for admitted inpatients and emergency cases" },
      { label: "Organized National Chains (Dr Lal, Metropolis, Thyrocare)", pct: 18, note: "Hub-and-spoke reference laboratories" }
    ],
    unitMetric: "Pathology tests account for ~58% of diagnostic volume, while radiology (X-ray, CT, MRI) makes up ~42% of spending.",
    sourceName: "NATHEALTH & Company Disclosures",
    sourceUrl: "https://www.nathealthindia.org/",
    sourceDetail: "NATHEALTH Healthcare Industry Whitepaper & Dr Lal PathLabs Annual Reports",
    tags: ["diagnostics", "pathology", "radiology", "healthcare", "labs", "dr lal"]
  },
  {
    id: "domestic-commercial-aviation",
    title: "Domestic Commercial Aviation Passenger Revenue",
    category: "Logistics & Infra",
    geography: "India",
    sizeInr: "₹1.15 Lakh Cr",
    sizeUsd: "$13.8B",
    period: "FY24-25 (~16.5 Cr passengers)",
    growthRate: "14.0% YoY",
    growthType: "moderate",
    isLargestSpend: true,
    isFastestGrowing: false,
    oneLiner: "Total passenger ticket revenues and ancillary fees collected across domestic scheduled airlines.",
    breakdown: [
      { label: "IndiGo (InterGlobe Aviation)", pct: 61, note: "Single-fleet low-cost engine with over 380 active aircraft" },
      { label: "Air India Group (Air India, Vistara, AI Express)", pct: 28, note: "Tata consolidation across full-service and low-cost" },
      { label: "Other Airlines (Akasa, SpiceJet)", pct: 11, note: "Regional routes and challenger fleets" }
    ],
    unitMetric: "Aviation turbine fuel (ATF) represents 40% to 45% of total airline operating expenses in India due to high state VAT levies.",
    sourceName: "Directorate General of Civil Aviation (DGCA)",
    sourceUrl: "https://www.dgca.gov.in/",
    sourceDetail: "DGCA Monthly Domestic Passenger Traffic Data",
    tags: ["aviation", "airlines", "indigo", "air india", "transport", "travel"]
  }
];

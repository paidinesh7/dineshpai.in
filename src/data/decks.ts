export interface Deck {
  slug: string;
  title: string;
  subtitle: string;
  category: string;
  /** Month and year, e.g. "December 2026" */
  date: string;
  slides: number;
  source: string;
  metrics: { label: string; value: string }[];
}

export const decks: Deck[] = [
  {
    slug: 'ev-bus-market-india',
    title: 'Electric Buses in India: Market Sizing, Who Makes Money & Where We Can Win',
    subtitle: 'Delhi went 51% electric in new bus registrations since 2022 while the rest of India sits below 12%. Sizing a 50% fleet transition over the next 5 years (~25,000 buses/yr, ₹1 Lakh Cr spend), breaking down who captures value (China vs. India), and highlighting the two most defensible domestic opportunities.',
    category: 'Trade & Industry',
    date: 'December 2026',
    slides: 5,
    source: 'Vahan Dashboard · Economic Times · FAME-II / PM-eBus Sewa',
    metrics: [
      { label: 'Delhi E-Bus Share', value: '51.0% (Rest <12%)' },
      { label: '5-Year Capital Spend', value: '₹1 Lakh Crore' },
      { label: 'Cell Import Exposure', value: '40% to 45% (China)' }
    ]
  },
  {
    slug: 'state-of-indian-fintech-2027',
    title: 'Indian Financial Services in Numbers (2023 to 2027)',
    subtitle: 'Checking the numbers three years after my September 2023 post: 25.47 billion monthly UPI payments, ₹82.6L Cr in mutual funds, ₹3.82L Cr in Account Aggregator loans, and what happened after RBI and SEBI tightened the rules on unsecured loans and F&O.',
    category: 'Banking & Credit',
    date: 'December 2026',
    slides: 6,
    source: 'NPCI · AMFI · SEBI · RBI FSR · Sahamati · IRDAI',
    metrics: [
      { label: 'UPI Monthly Volume', value: '25.47 Bn (+155%)' },
      { label: 'Monthly SIP Inflow', value: '₹32,490 Cr (2.1x)' },
      { label: 'AA Credit (FY26)', value: '₹3.82L Cr (3.68 Cr Loans)' }
    ]
  },
  {
    slug: 'vc-fund-asymmetry',
    title: 'The ₹500 Cr Venture Fund vs. Your Only Company',
    subtitle: 'Why venture capital funds push founders for high burn, how guaranteed management fees cushion the fund, and why a business making ₹25 Cr in real profit is worth 25x earnings in public markets.',
    category: 'Venture & Startups',
    date: 'November 2026',
    slides: 1,
    source: 'Venture Capital Fund LPAs · Public Market Multiples',
    metrics: [
      { label: 'VC Portfolio Bets', value: '30 Bets (25 Can Fail)' },
      { label: 'VC Fee Cushion', value: '₹10 Cr/Yr (~₹65 Cr Total)' },
      { label: 'Public Market Multiple', value: '25x Real Earnings' }
    ]
  },
  {
    slug: 'us-elections-india-markets',
    title: 'What Happens to the Indian Stock Market When Power Shifts in the US?',
    subtitle: 'Nifty 50 returns in the first 1 month and the next 12 months after every US election flip since 1994 (Presidential and Midterm shifts), showing why US elections cause 1-month noise while Indian markets follow local growth.',
    category: 'Markets & Flows',
    date: 'November 2026',
    slides: 1,
    source: 'NSE Nifty 50 Index History (1994-2024)',
    metrics: [
      { label: 'First 1 Month Avg', value: '-0.1% (Noise)' },
      { label: 'Next 12 Months Avg', value: '+13.9% Return' },
      { label: 'Positive 12M Cycles', value: '6 of 10 Elections' }
    ]
  },
  {
    slug: 'global-imports-india',
    title: 'The World’s Top 10 Imports Total $7.28 Trillion; 55% Are Built in Factories',
    subtitle: 'Ranked #1 to #10 by annual global merchandise import value, separating the $4.03T factory-built pool (microchips, cars, medicines, auto parts, phones, computers) from $3.25T in mined and pumped commodities, alongside India’s 1.5% factory export share.',
    category: 'Trade & Industry',
    date: 'November 2026',
    slides: 1,
    source: 'UN Comtrade · WTO · DGCIS India',
    metrics: [
      { label: 'Top 10 Global Imports', value: '$7.28 Trillion' },
      { label: 'Factory-Built Pool (6/10)', value: '$4.03T (55.3%)' },
      { label: 'India Factory Share', value: '1.5% ($61.3B)' }
    ]
  },
  {
    slug: 'indian-it-revenue',
    title: 'Where Do India’s Top 6 IT Companies Get Their Revenue? (FY26)',
    subtitle: 'Industry and geographic revenue concentration across TCS, Infosys, HCLTech, Wipro, Tech Mahindra, and LTIMindtree, comparing BFSI vs. Telecom & ER&D exposure and US vs. Europe & RoW dependence.',
    category: 'IPOs & Corporate',
    date: 'October 2026',
    slides: 2,
    source: 'Company FY26 Annual & Segment Disclosures',
    metrics: [
      { label: 'Top 6 FY26 Revenue', value: '₹7.67 Lakh Cr' },
      { label: 'BFSI Share (Most Peers)', value: '28% to 35%' },
      { label: 'US Revenue Share', value: '49% to 73%' }
    ]
  },
  {
    slug: 'fii-dii-ownership',
    title: 'Who Owns the Indian Stock Market (2000 to 2026)',
    subtitle: 'How domestic institutions overtook foreign investors for the first time in 25 years, and why monthly SIP inflows changed how the market absorbs global sell-offs.',
    category: 'Markets & Flows',
    date: 'October 2026',
    slides: 5,
    source: 'NSE Ownership Tracker · AMFI · SEBI',
    metrics: [
      { label: 'DII Share (2026)', value: '19.2%' },
      { label: 'FII Share (2026)', value: '16.1%' },
      { label: 'Monthly SIP Inflow', value: '₹32,000+ Cr' }
    ]
  },
  {
    slug: 'foreign-bank-nbfc-deals',
    title: 'Why Foreign Investors Put ₹1.81 Lakh Cr Into Indian Banks & NBFCs',
    subtitle: 'Nine landmark deals across private banks and NBFCs in 2025-2026: from SMBC (Yes Bank), Emirates NBD (RBL), and MUFG (Shriram) to the IDBI Bank privatisation process.',
    category: 'Banking & Credit',
    date: 'October 2026',
    slides: 5,
    source: 'RBI · SEBI Filings · Exchange Disclosures',
    metrics: [
      { label: 'Total Foreign Capital', value: '₹1.81L Cr' },
      { label: 'Deals in 14 Months', value: '9 Deals' },
      { label: 'System Gross NPA', value: '2.4% (15Y Low)' }
    ]
  },
  {
    slug: 'yes-bank-at1-bonds',
    title: 'Yes Bank’s ₹8,415 Cr AT1 Bond Case: And What Changed',
    subtitle: 'What Additional Tier-1 bonds are, why ₹8,415 Cr was written down to zero before equity in March 2020, why the Supreme Court cancelled that write-off in October 2026, and how SEBI closed the retail mis-selling loop.',
    category: 'Banking & Credit',
    date: 'October 2026',
    slides: 5,
    source: 'Supreme Court Judgment · RBI Basel III · SEBI',
    metrics: [
      { label: 'AT1 Written Down', value: '₹8,415 Cr' },
      { label: 'Min Ticket Size Now', value: '₹1 Crore' },
      { label: 'Equity Kept Alive', value: '₹10,000 Cr' }
    ]
  },
  {
    slug: 'nifty-corrections',
    title: '25 Years of Nifty Corrections & What Leads Recoveries (2000 to 2026)',
    subtitle: 'Every major Nifty 50 drawdown since 2000, separating systemic solvency crashes from slow valuation resets, P/E floors (~18.5x), and why new sectors lead every recovery.',
    category: 'Markets & Flows',
    date: 'October 2026',
    slides: 5,
    source: 'NSE Historical Index Archive · RBI',
    metrics: [
      { label: 'Valuation Reset Floor', value: '18x to 19x P/E' },
      { label: 'Median 1Y Rebound', value: '+30.2%' },
      { label: 'Median 3Y CAGR', value: '+20.2% / yr' }
    ]
  },
  {
    slug: 'capital-gains-stt',
    title: '20 Years of Stock Market Taxes in India: Capital Gains & STT',
    subtitle: 'How India went from replacing LTCG with STT in October 2004 (0% LTCG) to collecting ₹63,670 Cr in yearly STT alongside 12.5% LTCG and 20% STCG across 13.5 Crore investors.',
    category: 'Policy & Tax',
    date: 'October 2026',
    slides: 8,
    source: 'Union Budget Receipt Docs · NSE Market Pulse',
    metrics: [
      { label: 'Yearly STT (FY26 RE)', value: '₹63,670 Cr' },
      { label: 'Unique NSE Investors', value: '13.52 Cr' },
      { label: 'LTCG Rate (2004 → 26)', value: '0% → 12.5%' }
    ]
  },
  {
    slug: 'jio-platforms-drhp',
    title: 'Inside the Jio Platforms IPO: SEBI DRHP Breakdown',
    subtitle: 'Key numbers from Jio Platforms’ June 2026 SEBI DRHP: ₹30,049 Cr FY26 net profit, 100% fresh issue (~₹37,700 Cr with zero OFS from Meta, Google, or PE funds), and ₹27,500 Cr telecom debt paydown.',
    category: 'IPOs & Corporate',
    date: 'September 2026',
    slides: 7,
    source: 'Jio Platforms SEBI DRHP · Telecom Filings',
    metrics: [
      { label: 'FY26 Net Profit', value: '₹30,049 Cr' },
      { label: 'Offer For Sale (OFS)', value: 'Zero (100% Fresh)' },
      { label: 'Debt Repayment', value: '₹27,500 Cr' }
    ]
  }
];

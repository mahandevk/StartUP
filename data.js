const STARTUPS = [
      {
        id: 'nebulai',
        name: 'SmartLock',
        logo: 'S',
        category: 'SmartTeach',
        tagline: 'Keyless smart locks with instant access control and bank-grade security.',
        image: 'locks-plus-mobile.png',
        gradient: 'from-indigo-600 via-violet-600 to-purple-700',
        raised: 842500,
        goal: 1000000,
        cardGoal: 10000000,
        cardGoalText: '$10M',
        investors: 10,
        minInvest: 100,
        valuationCap: 18000000,
        instrument: 'Crowd SAFE',
        daysLeft: 14,
        overview: 'SmartLock turns messy internal SOPs into reliable multi-step AI agents that reconcile invoices, triage support tickets, and update CRMs automatically.',
        highlights: ['310% YoY revenue growth', '145 paying B2B customers', '98.4% net dollar retention'],
        financials: { arr: '$1.4M', margin: '82%', runway: '22 months', burn: '$95K/mo' },
        team: [
          { name: 'Maya Chen', role: 'CEO & Co-Founder', bio: 'Ex-Stripe ML Lead, Stanford CS.' },
          { name: 'David Park', role: 'CTO & Co-Founder', bio: 'Former Staff Engineer at Databricks.' }
        ],
        updates: [
          { date: 'Dec 2026', title: 'Enterprise Tier Launched', text: 'Signed 4 Fortune 1000 pilot contracts this quarter.' },
          { date: 'Oct 2026', title: 'SOC 2 Type II Certified', text: 'Passed full independent security audit with zero exceptions.' }
        ]
      },
      {
        id: 'solarisgrid',
        name: 'Liquitex',
        logo: 'L',
        image: '1_ce7ec5d4-73b9-469c-a38f-a8d2f608a322.webp',
        category: 'SmartTech',
        tagline: 'Transform your space effortlessly with rich, long-lasting color that glides on smoothly and delivers a flawless finish every time.',
        gradient: 'from-emerald-600 via-teal-600 to-cyan-700',
        raised: 615000,
        goal: 750000,
        cardGoal: 1000000,
        cardGoalText: '$1M',
        investors: 10,
        minInvest: 150,
        valuationCap: 14000000,
        instrument: 'Crowd SAFE',
        daysLeft: 21,
        overview: 'Liquitex formulates artist-grade paints with rich, pigment-dense color and smooth, reliable consistency, helping painters achieve precise, lasting finishes from canvas to wall.',
        highlights: ['2,400+ units deployed across 3 cities', 'Hardware payback in 2.8 years', 'Utility partnerships signed'],
        financials: { arr: '$980K', margin: '44%', runway: '18 months', burn: '$110K/mo' },
        team: [
          { name: 'Liam Brooks', role: 'CEO & Founder', bio: 'Former Tesla Energy Systems Architect.' },
          { name: 'Priya Nair', role: 'COO', bio: 'Scaled residential solar installs across California.' }
        ],
        updates: [
          { date: 'Nov 2026', title: 'Grid Partner Expansion', text: 'Approved for automated demand-response payouts in two new states.' }
        ]
      },
      {
        id: 'ledgerflow',
        name: 'LedgerFlow',
        logo: 'L',
        category: 'Artificial Intelligence',
        tagline: 'Instant cross-border treasury and invoicing for remote agencies.',
        gradient: 'from-blue-600 via-sky-600 to-indigo-700',
        raised: 490000,
        goal: 600000,
        cardGoal: 1000000,
        cardGoalText: '$1M',
        investors: 8,
        minInvest: 100,
        valuationCap: 12000000,
        instrument: 'Crowd SAFE',
        daysLeft: 9,
        overview: 'LedgerFlow eliminates slow wire transfers and hidden FX spreads, allowing creative and software agencies to pay global contractors in seconds.',
        highlights: ['$48M annualized payment volume', 'Supported in 38 currencies', 'Zero compliance incidents'],
        financials: { arr: '$760K', margin: '76%', runway: '20 months', burn: '$72K/mo' },
        team: [
          { name: 'Sofia Morales', role: 'CEO & Co-Founder', bio: 'Ex-Wise Product Director.' },
          { name: 'Ethan Wright', role: 'CTO & Co-Founder', bio: 'Built real-time FX settlement rails at Revolut.' }
        ],
        updates: [
          { date: 'Dec 2026', title: 'APAC Corridors Live', text: 'Added instant local payouts to Philippines, Singapore, and Japan.' }
        ]
      },
      {
        id: 'pulsebio',
        name: 'PulseBio',
        logo: 'P',
        category: 'HealthTech',
        tagline: 'At-home continuous biomarker patch for early metabolic insights.',
        gradient: 'from-rose-600 via-pink-600 to-fuchsia-700',
        raised: 1120000,
        goal: 10000000,
        cardGoal: 10000000,
        cardGoalText: '$10M',
        investors: 5,
        minInvest: 250,
        valuationCap: 25000000,
        instrument: 'Series Seed Equity',
        daysLeft: 30,
        overview: 'PulseBio replaces painful finger-pricks with a painless weekly skin patch that streams real-time metabolic and hydration data to your phone.',
        highlights: ['3 pending medical patents', '12,000+ waitlist subscribers', 'Clinical pilot completed with 96% accuracy'],
        financials: { arr: '$520K', margin: '61%', runway: '24 months', burn: '$140K/mo' },
        team: [
          { name: 'Dr. Hana Sato', role: 'CEO & Co-Founder', bio: 'PhD Bioengineering, MIT.' },
          { name: 'Marcus Reed', role: 'VP Hardware', bio: 'Ex-Apple Watch Sensor Lead.' }
        ],
        updates: [
          { date: 'Nov 2026', title: 'Manufacturing Locked In', text: 'Secured automated assembly line for first 50,000 patches.' }
        ]
      },
      {
        id: 'orbitalcargo',
        name: 'OrbitalCargo',
        logo: 'O',
        category: 'Space',
        tagline: 'Modular nanosatellite buses built and delivered in 6 weeks.',
        gradient: 'from-slate-800 via-indigo-900 to-blue-900',
        raised: 380000,
        goal: 1000000,
        cardGoal: 1000000,
        cardGoalText: '$1M',
        investors: 6,
        minInvest: 200,
        valuationCap: 20000000,
        instrument: 'Crowd SAFE',
        daysLeft: 42,
        overview: 'OrbitalCargo standardizes satellite avionics and power frames so climate and telecom teams can launch sensors into orbit at a fraction of legacy cost.',
        highlights: ['2 successful orbital missions', '$2.1M signed backlog', '70% faster integration time'],
        financials: { arr: '$640K', margin: '49%', runway: '16 months', burn: '$125K/mo' },
        team: [
          { name: 'Noah Bennett', role: 'CEO & Co-Founder', bio: 'Former Rocket Lab Propulsion Engineer.' },
          { name: 'Elena Novak', role: 'CTO & Co-Founder', bio: '10+ years in smallsat avionics.' }
        ],
        updates: [
          { date: 'Dec 2026', title: 'Flight Heritage Milestone', text: 'Unit #2 surpassed 180 consecutive days of nominal orbit.' }
        ]
      },
      {
        id: 'cartpilot',
        name: 'CartPilot',
        logo: 'C',
        category: 'Commerce',
        tagline: 'One-click AR try-on and fit prediction for independent fashion brands.',
        gradient: 'from-amber-500 via-orange-600 to-rose-600',
        raised: 295000,
        goal: 500000,
        cardGoal: 1000000,
        cardGoalText: '$1M',
        investors: 8,
        minInvest: 100,
        valuationCap: 9000000,
        instrument: 'Crowd SAFE',
        daysLeft: 18,
        overview: 'CartPilot plugs into Shopify in 5 minutes to reduce apparel return rates by 29% using smartphone camera sizing and realistic AR previews.',
        highlights: ['620 active Shopify stores', '29% avg. return reduction', '$18K/mo new MRR added'],
        financials: { arr: '$410K', margin: '85%', runway: '19 months', burn: '$48K/mo' },
        team: [
          { name: 'Chloe Laurent', role: 'CEO & Co-Founder', bio: 'Ex-Farfetch Growth Lead.' },
          { name: 'Lucas Silva', role: 'CTO & Co-Founder', bio: 'Computer vision specialist.' }
        ],
        updates: [
          { date: 'Nov 2026', title: 'Shopify App Store Featured', text: 'Named a Top Rising Merchant Tool for Q4.' }
        ]
      }
    ];

const CATEGORIES = ['All', 'SmartTech', 'Artificial Intelligence', 'HealthTech', 'Space', 'Commerce'];
const INITIAL_WALLET = 25000;
const STATE_KEY = 'supState';

const fmt = (n) => '$' + Math.round(n).toLocaleString('en-US');


function loadState() {
  try {
    return JSON.parse(localStorage.getItem(STATE_KEY) || '{}');
  } catch {
    return {};
  }
}

function saveState() {
  localStorage.setItem(STATE_KEY, JSON.stringify({
    wallet,
    portfolio,
    raisedDelta,
    investorDelta,
    investorName
  }));
}

function restoreState() {
  const saved = loadState();
  wallet = typeof saved.wallet === 'number' ? saved.wallet : INITIAL_WALLET;
  portfolio = saved.portfolio || {};
  raisedDelta = saved.raisedDelta || {};
  investorDelta = saved.investorDelta || {};
  investorName = saved.investorName || '';
  STARTUPS.forEach(s => {
    s.raised += raisedDelta[s.id] || 0;
    s.investors += investorDelta[s.id] || 0;
  });
}

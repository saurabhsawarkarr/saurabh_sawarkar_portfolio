/**
 * Saurabh Sawarkar · Product Manager Portfolio
 * Product Decision Modals, Case Study Tabs, Theme Toggle & Quick Connect
 */

document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initMobileNav();
  initCaseStudyModal();
  initTeardownTabs();
  initBeyondInteractions();
  initCopyEmail();
});

/* ===================================================================
   1. Shipped Products Data (Plain English + Clear Decisions & Trade-offs)
   =================================================================== */
const SHIPPED_CASES = {
  value_investing: {
    category: 'FLAGSHIP PRODUCT · EDTECH & AI',
    title: 'Value Investing Program & AI Course Assistant',
    subtitle: 'Scaling a flagship finance program 5× by fixing learner confidence, employer credibility, and mentor bottlenecks.',
    role: 'Product Growth Specialist',
    company: 'FinnovationZ · Hyderabad',
    timeline: 'Nov 2023 – Present',
    assumed: 'More ads and mentor hours will push past 300 students',
    real: 'Students were dropping off at module 3, not at the start of the course',
    kpis: [
      { value: '5×', label: '300 → 1,500+ learners' },
      { value: '~200%', label: 'Sales growth via BSE' },
      { value: '−15%', label: 'Weekly drop-off' },
      { value: '−30%', label: 'AI assistant target' }
    ],
    problemHeading: 'The Real Problem',
    problem: 'FinnovationZ\'s Value Investing program was capped at 300 students per batch. Live-only delivery overloaded instructors and students quit when valuation assignments got complex.',
    discoveryIntro: 'Three signals confirmed the real bottleneck:',
    discovery: [
      'Drop-off data pinpointed module 3 as the exact exit point, not the start of the course',
      'Support chat audits showed 80% of mentor queries were already answered inside course videos',
      'Buyer interviews revealed private certificates were not recognised by employers'
    ],
    decisionsHeading: 'What I Built',
    decisions: [
      {
        title: 'Hybrid batches with weekly milestones and Indian case studies',
        why: 'Combining recorded lessons with weekly live check-ins allowed 5x batch growth without 5x instructor hours.',
        tradeoff: 'Slightly less personal than small live classes. But live-only delivery was the hard ceiling keeping batches at 300 students.'
      },
      {
        title: 'A/B tested 3 support models before committing',
        why: 'Tested doubts-only, assignments-only, and combined formats across batches. Combined format won on completion numbers.',
        tradeoff: 'Combined model required more weekly tracking. Doubts-only did not build practice habits and assignments-only left stuck students behind.'
      },
      {
        title: 'BSE Institute co-certification',
        why: 'Buyer interviews showed employer trust was blocking conversions. Negotiated and closed a formal MOU with BSE Institute Ltd.',
        tradeoff: 'Required syllabus alignment with BSE standards. Outcome: unlocked ~200% sales growth.'
      },
      {
        title: 'Course-only RAG AI assistant',
        why: 'Turning course videos and notes into a searchable knowledge base. Core rule: if the answer is not in the course, it says "I don\'t know."',
        tradeoff: 'Fewer out-of-syllabus answers at launch. In finance education, one wrong answer breaks trust permanently.'
      }
    ],
    extraNote: {
      heading: 'Why That AI Rule Matters',
      text: 'In finance, a confident wrong answer is worse than no answer. We designed around that risk from the start.'
    },
    outcomes: [
      'Scaled active learners 5×, growing cohorts from 300 to 1,500+ students.',
      'Closed the BSE Institute Ltd co-certification MOU, fixing the employer-trust gap and unlocking ~200% sales growth.',
      'Cut weekly learner drop-offs by 15% with hybrid batches and Module 3 weekly milestones.',
      'Built the course-only RAG AI assistant targeting a 30% reduction in repeat mentor doubts.'
    ],
    learned: [
      'The biggest learning was that the real constraint was inside the product, not outside it. More ads would have brought more students to the same drop-off point.',
      'Addressing it required more than one solution: changes to the learning format, an institutional partnership and a new approach to student support.',
      'It reinforced the importance of understanding the actual constraint before deciding what to build or change.'
    ],
    links: []
  },

  konvyo: {
    category: 'B2B SaaS · Pre-Launch MVP',
    title: 'Konvyo — One Platform to Manage Business Communication',
    subtitle: 'Helping Indian businesses and marketing agencies manage customer messages, marketing campaigns, chatbots, voice calls, and WhatsApp orders from one place—with prepaid wallets and white-label reseller accounts.',
    role: 'Product & Systems Architect',
    company: 'Multi-Tenant B2B SaaS · Omni-Channel & Reseller Platform',
    timeline: 'Pre-Launch MVP (Workflows & Architecture Complete)',
    assumed: 'Indian businesses and agencies just need a simple WhatsApp broadcast tool with one flat wallet.',
    real: 'Businesses lose customer context across 5 disconnected tools—while agencies need to resell under their own brand without risking client chat privacy or messy billing math.',
    kpis: [
      { value: '4', label: 'Communication Channels' },
      { value: '4', label: 'Prepaid Wallets' },
      { value: '23', label: 'Automation Steps' },
      { value: 'Pre-Launch', label: 'MVP Workflows Built' }
    ],
    problemHeading: '01 · The Business Problem',
    problem: 'Indian small businesses and marketing agencies typically stitch together separate tools for WhatsApp campaigns, SMS/RCS alerts, chatbots, voice calls, and billing. Customer context gets lost between tools, orders drop between replies and payment links, and agencies cannot resell communication under their own brand without risking client privacy or billing disputes.',
    discoveryIntro: 'Looking at how both Indian SMBs and marketing agencies actually work surfaced three core needs:',
    discovery: [
      'Teams needed WhatsApp, SMS, RCS, voice, chatbots, and chat-to-order payments in one shared inbox instead of juggling five dashboards.',
      'Agencies wanted to offer the tool under their own domain and manage client wallets, but clients would never trust an agency that could read their private customer conversations.',
      'Per-message pricing runs in fractions of a rupee across channels, so billing had to be exact down to tiny micro-units and refund failed sends automatically.'
    ],
    capabilitiesHeading: '02 · Core Product Capabilities',
    capabilities: [
      {
        title: 'All Customer Messages in One Place',
        desc: 'Manage WhatsApp, SMS, RCS, and voice conversations through one shared team inbox where staff can assign chats, track status, and reply with full history.'
      },
      {
        title: 'Chatbots & Workflow Automation',
        desc: 'Build 23-step customer journeys visually, connect AI answers grounded in business docs, support Indian languages, and hand off to humans whenever automation stalls.'
      },
      {
        title: 'In-Chat Shopping & Orders',
        desc: 'Let customers browse product catalogs, place WhatsApp orders, confirm delivery details, and complete payment links without leaving the chat.'
      },
      {
        title: 'Prepaid Wallets & Agency Reselling',
        desc: 'Track spend across four separate channel wallets with automatic failed-send refunds, while agencies run white-label accounts for their clients.'
      }
    ],
    decisionsHeading: '03 · Product Decisions & Trade-Offs',
    decisions: [
      {
        title: 'Keep four separate prepaid wallets instead of one shared balance, using exact micro-rupee math',
        why: 'Rates across WhatsApp, SMS, RCS, and Voice differ widely and often include fractions of a rupee plus tax. Standard decimal math creates tiny rounding errors that add up over thousands of messages—either costing margin or overcharging clients. Separate wallets also let businesses control spend per channel and receive automatic refunds when messages fail.',
        tradeoff: 'Businesses have to manage or move funds across four balances instead of one simple pool—trading a bit of wallet setup for clear channel-wise spend control and zero billing drift.'
      },
      {
        title: 'Let agencies manage client billing and branding, while blocking access to private client chats',
        why: 'Agencies want to run the platform under their own domain, onboard sub-resellers, and top up client wallets. At the same time, businesses will not adopt an agency-branded tool if the agency can read their customer chats, leads, or phone lists. Separating billing controls from conversation data makes white-labeling safe for both sides.',
        tradeoff: 'When a client hits a messaging issue, the agency cannot open that client’s inbox screen to troubleshoot it directly—accepting extra support friction to protect customer privacy.'
      },
      {
        title: 'Save unfinished replies offline, but block sending until back online',
        why: 'Small business staff often reply from mobile phones on patchy networks. Saving drafts keeps them from losing work, while blocking offline sends ensures the platform checks live wallet funds and customer opt-out rules before spending money.',
        tradeoff: 'Teams cannot queue paid campaigns while offline and walk away, choosing spend safety and compliance over offline sending convenience.'
      },
      {
        title: 'Let businesses connect their own AI key and work in English, Hindi, or Marathi',
        why: 'Adding an extra markup on AI replies makes monthly software bills unpredictable for small businesses, and many local teams work faster in Hindi or Marathi than English. Plugging in their own AI key keeps pricing predictable while multilingual screens remove daily friction.',
        tradeoff: 'Businesses must set up and paste their own AI key during onboarding instead of getting instant plug-and-play AI out of the box.'
      }
    ],
    extraNote: {
      heading: 'Why Trust & Exact Billing Come First',
      text: 'Businesses leave communication tools when money disappears unexpectedly or customer data feels exposed. Every wallet rule and permission boundary in Konvyo was designed to protect client trust before adding more features.'
    },
    outcomesHeading: '04 · Product Status (Pre-Launch MVP)',
    outcomes: [
      'Completed end-to-end product workflows for omni-channel messaging, shared team inbox, 23-step automation, in-chat commerce, prepaid wallets, subscription plans, and white-label reseller accounts.',
      'Prepared as a pre-launch MVP ready for agency and SMB onboarding at app.konvyo.in.'
    ],
    learned: [
      'In multi-tenant SaaS, permissions and billing rules cannot be bolted on later. Deciding upfront who can see what—and how every fraction of a rupee is tracked—prevents painful redesigns.',
      'Solving real local workflows (separate channel budgets, Indian languages, and agency-client trust) matters far more to adoption than packing in extra settings.'
    ],
    links: [
      { label: 'Explore Konvyo ↗', url: 'https://app.konvyo.in/', primary: true }
    ]
  },

  queueflow: {
    category: 'B2B SaaS · Field-Piloted MVP',
    title: 'QueueFlow: Scan-to-Join QR Queue Tool',
    subtitle: 'Turning a mobile-app idea into a 3-tap QR web check-in piloted across 2 local walk-in shops.',
    role: 'Freelance Product Consultant (Research → MVP Launch)',
    company: 'Walk-in Local Business SaaS',
    timeline: 'June 2025 – Sept 2025',
    assumed: 'Clinics, salons, and gyms need a native mobile app with booking slots and loyalty points.',
    real: 'Visitors were reluctant to download another app just to join a queue, and busy front-desk staff needed software they could run without lengthy training.',
    kpis: [
      { value: '200+', label: 'Daily pilot check-ins' },
      { value: '+38%', label: 'Faster queue handling' },
      { value: '−28%', label: 'Walk-in drop-offs' },
      { value: '< 10 min', label: 'Shop onboarding time' }
    ],
    problemHeading: 'The Real Problem',
    problem: 'Local walk-in businesses like clinics, salons, and gyms had crowded waiting areas and frustrated visitors leaving early. The initial assumption was to build a native mobile app for booking slots and loyalty.',
    discoveryIntro: '15+ user interviews at waiting rooms uncovered the real friction:',
    discovery: [
      'Walk-in visitors visiting a clinic or salon once refused to download an app, create an account, and wait for an OTP just to take a token.',
      'Front-desk staff abandoned complex tools during rush hours and needed quick handling for no-shows, duplicate QR scans, and manually adding older walk-in customers.'
    ],
    decisionsHeading: 'What I Built',
    decisions: [
      {
        title: 'Killed the mobile app and built a 3-tap QR web check-in (Scan → Join → Wait)',
        why: 'Removing app downloads cleared the biggest adoption barrier for one-time visitors and kept shop onboarding under 10 minutes.',
        tradeoff: 'Gave up native push notifications, but getting a visitor into the queue in 10 seconds mattered far more than app-store features.'
      },
      {
        title: 'Built a simple desk screen around real walk-in, duplicate-scan, and no-show handling',
        why: 'Created focused role views for Shop Owners, Staff, and Customers covering walk-ins, duplicate scans, and no-shows without lengthy staff training.',
        tradeoff: 'Deliberately removed loyalty points and complex dashboards so shops could onboard in under 10 minutes and run it on day one.'
      },
      {
        title: 'Piloted live in 2 real shops before adding extra features',
        why: 'Testing in active waiting rooms surfaced real queue bottlenecks immediately instead of guessing in meetings.',
        tradeoff: 'Started narrow across 2 pilot locations, validating real metrics (+38% faster queues, −28% drop-offs) before expanding scope.'
      }
    ],
    extraNote: {
      heading: 'Why Removing Steps Won',
      text: 'For one-time walk-in visitors, a 10-second browser check-in always beats a feature-rich app. Removing steps drove adoption on both sides of the counter.'
    },
    outcomes: [
      'Took QueueFlow from 15+ user interviews to a working SaaS MVP piloted across 2 locations.',
      'Reached 200+ daily check-ins during live pilot testing across 2 business locations.',
      'Improved queue handling speed by 38% and cut walk-in customer drop-offs by 28% with under-10-minute shop onboarding.'
    ],
    learned: [
      'Users know the friction even when they cannot name the solution. Watching waiting rooms disproved the native app assumption immediately.',
      'Scoping out loyalty and customization kept the front-desk workflow simple enough to survive real rush-hour pressure.'
    ],
    links: []
  },

  investor_diary: {
    category: '0→1 PRODUCT · PHYSICAL PRODUCT',
    title: 'Investor Diary: Physical Investment System',
    subtitle: 'Proving why retail investors pay for a structured physical system in a digital-first world.',
    role: 'Product Growth Specialist',
    company: 'FinnovationZ · Hyderabad',
    timeline: '2024 – 2025',
    assumed: 'Build a digital portfolio tracker or mobile app',
    real: 'Buying logic and mistakes were scattered across screenshots and spreadsheets. Investors needed a calm pause away from 1-click apps',
    kpis: [
      { value: '3,000+', label: 'Units sold' },
      { value: '60%', label: 'Decision clarity' },
      { value: '30+', label: 'Investor interviews' },
      { value: '3 versions', label: '20+ prototype tests' }
    ],
    problemHeading: 'The Real Problem',
    problem: 'Retail investors kept buying logic, investment theses, and past mistakes scattered across rough notebooks, phone screenshots, and spreadsheets. Broker apps tracked prices and P&L, but stored zero context on why a stock was bought, leading to impulsive buys, panic exits during dips, and repeated mistakes.',
    discoveryIntro: 'Research and prototyping tested our riskiest assumption:',
    discovery: [
      'Conducted 30+ 1-on-1 investor interviews around one core question: why would someone use a physical product in a digital-first world?',
      'Found that 1-click broker apps optimize for speed and live ticker noise, whereas writing by hand forces a calm pause to think and learn from past decisions.',
      'Tested paper prototypes across 3 iterative versions with 20+ investors to match real pre-buy analysis, thesis documentation, and post-trade review workflows.'
    ],
    decisionsHeading: 'What I Built',
    decisions: [
      {
        title: 'Chose a 100% physical journaling system over a mobile app for version 1',
        why: 'Investors already had broker apps and spreadsheets for live prices and math. What they lacked was a calm, distraction-free space away from push alerts to document and review investment decisions.',
        tradeoff: 'Required managing paper specs, print vendors, and physical inventory instead of shipping software, but eliminated screen noise and opened a new revenue line.'
      },
      {
        title: 'Designed a structured journaling system beyond simple trade logging',
        why: 'Blank notebooks get abandoned because users do not know what to write. Built a 10-module workflow covering pre-buy analysis, 2-page stock thesis documentation (90 stocks), post-trade reviews, a Master Index, and a Dear Family vault.',
        tradeoff: 'Capped capacity at 90 stocks and left out automated calculations as intentional friction so investors document and review decisions carefully instead of hoarding 500 tickers.'
      },
      {
        title: 'Iterated across 3 paper prototypes for real desk ergonomics before print tooling',
        why: 'Testing with 20+ investors caught cramped single-page layouts, ink bleed on thin paper, and books snapping shut next to a laptop. Locked A4 size, 100 GSM paper, and twin-loop flat-desk spiral binding.',
        tradeoff: 'Higher unit print cost than 70 GSM glue-bound notebooks and less of a traditional gift-book look, accepted for everyday flat-desk usability.'
      },
      {
        title: 'Launched controlled initial batches before scaling to 3,000+ units',
        why: 'Shipped limited early batches and folded real buyer feedback into subsequent print runs instead of risking capital on a large upfront inventory.',
        tradeoff: 'Higher per-copy printing cost on initial batches, accepted to keep financial risk low on a brand-new physical product.'
      }
    ],
    extraNote: {
      heading: 'Why Physical Friction Was the Feature',
      text: 'Broker apps optimize for frictionless speed. The diary deliberately slows investors down, creating a permanent record of why they bought so market dips don’t trigger panic.'
    },
    outcomes: [
      'Scaled to 3,000+ physical units sold across initial and repeat batches, creating a new consumer revenue line for FinnovationZ.',
      '60% of surveyed users reported improved decision clarity, helping them document investment logic and consistently review past decisions.',
      'Validated layout, checklists, and desk ergonomics across 30+ investor interviews, 20+ prototype tests, and 3 physical versions.'
    ],
    learned: [
      'Good products start by observing real behaviour, not defaulting to software. Investors did not need another tracker app. They needed a structured space to pause and think.',
      'Testing 3 physical paper versions with 20+ investors before locking manufacturing plates caught space and desk-ergonomics flaws early, avoiding costly print rework.',
      'Starting with controlled initial batches let real buyer feedback shape subsequent versions while scaling safely to 3,000+ units.'
    ],
    links: []
  },

  fno_trading: {
    category: 'FinTech · Live Web App',
    title: 'FnO Trading Intelligence Platform',
    subtitle: 'Live NSE options scanner ranking 200+ stocks with a 0–100 Trade Quality Score and strategy backtesting.',
    role: 'Product Builder & Developer',
    company: 'Independent Live Web App',
    timeline: 'Live in Production',
    assumed: 'Active options traders want giant raw data tables and more chart indicators.',
    real: 'Checking 200+ stocks manually before the 3:30 PM close causes cognitive overload; traders need setups ranked #1–#200 in one view.',
    kpis: [
      { value: '200+ NSE', label: 'Live stocks tracked' },
      { value: '0–100', label: 'Trade Quality Score' },
      { value: 'Backtesting', label: 'Strategy testing & Excel export' },
      { value: 'Live App', label: 'fno-app-amol.web.app' }
    ],
    problemHeading: 'The Real Problem',
    problem: 'Checking option volume buildup, volatility, and support/resistance across 200+ NSE F&O stocks during the 3:00–3:30 PM pre-close window overwhelms retail traders.',
    discoveryIntro: 'Observing active F&O traders surfaced the core workflow gap:',
    discovery: [
      'Traders jumped across 5+ browser tabs (broker app, charts, NSE option chains, Excel) and still rushed into trades without checking risk levels.',
      'Combining ATM option-volume buildup with healthy 14-day ATR (~2.5% sweet spot) and dynamic S1/R1 pivot proximity narrows 200+ stocks down to a clear ranked shortlist.'
    ],
    decisionsHeading: 'What I Built',
    decisions: [
      {
        title: 'Combined 4 trading signals into one transparent 0–100 Trade Quality Score',
        why: 'Blends trend direction, 14-day ATR volatility, distance to S1/R1 key levels, and ATM option OI buildup so traders see ranked #1–#200 setups immediately.',
        tradeoff: 'A single score can feel like a black box, so clicking any stock opens the full two-sided option chain, PCR, and underlying factor numbers.'
      },
      {
        title: 'Added strategy backtesting with one-click Excel (.xlsx) export',
        why: 'Lets traders test trading rules on historical market data (win rate, profit factor, max drawdown) before risking real capital.',
        tradeoff: 'Added Firebase backend work to store and run historical candle checks, but verifiable past results build trader trust.'
      },
      {
        title: 'Shipped as a mobile-ready PWA (React 19 + Firebase + Dhan Market API)',
        why: 'Traders can install it directly on their phone home screen and updates ship daily without app-store review delays.',
        tradeoff: 'Uses browser auth instead of native Face ID, accepted for rapid iteration.'
      }
    ],
    extraNote: {
      heading: 'Why Score Transparency Matters',
      text: 'Traders never trust a black-box number with real capital. Showing the raw option chain and factor math one click underneath the score makes the ranking usable.'
    },
    outcomes: [
      'Live production web app tracking 200+ NSE F&O stocks in real time via Dhan Market APIs.',
      'Ships 5 integrated modules: Live Radar Scanner, 0–100 Rankings, Volatility & Key Levels, Two-Sided Option Chain, and Strategy Backtester with .xlsx export.'
    ],
    learned: [
      'Ranking and filtering beat raw data density under time pressure. One ordered shortlist saved traders from five-tab switching.',
      'In quantitative tools, explainability drives adoption—surfacing the raw option chain behind the score removed black-box skepticism.'
    ],
    links: [
      { label: 'Open Live App ↗', url: 'https://fno-app-amol.web.app/', primary: true }
    ]
  },

  bse_institute: {
    category: 'Business Partnership · FinnovationZ',
    title: 'BSE Institute Official Certificate Partnership',
    subtitle: 'Fixing learner trust objections by teaming up with a well-known market institution.',
    role: 'Growth & Partnerships Contributor',
    company: 'FinnovationZ · Hyderabad / Mumbai',
    timeline: 'Nov 2023 – May 2024',
    assumed: 'Selling more premium courses only needs better ad creatives and landing pages.',
    real: 'Buyers doubted whether employers would value a private online course certificate. Trust was the real blocker.',
    kpis: [
      { value: '~200%', label: 'Sales growth contribution' },
      { value: 'BSE Institute', label: 'Trusted brand partner' },
      { value: 'Joint Cert', label: 'Official co-branding' },
      { value: '₹10L+', label: 'Ad spend backed by trust' }
    ],
    problem: 'FinnovationZ had huge reach on YouTube and Google Search, but buyers hesitated on higher-priced courses because they weren’t sure a private certificate would carry weight on their resume.',
    discovery: [
      'Sales calls and user surveys repeatedly surfaced the same question: “Will companies recognize this certificate?”',
      'BSE Institute Ltd stood out as one of the most trusted names in Indian financial education.'
    ],
    decisions: [
      {
        title: 'Worked toward an official joint certificate instead of a light marketing tie-up',
        why: 'Aligned course quality and certification standards with BSE Institute so students received real, recognized value.',
        tradeoff: 'Took longer to negotiate and review syllabus details, but created a strong trust advantage competitors couldn’t easily copy.'
      },
      {
        title: 'Put the trusted partnership front-and-center in paid ads and SEO pages',
        why: 'Combined the new credibility with ₹10L+ ad campaigns and search traffic so existing visitors converted at a much higher rate.',
        tradeoff: 'Required extra brand-approval checks on marketing pages, completely worth it for the jump in buyer confidence.'
      },
      {
        title: 'Set it up as an ongoing batch partnership rather than a one-time event',
        why: 'Built a repeatable process so future cohorts could keep offering the certified track.',
        tradeoff: 'Added ongoing batch coordination, easily outweighed by recurring enrollments.'
      }
    ],
    outcomes: [
      'Helped close the BSE Institute partnership, contributing to ~200% sales growth.',
      'Removed the biggest trust hurdle stopping students from enrolling in flagship courses.'
    ],
    links: []
  },

  seo_growth: {
    category: 'Milestone 04 · Growth & SEO · NME Agency',
    title: 'Data-Driven SEO & Speed',
    subtitle: 'Driving 30–40% organic traffic lift, 20%+ faster load times, and managing ~₹10L paid acquisition budgets.',
    role: 'SEO Specialist',
    company: 'NME Digital Agency · Nagpur',
    timeline: 'July 2021 – Nov 2023',
    assumed: 'Keyword stuffing and backlinks alone will scale organic traffic',
    real: '3s+ mobile latency bounced users. Core Web Vitals speed and search intent drove growth.',
    kpis: [
      { value: '30–40%', label: 'Organic lift' },
      { value: '20%+', label: 'Speed improvement' },
      { value: '~₹10L', label: 'Budget managed' },
      { value: '65%+', label: 'Mobile bounce diagnosed' }
    ],
    problemHeading: 'The Real Problem',
    problem: 'Multiple client websites struggled with stagnant organic search reach and high mobile bounce rates despite ongoing content production. Slow 3s+ mobile speeds and untargeted keyword strategies wasted acquisition spend.',
    discovery: [
      'Audited Google Analytics and Search Console data, identifying that over 65% of mobile search visitors bounced due to slow Core Web Vitals (3s+ latency) and heavy page payloads.',
      'Discovered that users searched for actionable solutions, while existing content only provided generic definitions.',
      'Found that aligning paid search ad messaging (~₹10L budget) with high-converting organic landing pages drastically reduced CAC.'
    ],
    decisionsHeading: 'What I Built',
    decisions: [
      {
        title: 'Collaborated cross-functionally with engineering and design to cut load times by 20%+',
        why: 'Optimized image payloads, streamlined script loading, and refactored responsive layouts to fix mobile latency and pass Google Core Web Vitals.',
        tradeoff: 'Required pushing back on marketing team requests for bloated third-party tracking scripts, directly protecting mobile conversion rates.'
      },
      {
        title: 'Clustered content around high-intent user problems instead of raw keyword volume',
        why: 'Grouped search queries into intent themes and restructured page architecture so searchers landed on direct answers.',
        tradeoff: 'Produced fewer total pages per month, but achieved a 30–40% organic lift with significantly higher engagement.'
      },
      {
        title: 'Aligned paid acquisition campaigns (~₹10L budget) with high-converting organic search winners',
        why: 'Used organic conversion data to inform paid search ad copy and landing page targeting, lowering overall blended CAC.',
        tradeoff: 'Demanded tight weekly cross-team coordination between creative, technical, and performance teams.'
      }
    ],
    outcomes: [
      'Led data-driven SEO and performance optimization initiatives, increasing organic traffic by 30–40% across multiple websites.',
      'Collaborated cross-functionally with content, design, and engineering teams, improving site speed by 20%+.',
      'Managed paid acquisition (~₹10L budget) with measurable conversion improvements.',
      'Built the analytical, funnel analysis, and drop-off diagnosis skills that transitioned me into Product Management at FinnovationZ.'
    ],
    learned: [
      'Traffic acquisition fails if the experience breaks on load. Fixing 3s+ mobile latency and Core Web Vitals unlocked more growth than publishing extra keyword-stuffed posts.',
      'Grouping content around user intent rather than raw keyword volume reduced wasted pages while lifting organic traffic 30–40%.',
      'Diagnosing funnel leaks and mobile drop-offs across ~₹10L in acquisition spend built the analytical foundation I brought into Product Management.'
    ],
    links: []
  },

  typeform_replacement: {
    category: 'INTERNAL PRODUCT · AUTOMATION',
    title: 'In-House Typeform Replacement',
    subtitle: 'My first internal product build, cutting 100% of recurring Typeform fees while powering student research.',
    role: 'Product Contributor (Specs & Dev)',
    company: 'FinnovationZ',
    timeline: 'Nov 2023 – May 2024',
    assumed: 'Keep paying steep SaaS per-response fees as our 2M+ audience grows',
    real: '90% of surveys only needed 4 simple question types and sub-second mobile loading.',
    kpis: [
      { value: '100%', label: 'Typeform fees cut' },
      { value: 'Few mins', label: 'Form setup' },
      { value: '2M+', label: 'Audience reach' },
      { value: 'All teams', label: 'Internal adoption' }
    ],
    problemHeading: 'The Real Problem',
    problem: 'We were paying for Typeform every month even though we weren’t using its advanced features across FinnovationZ’s 2M+ YouTube and WhatsApp community. 90% of our surveys only needed 4 basic question types, and teams needed a simple, systematic way to collect feedback and stay connected with learners without rising tool costs.',
    discovery: [
      'Reviewed 6 months of past surveys and saw 90% only used 4 simple blocks (multiple choice, rating, short text, contact details) plus Excel/CSV export.',
      'Showed that building a lightweight internal form tool with our developers would pay for itself in about 2 months.'
    ],
    decisionsHeading: 'What I Built',
    decisions: [
      {
        title: 'Kept version 1 strictly to 4 question types + instant export',
        why: 'Copying every fancy Typeform logic feature would have wasted months of developer time we didn’t have.',
        tradeoff: 'Complex branching surveys weren’t included in v1, which was completely fine because 9 out of 10 team surveys were simple and linear.'
      },
      {
        title: 'Optimized forms for fast mobile loading without heavy animations',
        why: 'Over 80% of students opened survey links on Android phones from WhatsApp groups, so instant loading beat heavy animations.',
        tradeoff: 'Cleaner, simpler visuals instead of heavy Typeform animations, resulting in faster form completion.'
      },
      {
        title: 'Used the free internal tool to run regular post-lesson feedback checks',
        why: 'With zero cost per response, we could ask students for quick feedback after tough lessons, directly uncovering the insights behind the Value Investing redesign.',
        tradeoff: 'Needed occasional small fixes from our dev team, far cheaper than paying monthly per-response SaaS fees.'
      }
    ],
    outcomes: [
      'Cut recurring third-party Typeform fees by 100%.',
      'Enabled ops teams to launch new feedback forms in a few minutes across a 2M+ reach.',
      'Stored responses directly in our own database and bridged me from SEO/Growth into hands-on 0→1 Product Management.'
    ],
    learned: [
      'Build vs. buy starts with strict scoping. Auditing 6 months of surveys proved we only needed 4 question types, removing 90% of Typeform’s complexity.',
      'Optimizing for how learners actually opened links (mobile WhatsApp groups) mattered far more to completion rates than rich animations.',
      'Eliminating per-response fees unlocked continuous post-lesson student feedback, directly feeding the insights behind the Value Investing redesign.'
    ],
    links: []
  }
};

function initCaseStudyModal() {
  const backdrop = document.getElementById('case-modal');
  const closeBtn = document.getElementById('modal-close');
  const categoryEl = document.getElementById('modal-category');
  const bodyEl = document.getElementById('modal-body');
  if (!backdrop || !closeBtn || !bodyEl) return;

  function openModal(caseId) {
    const ALL_CASES = { ...SHIPPED_CASES, ...PRODUCT_CASE_STUDIES };
    const c = ALL_CASES[caseId];
    if (!c) return;

    categoryEl.textContent = c.category;

    const kpisHtml = c.kpis.map(k => `
      <div class="modal-kpi">
        <div class="modal-kpi-val">${k.value}</div>
        <div class="modal-kpi-lbl">${k.label}</div>
        ${k.note ? `<div class="td-kpi-note">${k.note}</div>` : ''}
      </div>
    `).join('');

    // Reframe strip if available (Shipped products)
    const reframeHtml = (c.assumed && c.real) ? `
      <div class="reframe-strip" style="margin-bottom:0;">
        <div>
          <div class="reframe-col-label">What We First Thought</div>
          <div class="reframe-col-assumed">${c.assumed}</div>
        </div>
        <div>
          <div class="reframe-col-label">What Was Actually Happening</div>
          <div class="reframe-col-real">${c.real}</div>
        </div>
      </div>
    ` : '';

    // Discovery / Pain Points
    const bulletItems = c.painPoints || c.discovery || [];
    const bulletsHtml = bulletItems.map(d => `<li>${d}</li>`).join('');

    // Funnel / Drop-off Breakdown Bars if present
    const breakdownHtml = c.breakdown && c.breakdown.length ? `
      <div style="margin-top:14px; margin-bottom:14px;">
        <div class="modal-section-h" style="margin-bottom:8px;">Quantitative Drop-Off Signals</div>
        <div class="funnel-bars">
          ${c.breakdown.map(b => `
            <div class="funnel-row">
              <div class="funnel-meta">
                <span>${b.label}</span>
                <strong>${b.value}</strong>
              </div>
              <div class="funnel-track">
                <div class="funnel-fill ${b.cls}" style="width:${b.pct}%;"></div>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    ` : '';

    // Vision & Objectives if available
    const visionHtml = (c.vision && c.objectives) ? `
      <div>
        <div class="modal-section-h">Vision &amp; Measurable Objectives</div>
        <p class="modal-prose" style="font-style:italic; margin-bottom:10px; border-left:3px solid var(--accent); padding-left:14px;">“${c.vision}”</p>
        <ul class="modal-bullets">
          ${c.objectives.map(o => `<li>${o}</li>`).join('')}
        </ul>
      </div>
    ` : '';

    // Responsibilities / Contributions if available
    const contributionsHtml = (c.contributions && c.contributions.length) ? `
      <div style="margin-top:10px;">
        <div class="modal-section-h" style="margin-bottom:6px;">Key Responsibilities &amp; PM Approach</div>
        <ul class="modal-bullets">
          ${c.contributions.map(ct => `<li>${ct}</li>`).join('')}
        </ul>
      </div>
    ` : '';

    // Key Decisions & Trade-Offs (Rohan's hallmark structure!)
    const decisionsHtml = c.decisions.map((d, i) => `
      <div class="decision-item">
        <div class="decision-head">
          <span class="decision-num">0${i + 1}</span>
          <div class="decision-title">${d.title || d.decision}</div>
        </div>
        <p class="decision-why">${d.why}</p>
        <div class="decision-tradeoff">
          <strong>Trade-off:</strong> ${d.tradeoff}
        </div>
      </div>
    `).join('');

    // Optional extra section (e.g. "Why That AI Rule Matters")
    const extraNoteHtml = c.extraNote ? `
      <div class="modal-rule-callout">
        <div class="modal-section-h">${c.extraNote.heading}</div>
        <p class="modal-prose">${c.extraNote.text}</p>
      </div>
    ` : '';

    // Capabilities grid (optional)
    const capabilitiesHtml = (c.capabilities && c.capabilities.length) ? `
      <div>
        <div class="modal-section-h">${c.capabilitiesHeading || 'Core Product Capabilities'}</div>
        <div class="modal-cap-grid">
          ${c.capabilities.map(cap => `
            <div class="modal-cap-card">
              <div class="modal-cap-title">${cap.title}</div>
              <p class="modal-cap-desc">${cap.desc}</p>
            </div>
          `).join('')}
        </div>
      </div>
    ` : '';

    // Differentiators grid (optional)
    const differentiatorsHtml = (c.differentiators && c.differentiators.length) ? `
      <div>
        <div class="modal-section-h">${c.differentiatorsHeading || 'Product Differentiators'}</div>
        <div class="modal-cap-grid">
          ${c.differentiators.map(diff => `
            <div class="modal-cap-card">
              <div class="modal-cap-title">${diff.title}</div>
              <p class="modal-cap-desc">${diff.desc}</p>
            </div>
          `).join('')}
        </div>
      </div>
    ` : '';

    // Tech stack spec grid (optional)
    const techStackHtml = (c.techStack && c.techStack.length) ? `
      <div>
        <div class="modal-section-h">${c.techStackHeading || 'Technology &amp; Architecture'}</div>
        <div class="modal-spec-grid">
          ${c.techStack.map(item => `
            <div class="modal-spec-row">
              <span class="modal-spec-lbl">${item.label}</span>
              <span class="modal-spec-val">${item.value}</span>
            </div>
          `).join('')}
        </div>
      </div>
    ` : '';

    // Execution & Collaborators
    const executionHtml = c.execution ? `
      <div>
        <div class="modal-section-h">Execution &amp; Collaboration</div>
        <p class="modal-prose">${c.execution}</p>
        ${c.collaborators && c.collaborators.length ? `
          <div class="modal-chips-row">
            <span class="modal-chips-label">Worked with:</span>
            ${c.collaborators.map(cl => `<span class="pill">${cl}</span>`).join('')}
          </div>
        ` : ''}
      </div>
    ` : '';

    // Outcomes & Results
    const outcomesList = c.outcomes || c.impact || [];
    const outcomesHtml = outcomesList.map(o => `<li>${o}</li>`).join('');

    // What I Learned
    const learnedHtml = c.learned && c.learned.length ? `
      <div class="modal-learned-box">
        <div class="modal-section-h">What I Learned</div>
        ${(Array.isArray(c.learned) ? c.learned : [c.learned]).map((p, idx, arr) =>
      `<p class="modal-prose"${idx < arr.length - 1 ? ' style="margin-bottom:10px;"' : ''}>${p}</p>`
    ).join('')}
      </div>
    ` : '';

    // Action links
    const linksHtml = c.links && c.links.length
      ? `<div class="modal-actions">
          ${c.links.map(l => `
            <a href="${l.url}" target="_blank" rel="noopener noreferrer" class="btn ${l.primary ? 'btn-accent' : 'btn-outline'} btn-sm">
              ${l.label}
            </a>
          `).join('')}
        </div>`
      : '';

    bodyEl.innerHTML = `
      <div>
        <h2 class="modal-title" id="modal-title">${c.title}</h2>
        <p class="modal-subtitle">${c.subtitle}</p>
      </div>

      <div class="modal-meta-row">
        <span class="pill"><strong>Role:</strong>&nbsp;${c.role}</span>
        <span class="pill"><strong>Context:</strong>&nbsp;${c.company || c.context}</span>
        <span class="pill"><strong>When:</strong>&nbsp;${c.timeline}</span>
      </div>

      ${reframeHtml}

      <div class="modal-kpi-grid">${kpisHtml}</div>

      <div>
        <div class="modal-section-h">${c.problemHeading || 'The Problem &amp; What I Found'}</div>
        <p class="modal-prose" style="margin-bottom:10px;">${c.problem}</p>
        ${c.discoveryIntro ? `<p class="modal-prose" style="margin-bottom:8px; font-weight:600; color:var(--text-primary);">${c.discoveryIntro}</p>` : ''}
        <ul class="modal-bullets">${bulletsHtml}</ul>
        ${breakdownHtml}
        ${contributionsHtml}
      </div>

      ${visionHtml}

      ${capabilitiesHtml}

      <div>
        <div class="modal-section-h">${c.decisionsHeading || 'Key Decisions &amp; Trade-Offs'}</div>
        <div class="decision-list">${decisionsHtml}</div>
      </div>

      ${differentiatorsHtml}

      ${techStackHtml}

      ${extraNoteHtml}

      ${executionHtml}

      <div>
        <div class="modal-section-h">${c.outcomesHeading || 'Results &amp; Impact'}</div>
        <ul class="modal-bullets">${outcomesHtml}</ul>
      </div>

      ${learnedHtml}

      ${linksHtml}
    `;

    backdrop.classList.add('open');
    backdrop.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    bodyEl.scrollTop = 0;
  }

  function closeModal() {
    backdrop.classList.remove('open');
    backdrop.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  window.__openPortfolioCase = openModal;

  document.querySelectorAll('[data-stop-prop]').forEach(el => {
    el.addEventListener('click', (e) => e.stopPropagation());
  });

  // Bind to all triggers (both work cards and case study cards/buttons)
  document.querySelectorAll('[data-open-case]').forEach(trigger => {
    trigger.addEventListener('click', (e) => {
      e.stopPropagation();
      openModal(trigger.getAttribute('data-open-case'));
    });
    trigger.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        e.stopPropagation();
        openModal(trigger.getAttribute('data-open-case'));
      }
    });
  });

  // Bind certificate preview modal
  const CERT_DATA = {
    nextleap_top_fellow: {
      category: 'Verified Honor · NextLeap',
      title: 'NextLeap Product Manager Fellowship: Top Fellow',
      desc: 'Awarded Top Fellow in NextLeap’s Product Manager Fellowship for systems thinking, user research, KPI trees, MVP prototyping, and building RAG & AI-powered products.',
      img: 'assets/images/nextleap_top_fellow.jpg'
    },
    finnovationz_appreciation: {
      category: 'Certificate of Appreciation · FinnovationZ',
      title: 'Special Project: Fundamental Analysis 2.0',
      desc: 'Awarded Certificate of Appreciation by FinnovationZ (Ikashi Fintech Pvt. Ltd.) for outstanding performance on the Special Project: Fundamental Analysis 2.0 (25 July – 25 August 2024).',
      img: 'assets/images/finnovationz_certificate.jpg'
    }
  };

  function openCertModal(certId) {
    const cert = CERT_DATA[certId];
    if (!cert) return;
    categoryEl.textContent = cert.category;
    bodyEl.innerHTML = `
      <div>
        <h2 class="modal-title" id="modal-title">${cert.title}</h2>
        <p class="modal-subtitle">${cert.desc}</p>
      </div>
      <div class="modal-cert-preview">
        <img src="${cert.img}" alt="${cert.title}" onerror="this.outerHTML='<div style=\\'padding:28px;border:1.5px dashed var(--border-medium);border-radius:12px;text-align:center;color:var(--text-muted);\\'>Certificate image not added yet: <code>${cert.img}</code></div>'" />
      </div>
    `;
    backdrop.classList.add('open');
    backdrop.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    bodyEl.scrollTop = 0;
  }

  document.querySelectorAll('[data-open-cert]').forEach(trigger => {
    trigger.addEventListener('click', (e) => {
      e.stopPropagation();
      openCertModal(trigger.getAttribute('data-open-cert'));
    });
    trigger.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        e.stopPropagation();
        openCertModal(trigger.getAttribute('data-open-cert'));
      }
    });
  });

  closeBtn.addEventListener('click', closeModal);
  backdrop.addEventListener('click', (e) => {
    if (e.target === backdrop) closeModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && backdrop.classList.contains('open')) closeModal();
  });
}

/* ===================================================================
   3. Product Case Studies & Assessment RCAs (Modal Deep-Dives)
   =================================================================== */
const PRODUCT_CASE_STUDIES = {
  groww: {
    category: 'FinTech · Retention · AI-assisted product concept',
    title: 'Groww: Helping First-Time SIP Investors Stay Invested',
    subtitle: 'Turning a first market dip from a moment of panic into an opportunity to understand portfolio performance.',
    role: 'Product Manager (Discovery → Judgment → MVP)',
    context: 'FinTech · WealthTech · AI-assisted concept',
    timeline: 'Case Study + Live MVP',
    kpis: [
      { value: '32,547', label: 'Public records', note: 'Across app stores, Reddit, YouTube & forums' },
      { value: '3,052', label: 'SIP-stop stories', note: 'Filtered user churn discussions' },
      { value: '7', label: 'Recurring themes', note: 'Clustered from public corpus' },
      { value: '7', label: 'Investor interviews', note: 'Primary qualitative validation' }
    ],
    problem: 'Analysis of public discussions and investor interviews revealed three recurring reasons behind SIP discontinuation: early volatility & XIRR panic (32%), banking dropouts (45%), and portfolio/goal disconnect (23%).',
    painPoints: [
      '32% · Early volatility & XIRR panic: Investors mistook normal market dips for permanent losses.',
      '45% · Banking dropouts: Salary-date mismatches and failed auto-debits disrupted SIPs.',
      '23% · Portfolio and goal disconnect: Overlapping funds and unclear investment goals created confusion.'
    ],
    breakdown: [
      { label: 'Early volatility & XIRR panic (Prioritised ★)', value: '32% · Direct software info gap', pct: 32, cls: 'danger' },
      { label: 'Banking dropouts (Salary-date & auto-debit failures)', value: '45% · Multi-bank dependencies', pct: 45, cls: '' },
      { label: 'Portfolio & goal disconnect (Overlapping funds)', value: '23% · Secondary confusion', pct: 23, cls: '' }
    ],
    vision: 'I prioritised first-dip panic because an in-app explanation could address the information gap directly, without depending on changes across multiple banks.',
    objectives: [
      'North Star Metric: 12-Month Active SIP Continuation Rate — Target scenario: 40% → 58% (proposed improvement, not a measured result).',
      'Leading indicators: Explainer engagement, unit-flow completion and reduction in post-dip support queries.',
      'Guardrails: Zero investment-advice violations, accurate ledger calculations and a circuit breaker during extreme market declines.'
    ],
    contributions: [
      'Trigger: Portfolio turns red.',
      'Understand: See SIP units accumulated at lower NAVs.',
      'Explain: Understand market, sector and fund-level movements.',
      'Build confidence: View relevant fund and historical context.'
    ],
    decisions: [
      {
        title: 'An in-app portfolio explainer instead of generic push alerts',
        why: 'It appears when a user’s portfolio turns red, helping them understand market movements, accumulated SIP units and fund performance in context.',
        tradeoff: 'Reaches users inside the app rather than pushing broadcast alerts during market volatility.'
      },
      {
        title: 'Deterministic calculations + grounded AI',
        why: 'Backend code handles investment maths; AI explains contextual information using supporting financial sources.',
        tradeoff: 'Avoids open-ended LLM arithmetic or personalized advice to protect calculation accuracy and compliance.'
      },
      {
        title: 'No gamified SIP streaks',
        why: 'Avoided badges that could encourage users to continue investing even when they face genuine cash-flow difficulties.',
        tradeoff: 'Foregoes streak-badge mechanics so users never feel pressured into unaffordable SIP debits.'
      }
    ],
    execution: 'Usability testing: Three investors tested the MVP. Their feedback helped refine the explanation, unit accumulation flow and supporting context.',
    collaborators: ['AI Discovery Engine', 'Interview Transcripts', 'Prioritisation Deck', 'AI Evidence Log'],
    outcomes: [
      'Target scenario: 40% → 58% 12-Month Active SIP Continuation Rate (proposed improvement, not a measured result).',
      'Live MVP Prototype interactive demo and full 10-page case study PDF available below.'
    ],
    links: [
      { label: 'Live MVP Prototype ↗', url: 'https://saurabhsawarkarr.github.io/groww_mvp/', primary: true },
      { label: 'Download 10-page Case Study PDF ↗', url: 'assets/docs/SS_Groww.pdf', primary: false },
      { label: 'AI Discovery Engine ↗', url: 'https://groww-ai-discovery.streamlit.app/', primary: false }
    ]
  },

  myntra: {
    category: 'Consumer Tech · E-Commerce',
    title: 'Myntra: Closing the Wishlist-to-Purchase Gap',
    subtitle: 'Bridging sizing uncertainty and fabric doubt for 8.6M+ festive shoppers without eroding margins via discounts.',
    role: 'Product Manager (Discovery → PRD → Prototype)',
    context: 'E-Commerce / Fashion Tech',
    timeline: 'May – June 2025',
    kpis: [
      { value: '531,009', label: 'Records Ingested', note: '284,088 clean records mined' },
      { value: '+10%', label: 'Target Purchase Lift', note: '30-day wishlist conversion' },
      { value: '0% Spike', label: 'Return Rate Guardrail', note: 'Zero-harm fit accuracy invariant' },
      { value: '2 Live Apps', label: 'Deployed on Firebase', note: 'Discovery Engine + Prototype' }
    ],
    problem: 'Myntra serves 75M+ MAUs, and during Big Fashion Festival 8.6M shoppers shortlisted 83.6M products. Wishlisting is a high-conviction intent signal, yet shoppers stall at the Decision Stage—forced to jump between size charts, hundreds of unorganized text reviews, and external sites just to answer "Will this fit me?" and "Will the fabric match studio photos?".',
    painPoints: [
      'Fit & Size uncertainty (28% research pain): brand-to-brand sizing variance and confusing size charts stall checkout.',
      'Price & Discount waiting (24%): deliberately NOT pursued to protect gross margins from unnecessary discounting.',
      'Product Quality & Fabric doubts (12–18%): studio lighting masks fabric weight, sheerness, and stitching durability.',
      'External Comparison (15%) and scattered customer photos/reviews (5–7% enabler layer).'
    ],
    breakdown: [
      { label: 'Fit & Size Uncertainty ("Will this fit me?" · Pursued ★)', value: '28% · High non-monetary leverage', pct: 28, cls: 'danger' },
      { label: 'Price / Waiting for Discounts (Intentionally Excluded)', value: '24% · Margin erosion risk', pct: 24, cls: '' },
      { label: 'External Cross-Site Comparison', value: '15% · Secondary discovery', pct: 15, cls: '' },
      { label: 'Fabric & Quality Doubts ("Is it sheer/thin?" · Pursued ★)', value: '18% · Solved via What Buyers Say', pct: 18, cls: 'good' }
    ],
    vision: 'Turn the wishlist from a passive bookmark bin into an active confidence engine where shoppers verify sizing and real-world fabric quality in one tap.',
    objectives: [
      'Increase 30-day wishlist-to-purchase conversion rate by +10% relative lift over control.',
      'Achieve ≥25% engagement with Fit & Size / What Buyers Say modules among eligible wishlist users.',
      'Enforce a strict return-rate and cancellation-rate guardrail (no material increase) plus ≥90% insight accuracy.'
    ],
    contributions: [
      'Built a 6-step AI pipeline ingesting 531,009 public records (500K Play Store, 26.8K YouTube, 3.9K Reddit, 200 App Store) into 284,088 clean records.',
      'Conducted 13 user surveys and 6+ qualitative interviews (May–June 2025) to isolate non-monetary confidence blockers.',
      'Designed an A/B testing framework with strict return-rate guardrails and ≥90% human-audited review accuracy.',
      'Built and deployed both the Myntra Review Discovery Engine and an interactive React 19 wishlist prototype.'
    ],
    decisions: [
      {
        title: 'Embed Fit & Size Recommendations directly on wishlist cards instead of sending shoppers back to PDPs',
        why: 'Shoppers comparing 10+ wishlisted garments will not open 10 product pages. Surfacing an explainable badge ("M Recommended size · 82% of shoppers with your profile buy M") resolves sizing doubt in one tap.',
        tradeoff: 'Requires surfacing category purchase history and peer sizing logic in the wishlist view, but eliminates the #1 decision bottleneck.'
      },
      {
        title: 'Surface candid "What Buyers Say" negatives (e.g., "18% noted thinner material") alongside positives',
        why: 'Uniformly glowing 5-star summaries trigger skepticism. Honest fabric callouts (78% soft cotton vs. 18% thinner weave) plus +27 verified buyer photos build real pre-purchase trust.',
        tradeoff: 'Candid negatives may deter mismatched buyers from ordering, which is intentional—it prevents costly reverse-logistics returns.'
      },
      {
        title: 'Explicitly reject monetary discount nudges and FOMO timers in the wishlist',
        why: 'Discounts address purchase timing at the expense of margin, whereas discovery proved the core barrier is confidence, not price.',
        tradeoff: 'Gives up short-term promotional conversion spikes in favor of sustainable, high-margin conversion.'
      }
    ],
    execution: 'Shipped two Firebase production web apps backed by Python ingestion scripts and a React 19 + Vite UI simulator with interactive size selectors and buyer photo lightboxes.',
    collaborators: ['User Research', 'NLP / Data Engineering', 'Product Design', 'React Frontend'],
    outcomes: [
      'A/B experiment modeled for +10% 30-day wishlist-to-purchase lift and +5% wishlist-to-bag lift.',
      'Strict zero-harm guardrail protecting return logistics margins.',
      'Live Discovery Engine and Interactive Prototype deployed and publicly testable.'
    ],
    links: [
      { label: 'Try Live Prototype ↗', url: 'https://myntra-prototype-28e14.web.app/', primary: true },
      { label: 'Open AI Review Tool ↗', url: 'https://myntra-review.web.app/', primary: false },
      { label: 'View Case Study PDF ↗', url: 'assets/docs/SSMyntra.pdf', primary: false }
    ]
  },

  google_photos: {
    category: 'AI & Multimodal Search',
    title: 'Google Photos: Guided Memory Retrieval',
    subtitle: 'Bridging the semantic gap between episodic human memory and rigid keyword search for 370M+ monthly searchers.',
    role: 'Product Discovery Lead & Technical Prototyper',
    context: 'Computer Vision / Consumer AI',
    timeline: '2025',
    kpis: [
      { value: '370M+', label: 'Monthly Searchers', note: 'Across 1.5B+ MAUs & 9T+ photos' },
      { value: '6.3%', label: 'Baseline Success', note: 'Only 7 of 111 journeys succeeded' },
      { value: '15–25%', label: 'Target Retrieval', note: 'Via guided clue refinement' },
      { value: '2 Live Apps', label: 'Deployed & Active', note: 'RAG Discovery + Search MVP' }
    ],
    problem: 'Across 1.5B+ MAUs and 370M+ monthly searchers, Google Photos struggles with vague episodic queries ("sunset dinner with Rahul in Goa"). When users add multiple clues, single-keyword matching drops context or hits an empty dead-end screen with zero recovery suggestions—leaving baseline Contextual Retrieval Success Rate at just 6.3%.',
    painPoints: [
      '48.6% of failures hit Dead-End Search Recovery: zero suggestions or hints when an initial query misses.',
      '41.4% fail due to Search Understanding (Semantic Gap): engine drops multi-clue context (Who + Where + When + Activity).',
      '32.4% experience silent/missing photos due to sync delays or facial clustering gaps.',
      '10/13 surveyed users repeatedly failed to find photos they were 100% certain existed in their library.'
    ],
    breakdown: [
      { label: 'Dead-End Search Recovery (Zero hints on failed query)', value: '48.6% · 54 of 111 journeys', pct: 49, cls: 'danger' },
      { label: 'Search Understanding / Semantic Gap (Priority 1 ★ · Score 4.4)', value: '41.4% · 46 of 111 journeys', pct: 41, cls: '' },
      { label: 'Silent / Missing Photos (Indexing & sync gaps)', value: '32.4% · 36 of 111 journeys', pct: 32, cls: '' }
    ],
    vision: 'Adopt "Focus Over Magic": an AI-assisted, user-controlled guided refinement interface that turns fragmented human memories into fast, verifiable visual filters.',
    objectives: [
      'Lift Contextual Retrieval Success Rate (CRSR ≤60s) from 6.3% baseline to 15–25%.',
      'Cut search abandonment by 35% through progressive constraint relaxation.',
      'Reinforce Google One cloud storage retention flywheel by keeping personal archives findable.'
    ],
    contributions: [
      'Scraped 13,252 reviews across 5 sources and synthesized 111 structured retrieval journeys (74% high frustration).',
      'Conducted 13 user surveys + 5 contextual task interviews (18 primary participants) to map episodic recall cues.',
      'Built an evidence-anchored RAG Discovery Engine (Next.js + Postgres + Groq) with clickable review permalinks.',
      'Built and deployed a live React 19 + Groq LLaMA 3.1 Guided Memory Search MVP with partial-match relaxation.'
    ],
    decisions: [
      {
        title: 'Parse natural queries into interactive visual chips (Who, Where, What, Objects) instead of a chatbot',
        why: 'Conversational AI chatbots force slow back-and-forth typing on mobile. Interactive chips show users exactly what the parser understood and let them tap-adjust constraints in <30 seconds.',
        tradeoff: 'Less flashy than an open-ended chat agent, but 3× faster for mobile photo browsing and transparent to user control.'
      },
      {
        title: 'Implement progressive constraint relaxation instead of binary zero-result walls',
        why: 'If 4 simultaneous clues return zero photos, the engine automatically relaxes the lowest-confidence constraint and surfaces "Showing results matching 3 of your 4 clues" with a match badge (e.g., 98% Match).',
        tradeoff: 'Displays slightly broader near-matches on exact misses, completely eliminating the zero-result dead-end behind 48.6% of abandonment.'
      },
      {
        title: 'Query existing metadata (EXIF, facial clusters, location, Vision labels) with <2s latency & 0.7 confidence fallback',
        why: 'Avoids expensive full-library vector re-indexing and grounds suggestions strictly in entities actually present in the user’s library, eliminating AI hallucinations.',
        tradeoff: 'Bounded by what is already indexed in user metadata, but meets the strict 2-second latency budget and privacy perimeter.'
      }
    ],
    execution: 'Shipped both the Next.js Evidence-Anchored RAG Discovery dashboard on Firebase and the React 19 + Groq LLaMA 3.1 Search MVP on GitHub Pages + Render.',
    collaborators: ['Computer Vision / ML', 'UX Research', 'Mobile Engineering', 'Cloud Infrastructure'],
    outcomes: [
      'Modeled CRSR expansion from 6.3% baseline to 15–25% target with 35% lower search abandonment.',
      '100% hallucination-proof entity chips grounded in actual user metadata.',
      'Two live production web apps and full 10-slide deck available for inspection.'
    ],
    links: [
      { label: 'Try Live Prototype ↗', url: 'https://saurabhsawarkarr.github.io/google_photo_mvp/', primary: true },
      { label: 'Open AI Discovery Engine ↗', url: 'https://photo-discovery-67630.web.app/', primary: false },
      { label: 'View Case Study Deck ↗', url: 'assets/docs/SS_google.pdf', primary: false }
    ]
  },

  kushals: {
    category: 'D2C E-Commerce · Funnel RCA Assessment',
    title: 'Kushal’s Fashion Jewellery: Checkout Funnel RCA',
    subtitle: 'Diagnosing 46,470 Add-to-Cart users to uncover a 53.42% drop-off before Begin Checkout and disprove a mobile UX myth.',
    role: 'Product Manager (Take-Home Analytics & RCA)',
    context: 'kushals.com · 30-Day Web Funnel',
    timeline: 'Take-Home Assessment',
    kpis: [
      { value: '446,500', label: 'PDP Visitors', note: '10.41% Add-to-Cart rate (46,470)' },
      { value: '53.42%', label: 'ATC → Checkout Loss', note: '24,825 users lost (Primary leak ★)' },
      { value: '1.32 pp', label: 'Mobile vs. Desktop Gap', note: '46.39% vs 47.71% — Not a mobile bug!' },
      { value: '25.78%', label: 'End-to-End Conversion', note: '11,980 Charged of 46,470 ATC' }
    ],
    problem: 'Across 30 days of event data on kushals.com (446,500 PDP visitors → 46,470 Add-to-Cart → 11,980 Charged orders), 74.22% of carted users failed to complete purchase. The largest absolute leak—24,825 users (53.42% drop-off)—occurred right between Add-to-Cart and Begin Checkout, nearly 4× larger than payment-stage losses (6,330 users).',
    painPoints: [
      'Device Segmentation Check: Mobile Web (86.3% traffic, 46.39% progression) and Desktop (47.71%) differed by only 1.32 pp — disproving a mobile-only UX defect.',
      'H1 Post-ATC Navigation Friction: Forced 3-step loop (Add to Bag → Notification → Go to Bag → Proceed to Checkout).',
      'H2 Cart Misuse as Wishlist: No prominent Save for Later forced outfit-matching shoppers to use the cart as a comparison bin.',
      'H3 & H4 Sticker Shock & Sizing Anxiety: Shipping fees/coupons hidden until Bag, plus missing bangle/ring sizing charts.'
    ],
    breakdown: [
      { label: 'Add to Cart → Begin Checkout (Primary Leak: 24,825 lost ★)', value: '53.42% drop-off (46.58% progress)', pct: 53, cls: 'danger' },
      { label: 'Checkout Started → Charged (OTP / Gateway / COD)', value: '34.57% drop-off (6,330 lost)', pct: 35, cls: '' },
      { label: 'Begin Checkout → Checkout Started', value: '15.41% drop-off (3,335 lost)', pct: 15, cls: 'good' }
    ],
    vision: 'Separate proven funnel facts from unverified hypotheses, request missing event telemetry transparently, and ship a low-risk P0 dual-CTA test.',
    objectives: [
      'Primary Success Metric: Lift end-to-end ATC → Charged conversion rate (baseline 25.78%).',
      'Leading Indicator: Lift ATC → Begin Checkout progression above 46.58%.',
      'Guardrails: Protect Average Order Value (₹2,000 mobile / ₹2,600 desktop) and return/cancellation rates.'
    ],
    contributions: [
      'Audited 30-day funnel volumes across all 5 stages (PDP → ATC → Begin Checkout → Checkout Started → Charged).',
      'Segmented 880K mobile vs. 140K desktop sessions to prevent wasted mobile-only engineering work.',
      'Documented 6 missing telemetry requests (ATC → Cart Viewed split, CTA heatmaps, basket size, bangle vs. earring split).',
      'Scored 4 interventions using the ICE framework and designed a 14-day 50/50 A/B test.'
    ],
    decisions: [
      {
        title: 'Ship P0 Dual-Action Micro-Drawer ([Checkout Now] + [View Bag]) immediately on Add-to-Cart',
        why: 'High-intent single-item buyers skip the redundant Bag page load while multi-item shoppers retain full control to review their basket. ICE: Impact 8, Confidence 8, Effort 3.',
        tradeoff: 'Could reduce multi-item impulse add-ons if buyers check out faster, which is explicitly guarded by tracking AOV as a hard launch gate.'
      },
      {
        title: 'Target ATC → Begin Checkout (24,825 lost) over Checkout → Charged (6,330 lost)',
        why: 'Upstream leakage is nearly 4× larger in user volume and 100% within frontend UX control, whereas payment failures depend heavily on third-party UPI/OTP gateways.',
        tradeoff: 'Payment reliability remains untouched in v1, yielding faster and larger absolute conversion leverage.'
      },
      {
        title: 'Explicitly separate missing evidence requests from behavioral hypotheses',
        why: 'Without session heatmaps or ATC-to-Bag view splits, claiming certainty would be dishonest. Formalized 6 data asks while shipping a lightweight, reversible P0 A/B test.',
        tradeoff: 'Delays broad site redesigns until data confirms Cart-vs-PDP abandonment, keeping engineering risk near zero.'
      }
    ],
    execution: 'Defined a 14-day 50/50 split test (≥10,000 ATC events per arm) gated on statistically significant ATC → Charged lift with zero AOV degradation.',
    collaborators: ['Product Analytics', 'E-Commerce UX', 'Frontend Engineering', 'Growth'],
    outcomes: [
      'Disproved the obvious "Mobile UX" hypothesis via 1.32 pp device-parity proof.',
      'Delivered an ICE-prioritized P0–P2 roadmap (Dual CTA, Price/Shipping bar, Bangle sizing, Save for Later).',
      'Full 60-second RCA & guardrail deck archived in portfolio.'
    ],
    links: [
      { label: 'View Assessment Deck (PPTX) ↗', url: 'assets/docs/Kushals_RCA_Assignment_Detailed.pptx', primary: true }
    ]
  },

  travclan: {
    category: 'B2B TravelTech · Funnel RCA Assessment',
    title: 'TravClan: B2B Hotel Booking Funnel RCA',
    subtitle: 'Auditing 100,000 hotel searches to expose a 24.6 pp Mobile Web deficit and 2.6× premium-tier dwell anxiety.',
    role: 'Product Manager (Take-Home Funnel Diagnostic)',
    context: 'TravClan B2B Booking Engine',
    timeline: 'Take-Home Assessment',
    kpis: [
      { value: '100,000', label: 'Searches Audited', note: '6,200 confirmed bookings (6.2%)' },
      { value: '−24.6 pp', label: 'Mobile Web Deficit', note: '42.9% vs 67.5% Desktop (P0 ★)' },
      { value: '46.15%', label: 'List → Detail Leak', note: '36,000 users lost (P1)' },
      { value: '2.6×', label: 'Premium Dwell Spike', note: '58s (>₹7k) vs 22s (<₹3k)' }
    ],
    problem: 'Across a 100,000-search B2B hotel booking cohort yielding 6,200 confirmed bookings (6.2% conversion), two hidden bottlenecks drove conversion waste: 36,000 searches leaked between List View and Hotel Detail (46.15% drop), and Mobile Web cratered from Hotel Detail to Room Selection at just 42.9% vs. 67.5% Desktop and 63.6% Native App.',
    painPoints: [
      'Mobile Web UX Failure (−24.6 pp vs. Desktop): Vertical room matrices, hidden policy accordions, and missing sticky [Select Room] CTA.',
      'B2B Agent Quote Anxiety on Premium Rooms (>₹7k): Progression decayed from 68% (<₹3k) to 59% (>₹7k) as dwell time jumped from 22s to 58s.',
      'Price Opacity: 18%–28% GST and hidden cancellation penalty windows delayed agents quoting clients live on phone/WhatsApp.',
      'Post-Payment Supplier Disconnect: Supplier/GDS inventory timeouts after payment capture erode travel agent credibility.'
    ],
    breakdown: [
      { label: 'Desktop Web (Hotel Detail → Room Selection)', value: '67.5% progression (Baseline)', pct: 68, cls: 'good' },
      { label: 'Native Mobile App (Hotel Detail → Room Selection)', value: '63.6% progression (−3.9 pp)', pct: 64, cls: '' },
      { label: 'Mobile Web (Hotel Detail → Room Selection · P0 ★)', value: '42.9% progression (−24.6 pp gap)', pct: 43, cls: 'danger' }
    ],
    vision: 'Optimize B2B travel agents for 5-second quote confidence across mobile web, transparent tax/cancellation terms, and atomic supplier room locks.',
    objectives: [
      'Lift Mobile Web Detail → Room Selection progression by ≥15 percentage points toward Desktop/App parity.',
      'Lift overall Confirmed Bookings per 100 Searches above 6.2% baseline.',
      'Protect GMV per search, post-booking cancellation rate, and support tickets per 100 bookings.'
    ],
    contributions: [
      'Diagnosed step-by-step drop-offs across Search (100K) → List (78K) → Detail (42K) → Room/Traveller → Confirmed (6.2K).',
      'Isolated the −24.6 pp Mobile Web anomaly and 2.6× premium-tier dwell spike across price buckets.',
      'Mapped the Payment Gateway → GDS/Bedbank supplier race condition causing post-pay voucher failures.',
      'Prioritized P0–P2 ICE roadmap balancing high-intent bottom-funnel elasticity against top-funnel volume.'
    ],
    decisions: [
      {
        title: 'Prioritize P0 Mobile Web Room Selection overhaul ahead of List → Detail (36,000 drop-offs)',
        why: 'Users on the Hotel Detail page have high booking intent; losing 57.1% on Mobile Web is expensive bottom-of-funnel waste with a clear UX root cause and faster payback.',
        tradeoff: 'Defers List View landmark pills and pricing previews to P1, focusing first on closing the 24.6 pp platform gap.'
      },
      {
        title: 'Add "All Taxes Included" toggle & side-by-side room inclusion diff for B2B agents',
        why: 'Agents dwell 58s on >₹7k hotels while verifying GST, breakfast, and refund deadlines for clients on live calls.',
        tradeoff: 'Shows higher tax-inclusive headline prices upfront, intentionally trading clickbait pricing for quote confidence and higher completion.'
      },
      {
        title: 'Treat Payment Initiated → Supplier Voucher Confirmed as an atomic transaction',
        why: 'Pre-payment 5-minute room locks, asynchronous voucher status SLAs, and fallback bedbank routing prevent broken client trust when a supplier API times out.',
        tradeoff: 'Requires higher backend/supplier integration effort (Effort 7), scheduled as P1 alongside List View improvements.'
      }
    ],
    execution: 'Structured a controlled Mobile Web A/B test replacing vertical room matrices with a sticky [View Rooms] drawer filtered by Room Only / Breakfast / Free Cancellation.',
    collaborators: ['B2B Agent Ops', 'Supplier / GDS Eng', 'Mobile Web UX', 'Analytics'],
    outcomes: [
      'Pinpointed exact device (−24.6 pp) and price-tier (68% → 59%) elasticity leaks from 100K-search telemetry.',
      'Modeled ≥15 pp Mobile Web recovery experiment with GMV & support-ticket guardrails.'
    ],
    links: []
  },

  composio: {
    category: 'DevEx & AI Tooling · PRD Assessment',
    title: 'Composio: AI OAuth Integration Assistant',
    subtitle: 'Eliminating multi-day OAuth 2.0 setup friction with a 100-app guide library, autonomous doc research, and 4-tier evidence verification.',
    role: 'Product Manager (Take-Home DevEx PRD)',
    context: 'Developer Experience / Agent Integrations',
    timeline: 'Take-Home Assessment',
    kpis: [
      { value: '< 5 Min', label: 'Target TTFA', note: 'Time-to-First-Auth (down from days)' },
      { value: '100+ Apps', label: 'Pre-Indexed Library', note: 'Google, Slack, Notion, GitHub, etc.' },
      { value: '12-Part', label: 'Standardized Schema', note: 'Grant types, scopes, errors, tests' },
      { value: '4-Tier', label: 'Evidence Verification', note: 'Zero hallucinated OAuth scopes' }
    ],
    problem: 'While RFC 6749 OAuth 2.0 is standardized, every SaaS vendor implements developer consoles, redirect rules, scope names, and production verification differently (Google CASB/CASA audits, Slack manifests, Notion internal/public tokens). Developers waste days digging through fragmented docs and hitting invalid_scope or redirect_uri_mismatch errors.',
    painPoints: [
      'Fragmented Provider Rules: GCP test-user whitelisting vs. Slack bot/user scopes vs. GitHub OAuth vs. GitHub Apps.',
      'Hallucinated AI Risk: Standard LLMs invent non-existent scopes (e.g., calendar.read_all) or outdated console URLs.',
      'Unlisted Long-Tail APIs: Pre-built guides cover popular tools, leaving niche SaaS integrations undocumented.',
      'Production Approval Surprises: Developers build MVPs only to discover multi-week Google verification blockers late.'
    ],
    breakdown: [
      { label: 'Tier 1: Official Vendor Documentation (Highest Trust)', value: 'Direct RFC / console / scope truth', pct: 100, cls: 'good' },
      { label: 'Tier 2: Verified Community / Maintainer Patterns', value: 'Secondary corroboration', pct: 72, cls: '' },
      { label: 'Tier 3–4: Inferred / Unverified Steps (Explicitly Flagged)', value: 'Gated with manual confirmation warning', pct: 35, cls: 'danger' }
    ],
    vision: 'One centralized, evidence-backed DevEx workspace to discover, configure, test, and verify production OAuth readiness in under 5 minutes.',
    objectives: [
      'Slash developer Time-to-First-Successful-Auth (TTFA) from multiple days to <5 minutes.',
      'Achieve zero silent scope hallucinations via mandatory source citations and confidence gating.',
      'Auto-detect OAuth drift across third-party API documentation updates.'
    ],
    contributions: [
      'Designed dual user journeys: Fast Path (~100 pre-indexed apps) + Autonomous AI Research Pipeline (unlisted URLs).',
      'Defined a strict 12-Section Standardized OAuth Guide Schema (from Prerequisites & Scopes to cURL tests & Approval SLAs).',
      'Architected the 4-Tier Evidence Verification Model separating verified official steps from unverified edge cases.',
      'Scoped live token handshake validation and copy-paste CLI/SDK configuration scaffolding.'
    ],
    decisions: [
      {
        title: 'Enforce a strict 12-section schema and 4-tier evidence hierarchy instead of free-form LLM chat',
        why: 'Free-form AI answers hide missing scopes and mix confident guesses with facts. Every step in the 12-section guide must cite an official source URL and freshness date—or be flagged for manual verification.',
        tradeoff: 'Requires structured extraction pipelines and refuses to guess on poorly documented APIs, but builds rock-solid developer trust.'
      },
      {
        title: 'Pair a deterministic 100-app library with an autonomous doc crawler for long-tail APIs',
        why: 'Top 100 integrations (Google, Slack, Notion, HubSpot, Linear) deserve zero-latency deterministic guides, while the AI research agent covers infinite niche APIs on demand.',
        tradeoff: 'Maintains two ingestion paths (curated cache + live RAG crawler), balancing instant reliability with broad coverage.'
      },
      {
        title: 'Surface Production Approval Readiness upfront alongside dev setup',
        why: 'Developers need to know on Day 1 if Google CASA/restricted-scope verification applies before shipping a customer-facing integration.',
        tradeoff: 'Adds compliance checklist steps to onboarding, preventing costly late-stage production launch stalls.'
      }
    ],
    execution: 'Specified end-to-end developer workflow, error-code diagnostics (redirect_uri_mismatch, invalid_scope), and cURL/Postman handshake verification.',
    collaborators: ['Developer Advocacy', 'Platform Engineering', 'AI/LLM Systems', 'Solutions Eng'],
    outcomes: [
      'Cut integration onboarding from multi-day trial-and-error to <5 minute guided setup.',
      'Eliminated silent OAuth scope hallucinations through 4-tier evidence verification.'
    ],
    links: []
  },

  zomato: {
    category: 'FoodTech · Strategy & 28-Page AI PRD',
    title: 'Zomato: Scheduled Auto-Meal Orders & AI Recs',
    subtitle: 'Eliminating daily lunch decision fatigue via autonomous recurring meal schedules plus a 28-page AI Recommendation PRD.',
    role: 'Product Manager (Strategy Case + Technical AI PRD)',
    context: 'FoodTech · Recurring Orders & AI',
    timeline: 'Case Study + Milestone 1 PRD',
    kpis: [
      { value: '+20%', label: 'Order Frequency Target', note: 'Among subscribed routine cohorts' },
      { value: '+15%', label: 'D60 Retention Lift', note: 'Habitual utility vs. control' },
      { value: 'T-2hr', label: 'Skip / Pause Autonomy', note: 'Zero-penalty calendar control' },
      { value: '28-Page', label: 'AI System PRD', note: 'Next.js 16 + FastAPI + Groq 70B' }
    ],
    problem: 'Busy office professionals and fitness eaters often order the exact same weekday lunch—yet every day at 12:30 PM they repeat restaurant search, cart selection, address checks, and OTP verification. Distraction during meetings leads to missed lunch windows, sold-out specials, and daily decision fatigue.',
    painPoints: [
      'Repetitive daily checkout friction for routine M–F office lunches and macro-tracked fitness meals.',
      'Subscription fear: Users refuse rigid meal plans that lock them in when plans change or they travel.',
      'Inventory drift: Favorite daily dishes sell out before automated dispatch without smart fallback alerts.',
      'Discovery overload (Part II AI PRD): Users exploring new places face noisy reviews across thousands of listings.'
    ],
    breakdown: [
      { label: 'Guardrail: Accidental Order Complaint Rate', value: 'Strict target < 0.5%', pct: 10, cls: 'good' },
      { label: 'Guardrail: Restaurant Rejection / Timeout Rate', value: 'Strict target < 2.0%', pct: 20, cls: '' },
      { label: 'Guardrail: Skip & Pause Rate (Healthy: 10–20%, Fatigue >35%)', value: '10–20% autonomy band', pct: 35, cls: 'good' }
    ],
    vision: 'Automate routine daily meals while preserving 100% single-tap control over every individual order, paired with an AI restaurant discovery engine.',
    objectives: [
      'North Star: Scheduled Orders Completed per Active User per Month (+20% monthly order frequency).',
      'Retention: +15% lift in 60-day cohort retention vs. non-subscribed frequent eaters.',
      'Technical AI Milestone: Ship Next.js 16 + FastAPI + Groq LLaMA 3.3 70B restaurant recommendation engine.'
    ],
    contributions: [
      'Designed the Scheduled Auto-Meal workflow: M–F/Custom cadence, UPI Autopay pre-auth, T-2hr alerts, and 1-tap Skip/Edit.',
      'Specified a 90-minute pre-dispatch inventory & restaurant open-hours check with WhatsApp/push swap prompts.',
      'Authored a 28-page Technical PRD (Milestone 1) for Zomato AI Restaurant Recommendations using HuggingFace datasets.',
      'Documented production debugging and Railway database deployment architecture.'
    ],
    decisions: [
      {
        title: 'Make "Autonomous Control" (T-2hr notification + 1-tap Skip/Pause) mandatory before auto-dispatch',
        why: 'Rigid subscriptions fail in food delivery because meetings, travel, and cravings change daily. A morning T-2hr reminder with zero-penalty 1-tap skip keeps accidental order complaints under 0.5%.',
        tradeoff: 'Allows 10–20% intentional skips, reducing short-term order volume slightly in exchange for dramatically higher 60-day subscription retention.'
      },
      {
        title: 'Run a 90-minute pre-dispatch inventory & kitchen status check before charging',
        why: 'Prevents failed lunch deliveries when a partner kitchen closes early or sells out of a bowl, giving users time to swap an alternative.',
        tradeoff: 'Requires real-time merchant POS/inventory polling 90 minutes pre-slot, protecting restaurant rejection rate (<2.0%).'
      },
      {
        title: 'Separate deterministic schedule/payment rules from Groq LLaMA 3.3 70B recommendation discovery',
        why: 'Subscriptions require deterministic reliability (UPI Autopay, exact cutoffs), whereas exploring new restaurants benefits from LLM preference & dietary synthesis.',
        tradeoff: 'Adds architectural scope across two services, cleanly isolating mission-critical checkout from AI inference.'
      }
    ],
    execution: 'Defined full metrics tree, merchant capacity alignment, and 28-page Next.js 16 + FastAPI + Groq LLaMA 3.3 technical architecture.',
    collaborators: ['Consumer Growth', 'Merchant Ops', 'Payments / UPI Autopay', 'AI Engineering'],
    outcomes: [
      'Modeled +20% monthly order frequency and +15% 60-day retention lift on recurring cohorts.',
      'Completed 28-page AI Recommendation Technical PRD with Railway + Vercel deployment architecture.'
    ],
    links: []
  }
};

/* ===================================================================
   3B. Compact Rohan-Style Product Teardowns Data & Renderer
   =================================================================== */
const TEARDOWN_REPORTS = {
  groww: {
    id: 'groww',
    layout: 'editorial_5step',
    category: 'FinTech · Retention · AI-assisted product concept',
    title: 'Groww: Helping First-Time SIP Investors Stay Invested',
    hook: 'Turning a first market dip from a moment of panic into an opportunity to understand portfolio performance.',
    primaryLinks: [
      { label: 'Live MVP Prototype ↗', url: 'https://saurabhsawarkarr.github.io/groww_mvp/', primary: true },
      { label: 'Full 10-page PDF ↗', url: 'assets/docs/SS_Groww.pdf', primary: false }
    ],
    kpis: [
      { value: '32,547', label: 'Public records', note: 'Public corpus mined', isMetric: false },
      { value: '3,052', label: 'SIP-stop stories', note: 'Filtered churn stories', isMetric: false },
      { value: '7', label: 'Recurring themes', note: 'Core failure clusters', isMetric: false },
      { value: '7', label: 'Investor interviews', note: 'Qualitative validation', isMetric: false }
    ],
    discovery: {
      eyebrow: '01 · Discovery & Problem',
      title: 'Problem statement',
      intro: 'Groww attracts a large number of first-time SIP investors, but getting them to continue investing through their first year remains a challenge. When markets turn volatile, beginners struggle to interpret portfolio losses and decide whether to stay invested or stop their SIP.',
      opportunity: 'I prioritised first-dip panic because an in-app explanation could address the information gap directly, without depending on changes across multiple banks.'
    },
    judgment: {
      eyebrow: '02 · Product Judgment',
      title: 'The solution',
      desc: 'An in-app portfolio explainer triggered when a user’s portfolio turns red, providing context on market movements, SIP unit accumulation and fund performance.',
      decisionsLabel: 'Key product decisions',
      decisions: [
        {
          title: 'Deterministic maths, AI-powered explanations',
          detail: 'Backend code handles investment calculations; grounded AI explains financial context.'
        },
        {
          title: 'No gamified SIP streaks',
          detail: 'Avoided mechanisms that could pressure users to continue investing during genuine cash-flow difficulties.'
        }
      ]
    },
    mvp: {
      eyebrow: '03 · MVP & Experience',
      title: 'How the MVP works',
      features: [
        { title: 'Trigger:', desc: 'Explainer appears when the portfolio turns red.' },
        { title: 'Understand:', desc: 'See how lower NAVs affect accumulated SIP units.' },
        { title: 'Explain:', desc: 'Explore market, sector and fund-level movements.' },
        { title: 'Evaluate:', desc: 'Review relevant fund and historical performance context.' }
      ]
    },
    validation: {
      eyebrow: '04 · Validation & Success Metrics',
      usabilityLabel: 'Usability tested:',
      usability: '3 investors',
      northStarLabel: 'North Star:',
      northStar: '12-month Active SIP Continuation Rate',
      target: '40% → 58%',
      targetNote: 'Proposed target, not measured impact',
      guardrails: 'Accurate calculations · Zero advice violations'
    },
    explore: {
      eyebrow: '05 · Explore the Work',
      demoLabel: 'Live MVP Prototype ↗',
      demoUrl: 'https://saurabhsawarkarr.github.io/groww_mvp/',
      pdfLabel: 'Full Case Study PDF ↗',
      pdfUrl: 'assets/docs/SS_Groww.pdf'
    }
  },

  myntra: {
    id: 'myntra',
    layout: 'editorial_5step',
    category: 'Consumer Tech · E-Commerce · AI-assisted product concept',
    title: 'Myntra: Closing the Wishlist-to-Purchase Gap',
    hook: 'Turning wishlist hesitation into confident purchase decisions.',
    primaryLinks: [
      { label: 'Live Prototype ↗', url: 'https://myntra-prototype-28e14.web.app/', primary: true },
      { label: 'Full 10-page PDF ↗', url: 'assets/docs/SSMyntra.pdf', primary: false }
    ],
    kpis: [
      { value: '531,009', label: 'Public records collected', note: 'Play Store, YouTube & Reddit', isMetric: false },
      { value: '284,088', label: 'Records after cleaning', note: 'Filtered fashion & wishlist data', isMetric: false },
      { value: '13', label: 'Survey responses', note: 'Shopper hesitation survey', isMetric: false },
      { value: '6+', label: 'User interviews', note: 'Qualitative validation', isMetric: false }
    ],
    discovery: {
      eyebrow: '01 · Discovery & Problem',
      title: 'Problem statement',
      intro: 'Wishlisting signals that a shopper is interested in buying a product, but that interest doesn’t always turn into a purchase. Users often hesitate because they cannot confidently predict how a product will fit, feel or look in reality.',
      opportunity: 'I prioritised fit and product-quality confidence over price incentives. The research suggested that discounts might influence purchase timing, but wouldn’t solve the underlying uncertainty about the product.'
    },
    judgment: {
      eyebrow: '02 · Product Judgment',
      title: 'The solution',
      desc: 'An in-wishlist confidence layer combining personalised fit recommendations with buyer review insights and customer photos.',
      decisionsLabel: 'Key product decisions',
      decisions: [
        {
          title: 'Surface confidence cues directly in the wishlist',
          detail: 'Instead of making shoppers search across product pages, bring fit recommendations and buyer signals closer to the point where they compare saved products.'
        },
        {
          title: 'Show honest buyer experiences, not just positive ratings',
          detail: 'Summarise both positive feedback and product caveats, such as thinner-than-expected fabric. The aim is to set realistic expectations, not simply persuade users to buy.'
        }
      ]
    },
    mvp: {
      eyebrow: '03 · MVP & Experience',
      title: 'How the MVP works',
      features: [
        { title: 'Trigger:', desc: 'Shopper revisits saved wishlist items.' },
        { title: 'Fit guidance:', desc: 'Sees a recommended size based on past purchases and similar shoppers.' },
        { title: 'Buyer evidence:', desc: 'Reviews AI-summarised feedback, product-quality insights and customer photos.' },
        { title: 'Action:', desc: 'Uses the added context to decide whether to add the product to bag.' }
      ]
    },
    validation: {
      eyebrow: '04 · Validation & Success Metrics',
      usabilityLabel: 'Research & prototype:',
      usability: '13 survey responses, 6+ user interviews and a live interactive prototype.',
      northStarLabel: 'North Star:',
      northStar: '30-Day Wishlist Purchase Conversion',
      target: '+10% lift',
      targetNote: 'Target: +10% relative lift against the control group. Proposed experiment target, not measured impact.',
      guardrails: 'No material increase in return or cancellation rates · At least 90% review-insight accuracy.'
    },
    explore: {
      eyebrow: '05 · Explore the Work',
      demoLabel: 'Live Prototype ↗',
      demoUrl: 'https://myntra-prototype-28e14.web.app/',
      pdfLabel: 'Full Case Study PDF ↗',
      pdfUrl: 'assets/docs/SSMyntra.pdf'
    }
  },

  google_photos: {
    id: 'google_photos',
    layout: 'editorial_5step',
    category: 'Consumer AI · Multimodal Search · Product Concept',
    title: 'Google Photos: Guided Memory Retrieval',
    hook: 'Bridging how people remember life moments through clues with how photo search retrieves them.',
    primaryLinks: [
      { label: 'Live Search MVP ↗', url: 'https://saurabhsawarkarr.github.io/google_photo_mvp/', primary: true },
      { label: 'Full 10-page PDF ↗', url: 'assets/docs/SS_google.pdf', primary: false }
    ],
    kpis: [
      { value: '13,252', label: 'Public reviews', note: 'Collected across Google Play and App Store', isMetric: false },
      { value: '111', label: 'Search journeys', note: 'Analysed to identify contextual retrieval failures', isMetric: false },
      { value: '13', label: 'Survey responses', note: '10 out of 13 struggled to find photos they knew existed', isMetric: false },
      { value: '5', label: 'Task interviews', note: 'Observed real photo-search behaviour', isMetric: false }
    ],
    discovery: {
      eyebrow: '01 · Discovery & Problem',
      title: 'Problem statement',
      intro: 'People remember photos through a combination of clues — who was there, where it happened, what they were doing and when. But Google Photos doesn’t always connect these details when users search. Even when users add more context, results can remain irrelevant, with little guidance on how to refine the search.',
      opportunity: 'I prioritised guided search refinement over fully automated AI search. It gives users a way to add and combine clues from their own photo library while keeping them in control of the results.'
    },
    judgment: {
      eyebrow: '02 · Product Judgment',
      title: 'The solution',
      desc: 'A guided memory-retrieval layer that converts natural-language queries into adjustable filters — Who, Where, Date, Activity and Objects — using existing photo-library metadata.',
      decisionsLabel: 'Key product decisions',
      decisions: [
        {
          title: 'User-controlled filters over a fully automated AI agent',
          detail: 'AI suggests clues from existing library metadata, while users can review, select or change them. This keeps search transparent and avoids relying on unverified AI-generated tags.'
        },
        {
          title: 'Guided refinement over search dead ends',
          detail: 'When results aren’t relevant, users can adjust or relax search filters instead of getting stuck with an empty screen.'
        }
      ]
    },
    mvp: {
      eyebrow: '03 · MVP & Experience',
      title: 'How the MVP works',
      features: [
        { title: 'Search:', desc: 'User describes a memory in natural language.' },
        { title: 'Understand:', desc: 'System extracts clues such as people, places, dates, activities and objects.' },
        { title: 'Refine:', desc: 'User selects suggested filters from their own photo library.' },
        { title: 'Retrieve:', desc: 'Results become more focused as the user combines or adjusts clues.' }
      ]
    },
    validation: {
      eyebrow: '04 · Validation & Success Metrics',
      usabilityLabel: 'Research & prototype:',
      usability: '13 survey responses, 5 task interviews and a live interactive MVP.',
      northStarLabel: 'North Star:',
      northStar: 'Contextual Retrieval Success Rate (CRSR)',
      target: '6.3% → 15–25%',
      targetNote: 'Proposed MVP target, measured as successful retrieval of vaguely remembered photos within 60 seconds. Baseline: 7 of 111 analysed journeys.',
      guardrails: 'Grounded suggestions from user metadata · Standard-search fallback when confidence is low · User-controlled filters · Under 2-second response-time budget.'
    },
    explore: {
      eyebrow: '05 · Explore the Work',
      demoLabel: 'Live Search MVP ↗',
      demoUrl: 'https://saurabhsawarkarr.github.io/google_photo_mvp/',
      pdfLabel: 'Full Case Study PDF ↗',
      pdfUrl: 'assets/docs/SS_google.pdf'
    }
  }
};

function initTeardownTabs() {
  const tabButtons = document.querySelectorAll('[data-td-tab]');
  const panel = document.getElementById('teardown-panel');
  if (!tabButtons.length || !panel) return;

  function renderTeardown(tdId) {
    const td = TEARDOWN_REPORTS[tdId];
    if (!td) return;

    const actionsHtml = td.primaryLinks.map(l => `
      <a href="${l.url}" target="_blank" rel="noopener noreferrer" class="btn ${l.primary ? 'btn-accent' : 'btn-outline'} btn-sm">
        ${l.label}
      </a>
    `).join('');

    const kpisHtml = td.kpis.map(k => `
      <div class="td-kpi">
        <div class="td-kpi-val ${k.isMetric ? 'is-metric' : ''}">${k.value}</div>
        <div class="td-kpi-lbl">${k.label}</div>
        <div class="td-kpi-note">${k.note}</div>
      </div>
    `).join('');

    if (td.layout === 'editorial_5step') {
      const discoveryListHtml = (td.discovery.problemPoints && td.discovery.problemPoints.length)
        ? `<div class="td-val-stack" style="margin:10px 0 12px;">
            ${td.discovery.problemPoints.map(pt => `
              <div class="td-val-row">
                <strong>${pt.label}</strong> ${pt.desc}
              </div>
            `).join('')}
          </div>`
        : (td.discovery.reasons && td.discovery.reasons.length)
          ? `<div class="td-reason-list">${td.discovery.reasons.map(r => `
              <div class="td-reason-item ${r.priority ? 'is-priority' : ''}">
                <div class="td-reason-top">
                  <span>${r.pct}% · ${r.label}</span>
                </div>
                <div class="funnel-track">
                  <div class="funnel-fill ${r.cls}" style="width:${r.pct}%;"></div>
                </div>
                <p class="td-reason-desc">${r.desc}</p>
              </div>
            `).join('')}</div>`
          : '';

      const featuresHtml = td.mvp.features.map((f, i) => `
        <div class="prod-step-row ${i === 0 ? 'highlight' : ''}">
          <span class="prod-step-num">${i + 1}</span>
          <span><strong>${f.title}</strong> ${f.desc}</span>
        </div>
      `).join('');

      const decisionsHtml = td.judgment.decisions.map((d, i) => `
        <div class="td-dec-row">
          <div class="td-dec-title">
            <span class="td-dec-num">0${i + 1}</span>
            <span>${d.title}</span>
          </div>
          <p class="td-dec-tradeoff">${d.detail}</p>
        </div>
      `).join('');

      const artefactsHtml = (td.explore.artefacts || []).map(a => `
        <a href="${a.url}" target="_blank" rel="noopener noreferrer" class="td-file-chip">${a.label}</a>
      `).join('');

      panel.innerHTML = `
        <div class="td-panel-head">
          <div class="td-panel-head-main">
            <div class="td-meta-row">
              <span class="pill pill-accent pill-xs">${td.category}</span>
            </div>
            <h3 class="td-title">${td.title}</h3>
            <p class="td-hook">${td.hook}</p>
          </div>
          <div class="td-head-actions">${actionsHtml}</div>
        </div>

        <div class="td-kpi-bar">${kpisHtml}</div>

        <div class="td-compact-grid td-compact-grid--ordered">
          <div class="td-col">
            <div class="td-sec-block td-ord-1" style="display:flex; flex-direction:column; justify-content:space-between; gap:12px;">
              <div>
                <div class="td-sec-eyebrow">${td.discovery.eyebrow}</div>
                <h4 class="td-sec-title">${td.discovery.title}</h4>
                <p class="td-prose">${td.discovery.intro}</p>
                ${discoveryListHtml}
              </div>
              <div class="analysis-callout">
                <span class="analysis-badge">The opportunity</span>
                <p>${td.discovery.opportunity}</p>
              </div>
            </div>

            <div class="td-sec-block td-ord-2" style="flex:1;">
              <div class="td-sec-eyebrow">${td.judgment.eyebrow}</div>
              <h4 class="td-sec-title">${td.judgment.title}</h4>
              ${td.judgment.lead ? `<p class="td-sec-lead">${td.judgment.lead}</p>` : ''}
              <p class="td-prose">${td.judgment.desc}</p>
              <div class="td-block-h" style="margin-top:12px;">${td.judgment.decisionsLabel}</div>
              <div class="td-decisions-compact">${decisionsHtml}</div>
              ${td.judgment.footnote ? `<p class="td-note-italic">${td.judgment.footnote}</p>` : ''}
            </div>
          </div>

          <div class="td-col">
            <div class="td-sec-block td-ord-3">
              <div class="td-sec-eyebrow">${td.mvp.eyebrow}</div>
              <h4 class="td-sec-title">${td.mvp.title}</h4>
              <div class="prod-steps-box" style="padding:12px 14px; background:var(--bg-surface);">
                ${featuresHtml}
              </div>
            </div>

            <div class="td-sec-block td-ord-4">
              <div class="td-sec-eyebrow">${td.validation.eyebrow}</div>
              <div class="td-val-stack">
                <div class="td-val-row">
                  <strong>${td.validation.usabilityLabel || 'Usability testing:'}</strong> ${td.validation.usability}
                </div>
                <div class="td-val-row td-val-ns">
                  <div class="td-val-ns-head">
                    <strong>${td.validation.northStarLabel || 'North Star Metric ·'} ${td.validation.northStar}</strong>
                    <span class="td-val-target">${td.validation.target}</span>
                  </div>
                  <div style="font-size:var(--text-xs); color:var(--text-muted);">${td.validation.targetNote}</div>
                </div>
                ${td.validation.leading ? `<div class="td-val-row"><strong>Leading indicators:</strong> ${td.validation.leading}</div>` : ''}
                <div class="td-val-row">
                  <strong>Guardrails:</strong> ${td.validation.guardrails}
                </div>
              </div>
            </div>

            <div class="td-files-box td-ord-5">
              <div class="td-sec-eyebrow">${td.explore.eyebrow}</div>
              <div class="td-files-list" style="margin-top:10px; gap:10px;">
                <a href="${td.explore.demoUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-accent btn-sm">${td.explore.demoLabel}</a>
                <a href="${td.explore.pdfUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm">${td.explore.pdfLabel}</a>
                ${artefactsHtml}
              </div>
            </div>
          </div>
        </div>
      `;
      return;
    }

    const barsHtml = td.bars.map(b => `
      <div class="funnel-row">
        <div class="funnel-meta">
          <span>${b.label}</span>
          <strong>${b.value}</strong>
        </div>
        <div class="funnel-track">
          <div class="funnel-fill ${b.cls}" style="width:${b.pct}%;"></div>
        </div>
      </div>
    `).join('');

    const decisionsHtml = td.decisions.map((d, i) => `
      <div class="td-dec-row">
        <div class="td-dec-title">
          <span class="td-dec-num">0${i + 1}</span>
          <span>${d.title}</span>
        </div>
        <p class="td-dec-tradeoff"><strong>Trade-off:</strong> ${d.tradeoff}</p>
      </div>
    `).join('');

    const filesHtml = td.files.map(f => `
      <a href="${f.url}" target="_blank" rel="noopener noreferrer" class="td-file-chip ${f.isFile ? 'is-file' : ''}">
        ${f.label}
      </a>
    `).join('');

    panel.innerHTML = `
      <div class="td-panel-head">
        <div class="td-panel-head-main">
          <div class="td-meta-row">
            <span class="pill pill-accent pill-xs">${td.category}</span>
            <span class="td-freshness">${td.freshness}</span>
          </div>
          <h3 class="td-title">${td.title}</h3>
          <p class="td-hook">${td.hook}</p>
        </div>
        <div class="td-head-actions">${actionsHtml}</div>
      </div>

      <div class="td-kpi-bar">${kpisHtml}</div>

      <div class="td-compact-grid">
        <div class="td-col">
          <div>
            <div class="td-block-h">The Problem &amp; Quantitative Signal</div>
            <p class="td-prose">${td.problem}</p>
            <div class="funnel-bars">${barsHtml}</div>
          </div>
          <div class="analysis-callout">
            <span class="analysis-badge">My analysis</span>
            <p>${td.myAnalysis}</p>
          </div>
        </div>

        <div class="td-col">
          <div>
            <div class="td-block-h">Key Decisions &amp; Trade-Offs</div>
            <div class="td-decisions-compact">${decisionsHtml}</div>
          </div>
          <div class="td-files-box">
            <div class="td-block-h">Project Files, Decks &amp; Live Links</div>
            <div class="td-files-list">${filesHtml}</div>
          </div>
        </div>
      </div>

      <div class="td-metrics-strip">
        <div class="td-metric-pill">
          <span class="td-metric-pill-lbl is-ns">North Star Metric</span>
          <div class="td-metric-pill-val">${td.metricsStrip.northStar}</div>
        </div>
        <div class="td-metric-pill">
          <span class="td-metric-pill-lbl">Leading Indicators</span>
          <div class="td-metric-pill-val">${td.metricsStrip.leading}</div>
        </div>
        <div class="td-metric-pill">
          <span class="td-metric-pill-lbl is-gr">Guardrails</span>
          <div class="td-metric-pill-val">${td.metricsStrip.guardrail}</div>
        </div>
      </div>

      <div class="td-panel-foot">
        <span class="prod-footer-meta">Sources &amp; primary research artifacts linked above</span>
        <button type="button" class="case-open" data-td-modal="${td.id}">
          Open full PRD &amp; rollout modal →
        </button>
      </div>
    `;

    const modalTrigger = panel.querySelector('[data-td-modal]');
    if (modalTrigger) {
      modalTrigger.addEventListener('click', () => {
        const triggerBtn = document.createElement('button');
        triggerBtn.setAttribute('data-open-case', td.id);
        // Dispatch directly via existing modal click handler if bound, or open via helper
        if (window.__openPortfolioCase) window.__openPortfolioCase(td.id);
      });
    }
  }

  const layoutButtons = document.querySelectorAll('[data-td-layout]');
  const shell = document.getElementById('teardown-shell');
  const tabList = document.getElementById('teardown-tabs');
  if (layoutButtons.length && shell) {
    layoutButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        const mode = btn.getAttribute('data-td-layout');
        const isTop = mode === 'top';
        shell.classList.toggle('td-shell--top', isTop);
        if (tabList) {
          tabList.setAttribute('aria-orientation', isTop ? 'horizontal' : 'vertical');
        }
        layoutButtons.forEach(b => {
          const active = b === btn;
          b.classList.toggle('active', active);
          b.setAttribute('aria-pressed', active ? 'true' : 'false');
        });
      });
    });
  }

  tabButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const target = btn.getAttribute('data-td-tab');
      tabButtons.forEach(b => {
        const active = b === btn;
        b.classList.toggle('active', active);
        b.setAttribute('aria-selected', active ? 'true' : 'false');
      });
      renderTeardown(target);
    });
  });

  const initialBtn = document.querySelector('[data-td-tab].active') || tabButtons[0];
  if (initialBtn) {
    renderTeardown(initialBtn.getAttribute('data-td-tab'));
  }
}

function initBeyondInteractions() {
  // Endorsement switcher tabs
  const tabs = document.querySelectorAll('[data-endorse-tab]');
  const panels = document.querySelectorAll('[data-endorse-panel]');
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const target = tab.getAttribute('data-endorse-tab');
      tabs.forEach(t => {
        const active = t === tab;
        t.classList.toggle('active', active);
        t.setAttribute('aria-selected', active ? 'true' : 'false');
      });
      panels.forEach(p => {
        p.classList.toggle('active', p.getAttribute('data-endorse-panel') === target);
      });
    });
  });

  // Interactive How I Operate accordion
  const accItems = document.querySelectorAll('#beyond-accordion .acc-item');
  accItems.forEach(item => {
    const trigger = item.querySelector('.acc-trigger');
    const icon = item.querySelector('.acc-icon');
    if (!trigger) return;
    trigger.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      accItems.forEach(other => {
        other.classList.remove('open');
        const btn = other.querySelector('.acc-trigger');
        const ic = other.querySelector('.acc-icon');
        if (btn) btn.setAttribute('aria-expanded', 'false');
        if (ic) ic.textContent = '+';
      });
      if (!isOpen) {
        item.classList.add('open');
        trigger.setAttribute('aria-expanded', 'true');
        if (icon) icon.textContent = '−';
      }
    });
  });
}

/* ===================================================================
   4. Theme Toggle (Light / Dark Mode Persisted)
   =================================================================== */
function initTheme() {
  const toggleBtn = document.getElementById('theme-toggle');
  const moonIcon = document.getElementById('theme-icon-moon');
  const sunIcon = document.getElementById('theme-icon-sun');
  if (!toggleBtn) return;

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    if (moonIcon && sunIcon) {
      moonIcon.style.display = theme === 'dark' ? 'none' : 'block';
      sunIcon.style.display = theme === 'dark' ? 'block' : 'none';
    }
  }

  const saved = localStorage.getItem('ss-portfolio-theme');
  applyTheme(saved || 'light');

  toggleBtn.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme') || 'light';
    const next = current === 'dark' ? 'light' : 'dark';
    applyTheme(next);
    localStorage.setItem('ss-portfolio-theme', next);
  });
}

/* ===================================================================
   5. Mobile Menu & 1-Click Copy Email
   =================================================================== */
function initMobileNav() {
  const btn = document.getElementById('mobile-menu-btn');
  const menu = document.getElementById('nav-links');
  if (!btn || !menu) return;

  btn.addEventListener('click', () => {
    const isOpen = menu.classList.toggle('open');
    btn.setAttribute('aria-expanded', String(isOpen));
  });

  menu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      menu.classList.remove('open');
      btn.setAttribute('aria-expanded', 'false');
    });
  });
}

function initCopyEmail() {
  const email = 'saurabhsawarkar59@gmail.com';
  document.querySelectorAll('[data-copy-email]').forEach(btn => {
    btn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(email);
        showToast('Copied saurabhsawarkar59@gmail.com');
      } catch {
        const temp = document.createElement('input');
        temp.value = email;
        document.body.appendChild(temp);
        temp.select();
        document.execCommand('copy');
        document.body.removeChild(temp);
        showToast('Copied saurabhsawarkar59@gmail.com');
      }
    });
  });
}

let toastTimer;
function showToast(message) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('show');
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => {
    toast.classList.remove('show');
  }, 2400);
}

/**
 * Structured Editorial News Content Repository (Sample Development Edition)
 *
 * Designed with a clean headless CMS schema so a future Next.js Admin Panel
 * and Flutter mobile application can consume identical records over JSON APIs.
 *
 * Note: Content below is structured sample editorial copy for layout and
 * functional verification until live newsroom feeds are connected.
 */

export const NEWS_ARTICLES = [
  {
    id: "art-101",
    title:
      "Grid Modernization Corridors Set New Benchmarks for Inter-State Renewable Transmission",
    subtitle:
      "High-voltage direct current links across western and northern states aim to cut curtailment losses ahead of peak summer demand.",
    slug: "grid-modernization-corridors-interstate-renewable-transmission",
    excerpt:
      "Engineering audits across newly commissioned substations point to faster balancing between solar-rich western districts and northern industrial load centers.",
    content: [
      {
        type: "paragraph",
        text: "Power transmission planners have completed commissioning tests on two high-capacity inter-regional substations designed to move midday solar generation from arid western parks toward northern manufacturing belts with minimal line loss.",
      },
      {
        type: "paragraph",
        text: "Senior grid engineers reviewing quarterly dispatch telemetry noted that reactive power compensation and automated battery buffering at terminal nodes reduced voltage fluctuations during rapid cloud-cover transitions.",
      },
      {
        type: "heading",
        text: "Balancing Peak Evening Demand",
      },
      {
        type: "paragraph",
        text: "While daytime generation capacity has expanded steadily over the past five years, state load-dispatch centers continue to prioritize evening ramp-rate stability between 6:00 PM and 10:00 PM.",
      },
      {
        type: "quote",
        text: "Reliable transmission corridors matter as much as generation parks; without synchronized substations, clean electrons never reach the factory floor on time.",
      },
      {
        type: "image",
        src: "/images/news/national-rail.jpg",
        alt: "Modern electrified rail corridor and overhead transmission infrastructure in morning light",
        caption:
          "Electrified transit and high-voltage grid corridors increasingly share land-use planning frameworks across regional belts.",
      },
      {
        type: "paragraph",
        text: "State utilities are expected to publish revised open-access wheeling schedules early next quarter, allowing medium-scale industrial clusters to contract hybrid round-the-clock supply directly.",
      },
    ],
    category: "national",
    tags: ["Infrastructure", "Energy Grid", "Public Policy", "Clean Power"],
    author: {
      name: "Ananya Deshmukh",
      role: "Infrastructure Correspondent",
      location: "New Delhi",
    },
    featuredImage: {
      src: "/images/banners/editorial-lead.jpg",
      alt: "Classical sandstone administrative avenue and civic buildings in New Delhi under morning sunlight",
      caption:
        "Policy planners in the capital finalized inter-state transmission coordination protocols this week. (Sample Editorial Archive)",
      credit: "Editorial Photo Desk",
    },
    publishedAt: "2026-12-18T07:30:00+05:30",
    updatedAt: "2026-12-18T10:15:00+05:30",
    status: "published",
    heroLead: true,
    featured: true,
    breaking: true,
    trending: true,
    trendingRank: 1,
    seoTitle:
      "Grid Modernization Corridors Set New Benchmarks for Renewable Transmission",
    seoDescription:
      "Sample editorial report examining inter-state HVDC transmission links, substation balancing, and evening grid reliability.",
  },
  {
    id: "art-102",
    title:
      "Regional Rapid Rail Extensions Cut Commuter Transit Times Across NCR Satellites",
    subtitle:
      "Integrated multimodal station concourses connect suburban bus bays directly to high-frequency electric trainsets.",
    slug: "regional-rapid-rail-extensions-commuter-transit-ncr",
    excerpt:
      "New suburban interchange hubs are shifting daily white-collar commuters away from congested arterial highways.",
    content: [
      {
        type: "paragraph",
        text: "Commuters travelling between outer industrial townships and central business districts recorded nearly forty percent shorter door-to-door journeys this month following timetable synchronization along newly opened elevated viaducts.",
      },
      {
        type: "paragraph",
        text: "Urban transport researchers tracking farebox data observed sustained weekday ridership growth, driven largely by integrated QR ticketing across metro feeders and regional coaches.",
      },
      {
        type: "heading",
        text: "Last-Mile Feeder Integration",
      },
      {
        type: "paragraph",
        text: "Municipal authorities have demarcated dedicated electric shuttle bays beneath four major elevated stations, reducing pedestrian road crossings during peak morning arrivals.",
      },
    ],
    category: "national",
    tags: ["Railways", "Urban Mobility", "Public Transit"],
    author: {
      name: "Raghavendra Kulkarni",
      role: "Transport & Urban Affairs Editor",
      location: "New Delhi",
    },
    featuredImage: {
      src: "/images/news/national-rail.jpg",
      alt: "Modern passenger train moving along an elevated railway viaduct in soft daylight",
      caption:
        "Elevated regional rail corridors are easing pressure on peri-urban highways. (Sample Editorial Archive)",
      credit: "Editorial Photo Desk",
    },
    publishedAt: "2026-12-18T06:45:00+05:30",
    updatedAt: null,
    status: "published",
    heroLead: false,
    featured: true,
    breaking: true,
    trending: true,
    trendingRank: 3,
    seoTitle: "Regional Rapid Rail Extensions Cut Commuter Transit Times",
    seoDescription:
      "Analysis of multimodal transit stations and elevated rail commuter trends across satellite townships.",
  },
  {
    id: "art-103",
    title:
      "Maritime Trade Delegates Align on Digital Customs Protocols at Indo-Pacific Forum",
    subtitle:
      "Port authorities across twelve coastal nations agree to pilot paperless bills of lading to shorten container dwell times.",
    slug: "maritime-trade-delegates-digital-customs-indo-pacific",
    excerpt:
      "Standardized electronic manifests could trim port clearance delays by up to eighteen hours for perishable and electronics cargo.",
    content: [
      {
        type: "paragraph",
        text: "Trade envoys and port logistics directors concluded a three-day working summit with a joint framework for interoperable electronic bills of lading across major maritime hubs.",
      },
      {
        type: "paragraph",
        text: "Under the pilot roadmap, participating customs agencies will validate cryptographic cargo manifests prior to vessel berthing, curbing redundant paper inspections at terminal gates.",
      },
      {
        type: "heading",
        text: "Supply-Chain Predictability",
      },
      {
        type: "paragraph",
        text: "Shipping analysts noted that cold-chain agricultural exporters stand to gain the most from predictable berth turnarounds during seasonal harvest peaks.",
      },
    ],
    category: "international",
    tags: ["Trade", "Maritime", "Diplomacy", "Indo-Pacific"],
    author: {
      name: "Meera Subramanian",
      role: "Diplomatic Affairs Correspondent",
      location: "Singapore / New Delhi",
    },
    featuredImage: {
      src: "/images/news/international-summit.jpg",
      alt: "Diplomatic conference delegates seated around a multilateral roundtable hall",
      caption:
        "Working-group sessions focused on customs interoperability and coastal logistics. (Sample Editorial Archive)",
      credit: "Editorial Photo Desk",
    },
    publishedAt: "2026-12-17T20:10:00+05:30",
    updatedAt: "2026-12-18T08:00:00+05:30",
    status: "published",
    heroLead: false,
    featured: true,
    breaking: false,
    trending: true,
    trendingRank: 2,
    seoTitle: "Maritime Trade Delegates Align on Digital Customs Protocols",
    seoDescription:
      "Coastal trade delegates endorse interoperable electronic manifests to reduce port container dwell times.",
  },
  {
    id: "art-104",
    title:
      "Parliamentary Standing Panel Reviews Municipal Bond Disclosure Standards",
    subtitle:
      "Committee members urge uniform quarterly audit templates to widen institutional participation in city water and sanitation projects.",
    slug: "parliamentary-panel-reviews-municipal-bond-disclosure-standards",
    excerpt:
      "Lawmakers examine how clearer credit-rating covenants can help mid-sized cities finance civic infrastructure sustainably.",
    content: [
      {
        type: "paragraph",
        text: "A bipartisan parliamentary panel reviewing urban finance mechanisms recommended standardized accrual accounting disclosures for civic corporations seeking capital market bond issuances.",
      },
      {
        type: "paragraph",
        text: "Witnesses from municipal treasury departments testified that timely publication of property-tax collection ratios significantly lowers borrowing spreads.",
      },
      {
        type: "quote",
        text: "Transparent municipal balance sheets are the strongest anchor for long-term domestic pension capital.",
      },
      {
        type: "paragraph",
        text: "The committee's draft observations will be tabled ahead of the upcoming budget consultations with state urban development ministries.",
      },
    ],
    category: "politics",
    tags: ["Parliament", "Urban Governance", "Municipal Finance"],
    author: {
      name: "Siddharth Verma",
      role: "Political Bureau Chief",
      location: "New Delhi",
    },
    featuredImage: {
      src: "/images/news/politics-assembly.jpg",
      alt: "Sandstone legislative colonnade and portico steps in natural morning light",
      caption:
        "Standing committee deliberations centered on civic fiscal accountability. (Sample Editorial Archive)",
      credit: "Editorial Photo Desk",
    },
    publishedAt: "2026-12-17T18:40:00+05:30",
    updatedAt: null,
    status: "published",
    heroLead: false,
    featured: true,
    breaking: true,
    trending: false,
    seoTitle:
      "Parliamentary Panel Reviews Municipal Bond Disclosure Standards",
    seoDescription:
      "Committee examines standardized municipal accounting rules to support city infrastructure bonds.",
  },
  {
    id: "art-105",
    title:
      "Domestic First-Class Pacers Adapt Seam Strategies on Reinforced Winter Pitches",
    subtitle:
      "Selectors weigh workload management and red-ball reverse swing skills ahead of the winter home Test calendar.",
    slug: "domestic-pacers-adapt-seam-strategies-winter-pitches",
    excerpt:
      "Bowling coaches point to disciplined fuller lengths and wrist-position consistency as decisive factors in recent Ranji Trophy rounds.",
    content: [
      {
        type: "paragraph",
        text: "Early morning moisture across northern domestic venues has rewarded fast bowlers willing to pitch the ball fuller rather than relying solely on short-of-a-length containment.",
      },
      {
        type: "paragraph",
        text: "Data analysts attached to state cricket associations noted a measurable rise in fourth-stump seam movement during the opening ninety minutes of play.",
      },
      {
        type: "heading",
        text: "Rotation and Red-Ball Depth",
      },
      {
        type: "paragraph",
        text: "With a compressed multi-format international schedule ahead, conditioning staff are emphasizing gradual red-ball over-load progression for emerging twenty-something seamers.",
      },
    ],
    category: "sports",
    tags: ["Cricket", "Test Match", "Domestic Sports", "Bowling Analysis"],
    author: {
      name: "Kabir Sengupta",
      role: "Senior Sports Writer",
      location: "Kolkata",
    },
    featuredImage: {
      src: "/images/news/sports-cricket.jpg",
      alt: "Sunlit cricket stadium outfield and pitch during a red-ball match",
      caption:
        "Morning sessions have placed renewed emphasis on disciplined seam presentation. (Sample Editorial Archive)",
      credit: "Editorial Photo Desk",
    },
    publishedAt: "2026-12-18T08:15:00+05:30",
    updatedAt: null,
    status: "published",
    heroLead: false,
    featured: false,
    breaking: false,
    trending: true,
    trendingRank: 4,
    seoTitle: "Domestic Pacers Adapt Seam Strategies on Winter Pitches",
    seoDescription:
      "Tactical breakdown of red-ball seam movement and bowler workload planning in domestic cricket.",
  },
  {
    id: "art-106",
    title:
      "Cyber Forensics Units Expand Rapid Freeze Protocols for Digital Payment Fraud",
    subtitle:
      "Inter-bank messaging coordination aims to intercept layered mule transfers within the golden first two hours of reporting.",
    slug: "cyber-forensics-units-rapid-freeze-digital-payment-fraud",
    excerpt:
      "Specialized state cyber cells report improved recovery rates when victims log transaction reference numbers immediately via national helplines.",
    content: [
      {
        type: "paragraph",
        text: "State cyber-crime investigation wings have upgraded real-time API integration with clearing banks to place provisional holds on suspicious layered transfers before funds exit domestic rails.",
      },
      {
        type: "paragraph",
        text: "Prosecutors briefing metropolitan magistrates emphasized that preserving device metadata and original UPI reference logs remains essential for securing convictions.",
      },
      {
        type: "heading",
        text: "Public Awareness on Verification",
      },
      {
        type: "paragraph",
        text: "Law enforcement advisories continue to remind citizens that judicial summonses and regulatory notices are never settled through instant video-call transfers.",
      },
    ],
    category: "crime",
    tags: ["Cyber Security", "Law Enforcement", "Judicial Process"],
    author: {
      name: "Prashant Nair",
      role: "Legal & Crime Correspondent",
      location: "Bengaluru",
    },
    featuredImage: {
      src: "/images/news/crime-courthouse.jpg",
      alt: "Stone colonnade of a heritage High Court courthouse building in daylight",
      caption:
        "Specialized benches and cyber cells are tightening digital evidence chains. (Sample Editorial Archive)",
      credit: "Editorial Photo Desk",
    },
    publishedAt: "2026-12-17T16:20:00+05:30",
    updatedAt: null,
    status: "published",
    heroLead: false,
    featured: false,
    breaking: false,
    trending: false,
    seoTitle: "Cyber Forensics Units Expand Rapid Freeze Protocols",
    seoDescription:
      "How inter-bank coordination and digital evidence standards are shaping cyber-fraud investigations.",
  },
  {
    id: "art-107",
    title:
      "Mid-Cap Manufacturing Capex Sustains Credit Growth Amid Disciplined Balance Sheets",
    subtitle:
      "Corporate treasury filings show precision engineering and specialty chemicals firms funding plant upgrades primarily through internal accruals.",
    slug: "mid-cap-manufacturing-capex-sustains-credit-growth",
    excerpt:
      "Commercial lenders report steady appetite for working capital and brownfield expansion across Tier-2 industrial corridors.",
    content: [
      {
        type: "paragraph",
        text: "Quarterly financial disclosures from listed industrial component makers reveal measured capital expenditure focused on automated CNC lines, captive solar rooftops, and export-compliant testing labs.",
      },
      {
        type: "paragraph",
        text: "Unlike earlier investment cycles marked by stretched debt-to-equity ratios, chief financial officers have largely kept leverage conservative while lengthening supplier credit visibility.",
      },
      {
        type: "quote",
        text: "Order books are healthiest among suppliers who pair cost discipline with traceable quality certifications.",
      },
      {
        type: "paragraph",
        text: "Market economists expect capacity utilization readings above seventy-five percent to trigger selective greenfield announcements in the next fiscal year.",
      },
    ],
    category: "business-finance",
    tags: ["Markets", "Manufacturing", "Banking", "Capex"],
    author: {
      name: "Devika Menon",
      role: "Markets & Banking Editor",
      location: "Mumbai",
    },
    featuredImage: {
      src: "/images/news/business-exchange.jpg",
      alt: "Modern glass financial district towers in Mumbai under clear morning sky",
      caption:
        "Institutional analysts track steady brownfield investment across industrial sectors. (Sample Editorial Archive)",
      credit: "Editorial Photo Desk",
    },
    publishedAt: "2026-12-18T09:00:00+05:30",
    updatedAt: "2026-12-18T11:05:00+05:30",
    status: "published",
    heroLead: false,
    featured: true,
    breaking: true,
    trending: true,
    trendingRank: 5,
    seoTitle:
      "Mid-Cap Manufacturing Capex Sustains Credit Growth and Balance Sheet Health",
    seoDescription:
      "Analysis of industrial capital expenditure, internal accruals, and corporate credit trends.",
  },
  {
    id: "art-108",
    title:
      "Regional Cinema Restorations Draw Full-House Audiences at Heritage Film Festivals",
    subtitle:
      "Archival 4K photochemical transfers revive landmark mid-century screenplays for younger urban cinephiles.",
    slug: "regional-cinema-restorations-draw-audiences-film-festivals",
    excerpt:
      "Sound engineers and film preservationists collaborate to rescue nitrate and acetate reels across southern and eastern archives.",
    content: [
      {
        type: "paragraph",
        text: "Curated retrospectives of restored black-and-white and early Eastmancolor classics have emerged as unexpected box-office highlights across repertory cinemas this winter.",
      },
      {
        type: "paragraph",
        text: "Archivists leading frame-by-frame stabilization emphasize that preserving original magnetic soundtracks requires careful humidity control long before digital scanning begins.",
      },
      {
        type: "heading",
        text: "A New Generation of Film Literacy",
      },
      {
        type: "paragraph",
        text: "Post-screening discussions with cinematographers and screenwriters have drawn university film clubs eager to study natural lighting and long-take staging.",
      },
    ],
    category: "entertainment",
    tags: ["Cinema", "Film Preservation", "Arts & Culture"],
    author: {
      name: "Nandita Chatterjee",
      role: "Culture & Cinema Critic",
      location: "Pune",
    },
    featuredImage: {
      src: "/images/news/entertainment-cinema.jpg",
      alt: "Warmly lit theatre auditorium stage and cinema projection hall during rehearsal",
      caption:
        "Repertory theatres are witnessing renewed demand for restored classics. (Sample Editorial Archive)",
      credit: "Editorial Photo Desk",
    },
    publishedAt: "2026-12-17T14:00:00+05:30",
    updatedAt: null,
    status: "published",
    heroLead: false,
    featured: false,
    breaking: false,
    trending: false,
    seoTitle:
      "Regional Cinema Restorations Draw Audiences at Heritage Film Festivals",
    seoDescription:
      "How 4K film archival restorations are introducing classic regional cinema to new audiences.",
  },
  {
    id: "art-109",
    title:
      "Domestic Semiconductor Packaging Labs Expand Reliability Testing for Automotive Chips",
    subtitle:
      "Outsourced assembly and verification teams focus on thermal-cycling certification for electric two-wheeler powertrains.",
    slug: "domestic-semiconductor-packaging-labs-automotive-chips",
    excerpt:
      "Precision testing benches in southern technology corridors shorten qualification timelines for power-management integrated circuits.",
    content: [
      {
        type: "paragraph",
        text: "Semiconductor assembly and test engineers have commissioned new thermal-shock and vibration chambers tailored specifically for silicon-carbide and power-management modules used in light electric vehicles.",
      },
      {
        type: "paragraph",
        text: "Industry executives point out that localizing failure-analysis labs trims weeks off back-and-forth shipping delays between Indian vehicle makers and overseas wafer foundries.",
      },
      {
        type: "heading",
        text: "Workforce Specialization",
      },
      {
        type: "paragraph",
        text: "Engineering institutes partnered with cleanroom operators are introducing hands-on metrology fellowships for postgraduate electronics graduates.",
      },
    ],
    category: "technology",
    tags: ["Semiconductors", "EV Hardware", "Deep Tech"],
    author: {
      name: "Vikramaditya Rao",
      role: "Technology & Science Editor",
      location: "Hyderabad",
    },
    featuredImage: {
      src: "/images/news/technology-semiconductor.jpg",
      alt: "Cleanroom semiconductor engineer inspecting silicon wafers under laboratory lighting",
      caption:
        "Reliability validation labs are becoming critical links in domestic hardware supply chains. (Sample Editorial Archive)",
      credit: "Editorial Photo Desk",
    },
    publishedAt: "2026-12-18T07:50:00+05:30",
    updatedAt: null,
    status: "published",
    heroLead: false,
    featured: true,
    breaking: false,
    trending: true,
    trendingRank: 6,
    seoTitle:
      "Domestic Semiconductor Packaging Labs Expand Automotive Chip Testing",
    seoDescription:
      "A closer look at thermal reliability testing and workforce training in Indian semiconductor packaging labs.",
  },
  {
    id: "art-110",
    title:
      "Public Universities Adopt Open-Source Computational Notebooks Across Undergraduate Sciences",
    subtitle:
      "Curriculum boards integrate reproducible data analysis alongside foundational laboratory coursework.",
    slug: "public-universities-open-source-computational-notebooks",
    excerpt:
      "Faculty workshops across state campuses prepare physics, economics, and biology departments for hands-on quantitative modules.",
    content: [
      {
        type: "paragraph",
        text: "Academic councils at several state-funded universities have approved updated undergraduate syllabi that pair classical laboratory experiments with open-source statistical and simulation notebooks.",
      },
      {
        type: "paragraph",
        text: "Department heads say eliminating proprietary software licensing barriers ensures students from smaller district colleges work with identical analytical tools as metropolitan campuses.",
      },
      {
        type: "paragraph",
        text: "Regional library consortia are simultaneously digitizing out-of-print vernacular science primers to accompany first-year transition courses.",
      },
    ],
    category: "education",
    tags: ["Higher Education", "Science Curriculum", "Open Source"],
    author: {
      name: "Dr. Shalini Krishnan",
      role: "Education & Research Reporter",
      location: "Chennai",
    },
    featuredImage: {
      src: "/images/news/education-library.jpg",
      alt: "University reading room with sunlit wooden desks and bookshelves",
      caption:
        "University reading halls and digital commons are evolving together. (Sample Editorial Archive)",
      credit: "Editorial Photo Desk",
    },
    publishedAt: "2026-12-17T11:30:00+05:30",
    updatedAt: null,
    status: "published",
    heroLead: false,
    featured: false,
    breaking: false,
    trending: false,
    seoTitle:
      "Public Universities Adopt Open-Source Computational Notebooks in Sciences",
    seoDescription:
      "How state universities are modernizing undergraduate science curricula with open-source tools.",
  },
  {
    id: "art-111",
    title:
      "Preventive Cardiology Clinics Emphasize Early Lipid Screening in Young Urban Adults",
    subtitle:
      "Public health researchers urge annual metabolic checkups combined with sleep hygiene and resistance movement.",
    slug: "preventive-cardiology-clinics-early-lipid-screening",
    excerpt:
      "Multicenter hospital registries highlight how lifestyle stress and sedentary commutes compound genetic predisposition.",
    content: [
      {
        type: "paragraph",
        text: "Preventive medicine specialists reviewing outpatient registries across tier-one hospitals note that routine lipid and fasting glucose profiling in adults aged twenty-five to thirty-five catches silent risk markers years earlier.",
      },
      {
        type: "paragraph",
        text: "Clinical nutritionists advise replacing ultra-processed convenience snacks with traditional whole-grain, legume, and seasonal produce patterns rather than pursuing restrictive crash diets.",
      },
      {
        type: "quote",
        text: "Small, repeatable habits—thirty minutes of brisk walking and consistent sleep windows—outperform short bursts of intense exertion.",
      },
    ],
    category: "health-lifestyle",
    tags: ["Preventive Health", "Cardiology", "Public Health", "Wellness"],
    author: {
      name: "Aparna Joshi",
      role: "Health & Medical Correspondent",
      location: "Pune",
    },
    featuredImage: {
      src: "/images/news/health-clinic.jpg",
      alt: "Medical clinician reviewing diagnostic laboratory samples in bright hospital daylight",
      caption:
        "Preventive diagnostics clinics are expanding routine metabolic screening programs. (Sample Editorial Archive)",
      credit: "Editorial Photo Desk",
    },
    publishedAt: "2026-12-17T09:15:00+05:30",
    updatedAt: null,
    status: "published",
    heroLead: false,
    featured: false,
    breaking: false,
    trending: false,
    seoTitle:
      "Preventive Cardiology Clinics Emphasize Early Lipid Screening",
    seoDescription:
      "Medical researchers highlight early metabolic screening, nutrition, and sustainable movement habits.",
  },
  {
    id: "art-112",
    title:
      "Central Bank Liquidity Operations Anchor Short-Term Money Market Rates Ahead of Quarter End",
    subtitle:
      "Treasury desks welcome predictable variable-rate repo auctions as seasonal tax outflows peak.",
    slug: "central-bank-liquidity-operations-anchor-money-market-rates",
    excerpt:
      "Bond yields traded in a narrow band after fine-tuning operations smoothed overnight call-money volatility.",
    content: [
      {
        type: "paragraph",
        text: "Fixed-income dealers reported orderly trading across sovereign benchmark bonds following scheduled liquidity injections timed to offset corporate advance-tax outflows.",
      },
      {
        type: "paragraph",
        text: "Economists observing banking system liquidity expect overnight weighted call rates to hug the policy corridor smoothly into the final fortnight of the calendar year.",
      },
    ],
    category: "business-finance",
    tags: ["Monetary Policy", "Bonds", "Liquidity"],
    author: {
      name: "Devika Menon",
      role: "Markets & Banking Editor",
      location: "Mumbai",
    },
    featuredImage: {
      src: "/images/news/business-exchange.jpg",
      alt: "Financial district towers reflecting morning light",
      caption:
        "Fixed-income desks noted calmer overnight funding spreads this week. (Sample Editorial Archive)",
      credit: "Editorial Photo Desk",
    },
    publishedAt: "2026-12-16T17:10:00+05:30",
    updatedAt: null,
    status: "published",
    heroLead: false,
    featured: false,
    breaking: false,
    trending: false,
    seoTitle:
      "Central Bank Liquidity Operations Anchor Money Market Rates",
    seoDescription:
      "Sovereign bond yields and overnight money-market stability amid advance-tax outflows.",
  },
  {
    id: "art-113",
    title:
      "European Energy Planners Accelerate Cross-Border Grid Storage Auctions",
    subtitle:
      "Utility regulators coordinate pumped-hydro and battery reserves to stabilize winter wholesale electricity pricing.",
    slug: "european-energy-planners-cross-border-grid-storage",
    excerpt:
      "Joint interconnectors allow Nordic hydro reservoirs to backstop continental wind troughs more efficiently.",
    content: [
      {
        type: "paragraph",
        text: "Energy ministries across northern and central Europe announced synchronized capacity tenders for utility-scale storage projects paired with subsea interconnectors.",
      },
      {
        type: "paragraph",
        text: "Market monitors report that clearer revenue-floor contracts have drawn pension funds back into long-duration grid flexibility assets.",
      },
    ],
    category: "international",
    tags: ["Global Energy", "Europe", "Grid Storage"],
    author: {
      name: "Meera Subramanian",
      role: "Diplomatic Affairs Correspondent",
      location: "London / New Delhi",
    },
    featuredImage: {
      src: "/images/news/international-summit.jpg",
      alt: "International policy roundtable meeting room",
      caption:
        "Cross-border regulatory alignment topped the winter energy summit agenda. (Sample Editorial Archive)",
      credit: "Editorial Photo Desk",
    },
    publishedAt: "2026-12-16T13:45:00+05:30",
    updatedAt: null,
    status: "published",
    heroLead: false,
    featured: false,
    breaking: false,
    trending: false,
    seoTitle:
      "European Energy Planners Accelerate Cross-Border Grid Storage Auctions",
    seoDescription:
      "How synchronized battery and hydro tenders aim to stabilize winter power markets.",
  },
  {
    id: "art-114",
    title:
      "Digital Public Infrastructure Standards Gain Interest Among Emerging Market Ministries",
    subtitle:
      "Open-API consent frameworks and verifiable credentials anchor technical exchange delegations.",
    slug: "digital-public-infrastructure-standards-emerging-markets",
    excerpt:
      "Policy architects examine modular identity and instant-settlement rails built around open governance.",
    content: [
      {
        type: "paragraph",
        text: "Visiting digital governance delegations spent this week reviewing open-protocol payment switches and consent-based document lockers designed for high-volume public services.",
      },
      {
        type: "paragraph",
        text: "Engineers stressed that avoiding vendor lock-in through open specifications allows smaller nations to deploy localized modules incrementally.",
      },
    ],
    category: "technology",
    tags: ["Digital Public Infrastructure", "Open APIs", "Governance Tech"],
    author: {
      name: "Vikramaditya Rao",
      role: "Technology & Science Editor",
      location: "Bengaluru",
    },
    featuredImage: {
      src: "/images/news/technology-semiconductor.jpg",
      alt: "Technology laboratory environment in clean daylight",
      caption:
        "Open-protocol architectures remain central to technical cooperation talks. (Sample Editorial Archive)",
      credit: "Editorial Photo Desk",
    },
    publishedAt: "2026-12-16T10:20:00+05:30",
    updatedAt: null,
    status: "published",
    heroLead: false,
    featured: false,
    breaking: false,
    trending: false,
    seoTitle:
      "Digital Public Infrastructure Standards Gain Interest Globally",
    seoDescription:
      "Modular open-API public digital rails draw technical delegations from emerging economies.",
  },
];

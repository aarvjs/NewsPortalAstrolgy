/**
 * Horoscope Data Module — Schema-Driven Content Store
 *
 * Each entry conforms to the unified CMS/API schema shared with the future
 * Next.js Admin Panel and Flutter mobile client:
 * { id, zodiacSlug, date, period, career, business, finance, love, health, luckyNumber, luckyColour }
 */

export const HOROSCOPE_PERIODS = [
  { key: "daily", label: "Daily Rashifal" },
  { key: "weekly", label: "Weekly Outlook" },
  { key: "monthly", label: "Monthly Forecast" },
];

export const HOROSCOPE_EDITION_DATE = "2026-12-18";

export const HOROSCOPE_RECORDS = [
  // MESH
  {
    id: "mesh-daily-2026-12-18",
    zodiacSlug: "mesh",
    date: HOROSCOPE_EDITION_DATE,
    period: "daily",
    career:
      "Clear direction arrives in morning meetings; present your structured proposal early before schedules tighten. Avoid rushing colleagues who require verified figures.",
    business:
      "Independent ventures benefit from reviewing pending vendor terms. Hold back on impulsive expansion until logistics estimates are confirmed in writing.",
    finance:
      "Steady cash flow allows minor debt reduction today. Defer speculative trades and prioritize routine savings transfers.",
    love:
      "Candid conversation dissolves a lingering misunderstanding. Listening without interrupting strengthens mutual trust at home.",
    health:
      "Channel high physical energy into brisk walking or stretching; avoid late-evening caffeine to protect restorative sleep.",
    luckyNumber: "9",
    luckyColour: "Vermilion Crimson",
  },
  {
    id: "mesh-weekly-2026-12-18",
    zodiacSlug: "mesh",
    date: HOROSCOPE_EDITION_DATE,
    period: "weekly",
    career:
      "Mid-week brings recognition from senior leadership for steady execution on a stalled project. Collaborative handoffs succeed best on Thursday.",
    business:
      "Client inquiries pick up around mid-week. Focus on service quality and delivery timelines rather than discounting rates.",
    finance:
      "Unexpected household maintenance may require a modest reserve draw. Keep discretionary spending disciplined through the weekend.",
    love:
      "Shared domestic planning brings warmth. Singles may reconnect with an acquaintance through a cultural or academic gathering.",
    health:
      "Consistent hydration and neck-shoulder mobility counteract long hours at a desk.",
    luckyNumber: "1",
    luckyColour: "Copper Ochre",
  },
  {
    id: "mesh-monthly-2026-12-18",
    zodiacSlug: "mesh",
    date: HOROSCOPE_EDITION_DATE,
    period: "monthly",
    career:
      "A formative month for establishing authority in cross-functional teams. Document milestones carefully to support year-end evaluations.",
    business:
      "Long-term partnerships negotiated this month carry durable upside if governance clauses are clearly articulated.",
    finance:
      "Balanced portfolio reviews yield clarity. Reallocate idle liquidity toward conservative, predictable instruments.",
    love:
      "Patience deepens long-standing bonds; family elders appreciate attentive visits and unhurried dialogue.",
    health:
      "Prioritize structured meal timings and seasonal rest to sustain stamina.",
    luckyNumber: "3",
    luckyColour: "Warm Saffron",
  },

  // VRISHABH
  {
    id: "vrishabh-daily-2026-12-18",
    zodiacSlug: "vrishabh",
    date: HOROSCOPE_EDITION_DATE,
    period: "daily",
    career:
      "Methodical focus sets you apart today. Complete archival reviews or financial reconciliations before taking on new assignments.",
    business:
      "Retail, hospitality, and design-led enterprises experience steady patronage. Maintain consistent visual and service standards.",
    finance:
      "Favorable day for reviewing long-term fixed deposits or recurring obligations. Avoid lending without clear repayment dates.",
    love:
      "Quiet gestures of care carry more weight than grand promises. An unhurried evening meal restores harmony.",
    health:
      "Pay attention to throat warmth and vocal rest; warm herbal infusions support comfort.",
    luckyNumber: "6",
    luckyColour: "Ivory Cream",
  },
  {
    id: "vrishabh-weekly-2026-12-18",
    zodiacSlug: "vrishabh",
    date: HOROSCOPE_EDITION_DATE,
    period: "weekly",
    career:
      "Measured diplomacy helps resolve a departmental bottleneck. Your reputation for reliability invites a broader advisory role.",
    business:
      "Inventory audits completed early in the week prevent supply friction later in the month.",
    finance:
      "Steady inflow balances modest celebratory expenses. Review recurring subscriptions for quiet savings.",
    love:
      "Harmony prevails when expectations around weekend travel are discussed openly in advance.",
    health:
      "Gentle morning walks outdoors restore mental steadiness and posture.",
    luckyNumber: "2",
    luckyColour: "Sage Olive",
  },
  {
    id: "vrishabh-monthly-2026-12-18",
    zodiacSlug: "vrishabh",
    date: HOROSCOPE_EDITION_DATE,
    period: "monthly",
    career:
      "Consolidation takes precedence over rapid pivots. Deepening domain mastery prepares you for upcoming leadership openings.",
    business:
      "Real-estate, craft, and artisanal enterprises benefit from patient brand stewardship rather than hurried promotions.",
    finance:
      "Real assets and conservative savings show quiet resilience. Keep tax records organized ahead of deadlines.",
    love:
      "Domestic tranquility grows through shared creative or culinary rituals at home.",
    health:
      "Maintain balanced nutrition and avoid late-night rich meals.",
    luckyNumber: "8",
    luckyColour: "Sandstone Beige",
  },

  // MITHUN
  {
    id: "mithun-daily-2026-12-18",
    zodiacSlug: "mithun",
    date: HOROSCOPE_EDITION_DATE,
    period: "daily",
    career:
      "Written communication, editorial reviews, and client briefings flow smoothly. Double-check numerical attachments before sending final drafts.",
    business:
      "Media, consulting, and trade intermediaries uncover fresh leads through attentive follow-up calls.",
    finance:
      "Small miscellaneous outlays can add up; track digital payments carefully throughout the afternoon.",
    love:
      "Playful wit eases tension. Share an article, book, or exhibition plan to spark lively evening conversation.",
    health:
      "Step away from screens every hour to rest your eyes and calm mental chatter.",
    luckyNumber: "5",
    luckyColour: "Emerald Slate",
  },
  {
    id: "mithun-weekly-2026-12-18",
    zodiacSlug: "mithun",
    date: HOROSCOPE_EDITION_DATE,
    period: "weekly",
    career:
      "Short work travel or inter-city coordination yields useful contacts. Prioritize one primary deliverable instead of splitting focus.",
    business:
      "Digital storefront updates and clearer product copy improve customer conversion mid-week.",
    finance:
      "Review short-term credit balances; clearing small dues brings welcome peace of mind.",
    love:
      "Clarity replaces ambiguity when both partners state their schedules plainly.",
    health:
      "Breathing exercises (pranayama) before sleep reduce restlessness.",
    luckyNumber: "4",
    luckyColour: "Mint Celadon",
  },
  {
    id: "mithun-monthly-2026-12-18",
    zodiacSlug: "mithun",
    date: HOROSCOPE_EDITION_DATE,
    period: "monthly",
    career:
      "Skill acquisition and cross-disciplinary research open unexpected doors. Publishing or presenting insights elevates your profile.",
    business:
      "Partnerships thrive on transparent reporting cadences and clear division of responsibilities.",
    finance:
      "Diversified income streams require disciplined bookkeeping this month.",
    love:
      "Intellectual companionship anchors romantic relationships; sibling and friend circles remain supportive.",
    health:
      "Guard against irregular sleep hours during busy workweeks.",
    luckyNumber: "7",
    luckyColour: "Soft Amber",
  },

  // KARK
  {
    id: "kark-daily-2026-12-18",
    zodiacSlug: "kark",
    date: HOROSCOPE_EDITION_DATE,
    period: "daily",
    career:
      "Trust measured judgment during team discussions. A quiet observation you raise helps colleagues avoid an overlooked compliance detail.",
    business:
      "Family-run and community-focused businesses benefit from personal outreach to long-standing patrons.",
    finance:
      "Focus on domestic budgeting and prudent liquidity. Avoid emotional purchases late in the day.",
    love:
      "Tenderness and attentive presence comfort loved ones. Home feels especially grounding this evening.",
    health:
      "Warm, freshly prepared meals support digestion; prioritize calm evenings.",
    luckyNumber: "2",
    luckyColour: "Pearl White",
  },
  {
    id: "kark-weekly-2026-12-18",
    zodiacSlug: "kark",
    date: HOROSCOPE_EDITION_DATE,
    period: "weekly",
    career:
      "Behind-the-scenes preparation pays off when leadership seeks dependable stewardship mid-week.",
    business:
      "Supplier relationships strengthen through timely settlements and courteous dialogue.",
    finance:
      "Property or home-improvement planning advances steadily with realistic cost ceilings.",
    love:
      "Heartfelt reassurance deepens intimacy; old family memories bring shared warmth.",
    health:
      "Ensure adequate rest and gentle stretching to ease lower-back stiffness.",
    luckyNumber: "7",
    luckyColour: "Moonstone Silver",
  },
  {
    id: "kark-monthly-2026-12-18",
    zodiacSlug: "kark",
    date: HOROSCOPE_EDITION_DATE,
    period: "monthly",
    career:
      "Emotional composure gives you an edge in sensitive negotiations. Mentoring junior teammates brings quiet satisfaction.",
    business:
      "Steady retention of core clients matters more than chasing volatile seasonal trends.",
    finance:
      "Build your emergency reserve methodically; conservative choices outperform haste.",
    love:
      "Domestic harmony deepens when personal boundaries and family commitments are balanced thoughtfully.",
    health:
      "Water-based exercise or evening walks help regulate mood and energy.",
    luckyNumber: "4",
    luckyColour: "Pale Lavender",
  },

  // SINGH
  {
    id: "singh-daily-2026-12-18",
    zodiacSlug: "singh",
    date: HOROSCOPE_EDITION_DATE,
    period: "daily",
    career:
      "Leadership visibility is high today. Present solutions with poise while crediting team contributors openly.",
    business:
      "Creative direction, brand stewardship, and executive pitches command genuine attention.",
    finance:
      "Balanced prospects; resist status-driven spending and evaluate major commitments carefully.",
    love:
      "Warm generosity lights up personal interactions. Let go of minor pride to welcome affection.",
    health:
      "Maintain strong posture and take a brisk sunlit walk to sustain vitality.",
    luckyNumber: "1",
    luckyColour: "Antique Gold",
  },
  {
    id: "singh-weekly-2026-12-18",
    zodiacSlug: "singh",
    date: HOROSCOPE_EDITION_DATE,
    period: "weekly",
    career:
      "A pivotal presentation or board review rewards thorough preparation. Keep supporting evidence concise.",
    business:
      "Public-facing campaigns gain organic momentum when rooted in authentic craft.",
    finance:
      "Review annual insurance and long-term commitments before committing new capital.",
    love:
      "Planned cultural outings or shared artistic interests rekindle romance.",
    health:
      "Protect cardiovascular fitness with regular moderate exercise and lighter dinners.",
    luckyNumber: "9",
    luckyColour: "Burnished Marigold",
  },
  {
    id: "singh-monthly-2026-12-18",
    zodiacSlug: "singh",
    date: HOROSCOPE_EDITION_DATE,
    period: "monthly",
    career:
      "Authority grows when paired with humility. Key responsibilities entrusted to you this month shape next quarter's trajectory.",
    business:
      "Reputation-led referrals expand your reach across regional markets.",
    finance:
      "Disciplined allocation ensures celebratory expenses stay comfortably within budget.",
    love:
      "Mutual respect and thoughtful gestures anchor lasting companionship.",
    health:
      "Consistent sleep schedules preserve afternoon alertness.",
    luckyNumber: "5",
    luckyColour: "Royal Amber",
  },

  // KANYA
  {
    id: "kanya-daily-2026-12-18",
    zodiacSlug: "kanya",
    date: HOROSCOPE_EDITION_DATE,
    period: "daily",
    career:
      "Precision is your strongest asset today. Audit project timelines, refine documentation, and clear pending correspondence.",
    business:
      "Process improvements reduce operational waste and sharpen margins without extra overhead.",
    finance:
      "Favorable day for organizing receipts, tax filings, and systematic savings plans.",
    love:
      "Practical acts of service speak louder than lengthy debates. Avoid over-analyzing small remarks.",
    health:
      "Balanced fiber-rich meals and mindful breaks prevent midday fatigue.",
    luckyNumber: "5",
    luckyColour: "Muted Jade",
  },
  {
    id: "kanya-weekly-2026-12-18",
    zodiacSlug: "kanya",
    date: HOROSCOPE_EDITION_DATE,
    period: "weekly",
    career:
      "Analytical clarity helps untangle a complex client brief. Colleagues rely on your calm troubleshooting.",
    business:
      "Quality-control checks completed now prevent costly rework later.",
    finance:
      "Modest, steady returns reward patience; avoid chasing unfamiliar high-risk schemes.",
    love:
      "Quiet reliability builds lasting reassurance in close relationships.",
    health:
      "Establish an ergonomic workspace routine to protect wrists and lower back.",
    luckyNumber: "6",
    luckyColour: "Warm Taupe",
  },
  {
    id: "kanya-monthly-2026-12-18",
    zodiacSlug: "kanya",
    date: HOROSCOPE_EDITION_DATE,
    period: "monthly",
    career:
      "Sustained craftsmanship earns respect across departments. Consider formalizing standard operating guides for your team.",
    business:
      "Advisory, healthcare, and precision-service sectors see steady, repeat demand.",
    finance:
      "Thorough expense audits reveal meaningful annual savings opportunities.",
    love:
      "Patience and gentle humor soften perfectionist tendencies at home.",
    health:
      "Daily walking and regular sleep routines keep immunity resilient.",
    luckyNumber: "3",
    luckyColour: "Forest Sage",
  },

  // TULA
  {
    id: "tula-daily-2026-12-18",
    zodiacSlug: "tula",
    date: HOROSCOPE_EDITION_DATE,
    period: "daily",
    career:
      "Diplomatic tact bridges differing viewpoints in afternoon discussions. Co-authored initiatives gain traction.",
    business:
      "Legal, design, and partnership-driven ventures benefit from fair, transparent negotiations.",
    finance:
      "Maintain equilibrium between aesthetic upgrades and core savings targets.",
    love:
      "Graceful conversation restores balance; mutual appreciation deepens romantic ease.",
    health:
      "Stay well hydrated and prioritize gentle evening decompression away from noise.",
    luckyNumber: "6",
    luckyColour: "Dusty Rose",
  },
  {
    id: "tula-weekly-2026-12-18",
    zodiacSlug: "tula",
    date: HOROSCOPE_EDITION_DATE,
    period: "weekly",
    career:
      "Collaborative partnerships mature when roles and deliverables are clearly documented.",
    business:
      "Refining customer presentation and packaging enhances perceived value organically.",
    finance:
      "Joint household budgets benefit from an open, calm mid-week review.",
    love:
      "Social invitations bring warmth; meaningful one-on-one time remains essential.",
    health:
      "Balance seated work with hip and lumbar mobility stretches.",
    luckyNumber: "7",
    luckyColour: "Soft Ivory",
  },
  {
    id: "tula-monthly-2026-12-18",
    zodiacSlug: "tula",
    date: HOROSCOPE_EDITION_DATE,
    period: "monthly",
    career:
      "Decisiveness complements your natural fairness. Commit firmly to one strategic priority.",
    business:
      "Cross-firm alliances succeed when contractual expectations are balanced equitably.",
    finance:
      "Steady progress in clearing joint obligations frees bandwidth for next year's goals.",
    love:
      "Shared appreciation for art, music, and thoughtful conversation enriches partnerships.",
    health:
      "Moderation in sweets and late-night socializing supports sustained energy.",
    luckyNumber: "2",
    luckyColour: "Powder Lavender",
  },

  // VRISHCHIK
  {
    id: "vrishchik-daily-2026-12-18",
    zodiacSlug: "vrishchik",
    date: HOROSCOPE_EDITION_DATE,
    period: "daily",
    career:
      "Deep research and quiet preparation uncover critical details others missed. Keep strategic plans confidential until finalized.",
    business:
      "Investigative consulting, analytics, and restructuring assignments yield strong outcomes.",
    finance:
      "Review shared assets, insurance nominations, and debt terms with calm precision.",
    love:
      "Sincere emotional honesty deepens loyalty; avoid testing partners through silence.",
    health:
      "Adequate water intake and quiet evening reflection steady mental intensity.",
    luckyNumber: "9",
    luckyColour: "Deep Maroon",
  },
  {
    id: "vrishchik-weekly-2026-12-18",
    zodiacSlug: "vrishchik",
    date: HOROSCOPE_EDITION_DATE,
    period: "weekly",
    career:
      "Resilience carries you through demanding deadlines; complex problems yield to focused persistence.",
    business:
      "Renegotiating legacy supplier contracts trims unnecessary recurring costs.",
    finance:
      "Recovery of a delayed payment or tax adjustment strengthens liquidity.",
    love:
      "Transformative talks clear old doubts and establish firmer mutual commitment.",
    health:
      "Mindful breathing helps release jaw and shoulder tension.",
    luckyNumber: "8",
    luckyColour: "Burgundy Plum",
  },
  {
    id: "vrishchik-monthly-2026-12-18",
    zodiacSlug: "vrishchik",
    date: HOROSCOPE_EDITION_DATE,
    period: "monthly",
    career:
      "A decisive period of inner clarity and purposeful transition. Let finished chapters close gracefully.",
    business:
      "Long-horizon research and intellectual property stewardship pay steady dividends.",
    finance:
      "Prudent risk management protects capital during market fluctuations.",
    love:
      "Depth of trust grows when vulnerability is met with patience.",
    health:
      "Restorative sleep and balanced routines counter overwork.",
    luckyNumber: "4",
    luckyColour: "Obsidian Bronze",
  },

  // DHANU
  {
    id: "dhanu-daily-2026-12-18",
    zodiacSlug: "dhanu",
    date: HOROSCOPE_EDITION_DATE,
    period: "daily",
    career:
      "Broad perspective enriches team planning. Mentor younger colleagues while verifying practical timelines.",
    business:
      "Publishing, higher education, and interstate trade initiatives see encouraging inquiries.",
    finance:
      "Review travel or educational allocations thoughtfully before making advance bookings.",
    love:
      "Optimism and shared philosophical curiosity keep relationships lively and open.",
    health:
      "Outdoor movement and leg stretching counteract restless energy.",
    luckyNumber: "3",
    luckyColour: "Saffron Gold",
  },
  {
    id: "dhanu-weekly-2026-12-18",
    zodiacSlug: "dhanu",
    date: HOROSCOPE_EDITION_DATE,
    period: "weekly",
    career:
      "Academic, policy, or international collaborations move forward cleanly after Tuesday.",
    business:
      "Long-distance clients respond well to clear proposals anchored in verifiable deliverables.",
    finance:
      "Steady income supports thoughtful charitable or family contributions.",
    love:
      "Honest dialogue about future aspirations strengthens alignment.",
    health:
      "Prioritize liver-friendly light meals and steady morning hydration.",
    luckyNumber: "9",
    luckyColour: "Warm Ochre",
  },
  {
    id: "dhanu-monthly-2026-12-18",
    zodiacSlug: "dhanu",
    date: HOROSCOPE_EDITION_DATE,
    period: "monthly",
    career:
      "Expanding knowledge and credentials sets the stage for senior responsibilities ahead.",
    business:
      "Measured geographic or digital expansion succeeds when backed by local research.",
    finance:
      "Long-term investments benefit from disciplined periodic contributions.",
    love:
      "Shared journeys and cultural exploration bring enduring joy.",
    health:
      "Keep exercise consistent even during travel days.",
    luckyNumber: "1",
    luckyColour: "Turmeric Yellow",
  },

  // MAKAR
  {
    id: "makar-daily-2026-12-18",
    zodiacSlug: "makar",
    date: HOROSCOPE_EDITION_DATE,
    period: "daily",
    career:
      "Disciplined execution commands quiet respect. Tackle your most demanding administrative task first.",
    business:
      "Infrastructure, engineering, and institutional services progress steadily through structured follow-up.",
    finance:
      "Conservative asset stewardship remains favored; avoid rushed commitments.",
    love:
      "Show affection through dependable follow-through and unhurried presence after work.",
    health:
      "Protect knees and joints with gentle warm-ups and supportive footwear.",
    luckyNumber: "8",
    luckyColour: "Slate Charcoal",
  },
  {
    id: "makar-weekly-2026-12-18",
    zodiacSlug: "makar",
    date: HOROSCOPE_EDITION_DATE,
    period: "weekly",
    career:
      "Senior stakeholders recognize your steadiness under pressure. Document key milestones cleanly.",
    business:
      "Compliance readiness and clear audit trails open doors to institutional contracts.",
    finance:
      "Long-term retirement and reserve contributions stay well on track.",
    love:
      "Softening rigid schedules creates welcome warmth with family.",
    health:
      "Calcium-rich whole foods and consistent sleep support bone and nerve health.",
    luckyNumber: "4",
    luckyColour: "Deep Indigo",
  },
  {
    id: "makar-monthly-2026-12-18",
    zodiacSlug: "makar",
    date: HOROSCOPE_EDITION_DATE,
    period: "monthly",
    career:
      "Patient, brick-by-brick institution building delivers durable authority by month's end.",
    business:
      "Sustainable margins come from operational discipline rather than speculative volume.",
    finance:
      "Clear debt-reduction targets build tangible long-term security.",
    love:
      "Enduring loyalty and quiet respect fortify long-term partnerships.",
    health:
      "Balance intense work blocks with scheduled weekly rest.",
    luckyNumber: "10",
    luckyColour: "Stone Grey",
  },

  // KUMBH
  {
    id: "kumbh-daily-2026-12-18",
    zodiacSlug: "kumbh",
    date: HOROSCOPE_EDITION_DATE,
    period: "daily",
    career:
      "Original systems thinking helps streamline an outdated workflow. Share prototypes clearly with pragmatic teammates.",
    business:
      "Technology, civic innovation, and research collectives gain traction from community feedback.",
    finance:
      "Audit digital subscriptions and automated transfers to keep cash flow transparent.",
    love:
      "Respecting personal space while staying emotionally present keeps connections effortless.",
    health:
      "Prioritize calf and ankle circulation with regular standing breaks.",
    luckyNumber: "11",
    luckyColour: "Misty Violet",
  },
  {
    id: "kumbh-weekly-2026-12-18",
    zodiacSlug: "kumbh",
    date: HOROSCOPE_EDITION_DATE,
    period: "weekly",
    career:
      "Peer networks and professional guilds yield timely technical insights mid-week.",
    business:
      "Modernizing legacy client workflows differentiates your offering meaningfully.",
    finance:
      "Maintain prudent reserves before funding experimental tools or side projects.",
    love:
      "Friendship forms the sturdy foundation of romantic harmony this week.",
    health:
      "Limit late-evening screen brightness to support deep circadian rest.",
    luckyNumber: "7",
    luckyColour: "Steel Blue",
  },
  {
    id: "kumbh-monthly-2026-12-18",
    zodiacSlug: "kumbh",
    date: HOROSCOPE_EDITION_DATE,
    period: "monthly",
    career:
      "Forward-looking reform ideas earn allies when paired with clear implementation steps.",
    business:
      "Platform and collaborative networks mature steadily through disciplined governance.",
    finance:
      "Balanced diversification protects against sudden sector shifts.",
    love:
      "Shared civic or creative causes bring like-minded people closer.",
    health:
      "Consistent hydration and fresh air restore mental clarity.",
    luckyNumber: "4",
    luckyColour: "Muted Plum",
  },

  // MEEN
  {
    id: "meen-daily-2026-12-18",
    zodiacSlug: "meen",
    date: HOROSCOPE_EDITION_DATE,
    period: "daily",
    career:
      "Creative intuition pairs well with structured deadlines today. Capture ideas in writing before morning meetings.",
    business:
      "Design, wellness, publishing, and advisory practices benefit from empathetic client listening.",
    finance:
      "Keep receipts organized and avoid vague verbal financial commitments.",
    love:
      "Gentle empathy and attentive kindness dissolve unspoken worries.",
    health:
      "Protect foot comfort and enjoy quiet evening reading to unwind.",
    luckyNumber: "3",
    luckyColour: "Seafoam Mist",
  },
  {
    id: "meen-weekly-2026-12-18",
    zodiacSlug: "meen",
    date: HOROSCOPE_EDITION_DATE,
    period: "weekly",
    career:
      "Quiet focus away from distractions allows meaningful progress on long-form writing or design.",
    business:
      "Ethical clarity and clear boundaries protect creative margins.",
    finance:
      "Review charitable giving and recurring commitments calmly.",
    love:
      "Poetic gestures and serene shared time deepen emotional closeness.",
    health:
      "Prioritize restful sleep and gentle evening mindfulness.",
    luckyNumber: "7",
    luckyColour: "Soft Lilac",
  },
  {
    id: "meen-monthly-2026-12-18",
    zodiacSlug: "meen",
    date: HOROSCOPE_EDITION_DATE,
    period: "monthly",
    career:
      "Synthesizing diverse viewpoints positions you as a thoughtful bridge-builder in your organization.",
    business:
      "Authentic storytelling resonates strongly with discerning audiences.",
    finance:
      "Gradual, steady accumulation beats impulsive financial moves.",
    love:
      "Compassion and clear communication nurture lasting peace at home.",
    health:
      "Maintain steady hydration and protect quiet restorative mornings.",
    luckyNumber: "12",
    luckyColour: "Champagne Gold",
  },
];

export const DAILY_PANCHANG_SNAPSHOT = {
  dateLabel: "18 December 2026",
  vikramSamvat: "2083",
  masa: "Margashirsha",
  paksha: "Shukla Paksha",
  nakshatra: "Uttara Bhadrapada",
  editorialNote:
    "Daily Rashifal insights are prepared from traditional Chandra Rashi (Moon Sign) editorial frameworks for reflective guidance.",
};

export function getHoroscopeForRashi(zodiacSlug, period = "daily") {
  return (
    HOROSCOPE_RECORDS.find(
      (record) => record.zodiacSlug === zodiacSlug && record.period === period
    ) || null
  );
}

export function getAllHoroscopesByRashi(zodiacSlug) {
  return {
    daily: getHoroscopeForRashi(zodiacSlug, "daily"),
    weekly: getHoroscopeForRashi(zodiacSlug, "weekly"),
    monthly: getHoroscopeForRashi(zodiacSlug, "monthly"),
  };
}

export function getAllDailyHoroscopes() {
  return HOROSCOPE_RECORDS.filter((record) => record.period === "daily");
}

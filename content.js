// All case content below is ORIGINAL — written for this project, not extracted from any
// uploaded casebook. The `company` field names a real consulting firm purely as a filter
// tag (matching the reference app's pattern); it does not claim the case is that firm's
// actual interview question. The `college` field similarly tags which prep-style/difficulty
// tradition the case is modeled after — it is not a claim of verbatim sourcing.
// See README.md "Adding your own cases" for the IP note on using real casebook text instead.

const CASES = [
  { id:'bfsi-easy', title:'NeoBank Customer Churn', type:'Growth', difficulty:'Easy', sector:'BFSI', company:'Bain & Co.', college:'FMS',
    problem:"A digital-first neobank in India has seen its monthly user churn rate double over the last two quarters. The CEO wants to understand why, and what to do about it. How would you approach this?",
    facts:[
      {label:'Scale', value:'2.4M monthly active users; churn moved from 3% to 6% per month.'},
      {label:'Core product', value:'Zero-balance savings account bundled with UPI payments.'},
      {label:'Churn profile', value:'Most churned users had opened their account fewer than 90 days earlier.'},
      {label:'Internal changes', value:'No pricing or feature changes were made in the period.'},
      {label:'Market context', value:'A well-funded competitor launched a cashback UPI product 4 months ago.'}
    ],
    solutionSteps:[
      'Segment the churn: split by account age and product usage before theorizing about causes.',
      'The data shows churn is concentrated in the <90-day cohort — this points to an onboarding/stickiness problem, not a broad product failure.',
      'Overlay the timeline: the churn spike lines up with the competitor\'s cashback launch — build the hypothesis that new users are being poached before habits form.',
      'Size it: estimate revenue-at-risk per churned user (interest float + future cross-sell), to know how much a fix is worth funding.',
      'Recommend two moves — a time-boxed retention offer to match the competitive pressure, and a redesigned first-90-day journey that builds a habit before users are up for grabs.'
    ]},
  { id:'bfsi-mod', title:'Term Insurance Cross-Sell Decline', type:'Growth', difficulty:'Moderate', sector:'BFSI', company:'McKinsey & Co.', college:'IIMA',
    problem:"A large private bank's term-insurance cross-sell attach rate (insurance sold per new savings account) has fallen from 18% to 11% year-on-year. The retail banking head wants a plan to recover it within two quarters.",
    facts:[
      {label:'Growth mix', value:'New-to-bank accounts are up 22% YoY, almost entirely via digital onboarding rather than branches.'},
      {label:'Channel gap', value:'Digitally onboarded customers attach insurance at 4%, versus 24% for branch-onboarded customers.'},
      {label:'Sales motion today', value:'Insurance is sold almost entirely through in-branch relationship-manager conversations.'},
      {label:'Digital journey', value:'No digital insurance-selling journey exists yet.'},
      {label:'Constraint', value:'Compliance requires a documented needs-analysis step before any insurance sale.'}
    ],
    solutionSteps:[
      'First isolate whether this is a same-channel decline or a mix-shift — check attach rate within each channel separately.',
      'It\'s a mix shift: branch attach rate hasn\'t moved, but the fastest-growing channel (digital) converts at near-zero because it has no sales motion at all.',
      'Root cause: the entire insurance sale today assumes a human RM conversation, which digital users never have.',
      'Design the fix: a compliant digital needs-analysis + insurance-selling flow, triggered as a post-onboarding nudge.',
      'Size the upside: even 10% digital attach, at current digital volumes, is a material swing in blended attach rate.',
      'Flag the risks: compliance sign-off lead time, journey drop-off risk, and channel conflict with branch RMs incentivized on insurance today.'
    ]},
  { id:'fmcg-easy', title:'Regional Biscuit Brand Margin Squeeze', type:'Profitability', difficulty:'Easy', sector:'FMCG', company:'Kearney', college:'SRCC',
    problem:"A regional biscuit manufacturer's gross margin has fallen from 34% to 27% over the past year despite flat revenue. The founder wants to understand the drivers and get margins back.",
    facts:[
      {label:'Revenue vs. volume', value:'Revenue is flat at ₹210 Cr, but volume is actually up 6% — average realization per unit has fallen.'},
      {label:'Input costs', value:'Wheat flour and palm oil costs have risen materially over the year.'},
      {label:'Distribution', value:'Distributor margins are unchanged.'},
      {label:'Fixed costs', value:'No major new fixed costs were added.'},
      {label:'Pricing action', value:'Price cuts were made on the "economy" value SKU line, to defend share against a new low-cost entrant.'}
    ],
    solutionSteps:[
      'Bridge the margin fall into two buckets: cost inflation impact and price/mix impact.',
      'The value-SKU price cuts explain most of the mix drag; input cost inflation explains the rest.',
      'Frame the real decision as a trade-off: volume/share defended versus margin given up to defend it.',
      'Lay out options: selective price pass-through on non-economy SKUs, input-cost hedging or reformulation, or a portion-size adjustment instead of a further price cut.',
      'Recommend a blended path and a monitoring metric: contribution margin per SKU family, tracked monthly.'
    ]},
  { id:'fmcg-mod', title:'D2C Skincare Brand: Path to Profitable Growth', type:'Profitability', difficulty:'Moderate', sector:'FMCG', company:'BCG', college:'XLRI',
    problem:"A three-year-old D2C skincare brand has grown revenue 3x but is burning more cash every quarter. The board wants a path to profitability without killing growth.",
    facts:[
      {label:'Acquisition cost', value:'Customer acquisition cost (CAC) has risen 65% over 18 months, driven by paid social.'},
      {label:'Retention', value:'Repeat purchase rate within 6 months is 22%, versus a category benchmark of roughly 35%.'},
      {label:'Unit economics', value:'Contribution margin per order is positive, but thin once CAC is amortized over just one order.'},
      {label:'Product mix', value:'A single hero SKU (a serum) drives 70% of first orders, with low attach to other products.'},
      {label:'Retention infrastructure', value:'No loyalty or subscription program exists today.'}
    ],
    solutionSteps:[
      'Reframe the problem: it isn\'t "CAC is too high" in isolation, it\'s "CAC versus LTV," and LTV is being suppressed by weak repeat purchase.',
      'Diagnose the repeat-rate gap: single-SKU dependency plus zero retention mechanism.',
      'Lay out two lever families: reduce effective CAC (channel/organic mix, referral), or raise LTV (cross-sell bundles, subscription).',
      'Prioritize LTV levers first — they compound and are more controllable than paid-channel costs.',
      'Recommend a subscription pilot on the hero SKU plus a starter bundle, with an explicit CAC-payback target of 2 quarters.'
    ]},
  { id:'tech-easy', title:'SaaS Free-to-Paid Conversion Drop', type:'Growth', difficulty:'Easy', sector:'Tech', company:'Accenture Strategy', college:'FMS',
    problem:"A project-management SaaS tool's free-trial-to-paid conversion rate has dropped from 14% to 9% over the last two quarters, even as trial sign-ups have grown. The head of growth wants to know why, and what to do.",
    facts:[
      {label:'Funnel volume', value:'Trial sign-ups are up 80% quarter-on-quarter, after a new content-marketing/SEO push.'},
      {label:'Audience shift', value:'New sign-ups skew toward solo users and very small teams (under 3 people), versus the historical base of 10–50 person teams.'},
      {label:'Value proposition', value:'The core product value proposition centers on team-collaboration features.'},
      {label:'Product changes', value:'Onboarding flow and pricing have not changed.'},
      {label:'Support signal', value:'Support ticket volume per trial has not meaningfully changed.'}
    ],
    solutionSteps:[
      'Check whether this is a true rate decline or a mix effect: compare conversion within the same audience segment over time.',
      'Likely finding: solo/small-team sign-ups convert far lower, since the core value prop (collaboration) barely applies to them.',
      'Root cause: a top-of-funnel channel change pulled in a lower-fit audience, not a weaker product.',
      'Lay out options: a solo-friendly value path and pricing tier, retargeted SEO content, or onboarding branched by team size.',
      'Recommend segmenting onboarding by team size at signup, with a lightweight solo tier as a wedge, while tightening acquisition targeting back toward team buyers.'
    ]},
  { id:'tech-mod', title:'Quick-Commerce Dark Store Unit Economics', type:'Profitability', difficulty:'Moderate', sector:'Tech', company:'LEK Consulting', college:'IIMA',
    problem:"A quick-commerce grocery app promises 10-minute delivery from neighborhood dark stores. Unit economics per order are currently negative. The COO wants a plan to reach per-order profitability within a year.",
    facts:[
      {label:'Order economics', value:'Average order value (AOV) is ₹380, with an ~18% gross margin on goods sold.'},
      {label:'Delivery cost', value:'Delivery cost (rider + last-mile) is ₹65 per order.'},
      {label:'Fixed cost allocation', value:'Dark-store fixed costs (rent, staff, inventory holding) allocate to roughly ₹55 per order at current volumes.'},
      {label:'Marketing cost', value:'Marketing and discounting cost roughly ₹40 per order.'},
      {label:'Capacity', value:'Order density per dark store can roughly double before a new store is needed in the same catchment.'}
    ],
    solutionSteps:[
      'Build the per-order P&L explicitly and state the current ₹ gap per order.',
      'Identify the biggest lever: fixed-cost allocation falls fastest with order density — quantify the effect at 2x density.',
      'Second lever: raise AOV through basket-building nudges.',
      'Third lever: taper marketing/discount spend per order as repeat customers replace paid acquisition.',
      'Recommend a sequenced plan — density first, then AOV, then marketing taper — with a per-order P&L checkpoint each quarter.'
    ]},
  { id:'health-easy', title:'Generic Drug Launch Pricing', type:'Pricing', difficulty:'Easy', sector:'Healthcare', company:'McKinsey & Co.', college:'SRCC',
    problem:"A generic pharmaceutical manufacturer is about to launch a generic version of a blockbuster diabetes drug as its patent expires next quarter. The pricing team wants a launch price recommendation.",
    facts:[
      {label:'Reference price', value:'The originator brand is currently priced at ₹45 per tablet.'},
      {label:'Competitive entry', value:'Two other generic manufacturers are also expected to launch within the same quarter.'},
      {label:'Cost base', value:'Manufacturing cost per tablet for this company is ₹6.'},
      {label:'Portfolio context', value:'This company already sells other diabetes-adjacent generics through the same distributor network.'},
      {label:'Regulation', value:'Government price-control rules cap generics at a ceiling tied to a market-average-price formula once three or more players exist.'}
    ],
    solutionSteps:[
      'Frame the decision correctly: the price-control ceiling kicks in once 3+ generics exist, so this is really about launch timing and initial positioning ahead of that ceiling.',
      'Benchmark likely competitor launch prices (typically 30-70% below brand) to anchor a plausible entry price.',
      'Weigh the portfolio angle: an aggressive low price grabs share fast but could drag down price expectations across the adjacent diabetes portfolio sold through the same channel.',
      'Quantify the trade-off between first-mover volume and margin given up, using the ₹6 cost base.',
      'Recommend a price near the top of the discount range to preserve portfolio pricing power, while moving fast on distribution ahead of the other two launches.'
    ]},
  { id:'retail-easy', title:'Marketplace Seller Churn', type:'Growth', difficulty:'Easy', sector:'Retail', company:'Bain & Co.', college:'XLRI',
    problem:"An online marketplace for handmade goods has seen seller (not buyer) churn rise sharply — active sellers listing at least one item per month have dropped 20% in two quarters. The marketplace's revenue depends on seller commissions. How would you investigate and fix this?",
    facts:[
      {label:'Pricing', value:'Commission rate has not changed.'},
      {label:'Demand side', value:'Buyer-side traffic and order volume are flat, not down.'},
      {label:'New feature', value:'A "boosted listing" paid promotion launched 2 quarters ago; adoption is high among top sellers, near-zero among small/new sellers.'},
      {label:'Exit survey', value:'Churned sellers most often cite "not enough visibility for my listings."'},
      {label:'Support signal', value:'Seller support tickets have risen, mostly about listing visibility and search ranking.'}
    ],
    solutionSteps:[
      'Separate demand-side and supply-side health: buyer traffic and orders are fine, so this is a seller-experience problem specifically.',
      'Connect the pieces: boosted listings likely pushed organic listings (mostly small sellers) down search results — matching both the exit-survey theme and the support tickets.',
      'Frame the tension: boosted listings are real revenue, but may be cannibalizing the seller base that makes the marketplace distinctive.',
      'Lay out options: cap how much boosted listings can dominate a page, add a new/small-seller discovery placement, or a low-cost visibility tier.',
      'Recommend a search-ranking rule guaranteeing a minimum share of organic placements per page, monitored against both seller retention and boosted-listing revenue.'
    ]},
  { id:'energy-mod', title:'EV Charging Network Utilization', type:'Profitability', difficulty:'Moderate', sector:'Energy', company:'Kearney', college:'FMS',
    problem:"A public EV charging network has expanded to 500 stations across a metro region, but average utilization per charger is only 8%, well below the 25% the business case assumed. The operations head wants a plan to close the gap.",
    facts:[
      {label:'Siting mix', value:'60% of stations are in shopping-mall/office-park lots; 40% are on highway corridors.'},
      {label:'Utilization split', value:'Highway-corridor chargers run at ~22% utilization; mall/office chargers run at ~2%.'},
      {label:'Pricing', value:'Same per-kWh price at every station regardless of location or time of day.'},
      {label:'Demand shift', value:'EV ownership has grown 3x in two years, concentrated in dense residential neighborhoods, not near current stations.'},
      {label:'Session behavior', value:'Mall/office sessions often sit occupying the charger well after charging completes ("charger squatting").'}
    ],
    solutionSteps:[
      'Don\'t average the utilization number — the 8% blend hides a huge gap between highway (22%) and mall/office (2%) sites; treat these as two problems.',
      'Diagnose the mall/office problem: siting mismatch (EV owners are in residential areas the network doesn\'t reach) compounded by charger squatting.',
      'Diagnose the highway shortfall as likely a scale-up/awareness curve rather than a structural issue, since it\'s already the stronger segment.',
      'Lay out fixes: time-based idle fees to free up squatted chargers, and redirecting new-station capital toward residential-adjacent locations.',
      'Recommend a two-part plan — idle fees now, capital redirection next — with utilization tracked separately by site type, not as one blended number.'
    ]},
  { id:'pricing-airline', title:'Airline Dynamic Fare Ladder', type:'Pricing', difficulty:'Moderate', sector:'Travel', company:'LEK Consulting', college:'IIMA',
    problem:"A regional airline's fare-ladder (the set of fare classes on each flight, from deep-discount to fully flexible) hasn't been redesigned in six years. Revenue per available seat kilometre (RASK) has been flat while competitors' has grown. The revenue-management head wants a redesign.",
    facts:[
      {label:'Current ladder', value:'Only 3 fare classes exist today: Saver, Standard, Flex — priced at fixed multiples of a base fare regardless of how full the flight is.'},
      {label:'Booking curve', value:'70% of seats sell in the Saver class, often selling out 3+ weeks before departure.'},
      {label:'Competitor behavior', value:'Competitors use 6-8 fare classes with prices that rise as departure nears and seats fill.'},
      {label:'Customer mix', value:'Roughly 55% leisure travelers (price-sensitive, book early) and 45% business/last-minute travelers (time-sensitive, book late).'},
      {label:'System constraint', value:'The airline\'s booking system can technically support unlimited fare classes; the limitation has been organizational, not technical.'}
    ],
    solutionSteps:[
      'Diagnose the core issue: with only 3 static classes, the airline can\'t capture the higher willingness-to-pay of late-booking business travelers once Saver sells out — that demand either pays a big jump to Flex or is lost to a competitor.',
      'Frame the fix as classic revenue management: more fare classes, priced to rise as the flight fills and departure nears, capture more of the demand curve.',
      'Quantify the opportunity: even a modest RASK lift on the 45% late-booking segment, applied across the network, is a material revenue gain — worth sizing with a simple ₹-per-seat estimate.',
      'Flag the practical risks: too many fare classes without dynamic controls can confuse booking agents and customers, and moving too aggressively upsets loyal leisure travelers who expect low Saver fares.',
      'Recommend a phased rollout — expand to 5-6 classes on the highest-demand routes first, monitor booking-curve shifts, then scale network-wide.'
    ]},
  { id:'coin-toss', title:'The Coin Toss Duel', type:'Unconventional', difficulty:'Easy', sector:'Puzzle', company:'Bain & Co.', college:'SRCC',
    problem:"Two players take turns flipping a fair coin, starting with Player A. The first player to flip heads wins. What is the probability that Player A wins? Walk through your reasoning out loud, the way you would in an interview.",
    facts:[
      {label:'Rules clarification', value:'Players alternate turns strictly — A, then B, then A, and so on — and the game only ends when someone flips heads.'},
      {label:'Coin fairness', value:'The coin is fair: 50% heads, 50% tails on every flip, independent of prior flips.'},
      {label:'What "win" means', value:'Whoever flips heads first wins; there is no scenario where the game ends in a draw.'},
      {label:'Interviewer intent', value:'The interviewer is testing structured probability reasoning and clean use of geometric series, not a memorized trick.'}
    ],
    solutionSteps:[
      'Set up the structure: A wins on turn 1 with probability 1/2. If both miss (probability 1/4), the game effectively restarts with A flipping again.',
      'Write it as a sum: P(A wins) = 1/2 + (1/4)(1/2) + (1/4)^2(1/2) + ... — a geometric series with first term 1/2 and common ratio 1/4.',
      'Sum the series: total = (1/2) / (1 - 1/4) = (1/2)/(3/4) = 2/3.',
      'Sanity-check with the simpler "recursive" framing: let p = P(A wins). Either A wins immediately (1/2), or both miss (1/4) and then B effectively becomes "A" in a fresh game, so B\'s win probability from there is p too, meaning A\'s remaining chance is (1-p). This gives p = 1/2 + 1/4(1-p), which also solves to p = 2/3.',
      'State the answer clearly: Player A wins with probability 2/3 — going first is a real, quantifiable advantage.'
    ]},
  { id:'metro-farecard', title:'Design the Metro Farecard', type:'Unconventional', difficulty:'Moderate', sector:'Public Sector', company:'Kearney', college:'XLRI',
    problem:"A city's metro authority is launching a new smart farecard system from scratch, replacing paper tickets. They've asked you to design the pricing and mechanics of the farecard — not just recommend a price, but design how the system should actually work.",
    facts:[
      {label:'Current state', value:'Paper single-journey tickets today, priced by distance band, with significant queuing at ticket counters during peak hours.'},
      {label:'Ridership goals', value:'The authority wants to grow ridership 20% over two years, partly to reduce road congestion.'},
      {label:'Fraud concern', value:'Paper tickets are easy to counterfeit; the authority loses an estimated 4% of fare revenue to fraud today.'},
      {label:'Equity mandate', value:'The city council has mandated that any new system must not disadvantage low-income riders who may not have smartphones or bank accounts.'},
      {label:'Peer examples', value:'Other cities\' smart cards typically combine a small per-tap discount versus paper fare with a stored-value top-up model.'}
    ],
    solutionSteps:[
      'Reframe "design a farecard" into three sub-decisions: pricing mechanics, distribution/top-up access, and fraud/security — each needs its own answer.',
      'Pricing mechanics: recommend a stored-value tap-in/tap-out model with a modest per-trip discount versus paper, plus a fare cap (e.g., a daily maximum) to reward frequent riders and nudge ridership growth.',
      'Distribution and equity: pair the smart card with cash top-up kiosks and physical card issuance at every station (not app-only), directly satisfying the low-income/no-smartphone mandate.',
      'Fraud and security: tap-in/tap-out with encrypted chips largely eliminates the counterfeiting problem paper tickets have, addressing the 4% leakage directly.',
      'Tie it back to the ridership goal: model how the fare cap and discount could plausibly move ridership toward the 20% target, and flag that the real growth driver may be convenience (no queuing) more than price alone.',
      'Close with an implementation sequence: pilot on one line first, measure fraud reduction and ridership lift, then scale network-wide.'
    ]},
  { id:'plastic-ban', title:'Should a City Ban Single-Use Plastic Bags?', type:'Unconventional', difficulty:'High', sector:'Public Policy', company:'McKinsey & Co.', college:'IIMA',
    problem:"A city council has asked for a recommendation on whether to ban single-use plastic shopping bags citywide. Build the case both for and against, and give a final recommendation with reasoning.",
    facts:[
      {label:'Current usage', value:'The city estimates 2 billion single-use bags are distributed annually by retailers.'},
      {label:'Retailer concern', value:'Small retailers worry a ban raises their costs if they must switch to paper or reusable alternatives.'},
      {label:'Prior precedent', value:'Two neighboring cities implemented similar bans 18 months ago; early data shows visible litter reduction but some consumer complaints about inconvenience.'},
      {label:'Alternative considered', value:'A per-bag fee (rather than outright ban) is also on the table as a softer policy option.'},
      {label:'Enforcement capacity', value:'The city\'s existing regulatory enforcement staff is already stretched thin monitoring other ordinances.'}
    ],
    solutionSteps:[
      'Structure the analysis around three lenses: environmental impact, economic impact (on retailers and consumers), and enforceability — rather than jumping straight to a yes/no.',
      'Environmental case for a ban: meaningful litter and waste reduction, supported by the neighboring cities\' early data.',
      'Economic case against an outright ban: real cost burden on small retailers, and consumer friction — a per-bag fee achieves a similar behavioral nudge with less disruption.',
      'Enforceability lens: a fee is far easier to enforce (it\'s a point-of-sale rule) than a full ban (which requires monitoring what materials are being handed out) — directly relevant given the city\'s stretched enforcement capacity.',
      'Weigh the trade-off explicitly: a full ban maximizes environmental impact but carries higher economic and enforcement cost; a fee is a more pragmatic middle path that still changes behavior.',
      'Recommend a phased approach: start with a meaningful per-bag fee citywide, revisit a full ban in 18-24 months once compliance data and retailer adaptation can be assessed — mirroring how the neighboring cities\' experience actually played out.'
    ]},
  { id:'airline-growth', title:'Regional Airline\'s Post-Pandemic Growth Plan', type:'Growth', difficulty:'High', sector:'Travel', company:'BCG', college:'FMS',
    problem:"A regional airline has recovered to pre-pandemic passenger volumes but its board wants an aggressive growth plan — targeting 40% more passengers within three years. The CEO has asked you to build the growth strategy.",
    facts:[
      {label:'Current network', value:'The airline flies 18 domestic routes from 2 hub cities, with an average aircraft utilization of 9 hours/day (industry leaders run 11-12).'},
      {label:'Fleet', value:'A fleet of 22 narrow-body aircraft; 4 more are on order and arriving over the next 18 months.'},
      {label:'Demand signal', value:'Load factors (seats filled) average 78% network-wide, but several routes run above 90% while a few run below 60%.'},
      {label:'Competitive context', value:'Two competitors have announced expansion into the airline\'s core hub cities within the next year.'},
      {label:'Capital constraint', value:'The board has capped new capital spend at the cost of the 4 aircraft already on order — no additional fleet purchases approved yet.'}
    ],
    solutionSteps:[
      'Break "40% more passengers" into its components: more seats (aircraft utilization, new routes) versus higher load factor (filling existing seats better) — these have very different cost profiles.',
      'Start with the cheapest lever: aircraft utilization is below industry-leading levels (9 vs 11-12 hours/day) — closing even part of that gap adds flying capacity with no new capital, directly usable given the board\'s constraint.',
      'Second lever: reallocate capacity from the sub-60% load-factor routes toward proven high-demand routes (90%+) and the 2 hub cities, rather than spreading the new aircraft thin across weak routes.',
      'Third lever: the 4 incoming aircraft should be deployed against the strongest new-route opportunities, informed by where competitors are NOT yet expanding, to avoid a capacity war in the same hub cities the competitors are entering.',
      'Size the combined effect roughly: utilization gains + load-factor reallocation + new aircraft on strong routes — check whether this plausibly reaches 40% before recommending anything requiring capital beyond what\'s approved.',
      'Recommend a sequenced 3-year plan prioritizing utilization and reallocation in year 1 (fast, cheap), new-aircraft route launches in year 2, and a re-evaluation of the capital cap in year 3 once results are visible.'
    ]},
  { id:'gym-entry', title:'Boutique Gym Chain Enters a New City', type:'Market Entry', difficulty:'Easy', sector:'Retail', company:'Accenture Strategy', college:'SRCC',
    problem:"A boutique fitness chain known for small-group strength-training classes wants to expand into a new city where it has no presence. The founder wants your view on whether and how to enter.",
    facts:[
      {label:'Current footprint', value:'12 studios in its home city, each profitable within 8 months of opening.'},
      {label:'Target city profile', value:'The new city has a population and income profile broadly similar to the home city.'},
      {label:'Competitive landscape', value:'Two large gym chains already operate there, plus a handful of independent boutique studios.'},
      {label:'Differentiation', value:'The brand\'s edge is small class sizes (max 10 people) and a specific strength-training methodology, not price.'},
      {label:'Real estate', value:'Studio-sized retail space in good neighborhoods is available but competitive to lease.'}
    ],
    solutionSteps:[
      'Frame the decision with a simple market-entry lens: is there unmet demand for this specific value proposition, and can the brand defend a position against existing players?',
      'Since the target city is demographically similar to the profitable home city, the underlying demand for the format is likely present — this de-risks the core "is there a market" question.',
      'The real differentiator versus the two large gym chains is the small-class, specialized-methodology format — existing independents may compete on niche appeal but likely lack the brand\'s proven playbook.',
      'Flag the real entry risk: securing well-located real estate at reasonable terms, given competitive leasing conditions.',
      'Recommend entry with 2-3 studios in the highest-demand neighborhoods first (not a citywide blitz), using the home-city 8-month profitability benchmark as the success gate before further expansion.'
    ]},
  { id:'multiplex-profit', title:'Multiplex Chain\'s Post-Streaming Profitability', type:'Profitability', difficulty:'High', sector:'Media', company:'LEK Consulting', college:'XLRI',
    problem:"A multiplex cinema chain's per-screen profitability has fallen 30% over three years as streaming has grown. The CFO wants a plan to restore profitability without assuming ticket volumes will simply recover.",
    facts:[
      {label:'Revenue mix', value:'Ticket sales are 55% of revenue, food & beverage 35%, advertising and other 10%.'},
      {label:'Occupancy trend', value:'Average seat occupancy has fallen from 32% to 21% over three years, concentrated in weekday off-peak showings.'},
      {label:'F&B economics', value:'Food & beverage carries a much higher margin than ticket sales, but F&B spend per moviegoer has been flat.'},
      {label:'Fixed costs', value:'Rent and staffing are largely fixed per screen regardless of occupancy, and make up the majority of costs.'},
      {label:'Real estate flexibility', value:'Several underperforming screens sit in malls where the chain could renegotiate space allocation with the mall owner.'}
    ],
    solutionSteps:[
      'Don\'t treat this as one problem — separate the fixed-cost-per-screen issue (worsened by falling occupancy) from the revenue-per-visitor issue (F&B spend flat despite high margin potential).',
      'On fixed costs: weekday off-peak occupancy has fallen hardest — consolidating or repurposing the worst-performing screens (using the mall renegotiation flexibility) directly reduces the fixed-cost drag.',
      'On revenue per visitor: since F&B carries higher margin than ticket sales and spend per visitor is flat, this is a real lever — bundling, upsell prompts at booking, or a loyalty program tied to F&B are worth sizing.',
      'Quantify roughly: even a modest per-visitor F&B spend increase, applied across current footfall, likely outweighs a proportionally larger ticket-price increase in margin terms — worth stating explicitly as the "so what."',
      'Address occupancy directly too: repurposing 1-2 weak screens per multiplex toward premium/experiential formats (recliners, private screenings) can command higher realization even at lower volume.',
      'Recommend a three-part plan — screen rationalization on the worst-performing weekday slots, an F&B-led revenue push, and selective premiumization — with per-screen profitability (not just total revenue) as the tracking metric.'
    ]},
  { id:'bakery-growth', title:'Neighborhood Bakery Chain Scaling Up', type:'Growth', difficulty:'Easy', sector:'FMCG', company:'Kearney', college:'FMS',
    problem:"A beloved neighborhood bakery with 3 outlets wants to scale to 20 outlets across the city within two years. The owner, who has never raised outside capital, wants your view on how to grow.",
    facts:[
      {label:'Current model', value:'Each outlet bakes fresh on-site daily; recipes depend heavily on the owner\'s personal oversight of quality.'},
      {label:'Profitability today', value:'Each of the 3 outlets is profitable, with strong repeat customers in its immediate neighborhood.'},
      {label:'Brand awareness', value:'Awareness is high within a 2km radius of each outlet but near-zero elsewhere in the city.'},
      {label:'Capital', value:'The owner wants to avoid outside investors and grow using outlet cash flow and modest bank financing only.'},
      {label:'Talent', value:'Training new bakers to match current quality currently takes about 4 months per hire.'}
    ],
    solutionSteps:[
      'Identify the core tension: the brand\'s strength (owner-dependent quality, hyper-local awareness) is also what makes rapid, self-funded scaling hard.',
      'Address the quality-scaling risk first, since it\'s the biggest threat to the brand: standardize recipes and build a structured training program to cut the 4-month ramp-up, rather than relying on the owner\'s direct oversight at every outlet.',
      'Address the funding constraint: with only cash flow and modest debt, a 3-to-20 outlet jump in two years is aggressive — recommend a slower, cash-flow-funded cadence (e.g., 4-5 new outlets per year) rather than the full 20 at once.',
      'Address the awareness gap: prioritize new outlet locations adjacent to or near existing ones first, so brand reputation can spread organically before jumping to entirely new parts of the city.',
      'Recommend a revised growth plan: cluster-based expansion (new outlets near existing ones), funded by outlet cash flow plus modest debt, paced to what the standardized-training pipeline can actually support — explicitly trading the 2-year timeline for a more defensible pace.'
    ]},
  { id:'ev-entry', title:'Global EV Maker Enters the Indian Market', type:'Market Entry', difficulty:'High', sector:'Automotive', company:'McKinsey & Co.', college:'IIMA',
    problem:"A global electric-vehicle manufacturer, established in North America and Europe, is deciding whether and how to enter the Indian passenger-car market. The board wants a market-entry recommendation.",
    facts:[
      {label:'Price positioning today', value:'The company\'s cheapest global model retails around $35,000 in its home markets.'},
      {label:'India price sensitivity', value:'The mass Indian passenger-car market is heavily concentrated below $15,000; the premium segment above $35,000 is a small fraction of total volume.'},
      {label:'Charging infrastructure', value:'Public EV charging infrastructure in India is growing but still concentrated in a handful of metro cities.'},
      {label:'Local competition', value:'Domestic manufacturers have launched EVs priced well below the global company\'s current lineup, though with shorter range.'},
      {label:'Policy environment', value:'The government offers import-duty concessions to EV makers who commit to local manufacturing within a set timeline.'}
    ],
    solutionSteps:[
      'Reframe the question: this isn\'t "enter or not" in the abstract — it\'s "at what price point and with what operating model," since the answer changes completely depending on that choice.',
      'Test premium-first entry: importing the existing global lineup targets only the small premium segment, limiting volume but requiring no new manufacturing investment or price repositioning.',
      'Test mass-market entry: capturing the larger volume opportunity below $15,000 requires either a new, cheaper model or local manufacturing to hit that price point — a much bigger commitment.',
      'Bring in the policy lever: import-duty concessions tied to local manufacturing make the mass-market path more economically viable than it would be on a pure-import basis — this changes the calculus meaningfully.',
      'Weigh the infrastructure constraint: limited charging infrastructure outside metros favors starting in metro-concentrated premium demand regardless of the pricing choice, which argues for a phased geographic rollout either way.',
      'Recommend a two-phase entry: launch premium-import models in metro cities first to build brand and service infrastructure, while committing to local manufacturing for a mass-market model to launch in phase two, capturing the duty concessions and the larger volume opportunity once ready.'
    ]},
  { id:'surge-pricing', title:'Ride-Hailing Surge Pricing Backlash', type:'Pricing', difficulty:'Easy', sector:'Tech', company:'Bain & Co.', college:'XLRI',
    problem:"A ride-hailing app's surge-pricing algorithm has triggered public backlash after fares spiked 4x during a transit strike, with riders and regulators accusing the company of price-gouging. The head of pricing wants a revised approach that still balances supply and demand.",
    facts:[
      {label:'Purpose of surge', value:'Surge pricing exists to pull more drivers onto the road during high demand and ration limited supply among riders.'},
      {label:'Trigger event', value:'The 4x spike occurred during a one-day public transit strike, an unusually acute, short-lived demand shock.'},
      {label:'Driver response', value:'Data shows driver supply did increase during the surge, though not enough to fully clear demand.'},
      {label:'Regulatory risk', value:'At least one city regulator has threatened to cap surge multipliers by law if the company doesn\'t self-regulate.'},
      {label:'Revenue context', value:'Surge pricing during genuine high-demand periods (not just this event) is a meaningful and legitimate part of driver earnings and platform revenue.'}
    ],
    solutionSteps:[
      'Separate the two goals surge pricing serves — matching supply/demand efficiently, and being perceived as fair — since the backlash is really about the second one, not a flaw in the first.',
      'Diagnose why this event felt different: a transit strike is an emergency/essential-travel situation, not routine peak demand, and multipliers that are acceptable for a Friday night rush read as exploitative during a crisis.',
      'Propose a cap specifically for acute, non-discretionary demand shocks (strikes, natural events, emergencies) — e.g., a lower multiplier ceiling during declared emergency conditions — while leaving normal peak-hour surge pricing untouched.',
      'Address the regulatory risk directly: proposing a self-imposed emergency-cap policy is far preferable to a blunt, externally-imposed cap that could apply to all surge pricing, including the legitimate everyday kind.',
      'Recommend the emergency-cap policy plus clearer in-app communication of why prices are higher during a surge, positioning it as balancing fairness with keeping driver supply responsive.'
    ]},
  { id:'isp-profit', title:'Regional ISP\'s Broadband Margin Decline', type:'Profitability', difficulty:'Moderate', sector:'Telecom', company:'Kearney', college:'SRCC',
    problem:"A regional home-broadband ISP has seen EBITDA margin fall from 28% to 19% over two years despite steady subscriber growth. The CFO wants to understand what's driving the decline and how to fix it.",
    facts:[
      {label:'Subscriber trend', value:'Subscribers have grown 15% over two years, concentrated in newly-added smaller towns.'},
      {label:'ARPU', value:'Average revenue per user (ARPU) in the new towns is 25% lower than in the ISP\'s original city markets.'},
      {label:'Network cost', value:'Extending fiber infrastructure into smaller towns costs proportionally more per subscriber than in dense city markets.'},
      {label:'Customer support cost', value:'Support ticket volume per subscriber has risen, partly due to a less digitally-experienced customer base in new markets.'},
      {label:'Competitive intensity', value:'Original city markets have seen a new low-cost competitor enter, pressuring ARPU there too.'}
    ],
    solutionSteps:[
      'Bridge the margin decline into a mix effect and a same-market effect, rather than assuming one single cause.',
      'Mix effect: growth is concentrated in lower-ARPU, higher-cost-to-serve small towns, which mechanically drags blended margin down even if nothing "went wrong" operationally.',
      'Same-market effect: the new low-cost competitor is pressuring ARPU in the original, previously-strong city markets too — a second, independent driver worth quantifying separately.',
      'Address cost-to-serve in new towns: the higher support-ticket volume suggests an onboarding/self-service gap, not just an infrastructure cost issue — a fixable, controllable piece.',
      'Recommend a two-track plan: in new towns, invest in better onboarding/self-service to bring down support costs, and reconsider fiber-rollout pacing to match realistic ARPU; in original markets, respond to competitive pressure with retention offers targeted at at-risk high-ARPU subscribers rather than broad price cuts.',
      'Propose tracking margin separately by market cohort (original vs. new) going forward, since the blended number was masking two very different stories.'
    ]},
  { id:'furniture-entry', title:'Furniture E-tailer Enters Tier-2 Cities', type:'Market Entry', difficulty:'Moderate', sector:'Retail', company:'BCG', college:'IIMA',
    problem:"An online furniture retailer, currently strong in metro cities, is considering expanding delivery and marketing into Tier-2 cities. The growth head wants a recommendation on whether and how to enter.",
    facts:[
      {label:'Current base', value:'85% of revenue comes from 6 metro cities today; Tier-2 cities are served only opportunistically via long-haul shipping.'},
      {label:'Logistics reality', value:'Furniture is bulky and fragile; delivery cost per order to Tier-2 cities is roughly 3x the metro cost today due to lack of local fulfillment infrastructure.'},
      {label:'Demand signal', value:'Website traffic from Tier-2 cities has grown steadily even without dedicated marketing, suggesting organic demand exists.'},
      {label:'Local competition', value:'Tier-2 cities are mostly served by local, unbranded furniture shops with lower prices but limited design range and no e-commerce presence.'},
      {label:'Capital ask', value:'A regional fulfillment center to serve a cluster of Tier-2 cities would require meaningful upfront capital investment.'}
    ],
    solutionSteps:[
      'Separate the "is there demand" question from the "can we serve it economically" question — the organic traffic growth answers the first, but the 3x delivery cost is the real open issue.',
      'The core problem is a logistics/cost-to-serve problem, not a demand problem — so the solution should focus there rather than on marketing spend.',
      'Evaluate the regional fulfillment center option: it directly addresses the delivery-cost gap, but requires committing capital to a cluster of cities rather than one at a time — worth sizing against the existing organic-demand signal to judge if it\'s justified.',
      'Consider a lower-capital alternative: partnering with local logistics providers or a hub-and-spoke model using a smaller regional warehouse could narrow the cost gap without the full capital commitment, as a way to test demand before committing further.',
      'Weigh the competitive angle: local shops compete on price but not on range or online convenience — the e-tailer\'s differentiation should hold even at a moderate price premium, supporting entry rather than avoiding these markets.',
      'Recommend a phased approach: pilot a hub-and-spoke logistics model in the 2-3 Tier-2 cities with the strongest organic traffic, use that to validate unit economics, then commit to a full regional fulfillment center only once the pilot proves the model.'
    ]}
];

const GUESSTIMATES = [
  'Estimate the number of chai/tea stalls in Mumbai.',
  'Estimate the daily number of UPI transactions in a mid-size Indian city of about 2 million people.',
  'Estimate the number of cricket bats sold in India in a year.',
  'Estimate the number of food-delivery orders placed in Bengaluru on a Saturday night.',
  'Estimate the annual market size for co-working desks across Tier-1 Indian cities.',
  'Estimate the number of two-wheeler helmets sold in India each year.',
  'Estimate the number of ATMs needed to serve a new residential township of 50,000 people.',
  'Estimate the number of packaged drinking-water bottles sold daily at Indian railway stations.'
];

const SNIPPETS = [
  { title:'Airlines: CASK vs RASK', body:'Cost per Available Seat Kilometre (CASK) and Revenue per Available Seat Kilometre (RASK) are the two numbers most airline cases come back to. A route is profitable when RASK exceeds CASK. Low-cost carriers usually win by driving CASK down rather than by charging more.' },
  { title:'Quick-commerce: the dark-store P&L', body:'A dark store\'s per-order economics come down to four lines: gross margin on goods, delivery cost, fixed-cost allocation, and marketing/discount spend. Order density is usually the single biggest lever, since fixed costs shrink fastest as more orders share the same rent and staff.' },
  { title:'SaaS: the Rule of 40', body:'A SaaS business is considered healthy if its growth rate plus its profit margin adds up to 40% or more. A company growing 60% while burning -25% margin passes; one growing 15% at 10% margin does not.' },
  { title:'Pharma: brand vs. generic economics', body:'Once a patent expires, generic entrants compete mainly on price, but the first mover often keeps a premium if it launches before others. Regulated markets like India add a wrinkle: price ceilings can kick in once enough generics exist, which changes a pricing question into a timing question.' }
];

const FRAMEWORKS = {
  '4p':{name:'4P (Marketing Mix)', points:['Product — what is actually being sold, and why it fits the need.','Price — the pricing model and how it\'s justified.','Place — the channels and distribution used to reach customers.','Promotion — how awareness and demand are generated.']},
  '7p':{name:'7P (Extended Marketing Mix)', points:['Product, Price, Place, Promotion — the original 4P.','People — everyone involved in delivering the service.','Process — the steps and systems behind delivery.','Physical Evidence — the tangible cues customers use to judge quality.']},
  '5c':{name:'5C (Situation Analysis)', points:['Company — internal capabilities and constraints.','Customers — who they are and what they need.','Competitors — direct and indirect alternatives.','Collaborators — partners, suppliers, distributors.','Climate — the macro context (regulatory, economic, technological).']},
  'vrio':{name:'VRIO (Resource Advantage)', points:['Value — does the resource let the firm exploit an opportunity or neutralize a threat?','Rarity — is it rare among competitors?','Imitability — is it costly for others to copy?','Organization — is the firm actually set up to capture the value?']},
  'pestel':{name:'PESTEL (Macro Scan)', points:['Political — regulation, policy, government stability.','Economic — growth, rates, inflation, disposable income.','Social — demographics, attitudes, behavior shifts.','Technological — innovation and disruption pace.','Environmental — sustainability and climate factors.','Legal — laws, compliance, IP, contracts.']}
};

module.exports = { CASES, GUESSTIMATES, SNIPPETS, FRAMEWORKS };

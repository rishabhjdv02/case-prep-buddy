// All case content below is original (written for this project), not sourced from
// IIMA/FMS casebooks. Drop your own casebook-derived cases in by pushing objects
// with this exact shape into CASES — facts + solutionSteps is all the flow needs.
// See README.md "Adding your own cases" for the IP note on redistributing casebook text.

const CASES = [
  { id:'bfsi-easy', sector:'BFSI', difficulty:'Easy', title:'NeoBank Customer Churn',
    prompt:"A digital-first neobank in India has seen its monthly user churn rate double over the last two quarters. The CEO wants to understand why, and what to do about it. How would you approach this?",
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
  { id:'bfsi-mod', sector:'BFSI', difficulty:'Moderate', title:'Term Insurance Cross-Sell Decline',
    prompt:"A large private bank's term-insurance cross-sell attach rate (insurance sold per new savings account) has fallen from 18% to 11% year-on-year. The retail banking head wants a plan to recover it within two quarters.",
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
  { id:'fmcg-easy', sector:'FMCG', difficulty:'Easy', title:'Regional Biscuit Brand Margin Squeeze',
    prompt:"A regional biscuit manufacturer's gross margin has fallen from 34% to 27% over the past year despite flat revenue. The founder wants to understand the drivers and get margins back.",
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
  { id:'fmcg-mod', sector:'FMCG', difficulty:'Moderate', title:'D2C Skincare Brand: Path to Profitable Growth',
    prompt:"A three-year-old D2C skincare brand has grown revenue 3x but is burning more cash every quarter. The board wants a path to profitability without killing growth.",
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
  { id:'tech-easy', sector:'Tech', difficulty:'Easy', title:'SaaS Free-to-Paid Conversion Drop',
    prompt:"A project-management SaaS tool's free-trial-to-paid conversion rate has dropped from 14% to 9% over the last two quarters, even as trial sign-ups have grown. The head of growth wants to know why, and what to do.",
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
  { id:'tech-mod', sector:'Tech', difficulty:'Moderate', title:'Quick-Commerce Dark Store Unit Economics',
    prompt:"A quick-commerce grocery app promises 10-minute delivery from neighborhood dark stores. Unit economics per order are currently negative. The COO wants a plan to reach per-order profitability within a year.",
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
  { id:'health-easy', sector:'Healthcare', difficulty:'Easy', title:'Generic Drug Launch Pricing',
    prompt:"A generic pharmaceutical manufacturer is about to launch a generic version of a blockbuster diabetes drug as its patent expires next quarter. The pricing team wants a launch price recommendation.",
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
  { id:'retail-easy', sector:'Retail', difficulty:'Easy', title:'Marketplace Seller Churn',
    prompt:"An online marketplace for handmade goods has seen seller (not buyer) churn rise sharply — active sellers listing at least one item per month have dropped 20% in two quarters. The marketplace's revenue depends on seller commissions. How would you investigate and fix this?",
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
  { id:'energy-mod', sector:'Energy', difficulty:'Moderate', title:'EV Charging Network Utilization',
    prompt:"A public EV charging network has expanded to 500 stations across a metro region, but average utilization per charger is only 8%, well below the 25% the business case assumed. The operations head wants a plan to close the gap.",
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

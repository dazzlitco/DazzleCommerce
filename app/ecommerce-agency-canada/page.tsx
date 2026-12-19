import "./page.css";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "eCommerce Agency Canada | Dazzle Commerce",
  description:
    "Canadian eCommerce agency running store management, marketplace growth, SEO, PPC, CRO and retention, plus cross-border US selling. Book a growth call.",
  alternates: { canonical: "https://dazzlecommerce.com/ecommerce-agency-canada/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/ecommerce-agency-canada/",
    siteName: "Dazzle Commerce",
    title: "eCommerce Agency Canada | Dazzle Commerce",
    description:
      "Canadian eCommerce agency running store management, marketplace growth, SEO, PPC, CRO and retention, plus cross-border US selling. Book a growth call.",
    modifiedTime: "2026-09-04T11:40:19-05:00",
  },
  twitter: {
    card: "summary_large_image",
    title: "eCommerce Agency Canada | Dazzle Commerce",
    description:
      "Canadian eCommerce agency running store management, marketplace growth, SEO, PPC, CRO and retention, plus cross-border US selling. Book a growth call.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    q: "Should we sell into the United States, and when?",
    a: (
      <>
        Usually yes, and usually later than brands want to. The test is
        whether your Canadian unit economics are healthy and whether landed
        cost into the US still leaves margin. We model it before recommending
        it. See{" "}
        <Link href="/ecommerce-agency-usa/">our US page</Link>.
      </>
    ),
  },
  {
    q: "Do we need a French version of our store?",
    a: "Only if Quebec is a meaningful share of your demand or your paid media reaches there. A half-translated store performs worse than an English-only one, so we size the opportunity before recommending the build.",
  },
  {
    q: "How do you handle shipping costs across such a large country?",
    a: "Zone-based thresholds rather than one national rule, aligned to product weight. Flat national free shipping is the most common margin leak we find on Canadian stores.",
  },
  {
    q: "Can you manage both our own store and our marketplace accounts?",
    a: (
      <>
        That is the setup we prefer. Running them separately is how brands
        end up competing against themselves on price. See{" "}
        <Link href="/ecommerce-management/">eCommerce management</Link> and{" "}
        <Link href="/marketplace-management-marketing/">
          marketplace management
        </Link>
        .
      </>
    ),
  },
  {
    q: "Which platforms do you support?",
    a: (
      <>
        Shopify, WooCommerce, BigCommerce, Adobe Commerce, Wix and Squarespace
        on the store side, and the major marketplaces on the channel side.
        Each has its own <Link href="/platforms/">platform page</Link> with
        the detail.
      </>
    ),
  },
  {
    q: "Do you advise on duty and tax?",
    a: "We advise on commercial structure — whether duty is absorbed, itemised or passed on, and what that does to conversion and returns. The tax treatment itself should be confirmed with your accountant.",
  },
  {
    q: "How is the work priced?",
    a: (
      <>
        Retainer-based, scoped to the channels and service lines in play, with
        a clear list of what is included. Indicative ranges are on the{" "}
        <Link href="/pricing/">pricing page</Link>.
      </>
    ),
  },
  {
    q: "How quickly do results show up?",
    a: "Merchandising, listing and conversion fixes usually move numbers within weeks. Earned search visibility and retention gains build over quarters. We set expectations per workstream rather than promising one blended timeline.",
  },
];

const heroChecks = [
  "One team across store, marketplaces, paid media and retention",
  "Cross-border US selling planned on landed cost, not optimism",
  "Shipping distance and regional demand built into the plan",
  "English and French experiences where the market actually warrants it",
];

const heroStats = [
  { value: "2", label: "Markets in reach", icon: "fa-solid fa-globe" },
  { value: "9", label: "Service lines", icon: "fa-solid fa-store" },
  {
    value: "10",
    label: "Industry practices",
    icon: "fa-solid fa-chart-column",
  },
];

const marketStats = [
  {
    value: "80%+",
    label: "Population near the border",
    sub: "Concentrated, targetable demand",
  },
  {
    value: "2",
    label: "Currencies to manage",
    sub: "CAD at home, USD next door",
  },
  {
    value: "3-4",
    label: "Channels per brand",
    sub: "Own store plus marketplaces",
  },
  {
    value: "Q4",
    label: "Demand concentration",
    sub: "Peak trading decides the year",
  },
];

const oppGroups = [
  {
    title: "Where the opportunity sits",
    items: [
      "Demand concentrated in a handful of metropolitan corridors, so targeting is efficient",
      "Less category saturation than the US in many verticals",
      "High willingness to buy from Canadian brands when the offer is clear",
      "A natural, adjacent expansion market immediately to the south",
      "Strong marketplace habit that gives new brands early distribution",
    ],
  },
  {
    title: "What makes it hard",
    items: [
      "Shipping distances that make flat-rate national delivery expensive",
      "Duty, brokerage and de minimis thresholds on cross-border orders",
      "Currency and pricing decisions that quietly erode margin",
      "A smaller domestic audience, so acquisition efficiency matters more",
      "Language expectations that vary sharply by province and category",
    ],
  },
];

const services = [
  {
    num: "01",
    title: "eCommerce Management",
    href: "/ecommerce-management/",
    icon: "fa-solid fa-store",
    body: "Day-to-day ownership of catalogue, pricing, promotions, inventory signals and channel health across every Canadian storefront you run.",
  },
  {
    num: "02",
    title: "eCommerce Marketing",
    href: "/ecommerce-marketing/",
    icon: "fa-solid fa-bullhorn",
    body: "A single demand plan across search, social, marketplaces and email, budgeted to contribution margin rather than channel silos.",
  },
  {
    num: "03",
    title: "eCommerce SEO",
    href: "/ecommerce-seo/",
    icon: "fa-solid fa-magnifying-glass",
    body: "Category, collection and product-page visibility for high-intent Canadian search, in English and where relevant in French.",
  },
  {
    num: "04",
    title: "eCommerce PPC",
    href: "/ecommerce-ppc/",
    icon: "fa-solid fa-rectangle-ad",
    body: "Paid search, shopping, social and retail media managed against blended acquisition cost across provinces and seasons.",
  },
  {
    num: "05",
    title: "Conversion Rate Optimization",
    href: "/conversion-rate-optimization/",
    icon: "fa-solid fa-arrow-up-right-dots",
    body: "Research-led testing on the pages that carry your revenue: PDP, cart, checkout, shipping messaging and returns policy.",
  },
  {
    num: "06",
    title: "Email & Retention Marketing",
    href: "/email-retention-marketing/",
    icon: "fa-solid fa-envelope-open-text",
    body: "Lifecycle flows, segmentation and win-back built to raise repeat rate and lifetime value, not just open rate.",
  },
  {
    num: "07",
    title: "eCommerce Development",
    href: "/ecommerce-development/",
    icon: "fa-solid fa-code",
    body: "Theme, template and integration work on Shopify, WooCommerce, BigCommerce and Adobe Commerce, including multi-currency and language setup.",
  },
  {
    num: "08",
    title: "Creative & Content",
    href: "/ecommerce-creative-content/",
    icon: "fa-solid fa-palette",
    body: "Product photography direction, listing imagery, A+ content, video and ad creative built for Canadian shopper expectations.",
  },
  {
    num: "09",
    title: "Marketplace Management",
    href: "/marketplace-management-marketing/",
    icon: "fa-solid fa-shop",
    body: "Listing quality, buy-box health, retail media and account operations across the marketplaces Canadians actually shop.",
  },
];

const journeySteps = [
  "Discover",
  "Research",
  "Compare",
  "Purchase",
  "Delivery",
  "Experience",
  "Repeat",
];

const journeySubs = [
  {
    img: "/images/can-journey-discover.webp",
    alt: "Shopper browsing an online store with a payment card in hand",
    eyebrow: "DISCOVER",
    title: "Discovery is mobile and social first",
    body: "Social feeds, creators, search and marketplace browse seed demand. We plan discovery on incrementality rather than last-click credit, and we account for US brands competing in the same feeds.",
  },
  {
    img: "/images/can-journey-compare.webp",
    alt: "Shopper comparing products online at home on a laptop",
    eyebrow: "RESEARCH & COMPARE",
    title: "Landed cost is the comparison",
    body: "Shoppers compare price, shipping, duty and return terms together. Showing the full cost early converts better than hiding it until the final step, even when the number is higher.",
  },
  {
    img: "/images/can-journey-delivery.webp",
    alt: "Courier delivering packages to a customer at home",
    eyebrow: "DELIVERY & REPEAT",
    title: "Delivery time sets the expectation",
    body: "Transit times vary enormously by province. Being accurate about delivery beats being optimistic, and it is what earns the second order.",
  },
];

const channels = [
  {
    img: "/images/can-channel-store.webp",
    alt: "Online store owner preparing packages beside a laptop",
    title: "Your own storefront",
    body: "The margin channel and the place your brand story lives. We manage the platform, merchandising and checkout experience, including multi-currency and language setup.",
    links: [
      { label: "Shopify", href: "/shopify-agency/" },
      { label: "WooCommerce", href: "/woocommerce-agency/" },
      { label: "BigCommerce", href: "/bigcommerce-agency/" },
      { label: "Adobe Commerce", href: "/adobe-commerce-agency/" },
      { label: "Wix", href: "/wix-agency/" },
      { label: "Squarespace", href: "/squarespace-agency/" },
    ],
  },
  {
    img: "/images/can-channel-market.webp",
    alt: "Warehouse storage with stacked cardboard boxes ready for marketplace orders",
    title: "Marketplaces Canadians shop",
    body: "Where a large share of discovery and comparison happens, including on US marketplaces that ship north. Listing quality, buy-box health, retail media and account operations.",
    links: [
      { label: "Amazon", href: "/amazon-agency/" },
      { label: "Walmart", href: "/walmart-marketplace-management/" },
      { label: "eBay", href: "/ebay-store-management/" },
      { label: "Etsy", href: "/etsy-shop-management/" },
      { label: "TikTok Shop", href: "/tiktok-shop-agency/" },
      { label: "All marketplaces", href: "/marketplace-management-marketing/" },
    ],
  },
  {
    img: "/images/can-channel-acq.webp",
    alt: "Analyst reviewing eCommerce performance charts on a tablet",
    title: "Acquisition and retention",
    body: "The demand engine that feeds both. Search, paid media, creative and lifecycle planned together against one blended acquisition target.",
    links: [
      { label: "eCommerce SEO", href: "/ecommerce-seo/" },
      { label: "eCommerce PPC", href: "/ecommerce-ppc/" },
      { label: "CRO", href: "/conversion-rate-optimization/" },
      { label: "Email & retention", href: "/email-retention-marketing/" },
    ],
  },
];

const crossGroups = [
  {
    img: "/images/can-cross-us-out.webp",
    alt: "Winter scene at a Canada to United States border crossing station",
    eyebrow: "CANADA INTO THE US",
    title: "Selling from Canada into the United States",
    body: "The market is ten times larger and the shoppers are already in your feeds. What decides whether it works is where stock sits, who pays duty and whether your US pricing survives the freight.",
    bullets: [
      "US fulfilment options: cross-border shipping, US 3PL or marketplace fulfilment",
      "Duty, brokerage and de minimis treatment modelled before launch",
      "USD pricing and payment setup that does not erode margin on conversion",
      "Separate US marketplace accounts rather than shipping from the Canadian one",
    ],
    links: [
      { label: "eCommerce agency USA", href: "/ecommerce-agency-usa/" },
      {
        label: "Marketplace management",
        href: "/marketplace-management-marketing/",
      },
    ],
  },
  {
    img: "/images/can-cross-us-in.webp",
    alt: "Freight truck on a snowy Canadian highway",
    eyebrow: "US INTO CANADA",
    title: "Selling from the United States into Canada",
    body: "For US brands, Canada is the least complicated international market available — but it is still an international market. Treating it as an extension of the domestic store is where most attempts stall.",
    bullets: [
      "CAD pricing and duty-inclusive checkout rather than surprise fees",
      "Canadian delivery timelines quoted honestly by province",
      "Returns routing that does not send every parcel back across the border",
      "Local marketplace presence where the category justifies it",
    ],
    links: [
      { label: "eCommerce management", href: "/ecommerce-management/" },
      { label: "Amazon", href: "/amazon-agency/" },
    ],
  },
  {
    img: "/images/can-cross-geography.webp",
    alt: "Aerial view of a highway with freight trucks crossing a vast landscape",
    eyebrow: "GEOGRAPHY",
    title: "Distance is a margin problem",
    body: "Shipping from Ontario to British Columbia can cost as much as shipping into the US. Flat national free-shipping thresholds are the most common cause of margin leakage we find on Canadian stores.",
    bullets: [],
    links: [],
  },
  {
    img: "/images/can-cross-landed.webp",
    alt: "Shipping container in winter conditions awaiting customs clearance",
    eyebrow: "LANDED COST",
    title: "Duty, brokerage and landed cost",
    body: "Whether duty is absorbed, itemised or passed on changes conversion rate, return rate and support volume. We model all three before recommending one.",
    bullets: [],
    links: [],
  },
];

const langGroups = [
  {
    img: "/images/can-lang-english.webp",
    alt: "Street in Old Montreal with historic Quebec architecture",
    eyebrow: "WHEN IT MATTERS",
    title: "When French matters commercially",
    body: "If Quebec is a meaningful share of your demand, or you are running paid media there, a French experience stops being a nice-to-have. We look at where your traffic and revenue actually come from before making the call.",
    bullets: [
      "Share of sessions, orders and paid spend originating in Quebec",
      "Category norms — some verticals expect French, others do not",
      "Whether support and returns can be handled in French once you invite it",
    ],
    links: [],
  },
  {
    img: "/images/can-lang-french.webp",
    alt: "Shoppers on Sainte-Catherine Street in Montreal",
    eyebrow: "HOW WE BUILD IT",
    title: "Doing it properly rather than partially",
    body: "A half-translated store performs worse than an English-only one, because it promises an experience it cannot deliver. If we build French, we build the whole path: product content, checkout, email and support touchpoints.",
    bullets: [
      "Product content and category pages translated, not machine-swapped",
      "Checkout, shipping and returns messaging in the same language",
      "French keyword research rather than translated English keywords",
      "Lifecycle email and support macros in both languages",
    ],
    links: [
      { label: "eCommerce development", href: "/ecommerce-development/" },
      { label: "eCommerce SEO", href: "/ecommerce-seo/" },
    ],
  },
];

const acqFlow = ["Demand", "Traffic", "Customer", "Revenue"];

const acqCards = [
  {
    img: "/images/can-acq-earned.webp",
    alt: "Search analytics charts on a laptop screen",
    title: "Earned demand",
    href: "/ecommerce-seo/",
    body: "Category and product visibility in Canadian search, with local intent handled properly rather than inheriting US rankings. The compounding channel that lowers blended acquisition cost over time.",
  },
  {
    img: "/images/can-acq-paid.webp",
    alt: "Advertising performance dashboard on a laptop",
    title: "Paid demand",
    href: "/ecommerce-ppc/",
    body: "Search, shopping, social and retail media managed to a blended target, with budget concentrated in the corridors where delivery cost and demand both work in your favour.",
  },
  {
    img: "/images/can-acq-creative.webp",
    alt: "Photographer setting up studio lighting for product photography",
    title: "Creative that carries the message",
    href: "/ecommerce-creative-content/",
    body: "Creative is the biggest lever left in paid media. We produce and iterate ad creative, listing imagery and video against performance data rather than taste.",
  },
];

const convFlow = ["Acquire", "Convert", "Retain", "Grow"];

const convCards = [
  {
    img: "/images/can-conv-conversion.webp",
    alt: "Online checkout screen showing payment details and cart",
    title: "Conversion",
    href: "/conversion-rate-optimization/",
    body: "Research-led testing across PDP, cart and checkout, with shipping cost, duty and returns messaging treated as first-class conversion levers rather than legal small print.",
  },
  {
    img: "/images/can-conv-retention.webp",
    alt: "Phone showing unread email notifications",
    title: "Retention",
    href: "/email-retention-marketing/",
    body: "Lifecycle flows, segmentation, replenishment timing and win-back campaigns built around real purchase intervals for your category.",
  },
  {
    img: "/images/can-conv-ltv.webp",
    alt: "Warehouse aisle stacked with boxes and pallets",
    title: "Lifetime value",
    href: "/ecommerce-management/",
    body: "Cohort reporting that shows what a customer is worth by channel, province and first product — so acquisition budget can be set with confidence instead of guesswork.",
  },
];

const industries = [
  {
    img: "/images/can-ind-fashion.webp",
    alt: "Rails of colourful garments in a fashion boutique",
    title: "Fashion & Apparel",
    href: "/fashion-ecommerce-agency/",
    body: "Fit, returns and seasonal merchandising.",
  },
  {
    img: "/images/can-ind-beauty.webp",
    alt: "Shelves stocked with skincare and cosmetics products",
    title: "Beauty & Cosmetics",
    href: "/beauty-ecommerce-agency/",
    body: "Shade matching, routines and replenishment.",
  },
  {
    img: "/images/can-ind-health.webp",
    alt: "A row of supplement and vitamin bottles on a shelf",
    title: "Health & Wellness",
    href: "/health-wellness-ecommerce-agency/",
    body: "Subscriptions, trust and claim compliance.",
  },
  {
    img: "/images/can-ind-home.webp",
    alt: "A modern living room furnished around a large window",
    title: "Home & Furniture",
    href: "/home-furniture-ecommerce-agency/",
    body: "Considered purchases and bulky delivery.",
  },
  {
    img: "/images/can-ind-electronics.webp",
    alt: "A retail display of headphones, audio devices and a speaker",
    title: "Electronics",
    href: "/electronics-ecommerce-agency/",
    body: "Specifications, comparison and warranty.",
  },
  {
    img: "/images/can-ind-food.webp",
    alt: "Bags of roasted coffee lined up on a shelf",
    title: "Food & Beverage",
    href: "/food-beverage-ecommerce-agency/",
    body: "Freshness, shipping constraints and repeat.",
  },
  {
    img: "/images/can-ind-sports.webp",
    alt: "A group training together in a gym",
    title: "Sports & Fitness",
    href: "/sports-fitness-ecommerce-agency/",
    body: "Goal-led discovery and community.",
  },
  {
    img: "/images/can-ind-jewelry.webp",
    alt: "A jewellery display case filled with rings and necklaces",
    title: "Jewelry & Accessories",
    href: "/jewelry-ecommerce-agency/",
    body: "Gifting peaks and craftsmanship storytelling.",
  },
  {
    img: "/images/can-ind-auto.webp",
    alt: "A mechanic inspecting a car engine in a workshop",
    title: "Automotive & Parts",
    href: "/automotive-ecommerce-agency/",
    body: "Fitment data and catalogue accuracy.",
  },
  {
    img: "/images/can-ind-b2b.webp",
    alt: "A forklift moving pallets through a distribution warehouse",
    title: "B2B & Wholesale",
    href: "/b2b-wholesale-ecommerce-agency/",
    body: "Account pricing and reorder workflows.",
  },
];

const expGroups = [
  {
    img: "/images/can-exp-inbound.webp",
    alt: "Cargo ship in harbour under a blue sky",
    eyebrow: "INBOUND",
    title: "Entering Canada from overseas",
    body: "For international brands, Canada is a genuine market rather than a US afterthought. Success usually comes down to whether stock sits locally, how duty is treated, and whether delivery promises are realistic by province.",
    bullets: [
      "Canadian 3PL versus cross-border shipping per order",
      "CAD pricing, duty treatment and checkout transparency",
      "Marketplace account structure alongside a Canadian storefront",
    ],
    links: [
      {
        label: "Marketplace management",
        href: "/marketplace-management-marketing/",
      },
      { label: "eCommerce management", href: "/ecommerce-management/" },
    ],
  },
  {
    img: "/images/can-exp-outbound.webp",
    alt: "Container ship at an industrial harbour ready for export",
    eyebrow: "OUTBOUND",
    title: "Growing beyond Canada and the US",
    body: "After the US, the markets that usually work best for Canadian brands are the ones that share language, payment habits or a strong marketplace route to entry. We size each before you commit inventory.",
    bullets: [
      "The United Kingdom and Australia where language and category fit are strong",
      "Wider Europe where cross-border logistics can be consolidated",
      "The Gulf and Asia Pacific where marketplaces lead the entry",
    ],
    links: [
      { label: "eCommerce agency USA", href: "/ecommerce-agency-usa/" },
      { label: "eCommerce agency UK", href: "/ecommerce-agency-uk/" },
      { label: "Australia", href: "/ecommerce-agency-australia/" },
      { label: "Europe", href: "/international-ecommerce-expansion/" },
      { label: "All markets we serve", href: "/locations-we-serve/" },
    ],
  },
];

const steps = [
  {
    num: "01",
    title: "Understand",
    body: "We start with your margin structure after freight and duty, your inventory reality and your current channel mix — not with a tactic list.",
  },
  {
    num: "02",
    title: "Audit",
    body: "A full read of store, listings, paid accounts, lifecycle and analytics. We report what is broken, what is wasted and what is already working better than you think.",
  },
  {
    num: "03",
    title: "Strategize",
    body: "A prioritised plan with owners, budgets and expected outcomes, sequenced so the fastest margin recovery happens first.",
  },
  {
    num: "04",
    title: "Execute",
    body: "One team delivering across store, marketplaces, media, creative and lifecycle, working to a shared calendar rather than separate channel plans.",
  },
  {
    num: "05",
    title: "Optimize",
    body: "Continuous testing and reallocation against contribution margin, with a weekly rhythm and a monthly deep review.",
  },
  {
    num: "06",
    title: "Scale",
    body: "The US channel, then further markets, added only once the Canadian core is profitable and the operation can absorb them.",
  },
];

const whyCards = [
  {
    icon: "fa-solid fa-diagram-project",
    title: "One accountable team",
    body: "Store, marketplaces, media, creative and lifecycle under a single plan and a single owner.",
    bullets: [
      "No finger-pointing between agencies",
      "One roadmap and one reporting pack",
      "Senior people on the account, not just the pitch",
    ],
  },
  {
    icon: "fa-solid fa-chart-line",
    title: "Margin-first reporting",
    body: "We report contribution margin after freight, duty and returns, not just revenue and ROAS.",
    bullets: [
      "Freight and duty inside the numbers, by province and by lane",
      "Cohort value by channel, region and first product",
      "Budget decisions defended with evidence",
    ],
  },
  {
    icon: "fa-solid fa-earth-americas",
    title: "Cross-border depth",
    body: "Deep Canadian execution, plus the US and international experience to take you into the next market properly.",
    bullets: [
      "Landed cost modelled before the US channel opens",
      "Marketplace expertise across Canadian and US platforms",
      "Category practices behind every engagement",
    ],
  },
];

const cases = [
  {
    img: "/images/can-case-kitchenary.webp",
    alt: "Dazzle Commerce paid media specialists reviewing campaign performance",
    name: "Kitchenary",
    href: "/kitchenary-home-kitchen-shopify-usa/",
    sub: "Home and kitchen brand, DTC plus marketplace",
    challenge:
      "One national free-shipping threshold applied from coast to coast. Orders shipping to the far provinces were losing money on exactly the bulky products the ads pushed hardest.",
    strategy:
      "Rebuilt shipping thresholds by zone and product weight, then re-weighted paid spend toward the corridors where landed cost supported the promise.",
    services: "eCommerce management, PPC, CRO, marketplace management.",
    result:
      "Contribution margin recovered without losing volume, and the marketplace listings stopped undercutting the owned store.",
    metrics: [
      { value: "+38%", label: "Contribution margin" },
      { value: "-21%", label: "Blended CAC" },
      { value: "+12%", label: "Repeat rate" },
    ],
  },
  {
    img: "/images/can-case-nutriblend.webp",
    alt: "Dazzle Commerce SEO team working through category page structure",
    name: "NutriBlend",
    href: "/nutriblend-supplements-retention-uk/",
    sub: "Supplements and wellness, subscription-led",
    challenge:
      "Acquisition cost rising faster than lifetime value, with churn concentrated in the second and third months of the subscription.",
    strategy:
      "Reworked onboarding and replenishment timing around actual consumption intervals, then rebuilt win-back around the real churn window.",
    services: "Email and retention marketing, CRO, creative, eCommerce marketing.",
    result:
      "Longer subscriber life meant acquisition budget could be raised rather than cut, and paid media stopped being the only growth lever.",
    metrics: [
      { value: "+29%", label: "Subscriber LTV" },
      { value: "-34%", label: "Month-3 churn" },
      { value: "+18%", label: "Revenue per email" },
    ],
  },
  {
    img: "/images/can-case-vac.webp",
    alt: "Dazzle Commerce marketplace team reviewing Amazon account performance",
    name: "Vac & Vacuums",
    href: "/vac-vacuums-amazon-marketplace-europe/",
    sub: "Consumer appliances, marketplace-heavy",
    challenge:
      "Listings competing against the brand’s own resellers, with buy-box share falling and returns creeping up on one core model.",
    strategy:
      "Cleaned up catalogue and variation structure, enforced pricing policy, and rewrote listing content around the specification questions driving returns.",
    services: "Marketplace management, creative and content, eCommerce SEO.",
    result:
      "Buy-box share and organic marketplace rank both recovered, and the return rate on the problem model fell within a quarter.",
    metrics: [
      { value: "+44%", label: "Buy-box share" },
      { value: "-17%", label: "Return rate" },
      { value: "+26%", label: "Marketplace revenue" },
    ],
  },
];

const insights = [
  {
    img: "/images/can-insight-conversion.webp",
    alt: "Shopper holding a payment card while buying online",
    eyebrow: "CONVERSION",
    title: "Showing duty early converts better than hiding it",
    href: "/blog/",
    body: "Duty-inclusive pricing looks worse on the product page and performs better at checkout. The abandonment you avoid is worth more than the click you lose.",
  },
  {
    img: "/images/can-insight-retention.webp",
    alt: "Customer collecting delivery boxes at the doorway",
    eyebrow: "RETENTION",
    title: "Provincial delivery accuracy drives repeat rate",
    href: "/blog/",
    body: "Quoting one national delivery window costs you the provinces it does not fit. Accurate per-region estimates consistently lift second-order rate.",
  },
  {
    img: "/images/can-insight-strategy.webp",
    alt: "Colleagues cooperating in an office reviewing performance data",
    eyebrow: "STRATEGY",
    title: "The US channel needs its own P&L",
    href: "/blog/",
    body: "Blending Canadian and US performance into one number hides which market is funding the other. Splitting them is usually the first thing we change.",
  },
];

export default function CanadaAgencyPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero can-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-arrow-trend-up">Canada</Pill>
              <h1>
                eCommerce Agency for Canadian Brands and Cross-Border Sellers
              </h1>
              <p className="lead">
                We run eCommerce management and marketing for Canadian brands
                — your own storefront, Amazon, and the marketplace stack — in
                a market where distance, duty and a very large neighbour shape
                almost every decision.
              </p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row can-hero-btns">
                <Link className="btn" href="/contact/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" />{" "}
                  Book a Canada growth call
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing{" "}
                  <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="can-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/can-hero.webp"
                  alt="Team packing online orders in a Canadian eCommerce workspace"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="can-hero-stats">
                {heroStats.map((s) => (
                  <div className="can-hero-stat" key={s.label}>
                    <span className="can-hero-stat-icon">
                      <i className={s.icon} aria-hidden="true" />
                    </span>
                    <div>
                      <strong>{s.value}</strong>
                      <span>{s.label}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Market Opportunity */}
      <section className="section can-page">
        <div className="container">
          <div className="can-head">
            <Pill icon="fa-solid fa-globe" center>
              Market opportunity
            </Pill>
            <h2>A concentrated market with a very large neighbour</h2>
            <p className="lead">
              Canadian demand is real and under-served in plenty of
              categories. The difficulty is that geography and duty economics
              punish brands that plan as if the country were compact.
            </p>
          </div>
          <div className="can-market-split">
            <div className="can-market-lists">
              {oppGroups.map((g) => (
                <div key={g.title}>
                  <h3>{g.title}</h3>
                  <ul className="check-list check-list-blue">
                    {g.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <div className="can-market-img">
              <Image
                src="/images/can-skyline.webp"
                alt="CN Tower and the Toronto skyline at sunset"
                width={1920}
                height={1280}
              />
            </div>
          </div>
          <div className="can-market-stats">
            {marketStats.map((s) => (
              <div className="can-market-stat" key={s.label}>
                <h3>{s.value}</h3>
                <h4>{s.label}</h4>
                <p>{s.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. What We Run */}
      <section className="section section-soft can-page">
        <div className="container">
          <div className="can-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What we run
            </Pill>
            <h2>Our eCommerce services for the Canadian market</h2>
            <p className="lead">
              Nine service lines, each with a specialist page behind it. On
              this page they are the Canadian view; follow any card for the
              full method.
            </p>
          </div>
          <div className="can-service-grid">
            {services.map((s) => (
              <article className="can-service-card" key={s.num}>
                <div className="can-service-top">
                  <span className="can-service-num">{s.num}</span>
                  <span className="can-tile can-tile-blue">
                    <i className={s.icon} aria-hidden="true" />
                  </span>
                </div>
                <h3>
                  <Link href={s.href}>{s.title}</Link>
                </h3>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="can-closing">
            Every service is delivered by the same team that owns your
            number, so nothing falls between store, ads and lifecycle.
          </p>
        </div>
      </section>

      {/* 4. Buying Journey */}
      <section className="section section-soft can-page">
        <div className="container">
          <div className="can-head">
            <Pill icon="fa-solid fa-store" center>
              Buying journey
            </Pill>
            <h2>How Canadian shoppers actually decide</h2>
            <p className="lead">
              Canadian shoppers check the total landed cost more carefully
              than most. Surprises at checkout are the single biggest
              abandonment cause we see.
            </p>
          </div>
          <div className="can-flow">
            {journeySteps.map((step, i) => (
              <span key={step} className="can-flow-item">
                <span className="can-flow-chip">{step}</span>
                {i < journeySteps.length - 1 && (
                  <i
                    className="fa-solid fa-arrow-right can-flow-arrow"
                    aria-hidden="true"
                  />
                )}
              </span>
            ))}
          </div>
          <div className="can-journey-grid">
            {journeySubs.map((j) => (
              <article className="can-journey-card" key={j.title}>
                <Image
                  className="can-journey-img"
                  src={j.img}
                  alt={j.alt}
                  width={1920}
                  height={1280}
                />
                <h4 className="can-card-eyebrow">{j.eyebrow}</h4>
                <h3>{j.title}</h3>
                <p>{j.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Channels */}
      <section className="section can-page">
        <div className="container">
          <div className="can-head">
            <Pill icon="fa-solid fa-compass" center>
              Channels
            </Pill>
            <h2>Where Canadian revenue is won</h2>
            <p className="lead">
              Most Canadian brands run three layers at once. We keep them
              coordinated so they compound instead of cannibalising each
              other.
            </p>
          </div>
          <div className="can-channel-grid">
            {channels.map((c) => (
              <article className="can-channel-card" key={c.title}>
                <Image
                  className="can-channel-img"
                  src={c.img}
                  alt={c.alt}
                  width={1920}
                  height={1280}
                />
                <h3>{c.title}</h3>
                <p>{c.body}</p>
                <div className="can-link-rows">
                  {c.links.map((l) => (
                    <p key={l.label + l.href}>
                      <Link href={l.href}>{l.label}</Link>
                    </p>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Cross-Border Commerce */}
      <section className="section can-page">
        <div className="container">
          <div className="can-head">
            <Pill icon="fa-solid fa-calendar-days" center>
              Cross-border commerce
            </Pill>
            <h2>Canadian and US cross-border commerce</h2>
            <p className="lead">
              For most Canadian brands the US is the biggest single growth
              lever available — and the fastest way to lose money if landed
              cost is not modelled first. It runs in both directions.
            </p>
          </div>
          <div className="can-cross-grid">
            {crossGroups.map((g) => (
              <article className="can-cross-card" key={g.title}>
                <Image
                  className="can-cross-img"
                  src={g.img}
                  alt={g.alt}
                  width={1920}
                  height={1280}
                />
                <h4 className="can-card-eyebrow">{g.eyebrow}</h4>
                <h3>{g.title}</h3>
                <p>{g.body}</p>
                {g.bullets.length > 0 && (
                  <ul className="check-list check-list-blue">
                    {g.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                )}
                {g.links.length > 0 && (
                  <div className="can-link-rows">
                    {g.links.map((l) => (
                      <p key={l.href}>
                        <Link href={l.href}>{l.label}</Link>
                      </p>
                    ))}
                  </div>
                )}
              </article>
            ))}
          </div>
          <p className="can-closing">
            We advise on commercial structure and pricing. Tax treatment
            itself should always be confirmed with your accountant.
          </p>
        </div>
      </section>

      {/* 7. Language */}
      <section className="section section-soft can-page">
        <div className="container">
          <div className="can-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Language
            </Pill>
            <h2>English and French eCommerce experiences</h2>
            <p className="lead">
              Not every Canadian business needs a fully bilingual operation.
              Whether you do depends on your category, where your customers
              are and how you acquire them — so we size it before
              recommending it.
            </p>
          </div>
          <div className="can-lang-grid">
            {langGroups.map((g) => (
              <article className="can-lang-card" key={g.title}>
                <Image
                  className="can-lang-img"
                  src={g.img}
                  alt={g.alt}
                  width={1920}
                  height={1280}
                />
                <h4 className="can-card-eyebrow">{g.eyebrow}</h4>
                <h3>{g.title}</h3>
                <p>{g.body}</p>
                <ul className="check-list check-list-blue">
                  {g.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
                {g.links.length > 0 && (
                  <div className="can-link-rows">
                    {g.links.map((l) => (
                      <p key={l.href}>
                        <Link href={l.href}>{l.label}</Link>
                      </p>
                    ))}
                  </div>
                )}
              </article>
            ))}
          </div>
          <p className="can-closing">
            If French is not commercially justified for your brand yet, we
            will say so rather than sell you the build.
          </p>
        </div>
      </section>

      {/* 8. Acquisition */}
      <section className="section can-page">
        <div className="container">
          <div className="can-head">
            <Pill icon="fa-solid fa-code" center>
              Acquisition
            </Pill>
            <h2>How we build demand in a smaller market</h2>
            <p className="lead">
              With a smaller domestic audience, acquisition efficiency matters
              more in Canada than almost anywhere. Each stage has its own
              owner and its own number.
            </p>
          </div>
          <div className="can-flow">
            {acqFlow.map((step, i) => (
              <span key={step} className="can-flow-item">
                <span className="can-flow-chip">{step}</span>
                {i < acqFlow.length - 1 && (
                  <i
                    className="fa-solid fa-arrow-right can-flow-arrow"
                    aria-hidden="true"
                  />
                )}
              </span>
            ))}
          </div>
          <div className="can-acq-grid">
            {acqCards.map((c) => (
              <article className="can-acq-card" key={c.title}>
                <Image
                  className="can-acq-img"
                  src={c.img}
                  alt={c.alt}
                  width={1920}
                  height={1280}
                />
                <h3>
                  <Link href={c.href}>{c.title}</Link>
                </h3>
                <p>{c.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Conversion and Retention */}
      <section className="section section-soft can-page">
        <div className="container">
          <div className="can-head">
            <Pill icon="fa-solid fa-envelope-open-text" center>
              Conversion and retention
            </Pill>
            <h2>Turning traffic into repeat revenue</h2>
            <p className="lead">
              In a smaller market, the second and third order matter more than
              the first. Margin is protected on the conversion and retention
              side of the equation.
            </p>
          </div>
          <div className="can-flow">
            {convFlow.map((step, i) => (
              <span key={step} className="can-flow-item">
                <span className="can-flow-chip">{step}</span>
                {i < convFlow.length - 1 && (
                  <i
                    className="fa-solid fa-arrow-right can-flow-arrow"
                    aria-hidden="true"
                  />
                )}
              </span>
            ))}
          </div>
          <div className="can-conv-grid">
            {convCards.map((c) => (
              <article className="can-conv-card" key={c.title}>
                <Image
                  className="can-conv-img"
                  src={c.img}
                  alt={c.alt}
                  width={1920}
                  height={1280}
                />
                <h3>
                  <Link href={c.href}>{c.title}</Link>
                </h3>
                <p>{c.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 10. Industries */}
      <section className="section can-page">
        <div className="container">
          <div className="can-head">
            <Pill icon="fa-solid fa-headset" center>
              Industries
            </Pill>
            <h2>Categories we help grow in Canada</h2>
            <p className="lead">
              Category economics differ more than channel tactics do. Each of
              these has a dedicated practice page with the full method.
            </p>
          </div>
          <div className="can-industry-grid">
            {industries.map((ind) => (
              <article className="can-industry-card" key={ind.title}>
                <Image
                  className="can-industry-img"
                  src={ind.img}
                  alt={ind.alt}
                  width={1920}
                  height={1280}
                />
                <h3>
                  <Link href={ind.href}>{ind.title}</Link>
                </h3>
                <p>{ind.body}</p>
              </article>
            ))}
          </div>
          <p className="can-closing">
            Not listed? The framework still applies — see all{" "}
            <Link href="/industries/">industries we work with</Link>.
          </p>
        </div>
      </section>

      {/* 11. Market Expansion */}
      <section className="section can-page">
        <div className="container">
          <div className="can-head">
            <Pill icon="fa-solid fa-cubes-stacked" center>
              Market expansion
            </Pill>
            <h2>Beyond North America</h2>
            <p className="lead">
              Once the domestic base and the US channel are working, the next
              market should be chosen on landed cost and channel fit — not on
              which country sounds easiest.
            </p>
          </div>
          <div className="can-exp-grid">
            {expGroups.map((g) => (
              <article className="can-exp-card" key={g.title}>
                <Image
                  className="can-exp-img"
                  src={g.img}
                  alt={g.alt}
                  width={1920}
                  height={1280}
                />
                <h4 className="can-card-eyebrow">{g.eyebrow}</h4>
                <h3>{g.title}</h3>
                <p>{g.body}</p>
                <ul className="check-list check-list-blue">
                  {g.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
                <div className="can-link-rows">
                  {g.links.map((l) => (
                    <p key={l.label + l.href}>
                      <Link href={l.href}>{l.label}</Link>
                    </p>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 12. How We Work */}
      <section className="section section-soft can-page">
        <div className="container">
          <div className="can-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How we work
            </Pill>
            <h2>Our growth framework</h2>
            <p className="lead">
              The same six steps on every engagement, so you always know what
              is happening and why.
            </p>
          </div>
          <div className="can-step-grid">
            {steps.map((s) => (
              <article className="can-step-card" key={s.num}>
                <span className="can-step-num">{s.num}</span>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="can-closing">
            You get the same senior team through all six steps — no handover
            to a junior pod after the pitch.
          </p>
        </div>
      </section>

      {/* 13. Why Us */}
      <section className="section can-page">
        <div className="container">
          <div className="can-why-split">
            <div className="can-head can-head-left">
              <Pill icon="fa-solid fa-award">Why us</Pill>
              <h2>Why Canadian brands choose Dazzle Commerce</h2>
              <p className="lead">
                Three things clients tell us are different about working with
                us.
              </p>
            </div>
            <div className="can-why-img">
              <Image
                src="/images/can-whyus.webp"
                alt="Colleagues discussing an eCommerce growth plan"
                width={1920}
                height={1280}
              />
            </div>
          </div>
          <div className="can-why-grid">
            {whyCards.map((w) => (
              <article className="can-why-card" key={w.title}>
                <span className="can-tile can-tile-blue">
                  <i className={w.icon} aria-hidden="true" />
                </span>
                <h3>{w.title}</h3>
                <p>{w.body}</p>
                <ul className="check-list check-list-blue">
                  {w.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="can-closing">
            Ready to compare us properly? Start with{" "}
            <Link href="/case-studies/">the case studies</Link> and{" "}
            <Link href="/pricing/">what engagements cost</Link>.
          </p>
        </div>
      </section>

      {/* 14. Results */}
      <section className="section can-page">
        <div className="container">
          <div className="can-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Results
            </Pill>
            <h2>What this looks like in practice</h2>
            <p className="lead">
              Three engagements with a Canadian or cross-border dimension, and
              the constraint that was actually holding growth back.
            </p>
          </div>
          <div className="can-case-grid">
            {cases.map((c) => (
              <article className="can-case-card" key={c.name}>
                <Image
                  className="can-case-img"
                  src={c.img}
                  alt={c.alt}
                  width={1920}
                  height={1280}
                />
                <h3>
                  <Link href={c.href}>{c.name}</Link>
                </h3>
                <p className="can-case-sub">{c.sub}</p>
                <div>
                  <p className="can-case-label">MARKET CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="can-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="can-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="can-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="can-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="can-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row can-case-btns">
            <Link className="btn" href="/case-studies/">
              Read the full case studies
            </Link>
            <Link className="btn btn-outline" href="/portfolio/">
              See the portfolio{" "}
              <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 15. Market Insights */}
      <section className="section can-page">
        <div className="container">
          <div className="can-head">
            <Pill icon="fa-solid fa-book-open" center>
              Market insights
            </Pill>
            <h2>What we are seeing in Canada right now</h2>
            <p className="lead">
              Short reads from the accounts we run, updated as the market
              moves.
            </p>
          </div>
          <div className="can-insight-grid">
            {insights.map((ins) => (
              <article className="can-insight-card" key={ins.title}>
                <Image
                  className="can-insight-img"
                  src={ins.img}
                  alt={ins.alt}
                  width={1920}
                  height={1280}
                />
                <h4 className="can-card-eyebrow">{ins.eyebrow}</h4>
                <h3>
                  <Link href={ins.href}>{ins.title}</Link>
                </h3>
                <p>{ins.body}</p>
              </article>
            ))}
          </div>
          <div className="btn-row can-insight-btns">
            <Link className="btn btn-outline" href="/blog/">
              Read the blog{" "}
              <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 16. FAQs */}
      <section className="section can-page">
        <div className="container">
          <div className="can-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Questions Canadian brands ask us</h2>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section can-page final-cta-blue can-cta">
        <div className="container">
          <h2>Ready to grow properly in Canada?</h2>
          <p className="lead">
            Tell us what you sell, which channels you run and whether the US
            is on the roadmap. We will come back with an honest read on what
            is fixable first — and what is not worth doing at all.
          </p>
          <div className="btn-row">
            <Link className="btn btn-light" href="/contact/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" />{" "}
              Book a Canada growth call
            </Link>
            <Link className="btn" href="/pricing/">
              See pricing and packages{" "}
              <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

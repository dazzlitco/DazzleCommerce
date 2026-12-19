import "./page.css";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "eCommerce Marketing Agency India | Dazzle Commerce",
  description:
    "Indian eCommerce agency running store management, marketplace growth, SEO, PPC, CRO and retention, with RTO and prepaid conversion treated as revenue work.",
  alternates: { canonical: "https://dazzlecommerce.com/ecommerce-agency-india/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/ecommerce-agency-india/",
    siteName: "Dazzle Commerce",
    title: "eCommerce Marketing Agency India | Dazzle Commerce",
    description:
      "Indian eCommerce agency running store management, marketplace growth, SEO, PPC, CRO and retention, with RTO and prepaid conversion treated as revenue work.",
  },
  twitter: {
    card: "summary_large_image",
    title: "eCommerce Marketing Agency India | Dazzle Commerce",
    description:
      "Indian eCommerce agency running store management, marketplace growth, SEO, PPC, CRO and retention, with RTO and prepaid conversion treated as revenue work.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    q: "How do we bring our RTO rate down?",
    a: "Three levers do most of the work: convert COD intenders to prepaid with a small incentive, tighten address and pincode validation at checkout, and fix the listing content and sizing that cause the return in the first place. Brands that ran all three went from 39.2% RTO at the November 2025 festive peak to around 21% by March 2026; brands that ran none stayed where they were.",
  },
  {
    q: "Should we restrict cash on delivery?",
    a: "Not outright. Restricting it by pincode serviceability and cart value, and pricing it so prepaid is the better deal, protects margin without losing the first-time buyer who needs COD to trust you.",
  },
  {
    q: "Do we need a Hindi or regional-language store?",
    a: "Only if non-metro demand is a meaningful share of your orders or your paid media reaches there. A half-translated store performs worse than an English-only one, so we size the opportunity before recommending the build.",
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
    q: "Do you advise on GST and duty?",
    a: "We advise on commercial structure — how COD, shipping and discounts are priced, and what each does to conversion and returns. GST registration and tax treatment itself should be confirmed with your chartered accountant.",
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
  "Prepaid conversion and RTO control treated as revenue work, not logistics admin",
  "Tier 2 and Tier 3 demand planned separately from the metros",
  "Festive calendar planned a quarter ahead, not the week before",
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
    value: "39.2%",
    label: "Festive-peak RTO",
    sub: "Nov 2025, Unicommerce FY26 data",
  },
  {
    value: "58%",
    label: "COD return rate",
    sub: "Against under 15% on prepaid",
  },
  {
    value: "66%",
    label: "Tier 2 and 3 share",
    sub: "Of incremental FY26 order volume",
  },
  {
    value: "21%",
    label: "FY26 market growth",
    sub: "Online retail, year on year",
  },
];

const oppGroups = [
  {
    title: "Where the opportunity sits",
    items: [
      "Tier 2 and Tier 3 cities drove 66% of incremental D2C order volume in FY26",
      "Around 290 to 300 million people now shop online, and the newest cohort is not metro",
      "Health, pharma, beauty and personal care grew 48% and 41% year on year",
      "UPI handles roughly 81% of retail payment transactions, so prepaid is finally realistic",
      "ONDC passed 344 million orders across about 1,100 towns, giving an alternative to the duopoly",
    ],
  },
  {
    title: "What makes it hard",
    items: [
      "Return to origin ran at 39.2% at the November 2025 festive peak",
      "58% of cash-on-delivery orders came back in the festive quarter, against under 15% prepaid",
      "A discount-led festive calendar that sets the price expectation for the whole year",
      "Language and category demand that shift sharply between states",
      "Marketplace commission plus ad cost plus RTO, stacked on the same order",
    ],
  },
];

const services = [
  {
    num: "01",
    title: "eCommerce Management",
    href: "/ecommerce-management/",
    icon: "fa-solid fa-store",
    body: "Day-to-day ownership of catalogue, pricing, promotions, inventory signals and channel health across every Indian storefront and marketplace account you run.",
  },
  {
    num: "02",
    title: "eCommerce Marketing",
    href: "/ecommerce-marketing/",
    icon: "fa-solid fa-bullhorn",
    body: "A single demand plan across search, social, marketplaces and email, budgeted to contribution margin after commission, ad cost and returns.",
  },
  {
    num: "03",
    title: "eCommerce SEO",
    href: "/ecommerce-seo/",
    icon: "fa-solid fa-magnifying-glass",
    body: "Category, collection and product-page visibility for high-intent Indian search, including the regional-language queries your metros-only plan is missing.",
  },
  {
    num: "04",
    title: "eCommerce PPC",
    href: "/ecommerce-ppc/",
    icon: "fa-solid fa-rectangle-ad",
    body: "Paid search, shopping, social and retail media managed against blended acquisition cost, with the festive calendar priced in rather than reacted to.",
  },
  {
    num: "05",
    title: "Conversion Rate Optimization",
    href: "/conversion-rate-optimization/",
    icon: "fa-solid fa-arrow-up-right-dots",
    body: "Research-led testing on the pages that carry your revenue, with prepaid conversion treated as a CRO problem: PDP, cart, checkout, payment choice and returns policy.",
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
    body: "Theme, template and integration work on Shopify, WooCommerce, BigCommerce and Adobe Commerce, including UPI and payment-gateway setup and GST-aware invoicing.",
  },
  {
    num: "08",
    title: "Creative & Content",
    href: "/ecommerce-creative-content/",
    icon: "fa-solid fa-palette",
    body: "Product photography direction, listing imagery, A+ content, video and ad creative built so the product arrives looking like the listing — the cheapest return reduction there is.",
  },
  {
    num: "09",
    title: "Marketplace Management",
    href: "/marketplace-management-marketing/",
    icon: "fa-solid fa-shop",
    body: "Listing quality, buy-box health, retail media and account operations across Amazon.in, Flipkart and the marketplaces your category actually sells on.",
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
    img: "/images/ind-journey-discover.webp",
    alt: "Shopper browsing an online store with a payment card in hand",
    eyebrow: "DISCOVER",
    title: "Discovery is mobile, social and vernacular",
    body: "Short-form video, creators, search and marketplace browse seed demand, increasingly in regional languages rather than English. We plan discovery on incrementality rather than last-click credit, and separately for metro and non-metro audiences.",
  },
  {
    img: "/images/ind-journey-research.webp",
    alt: "Shopper comparing products online at home on a laptop",
    eyebrow: "RESEARCH & COMPARE",
    title: "Payment choice is the trust decision",
    body: "A first-time buyer reaches for cash on delivery because it costs nothing to change their mind. Earning the prepaid order instead — through clear sizing, real photography, visible return terms and a small incentive — is the single highest-leverage change most Indian brands can make.",
  },
  {
    img: "/images/ind-journey-deliver.webp",
    alt: "Courier delivering packages to a customer at home",
    eyebrow: "DELIVERY & REPEAT",
    title: "Delivery and returns decide the second order",
    body: "Transit times vary enormously between a metro pincode and a Tier 3 one. Being accurate about delivery beats being optimistic, and a return handled well is what earns the next order rather than ending the relationship.",
  },
];

const channels = [
  {
    img: "/images/ind-channel-store.webp",
    alt: "Online store owner preparing packages beside a laptop",
    title: "Your own storefront",
    body: "The margin channel and the place your brand story lives. We manage the platform, merchandising and checkout experience, including payment-gateway configuration and GST-aware invoicing.",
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
    img: "/images/ind-channel-market.webp",
    alt: "Warehouse storage with stacked cardboard boxes ready for marketplace orders",
    title: "Marketplaces Indians shop",
    body: "Where most discovery and comparison happens, and where a new brand gets its first distribution. Listing quality, buy-box health, retail media and account operations.",
    links: [
      { label: "Amazon.in", href: "/amazon-agency/" },
      { label: "Flipkart", href: "/marketplace-management-marketing/" },
      { label: "Meesho", href: "/marketplace-management-marketing/" },
      { label: "Myntra", href: "/marketplace-management-marketing/" },
      { label: "Nykaa", href: "/marketplace-management-marketing/" },
      { label: "All marketplaces", href: "/marketplace-management-marketing/" },
    ],
  },
  {
    img: "/images/ind-channel-acq.webp",
    alt: "Analyst reviewing eCommerce performance charts on a tablet",
    title: "Acquisition and retention",
    body: "The demand engine that feeds both. Search, paid media, creative and lifecycle planned together against one blended acquisition target, net of returns.",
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
    img: "/images/ind-cross-ship.webp",
    alt: "Container ship docked under port cranes, the physical reality behind cross-border eCommerce",
    eyebrow: "INDIA INTO EXPORT MARKETS",
    title: "Selling from India into the GCC and the West",
    body: "Your manufacturing cost is an advantage and the diaspora demand is already there. What decides whether it works is where stock sits, who pays duty, and whether the price survives air freight.",
    bullets: [
      "Fulfilment options: direct export, an in-market 3PL or marketplace fulfilment",
      "Duty, de minimis treatment and documentation modelled before launch",
      "Destination-currency pricing that does not erode margin on conversion",
      "Separate in-market marketplace accounts rather than shipping from the Indian one",
    ],
    links: [
      { label: "eCommerce agency Dubai", href: "/ecommerce-agency-dubai/" },
      {
        label: "International expansion",
        href: "/international-ecommerce-expansion/",
      },
    ],
  },
  {
    img: "/images/ind-cross-van.webp",
    alt: "Delivery van loaded with cardboard boxes for cross-border shipping",
    eyebrow: "GLOBAL INTO INDIA",
    title: "Selling into India from outside it",
    body: "India rewards patience and punishes a copy-paste launch. The brands that stall are the ones that bring Western pricing, Western payment assumptions and an English-only catalogue.",
    bullets: [
      "INR pricing set for the segment you actually want, not converted from USD",
      "A payment stack that covers UPI, cards, wallets and a COD policy you can defend",
      "Delivery timelines quoted honestly by pincode tier rather than nationally",
      "Marketplace-first entry where the category justifies it, before the owned store scales",
    ],
    links: [
      { label: "eCommerce management", href: "/ecommerce-management/" },
      { label: "Amazon", href: "/amazon-agency/" },
    ],
  },
  {
    img: "/images/ind-cross-hub.webp",
    alt: "Aerial view of a logistics hub handling multi-market eCommerce fulfilment",
    eyebrow: "LOGISTICS",
    title: "Pincode reach is a margin problem",
    body: "A long-haul delivery into a Tier 3 pincode can cost several times a metro one, and if it is a cash-on-delivery order that is refused, you pay the freight twice and sell nothing. Flat national free-shipping thresholds are the most common cause of margin leakage we find on Indian stores.",
    bullets: [],
    links: [],
  },
  {
    img: "/images/ind-cross-parcel.webp",
    alt: "Hands holding an export parcel with a customs declaration attached",
    eyebrow: "RETURNS ECONOMICS",
    title: "What COD actually costs you",
    body: "Whether cash on delivery is offered freely, restricted by pincode and cart value, or priced with a prepaid incentive changes conversion rate, return rate and support volume together. We model all three before recommending one.",
    bullets: [],
    links: [],
  },
];

const langGroups = [
  {
    img: "/images/ind-lang-street.webp",
    alt: "Street art on a wall in Mumbai, India",
    eyebrow: "WHEN IT MATTERS",
    title: "When a second language pays for itself",
    body: "If non-metro demand is a meaningful share of your orders, or you are running paid media into Tier 2 and Tier 3 markets, a vernacular experience stops being a nice-to-have. We look at where your traffic and revenue actually come from before making the call.",
    bullets: [
      "Share of sessions, orders and paid spend coming from each state and city tier",
      "Category norms — some verticals convert fine in English, others do not",
      "Whether support and returns can be handled in that language once you invite it",
    ],
    links: [],
  },
  {
    img: "/images/ind-lang-grid.webp",
    alt: "Shopper browsing a collection grid on an online store using a laptop",
    eyebrow: "HOW WE BUILD IT",
    title: "Doing it properly rather than partially",
    body: "A half-translated store performs worse than an English-only one, because it promises an experience it cannot deliver. If we build a second language, we build the whole path: product content, checkout, email and support touchpoints.",
    bullets: [
      "Product and category content translated by people, not machine-swapped",
      "Checkout, payment, shipping and returns messaging in the same language",
      "Vernacular keyword research rather than translated English keywords",
      "Lifecycle email, WhatsApp and support macros in both languages",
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
    img: "/images/ind-acq-search.webp",
    alt: "Search analytics charts on a laptop screen",
    title: "Earned demand",
    href: "/ecommerce-seo/",
    body: "Category and product visibility in Indian search, with local and vernacular intent handled properly rather than inherited from a global site. The compounding channel that lowers blended acquisition cost over time.",
  },
  {
    img: "/images/ind-acq-paid.webp",
    alt: "Advertising performance dashboard on a laptop",
    title: "Paid demand",
    href: "/ecommerce-ppc/",
    body: "Search, shopping, social and retail media managed to a blended target net of returns, with budget concentrated where serviceability and demand both work in your favour.",
  },
  {
    img: "/images/ind-acq-photo.webp",
    alt: "Photographer setting up studio lighting for product photography",
    title: "Creative that carries the message",
    href: "/ecommerce-creative-content/",
    body: "Creative is the biggest lever left in paid media, and in India it is also a returns lever: accurate imagery and sizing reduce the orders that come back. We produce and iterate against performance data rather than taste.",
  },
];

const convFlow = ["Acquire", "Convert", "Retain", "Grow"];

const convCards = [
  {
    img: "/images/ind-conv-checkout.webp",
    alt: "Online checkout screen showing payment details and cart",
    title: "Conversion",
    href: "/conversion-rate-optimization/",
    body: "Research-led testing across PDP, cart and checkout, with payment choice, delivery promise and returns messaging treated as first-class conversion levers rather than legal small print.",
  },
  {
    img: "/images/ind-conv-email.webp",
    alt: "Phone showing unread email notifications",
    title: "Retention",
    href: "/email-retention-marketing/",
    body: "Lifecycle flows, segmentation, replenishment timing and win-back campaigns built around real purchase intervals for your category, across email and WhatsApp.",
  },
  {
    img: "/images/ind-conv-ltv.webp",
    alt: "Warehouse aisle stacked with boxes and pallets",
    title: "Lifetime value",
    href: "/ecommerce-management/",
    body: "Cohort reporting that shows what a customer is worth by channel, city tier, payment method and first product — so acquisition budget can be set with confidence instead of guesswork.",
  },
];

const industries = [
  {
    img: "/images/ind-ind-fashion.webp",
    alt: "Rails of colourful garments in a fashion boutique",
    title: "Fashion & Apparel",
    href: "/fashion-ecommerce-agency/",
    body: "Fit, returns and seasonal merchandising.",
  },
  {
    img: "/images/ind-ind-beauty.webp",
    alt: "Shelves stocked with skincare and cosmetics products",
    title: "Beauty & Cosmetics",
    href: "/beauty-ecommerce-agency/",
    body: "Shade matching, routines and replenishment.",
  },
  {
    img: "/images/ind-ind-health.webp",
    alt: "A row of supplement and vitamin bottles on a shelf",
    title: "Health & Wellness",
    href: "/health-wellness-ecommerce-agency/",
    body: "Subscriptions, trust and claim compliance.",
  },
  {
    img: "/images/ind-ind-home.webp",
    alt: "A modern living room furnished around a large window",
    title: "Home & Furniture",
    href: "/home-furniture-ecommerce-agency/",
    body: "Considered purchases and bulky delivery.",
  },
  {
    img: "/images/ind-ind-electronics.webp",
    alt: "A retail display of headphones, audio devices and a speaker",
    title: "Electronics",
    href: "/electronics-ecommerce-agency/",
    body: "Specifications, comparison and warranty.",
  },
  {
    img: "/images/ind-ind-food.webp",
    alt: "Bags of roasted coffee lined up on a shelf",
    title: "Food & Beverage",
    href: "/food-beverage-ecommerce-agency/",
    body: "Freshness, shipping constraints and repeat.",
  },
  {
    img: "/images/ind-ind-sports.webp",
    alt: "A group training together in a gym",
    title: "Sports & Fitness",
    href: "/sports-fitness-ecommerce-agency/",
    body: "Goal-led discovery and community.",
  },
  {
    img: "/images/ind-ind-jewelry.webp",
    alt: "A jewellery display case filled with rings and necklaces",
    title: "Jewelry & Accessories",
    href: "/jewelry-ecommerce-agency/",
    body: "Gifting peaks and craftsmanship storytelling.",
  },
  {
    img: "/images/ind-ind-auto.webp",
    alt: "A mechanic inspecting a car engine in a workshop",
    title: "Automotive & Parts",
    href: "/automotive-ecommerce-agency/",
    body: "Fitment data and catalogue accuracy.",
  },
  {
    img: "/images/ind-ind-b2b.webp",
    alt: "A forklift moving pallets through a distribution warehouse",
    title: "B2B & Wholesale",
    href: "/b2b-wholesale-ecommerce-agency/",
    body: "Account pricing and reorder workflows.",
  },
];

const expGroups = [
  {
    img: "/images/ind-exp-inbound.webp",
    alt: "Hands holding a branded delivery box, the unboxing moment that sets up a second order",
    eyebrow: "INBOUND",
    title: "Entering India from overseas",
    body: "For international brands, India is a genuine market rather than a long-tail export line. Success usually comes down to whether stock sits locally, how the COD question is answered, and whether delivery promises are realistic outside the metros.",
    bullets: [
      "An Indian 3PL or marketplace fulfilment versus cross-border shipping per order",
      "INR pricing, GST treatment and checkout transparency",
      "Marketplace account structure alongside an Indian storefront",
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
    img: "/images/ind-exp-outbound.webp",
    alt: "Container ship at an industrial harbour ready for export",
    eyebrow: "OUTBOUND",
    title: "Growing beyond India",
    body: "The markets that usually work best for Indian brands are the ones with diaspora demand, a shared language or a strong marketplace route in. We size each before you commit inventory.",
    bullets: [
      "The Gulf, where diaspora demand and air freight times are both in your favour",
      "The United Kingdom and United States where language and category fit are strong",
      "Southeast Asia where marketplaces lead the entry",
    ],
    links: [
      { label: "eCommerce agency Dubai", href: "/ecommerce-agency-dubai/" },
      { label: "eCommerce agency UK", href: "/ecommerce-agency-uk/" },
      { label: "USA", href: "/ecommerce-agency-usa/" },
      {
        label: "Expansion",
        href: "/international-ecommerce-expansion/",
      },
      { label: "All markets we serve", href: "/locations-we-serve/" },
    ],
  },
];

const steps = [
  {
    num: "01",
    title: "Understand",
    body: "We start with your margin structure after commission, shipping and returns, your inventory reality and your current channel mix — not with a tactic list.",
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
    body: "Export markets, then further channels, added only once the Indian core is profitable and the operation can absorb them.",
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
    body: "We report contribution margin after commission, shipping, discounts and returns, not just revenue and ROAS.",
    bullets: [
      "Shipping and RTO cost inside the numbers, by city tier and by payment method",
      "Cohort value by channel, region and first product",
      "Budget decisions defended with evidence",
    ],
  },
  {
    icon: "fa-solid fa-earth-americas",
    title: "Returns and export depth",
    body: "Deep Indian execution, plus the GCC and Western market experience to take you into the next market properly.",
    bullets: [
      "RTO and prepaid conversion treated as a revenue workstream",
      "Marketplace expertise across Indian and international platforms",
      "Category practices behind every engagement",
    ],
  },
];

const cases = [
  {
    img: "/images/ind-case-kitchenary.webp",
    alt: "Dazzle Commerce paid media specialists reviewing campaign performance",
    name: "Kitchenary",
    href: "/kitchenary-home-kitchen-shopify-usa/",
    sub: "Home and kitchen brand, United States, DTC plus marketplace",
    challenge:
      "One national free-shipping threshold across the United States. The bulky cookware the ads pushed hardest was losing margin in transit, so revenue grew while profit stayed flat.",
    strategy:
      "Rebuilt shipping thresholds by zone and product weight, then re-weighted paid spend toward the lanes where landed cost supported the promise.",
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
    img: "/images/ind-case-nutriblend.webp",
    alt: "Dazzle Commerce SEO team working through category page structure",
    name: "NutriBlend",
    href: "/nutriblend-supplements-retention-uk/",
    sub: "Supplements and wellness, United Kingdom, subscription-led",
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
    img: "/images/ind-case-vac.webp",
    alt: "Dazzle Commerce marketplace team reviewing Amazon account performance",
    name: "Vac & Vacuums",
    href: "/vac-vacuums-amazon-marketplace-europe/",
    sub: "Consumer appliances, Europe, marketplace-heavy",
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
    img: "/images/ind-insight-prepaid.webp",
    alt: "Shopper holding a payment card while buying online",
    eyebrow: "CONVERSION",
    title: "Winning the prepaid order beats widening the COD net",
    href: "/blog/",
    body: "In the FY26 festive quarter, 58% of cash-on-delivery orders came back against under 15% of prepaid ones. A small prepaid incentive is almost always cheaper than the freight on a refused parcel.",
  },
  {
    img: "/images/ind-insight-pincode.webp",
    alt: "Customer collecting delivery boxes at the doorway",
    eyebrow: "RETENTION",
    title: "Pincode-accurate delivery promises drive repeat rate",
    href: "/blog/",
    body: "Quoting one national delivery window costs you every pincode it does not fit. Accurate estimates by city tier consistently lift second-order rate.",
  },
  {
    img: "/images/ind-insight-festive.webp",
    alt: "Colleagues cooperating in an office reviewing performance data",
    eyebrow: "STRATEGY",
    title: "The festive quarter needs its own P&L",
    href: "/blog/",
    body: "Blending festive and non-festive performance into one annual number hides how much of the year the discount is funding. Splitting them is usually the first thing we change.",
  },
];

export default function IndiaAgencyPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero ind-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-arrow-trend-up">India</Pill>
              <h1>
                eCommerce Marketing Agency India for D2C Brands and
                Marketplace Sellers
              </h1>
              <p className="lead">
                We are an eCommerce digital marketing agency in India running
                management and marketing for Indian brands — your own
                storefront, Amazon.in, Flipkart and the wider marketplace
                stack — in a market where the margin leak is almost never
                traffic. It is returns.
              </p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row ind-hero-btns">
                <Link className="btn" href="/contact/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" />{" "}
                  Book an India growth call
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing{" "}
                  <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="ind-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/ind-hero.webp"
                  alt="Mumbai skyline, the commercial centre of Indian eCommerce"
                  width={1920}
                  height={814}
                  priority
                />
              </div>
              <div className="ind-hero-stats">
                {heroStats.map((s) => (
                  <div className="ind-hero-stat" key={s.label}>
                    <span className="ind-hero-stat-icon">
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
      <section className="section ind-page">
        <div className="container">
          <div className="ind-head">
            <Pill icon="fa-solid fa-globe" center>
              Market opportunity
            </Pill>
            <h2>
              A vast market where the margin leak is returns, not traffic
            </h2>
            <p className="lead">
              Indian online retail reached roughly US$80 billion in FY26, up
              21% year on year, and D2C order volumes grew faster still at
              34%. The difficulty is what happens after the order. Nearly two
              in five orders came back at the November 2025 festive peak.
            </p>
          </div>
          <div className="ind-market-split">
            <div className="ind-market-lists">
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
            <div className="ind-market-img">
              <Image
                src="/images/ind-market-mumbai.webp"
                alt="Mumbai cityscape with new high-rise development"
                width={1920}
                height={1280}
              />
            </div>
          </div>
          <div className="ind-market-stats">
            {marketStats.map((s) => (
              <div className="ind-market-stat" key={s.label}>
                <h3>{s.value}</h3>
                <h4>{s.label}</h4>
                <p>{s.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. What We Run */}
      <section className="section section-soft ind-page">
        <div className="container">
          <div className="ind-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What we run
            </Pill>
            <h2>Our eCommerce services for the Indian market</h2>
            <p className="lead">
              Nine service lines, each with a specialist page behind it. On
              this page they are the Indian view; follow any card for the
              full method.
            </p>
          </div>
          <div className="ind-service-grid">
            {services.map((s) => (
              <article className="ind-service-card" key={s.num}>
                <div className="ind-service-top">
                  <span className="ind-service-num">{s.num}</span>
                  <span className="ind-tile ind-tile-blue">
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
          <p className="ind-closing">
            Every service is delivered by the same team that owns your
            number, so nothing falls between store, ads and lifecycle.
          </p>
        </div>
      </section>

      {/* 4. Buying Journey */}
      <section className="section section-soft ind-page">
        <div className="container">
          <div className="ind-head">
            <Pill icon="fa-solid fa-store" center>
              Buying journey
            </Pill>
            <h2>How Indian shoppers actually decide</h2>
            <p className="lead">
              Indian shoppers choose a payment method almost as carefully as
              they choose the product. Cash on delivery is a trust signal and
              a margin risk at the same time, and that tension sits at the
              centre of the journey.
            </p>
          </div>
          <div className="ind-flow">
            {journeySteps.map((step, i) => (
              <span key={step} className="ind-flow-item">
                <span className="ind-flow-chip">{step}</span>
                {i < journeySteps.length - 1 && (
                  <i
                    className="fa-solid fa-arrow-right ind-flow-arrow"
                    aria-hidden="true"
                  />
                )}
              </span>
            ))}
          </div>
          <div className="ind-journey-grid">
            {journeySubs.map((j) => (
              <article className="ind-journey-card" key={j.title}>
                <Image
                  className="ind-journey-img"
                  src={j.img}
                  alt={j.alt}
                  width={1920}
                  height={1280}
                />
                <h4 className="ind-card-eyebrow">{j.eyebrow}</h4>
                <h3>{j.title}</h3>
                <p>{j.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Channels */}
      <section className="section ind-page">
        <div className="container">
          <div className="ind-head">
            <Pill icon="fa-solid fa-compass" center>
              Channels
            </Pill>
            <h2>Where Indian revenue is won</h2>
            <p className="lead">
              Most Indian brands run three layers at once. We keep them
              coordinated so they compound instead of cannibalising each
              other.
            </p>
          </div>
          <div className="ind-channel-grid">
            {channels.map((c) => (
              <article className="ind-channel-card" key={c.title}>
                <Image
                  className="ind-channel-img"
                  src={c.img}
                  alt={c.alt}
                  width={1920}
                  height={1280}
                />
                <h3>{c.title}</h3>
                <p>{c.body}</p>
                <div className="ind-link-rows">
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
      <section className="section ind-page">
        <div className="container">
          <div className="ind-head">
            <Pill icon="fa-solid fa-calendar-days" center>
              Cross-border commerce
            </Pill>
            <h2>Indian brands going global, global brands entering India</h2>
            <p className="lead">
              Export is the clearest growth lever available to an established
              Indian D2C brand, and India is one of the largest markets a
              foreign brand can enter. Both work only when the operational
              cost is modelled first. It runs in both directions.
            </p>
          </div>
          <div className="ind-cross-grid">
            {crossGroups.map((g) => (
              <article className="ind-cross-card" key={g.title}>
                <Image
                  className="ind-cross-img"
                  src={g.img}
                  alt={g.alt}
                  width={1920}
                  height={1280}
                />
                <h4 className="ind-card-eyebrow">{g.eyebrow}</h4>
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
                  <div className="ind-link-rows">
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
          <p className="ind-closing">
            We advise on commercial structure and pricing. GST registration
            and tax treatment itself should always be confirmed with your
            chartered accountant.
          </p>
        </div>
      </section>

      {/* 7. Language */}
      <section className="section section-soft ind-page">
        <div className="container">
          <div className="ind-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Language
            </Pill>
            <h2>English, Hindi and regional-language experiences</h2>
            <p className="lead">
              Not every Indian business needs a multilingual storefront.
              Whether you do depends on your category, where your customers
              actually are and how you acquire them — so we size it before
              recommending it.
            </p>
          </div>
          <div className="ind-lang-grid">
            {langGroups.map((g) => (
              <article className="ind-lang-card" key={g.title}>
                <Image
                  className="ind-lang-img"
                  src={g.img}
                  alt={g.alt}
                  width={1920}
                  height={1280}
                />
                <h4 className="ind-card-eyebrow">{g.eyebrow}</h4>
                <h3>{g.title}</h3>
                <p>{g.body}</p>
                <ul className="check-list check-list-blue">
                  {g.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
                {g.links.length > 0 && (
                  <div className="ind-link-rows">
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
          <p className="ind-closing">
            If a second language is not commercially justified for your brand
            yet, we will say so rather than sell you the build.
          </p>
        </div>
      </section>

      {/* 8. Acquisition */}
      <section className="section ind-page">
        <div className="container">
          <div className="ind-head">
            <Pill icon="fa-solid fa-code" center>
              Acquisition
            </Pill>
            <h2>How we build demand in a discount-led market</h2>
            <p className="lead">
              India has no shortage of traffic. What it has is a shopper
              trained by a decade of festive discounting, so demand built on
              price alone never compounds. Each stage below has its own owner
              and its own number.
            </p>
          </div>
          <div className="ind-flow">
            {acqFlow.map((step, i) => (
              <span key={step} className="ind-flow-item">
                <span className="ind-flow-chip">{step}</span>
                {i < acqFlow.length - 1 && (
                  <i
                    className="fa-solid fa-arrow-right ind-flow-arrow"
                    aria-hidden="true"
                  />
                )}
              </span>
            ))}
          </div>
          <div className="ind-acq-grid">
            {acqCards.map((c) => (
              <article className="ind-acq-card" key={c.title}>
                <Image
                  className="ind-acq-img"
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
      <section className="section section-soft ind-page">
        <div className="container">
          <div className="ind-head">
            <Pill icon="fa-solid fa-envelope-open-text" center>
              Conversion and retention
            </Pill>
            <h2>Turning traffic into repeat revenue</h2>
            <p className="lead">
              Repeat rate is where Indian D2C economics are decided. A brand
              still under 20% repeat purchase at ninety days is buying every
              order twice, and no amount of ad efficiency fixes that.
            </p>
          </div>
          <div className="ind-flow">
            {convFlow.map((step, i) => (
              <span key={step} className="ind-flow-item">
                <span className="ind-flow-chip">{step}</span>
                {i < convFlow.length - 1 && (
                  <i
                    className="fa-solid fa-arrow-right ind-flow-arrow"
                    aria-hidden="true"
                  />
                )}
              </span>
            ))}
          </div>
          <div className="ind-conv-grid">
            {convCards.map((c) => (
              <article className="ind-conv-card" key={c.title}>
                <Image
                  className="ind-conv-img"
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
      <section className="section ind-page">
        <div className="container">
          <div className="ind-head">
            <Pill icon="fa-solid fa-headset" center>
              Industries
            </Pill>
            <h2>Categories we help grow in India</h2>
            <p className="lead">
              Category economics differ more than channel tactics do, and
              India’s growth is uneven: health and pharma grew 48% and beauty
              and personal care 41% year on year, while fashion grew 21% and
              carries the heaviest returns. Each practice below has a
              dedicated page with the full method.
            </p>
          </div>
          <div className="ind-industry-grid">
            {industries.map((ind) => (
              <article className="ind-industry-card" key={ind.title}>
                <Image
                  className="ind-industry-img"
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
          <p className="ind-closing">
            Not listed? The framework still applies — see all{" "}
            <Link href="/industries/">industries we work with</Link>.
          </p>
        </div>
      </section>

      {/* 11. Market Expansion */}
      <section className="section ind-page">
        <div className="container">
          <div className="ind-head">
            <Pill icon="fa-solid fa-cubes-stacked" center>
              Market expansion
            </Pill>
            <h2>Beyond the domestic market</h2>
            <p className="lead">
              Once the Indian base is working, the next market should be
              chosen on landed cost and channel fit — not on which country
              sounds easiest.
            </p>
          </div>
          <div className="ind-exp-grid">
            {expGroups.map((g) => (
              <article className="ind-exp-card" key={g.title}>
                <Image
                  className="ind-exp-img"
                  src={g.img}
                  alt={g.alt}
                  width={1920}
                  height={1280}
                />
                <h4 className="ind-card-eyebrow">{g.eyebrow}</h4>
                <h3>{g.title}</h3>
                <p>{g.body}</p>
                <ul className="check-list check-list-blue">
                  {g.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
                <div className="ind-link-rows">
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
      <section className="section section-soft ind-page">
        <div className="container">
          <div className="ind-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How we work
            </Pill>
            <h2>Our growth framework</h2>
            <p className="lead">
              The same six steps on every engagement, so you always know what
              is happening and why.
            </p>
          </div>
          <div className="ind-step-grid">
            {steps.map((s) => (
              <article className="ind-step-card" key={s.num}>
                <span className="ind-step-num">{s.num}</span>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="ind-closing">
            You get the same senior team through all six steps — no handover
            to a junior pod after the pitch.
          </p>
        </div>
      </section>

      {/* 13. Why Us */}
      <section className="section ind-page">
        <div className="container">
          <div className="ind-why-split">
            <div className="ind-head ind-head-left">
              <Pill icon="fa-solid fa-award">Why us</Pill>
              <h2>Why Indian brands choose Dazzle Commerce</h2>
              <p className="lead">
                Three things clients tell us are different about working with
                us.
              </p>
            </div>
            <div className="ind-why-img">
              <Image
                src="/images/ind-whyus.webp"
                alt="Colleagues discussing an eCommerce growth plan"
                width={1920}
                height={1280}
              />
            </div>
          </div>
          <div className="ind-why-grid">
            {whyCards.map((w) => (
              <article className="ind-why-card" key={w.title}>
                <span className="ind-tile ind-tile-blue">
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
          <p className="ind-closing">
            Ready to compare us properly? Start with{" "}
            <Link href="/case-studies/">the case studies</Link> and{" "}
            <Link href="/pricing/">what engagements cost</Link>.
          </p>
        </div>
      </section>

      {/* 14. Results */}
      <section className="section ind-page">
        <div className="container">
          <div className="ind-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Results
            </Pill>
            <h2>What this looks like in practice</h2>
            <p className="lead">
              Three engagements from our wider book. None of them is an
              Indian brand, so read them for the constraint rather than the
              country — in each case the thing holding growth back was not
              demand.
            </p>
          </div>
          <div className="ind-case-grid">
            {cases.map((c) => (
              <article className="ind-case-card" key={c.name}>
                <Image
                  className="ind-case-img"
                  src={c.img}
                  alt={c.alt}
                  width={1920}
                  height={1280}
                />
                <h3>
                  <Link href={c.href}>{c.name}</Link>
                </h3>
                <p className="ind-case-sub">{c.sub}</p>
                <div>
                  <p className="ind-case-label">MARKET CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="ind-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="ind-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="ind-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="ind-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="ind-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row ind-case-btns">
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
      <section className="section ind-page">
        <div className="container">
          <div className="ind-head">
            <Pill icon="fa-solid fa-book-open" center>
              Market insights
            </Pill>
            <h2>What we are seeing in India right now</h2>
            <p className="lead">
              Short reads from the accounts we run, updated as the market
              moves.
            </p>
          </div>
          <div className="ind-insight-grid">
            {insights.map((ins) => (
              <article className="ind-insight-card" key={ins.title}>
                <Image
                  className="ind-insight-img"
                  src={ins.img}
                  alt={ins.alt}
                  width={1920}
                  height={1280}
                />
                <h4 className="ind-card-eyebrow">{ins.eyebrow}</h4>
                <h3>
                  <Link href={ins.href}>{ins.title}</Link>
                </h3>
                <p>{ins.body}</p>
              </article>
            ))}
          </div>
          <div className="btn-row ind-insight-btns">
            <Link className="btn btn-outline" href="/blog/">
              Read the blog{" "}
              <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 16. FAQs */}
      <section className="section ind-page">
        <div className="container">
          <div className="ind-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Questions Indian brands ask us</h2>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section ind-page final-cta-blue ind-cta">
        <div className="container">
          <h2>Ready to grow properly in India?</h2>
          <p className="lead">
            Tell us what you sell, which channels you run and what your RTO
            rate looks like. We will come back with an honest read on what is
            fixable first — and what is not worth doing at all.
          </p>
          <div className="btn-row">
            <Link className="btn btn-light" href="/contact/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" />{" "}
              Book an India growth call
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

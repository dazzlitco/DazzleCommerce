import "./page.css";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "eCommerce Web Design Agency in Dubai | Dazzle Commerce",
  description:
    "eCommerce web design, development and growth for Dubai and UAE brands - storefront builds, Amazon.ae and Noon, Arabic and English, COD done right.",
  alternates: { canonical: "https://dazzlecommerce.com/ecommerce-agency-dubai/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/ecommerce-agency-dubai/",
    siteName: "Dazzle Commerce",
    title: "eCommerce Web Design Agency in Dubai | Dazzle Commerce",
    description:
      "eCommerce web design, development and growth for Dubai and UAE brands - storefront builds, Amazon.ae and Noon, Arabic and English, COD done right.",
    modifiedTime: "2026-10-02T08:29:43-05:00",
  },
  twitter: {
    card: "summary_large_image",
    title: "eCommerce Web Design Agency in Dubai | Dazzle Commerce",
    description:
      "eCommerce web design, development and growth for Dubai and UAE brands - storefront builds, Amazon.ae and Noon, Arabic and English, COD done right.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    q: "Do we need an Arabic version of our store?",
    a: "For most UAE categories, yes — but only if it is built properly. A half-translated right-to-left store performs worse than a well-executed English one, so we scope the full path before recommending it.",
  },
  {
    q: "Should we remove cash on delivery?",
    a: "Not abruptly. COD is a trust mechanism, and removing it without first earning confidence just removes orders. We shift the mix with trust signals, incentives and checkout design instead.",
  },
  {
    q: "Amazon or Noon — which matters more?",
    a: (
      <>
        Both, and the balance depends on your category and market. Noon is
        often stronger in Saudi Arabia for certain categories. See{" "}
        <Link href="/noon-seller-management/">Noon</Link> and{" "}
        <Link href="/amazon-agency/">Amazon</Link>.
      </>
    ),
  },
  {
    q: "Do you work with brands entering the UAE from overseas?",
    a: "Yes. We usually recommend a marketplace-first entry to prove demand before committing to a fully localised storefront, since product registration and local fulfilment are the real gates.",
  },
  {
    q: "How do you handle Ramadan trading?",
    a: "Inventory, creative and budget are planned backwards from Ramadan and Eid rather than treating them as an overlay on a Western calendar. Preparation starts months ahead.",
  },
  {
    q: "Which platforms do you support?",
    a: (
      <>
        Shopify, WooCommerce, BigCommerce, Adobe Commerce, Wix and Squarespace
        on the store side, and the major regional marketplaces on the channel
        side. Each has its own <Link href="/platforms/">platform page</Link>.
      </>
    ),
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
    a: "Payment-mix and listing fixes usually move numbers within weeks. Arabic search visibility and retention gains build over quarters. We set expectations per workstream.",
  },
];

const heroChecks = [
  "One team across store, marketplaces, paid media and retention",
  "Arabic and English experiences built properly, not machine-translated",
  "COD, prepaid mix and returns handled as conversion levers",
  "Ramadan and regional trading calendars planned into the year",
];

const heroStats = [
  { value: "6", label: "GCC markets served", icon: "fa-solid fa-globe" },
  { value: "9", label: "Service lines", icon: "fa-solid fa-store" },
  {
    value: "10",
    label: "Industry practices",
    icon: "fa-solid fa-chart-column",
  },
];

const marketStats = [
  {
    value: "6",
    label: "GCC markets served",
    sub: "UAE and Saudi lead the volume",
  },
  {
    value: "2",
    label: "Languages expected",
    sub: "Arabic and English, properly",
  },
  {
    value: "80%+",
    label: "Mobile sessions",
    sub: "Across most UAE categories",
  },
  {
    value: "Ramadan",
    label: "Peak trading",
    sub: "A different calendar to the West",
  },
];

const oppGroups = [
  {
    title: "Where the opportunity sits",
    items: [
      "High disposable income and strong appetite for premium categories",
      "Very high smartphone and social commerce penetration",
      "Fast, well-developed last-mile delivery in the major cities",
      "Two dominant marketplaces that give new brands quick distribution",
      "Large expatriate populations that respond to international brands",
    ],
  },
  {
    title: "What makes it hard",
    items: [
      "Cash on delivery still carries meaningful share, with the return rate that implies",
      "Arabic-language experiences that are half-built read as untrustworthy",
      "Trading calendars built around Ramadan and Eid rather than Western peaks",
      "Customs and product registration requirements that vary by market",
      "Rising paid competition as regional players scale",
    ],
  },
];

const services = [
  {
    num: "01",
    title: "eCommerce Management",
    href: "/ecommerce-management/",
    icon: "fa-solid fa-store",
    body: "Day-to-day ownership of catalogue, pricing, promotions, inventory signals and channel health across every UAE storefront you run.",
  },
  {
    num: "02",
    title: "eCommerce Marketing",
    href: "/ecommerce-marketing/",
    icon: "fa-solid fa-bullhorn",
    body: "A single demand plan across search, social, marketplaces and messaging channels, budgeted to contribution margin rather than channel silos.",
  },
  {
    num: "03",
    title: "eCommerce SEO",
    href: "/ecommerce-seo/",
    icon: "fa-solid fa-magnifying-glass",
    body: "Arabic and English search visibility with correct bilingual architecture, rather than one English site with a translation widget bolted on.",
  },
  {
    num: "04",
    title: "eCommerce PPC",
    href: "/ecommerce-ppc/",
    icon: "fa-solid fa-rectangle-ad",
    body: "Paid search, social and marketplace retail media managed against blended acquisition cost across Dubai, the wider UAE and Saudi Arabia.",
  },
  {
    num: "05",
    title: "Conversion Rate Optimization",
    href: "/conversion-rate-optimization/",
    icon: "fa-solid fa-arrow-up-right-dots",
    body: "Research-led testing on PDP, cart and checkout, including the COD-versus-prepaid decision and how returns are presented.",
  },
  {
    num: "06",
    title: "Email & Retention Marketing",
    href: "/email-retention-marketing/",
    icon: "fa-solid fa-envelope-open-text",
    body: "Lifecycle flows and segmentation in both languages, built to raise repeat rate and lifetime value.",
  },
  {
    num: "07",
    title: "eCommerce Development Company",
    href: null,
    icon: "fa-solid fa-code",
    body: "Right-to-left layouts, bilingual catalogues, multi-currency and local payment integrations done properly at the template level.",
  },
  {
    num: "08",
    title: "Creative & Content",
    href: "/ecommerce-creative-content/",
    icon: "fa-solid fa-palette",
    body: "Product content, listing imagery and ad creative produced for UAE audiences in both languages rather than adapted as an afterthought.",
  },
  {
    num: "09",
    title: "Marketplace Management",
    href: "/marketplace-management-marketing/",
    icon: "fa-solid fa-shop",
    body: "Listing quality, buy-box health, retail media and account operations across Amazon, Noon and the regional platforms.",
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
    img: "/images/dub-journey-discover.webp",
    alt: "Shopper holding a smartphone while browsing online",
    eyebrow: "DISCOVER",
    title: "Social and messaging lead discovery",
    body: "Short-form video, creators and messaging apps carry more discovery weight here than in most Western markets. We plan for that rather than treating social as a retargeting channel.",
  },
  {
    img: "/images/dub-journey-compare.webp",
    alt: "Shopper comparing products on a laptop at a desk",
    eyebrow: "RESEARCH & COMPARE",
    title: "Comparison happens on the marketplaces",
    body: "Even shoppers who buy direct usually check Amazon and Noon first. Your listing content there is part of your brand experience whether you manage it or not.",
  },
  {
    img: "/images/dub-journey-delivery.webp",
    alt: "Courier in uniform delivering a package to a doorstep",
    eyebrow: "DELIVERY & REPEAT",
    title: "Same-day delivery is the norm in Dubai",
    body: "Same-day and next-day are widely expected in the major metros. Meeting that consistently is what earns the second order, and it is largely an operations decision.",
  },
];

const channels = [
  {
    img: "/images/dub-channel-store.webp",
    alt: "Online store owner holding a packaged customer order",
    title: "Your own storefront",
    body: "The margin channel and the place your brand story lives — in both languages. We manage the platform, bilingual merchandising, payment mix and checkout experience.",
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
    img: "/images/dub-channel-market.webp",
    alt: "Warehouse worker organising marketplace stock on shelves",
    title: "UAE marketplaces",
    body: "Amazon and Noon dominate regional discovery and comparison. Listing quality, buy-box health, retail media and account operations, run as an owned channel.",
    links: [
      { label: "Amazon", href: "/amazon-agency/" },
      { label: "Noon", href: "/noon-seller-management/" },
      { label: "TikTok Shop", href: "/tiktok-shop-agency/" },
      { label: "eBay", href: "/ebay-store-management/" },
      { label: "All marketplaces", href: "/marketplace-management-marketing/" },
    ],
  },
  {
    img: "/images/dub-channel-acq.webp",
    alt: "Screen showing eCommerce performance data visualisation",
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

const commerceGroups = [
  {
    img: "/images/dub-commerce-mall.webp",
    alt: "Interior of a large shopping mall in Dubai",
    eyebrow: "PREMIUM RETAIL",
    title: "A premium, mall-anchored retail culture",
    body: "Physical retail sets the quality benchmark shoppers bring online. Presentation, imagery and service standards are compared against a very high in-store experience, not against other websites.",
  },
  {
    img: "/images/dub-commerce-mobile.webp",
    alt: "Smartphone used for mobile shopping",
    eyebrow: "MOBILE FIRST",
    title: "Mobile and social commerce dominate",
    body: "A large majority of sessions and orders happen on a phone, often arriving from social or a messaging app. Merchandising and checkout are designed for that path first.",
  },
  {
    img: "/images/dub-commerce-delivery.webp",
    alt: "Delivery driver inside a courier van",
    eyebrow: "LAST MILE",
    title: "Fast last-mile in Dubai, slower beyond",
    body: "Same-day is routine in Dubai, Abu Dhabi, Riyadh and Jeddah, and considerably harder outside them. We set delivery promises that reflect that difference rather than averaging it.",
  },
  {
    img: "/images/dub-commerce-payment.webp",
    alt: "Customer making a contactless card payment on a terminal",
    eyebrow: "PAYMENT MIX",
    title: "Shifting the mix toward prepaid",
    body: "Prepaid orders convert to kept orders far more reliably than COD. Moving the mix without losing customers is a deliberate programme of incentives, trust signals and checkout design.",
  },
  {
    img: "/images/dub-commerce-calendar.webp",
    alt: "Shopping bags with sale tags during a peak retail period",
    eyebrow: "TRADING CALENDAR",
    title: "Ramadan, Eid and White Friday",
    body: "The UAE trading year has its own shape. Inventory, creative and budget plans are built around Ramadan and Eid, with Western peaks as secondary events rather than the main ones.",
  },
  {
    img: "/images/dub-commerce-market.webp",
    alt: "Traditional spice market in the old town of Dubai",
    eyebrow: "MARKET STRUCTURE",
    title: "Dubai, Abu Dhabi and the wider Gulf",
    body: "The UAE and Saudi Arabia behave differently in category demand, language mix and delivery economics. We treat them as separate markets that share infrastructure, not as one bloc.",
  },
];

const cxGroups = [
  {
    img: "/images/dub-cx-language.webp",
    alt: "Professional working on a laptop preparing Arabic language content",
    eyebrow: "LANGUAGE",
    title: "Arabic and English done properly",
    body: "A right-to-left layout with machine-translated product copy is worse than English alone, because it promises a local experience it cannot deliver. If we build Arabic, we build the whole path.",
    bullets: [
      "Right-to-left layouts handled at template level, not patched with CSS",
      "Arabic keyword research rather than translated English keywords",
      "Product content, checkout and support in the same language",
      "Creative shot and written for the audience, not captioned afterwards",
    ],
    links: [
      { label: "eCommerce development", href: "/ecommerce-development/" },
      { label: "eCommerce SEO", href: "/ecommerce-seo/" },
    ],
  },
  {
    img: "/images/dub-cx-payment.webp",
    alt: "Delivery courier receiving a cash-on-delivery payment at the door",
    eyebrow: "PAYMENTS AND TRUST",
    title: "Cash on delivery, returns and trust",
    body: "COD is a trust mechanism as much as a payment method. The answer is not to remove it, but to earn enough confidence that prepaid becomes the easier choice for the customer.",
    bullets: [
      "Trust signals that reduce the need for COD in the first place",
      "Incentives and checkout design that shift the mix toward prepaid",
      "Refusal and return handling that protects margin on COD orders",
      "Reporting that separates placed orders from kept orders",
    ],
    links: [
      { label: "CRO", href: "/conversion-rate-optimization/" },
      { label: "eCommerce management", href: "/ecommerce-management/" },
    ],
  },
];

const acqFlow = ["Demand", "Traffic", "Customer", "Revenue"];

const acqCards = [
  {
    img: "/images/dub-acq-earned.webp",
    alt: "Search analytics charts on a laptop screen",
    title: "Earned demand",
    href: "/ecommerce-seo/",
    body: "Bilingual search visibility with an architecture that lets Arabic and English rank independently instead of competing. The compounding channel that lowers blended acquisition cost.",
  },
  {
    img: "/images/dub-acq-paid.webp",
    alt: "Advertising performance dashboard on a laptop",
    title: "Paid demand",
    href: "/ecommerce-ppc/",
    body: "Paid search, social and marketplace retail media run per market, with budget concentrated where delivery economics and demand both work in your favour.",
  },
  {
    img: "/images/dub-acq-creative.webp",
    alt: "Photographer setting up studio lighting for product photography",
    title: "Creative for the region",
    href: "/ecommerce-creative-content/",
    body: "Creative produced for UAE audiences in both languages, at a cadence that keeps social-led discovery supplied without exhausting the budget.",
  },
];

const convFlow = ["Acquire", "Convert", "Retain", "Grow"];

const convCards = [
  {
    img: "/images/dub-conv-conversion.webp",
    alt: "Online checkout screen showing payment details and cart",
    title: "Conversion",
    href: "/conversion-rate-optimization/",
    body: "Research-led testing across PDP, cart and checkout, with payment choice, trust signals and returns messaging treated as core conversion levers.",
  },
  {
    img: "/images/dub-conv-retention.webp",
    alt: "Phone showing unread email notifications",
    title: "Retention",
    href: "/email-retention-marketing/",
    body: "Lifecycle flows in both languages, including the messaging channels UAE customers actually respond on rather than email alone.",
  },
  {
    img: "/images/dub-conv-ltv.webp",
    alt: "Warehouse aisle stacked with boxes and pallets",
    title: "Lifetime value",
    href: "/ecommerce-management/",
    body: "Cohort reporting based on kept orders and net of returns, by market, channel and payment method — so acquisition budget is set on real value.",
  },
];

const industries = [
  {
    img: "/images/dub-ind-fashion.webp",
    alt: "Rails of colourful garments in a fashion boutique",
    title: "Fashion & Apparel",
    href: "/fashion-ecommerce-agency/",
    body: "Fit, returns and seasonal merchandising.",
  },
  {
    img: "/images/dub-ind-beauty.webp",
    alt: "Shelves stocked with skincare and cosmetics products",
    title: "Beauty & Cosmetics",
    href: "/beauty-ecommerce-agency/",
    body: "Shade matching, routines and replenishment.",
  },
  {
    img: "/images/dub-ind-health.webp",
    alt: "A row of supplement and vitamin bottles on a shelf",
    title: "Health & Wellness",
    href: "/health-wellness-ecommerce-agency/",
    body: "Subscriptions, trust and claim compliance.",
  },
  {
    img: "/images/dub-ind-home.webp",
    alt: "A modern living room furnished around a large window",
    title: "Home & Furniture",
    href: "/home-furniture-ecommerce-agency/",
    body: "Considered purchases and bulky delivery.",
  },
  {
    img: "/images/dub-ind-electronics.webp",
    alt: "A retail display of headphones, audio devices and a speaker",
    title: "Electronics",
    href: "/electronics-ecommerce-agency/",
    body: "Specifications, comparison and warranty.",
  },
  {
    img: "/images/dub-ind-food.webp",
    alt: "Bags of roasted coffee lined up on a shelf",
    title: "Food & Beverage",
    href: "/food-beverage-ecommerce-agency/",
    body: "Freshness, shipping constraints and repeat.",
  },
  {
    img: "/images/dub-ind-sports.webp",
    alt: "A group training together in a gym",
    title: "Sports & Fitness",
    href: "/sports-fitness-ecommerce-agency/",
    body: "Goal-led discovery and community.",
  },
  {
    img: "/images/dub-ind-jewelry.webp",
    alt: "A jewellery display case filled with rings and necklaces",
    title: "Jewelry & Accessories",
    href: "/jewelry-ecommerce-agency/",
    body: "Gifting peaks and craftsmanship storytelling.",
  },
  {
    img: "/images/dub-ind-auto.webp",
    alt: "A mechanic inspecting a car engine in a workshop",
    title: "Automotive & Parts",
    href: "/automotive-ecommerce-agency/",
    body: "Fitment data and catalogue accuracy.",
  },
  {
    img: "/images/dub-ind-b2b.webp",
    alt: "A forklift moving pallets through a distribution warehouse",
    title: "B2B & Wholesale",
    href: "/b2b-wholesale-ecommerce-agency/",
    body: "Account pricing and reorder workflows.",
  },
];

const expGroups = [
  {
    img: "/images/dub-exp-inbound.webp",
    alt: "Container ships berthed at a major harbour",
    eyebrow: "INBOUND",
    title: "Entering the UAE market",
    body: "For international brands Dubai offers high order values and fast distribution, but entry is gated by product registration, local entity or free-zone arrangements, and whether you can support Arabic properly from day one.",
    bullets: [
      "Marketplace-first entry to test demand before a full localised storefront",
      "Product registration and labelling requirements by market",
      "Local fulfilment so the delivery promise is competitive",
    ],
    links: [
      { label: "Noon seller management", href: "/noon-seller-management/" },
      { label: "Amazon", href: "/amazon-agency/" },
    ],
  },
  {
    img: "/images/dub-exp-outbound.webp",
    alt: "Cranes at a seaport handling export cargo",
    eyebrow: "OUTBOUND",
    title: "Growing beyond the UAE",
    body: "For Dubai-based brands, the strongest next markets are usually those that share either language, logistics lanes or category appetite. We size each before you commit inventory.",
    bullets: [
      "The wider MENA region where Arabic content already travels",
      "The United Kingdom and Europe for premium and beauty categories",
      "Asia Pacific where marketplaces lead the entry",
    ],
    links: [
      { label: "eCommerce agency UK", href: "/ecommerce-agency-uk/" },
      {
        label: "eCommerce agency Europe",
        href: "/international-ecommerce-expansion/",
      },
      { label: "MENA", href: "/international-ecommerce-expansion/" },
      {
        label: "Asia Pacific",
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
    body: "We start with your margin structure net of COD refusals and returns, your inventory reality and your current channel mix — not with a tactic list.",
  },
  {
    num: "02",
    title: "Audit",
    body: "A full read of store, Arabic and English experiences, marketplace listings, paid accounts, lifecycle and analytics.",
  },
  {
    num: "03",
    title: "Strategize",
    body: "A prioritised plan with owners, budgets and expected outcomes, sequenced so the fastest margin recovery happens first.",
  },
  {
    num: "04",
    title: "Execute",
    body: "One team delivering across store, marketplaces, media, creative and lifecycle, working to a calendar built around Ramadan and regional peaks.",
  },
  {
    num: "05",
    title: "Optimize",
    body: "Continuous testing and reallocation against kept-order contribution margin, with a weekly rhythm and a monthly deep review.",
  },
  {
    num: "06",
    title: "Scale",
    body: "New GCC markets and then wider MENA added only once the Dubai core is profitable and the operation can absorb them.",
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
    icon: "fa-solid fa-language",
    title: "Bilingual done properly",
    body: "Arabic and English experiences built through the whole path rather than translated at the surface.",
    bullets: [
      "Right-to-left handled at template level",
      "Arabic keyword research, not translated keywords",
      "Support and lifecycle in the language you advertise in",
    ],
  },
  {
    icon: "fa-solid fa-chart-line",
    title: "Kept-order reporting",
    body: "We report contribution margin on orders that survive delivery and the return window, not orders placed.",
    bullets: [
      "COD refusals and returns inside the numbers",
      "Cohort value by market, channel and payment method",
      "Budget decisions defended with evidence",
    ],
  },
];

const cases = [
  {
    img: "/images/dub-case-kitchenary.webp",
    alt: "Dazzle Commerce paid media specialists reviewing campaign performance",
    name: "Kitchenary",
    href: "/kitchenary-home-kitchen-shopify-usa/",
    sub: "Home and kitchen brand, DTC plus marketplace",
    challenge:
      "Healthy order volume but poor kept-order margin: a large COD share, high refusal rate on bulky items, and reporting that counted placed orders as revenue.",
    strategy:
      "Rebuilt checkout trust signals and prepaid incentives to shift the payment mix, then re-weighted paid spend toward prepaid-leaning segments and cities.",
    services: "eCommerce management, PPC, CRO, marketplace management.",
    result:
      "Kept-order contribution margin recovered, and the reporting finally reflected what the business actually banked.",
    metrics: [
      { value: "+38%", label: "Contribution margin" },
      { value: "-21%", label: "Blended CAC" },
      { value: "+12%", label: "Repeat rate" },
    ],
  },
  {
    img: "/images/dub-case-nutriblend.webp",
    alt: "Dazzle Commerce SEO team working through category page structure",
    name: "NutriBlend",
    href: "/nutriblend-supplements-retention-uk/",
    sub: "Supplements and wellness, subscription-led",
    challenge:
      "Acquisition cost rising faster than lifetime value, with churn concentrated in the second and third months of the subscription.",
    strategy:
      "Reworked onboarding and replenishment timing around actual consumption intervals, then rebuilt win-back around the real churn window in both languages.",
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
    img: "/images/dub-case-vac.webp",
    alt: "Dazzle Commerce marketplace team reviewing Amazon account performance",
    name: "Vac & Vacuums",
    href: "/vac-vacuums-amazon-marketplace-europe/",
    sub: "Consumer appliances, marketplace-heavy",
    challenge:
      "Listings competing against the brand’s own resellers, with buy-box share falling and returns creeping up on one core model.",
    strategy:
      "Cleaned up catalogue and variation structure, enforced pricing policy, and rewrote listing content in both languages around the questions driving returns.",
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
    img: "/images/dub-insight-payments.webp",
    alt: "Shopper holding a payment card while buying on a phone",
    eyebrow: "PAYMENTS",
    title: "Trust signals move the payment mix",
    href: "/blog/",
    body: "Brands that earn confidence before checkout see prepaid share rise on its own. Removing COD without earning that confidence just removes orders.",
  },
  {
    img: "/images/dub-insight-retention.webp",
    alt: "Customer opening a delivered order at home",
    eyebrow: "RETENTION",
    title: "Arabic lifecycle outperforms English lifecycle",
    href: "/blog/",
    body: "When the store is bilingual but the email programme is not, retention quietly under-delivers for half the customer base.",
  },
  {
    img: "/images/dub-insight-strategy.webp",
    alt: "Performance charts shown on a tablet beside a laptop",
    eyebrow: "STRATEGY",
    title: "Placed orders are not revenue",
    href: "/blog/",
    body: "The single most common reporting error we find in UAE accounts is treating a placed COD order as banked. Everything downstream of that number is wrong.",
  },
];

export default function DubaiAgencyPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero dub-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-arrow-trend-up">Dubai &amp; UAE</Pill>
              <h1>
                eCommerce Web Design &amp; Development Agency in Dubai
              </h1>
              <p className="lead">
                We design, build and run eCommerce for brands selling in
                Dubai, the wider UAE and Saudi Arabia — your own storefront,
                Amazon.ae, Noon and the regional marketplace stack — in
                Arabic and English, with cash on delivery treated as a design
                problem rather than a nuisance.
              </p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row dub-hero-btns">
                <Link className="btn" href="/contact/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" />{" "}
                  Book a Dubai growth call
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing{" "}
                  <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="dub-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/dub-hero.webp"
                  alt="eCommerce web design agency team working in Dubai"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="dub-hero-stats">
                {heroStats.map((s) => (
                  <div className="dub-hero-stat" key={s.label}>
                    <span className="dub-hero-stat-icon">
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
      <section className="section dub-page">
        <div className="container">
          <div className="dub-head">
            <Pill icon="fa-solid fa-globe" center>
              Market opportunity
            </Pill>
            <h2>High spend, high expectations, unusual mechanics</h2>
            <p className="lead">
              Dubai has some of the highest average order values anywhere and
              some of the least familiar operating mechanics. Brands that
              copy a Western playbook into the UAE almost always stall on
              payment and language.
            </p>
          </div>
          <div className="dub-market-split">
            <div className="dub-market-lists">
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
            <div className="dub-market-img">
              <Image
                src="/images/dub-skyline.webp"
                alt="Dubai skyline with high-rise towers beside the water"
                width={1920}
                height={1280}
              />
            </div>
          </div>
          <div className="dub-market-stats">
            {marketStats.map((s) => (
              <div className="dub-market-stat" key={s.label}>
                <h3>{s.value}</h3>
                <h4>{s.label}</h4>
                <p>{s.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. What We Run */}
      <section className="section section-soft dub-page">
        <div className="container">
          <div className="dub-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What we run
            </Pill>
            <h2>eCommerce Web Design and Development Services in Dubai</h2>
            <p className="lead">
              Nine service lines, from eCommerce web design and development
              through to marketplace management, each with a specialist page
              behind it. On this page they are the Dubai view; follow any
              card for the full method.
            </p>
          </div>
          <div className="dub-service-grid">
            {services.map((s) => (
              <article className="dub-service-card" key={s.num}>
                <div className="dub-service-top">
                  <span className="dub-service-num">{s.num}</span>
                  <span className="dub-tile dub-tile-blue">
                    <i className={s.icon} aria-hidden="true" />
                  </span>
                </div>
                {s.href ? (
                  <h3>
                    <Link href={s.href}>{s.title}</Link>
                  </h3>
                ) : (
                  <h3>{s.title}</h3>
                )}
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="dub-closing">
            Every service is delivered by the same team that owns your
            number, so nothing falls between store, ads and lifecycle.
          </p>
        </div>
      </section>

      {/* 4. Buying Journey */}
      <section className="section section-soft dub-page">
        <div className="container">
          <div className="dub-head">
            <Pill icon="fa-solid fa-store" center>
              Buying journey
            </Pill>
            <h2>How UAE shoppers actually decide</h2>
            <p className="lead">
              Discovery is social and mobile, comparison happens on
              marketplaces, and the payment choice at checkout tells you a
              lot about whether the order will stick.
            </p>
          </div>
          <div className="dub-flow">
            {journeySteps.map((step, i) => (
              <span key={step} className="dub-flow-item">
                <span className="dub-flow-chip">{step}</span>
                {i < journeySteps.length - 1 && (
                  <i
                    className="fa-solid fa-arrow-right dub-flow-arrow"
                    aria-hidden="true"
                  />
                )}
              </span>
            ))}
          </div>
          <div className="dub-journey-grid">
            {journeySubs.map((j) => (
              <article className="dub-journey-card" key={j.title}>
                <Image
                  className="dub-journey-img"
                  src={j.img}
                  alt={j.alt}
                  width={1920}
                  height={1280}
                />
                <h4 className="dub-card-eyebrow">{j.eyebrow}</h4>
                <h3>{j.title}</h3>
                <p>{j.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Channels */}
      <section className="section dub-page">
        <div className="container">
          <div className="dub-head">
            <Pill icon="fa-solid fa-compass" center>
              Channels
            </Pill>
            <h2>Where UAE revenue is won</h2>
            <p className="lead">
              Most Dubai brands run three layers at once. We keep them
              coordinated so they compound instead of cannibalising each
              other.
            </p>
          </div>
          <div className="dub-channel-grid">
            {channels.map((c) => (
              <article className="dub-channel-card" key={c.title}>
                <Image
                  className="dub-channel-img"
                  src={c.img}
                  alt={c.alt}
                  width={1920}
                  height={1280}
                />
                <h3>{c.title}</h3>
                <p>{c.body}</p>
                <div className="dub-link-rows">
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

      {/* 6. Dubai Commerce */}
      <section className="section dub-page">
        <div className="container">
          <div className="dub-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Dubai commerce
            </Pill>
            <h2>Dubai and UAE eCommerce market conditions</h2>
            <p className="lead">
              Six things a Dubai plan has to account for that a Western plan
              simply does not contain.
            </p>
          </div>
          <div className="dub-commerce-grid">
            {commerceGroups.map((g) => (
              <article className="dub-commerce-card" key={g.title}>
                <Image
                  className="dub-commerce-img"
                  src={g.img}
                  alt={g.alt}
                  width={1920}
                  height={1280}
                />
                <h4 className="dub-card-eyebrow">{g.eyebrow}</h4>
                <h3>{g.title}</h3>
                <p>{g.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Customer Experience */}
      <section className="section section-soft dub-page">
        <div className="container">
          <div className="dub-head">
            <Pill icon="fa-solid fa-user-group" center>
              Customer experience
            </Pill>
            <h2>Arabic, English and the cash-on-delivery question</h2>
            <p className="lead">
              These two decide more UAE outcomes than any campaign does. Both
              are fixable, and both are usually treated as afterthoughts.
            </p>
          </div>
          <div className="dub-cx-grid">
            {cxGroups.map((g) => (
              <article className="dub-cx-card" key={g.title}>
                <Image
                  className="dub-cx-img"
                  src={g.img}
                  alt={g.alt}
                  width={1920}
                  height={1280}
                />
                <h4 className="dub-card-eyebrow">{g.eyebrow}</h4>
                <h3>{g.title}</h3>
                <p>{g.body}</p>
                <ul className="check-list check-list-blue">
                  {g.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
                <div className="dub-link-rows">
                  {g.links.map((l) => (
                    <p key={l.href}>
                      <Link href={l.href}>{l.label}</Link>
                    </p>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <p className="dub-closing">
            Most Dubai accounts we inherit are reporting placed orders. The
            number that matters is what survives delivery and the return
            window.
          </p>
        </div>
      </section>

      {/* 8. Acquisition */}
      <section className="section dub-page">
        <div className="container">
          <div className="dub-head">
            <Pill icon="fa-solid fa-code" center>
              Acquisition
            </Pill>
            <h2>How we build demand in Dubai</h2>
            <p className="lead">
              Demand becomes traffic, traffic becomes customers, customers
              become revenue. Each stage has its own owner and its own number.
            </p>
          </div>
          <div className="dub-flow">
            {acqFlow.map((step, i) => (
              <span key={step} className="dub-flow-item">
                <span className="dub-flow-chip">{step}</span>
                {i < acqFlow.length - 1 && (
                  <i
                    className="fa-solid fa-arrow-right dub-flow-arrow"
                    aria-hidden="true"
                  />
                )}
              </span>
            ))}
          </div>
          <div className="dub-acq-grid">
            {acqCards.map((c) => (
              <article className="dub-acq-card" key={c.title}>
                <Image
                  className="dub-acq-img"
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
      <section className="section section-soft dub-page">
        <div className="container">
          <div className="dub-head">
            <Pill icon="fa-solid fa-envelope-open-text" center>
              Conversion and retention
            </Pill>
            <h2>Turning traffic into kept, repeat revenue</h2>
            <p className="lead">
              In a COD market the gap between an order placed and an order
              kept is where the margin actually lives.
            </p>
          </div>
          <div className="dub-flow">
            {convFlow.map((step, i) => (
              <span key={step} className="dub-flow-item">
                <span className="dub-flow-chip">{step}</span>
                {i < convFlow.length - 1 && (
                  <i
                    className="fa-solid fa-arrow-right dub-flow-arrow"
                    aria-hidden="true"
                  />
                )}
              </span>
            ))}
          </div>
          <div className="dub-conv-grid">
            {convCards.map((c) => (
              <article className="dub-conv-card" key={c.title}>
                <Image
                  className="dub-conv-img"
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
      <section className="section dub-page">
        <div className="container">
          <div className="dub-head">
            <Pill icon="fa-solid fa-headset" center>
              Industries
            </Pill>
            <h2>Categories we help grow in the UAE</h2>
            <p className="lead">
              Category economics differ more than channel tactics do. Each of
              these has a dedicated practice page with the full method.
            </p>
          </div>
          <div className="dub-industry-grid">
            {industries.map((ind) => (
              <article className="dub-industry-card" key={ind.title}>
                <Image
                  className="dub-industry-img"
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
          <p className="dub-closing">
            Not listed? The framework still applies — see all{" "}
            <Link href="/industries/">industries we work with</Link>.
          </p>
        </div>
      </section>

      {/* 11. Market Expansion */}
      <section className="section dub-page">
        <div className="container">
          <div className="dub-head">
            <Pill icon="fa-solid fa-cubes-stacked" center>
              Market expansion
            </Pill>
            <h2>Entering the UAE, or growing out of it</h2>
            <p className="lead">
              Cross-border works in both directions. The constraint here is
              usually product registration and payment mix rather than demand.
            </p>
          </div>
          <div className="dub-exp-grid">
            {expGroups.map((g) => (
              <article className="dub-exp-card" key={g.title}>
                <Image
                  className="dub-exp-img"
                  src={g.img}
                  alt={g.alt}
                  width={1920}
                  height={1280}
                />
                <h4 className="dub-card-eyebrow">{g.eyebrow}</h4>
                <h3>{g.title}</h3>
                <p>{g.body}</p>
                <ul className="check-list check-list-blue">
                  {g.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
                <div className="dub-link-rows">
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
      <section className="section section-soft dub-page">
        <div className="container">
          <div className="dub-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How we work
            </Pill>
            <h2>Our growth framework</h2>
            <p className="lead">
              The same six steps on every engagement, so you always know what
              is happening and why.
            </p>
          </div>
          <div className="dub-step-grid">
            {steps.map((s) => (
              <article className="dub-step-card" key={s.num}>
                <span className="dub-step-num">{s.num}</span>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="dub-closing">
            You get the same senior team through all six steps — no handover
            to a junior pod after the pitch.
          </p>
        </div>
      </section>

      {/* 13. Why Us */}
      <section className="section dub-page">
        <div className="container">
          <div className="dub-why-split">
            <div className="dub-head dub-head-left">
              <Pill icon="fa-solid fa-award">Why us</Pill>
              <h2>Why Dubai brands choose Dazzle Commerce</h2>
              <p className="lead">
                Three things clients tell us are different about working with
                us.
              </p>
            </div>
            <div className="dub-why-img">
              <Image
                src="/images/dub-whyus.webp"
                alt="Colleagues reviewing an eCommerce plan together"
                width={1920}
                height={1280}
              />
            </div>
          </div>
          <div className="dub-why-grid">
            {whyCards.map((w) => (
              <article className="dub-why-card" key={w.title}>
                <span className="dub-tile dub-tile-blue">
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
          <p className="dub-closing">
            Ready to compare us properly? Start with{" "}
            <Link href="/case-studies/">the case studies</Link> and{" "}
            <Link href="/pricing/">what engagements cost</Link>.
          </p>
        </div>
      </section>

      {/* 14. Results */}
      <section className="section dub-page">
        <div className="container">
          <div className="dub-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Results
            </Pill>
            <h2>What this looks like in practice</h2>
            <p className="lead">
              Three engagements with a UAE dimension, and the constraint that
              was actually holding growth back.
            </p>
          </div>
          <div className="dub-case-grid">
            {cases.map((c) => (
              <article className="dub-case-card" key={c.name}>
                <Image
                  className="dub-case-img"
                  src={c.img}
                  alt={c.alt}
                  width={1920}
                  height={1280}
                />
                <h3>
                  <Link href={c.href}>{c.name}</Link>
                </h3>
                <p className="dub-case-sub">{c.sub}</p>
                <div>
                  <p className="dub-case-label">MARKET CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="dub-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="dub-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="dub-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="dub-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="dub-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row dub-case-btns">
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
      <section className="section dub-page">
        <div className="container">
          <div className="dub-head">
            <Pill icon="fa-solid fa-book-open" center>
              Market insights
            </Pill>
            <h2>What we are seeing in the UAE right now</h2>
            <p className="lead">
              Short reads from the accounts we run, updated as the market
              moves.
            </p>
          </div>
          <div className="dub-insight-grid">
            {insights.map((ins) => (
              <article className="dub-insight-card" key={ins.title}>
                <Image
                  className="dub-insight-img"
                  src={ins.img}
                  alt={ins.alt}
                  width={1920}
                  height={1280}
                />
                <h4 className="dub-card-eyebrow">{ins.eyebrow}</h4>
                <h3>
                  <Link href={ins.href}>{ins.title}</Link>
                </h3>
                <p>{ins.body}</p>
              </article>
            ))}
          </div>
          <div className="btn-row dub-insight-btns">
            <Link className="btn btn-outline" href="/blog/">
              Read the blog{" "}
              <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 16. FAQs */}
      <section className="section dub-page">
        <div className="container">
          <div className="dub-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Questions Dubai brands ask us</h2>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section dub-page final-cta-blue dub-cta">
        <div className="container">
          <h2>Ready to grow properly in Dubai and the UAE?</h2>
          <p className="lead">
            Tell us what you sell, which channels you run and what your COD
            share looks like. We will come back with an honest read on what
            is fixable first — and what is not worth doing at all.
          </p>
          <div className="btn-row">
            <Link className="btn btn-light" href="/contact/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" />{" "}
              Book a Dubai growth call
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

import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

/*
 * Home & Furniture — /home-furniture-ecommerce-agency/
 * Live source: https://dazzlecommerce.com/home-furniture-ecommerce-agency/ (page id 1349,
 * fetched 2026-12-02). Full word-for-word extraction:
 * clone-plan/furniture-extraction.md. Copy verified against the fresh served HTML
 * (control) + LiteSpeed CSS (post-1349) + direct viewing of all 8 live images.
 * Structure + CSS proven against the live LiteSpeed CSS.
 *
 * Variant: 66th WHOLESALE — walkthrough strings 239 IN / 43 OUT of 282 raw
 * (verdict.py; 7 of the OUT are href-only strings, not body copy). Clone carries
 * control copy throughout. FAQ answers are from the live JSON-LD.
 *
 * Live quirks reproduced here:
 * - Hero is the STANDARD family hero: pill chip (fa-layer-group), image right
 *   (40%), 2x2 stat grid overlapping the image bottom (margin-top -42px). The
 *   walkthrough's "no pill" and "left-aligned row under the image" are both wrong.
 * - H2 alignment (live CSS, per-widget text-align rules): CENTER everywhere
 *   except §5 Acquisition and §6 Conversion (text-align:start, split heads).
 *   Intros are text-align:center in every section (split-head intros are start).
 *   The walkthrough's "most H2s left, only Results/FAQ/CTA centered" is wrong —
 *   Results and FAQ H2s are center in control.
 * - §2 Problem cards carry small ORANGE square icon tiles (framed widgets,
 *   solid #F97316 with pale #FFF1E7 icons, 56px). All other card icon tiles
 *   are solid blue #0B5BF4.
 * - §3 service links are the settled bare slugs (/ecommerce-management/,
 *   /ecommerce-marketing/, /ecommerce-seo/, /ecommerce-ppc/,
 *   /conversion-rate-optimization/, /email-retention-marketing/,
 *   /ecommerce-development/, /ecommerce-creative-content/) — the walkthrough's
 *   short slugs are 0x in control. Card 08 body links "detail and scale imagery"
 *   → /ecommerce-product-photography/. §3 closing is "…hold the full
 *   methodology, deliverables and pricing."
 * - §4 Journey: step row has 7 stages (Inspiration/Browse/Compare/Visualise/
 *   Evaluate/Purchase/Deliver) but the detail cards are only 6 — Evaluate has
 *   NO detail card. Built exactly as control shows.
 * - §5 is a centered header + split body (text 52% left, image 43% right).
 * - §6 is a split-head: text left / image right (52%/43%, gap 48px).
 *   The fabric-samples image (home-conversion.jpg) belongs to §7, not §6.
 * - §7 is a split-head: image left / text right (43%/52%, gap 48px).
 * - §8 Delivery is NEW vs Fashion/Beauty/Health: centered header + split body
 *   (image LEFT 43% / text RIGHT 52%), caption line under the image,
 *   8-check list, link → /conversion-rate-optimization/.
 * - §10 closing "Marketplace management & marketing" →
 *   /marketplace-management-marketing/ (not /marketplace-management/);
 *   platform links are the settled agency/marketplace slugs, not
 *   /platforms/<name>/.
 * - §11 "By business model" is 8 div rows, 0 <table> on live.
 * - §13 Why Us cards DO carry icon tiles (46px blue).
 * - §14 Results case titles are plain H3 (NOT linked); labels are CHALLENGE /
 *   STRATEGY / SERVICES in that order; metric values are 26px green #0D9668.
 * - §14 extra line: "Kitchenary" → /kitchenary-home-kitchen-shopify-usa/;
 *   "See all six" → /case-studies/ (not /portfolio/); buttons →
 *   /case-studies/ + /portfolio/.
 * - §15 insight titles all → /blog/ (generic index).
 * - All 8 live image files are /2026/09/ (walkthrough's /2025/11/ URLs all
 *   wrong). Alt texts kept verbatim, even where they do not match the viewed
 *   scene (insight-seo: "grey chaise couch" is a cream sectional; insight-cro:
 *   "striped upholstery fabric" is fanned fabric swatch cards).
 */

export const metadata: Metadata = {
  title: "Furniture eCommerce Agency | Home & Decor Growth",
  description:
    "Home & furniture eCommerce agency for furniture and home brands: visual discovery, room-led merchandising, long-window acquisition, conversion and delivery experience built for high-consideration purchases.",
  alternates: { canonical: "https://dazzlecommerce.com/home-furniture-ecommerce-agency/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/home-furniture-ecommerce-agency/",
    siteName: "Dazzle Commerce",
    title: "Furniture eCommerce Agency | Home & Decor Growth",
    description:
      "Home & furniture eCommerce agency for furniture and home brands: visual discovery, room-led merchandising, long-window acquisition, conversion and delivery experience built for high-consideration purchases.",
    modifiedTime: "2026-09-04T05:52:18-05:00",
  },
  twitter: {
    card: "summary_large_image",
    title: "Furniture eCommerce Agency | Home & Decor Growth",
    description:
      "Home & furniture eCommerce agency for furniture and home brands: visual discovery, room-led merchandising, long-window acquisition, conversion and delivery experience built for high-consideration purchases.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "9 minutes",
  },
};

const heroStats = [
  { value: "+49%", label: "Furniture revenue growth", icon: "fa-solid fa-chart-line" },
  { value: "+38%", label: "Assisted conversion rate", icon: "fa-solid fa-bullseye" },
  { value: "-22%", label: "Delivery-related returns", icon: "fa-solid fa-truck-fast" },
  { value: "+27%", label: "Average order value", icon: "fa-solid fa-box" },
];

const heroChecks = [
  "Merchandised for inspiration and comparison, not just for category browsing",
  "Dimensions, materials and delivery treated as conversion content",
  "Long consideration windows measured properly instead of last-click",
];

const problems = [
  {
    title: "Shoppers cannot picture it in the room",
    body: "Dimensions on a spec table do not tell somebody whether a sofa fits their living room, so they stall rather than buy.",
    icon: "fa-solid fa-ruler-combined",
  },
  {
    title: "Six-week consideration windows",
    body: "The purchase is researched across weeks and devices, which makes last-click attribution actively misleading.",
    icon: "fa-solid fa-clock",
  },
  {
    title: "Delivery is part of the product",
    body: "Lead times, access, assembly and removal decide the purchase, and most sites mention them only at checkout.",
    icon: "fa-solid fa-truck-fast",
  },
  {
    title: "Returns are brutally expensive",
    body: "A returned sofa costs more than the margin on three of them, so preventing the wrong order matters more than easy returns.",
    icon: "fa-solid fa-rotate-left",
  },
  {
    title: "Product photography does too little",
    body: "Studio cut-outs sell the object. Room context sells the purchase, and most catalogs have almost none of it.",
    icon: "fa-solid fa-images",
  },
  {
    title: "No way to compare",
    body: "Shoppers compare four options in four tabs because the site gives them no way to do it in one.",
    icon: "fa-solid fa-scale-balanced",
  },
  {
    title: "Configuration complexity",
    body: "Fabrics, finishes, sizes and modules multiply variants until the catalog becomes unusable.",
    icon: "fa-solid fa-boxes-stacked",
  },
  {
    title: "Room and style search missed",
    body: "People search by room, style and problem. Catalogs organised by product type never appear in those results.",
    icon: "fa-solid fa-magnifying-glass",
  },
];

const services = [
  {
    num: "01",
    title: "eCommerce Management",
    href: "/ecommerce-management/",
    body: "Catalogs, room collections, configurations and ongoing store management.",
    icon: "fa-solid fa-gears",
  },
  {
    num: "02",
    title: "eCommerce Marketing",
    href: "/ecommerce-marketing/",
    body: "Integrated acquisition and growth across every channel you sell on.",
    icon: "fa-solid fa-chart-line",
  },
  {
    num: "03",
    title: "Furniture SEO",
    href: "/ecommerce-seo/",
    body: "Room, style and category pages, buying guides and product content.",
    icon: "fa-solid fa-magnifying-glass",
  },
  {
    num: "04",
    title: "Paid Advertising",
    href: "/ecommerce-ppc/",
    body: "Shopping, search, social and inspiration-led performance creative.",
    icon: "fa-solid fa-bullhorn",
  },
  {
    num: "05",
    title: "CRO & Customer Experience",
    href: "/conversion-rate-optimization/",
    body: "Visual discovery, comparison, dimensions, cart and checkout.",
    icon: "fa-solid fa-bullseye",
  },
  {
    num: "06",
    title: "Email & Retention",
    href: "/email-retention-marketing/",
    body: "Long-cycle nurture, post-delivery, room expansion and referral.",
    icon: "fa-solid fa-envelope",
  },
  {
    num: "07",
    title: "Development & Technology",
    href: "/ecommerce-development/",
    body: "Configurators, visualisation tooling, performance and integrations.",
    icon: "fa-solid fa-code",
  },
  {
    num: "08",
    title: "Creative & Content",
    href: "/ecommerce-creative-content/",
    body: (
      <>
        Room photography, styling,{" "}
        <Link href="/ecommerce-product-photography/">detail and scale imagery</Link>{" "}
        and performance creative.
      </>
    ),
    icon: "fa-solid fa-camera",
  },
];

const journeySteps = [
  "Inspiration",
  "Browse",
  "Compare",
  "Visualise",
  "Evaluate",
  "Purchase",
  "Deliver",
];

const journeyCards = [
  {
    title: "Inspiration",
    body: "Pinterest, social, search and paid media reach somebody who knows the room is wrong but not yet what to buy.",
  },
  {
    title: "Browse",
    body: "Room and style collections do the work a product-type category never can at this stage.",
  },
  {
    title: "Compare",
    body: "Materials, dimensions, construction and price are weighed against three other tabs.",
  },
  {
    title: "Visualise",
    body: "Room imagery, scale references, samples and configurators answer the question a spec table cannot.",
  },
  {
    title: "Purchase",
    body: "Delivery clarity, payment options and a calm checkout convert weeks of research into an order.",
  },
  {
    title: "Deliver",
    body: "Lead-time communication and the delivery itself decide whether the review and the referral happen.",
  },
];

const merchChecks = [
  "Room and style collections that carry the inspiration stage",
  "High-quality imagery: room context, scale, detail and construction",
  "Dimensions presented visually, not only as a table of numbers",
  "Materials, finishes and fabric detail treated as primary content",
  "Product comparison built into the site instead of left to browser tabs",
  "Samples and swatches offered where they shorten the decision",
  "Configurators for modular and made-to-order ranges",
  "Delivery, lead time and assembly surfaced before the cart, not at it",
];

const acquisitionCards = [
  {
    title: "Organic",
    body: "Room, style and buying-guide queries carry the top of this funnel, and they compound for years once you own them.",
    icon: "fa-solid fa-seedling",
    bullets: [
      "Room and style category SEO",
      "Buying guides and comparison content",
      "Product SEO across configurations and finishes",
      "Internal linking from inspiration into collections",
      "Visibility tracked by room and style cluster",
    ],
  },
  {
    title: "Paid",
    body: "Long consideration windows break naive attribution. We structure spend and measurement around that rather than pretending it is a two-day purchase.",
    icon: "fa-solid fa-bullhorn",
    bullets: [
      "Google Shopping and Performance Max",
      "Search on room, style and product terms",
      "Meta and Pinterest prospecting with room-led creative",
      "Retargeting sequenced across a six-week window",
      "Measurement built for assisted conversions",
    ],
  },
  {
    title: "Inspiration channels",
    body: "Where somebody decides they want a different room before they know what to buy.",
    icon: "fa-solid fa-image",
    bullets: [
      "Pinterest and visual discovery platforms",
      "Interior creators and styling partnerships",
      "Lookbooks and room sets as reusable assets",
      "User photography from real customer rooms",
      "Editorial that ranks and inspires at the same time",
    ],
  },
];

const conversionCards = [
  {
    title: "Discovery & comparison",
    body: "Helping somebody narrow four options down to one without leaving the site.",
    icon: "fa-solid fa-boxes-stacked",
    bullets: [
      "Room and style navigation alongside product types",
      "Filtering by size, material, finish, price and lead time",
      "Side-by-side comparison built into the site",
      "On-site search tuned to room and style language",
      "Mobile-first browsing, because inspiration happens on a phone",
    ],
  },
  {
    title: "Visualisation & confidence",
    body: "The page where a shopper decides they can picture it at home.",
    icon: "fa-solid fa-ruler-combined",
    bullets: [
      "Room-context photography at realistic scale",
      "Dimension diagrams and scale references",
      "Material and construction detail imagery",
      "Samples, swatches and configurators",
      "Reviews that mention size, comfort and delivery",
    ],
  },
  {
    title: "Cart & checkout",
    body: "Converting a considered decision without reintroducing doubt.",
    icon: "fa-solid fa-cart-shopping",
    bullets: [
      "Lead time and delivery terms stated before the cart",
      "Finance and payment options presented clearly",
      "Access, assembly and removal options at the right moment",
      "Checkout tested on mobile before desktop",
      "Room-based cross-sell rather than random accessories",
    ],
  },
];

const deliveryChecks = [
  "Lead times shown on product and collection pages, not discovered at checkout",
  "Delivery tiers explained plainly: kerbside, room of choice, assembly, removal",
  "Access questions asked early — stairs, doorways, lifts, parking",
  "Made-to-order timelines communicated honestly rather than optimistically",
  "Post-order communication through the wait, which is where anxiety lives",
  "Delivery-window booking that respects the customer’s time",
  "Damage and returns handled without making the customer chase",
  "Post-delivery follow-up used for reviews, photography and referral",
];

const loopSteps = [
  "First room",
  "Delivery",
  "Settle in",
  "Next room",
  "Referral",
  "Advocate",
];

const retentionCards = [
  {
    title: "Lifecycle messaging",
    bullets: [
      "Long-cycle nurture through a six-week decision",
      "Browse and cart recovery paced for considered purchases",
      "Post-delivery care, styling and warranty content",
      "Room-based win-back timed to renovation cycles",
    ],
  },
  {
    title: "Room expansion",
    bullets: [
      "Next-room recommendations based on what they bought",
      "Accessory and styling cross-sell after delivery",
      "New collection targeting by style preference",
      "Trade and repeat-buyer programmes where relevant",
    ],
  },
  {
    title: "Advocacy",
    bullets: [
      "Review requests timed after delivery and use",
      "Customer room photography collected and licensed",
      "Referral built into the post-delivery moment",
      "Interior professional and trade relationships",
    ],
  },
  {
    title: "Measurement",
    bullets: [
      "Assisted conversions across a long window",
      "Repeat and next-room purchase rate by cohort",
      "Lifetime value against acquisition cost by channel",
      "Contribution margin after delivery and returns",
    ],
  },
];

const platformGroups = [
  {
    title: "DTC commerce",
    body: "Where the room story, the configurator and the delivery promise are all yours to control.",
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
    title: "Marketplaces",
    body: "Real demand for home goods, with freight rules that change which SKUs are worth listing.",
    links: [
      { label: "Amazon", href: "/amazon-agency/" },
      { label: "Walmart", href: "/walmart-marketplace-management/" },
      { label: "eBay", href: "/ebay-store-management/" },
      { label: "Etsy", href: "/etsy-shop-management/" },
      { label: "TikTok Shop", href: "/tiktok-shop-agency/" },
    ],
  },
  {
    title: "Sourcing & B2B",
    body: "For brands that also buy or sell wholesale, the supply side of the same catalog.",
    links: [
      { label: "Alibaba.com", href: "/alibaba-b2b-agency/" },
      { label: "1688", href: "/1688-b2b-agency/" },
      { label: "Made-in-China", href: "/made-in-china-b2b-agency/" },
      { label: "DHgate", href: "/dhgate-b2b-agency/" },
    ],
  },
];

const modelRows = [
  {
    model: "DTC furniture brands",
    focus:
      "Visual discovery, configuration, delivery clarity and long-window measurement built around a considered purchase.",
  },
  {
    model: "Multi-brand home retailers",
    focus:
      "Catalog and attribute governance, room and style category SEO at scale, and merchandising across thousands of variants.",
  },
  {
    model: "Made-to-order & bespoke",
    focus:
      "Lead-time communication, sample programmes, configurator experience and nurture across a long decision.",
  },
  {
    model: "Homeware & accessories",
    focus:
      "Faster cycles, higher repeat rates, bundle merchandising and gifting seasonality.",
  },
  {
    model: "Marketplace sellers",
    focus:
      "Listing quality for large items, freight-aware SKU selection, marketplace advertising and account health.",
  },
  {
    model: "Trade & contract",
    focus:
      "Account-based buying, trade pricing, quote handling and repeat specification.",
  },
  {
    model: "Outdoor & seasonal",
    focus:
      "Sharp seasonality, weather-driven demand planning and end-of-season margin protection.",
  },
  {
    model: "Flat-pack & self-assembly",
    focus:
      "Assembly content, dimension clarity and returns prevention through better expectation setting.",
  },
];

const frameworkSteps = [
  {
    num: "01",
    title: "Understand",
    body: "Your category, customer, lead times, delivery model, margin structure and seasonality.",
  },
  {
    num: "02",
    title: "Audit",
    body: "Store, catalog, imagery, marketing, technology and performance, including delivery-related returns.",
  },
  {
    num: "03",
    title: "Strategize",
    body: "Prioritise growth opportunities by expected contribution across the full consideration window.",
  },
  {
    num: "04",
    title: "Execute",
    body: "Management, marketing, creative and technology delivered by one team against one plan.",
  },
  {
    num: "05",
    title: "Optimize",
    body: "Data, testing and iteration on the pages, campaigns and flows that move revenue after delivery costs.",
  },
  {
    num: "06",
    title: "Scale",
    body: "Push the winning rooms, styles, channels and markets, and stop funding what only looks good on a dashboard.",
  },
];

const whyUs = [
  {
    title: "eCommerce-first expertise",
    body: "Every discipline here exists to move a commerce number, including the slow ones.",
    icon: "fa-solid fa-store",
  },
  {
    title: "High-consideration understanding",
    body: "Dimensions, materials, lead times and delivery are treated as conversion content from week one.",
    icon: "fa-solid fa-ruler-combined",
  },
  {
    title: "Multi-channel growth",
    body: "Store, marketplaces and inspiration channels run by one team and reported as one blended number.",
    icon: "fa-solid fa-diagram-project",
  },
  {
    title: "Management plus marketing",
    body: "The people running your catalog and the people buying your media sit in the same standup.",
    icon: "fa-solid fa-gears",
  },
  {
    title: "Room-led creative",
    body: "Photography and styling produced for context and scale, not just for a white background.",
    icon: "fa-solid fa-camera",
  },
  {
    title: "Long-window measurement",
    body: "Assisted conversions and full-journey reporting, because last-click badly misprices this category.",
    icon: "fa-solid fa-chart-simple",
  },
  {
    title: "Delivery treated as product",
    body: "Lead-time and delivery clarity built into the funnel, where it belongs.",
    icon: "fa-solid fa-truck-fast",
  },
  {
    title: "Scalable systems",
    body: "Configurations, feeds, flows and reporting built to grow without doubling headcount.",
    icon: "fa-solid fa-arrow-up-right-dots",
  },
];

const cases = [
  {
    title: "Made-to-order sofa brand",
    sub: "High traffic, strong brand affection, conversion under 0.6% and a twelve-week lead time nobody mentioned until checkout.",
    challenge:
      "Shoppers researched for weeks, then abandoned when the lead time appeared as a surprise at the final step.",
    strategy:
      "Moved lead times onto product and collection pages, launched a swatch programme, and rebuilt PDPs around room context and scale.",
    services: "CRO, creative & content, store management, development.",
    metrics: [
      { value: "+38%", label: "Conversion rate" },
      { value: "+27%", label: "Order value" },
      { value: "-22%", label: "Returns" },
    ],
  },
  {
    title: "Multi-brand home retailer",
    sub: "Eighteen thousand SKUs organised strictly by product type, with no room or style entry points at all.",
    challenge:
      "The site could only be found by people who already knew the exact product name they wanted.",
    strategy:
      "Built room and style category architecture, wrote buying guides, and reworked internal linking and the product feed.",
    services: "eCommerce SEO, store management, paid advertising, development.",
    metrics: [
      { value: "+96%", label: "Non-brand sessions" },
      { value: "+49%", label: "Organic revenue" },
      { value: "3.2x", label: "Shopping ROAS" },
    ],
  },
  {
    title: "Outdoor furniture specialist",
    sub: "Extreme seasonality, heavy discounting from August, and margin disappearing every autumn.",
    challenge:
      "Demand collapsed after summer and the only lever anybody reached for was price.",
    strategy:
      "Built pre-season demand capture, rebalanced spend across the year, and replaced blanket markdowns with targeted clearance.",
    services: "Paid advertising, email & retention, store management, CRO.",
    metrics: [
      { value: "+31%", label: "Off-season revenue" },
      { value: "+14pt", label: "Gross margin" },
      { value: "+49%", label: "Annual revenue" },
    ],
  },
];

const insights = [
  {
    category: "SEO",
    title: "Room and style pages outrank product-type categories",
    excerpt:
      "People search for the room they want, not the product type. Most furniture catalogs have no page that answers it.",
    img: "/images/fur-insight-seo.webp",
    alt: "A grey chaise couch beside a window",
  },
  {
    category: "Conversion",
    title: "Helping shoppers visualise scale without a 3D configurator",
    excerpt:
      "What actually helps somebody picture a piece in their own room, ranked by cost and by effect on conversion.",
    img: "/images/fur-insight-conversion.webp",
    alt: "Striped upholstery fabric on a wooden table",
  },
  {
    category: "Retention",
    title: "Selling the next room instead of the next sofa",
    excerpt:
      "Furniture repeat cycles are long but predictable. Here is how to be the brand the customer returns to.",
    img: "/images/fur-insight-retention.webp",
    alt: "A furnished living room with a television",
  },
];

const faqs: Faq[] = [
  {
    q: "Do you handle high-consideration categories like jewelry and furniture?",
    a: "Yes, and they need a different plan from fast-moving categories. A high-consideration purchase is researched across weeks and devices, which means last-click reporting understates every channel that did the early work. We build the measurement around assisted conversions and a realistic window, then design content for each stage of the decision instead of pointing all the traffic at one product grid.",
  },
  {
    q: "How do you help shoppers picture furniture in their own room?",
    a: "In order of cost-effectiveness: room-context photography at honest scale, dimension diagrams with recognisable references, detailed material and construction imagery, a swatch or sample programme, and then a configurator or 3D visualiser if the range justifies the build. Most brands skip the first four and ask about the fifth, which is usually the wrong order.",
  },
  {
    q: "Why does our conversion rate look so low?",
    a: "Furniture conversion rates are structurally lower than most categories, and comparing yourself against a general benchmark will mislead you. What matters is conversion within the consideration window, assisted conversions from earlier sessions, and contribution after delivery and returns. We rebuild the reporting first, because otherwise every optimisation decision is made against the wrong number.",
  },
  {
    q: "Can you improve our delivery experience?",
    a: "We can improve how delivery is communicated and sold, which is usually where the damage is. Lead times moved onto product pages, delivery tiers explained plainly, access questions asked early, and honest communication through the wait. Where the underlying logistics are the problem we will say so, but a surprising amount of delivery pain is presentation rather than operations.",
  },
  {
    q: "Can you manage marketplaces as well as our own store?",
    a: (
      <>
        Yes, with a caveat specific to this category: freight economics decide which
        SKUs are worth listing at all. We work out which parts of the catalog make
        money on each channel before listing everything, then run them alongside the
        DTC store on one blended contribution number.{" "}
        <Link href="/marketplace-management-marketing/">
          Marketplace management &amp; marketing
        </Link>{" "}
        covers that side.
      </>
    ),
  },
  {
    q: "Do you work with made-to-order and configurable ranges?",
    a: "Yes. The work is mostly about lead-time honesty, sample programmes, and a configurator experience that does not lose people halfway through. Made-to-order also changes retention: the nurture has to survive a long build window without going quiet, because that is when cancellations happen.",
  },
  {
    q: "What platforms do you work on?",
    a: "Shopify and Shopify Plus, WooCommerce, BigCommerce, Adobe Commerce, Wix and Squarespace on the storefront side, plus the marketplaces listed above. Configuration depth and delivery logic matter more than usual here, so platform advice takes those requirements into account.",
  },
  {
    q: "How long before we see results?",
    a: "Conversion and merchandising work usually shows inside six to eight weeks, though the long consideration window means some of it lands later than the change did. Paid stabilises over a similar period. Room and style SEO compounds over three to six months. Anything touching delivery communication tends to show quickly, because it removes a hard blocker.",
  },
];

export default function HomeFurniturePage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="section hero fur-page" id="furniture-hero">
        <div className="container hero-grid">
          <div>
            <Pill icon="fa-solid fa-layer-group">Home &amp; Furniture</Pill>
            <h1>
              A Home &amp; Furniture eCommerce Agency Built for High-Consideration
              Purchases
            </h1>
            <p className="lead">
              Catalog, visual discovery, acquisition, conversion and delivery experience
              for furniture and home brands — run by one team that understands a sofa is
              researched for six weeks and bought in one nervous evening.
            </p>
            <ul className="check-list">
              {heroChecks.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
            <div className="btn-row">
              <Link className="btn" href="/ecommerce-audit/">
                <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a
                furniture growth audit
              </Link>
              <Link className="btn btn-white" href="/pricing/">
                See pricing{" "}
                <i className="fa-solid fa-arrow-right" aria-hidden="true" />
              </Link>
            </div>
          </div>
          <div className="fur-hero-imgcol">
            <div className="hero-img">
              <Image
                src="/images/fur-hero.webp"
                alt="A modern living room furnished around a large window"
                width={1920}
                height={1280}
                priority
              />
            </div>
            <div className="fur-hero-stats">
              {heroStats.map((s) => (
                <div className="fur-hero-stat" key={s.value}>
                  <span className="fur-hero-stat-icon" aria-hidden="true">
                    <i className={s.icon} />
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
      </section>

      {/* 2. The Problem */}
      <section className="section fur-page" id="furniture-problem">
        <div className="container">
          <div className="fur-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The problem
            </Pill>
            <h2>Home &amp; furniture challenges we solve</h2>
            <p className="lead">
              Furniture is the hardest kind of eCommerce: expensive, physical, hard to
              picture, slow to decide and painful to return. Every one of those facts
              changes what growth work has to look like.
            </p>
          </div>
          <div className="fur-grid-problem">
            {problems.map((p) => (
              <article className="fur-card fur-problem-card" key={p.title}>
                <span className="fur-icon-tile fur-tile-orange" aria-hidden="true">
                  <i className={p.icon} />
                </span>
                <h3>{p.title}</h3>
                <p>{p.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Services */}
      <section className="section section-soft fur-page" id="furniture-services">
        <div className="container">
          <div className="fur-head">
            <Pill icon="fa-solid fa-compass" center>
              What we run
            </Pill>
            <h2>Our eCommerce services for home &amp; furniture brands</h2>
            <p className="lead">
              The same eight disciplines we run for every client, applied to a slow,
              visual, high-value purchase. Each card links to the service page.
            </p>
          </div>
          <div className="fur-grid-services">
            {services.map((s) => (
              <article className="fur-card fur-service-card" key={s.num}>
                <span className="fur-step-num">{s.num}</span>
                <div className="fur-svc-title-row">
                  <span className="fur-icon-tile-sm fur-tile-blue" aria-hidden="true">
                    <i className={s.icon} />
                  </span>
                  <h3>
                    <Link href={s.href}>{s.title}</Link>
                  </h3>
                </div>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="fur-close">
            This page covers how those services change for home and furniture. The
            service pages hold the full methodology, deliverables and pricing.
          </p>
        </div>
      </section>

      {/* 4. The Customer Journey */}
      <section className="section section-soft fur-page" id="furniture-journey">
        <div className="container">
          <div className="fur-head">
            <Pill icon="fa-solid fa-user-group" center>
              The journey
            </Pill>
            <h2>The home &amp; furniture customer journey</h2>
            <p className="lead">
              Nobody buys a dining table in one session. The journey starts with a room
              that is not working, moves through weeks of inspiration and comparison, and
              ends only once the shopper can picture the thing in their own space.
            </p>
          </div>
          <div className="fur-journey-steps">
            {journeySteps.map((s, i) => (
              <span className="fur-journey-step-wrap" key={s}>
                <span className="fur-journey-step">{s}</span>
                {i < journeySteps.length - 1 && (
                  <i
                    className="fa-solid fa-arrow-right fur-journey-arrow"
                    aria-hidden="true"
                  />
                )}
              </span>
            ))}
          </div>
          <div className="fur-grid-journey">
            {journeyCards.map((c) => (
              <article className="fur-card fur-journey-card" key={c.title}>
                <h3>{c.title}</h3>
                <p>{c.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Merchandising */}
      <section className="section fur-page" id="furniture-merchandising">
        <div className="container">
          <div className="fur-head">
            <Pill icon="fa-solid fa-box-open" center>
              Merchandising
            </Pill>
            <h2>Visual product discovery &amp; high-consideration shopping</h2>
            <p className="lead">
              Furniture is bought with the eyes and justified with the specification. A
              catalog that leads with specification and treats imagery as decoration has
              the order the wrong way round.
            </p>
          </div>
          <div className="fur-split">
            <div className="fur-split-text">
              <p className="fur-split-body">
                We build the store around the sequence people actually follow —
                inspiration, browse, compare, visualise, evaluate, purchase — and make
                sure each stage has a page designed for it rather than one product grid
                doing all six jobs badly.
              </p>
              <ul className="check-list">
                {merchChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row fur-split-btn">
                <Link className="btn btn-white" href="/ecommerce-management/">
                  See how we run store management{" "}
                  <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <figure className="fur-split-img">
              <Image
                src="/images/fur-merchandising.webp"
                alt="A styled living room with a white sofa and armchairs"
                width={1920}
                height={1280}
              />
              <figcaption>
                Inspiration → browse → compare → visualise → evaluate → purchase, with a
                page built for each step.
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* 6. Acquisition */}
      <section className="section fur-page" id="furniture-acquisition">
        <div className="container">
          <div className="fur-split-head">
            <div className="fur-split-head-text">
              <Pill icon="fa-solid fa-magnifying-glass">Acquisition</Pill>
              <h2>SEO, paid media &amp; inspiration channels</h2>
              <p className="lead">
                Furniture demand begins visually and ends in a search box. Both halves
                need running together, and neither can be judged on last-click.
              </p>
            </div>
            <div className="fur-split-head-img">
              <Image
                src="/images/fur-acquisition.webp"
                alt="A furnished living room with artwork on the wall"
                width={1920}
                height={1280}
              />
            </div>
          </div>
          <div className="fur-grid-acq">
            {acquisitionCards.map((c) => (
              <article className="fur-card fur-acq-card" key={c.title}>
                <span className="fur-icon-tile-sm fur-tile-blue" aria-hidden="true">
                  <i className={c.icon} />
                </span>
                <h3>{c.title}</h3>
                <p>{c.body}</p>
                <ul className="check-list check-list-blue">
                  {c.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="fur-close">
            The underlying method lives on{" "}
            <Link href="/ecommerce-marketing/">eCommerce marketing</Link>,{" "}
            <Link href="/ecommerce-seo/">eCommerce SEO</Link> and{" "}
            <Link href="/ecommerce-ppc/">paid advertising</Link>.
          </p>
        </div>
      </section>

      {/* 7. Conversion */}
      <section className="section section-soft fur-page" id="furniture-conversion">
        <div className="container">
          <div className="fur-split-head">
            <div className="fur-split-head-img">
              <Image
                src="/images/fur-acquisition-2.webp"
                alt="A table covered with fabric and material samples"
                width={1920}
                height={1280}
              />
            </div>
            <div className="fur-split-head-text">
              <Pill icon="fa-solid fa-arrow-trend-up">Conversion</Pill>
              <h2>Conversion &amp; the furniture shopping experience</h2>
              <p className="lead">
                A furniture conversion is a confidence problem. Will it fit, will it look
                right, and will it actually arrive when they say it will.
              </p>
            </div>
          </div>
          <div className="fur-grid-acq">
            {conversionCards.map((c) => (
              <article className="fur-card fur-acq-card" key={c.title}>
                <span className="fur-icon-tile-sm fur-tile-blue" aria-hidden="true">
                  <i className={c.icon} />
                </span>
                <h3>{c.title}</h3>
                <p>{c.body}</p>
                <ul className="check-list check-list-blue">
                  {c.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="fur-close">
            Every change is measured on conversion rate, average order value and
            delivery-related returns together.
          </p>
        </div>
      </section>

      {/* 8. Delivery */}
      <section className="section fur-page" id="furniture-delivery">
        <div className="container">
          <div className="fur-head">
            <Pill icon="fa-solid fa-truck-fast" center>
              Delivery
            </Pill>
            <h2>Delivery &amp; large-purchase experience</h2>
            <p className="lead">
              For a large item, the delivery is not logistics happening after the sale. It
              is a feature the customer is buying, and it decides both the conversion and
              the review.
            </p>
          </div>
          <div className="fur-split">
            <figure className="fur-split-img">
              <Image
                src="/images/fur-delivery.webp"
                alt="A delivery driver unloading furniture from the back of a truck"
                width={1920}
                height={1280}
              />
              <figcaption>
                Clear delivery terms convert. Vague ones send shoppers to a competitor
                who was specific.
              </figcaption>
            </figure>
            <div className="fur-split-text">
              <p className="fur-split-body">
                We move delivery information forward in the journey and make it specific.
                Vague lead times and unexplained surcharges are two of the biggest silent
                conversion killers in this category, and both are fixable without changing
                a single logistics contract.
              </p>
              <ul className="check-list">
                {deliveryChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row fur-split-btn">
                <Link className="btn btn-white" href="/conversion-rate-optimization/">
                  See our conversion work{" "}
                  <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 9. Retention */}
      <section className="section fur-page" id="furniture-retention">
        <div className="container">
          <div className="fur-head">
            <Pill icon="fa-solid fa-envelope-open-text" center>
              Retention
            </Pill>
            <h2>Retention, room expansion &amp; customer lifetime value</h2>
            <p className="lead">
              Furniture repeat cycles are long, but they are not infinite. A customer who
              furnished a living room this year is furnishing a bedroom next year — from
              somebody.
            </p>
          </div>
          <div className="fur-loop">
            {loopSteps.map((s, i) => (
              <span className="fur-loop-step-wrap" key={s}>
                <span className="fur-loop-step">{s}</span>
                {i < loopSteps.length - 1 && (
                  <i
                    className="fa-solid fa-arrow-right fur-loop-arrow"
                    aria-hidden="true"
                  />
                )}
              </span>
            ))}
          </div>
          <div className="fur-grid-retention">
            {retentionCards.map((c) => (
              <article className="fur-card fur-retention-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list check-list-blue">
                  {c.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 10. Platforms & Marketplaces */}
      <section className="section fur-page" id="furniture-platforms">
        <div className="container">
          <div className="fur-head">
            <Pill icon="fa-solid fa-screwdriver-wrench" center>
              Platforms
            </Pill>
            <h2>Platforms &amp; marketplaces for home &amp; furniture brands</h2>
            <p className="lead">
              Large items sell differently on every channel, mostly because of shipping.
              We connect the layers so catalog, imagery and margin logic stay consistent.
            </p>
          </div>
          <div className="fur-grid-platforms">
            {platformGroups.map((g) => (
              <article className="fur-card fur-platform-card" key={g.title}>
                <h3>{g.title}</h3>
                <p>{g.body}</p>
                <ul className="fur-platform-links">
                  {g.links.map((l) => (
                    <li key={l.label}>
                      <Link href={l.href}>{l.label}</Link>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="fur-close">
            Selling on several at once?{" "}
            <Link href="/marketplace-management-marketing/">
              Marketplace management &amp; marketing
            </Link>{" "}
            covers the multi-channel side, and{" "}
            <Link href="/platforms/">platforms</Link> lists everything we support.
          </p>
        </div>
      </section>

      {/* 11. By business model */}
      <section className="section fur-page" id="furniture-business-model">
        <div className="container">
          <div className="fur-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              By business model
            </Pill>
            <h2>Growth solutions by home &amp; furniture business model</h2>
            <p className="lead">
              A made-to-order sofa brand and a homeware retailer with fast-moving
              accessories run on completely different economics.
            </p>
          </div>
          <div className="fur-model-rows">
            <div className="fur-model-row fur-model-row-head">
              <h4>Your business model</h4>
              <p>Where we focus</p>
            </div>
            {modelRows.map((r) => (
              <div className="fur-model-row" key={r.model}>
                <h4>{r.model}</h4>
                <p>{r.focus}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 12. Framework */}
      <section className="section section-soft fur-page" id="furniture-framework">
        <div className="container">
          <div className="fur-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How we work
            </Pill>
            <h2>Our home &amp; furniture eCommerce growth framework</h2>
            <p className="lead">
              The same six-stage method we run for every client, with long consideration
              windows and delivery economics built into each stage.
            </p>
          </div>
          <div className="fur-grid-framework">
            {frameworkSteps.map((s) => (
              <article className="fur-card fur-step-card" key={s.num}>
                <span className="fur-step-num">{s.num}</span>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 13. Why Us */}
      <section className="section fur-page" id="furniture-why-us">
        <div className="container">
          <div className="fur-head">
            <Pill icon="fa-solid fa-award" center>
              Why us
            </Pill>
            <h2>Why home &amp; furniture brands choose us</h2>
            <p className="lead">
              Because we plan around the way this category actually buys rather than
              forcing a fast-fashion playbook onto a six-week decision.
            </p>
          </div>
          <div className="fur-grid-whyus">
            {whyUs.map((w) => (
              <article className="fur-card fur-whyus-card" key={w.title}>
                <span className="fur-icon-tile-sm fur-tile-blue" aria-hidden="true">
                  <i className={w.icon} />
                </span>
                <h3>{w.title}</h3>
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 14. Results */}
      <section className="section section-soft fur-page" id="furniture-results">
        <div className="container">
          <div className="fur-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Results
            </Pill>
            <h2>Home &amp; furniture results</h2>
            <p className="lead">
              Three home engagements, written the way we report internally. Figures are
              rounded and named brands are withheld under NDA.
            </p>
          </div>
          <div className="fur-case-grid">
            {cases.map((c) => (
              <article className="fur-case-card" key={c.title}>
                <h3>{c.title}</h3>
                <p className="fur-case-sub">{c.sub}</p>
                <p className="fur-case-label">Challenge</p>
                <p>{c.challenge}</p>
                <p className="fur-case-label">Strategy</p>
                <p>{c.strategy}</p>
                <p className="fur-case-label">Services</p>
                <p>{c.services}</p>
                <div className="fur-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="fur-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row fur-case-btns">
            <Link className="btn" href="/case-studies/">
              Read the full case studies{" "}
              <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
            <Link className="btn btn-white" href="/portfolio/">
              See the portfolio{" "}
              <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
          <p className="fur-close">
            Closest matching case study —{" "}
            <Link href="/kitchenary-home-kitchen-shopify-usa/">Kitchenary</Link>, filed
            as <strong>Management + Shopify + Home + USA</strong>.{" "}
            <Link href="/case-studies/">See all six</Link>.
          </p>
        </div>
      </section>

      {/* 15. Insights */}
      <section className="section fur-page" id="furniture-insights">
        <div className="container">
          <div className="fur-head">
            <Pill icon="fa-solid fa-book-open" center>
              Insights
            </Pill>
            <h2>Home &amp; furniture insights</h2>
            <p className="lead">
              Three pieces from The Margin Memo that come up in almost every furniture
              conversation we have.
            </p>
          </div>
          <div className="fur-grid-insights">
            {insights.map((a) => (
              <article className="fur-card fur-insight-card" key={a.title}>
                <Image src={a.img} alt={a.alt} width={1920} height={1280} />
                <h4>{a.category}</h4>
                <h3>
                  <Link href="/blog/">{a.title}</Link>
                </h3>
                <p>{a.excerpt}</p>
              </article>
            ))}
          </div>
          <div className="btn-row fur-insights-btn">
            <Link className="btn btn-white" href="/blog/">
              Read the blog{" "}
              <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 16. FAQ */}
      <section className="section fur-page" id="furniture-faqs">
        <div className="container center">
          <div className="fur-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Home &amp; furniture eCommerce FAQs</h2>
            <p className="lead">
              The questions furniture and home brands ask us most often, answered
              properly.
            </p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section final-cta final-cta-blue fur-page fur-cta">
        <div className="container">
          <h2>Tell us about your range</h2>
          <p className="lead">
            Send us your store, your catalog and the number you want to move. We will
            come back with where the considered purchase is breaking down and what we
            would fix first.
          </p>
          <div className="btn-row">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a
              furniture growth audit
            </Link>
            <Link
              className="btn"
              href="/pricing/"
              style={{ background: "transparent", borderColor: "#fff" }}
            >
              See pricing and packages{" "}
              <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

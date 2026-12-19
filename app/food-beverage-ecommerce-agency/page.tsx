import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

/*
 * Food & Beverage — /food-beverage-ecommerce-agency/
 * Live source: https://dazzlecommerce.com/food-beverage-ecommerce-agency/ (page id 1371,
 * fetched 2026-12-02). Full word-for-word extraction:
 * clone-plan/food-extraction.md. Copy verified against the fresh served HTML
 * (control) + LiteSpeed CSS (post-1371) + direct viewing of all 8 live images.
 * Structure + CSS proven against the live LiteSpeed CSS.
 *
 * Variant: 68th WHOLESALE — walkthrough strings 209 IN / 37 OUT of 271 raw
 * (verdict.py; 25 OUTs are artifacts: 8 alt texts, 3 stat value/label joins,
 * 2 bracket-markup closings, 1 truncated quote, 11 report-prose fragments).
 * Clone carries control copy throughout. FAQ answers are from the live JSON-LD
 * (walkthrough FAQ answers match JSON-LD exactly — FAQ is NOT variant).
 *
 * Live quirks reproduced here:
 * - Hero is the STANDARD family hero: pill chip (fa-calendar-days), image right
 *   (40%), 2x2 stat grid overlapping the image bottom (margin-top -42px). The
 *   walkthrough's "no pill" and "row under the buttons" are both wrong.
 * - Hero audit button → /ecommerce-audit/; CTA audit button → /ecommerce-audit/.
 * - H2 alignment (live CSS, per-widget text-align rules): CENTER everywhere
 *   except §6 Acquisition and §7 Conversion (text-align:start, split heads).
 *   The walkthrough's "all section H2s centre-aligned" is wrong for §6/§7.
 * - §2 Problem cards carry small ORANGE square icon tiles (icon-box widgets,
 *   solid #F97316 with pale #FFF1E7 icons, 56px) — all 8 cards have icons
 *   (walkthrough's "no visible icons" is false; two are SVG icons the
 *   walkthrough's screenshots missed: fa-percent, fa-clock).
 * - §3 service cards DO carry 46px solid-blue icon tiles next to each title
 *   (walkthrough's "no icons, number only" is false). Card 08 body carries an
 *   inline link "Food and product photography" → /ecommerce-product-photography/.
 * - §3 closing line tail was truncated in the walkthrough; full tail taken from
 *   control: "...hold the full methodology, deliverables and pricing."
 * - §4 Journey: step strip has 7 stages but the detail cards are only 6 —
 *   Advocate has NO detail card. Detail cards DO carry 46px blue icon tiles.
 * - §5 is a centered header + split body (text 52% left, image 43% right).
 * - §6 is a split-head: text left / image right (52%/43%, gap 48px). The
 *   second image the walkthrough placed "below right" in §6 is actually the
 *   §7 image (food-conversion, image-left in §7) — §6 has ONE image.
 * - §7 is a split-head: image left / text right (43%/52%, gap 48px).
 * - §8 Delivery is NEW vs Fashion/Beauty/Health: centered header + split body
 *   (image LEFT 43% / text RIGHT 52%), caption line under the image, 2nd
 *   paragraph, 8-check list, button → /conversion-rate-optimization/.
 * - §9 Retention cards DO carry 46px blue icon tiles; timeline labels are H4.
 * - §10 Marketplaces group is Amazon, Walmart, eBay, Etsy, TikTok Shop
 *   (Etsy IS present here — unlike Electronics); third group is Regional
 *   marketplaces (Daraz, Shopee, Lazada, noon, Jumia, AliExpress), NOT
 *   Sourcing & B2B.
 * - §11 "By business model" is 8 div rows, 0 <table> on live.
 * - §13 Why Us cards DO carry 46px blue icon tiles (all 8).
 * - §14 Results case titles are plain H3 (NOT linked); labels are CHALLENGE /
 *   STRATEGY / SERVICES in that order; metric values are 26px green #0D9668.
 * - §14 extra line: "Verdano Foods" → /verdano-foods-bigcommerce-cro-australia/;
 *   "See all six" → /case-studies/; buttons → /case-studies/ + /portfolio/.
 * - §15 insight titles all → /blog/ (generic index). Insight excerpts are the
 *   CONTROL (shorter) versions — the walkthrough's longer tails are variant.
 * - §16 FAQ Q5 answer carries an inline link "Marketplace management &
 *   marketing" → /marketplace-management-marketing/.
 * - §17 CTA H2 is "Tell us about your range".
 * - All 8 live image files are /2026/09/ (walkthrough's /2026/01/ URLs all
 *   wrong). Alt texts kept verbatim, even where they do not match the viewed
 *   scene: acquisition alt ("A wooden tray of prepared food styled for
 *   photography") is a meal-kit flat-lay, not a wooden tray; insight-retain
 *   alt ("A table of packaged food and drink products") is a single open
 *   takeaway box; generations match the viewed scenes.
 * - Live's hero, subscription and acquisition photos carry legible brand text
 *   (homniom coffee labels, VERO ribbon, MARLEY SPOON recipe card);
 *   generations omit legible text.
 */

export const metadata: Metadata = {
  title: "Food & Beverage eCommerce Agency | DTC Growth",
  description:
    "Food and beverage eCommerce agency for subscription and replenishment, consumption-led merchandising, paid media, conversion and freshness-aware delivery.",
  alternates: { canonical: "https://dazzlecommerce.com/food-beverage-ecommerce-agency/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/food-beverage-ecommerce-agency/",
    siteName: "Dazzle Commerce",
    title: "Food & Beverage eCommerce Agency | DTC Growth",
    description:
      "Food and beverage eCommerce agency for subscription and replenishment, consumption-led merchandising, paid media, conversion and freshness-aware delivery.",
    modifiedTime: "2026-09-04T06:00:00-05:00",
  },
  twitter: {
    card: "summary_large_image",
    title: "Food & Beverage eCommerce Agency | DTC Growth",
    description:
      "Food and beverage eCommerce agency for subscription and replenishment, consumption-led merchandising, paid media, conversion and freshness-aware delivery.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const heroStats = [
  { value: "+57%", label: "Food revenue growth", icon: "fa-solid fa-chart-line" },
  { value: "+2.7x", label: "Subscriber growth", icon: "fa-solid fa-arrow-trend-up" },
  { value: "+44%", label: "Repeat purchase rate", icon: "fa-solid fa-repeat" },
  { value: "3.3x", label: "Blended ROAS", icon: "fa-solid fa-magnifying-glass" },
];

const heroChecks = [
  "Merchandised around consumption cycles rather than one-off baskets",
  "Subscription and replenishment designed to survive the second delivery",
  "Freshness, shelf life and delivery treated as conversion content",
];

const problems = [
  {
    title: "Margins that punish mistakes",
    body: "Low unit margin means an unprofitable acquisition channel is not a rounding error, it is the whole quarter.",
    icon: "fa-solid fa-percent",
  },
  {
    title: "Shipping costs more than the product",
    body: "Weight, volume and cold chain make delivery a first-class commercial decision rather than a fulfilment detail.",
    icon: "fa-solid fa-truck-fast",
  },
  {
    title: "Shelf life and freshness",
    body: "Stock dates limit what can be promoted, discounted and shipped, and the site usually knows nothing about it.",
    icon: "fa-solid fa-clock",
  },
  {
    title: "One-off baskets in a repeat category",
    body: "People eat and drink on a cycle. Selling as though every order is a one-off leaves the entire business model unused.",
    icon: "fa-solid fa-repeat",
  },
  {
    title: "Subscriptions that churn after delivery two",
    body: "Sign-ups are easy. Surviving the moment the customer realises how much product is arriving is the hard part.",
    icon: "fa-solid fa-arrow-down-wide-short",
  },
  {
    title: "Regulated labelling and claims",
    body: "Allergens, nutrition, origin and health claims are all constrained, and getting them wrong is expensive.",
    icon: "fa-solid fa-shield-halved",
  },
  {
    title: "Bundle and size complexity",
    body: "Formats, multipacks and variety packs multiply SKUs and confuse the choice at exactly the wrong moment.",
    icon: "fa-solid fa-boxes-stacked",
  },
  {
    title: "Occasion and diet search missed",
    body: "People search by diet, occasion and craving. Catalogs organised by product type never meet that search.",
    icon: "fa-solid fa-magnifying-glass",
  },
];

const services: {
  num: string;
  title: string;
  href: string;
  body: ReactNode;
  icon: string;
}[] = [
  {
    num: "01",
    title: "eCommerce Management",
    href: "/ecommerce-management/",
    body: "Catalogs, bundles, subscription plans, promotions and store management.",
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
    title: "Food & drink SEO",
    href: "/ecommerce-seo/",
    body: "Diet, occasion and category pages, recipes and product content.",
    icon: "fa-solid fa-magnifying-glass",
  },
  {
    num: "04",
    title: "Paid Advertising",
    href: "/ecommerce-ppc/",
    body: "Shopping, search, social and appetite-led performance creative.",
    icon: "fa-solid fa-bullhorn",
  },
  {
    num: "05",
    title: "CRO & Customer Experience",
    href: "/conversion-rate-optimization/",
    body: "Bundle building, subscription framing, cart and checkout.",
    icon: "fa-solid fa-bullseye",
  },
  {
    num: "06",
    title: "Email & Retention",
    href: "/email-retention-marketing/",
    body: "Replenishment, subscription retention, loyalty and win-back.",
    icon: "fa-solid fa-envelope",
  },
  {
    num: "07",
    title: "Development & Technology",
    href: "/ecommerce-development/",
    body: "Subscription tooling, delivery logic, performance and integrations.",
    icon: "fa-solid fa-code",
  },
  {
    num: "08",
    title: "Creative & Content",
    href: "/ecommerce-creative-content/",
    body: (
      <>
        <Link href="/ecommerce-product-photography/">
          Food and product photography
        </Link>
        , recipe content and performance creative.
      </>
    ),
    icon: "fa-solid fa-camera",
  },
];

const journeySteps = [
  "Discover",
  "Try",
  "Taste",
  "Reorder",
  "Subscribe",
  "Expand",
  "Advocate",
];

const journeyCards = [
  {
    title: "Discover",
    body: "Social, creators, search and paid media introduce the brand at the moment a craving or a diet decision is live.",
    icon: "fa-solid fa-bullhorn",
  },
  {
    title: "Try",
    body: "Trial sizes, taster bundles and first-order offers lower the risk of an unfamiliar taste.",
    icon: "fa-solid fa-cart-shopping",
  },
  {
    title: "Taste",
    body: "The product does the work — but the packaging, the instructions and the first experience frame it.",
    icon: "fa-solid fa-mug-hot",
  },
  {
    title: "Reorder",
    body: "Consumption timing decides the reorder window, and almost nobody measures it properly.",
    icon: "fa-solid fa-repeat",
  },
  {
    title: "Subscribe",
    body: "Subscription converts a good habit into predictable revenue, provided the cadence matches real usage.",
    icon: "fa-solid fa-calendar-days",
  },
  {
    title: "Expand",
    body: "Range expansion, variety packs and gifting turn one product into a basket.",
    icon: "fa-solid fa-boxes-stacked",
  },
];

const merchChecks = [
  "Consumption cycles modelled per product, size and household type",
  "Subscribe-and-save framed on convenience and value rather than lock-in",
  "Flexible cadence, plus pause, skip and swap offered before cancellation",
  "Bundles and variety packs built from what customers already reorder together",
  "Replenishment reminders timed to when the product actually runs out",
  "First-delivery onboarding designed to survive the volume reality check",
  "Failed payment and dunning recovery handled properly",
  "Reported on active subscribers and retention curve, not sign-ups",
];

const acquisitionCards = [
  {
    title: "Organic",
    body: "Diet, occasion and recipe queries bring people in long before they know your brand exists, and they compound for years.",
    icon: "fa-solid fa-seedling",
    bullets: [
      "Diet, occasion and category SEO",
      "Recipe and usage content that ranks and sells",
      "Product SEO across formats and pack sizes",
      "Internal linking from content into collections",
      "Visibility tracked by occasion cluster",
    ],
  },
  {
    title: "Paid",
    body: "Thin margins mean paid has to be run on contribution, not ROAS. We structure spend and offers accordingly.",
    icon: "fa-solid fa-bullhorn",
    bullets: [
      "Google Shopping and Performance Max",
      "Search on category, diet and competitor terms",
      "Meta prospecting with appetite-led creative",
      "First-order offers priced against lifetime value",
      "Retargeting focused on trial-to-subscription",
    ],
  },
  {
    title: "Social & creator",
    body: "Food travels well on video, and taste is the one claim a creator can make more persuasively than a brand can.",
    icon: "fa-solid fa-video",
    bullets: [
      "Creator partnerships built around genuine use",
      "Recipe and usage video as performance creative",
      "TikTok Shop where you sell there",
      "UGC licensed and reused across channels",
      "Sampling programmes designed to convert",
    ],
  },
];

const conversionCards = [
  {
    title: "Discovery & choice",
    body: "Helping somebody choose from a range they cannot taste.",
    icon: "fa-solid fa-boxes-stacked",
    bullets: [
      "Diet, occasion and taste-profile navigation",
      "Filtering by dietary need, allergen, format and size",
      "Trial and taster bundles that lower first-order risk",
      "Build-your-own box experiences where the range suits",
      "Mobile-first browsing throughout",
    ],
  },
  {
    title: "Product page & appetite",
    body: "The page where the product has to be tasted with the eyes.",
    icon: "fa-solid fa-utensils",
    bullets: [
      "Food photography that sells the experience",
      "Ingredients, nutrition and allergens presented clearly",
      "Origin, process and provenance where it adds value",
      "Serving suggestions and recipe context",
      "Reviews filtered by taste preference and diet",
    ],
  },
  {
    title: "Cart & checkout",
    body: "Protecting margin while removing friction.",
    icon: "fa-solid fa-cart-shopping",
    bullets: [
      "Free-shipping thresholds set from real basket economics",
      "Subscription framed as a benefit at the right moment",
      "Multipack and bundle upgrades that raise contribution",
      "Delivery dates and freshness windows stated clearly",
      "Checkout tested on mobile before desktop",
    ],
  },
];

const deliveryChecks = [
  "Shelf life and best-before logic reflected in what is sold and promoted",
  "Delivery windows and cut-off times stated before the cart",
  "Cold chain and seasonal shipping constraints handled honestly",
  "Packaging expectations set so arrival condition is not a surprise",
  "Regional availability made clear rather than discovered at checkout",
  "Post-order communication through the delivery window",
  "Damage and quality issues resolved without making the customer chase",
  "Delivery feedback fed back into packaging and routing decisions",
];

const loopSteps = [
  "First order",
  "First delivery",
  "Reorder",
  "Subscription",
  "Range expansion",
  "Advocacy",
];

const retentionCards = [
  {
    title: "Lifecycle messaging",
    icon: "fa-solid fa-envelope",
    bullets: [
      "Welcome, serving and storage onboarding",
      "Replenishment timed to real consumption",
      "Cart and browse recovery",
      "Win-back built on the reorder window",
    ],
  },
  {
    title: "Subscription retention",
    icon: "fa-solid fa-repeat",
    bullets: [
      "First-delivery onboarding that survives the volume shock",
      "Cadence adjustment offered before cancellation",
      "Variety and swap options to prevent palate fatigue",
      "Churn reasons captured and acted on",
    ],
  },
  {
    title: "Range expansion",
    icon: "fa-solid fa-boxes-stacked",
    bullets: [
      "Cross-sell into adjacent products and formats",
      "Seasonal and limited-edition campaigns",
      "Gifting and occasion merchandising",
      "Multipack upgrades that raise contribution",
    ],
  },
  {
    title: "Measurement",
    icon: "fa-solid fa-chart-line",
    bullets: [
      "Repeat rate and time-to-second-order by cohort",
      "Subscriber retention curve and churn reasons",
      "Lifetime value against acquisition cost by channel",
      "Contribution after shipping, packaging and discounts",
    ],
  },
];

const platformGroups = [
  {
    title: "DTC commerce",
    body: "Where subscription, customer data and the freshness promise all belong to you.",
    icon: "fa-solid fa-store",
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
    body: "Real demand for shelf-stable food and drink, with strict labelling and listing rules.",
    icon: "fa-solid fa-globe",
    links: [
      { label: "Amazon", href: "/amazon-agency/" },
      { label: "Walmart", href: "/walmart-marketplace-management/" },
      { label: "eBay", href: "/ebay-store-management/" },
      { label: "Etsy", href: "/etsy-shop-management/" },
      { label: "TikTok Shop", href: "/tiktok-shop-agency/" },
    ],
  },
  {
    title: "Regional marketplaces",
    body: "Growing grocery and speciality food demand in Asia, the Gulf and Africa.",
    icon: "fa-solid fa-earth-americas",
    links: [
      { label: "Daraz", href: "/daraz-seller-management/" },
      { label: "Shopee", href: "/shopee-seller-management/" },
      { label: "Lazada", href: "/lazada-seller-management/" },
      { label: "noon", href: "/noon-seller-management/" },
      { label: "Jumia", href: "/jumia-seller-management/" },
      { label: "AliExpress", href: "/aliexpress-seller-management/" },
    ],
  },
];

const modelRows = [
  {
    model: "DTC food & drink brands",
    focus:
      "Consumption-led merchandising, trial mechanics, subscription design and contribution-based media buying.",
  },
  {
    model: "Speciality & fine food retailers",
    focus:
      "Catalog governance across many suppliers, occasion and diet category SEO, and gifting seasonality.",
  },
  {
    model: "Coffee, tea & beverages",
    focus:
      "Subscription as the core model, taste-profile discovery, and grind or format complexity handled cleanly.",
  },
  {
    model: "Meal kits & prepared food",
    focus:
      "Cadence and menu rotation, delivery-window logistics, and first-delivery retention as the critical moment.",
  },
  {
    model: "Health & functional food",
    focus:
      "Regulated claims, goal-led merchandising and replenishment tied to a usage protocol.",
  },
  {
    model: "Marketplace sellers",
    focus:
      "Shelf-stable SKU selection, labelling compliance, listing quality and marketplace advertising.",
  },
  {
    model: "Gifting & hampers",
    focus:
      "Sharp seasonal peaks, personalisation, delivery-date guarantees and capacity-aware promotion.",
  },
  {
    model: "Alcohol & regulated drinks",
    focus:
      "Age verification, jurisdiction rules, restricted advertising and channel-specific compliance.",
  },
];

const frameworkSteps = [
  {
    num: "01",
    title: "Understand",
    body: "Your category, customer, unit economics, shelf life, delivery model and seasonality.",
  },
  {
    num: "02",
    title: "Audit",
    body: "Store, catalog, subscription programme, marketing, technology and performance including repeat rate.",
  },
  {
    num: "03",
    title: "Strategize",
    body: "Prioritise growth opportunities by contribution after shipping, not by revenue.",
  },
  {
    num: "04",
    title: "Execute",
    body: "Management, marketing, creative and technology delivered by one team against one plan.",
  },
  {
    num: "05",
    title: "Optimize",
    body: "Data, testing and iteration on the pages, campaigns and flows that move repeat rate and margin.",
  },
  {
    num: "06",
    title: "Scale",
    body: "Push the winning products, channels and regions, and stop funding what only looks good on a dashboard.",
  },
];

const whyUs = [
  {
    title: "eCommerce-first expertise",
    body: "Every discipline here exists to move a commerce number in a thin-margin category.",
    icon: "fa-solid fa-store",
  },
  {
    title: "Repeat-purchase thinking",
    body: "Consumption cycles modelled properly, then used to drive merchandising, email and subscription.",
    icon: "fa-solid fa-repeat",
  },
  {
    title: "Multi-channel growth",
    body: "Store and marketplaces run by one team and reported as one blended contribution number.",
    icon: "fa-solid fa-diagram-project",
  },
  {
    title: "Management plus marketing",
    body: "The people running your catalog and the people buying your media sit in the same standup.",
    icon: "fa-solid fa-gears",
  },
  {
    title: "Appetite-led creative",
    body: "Food photography and video produced against what is converting, on a rhythm that beats fatigue.",
    icon: "fa-solid fa-camera",
  },
  {
    title: "Margin-aware media",
    body: "Offers, thresholds and bidding built around contribution after shipping and packaging.",
    icon: "fa-solid fa-percent",
  },
  {
    title: "Delivery treated as product",
    body: "Freshness, windows and regional availability handled in the funnel, not after the complaint.",
    icon: "fa-solid fa-truck-fast",
  },
  {
    title: "Scalable systems",
    body: "Subscription, feeds, flows and reporting built to grow without doubling headcount.",
    icon: "fa-solid fa-arrow-up-right-dots",
  },
];

const cases = [
  {
    title: "Speciality coffee subscription",
    sub: "Good first-order volume, subscription churn above 45% between the first and second delivery.",
    challenge:
      "The default fortnightly cadence sent far more coffee than most households drank, so customers cancelled rather than adjust.",
    strategy:
      "Modelled consumption by grind and household size, made cadence adjustable at signup, and offered pause and swap ahead of cancel.",
    services: "Email & retention, CRO, development, store management.",
    metrics: [
      { value: "+2.7x", label: "Active subscribers" },
      { value: "-31%", label: "Churn" },
      { value: "+1.8x", label: "Lifetime value" },
    ],
  },
  {
    title: "Speciality food retailer",
    sub: "Four thousand SKUs organised by supplier, invisible for the diet and occasion searches customers actually run.",
    challenge:
      "Category structure mirrored the buying team rather than the customer, so organic traffic was almost entirely brand-driven.",
    strategy:
      "Built diet and occasion category architecture, added recipe content, and reworked internal linking and the product feed.",
    services: "eCommerce SEO, store management, paid advertising, creative.",
    metrics: [
      { value: "+108%", label: "Non-brand sessions" },
      { value: "+57%", label: "Organic revenue" },
      { value: "+44%", label: "Repeat rate" },
    ],
  },
  {
    title: "Functional drinks brand",
    sub: "Growing revenue, negative contribution after shipping on every single-can order.",
    challenge:
      "Free shipping was set at a threshold below the true cost, so the fastest-growing orders were the least profitable ones.",
    strategy:
      "Rebuilt basket economics, moved merchandising towards multipacks and subscription, and repriced offers against contribution.",
    services: "CRO, paid advertising, store management, email & retention.",
    metrics: [
      { value: "+39%", label: "Order value" },
      { value: "+17pt", label: "Contribution margin" },
      { value: "3.3x", label: "Blended ROAS" },
    ],
  },
];

const insights = [
  {
    category: "Retention",
    title: "Why food subscriptions churn between delivery one and two",
    excerpt:
      "The cancellation usually happens the moment the customer works out how much product is actually arriving.",
    img: "/images/fdb-insight-seo.webp",
    alt: "A bag of coffee beans beside loose roasted beans",
  },
  {
    category: "SEO",
    title: "Diet and occasion pages beat supplier-led categories",
    excerpt:
      "Customers search by diet, craving and occasion. Most food catalogs are organised by whoever supplies the product.",
    img: "/images/fdb-insight-cro.webp",
    alt: "A table covered with fresh vegetables",
  },
  {
    category: "Margin",
    title: "Setting a free-shipping threshold that does not lose money",
    excerpt:
      "How to work the threshold out from real basket economics instead of copying whatever the competitor is doing.",
    img: "/images/fdb-insight-retention.webp",
    alt: "A table of packaged food and drink products",
  },
];

const faqs: Faq[] = [
  {
    q: "What makes food and beverage eCommerce different?",
    a: "Unit margins are thin, shipping is heavy relative to the product, and the customer only becomes profitable on the second or third order. That combination means acquisition has to be judged on contribution rather than ROAS, and the entire growth plan has to be built around repeat purchase rather than around first-order volume.",
  },
  {
    q: "Can you set up or fix our subscription programme?",
    a: "Yes, and it is usually where the biggest gain is. We model how quickly each product is actually consumed, make cadence adjustable at signup rather than after a complaint, put pause, skip and swap ahead of cancel in the flow, and rebuild first-delivery onboarding — which is where most food subscriptions lose people. We report on active subscribers and the retention curve, not on sign-ups.",
  },
  {
    q: "How do you handle perishable products and delivery?",
    a: "By treating delivery as part of the offer. Cut-off times, delivery windows, regional availability and seasonal shipping constraints all move forward in the journey so nobody discovers them at checkout. Where cold chain or shelf life limits what can ship where, that limitation shapes what is merchandised rather than being handled by refunds afterwards.",
  },
  {
    q: "Our ROAS looks fine but we are not making money. Why?",
    a: "Almost always shipping and packaging. Platform ROAS ignores both, so a channel can look profitable while every order loses money once the box is paid for. We rebuild reporting around contribution per order, reset free-shipping thresholds from real basket economics, and shift merchandising towards the basket sizes that actually pay.",
  },
  {
    q: "Can you manage marketplaces as well as our own store?",
    a: (
      <>
        Yes, with the caveat that perishability and weight decide which SKUs
        belong on which channel. Shelf-stable lines often do well on Amazon and
        the regional marketplaces; chilled and fresh usually do not. We work
        that out first, then run the channels that make money and report one
        blended number.{" "}
        <Link href="/marketplace-management-marketing/">
          Marketplace management &amp; marketing
        </Link>{" "}
        covers that side.
      </>
    ),
  },
  {
    q: "How do you handle allergens, labelling and claims?",
    a: "Ingredients, nutrition and allergen information are treated as required product data rather than as optional copy, and anything approaching a health claim is written inside the boundary that applies in your selling markets. For alcohol and other regulated drinks, age verification and jurisdiction rules are built into the store rather than bolted on.",
  },
  {
    q: "What platforms do you work on?",
    a: "Shopify and Shopify Plus, WooCommerce, BigCommerce, Adobe Commerce, Wix and Squarespace on the storefront side, plus the marketplaces listed above. Subscription capability and delivery-date logic matter more than usual in this category, so platform advice takes those requirements seriously.",
  },
  {
    q: "How long before we see results?",
    a: "Basket economics and conversion work show inside six to eight weeks. Subscription changes take two delivery cycles to read honestly, because the first cycle is where most churn happens. Diet and occasion SEO compounds over three to six months.",
  },
];

export default function FoodBeveragePage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="section hero fdb-page" id="food-hero">
        <div className="container hero-grid">
          <div>
            <Pill icon="fa-solid fa-calendar-days">Food &amp; Beverages</Pill>
            <h1>
              A Food &amp; Beverage eCommerce Agency Built for the Reorder, Not the
              First Order
            </h1>
            <p className="lead">
              Catalog, subscription, acquisition, conversion and delivery experience
              for food and drink brands — run by one team, because a consumable
              business that only sells first orders is a business losing money
              politely.
            </p>
            <ul className="check-list">
              {heroChecks.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
            <div className="btn-row">
              <Link className="btn" href="/ecommerce-audit/">
                <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a
                food &amp; drink growth audit
              </Link>
              <Link className="btn btn-white" href="/pricing/">
                See pricing{" "}
                <i className="fa-solid fa-arrow-right" aria-hidden="true" />
              </Link>
            </div>
          </div>
          <div className="fdb-hero-imgcol">
            <div className="hero-img">
              <Image
                src="/images/fdb-hero.webp"
                alt="Bags of roasted coffee lined up on a shelf"
                width={1920}
                height={1280}
                priority
              />
            </div>
            <div className="fdb-hero-stats">
              {heroStats.map((s) => (
                <div className="fdb-hero-stat" key={s.value}>
                  <span className="fdb-hero-stat-icon" aria-hidden="true">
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
      <section className="section fdb-page" id="food-problem">
        <div className="container">
          <div className="fdb-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The problem
            </Pill>
            <h2>Food &amp; beverage challenges we solve</h2>
            <p className="lead">
              Consumables have thin margins, real shipping costs and a customer who
              will only be profitable on the third order. Every part of the growth
              plan has to be built around that arithmetic.
            </p>
          </div>
          <div className="fdb-grid-problem">
            {problems.map((p) => (
              <article className="fdb-card fdb-problem-card" key={p.title}>
                <span className="fdb-icon-tile fdb-tile-orange" aria-hidden="true">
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
      <section className="section section-soft fdb-page" id="food-services">
        <div className="container">
          <div className="fdb-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What we run
            </Pill>
            <h2>Our eCommerce services for food &amp; drink brands</h2>
            <p className="lead">
              The same eight disciplines we run for every client, applied to a
              low-margin, high-repeat, logistics-constrained category. Each card
              links to the service page.
            </p>
          </div>
          <div className="fdb-grid-services">
            {services.map((s) => (
              <article className="fdb-card fdb-service-card" key={s.num}>
                <span className="fdb-step-num">{s.num}</span>
                <div className="fdb-svc-title-row">
                  <span className="fdb-icon-tile-sm fdb-tile-blue" aria-hidden="true">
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
          <p className="fdb-close">
            This page covers how those services change for food and drink. The
            service pages hold the full methodology, deliverables and pricing.
          </p>
        </div>
      </section>

      {/* 4. The Customer Journey */}
      <section className="section section-soft fdb-page" id="food-journey">
        <div className="container">
          <div className="fdb-head">
            <Pill icon="fa-solid fa-user-group" center>
              The journey
            </Pill>
            <h2>The food &amp; beverage customer journey</h2>
            <p className="lead">
              Food buying is a habit forming or failing. Somebody discovers a brand,
              tries a small order, likes it, works out how much they actually get
              through, and then either subscribes or forgets.
            </p>
          </div>
          <div className="fdb-journey-steps">
            {journeySteps.map((s, i) => (
              <span className="fdb-journey-step-wrap" key={s}>
                <span className="fdb-journey-step">{s}</span>
                {i < journeySteps.length - 1 && (
                  <i
                    className="fa-solid fa-arrow-right fdb-journey-arrow"
                    aria-hidden="true"
                  />
                )}
              </span>
            ))}
          </div>
          <div className="fdb-grid-journey">
            {journeyCards.map((c) => (
              <article className="fdb-card fdb-journey-card" key={c.title}>
                <span className="fdb-icon-tile-sm fdb-tile-blue" aria-hidden="true">
                  <i className={c.icon} />
                </span>
                <h3>{c.title}</h3>
                <p>{c.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Merchandising */}
      <section className="section fdb-page" id="food-merchandising">
        <div className="container">
          <div className="fdb-head">
            <Pill icon="fa-solid fa-compass" center>
              Merchandising
            </Pill>
            <h2>Repeat purchase, subscription &amp; replenishment</h2>
            <p className="lead">
              This is the whole category in one section. Food and drink brands do
              not have an acquisition problem so much as a second-order problem, and
              the second order is a design decision rather than a hope.
            </p>
          </div>
          <div className="fdb-split">
            <div className="fdb-split-text">
              <p className="fdb-split-body">
                We model how quickly each product is actually consumed, then build
                the merchandising, subscription and messaging around that number.
                Cadence that matches real usage is the difference between recurring
                revenue and a cancellation after delivery two.
              </p>
              <ul className="check-list">
                {merchChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row fdb-split-btn">
                <Link className="btn btn-white" href="/email-retention-marketing/">
                  See our retention work{" "}
                  <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <figure className="fdb-split-img">
              <Image
                src="/images/fdb-subscription.webp"
                alt="A gourmet subscription box packed with pastries, fruit and chocolate"
                width={1920}
                height={1280}
              />
              <figcaption>
                Cadence matched to real consumption is the single biggest lever in
                consumable eCommerce.
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* 6. Acquisition */}
      <section className="section fdb-page" id="food-acquisition">
        <div className="container">
          <div className="fdb-split-head">
            <div className="fdb-split-head-text">
              <Pill icon="fa-solid fa-magnifying-glass">Acquisition</Pill>
              <h2>SEO, paid media &amp; social commerce</h2>
              <p className="lead">
                Food demand is emotional at the top and practical at the bottom. Both
                halves need running against contribution margin, because this
                category cannot absorb inefficient spend.
              </p>
            </div>
            <div className="fdb-split-head-img">
              <Image
                src="/images/fdb-acquisition.webp"
                alt="A wooden tray of prepared food styled for photography"
                width={1920}
                height={1280}
              />
            </div>
          </div>
          <div className="fdb-grid-acq">
            {acquisitionCards.map((c) => (
              <article className="fdb-card fdb-acq-card" key={c.title}>
                <span className="fdb-icon-tile-sm fdb-tile-blue" aria-hidden="true">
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
          <p className="fdb-close">
            The underlying method lives on{" "}
            <Link href="/ecommerce-marketing/">eCommerce marketing</Link>,{" "}
            <Link href="/ecommerce-seo/">eCommerce SEO</Link> and{" "}
            <Link href="/ecommerce-ppc/">paid advertising</Link>.
          </p>
        </div>
      </section>

      {/* 7. Conversion */}
      <section className="section section-soft fdb-page" id="food-conversion">
        <div className="container">
          <div className="fdb-split-head">
            <div className="fdb-split-head-img">
              <Image
                src="/images/fdb-acquisition-2.webp"
                alt="A bag of coffee beans on a table"
                width={1920}
                height={1280}
              />
            </div>
            <div className="fdb-split-head-text">
              <Pill icon="fa-solid fa-arrow-trend-up">Conversion</Pill>
              <h2>Conversion &amp; the food shopping experience</h2>
              <p className="lead">
                Three questions decide a food purchase: will I like it, is it right
                for my diet or household, and is it going to arrive in good
                condition.
              </p>
            </div>
          </div>
          <div className="fdb-grid-acq">
            {conversionCards.map((c) => (
              <article className="fdb-card fdb-acq-card" key={c.title}>
                <span className="fdb-icon-tile-sm fdb-tile-blue" aria-hidden="true">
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
          <p className="fdb-close">
            Every change is measured on conversion rate, contribution per order and
            repeat rate together.
          </p>
        </div>
      </section>

      {/* 8. Delivery / Freshness */}
      <section className="section fdb-page" id="food-delivery">
        <div className="container">
          <div className="fdb-head">
            <Pill icon="fa-solid fa-truck-fast" center>
              Delivery
            </Pill>
            <h2>Freshness &amp; delivery experience</h2>
            <p className="lead">
              For anything perishable, the delivery is the product arriving in a
              condition the customer will accept. Where it applies, this is the
              section that decides whether the brand survives its own logistics.
            </p>
          </div>
          <div className="fdb-split">
            <figure className="fdb-split-img">
              <Image
                src="/images/fdb-freshness.webp"
                alt="A courier carrying a cardboard box of fresh vegetables"
                width={1920}
                height={1280}
              />
              <figcaption>
                Where perishability applies, delivery clarity is a conversion lever
                and a refund-cost lever at once.
              </figcaption>
            </figure>
            <div className="fdb-split-text">
              <p className="fdb-split-body">
                Freshness and delivery are commercial decisions, not fulfilment
                details. Which SKUs can ship where, what the cut-off is, how the
                cold chain holds up in July, and how much of that the customer needs
                to be told before they order.
              </p>
              <ul className="check-list">
                {deliveryChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row fdb-split-btn">
                <Link
                  className="btn btn-white"
                  href="/conversion-rate-optimization/"
                >
                  See our conversion work{" "}
                  <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 9. Retention */}
      <section className="section fdb-page" id="food-retention">
        <div className="container">
          <div className="fdb-head">
            <Pill icon="fa-solid fa-envelope-open-text" center>
              Retention
            </Pill>
            <h2>Retention, loyalty &amp; customer lifetime value</h2>
            <p className="lead">
              A consumable customer becomes profitable somewhere around the third
              order. Everything in retention is about getting them there before the
              acquisition cost catches up.
            </p>
          </div>
          <div className="fdb-loop">
            {loopSteps.map((s, i) => (
              <span className="fdb-loop-step-wrap" key={s}>
                <span className="fdb-loop-step">{s}</span>
                {i < loopSteps.length - 1 && (
                  <i
                    className="fa-solid fa-arrow-right fdb-loop-arrow"
                    aria-hidden="true"
                  />
                )}
              </span>
            ))}
          </div>
          <div className="fdb-grid-retention">
            {retentionCards.map((c) => (
              <article className="fdb-card fdb-retention-card" key={c.title}>
                <span className="fdb-icon-tile-sm fdb-tile-blue" aria-hidden="true">
                  <i className={c.icon} />
                </span>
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
      <section className="section fdb-page" id="food-platforms">
        <div className="container">
          <div className="fdb-head">
            <Pill icon="fa-solid fa-screwdriver-wrench" center>
              Platforms
            </Pill>
            <h2>Platforms &amp; marketplaces for food &amp; drink brands</h2>
            <p className="lead">
              Perishability and weight decide which channels are worth being on. We
              work that out first, then run the ones that make money.
            </p>
          </div>
          <div className="fdb-grid-platforms">
            {platformGroups.map((g) => (
              <article className="fdb-card fdb-platform-card" key={g.title}>
                <span className="fdb-icon-tile-sm fdb-tile-blue" aria-hidden="true">
                  <i className={g.icon} />
                </span>
                <h3>{g.title}</h3>
                <p>{g.body}</p>
                <ul className="fdb-platform-links">
                  {g.links.map((l) => (
                    <li key={l.label}>
                      <Link href={l.href}>{l.label}</Link>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="fdb-close">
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
      <section className="section fdb-page" id="food-business-model">
        <div className="container">
          <div className="fdb-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              By business model
            </Pill>
            <h2>Growth solutions by food &amp; drink business model</h2>
            <p className="lead">
              A coffee subscription, a speciality grocer and a meal-kit business
              share a category and almost nothing else.
            </p>
          </div>
          <div className="fdb-model-rows">
            <div className="fdb-model-row fdb-model-row-head">
              <h4>Your business model</h4>
              <p>Where we focus</p>
            </div>
            {modelRows.map((r) => (
              <div className="fdb-model-row" key={r.model}>
                <h4>{r.model}</h4>
                <p>{r.focus}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 12. Framework */}
      <section className="section section-soft fdb-page" id="food-framework">
        <div className="container">
          <div className="fdb-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How we work
            </Pill>
            <h2>Our food &amp; drink eCommerce growth framework</h2>
            <p className="lead">
              The same six-stage method we run for every client, with margin,
              perishability and repeat cycles built into each stage.
            </p>
          </div>
          <div className="fdb-grid-framework">
            {frameworkSteps.map((s) => (
              <article className="fdb-card fdb-step-card" key={s.num}>
                <span className="fdb-step-num">{s.num}</span>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 13. Why Us */}
      <section className="section fdb-page" id="food-why-us">
        <div className="container">
          <div className="fdb-head">
            <Pill icon="fa-solid fa-award" center>
              Why us
            </Pill>
            <h2>Why food &amp; beverage brands choose us</h2>
            <p className="lead">
              Because we plan around contribution margin and the second order rather
              than celebrating a first-order ROAS that never pays anybody.
            </p>
          </div>
          <div className="fdb-grid-whyus">
            {whyUs.map((w) => (
              <article className="fdb-card fdb-whyus-card" key={w.title}>
                <span className="fdb-icon-tile-sm fdb-tile-blue" aria-hidden="true">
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
      <section className="section section-soft fdb-page" id="food-results">
        <div className="container">
          <div className="fdb-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Results
            </Pill>
            <h2>Food &amp; beverage results</h2>
            <p className="lead">
              Three food and drink engagements, written the way we report internally.
              Figures are rounded and named brands are withheld under NDA.
            </p>
          </div>
          <div className="fdb-case-grid">
            {cases.map((c) => (
              <article className="fdb-case-card" key={c.title}>
                <h3>{c.title}</h3>
                <p className="fdb-case-sub">{c.sub}</p>
                <p className="fdb-case-label">Challenge</p>
                <p>{c.challenge}</p>
                <p className="fdb-case-label">Strategy</p>
                <p>{c.strategy}</p>
                <p className="fdb-case-label">Services</p>
                <p>{c.services}</p>
                <div className="fdb-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="fdb-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row fdb-case-btns">
            <Link className="btn" href="/case-studies/">
              Read the full case studies{" "}
              <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
            <Link className="btn btn-white" href="/portfolio/">
              See the portfolio{" "}
              <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
          <p className="fdb-close">
            Closest matching case study —{" "}
            <Link href="/verdano-foods-bigcommerce-cro-australia/">
              Verdano Foods
            </Link>
            , filed as <strong>CRO + BigCommerce + Food + Australia</strong>.{" "}
            <Link href="/case-studies/">See all six</Link>.
          </p>
        </div>
      </section>

      {/* 15. Insights */}
      <section className="section fdb-page" id="food-insights">
        <div className="container">
          <div className="fdb-head">
            <Pill icon="fa-solid fa-book-open" center>
              Insights
            </Pill>
            <h2>Food &amp; beverage insights</h2>
            <p className="lead">
              Three pieces from The Margin Memo that come up in almost every food
              and drink conversation we have.
            </p>
          </div>
          <div className="fdb-grid-insights">
            {insights.map((a) => (
              <article className="fdb-card fdb-insight-card" key={a.title}>
                <Image src={a.img} alt={a.alt} width={1920} height={1280} />
                <h4>{a.category}</h4>
                <h3>
                  <Link href="/blog/">{a.title}</Link>
                </h3>
                <p>{a.excerpt}</p>
              </article>
            ))}
          </div>
          <div className="btn-row fdb-insights-btn">
            <Link className="btn btn-white" href="/blog/">
              Read the blog{" "}
              <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 16. FAQ */}
      <section className="section fdb-page" id="food-faqs">
        <div className="container center">
          <div className="fdb-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Food &amp; beverage eCommerce FAQs</h2>
            <p className="lead">
              The questions food and drink brands ask us most often, answered
              properly.
            </p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section final-cta final-cta-blue fdb-page fdb-cta">
        <div className="container">
          <h2>Tell us about your range</h2>
          <p className="lead">
            Send us your store, your unit economics and the number you want to
            move. We will come back with where contribution is leaking and what we
            would fix first.
          </p>
          <div className="btn-row">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a
              food &amp; drink growth audit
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

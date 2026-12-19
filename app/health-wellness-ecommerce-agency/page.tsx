import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

/*
 * Health & Wellness — /health-wellness-ecommerce-agency/
 * Live source: https://dazzlecommerce.com/health-wellness-ecommerce-agency/ (page id 1338,
 * fetched 2026-12-02). Full word-for-word extraction:
 * clone-plan/health-extraction.md. Copy verified against the fresh served HTML
 * (control) + LiteSpeed CSS (post-1338) + direct viewing of all 8 live images.
 * Structure + CSS proven against the live LiteSpeed CSS.
 *
 * Variant: 65th WHOLESALE — walkthrough strings 230 IN / 32 OUT of 262 raw
 * (verdict.py, 2 link-split artifacts removed). Clone carries control copy
 * throughout. FAQ answers are from the live JSON-LD (identical to the body).
 *
 * Live quirks reproduced here:
 * - Hero is the STANDARD family hero: pill chip (fa-shield-halved), image right
 *   (40%), 2x2 stat grid overlapping the image bottom (margin-top -42px). The
 *   walkthrough's "no pill" and "4 blocks below the copy, dark numbers, NOT
 *   overlapping" are both wrong.
 * - Hero intro tail: "— run by one team that understands the category is
 *   regulated, researched and repeat-purchase." (walkthrough omitted it).
 * - §2 Problem cards carry small ORANGE square icon tiles (framed widgets,
 *   solid #F97316 with pale #FFF1E7 icons, 56px). All other card icon tiles
 *   are solid blue #0B5BF4.
 * - §3 service links are the settled bare slugs (/ecommerce-seo/,
 *   /ecommerce-ppc/, /conversion-rate-optimization/, /email-retention-marketing/,
 *   /ecommerce-development/, /ecommerce-creative-content/) — the walkthrough's
 *   short slugs (/wellness-seo/, /paid-advertising/, /conversion-optimization/,
 *   /email-retention/, /development-technology/, /creative-content/) are 0x in
 *   control. §3 closing is the Fashion/Beauty wording ("…hold the full
 *   methodology, deliverables and pricing."), not the walkthrough's "full scope".
 * - §4 Journey: step row has 7 stages (Goal/Research/Compare/Trust/Purchase/
 *   Adhere/Reorder) but the detail cards are only 6 — Purchase has NO detail
 *   card. Built exactly as control shows.
 * - H2 alignment (live CSS): CENTER everywhere except §6 Acquisition and
 *   §7 Conversion (text-align:start). The walkthrough's "split LEFT header"
 *   for §5, §8, §9 is wrong — those headers are centered.
 * - §5 is a centered header + split body (text 52% left, image 43% right).
 * - §6 is a split-head: text left / image right (52%/43%, gap 48px).
 * - §7 is a split-head: image left / text right (43%/52%, gap 48px).
 *   The "Labelled supplement bottles" image belongs to §7, not §6.
 * - §8 is a centered header + retention loop + 4 cards, NO closing line.
 * - §9 Subscription is NEW vs Fashion/Beauty: centered header + split body
 *   (image LEFT 43% / text RIGHT 52%), quote line under the image, 8-check
 *   list, link → /email-retention-marketing/ (not /email-retention/).
 * - §10 closing "Marketplace management & marketing" →
 *   /marketplace-management-marketing/ (not /marketplace-management/);
 *   platform links are the settled agency/marketplace slugs, not
 *   /platforms/<name>/.
 * - §11 "By business model" is div rows, 0 <table> on live.
 * - §13 Why Us cards DO carry icon tiles (46px blue) — the walkthrough's
 *   "no icons visible" is wrong.
 * - §14 Results case titles are plain H3 (NOT linked); labels are CHALLENGE /
 *   STRATEGY / SERVICES in that order; metric values are 26px green #0D9668.
 * - §14 extra line: "NutriBlend" → /nutriblend-supplements-retention-uk/
 *   (NOT /case-studies/nutriblend-supplements-retention-uk/); "See all six" →
 *   /case-studies/.
 * - §15 insight titles ALL link to /blog/ (generic index), not article URLs.
 * - §9 checklist bullet 3 is TRUNCATED on live itself: "Pause, skip, swap and
 *   delay offered before cancellation is" — kept verbatim.
 * - Section backgrounds (live CSS): soft #F7F9FC on hero, §3, §4, §7, §9,
 *   §12; white on §2, §5, §6, §8, §10, §11, §13, §14, §15, §16.
 * - Service/framework step numbers are small blue text on live (13px DM Sans
 *   800 #0B5BF4); the clone uses the family 46px blue badge, as on
 *   Fashion/Beauty.
 * - Live image alts kept verbatim. Brand text omitted in generations (hero
 *   NOW/Swanson/Life Extension labels, acquisition-2 shelf labels, insight
 *   labels).
 */

export const metadata: Metadata = {
  title: "Health & Wellness eCommerce Agency | Supplements",
  description:
    "Health and wellness eCommerce agency for supplement, nutrition and wellness brands: goal-led merchandising, evidence-led content, compliant acquisition, conversion and subscription built around dosage cycles.",
  alternates: { canonical: "https://dazzlecommerce.com/health-wellness-ecommerce-agency/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/health-wellness-ecommerce-agency/",
    siteName: "Dazzle Commerce",
    title: "Health & Wellness eCommerce Agency | Supplements",
    description:
      "Health and wellness eCommerce agency for supplement, nutrition and wellness brands: goal-led merchandising, evidence-led content, compliant acquisition, conversion and subscription built around dosage cycles.",
    modifiedTime: "2026-09-04T05:48:30-05:00",
  },
  twitter: {
    card: "summary_large_image",
    title: "Health & Wellness eCommerce Agency | Supplements",
    description:
      "Health and wellness eCommerce agency for supplement, nutrition and wellness brands: goal-led merchandising, evidence-led content, compliant acquisition, conversion and subscription built around dosage cycles.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    q: "What about health supplements, food and beverage, and sports brands?",
    a: "They share a constraint set — regulated claims, evidence-led buying, repeat consumption — and diverge on almost everything else. Supplements live or die on subscription and adherence. Functional food and drink depend on taste, format and sampling. Sports nutrition is bought by training phase and community. We scope them separately rather than running one wellness playbook across all three.",
  },
  {
    q: "How do you handle regulated claims?",
    a: "By writing inside the boundary from the start. We work from the claim set your regulatory contact has approved for your selling markets, build copy and creative that persuade without stepping outside it, and route anything genuinely borderline back to you rather than guessing. We are not your regulatory advisers, but we will not knowingly publish something that creates a compliance problem later.",
  },
  {
    q: "Our ads keep getting disapproved. Can you fix that?",
    a: "Usually, yes. Most health disapprovals come from three things: implied outcome claims, before-and-after framing, and landing pages that contradict the ad. We rewrite creative and landing pages to clear review the first time, rebuild account structure where the account itself has been damaged, and shift proof into user-generated content and third-party validation, which policy treats very differently from a brand making the same statement.",
  },
  {
    q: "Do you set up subscriptions?",
    a: "Yes, and we design them around the dosage cycle rather than a default thirty days. The programme includes first-cycle onboarding built for adherence, pause and swap offered ahead of cancellation, proper dunning recovery, and churn-reason capture. We report on active subscribers and the retention curve rather than on sign-ups, because sign-ups are easy to inflate and mean nothing on their own.",
  },
  {
    q: "Can you manage our marketplace channels as well as our own store?",
    a: (
      <>
        Yes. Supplements sell heavily on Amazon and the regional marketplaces, each with
        its own compliance review, listing rules and registration requirements. We run
        them alongside the DTC store and report one blended contribution number.{" "}
        <Link href="/marketplace-management-marketing/">
          Marketplace management &amp; marketing
        </Link>{" "}
        covers that in full.
      </>
    ),
  },
  {
    q: "How do you build trust on a product page?",
    a: "By making the things you already do visible. Where the ingredients come from, how the product is tested, which certifications apply, what the dosage rationale is, and what customers with the same goal said after eight weeks. Most wellness brands have all of this and hide it in a PDF or an about page instead of putting it where the decision is made.",
  },
  {
    q: "What platforms do you work on?",
    a: "Shopify and Shopify Plus, WooCommerce, BigCommerce, Adobe Commerce, Wix and Squarespace on the storefront side, plus the marketplaces listed above. Subscription tooling matters more than usual in this category, so platform advice takes your recurring-revenue requirements into account rather than defaulting to whichever platform is easiest for us.",
  },
  {
    q: "How long before we see results?",
    a: "Conversion and evidence work usually shows inside six to eight weeks. Paid stabilises over a similar period once creative clears policy consistently. Goal-led SEO compounds over three to six months. Subscription retention takes at least two cycles to read honestly, because the first cycle is where most of the churn happens.",
  },
];

const heroStats = [
  { value: "+61%", label: "Wellness revenue growth", icon: "fa-solid fa-chart-line" },
  { value: "+2.4x", label: "Subscriber growth", icon: "fa-solid fa-arrow-trend-up" },
  { value: "-26%", label: "Subscription churn", icon: "fa-solid fa-repeat" },
  { value: "3.6x", label: "Blended ROAS", icon: "fa-solid fa-magnifying-glass" },
];

const heroChecks = [
  "Merchandised by goal and ingredient, with claims kept inside the line",
  "Education and third-party evidence treated as conversion assets",
  "Subscription and replenishment designed around real dosage cycles",
];

const problems = [
  {
    title: "Claims you cannot legally make",
    body: "The most persuasive sentence is usually the one you are not allowed to write, so the copy has to work harder inside a narrower boundary.",
    icon: "fa-solid fa-shield-halved",
  },
  {
    title: "Credibility is the conversion barrier",
    body: "Shoppers are sceptical by default. Without sourcing, testing and evidence made visible, price becomes the only differentiator.",
    icon: "fa-solid fa-flask",
  },
  {
    title: "Products sold by ingredient, bought by goal",
    body: "People search for sleep, energy or joint support. Catalogs organised by ingredient never meet that search.",
    icon: "fa-solid fa-bullseye",
  },
  {
    title: "Replenishment left to chance",
    body: "A thirty-day supply has an obvious reorder date. Most brands do nothing with it and pay to reacquire the same customer.",
    icon: "fa-solid fa-repeat",
  },
  {
    title: "Ad account restrictions",
    body: "Health advertising policies are strict and inconsistently enforced, so campaigns get disapproved and accounts get flagged.",
    icon: "fa-solid fa-ban",
  },
  {
    title: "Results take time to feel",
    body: "Benefit arrives after weeks of consistent use, which means churn happens before the product has had a chance to work.",
    icon: "fa-solid fa-clock",
  },
  {
    title: "Format and dosage sprawl",
    body: "Capsules, powders, gummies and multiple strengths multiply SKUs and confuse the shopper about what to buy.",
    icon: "fa-solid fa-boxes-stacked",
  },
  {
    title: "Stacks sold as single items",
    body: "Wellness is bought as a regimen. Selling one bottle at a time leaves both order value and adherence on the table.",
    icon: "fa-solid fa-layer-group",
  },
];

const services = [
  {
    num: "01",
    title: "eCommerce Management",
    href: "/ecommerce-management/",
    body: "Catalogs, goal-led collections, promotions and ongoing store management.",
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
    title: "Wellness SEO",
    href: "/ecommerce-seo/",
    body: "Goal-led categories, ingredient evidence content, products and editorial.",
    icon: "fa-solid fa-magnifying-glass",
  },
  {
    num: "04",
    title: "Paid Advertising",
    href: "/ecommerce-ppc/",
    body: "Shopping, search and social, written to survive health ad policy.",
    icon: "fa-solid fa-bullhorn",
  },
  {
    num: "05",
    title: "CRO & Customer Experience",
    href: "/conversion-rate-optimization/",
    body: "Goal finders, evidence presentation, PDPs, cart and checkout.",
    icon: "fa-solid fa-bullseye",
  },
  {
    num: "06",
    title: "Email & Retention",
    href: "/email-retention-marketing/",
    body: "Onboarding, adherence, replenishment, subscription and loyalty.",
    icon: "fa-solid fa-envelope",
  },
  {
    num: "07",
    title: "Development & Technology",
    href: "/ecommerce-development/",
    body: "Storefront performance, subscription tooling and integrations.",
    icon: "fa-solid fa-code",
  },
  {
    num: "08",
    title: "Creative & Content",
    href: "/ecommerce-creative-content/",
    body: "Product imagery, education content and compliant performance creative.",
    icon: "fa-solid fa-camera",
  },
];

const journeySteps = [
  "Goal",
  "Research",
  "Compare",
  "Trust",
  "Purchase",
  "Adhere",
  "Reorder",
];

const journeyCards = [
  {
    title: "Goal",
    body: "Organic search, creators and paid media meet the shopper at the moment a health goal becomes a purchase intention.",
    icon: "fa-solid fa-bullseye",
  },
  {
    title: "Research",
    body: "Ingredient, dosage and evidence content answers the research question in your words rather than a forum thread.",
    icon: "fa-solid fa-book-open",
  },
  {
    title: "Compare",
    body: "Format, strength, sourcing and price are compared across brands, usually in three open tabs.",
    icon: "fa-solid fa-scale-balanced",
  },
  {
    title: "Trust",
    body: "Testing, certifications, sourcing and reviews decide who gets the order once the shortlist is set.",
    icon: "fa-solid fa-shield-halved",
  },
  {
    title: "Adhere",
    body: "Onboarding and reminders keep the customer taking the product long enough to feel the benefit.",
    icon: "fa-solid fa-clock",
  },
  {
    title: "Reorder",
    body: "Replenishment timing, subscription and loyalty turn one bottle into a habit.",
    icon: "fa-solid fa-repeat",
  },
];

const merchChecks = [
  "Goal-led collections — sleep, energy, immunity, joints — alongside ingredient categories",
  "Dosage, format and strength presented so a first-time buyer can choose confidently",
  "Sourcing, manufacturing and testing surfaced as merchandising, not buried in an FAQ",
  "Certifications and third-party test results made visible where the decision happens",
  "Claims reviewed against the regulations in your selling markets before publication",
  "Stacks and regimens merchandised as a system rather than as isolated SKUs",
  "Contraindication and suitability information written clearly, not hidden",
  "Responsible promotion: no exaggerated outcomes, no invented urgency",
];

const acquisitionCards = [
  {
    title: "Organic",
    body: "Goal and ingredient queries are researched heavily and converted slowly. Owning them is the cheapest durable demand in the category.",
    icon: "fa-solid fa-seedling",
    bullets: [
      "Goal-led and ingredient category SEO",
      "Evidence and dosage content built to rank",
      "Product SEO across formats and strengths",
      "Internal linking from research content into collections",
      "Visibility tracked by goal cluster, not just keyword",
    ],
  },
  {
    title: "Paid",
    body: "Health advertising policy is the constraint that decides what is possible. We write to it deliberately instead of getting disapproved and guessing.",
    icon: "fa-solid fa-bullhorn",
    bullets: [
      "Google Shopping and Performance Max",
      "Search on goal, ingredient and competitor terms",
      "Meta creative written inside health ad policy",
      "Retargeting segmented by research depth",
      "Landing pages built to pass review the first time",
    ],
  },
  {
    title: "Social & creator",
    body: "Practitioners, coaches and long-form creators carry disproportionate weight here because credibility transfers.",
    icon: "fa-solid fa-video",
    bullets: [
      "Creator partnerships with credible voices",
      "Educational long-form content that earns trust",
      "TikTok Shop where you sell there and policy allows",
      "Affiliate programmes built on real usage",
      "UGC licensed and reused across channels",
    ],
  },
];

const conversionCards = [
  {
    title: "Goal matching",
    body: "Getting a shopper from a broad health goal to a specific product with confidence.",
    icon: "fa-solid fa-bullseye",
    bullets: [
      "Goal finders and suitability quizzes",
      "Regimen builders that populate a cart",
      "Filtering by goal, ingredient, format and dietary need",
      "On-site search tuned to goal language",
      "Mobile-first browsing throughout",
    ],
  },
  {
    title: "Evidence & trust",
    body: "The page where scepticism is either resolved or converted into an exit.",
    icon: "fa-solid fa-shield-halved",
    bullets: [
      "Sourcing, testing and certification made prominent",
      "Dosage and usage explained plainly",
      "Reviews filtered by goal and duration of use",
      "Expert and practitioner endorsement where genuine",
      "Honest expectation-setting on time to benefit",
    ],
  },
  {
    title: "Cart & checkout",
    body: "Removing friction and framing subscription as a benefit rather than a trap.",
    icon: "fa-solid fa-cart-shopping",
    bullets: [
      "Subscribe-and-save presented transparently",
      "Bundle and stack upgrades at the right moment",
      "Checkout tested on mobile before desktop",
      "Payment and wallet options matched to your markets",
      "Clear cancellation terms, because hiding them costs more later",
    ],
  },
];

const loopSteps = [
  "First purchase",
  "Onboarding",
  "Adherence",
  "Benefit felt",
  "Reorder",
  "Regimen expansion",
];

const retentionCards = [
  {
    title: "Lifecycle messaging",
    icon: "fa-solid fa-envelope",
    bullets: [
      "Welcome and how-to-take onboarding",
      "Adherence nudges through the first cycle",
      "Benefit check-ins timed to realistic onset",
      "Win-back built on supply length, not a generic window",
    ],
  },
  {
    title: "Adherence",
    icon: "fa-solid fa-clock",
    bullets: [
      "Expectation-setting on time to benefit",
      "Reminders that suit the dosing schedule",
      "Progress and habit content through month one",
      "Support routed to a human when it matters",
    ],
  },
  {
    title: "Regimen expansion",
    icon: "fa-solid fa-wand-magic-sparkles",
    bullets: [
      "Next-product recommendations by goal and stack",
      "Cross-sell into complementary goals",
      "New launch targeting by purchase history",
      "Sampling used to open the next regimen step",
    ],
  },
  {
    title: "Measurement",
    icon: "fa-solid fa-chart-line",
    bullets: [
      "Repeat rate by cohort, product and format",
      "Subscription retention and stated churn reasons",
      "Lifetime value against acquisition cost by channel",
      "Contribution margin after discounts and free shipping",
    ],
  },
];

const subscriptionChecks = [
  "Cadence modelled per product, format and serving size",
  "Subscribe-and-save framed on convenience and value, not lock-in",
  "Pause, skip, swap and delay offered before cancellation is",
  "First-cycle onboarding designed to carry a subscriber past the drop-off point",
  "Failed payment and dunning recovery handled properly",
  "Churn reasons captured, categorised and acted on",
  "Subscriber-only benefits that are actually worth having",
  "Reported on active subscribers, retention curve and contribution — not sign-ups",
];

const platformGroups = [
  {
    title: "DTC commerce",
    body: "Where subscription, customer data and the full evidence story all belong to you.",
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
    body: "High-intent demand with stricter compliance review than your own storefront.",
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
    body: "Growing wellness demand in Asia, the Gulf and Africa, with local registration and labelling requirements.",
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
    model: "Supplement & nutrition brands",
    focus:
      "Goal-led merchandising, evidence content, compliant acquisition and a subscription programme built around dosage cycles.",
  },
  {
    model: "Multi-brand health retailers",
    focus:
      "Catalog governance across many brands, goal-led category SEO at scale, and merchandising that copes with thousands of variants.",
  },
  {
    model: "Emerging wellness brands",
    focus:
      "Launch mechanics, credible creator partnerships, and an acquisition model that survives health ad policy.",
  },
  {
    model: "Established brands",
    focus:
      "Conversion depth, regimen expansion, subscription retention and margin recovery from discounting.",
  },
  {
    model: "Marketplace sellers",
    focus:
      "Listing quality under strict supplement rules, catalog structure, marketplace advertising and account health.",
  },
  {
    model: "Functional food & drink",
    focus:
      "Taste and format-led merchandising, sampling, and replenishment timing that matches genuine consumption.",
  },
  {
    model: "Fitness & performance nutrition",
    focus:
      "Goal and training-phase merchandising, stack building, and community-led acquisition.",
  },
  {
    model: "Practitioner & clinical lines",
    focus:
      "Professional and consumer channels handled separately, with the right evidence depth for each audience.",
  },
];

const frameworkSteps = [
  {
    num: "01",
    title: "Understand",
    body: "Your category, customer, formulations, claim boundaries, selling markets and margin structure.",
  },
  {
    num: "02",
    title: "Audit",
    body: "Store, catalog, evidence content, ad account health, technology and performance including repeat rate.",
  },
  {
    num: "03",
    title: "Strategize",
    body: "Prioritise growth opportunities by expected contribution and by what will actually clear policy review.",
  },
  {
    num: "04",
    title: "Execute",
    body: "Management, marketing, creative and technology delivered by one team against one plan.",
  },
  {
    num: "05",
    title: "Optimize",
    body: "Data, testing and iteration on the pages, campaigns and flows that move revenue and retention.",
  },
  {
    num: "06",
    title: "Scale",
    body: "Push the winning goals, channels and markets, and stop funding what only looks good on a dashboard.",
  },
];

const whyUs = [
  {
    title: "eCommerce-first expertise",
    body: "Every discipline here exists to move a commerce number in a regulated category.",
    icon: "fa-solid fa-store",
  },
  {
    title: "Claim-aware from day one",
    body: "Copy, creative and landing pages written inside your claim boundary, not corrected after a disapproval.",
    icon: "fa-solid fa-shield-halved",
  },
  {
    title: "Multi-channel growth",
    body: "Store, marketplaces and social commerce run by one team and reported as one blended number.",
    icon: "fa-solid fa-diagram-project",
  },
  {
    title: "Management plus marketing",
    body: "The people running your catalog and the people buying your media sit in the same standup.",
    icon: "fa-solid fa-gears",
  },
  {
    title: "Evidence presented properly",
    body: "Sourcing, testing and certification turned into merchandising rather than left in a PDF.",
    icon: "fa-solid fa-flask",
  },
  {
    title: "Subscription that retains",
    body: "Programmes designed around dosage cycles and first-cycle adherence, not around sign-up counts.",
    icon: "fa-solid fa-repeat",
  },
  {
    title: "Conversion-focused thinking",
    body: "Every brief ends with the number it is supposed to change.",
    icon: "fa-solid fa-bullseye",
  },
  {
    title: "Scalable systems",
    body: "Catalog structure, feeds, flows and reporting built to grow without doubling headcount.",
    icon: "fa-solid fa-arrow-up-right-dots",
  },
];

const cases = [
  {
    name: "Sleep and recovery supplements",
    intro:
      "Strong first-order volume from paid social, subscription churn above 40% in the first two cycles.",
    challenge:
      "Subscribers cancelled before the product had been taken long enough to work, so acquisition never paid back.",
    strategy:
      "Rebuilt first-cycle onboarding around adherence and realistic onset, added pause and swap ahead of cancel, and fixed dunning.",
    services: "Email & retention, CRO, development, store management.",
    metrics: [
      { value: "-26%", label: "Churn" },
      { value: "+2.4x", label: "Active subscribers" },
      { value: "+1.9x", label: "Lifetime value" },
    ],
  },
  {
    name: "Multi-brand supplement retailer",
    intro:
      "Eleven thousand SKUs organised by ingredient, invisible for the goal-led searches customers actually run.",
    challenge:
      "Category pages matched the warehouse, not the customer, so non-brand organic traffic was negligible.",
    strategy:
      "Built goal-led category architecture, wrote evidence and dosage content, and reworked internal linking and the product feed.",
    services: "eCommerce SEO, store management, paid advertising, development.",
    metrics: [
      { value: "+134%", label: "Non-brand sessions" },
      { value: "+61%", label: "Organic revenue" },
      { value: "3.6x", label: "Blended ROAS" },
    ],
  },
  {
    name: "Functional drinks brand",
    intro:
      "Repeated Meta disapprovals, an unstable ad account and no reliable acquisition channel.",
    challenge:
      "Creative kept being rejected under health policy, so spend could never stabilise long enough to learn.",
    strategy:
      "Rewrote creative and landing pages inside policy, rebuilt account structure, and moved proof into UGC rather than claims.",
    services: "Paid advertising, creative & content, CRO.",
    metrics: [
      { value: "0", label: "Disapprovals in 90 days" },
      { value: "+3.1x", label: "Monthly spend" },
      { value: "+58%", label: "Revenue" },
    ],
  },
];

const insights = [
  {
    category: "SEO",
    title: "Goal-led categories beat ingredient categories in wellness",
    excerpt:
      "Customers search for the outcome they want. Catalogs organised by ingredient never appear in that search.",
    img: "/images/hlt-insight-seo.webp",
    alt: "A microscope on a laboratory bench",
  },
  {
    category: "Conversion",
    title: "Presenting evidence without making a claim you cannot make",
    excerpt:
      "How sourcing, testing and third-party validation can carry a product page inside a strict regulatory boundary.",
    img: "/images/hlt-insight-conversion.webp",
    alt: "A fruit and yogurt bowl beside a cup of coffee",
  },
  {
    category: "Retention",
    title: "Why supplement subscriptions churn in the first two cycles",
    excerpt:
      "Adherence, not pricing, is what decides whether a wellness subscription survives long enough to be profitable.",
    img: "/images/hlt-insight-retention.webp",
    alt: "White supplement capsules on a plain surface",
  },
];

export default function HealthWellnessEcommerceAgencyPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero hlt-page" id="health-hero">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-shield-halved">Health &amp; Wellness</Pill>
              <h1>
                A Health &amp; Wellness eCommerce Agency That Earns Trust Before It Asks for
                the Sale
              </h1>
              <p className="lead">
                Catalog, education, acquisition, conversion and replenishment for supplement,
                nutrition and wellness brands — run by one team that understands the category
                is regulated, researched and repeat-purchase.
              </p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a
                  wellness growth audit
                </Link>
                <Link className="btn btn-white" href="/pricing/">
                  See pricing{" "}
                  <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="hlt-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/hlt-hero.webp"
                  alt="A row of supplement and vitamin bottles on a shelf"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="hlt-hero-stats">
                {heroStats.map((s) => (
                  <div className="hlt-hero-stat" key={s.value}>
                    <span className="hlt-hero-stat-icon" aria-hidden="true">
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
        </div>
      </section>

      {/* 2. The Problem */}
      <section className="section hlt-page" id="health-problem">
        <div className="container">
          <div className="hlt-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The problem
            </Pill>
            <h2>Health &amp; wellness challenges we solve</h2>
            <p className="lead">
              Wellness is the category where trust does the selling. Regulation limits what
              you can say, competitors say it anyway, and the customer is trying to work
              out who is credible before they part with any money.
            </p>
          </div>
          <div className="hlt-grid-problem">
            {problems.map((p) => (
              <article className="hlt-card hlt-problem-card" key={p.title}>
                <span className="hlt-icon-tile hlt-tile-orange" aria-hidden="true">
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
      <section className="section section-soft hlt-page" id="health-services">
        <div className="container">
          <div className="hlt-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What we run
            </Pill>
            <h2>Our eCommerce services for wellness brands</h2>
            <p className="lead">
              The same eight disciplines we run for every client, applied to a regulated,
              evidence-led, repeat-purchase category. Each card links to the service page.
            </p>
          </div>
          <div className="hlt-grid-services">
            {services.map((s) => (
              <article className="hlt-card hlt-service-card" key={s.num}>
                <span className="hlt-step-num">{s.num}</span>
                <div className="hlt-svc-title-row">
                  <span className="hlt-icon-tile-sm hlt-tile-blue" aria-hidden="true">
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
          <p className="hlt-close">
            This page covers how those services change for health and wellness. The service
            pages hold the full methodology, deliverables and pricing.
          </p>
        </div>
      </section>

      {/* 4. The Customer Journey */}
      <section className="section section-soft hlt-page" id="health-journey">
        <div className="container">
          <div className="hlt-head">
            <Pill icon="fa-solid fa-user-group" center>
              The journey
            </Pill>
            <h2>The wellness customer journey</h2>
            <p className="lead">
              Wellness buying starts with a goal and a good deal of scepticism. Somebody
              wants to sleep better, researches what works, decides who to believe, tries
              it, and only reorders if they felt something.
            </p>
          </div>
          <div className="hlt-journey-steps" aria-label="Customer journey steps">
            {journeySteps.map((step, i) => (
              <span className="hlt-journey-step-wrap" key={step}>
                <span className="hlt-journey-step">{step}</span>
                {i < journeySteps.length - 1 ? (
                  <i
                    className="fa-solid fa-arrow-right hlt-journey-arrow"
                    aria-hidden="true"
                  />
                ) : null}
              </span>
            ))}
          </div>
          <div className="hlt-grid-journey">
            {journeyCards.map((j) => (
              <article className="hlt-card hlt-journey-card" key={j.title}>
                <span className="hlt-icon-tile-sm hlt-tile-blue" aria-hidden="true">
                  <i className={j.icon} />
                </span>
                <h3>{j.title}</h3>
                <p>{j.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Merchandising */}
      <section className="section hlt-page" id="health-merchandising">
        <div className="container">
          <div className="hlt-head">
            <Pill icon="fa-solid fa-box-open" center>
              Merchandising
            </Pill>
            <h2>Product education, trust &amp; responsible merchandising</h2>
            <p className="lead">
              In a category where you cannot promise an outcome, the way you present
              evidence is the product page. Merchandising and credibility are the same job
              here.
            </p>
          </div>
          <div className="hlt-split">
            <div className="hlt-split-text">
              <p className="hlt-split-body">
                We organise the catalog around the goals people actually shop for, then
                build the evidence layer underneath it: sourcing, testing, dosage rationale
                and third-party validation, written to be both persuasive and defensible.
              </p>
              <ul className="check-list">
                {merchChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row hlt-split-btn">
                <Link className="btn btn-white" href="/ecommerce-management/">
                  See how we run store management{" "}
                  <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <figure className="hlt-split-img">
              <Image
                src="/images/hlt-education.webp"
                alt="Scientist using a pipette with test tubes in a laboratory"
                width={1920}
                height={1280}
              />
              <figcaption>
                Evidence presented well is the highest-converting content a wellness brand
                owns.
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* 6. Acquisition */}
      <section className="section hlt-page" id="health-acquisition">
        <div className="container">
          <div className="hlt-split-head">
            <div className="hlt-split-head-text">
              <Pill icon="fa-solid fa-magnifying-glass">Acquisition</Pill>
              <h2>SEO, paid media &amp; social commerce</h2>
              <p className="lead">
                Wellness demand starts with a question that has enormous search volume and
                very little brand loyalty attached to it. That is an opportunity, provided
                the advertising survives policy review.
              </p>
            </div>
            <div className="hlt-split-head-img">
              <Image
                src="/images/hlt-acquisition.webp"
                alt="Person stretching at the start of a morning wellness routine"
                width={1920}
                height={1280}
              />
            </div>
          </div>
          <div className="hlt-grid-acq">
            {acquisitionCards.map((c) => (
              <article className="hlt-card hlt-acq-card" key={c.title}>
                <span className="hlt-icon-tile-sm hlt-tile-blue" aria-hidden="true">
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
          <p className="hlt-close">
            The underlying method lives on{" "}
            <Link href="/ecommerce-marketing/">eCommerce marketing</Link>,{" "}
            <Link href="/ecommerce-seo/">eCommerce SEO</Link> and{" "}
            <Link href="/ecommerce-ppc/">paid advertising</Link>.
          </p>
        </div>
      </section>

      {/* 7. Conversion */}
      <section className="section section-soft hlt-page" id="health-conversion">
        <div className="container">
          <div className="hlt-split-head">
            <div className="hlt-split-head-img">
              <Image
                src="/images/hlt-acquisition-2.webp"
                alt="Labelled supplement bottles arranged on a display shelf"
                width={1920}
                height={1280}
              />
            </div>
            <div className="hlt-split-head-text">
              <Pill icon="fa-solid fa-arrow-trend-up">Conversion</Pill>
              <h2>Conversion &amp; the wellness shopping experience</h2>
              <p className="lead">
                Three questions decide a wellness sale: is this the right product for my
                goal, do I believe it works, and is this brand worth trusting with
                something I put in my body.
              </p>
            </div>
          </div>
          <div className="hlt-grid-acq">
            {conversionCards.map((c) => (
              <article className="hlt-card hlt-acq-card" key={c.title}>
                <span className="hlt-icon-tile-sm hlt-tile-blue" aria-hidden="true">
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
          <p className="hlt-close">
            Every change is measured on conversion rate, subscription take-up and churn
            together.
          </p>
        </div>
      </section>

      {/* 8. Retention */}
      <section className="section hlt-page" id="health-retention">
        <div className="container">
          <div className="hlt-head">
            <Pill icon="fa-solid fa-envelope-open-text" center>
              Retention
            </Pill>
            <h2>Retention, adherence &amp; customer lifetime value</h2>
            <p className="lead">
              In wellness, retention starts with adherence. A customer who stops taking the
              product after ten days never feels the benefit and never reorders, whatever
              the email programme says.
            </p>
          </div>
          <div className="hlt-loop" aria-label="Retention lifecycle">
            {loopSteps.map((step, i) => (
              <span className="hlt-loop-step-wrap" key={step}>
                <span className="hlt-loop-step">{step}</span>
                {i < loopSteps.length - 1 ? (
                  <i
                    className="fa-solid fa-arrow-right hlt-loop-arrow"
                    aria-hidden="true"
                  />
                ) : null}
              </span>
            ))}
          </div>
          <div className="hlt-grid-retention">
            {retentionCards.map((c) => (
              <article className="hlt-card hlt-retention-card" key={c.title}>
                <span className="hlt-icon-tile-sm hlt-tile-blue" aria-hidden="true">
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

      {/* 9. Subscription & Replenishment */}
      <section className="section section-soft hlt-page" id="health-subscription">
        <div className="container">
          <div className="hlt-head">
            <Pill icon="fa-solid fa-compass" center>
              Subscription
            </Pill>
            <h2>Subscription &amp; replenishment</h2>
            <p className="lead">
              A thirty-day supply has an obvious reorder date. Whether that becomes
              recurring revenue or a lapsed customer is decided by how the programme is
              designed, not by whether one exists.
            </p>
          </div>
          <div className="hlt-split">
            <figure className="hlt-split-img">
              <Image
                src="/images/hlt-subscription.webp"
                alt="A daily breakfast bowl and coffee laid out as part of a routine"
                width={1920}
                height={1280}
              />
              <figcaption>
                Recurring revenue is won in the first cycle and lost in the cancellation
                flow.
              </figcaption>
            </figure>
            <div className="hlt-split-text">
              <p className="hlt-split-body">
                Most wellness subscription programmes fail in the same three places: the
                cadence does not match the supply, the onboarding does not survive the
                first month, and cancellation is made hard enough that the customer never
                comes back. We fix all three.
              </p>
              <ul className="check-list">
                {subscriptionChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row hlt-split-btn">
                <Link className="btn btn-white" href="/email-retention-marketing/">
                  See our retention work{" "}
                  <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 10. Platforms & Marketplaces */}
      <section className="section hlt-page" id="health-platforms">
        <div className="container">
          <div className="hlt-head">
            <Pill icon="fa-solid fa-screwdriver-wrench" center>
              Platforms
            </Pill>
            <h2>Platforms &amp; marketplaces for wellness brands</h2>
            <p className="lead">
              Wellness sells across three layers of the stack, each with its own rules on
              claims, ingredients and advertising. We run them on one catalog and one
              margin logic.
            </p>
          </div>
          <div className="hlt-grid-platforms">
            {platformGroups.map((g) => (
              <article className="hlt-card hlt-platform-card" key={g.title}>
                <span className="hlt-icon-tile-sm hlt-tile-blue" aria-hidden="true">
                  <i className={g.icon} />
                </span>
                <h3>{g.title}</h3>
                <p>{g.body}</p>
                <ul className="hlt-platform-links">
                  {g.links.map((l) => (
                    <li key={l.href}>
                      <Link href={l.href}>{l.label}</Link>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="hlt-close">
            Selling on several at once?{" "}
            <Link href="/marketplace-management-marketing/">
              Marketplace management &amp; marketing
            </Link>{" "}
            covers the multi-channel side, and <Link href="/platforms/">platforms</Link>{" "}
            lists everything we support.
          </p>
        </div>
      </section>

      {/* 11. By Business Model */}
      <section className="section hlt-page" id="health-business-model">
        <div className="container">
          <div className="hlt-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              By business model
            </Pill>
            <h2>Growth solutions by wellness business model</h2>
            <p className="lead">
              A single-SKU supplement brand and a multi-brand health retailer are in
              different businesses that happen to share a shelf.
            </p>
          </div>
          <div className="hlt-model-rows">
            <div className="hlt-model-row hlt-model-row-head">
              <h4>Your business model</h4>
              <h4>Where we focus</h4>
            </div>
            {modelRows.map((r) => (
              <div className="hlt-model-row" key={r.model}>
                <h4>{r.model}</h4>
                <p>{r.focus}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 12. Framework */}
      <section className="section section-soft hlt-page" id="health-framework">
        <div className="container">
          <div className="hlt-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How we work
            </Pill>
            <h2>Our wellness eCommerce growth framework</h2>
            <p className="lead">
              The same six-stage method we run for every client, with regulatory and
              adherence realities built into each stage rather than discovered later.
            </p>
          </div>
          <div className="hlt-grid-framework">
            {frameworkSteps.map((s) => (
              <article className="hlt-card hlt-step-card" key={s.num}>
                <span className="hlt-step-num">{s.num}</span>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 13. Why Us */}
      <section className="section hlt-page" id="health-why-us">
        <div className="container">
          <div className="hlt-head">
            <Pill icon="fa-solid fa-award" center>
              Why us
            </Pill>
            <h2>Why health &amp; wellness brands choose us</h2>
            <p className="lead">
              Because we treat the constraints of the category as the starting point rather
              than as an obstacle discovered in month three.
            </p>
          </div>
          <div className="hlt-grid-whyus">
            {whyUs.map((w) => (
              <article className="hlt-card hlt-whyus-card" key={w.title}>
                <span className="hlt-icon-tile-sm hlt-tile-blue" aria-hidden="true">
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
      <section className="section hlt-page" id="health-results">
        <div className="container">
          <div className="hlt-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Results
            </Pill>
            <h2>Health &amp; wellness results</h2>
            <p className="lead">
              Three wellness engagements, written the way we report internally. Figures are
              rounded and named brands are withheld under NDA.
            </p>
          </div>
          <div className="hlt-case-grid">
            {cases.map((c) => (
              <article className="hlt-case-card" key={c.name}>
                <h3>{c.name}</h3>
                <p className="hlt-case-sub">{c.intro}</p>
                <h4 className="hlt-case-label">CHALLENGE</h4>
                <p>{c.challenge}</p>
                <h4 className="hlt-case-label">STRATEGY</h4>
                <p>{c.strategy}</p>
                <h4 className="hlt-case-label">SERVICES</h4>
                <p>{c.services}</p>
                <div className="hlt-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="hlt-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row hlt-case-btns">
            <Link className="btn btn-white" href="/case-studies/">
              Read the full case studies{" "}
              <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
            <Link className="btn btn-white" href="/portfolio/">
              See the portfolio{" "}
              <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
          <p className="hlt-close">
            Closest matching case study —{" "}
            <Link href="/nutriblend-supplements-retention-uk/">NutriBlend</Link>, filed as{" "}
            <strong>Retention + WooCommerce + Wellness + UK</strong>.{" "}
            <Link href="/case-studies/">See all six</Link>.
          </p>
        </div>
      </section>

      {/* 15. Insights */}
      <section className="section hlt-page" id="health-insights">
        <div className="container">
          <div className="hlt-head">
            <Pill icon="fa-solid fa-book-open" center>
              Insights
            </Pill>
            <h2>Health &amp; wellness insights</h2>
            <p className="lead">
              Three pieces from The Margin Memo that come up in almost every wellness
              conversation we have.
            </p>
          </div>
          <div className="hlt-grid-insights">
            {insights.map((a) => (
              <article className="hlt-card hlt-insight-card" key={a.title}>
                <Image src={a.img} alt={a.alt} width={1920} height={1280} />
                <h4>{a.category}</h4>
                <h3>
                  <Link href="/blog/">{a.title}</Link>
                </h3>
                <p>{a.excerpt}</p>
              </article>
            ))}
          </div>
          <div className="btn-row hlt-insights-btn">
            <Link className="btn btn-white" href="/blog/">
              Read the blog{" "}
              <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 16. FAQ */}
      <section className="section hlt-page" id="health-faqs">
        <div className="container center">
          <div className="hlt-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Health &amp; wellness eCommerce FAQs</h2>
            <p className="lead">
              The questions supplement, nutrition and wellness brands ask us most often,
              answered properly.
            </p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section final-cta final-cta-blue hlt-page hlt-cta">
        <div className="container">
          <h2>Tell us about your range</h2>
          <p className="lead">
            Send us your store, your catalog and the number you want to move. We will come
            back with where trust and retention are leaking, and what we would fix first.
          </p>
          <div className="btn-row">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a wellness
              growth audit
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

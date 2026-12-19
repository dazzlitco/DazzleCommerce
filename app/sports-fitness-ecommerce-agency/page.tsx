import "./page.css";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Pill } from "@/components/Pill";
import FaqAccordion from "@/components/FaqAccordion";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Sports eCommerce Agency | Fitness Brand Growth",
  description:
    "Sports and fitness eCommerce agency for goal-led discovery, acquisition, conversion, community and retention.",
  alternates: {
    canonical: "https://dazzlecommerce.com/sports-fitness-ecommerce-agency/",
  },
  openGraph: {
    images: ogDefaultImages,
    locale: "en_US",
    siteName: "Dazzle Commerce",
    title: "Sports eCommerce Agency | Fitness Brand Growth",
    description:
      "Sports and fitness eCommerce agency for goal-led discovery, acquisition, conversion, community and retention.",
    url: "https://dazzlecommerce.com/sports-fitness-ecommerce-agency/",
    type: "website",
  },
  other: {
    "article:modified_time": "2026-09-04T06:03:39-05:00",
    "twitter:label1": "Time to read",
    "twitter:data1": "9 minutes",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sports eCommerce Agency | Fitness Brand Growth",
    description: "Sports and fitness eCommerce agency for goal-led discovery, acquisition, conversion, community and retention.",
  },
};

const heroStats = [
  { icon: "fa-solid fa-chart-line", value: "+55%", label: "Fitness revenue growth" },
  { icon: "fa-solid fa-repeat", value: "+43%", label: "Repeat purchase rate" },
  { icon: "fa-solid fa-box", value: "+29%", label: "Average order value" },
  { icon: "fa-solid fa-magnifying-glass", value: "3.4x", label: "Blended ROAS" },
];

const heroChecks = [
  "Merchandised by goal, sport and training level rather than by product type",
  "Content and community treated as commerce, not as brand spend",
  "Repeat purchase built around training cycles and consumables",
];

const problems = [
  {
    icon: "fa-solid fa-bullseye",
    title: "Catalogs organised by product, shoppers organised by goal",
    body: "Somebody wants to start running or build strength. A category tree of product types does not meet that intention.",
  },
  {
    icon: "fa-solid fa-ruler-combined",
    title: "Sizing and fit across activewear",
    body: "Compression, cut and sport-specific fit vary wildly, and the resulting returns eat apparel margin.",
  },
  {
    icon: "fa-solid fa-users",
    title: "Community treated as brand spend",
    body: "The community is the retention engine, but it usually sits outside commerce reporting entirely.",
  },
  {
    icon: "fa-solid fa-calendar-days",
    title: "Sharp seasonality",
    body: "January, spring and event calendars concentrate demand, and unplanned brands buy their traffic at the most expensive moment.",
  },
  {
    icon: "fa-solid fa-boxes-stacked",
    title: "Equipment freight economics",
    body: "Weight and bulk make shipping a commercial constraint that decides which SKUs are worth selling online at all.",
  },
  {
    icon: "fa-solid fa-repeat",
    title: "Consumables sold as one-offs",
    body: "Supplements, grips, tape and refills all have obvious reorder cycles that nobody builds a programme around.",
  },
  {
    icon: "fa-solid fa-magnifying-glass",
    title: "Losing how-to and goal search",
    body: "Training and how-to queries drive the category, and brands usually cede them to publishers and coaches.",
  },
  {
    icon: "fa-solid fa-scale-balanced",
    title: "Specification comparison on equipment",
    body: "Weights, machines and tech are compared like electronics, and most fitness catalogs have no comparison layer.",
  },
];

const services = [
  {
    icon: "fa-solid fa-gears",
    title: "eCommerce Management",
    href: "/ecommerce-management/",
    body: "Catalogs, goal collections, kit bundles, promotions and store management.",
  },
  {
    icon: "fa-solid fa-chart-line",
    title: "eCommerce Marketing",
    href: "/ecommerce-marketing/",
    body: "Integrated acquisition and growth across every channel you sell on.",
  },
  {
    icon: "fa-solid fa-magnifying-glass",
    title: "Sports SEO",
    href: "/ecommerce-seo/",
    body: "Goal, sport and training-level pages, how-to content and products.",
  },
  {
    icon: "fa-solid fa-bullhorn",
    title: "Paid Advertising",
    href: "/ecommerce-ppc/",
    body: "Shopping, search, social and outcome-led performance creative.",
  },
  {
    icon: "fa-solid fa-bullseye",
    title: "CRO & Customer Experience",
    href: "/conversion-rate-optimization/",
    body: "Goal finders, kit builders, sizing, cart and checkout.",
  },
  {
    icon: "fa-solid fa-envelope",
    title: "Email & Retention",
    href: "/email-retention-marketing/",
    body: "Training-cycle lifecycle, consumable replenishment and loyalty.",
  },
  {
    icon: "fa-solid fa-code",
    title: "Development & Technology",
    href: "/ecommerce-development/",
    body: "Storefront performance, kit tooling, integrations and functionality.",
  },
  {
    icon: "fa-solid fa-camera",
    title: "Creative & Content",
    href: "/ecommerce-creative-content/",
    body: "Training content, athlete creative and performance assets.",
  },
];

const journeySteps = ["Goal", "Research", "Kit up", "Purchase", "Train", "Progress", "Reorder"];

const journeyCards = [
  {
    icon: "fa-solid fa-bullseye",
    title: "Goal",
    body: "Search, creators and paid media reach somebody at the moment a training intention becomes real.",
  },
  {
    icon: "fa-solid fa-book-open",
    title: "Research",
    body: "How-to, programme and gear-guide content earns the trust that decides where the kit gets bought.",
  },
  {
    icon: "fa-solid fa-boxes-stacked",
    title: "Kit up",
    body: "Goal-led collections and kit builders assemble a full setup instead of selling one item.",
  },
  {
    icon: "fa-solid fa-cart-shopping",
    title: "Purchase",
    body: "Sizing confidence, comparison and a clean checkout convert the intention.",
  },
  {
    icon: "fa-solid fa-dumbbell",
    title: "Train",
    body: "Programme content and community keep the customer training, which is what keeps them buying.",
  },
  {
    icon: "fa-solid fa-repeat",
    title: "Reorder",
    body: "Consumables, progression and replacement cycles drive the repeat purchase.",
  },
];

const merchChecks = [
  "Goal-led collections: strength, endurance, mobility, weight loss, recovery",
  "Sport and discipline entry points alongside product categories",
  "Training level guidance so beginners are not sold advanced equipment",
  "Kit builders that assemble a complete setup in one basket",
  "Specification comparison for equipment and technology",
  "Sizing and fit guidance per sport and per cut",
  "Progression paths merchandised for when the customer improves",
  "Consumables and replacements mapped to reorder cycles",
];

const acquisitionCards = [
  {
    icon: "fa-solid fa-seedling",
    title: "Organic",
    intro:
      "How-to, programme and gear-guide queries carry the top of this funnel and compound year after year.",
    bullets: [
      "Goal and sport category SEO",
      "Training and how-to content that ranks",
      "Gear guides and equipment comparisons",
      "Product SEO across sizes and variants",
      "Visibility tracked by goal and sport cluster",
    ],
  },
  {
    icon: "fa-solid fa-bullhorn",
    title: "Paid",
    intro:
      "Seasonality is brutal here. Planning spend around January and event calendars beats reacting to them.",
    bullets: [
      "Google Shopping and Performance Max",
      "Search on goal, sport and competitor terms",
      "Meta prospecting with outcome-led creative",
      "Seasonal planning around peaks and events",
      "Retargeting segmented by goal and level",
    ],
  },
  {
    icon: "fa-solid fa-video",
    title: "Creator & community",
    intro:
      "Coaches, athletes and communities carry credibility that no brand ad can buy directly.",
    bullets: [
      "Athlete and coach partnerships",
      "Training video as performance creative",
      "TikTok Shop where you sell there",
      "Ambassador and affiliate programmes",
      "UGC from real training sessions",
    ],
  },
];

const conversionCards = [
  {
    icon: "fa-solid fa-bullseye",
    title: "Goal matching",
    intro:
      "Getting somebody from an intention to the right product for their level.",
    bullets: [
      "Goal finders and training-level guidance",
      "Kit builders that assemble complete setups",
      "Filtering by goal, sport, level, size and space",
      "On-site search tuned to training language",
      "Mobile-first browsing throughout",
    ],
  },
  {
    icon: "fa-solid fa-ruler-combined",
    title: "Fit, spec & confidence",
    intro:
      "The page where a purchase either feels right for their body and their space or does not.",
    bullets: [
      "Sizing guidance per sport and per cut",
      "Dimensions and space requirements for equipment",
      "Specification comparison across models",
      "Demonstration video showing real use",
      "Reviews filtered by level, body type and sport",
    ],
  },
  {
    icon: "fa-solid fa-cart-shopping",
    title: "Cart & checkout",
    intro: "Turning a considered kit decision into an order.",
    bullets: [
      "Bundle and kit upgrades at the right moment",
      "Delivery and assembly clarity on heavy equipment",
      "Finance options on higher-value machines",
      "Consumable add-ons that make sense together",
      "Checkout tested on mobile before desktop",
    ],
  },
];

const communityChecks = [
  "Training programmes and guides published as owned, rankable assets",
  "Coach and athlete partnerships built around genuine use",
  "Challenges and events that create a reason to come back",
  "Community spaces connected to product discovery rather than isolated",
  "User-generated training content licensed and reused across channels",
  "Progression content that leads naturally to the next purchase",
  "Ambassador and affiliate programmes with real attribution",
  "Community activity reported against repeat rate and lifetime value",
];

const retentionLoop = ["First kit", "First weeks", "Habit", "Progression", "Consumables", "Advocacy"];

const retentionCards = [
  {
    icon: "fa-solid fa-envelope",
    title: "Lifecycle messaging",
    bullets: [
      "Onboarding built around getting started, not around the brand",
      "Programme content through the first critical weeks",
      "Consumable replenishment on real usage cycles",
      "Win-back timed to seasonal restart moments",
    ],
  },
  {
    icon: "fa-solid fa-arrow-trend-up",
    title: "Progression",
    bullets: [
      "Next-level product recommendations as ability grows",
      "Kit completion prompts based on what they own",
      "Sport and discipline cross-sell",
      "Replacement cycles for wear items",
    ],
  },
  {
    icon: "fa-solid fa-users",
    title: "Community & loyalty",
    bullets: [
      "Challenges and events that create return visits",
      "Loyalty built around training milestones",
      "Ambassador routes for the most engaged customers",
      "Referral built into shared training moments",
    ],
  },
  {
    icon: "fa-solid fa-chart-line",
    title: "Measurement",
    bullets: [
      "Repeat rate by goal, sport and cohort",
      "Content and community effect on repeat purchase",
      "Lifetime value against acquisition cost by channel",
      "Contribution margin after shipping and returns",
    ],
  },
];

const platformGroups = [
  {
    icon: "fa-solid fa-store",
    title: "DTC commerce",
    intro:
      "Where the community, the content and the customer relationship all belong to you.",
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
    icon: "fa-solid fa-globe",
    title: "Marketplaces",
    intro:
      "Where a large share of equipment and accessory demand already searches.",
    links: [
      { label: "Amazon", href: "/amazon-agency/" },
      { label: "Walmart", href: "/walmart-marketplace-management/" },
      { label: "eBay", href: "/ebay-store-management/" },
      { label: "Etsy", href: "/etsy-shop-management/" },
      { label: "TikTok Shop", href: "/tiktok-shop-agency/" },
    ],
  },
  {
    icon: "fa-solid fa-earth-americas",
    title: "Regional marketplaces",
    intro:
      "Fast-growing fitness demand across Asia, the Gulf and Africa.",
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
    model: "Activewear & apparel brands",
    focus:
      "Fit and sizing confidence, seasonal drops, athlete creative and returns prevention.",
  },
  {
    model: "Equipment & home gym",
    focus:
      "Specification comparison, space and dimension clarity, freight-aware merchandising and delivery communication.",
  },
  {
    model: "Sports nutrition & supplements",
    focus:
      "Goal-led merchandising, compliant claims, replenishment cycles and subscription design.",
  },
  {
    model: "Multi-brand sports retailers",
    focus:
      "Catalog governance across many brands, goal and sport category SEO, and merchandising at scale.",
  },
  {
    model: "Team & club supply",
    focus:
      "Bulk ordering, customisation, account-based buying and seasonal club calendars.",
  },
  {
    model: "Outdoor & endurance",
    focus:
      "Event-driven seasonality, technical specification depth and community-led acquisition.",
  },
  {
    model: "Recovery & wellness tech",
    focus:
      "Higher-value considered purchases, demonstration content and finance options.",
  },
  {
    model: "Marketplace sellers",
    focus:
      "Listing quality, freight-aware SKU selection, marketplace advertising and account health.",
  },
];

const frameworkSteps = [
  {
    num: "01",
    title: "Understand",
    body: "Your category, athlete or customer, training goals, seasonality and margin structure.",
  },
  {
    num: "02",
    title: "Audit",
    body: "Store, catalog, content, community, marketing, technology and performance including repeat rate.",
  },
  {
    num: "03",
    title: "Strategize",
    body: "Prioritise growth opportunities by expected contribution across the training cycle.",
  },
  {
    num: "04",
    title: "Execute",
    body: "Management, marketing, creative and technology delivered by one team against one plan.",
  },
  {
    num: "05",
    title: "Optimize",
    body: "Data, testing and iteration on the pages, campaigns and flows that move revenue and repeat rate.",
  },
  {
    num: "06",
    title: "Scale",
    body: "Push the winning goals, sports, channels and markets, and stop funding what only looks good on a dashboard.",
  },
];

const whyUs = [
  {
    icon: "fa-solid fa-store",
    title: "eCommerce-first expertise",
    body: "Every discipline here exists to move a commerce number.",
  },
  {
    icon: "fa-solid fa-bullseye",
    title: "Goal-led thinking",
    body: "Discovery, merchandising and content organised around the outcome the customer actually wants.",
  },
  {
    icon: "fa-solid fa-diagram-project",
    title: "Multi-channel growth",
    body: "Store and marketplaces run by one team and reported as one blended number.",
  },
  {
    icon: "fa-solid fa-gears",
    title: "Management plus marketing",
    body: "The people running your catalog and the people buying your media sit in the same standup.",
  },
  {
    icon: "fa-solid fa-users",
    title: "Community inside commerce",
    body: "Community and content measured on repeat purchase, not on engagement screenshots.",
  },
  {
    icon: "fa-solid fa-camera",
    title: "Performance creative",
    body: "Training and athlete creative produced against what is converting, on a rhythm that beats fatigue.",
  },
  {
    icon: "fa-solid fa-calendar-days",
    title: "Seasonality planned, not survived",
    body: "January, spring and event peaks planned months ahead instead of bid up in the moment.",
  },
  {
    icon: "fa-solid fa-arrow-up-right-dots",
    title: "Scalable systems",
    body: "Catalog structure, feeds, flows and reporting built to grow without doubling headcount.",
  },
];

const cases = [
  {
    title: "Home fitness equipment brand",
    sub: "Strong January, collapsing revenue from March, and a catalog organised strictly by equipment type.",
    challenge:
      "The site sold objects to people who were shopping for outcomes, and had nothing to say to them outside the New Year peak.",
    strategy:
      "Built goal-led collections and kit builders, published training programme content, and rebalanced spend across the year.",
    services: "Store management, eCommerce SEO, creative & content, paid advertising.",
    metrics: [
      { value: "+29%", label: "Order value" },
      { value: "+41%", label: "Off-peak revenue" },
      { value: "+55%", label: "Annual revenue" },
    ],
  },
  {
    title: "Activewear label",
    sub: "High traffic from paid social, return rate above 35% and almost no repeat purchase.",
    challenge:
      "Sizing varied between ranges and nothing on the page explained it, so customers guessed and sent the wrong size back.",
    strategy:
      "Rebuilt sizing guidance per range and cut, added fit feedback from reviews, and launched a post-purchase training content programme.",
    services: "CRO, creative & content, email & retention.",
    metrics: [
      { value: "-27%", label: "Return rate" },
      { value: "+43%", label: "Repeat rate" },
      { value: "+34%", label: "Conversion rate" },
    ],
  },
  {
    title: "Sports nutrition brand",
    sub: "Consumable products sold entirely as one-off purchases, with a community that never touched commerce.",
    challenge:
      "An engaged following existed on social, and none of it was connected to reorder behaviour or measured against revenue.",
    strategy:
      "Built replenishment on real usage cycles, connected challenges and programmes to product journeys, and launched an ambassador programme with real attribution.",
    services: "Email & retention, creative & content, CRO, store management.",
    metrics: [
      { value: "+2.3x", label: "Repeat orders" },
      { value: "3.4x", label: "Blended ROAS" },
      { value: "+1.7x", label: "Lifetime value" },
    ],
  },
];

const insights = [
  {
    img: "/images/sft-insight-seo.webp",
    alt: "A runner training on a pavement in a city",
    cat: "SEO",
    title: "Goal pages outrank equipment categories in fitness",
    excerpt:
      "People search for the outcome and the programme, not the product type. Most fitness catalogs answer neither.",
  },
  {
    img: "/images/sft-insight-conversion.webp",
    alt: "A pair of black dumbbells",
    cat: "Conversion",
    title: "Kit builders raise order value without discounting",
    excerpt:
      "Why assembling a complete setup converts better than selling the hero product on its own.",
  },
  {
    img: "/images/sft-insight-retention.webp",
    alt: "A group running together on a wooden gym floor",
    cat: "Retention",
    title: "Putting community inside your commerce reporting",
    excerpt:
      "How to measure what challenges, programmes and ambassadors actually do to repeat purchase rate.",
  },
];

const faqs = [
  {
    q: "What makes sports and fitness eCommerce different?",
    a: "Customers buy an outcome rather than a product, which changes how discovery and merchandising should be organised. Content and community drive both acquisition and retention far more than in most categories. And demand is sharply seasonal, so a brand that only plans one quarter ahead ends up buying its most expensive traffic in its most competitive month.",
  },
  {
    q: "How do you reduce returns on activewear?",
    a: "The same way we do it in fashion, with sport-specific additions. Sizing guidance written per range and per cut rather than one chart for the whole store, compression and fit explained explicitly, fit feedback pulled out of reviews, and model information that lets somebody judge the cut against their own body. Return-reason data then feeds back into copy, imagery and the size guide.",
  },
  {
    q: "Can you help us sell heavy equipment online?",
    a: "Yes, and the honest first step is working out which SKUs make money once freight is included. After that it is dimension and space clarity, specification comparison, delivery and assembly options explained before the cart, and demonstration content that shows the equipment in a realistic room rather than a studio.",
  },
  {
    q: "How do you make community commercially useful?",
    a: "By connecting it to commerce reporting instead of running it beside them. Programmes, challenges and ambassador activity are given real attribution, community content is licensed and reused across paid and email, and the whole programme is judged on repeat purchase rate and lifetime value rather than on follower counts.",
  },
  {
    q: "How do you handle January and seasonal peaks?",
    a: "By planning them months ahead. Creative, content and inventory ready before the peak, spend planned rather than reactive, and — more importantly — a plan for March onwards so the year does not depend on four weeks. Off-peak revenue growth is usually the bigger opportunity for a fitness brand.",
  },
  {
    q: "Do you work with supplement and nutrition brands?",
    a: (
      <>
        Yes. Sports nutrition sits across this page and our{" "}
        <Link href="/health-wellness-ecommerce-agency/">health and wellness</Link> work,
        because it shares the regulated-claims and replenishment constraints of
        supplements with the goal-led, community-driven behaviour of fitness. We
        scope it with both in mind.
      </>
    ),
  },
  {
    q: "What platforms do you work on?",
    a: "Shopify and Shopify Plus, WooCommerce, BigCommerce, Adobe Commerce, Wix and Squarespace on the storefront side, plus the marketplaces listed above. Where you sell heavy equipment, freight rules and delivery logic weigh into the platform recommendation.",
  },
  {
    q: "How long before we see results?",
    a: "Goal-led merchandising and conversion work usually shows inside six to eight weeks. Paid improves as soon as creative and feed work land. How-to and goal SEO compounds over three to six months. Community and retention effects take a training cycle — roughly a quarter — to read honestly.",
  },
];

export default function SportsFitnessEcommerceAgencyPage() {
  return (
    <main>
        {/* §1 Hero */}
        <section className="section hero sft-page">
          <div className="container">
            <div className="sft-hero-grid">
              <div className="sft-hero-text">
                <Pill icon="fa-solid fa-bullseye">Sports &amp; Fitness</Pill>
                <h1>A Sports &amp; Fitness eCommerce Agency That Sells the Goal, Not the Product</h1>
                <p className="sft-hero-lead">
                  Catalog, goal-led discovery, acquisition, conversion, community and retention for sports
                  and fitness brands — run by one team, because in this category people buy an outcome and
                  stay for a community.
                </p>
                <ul className="check-list sft-hero-checks">
                  {heroChecks.map((c) => (
                    <li key={c}>{c}</li>
                  ))}
                </ul>
                <div className="sft-hero-btns">
                  <Link href="/ecommerce-audit/" className="btn">
                    <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a fitness growth audit
                  </Link>
                  <Link href="/pricing/" className="btn btn-white">
                    See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                  </Link>
                </div>
              </div>
              <div className="sft-hero-imgcol">
                <Image
                  src="/images/sft-hero.webp"
                  alt="A group training together in a gym"
                  width={1920}
                  height={1280}
                  className="sft-hero-img"
                  priority
                />
                <div className="sft-hero-stats">
                  {heroStats.map((s) => (
                    <div className="sft-hero-stat" key={s.label}>
                      <span className="sft-hero-stat-icon">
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

        {/* §2 Problem */}
        <section className="section sft-page">
          <div className="container">
            <div className="sft-head">
              <Pill icon="fa-solid fa-triangle-exclamation" center>
                The problem
              </Pill>
              <h2>Sports &amp; fitness challenges we solve</h2>
              <p className="sft-lead">
                Fitness customers buy a version of themselves, not a product. That makes goal-led
                merchandising, credible content and genuine community more commercially important here than
                in almost any other category.
              </p>
            </div>
            <div className="sft-problem-grid">
              {problems.map((p) => (
                <article className="sft-problem-card" key={p.title}>
                  <span className="sft-icon-tile sft-tile-orange">
                    <i className={p.icon} aria-hidden="true" />
                  </span>
                  <h3>{p.title}</h3>
                  <p>{p.body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* §3 Services */}
        <section className="section section-soft sft-page">
          <div className="container">
            <div className="sft-head">
              <Pill icon="fa-solid fa-layer-group" center>
                What we run
              </Pill>
              <h2>Our eCommerce services for sports &amp; fitness brands</h2>
              <p className="sft-lead">
                The same eight disciplines we run for every client, applied to a goal-led,
                community-driven category. Each card links to the service page.
              </p>
            </div>
            <div className="sft-services-grid">
              {services.map((s, i) => (
                <article className="sft-service-card" key={s.title}>
                  <div className="sft-svc-title-row">
                    <span className="sft-icon-tile-sm sft-tile-blue">
                      <i className={s.icon} aria-hidden="true" />
                    </span>
                    <span className="sft-step-num">{String(i + 1).padStart(2, "0")}</span>
                  </div>
                  <h3>
                    <Link href={s.href}>{s.title}</Link>
                  </h3>
                  <p>{s.body}</p>
                </article>
              ))}
            </div>
            <p className="sft-close">
              This page covers how those services change for sports and fitness. The service pages hold the
              full methodology, deliverables and pricing.
            </p>
          </div>
        </section>

        {/* §4 Journey */}
        <section className="section section-soft sft-page">
          <div className="container">
            <div className="sft-head">
              <Pill icon="fa-solid fa-user-group" center>
                The journey
              </Pill>
              <h2>The sports &amp; fitness customer journey</h2>
              <p className="sft-lead">
                It starts with a decision to change something. The shopper sets a goal, researches how to
                reach it, buys the kit, trains, needs more, and stays with whoever helped them get there.
              </p>
            </div>
            <div className="sft-journey-steps">
              {journeySteps.map((step, i) => (
                <span className="sft-journey-step-wrap" key={step}>
                  <span className="sft-journey-step">{step}</span>
                  {i < journeySteps.length - 1 && (
                    <i className="fa-solid fa-arrow-right sft-journey-arrow" aria-hidden="true" />
                  )}
                </span>
              ))}
            </div>
            <div className="sft-journey-grid">
              {journeyCards.map((c) => (
                <article className="sft-journey-card" key={c.title}>
                  <span className="sft-icon-tile-sm sft-tile-blue">
                    <i className={c.icon} aria-hidden="true" />
                  </span>
                  <h3>{c.title}</h3>
                  <p>{c.body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* §5 Merchandising */}
        <section className="section sft-page">
          <div className="container">
            <div className="sft-head">
              <Pill icon="fa-solid fa-box-open" center>
                Merchandising
              </Pill>
              <h2>Goal-based product discovery &amp; merchandising</h2>
              <p className="sft-lead">
                Nobody wakes up wanting a 12kg kettlebell. They want to get stronger, run a first half
                marathon, or train at home without a gym membership. The catalog should be organised around
                those sentences.
              </p>
            </div>
            <div className="sft-split">
              <div className="sft-split-text">
                <p className="sft-split-body">
                  We restructure discovery around goals, sports and training levels, then merchandise
                  complete setups rather than isolated items. It raises order value honestly, because a
                  beginner genuinely does need the mat, the bands and the guide — not just the dumbbell.
                </p>
                <ul className="check-list sft-split-checks">
                  {merchChecks.map((c) => (
                    <li key={c}>{c}</li>
                  ))}
                </ul>
                <div className="sft-split-btn">
                  <Link href="/ecommerce-management/" className="btn btn-outline">
                    See how we run store management <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                  </Link>
                </div>
              </div>
              <div className="sft-split-img">
                <Image
                  src="/images/sft-merchandising.webp"
                  alt="Dumbbells and a resistance band laid out on a wooden surface"
                  width={1920}
                  height={1280}
                  loading="lazy"
                />
                <figcaption>
                  Goal → level → kit: three questions that decide what somebody should actually buy.
                </figcaption>
              </div>
            </div>
          </div>
        </section>

        {/* §6 Acquisition */}
        <section className="section sft-page">
          <div className="container">
            <div className="sft-split-head">
              <div className="sft-split-head-text">
                <Pill icon="fa-solid fa-magnifying-glass">Acquisition</Pill>
                <h2>SEO, paid media &amp; creator-led demand</h2>
                <p className="sft-lead">
                  Fitness demand is created by content and captured by search. Brands that only do the
                  second half pay a premium for traffic somebody else warmed up.
                </p>
              </div>
              <div className="sft-split-head-img">
                <Image
                  src="/images/sft-acquisition.webp"
                  alt="A runner mid-stride in training shoes"
                  width={1920}
                  height={1280}
                  loading="lazy"
                />
              </div>
            </div>
            <div className="sft-acq-grid">
              {acquisitionCards.map((c) => (
                <article className="sft-acq-card" key={c.title}>
                  <span className="sft-icon-tile-sm sft-tile-blue">
                    <i className={c.icon} aria-hidden="true" />
                  </span>
                  <h3>{c.title}</h3>
                  <p>{c.intro}</p>
                  <ul className="check-list check-list-blue sft-acq-bullets">
                    {c.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
            <p className="sft-close">
              The underlying method lives on{" "}
              <Link href="/ecommerce-marketing/">eCommerce marketing</Link>,{" "}
              <Link href="/ecommerce-seo/">eCommerce SEO</Link> and{" "}
              <Link href="/ecommerce-ppc/">paid advertising</Link>.
            </p>
          </div>
        </section>

        {/* §7 Conversion */}
        <section className="section section-soft sft-page">
          <div className="container">
            <div className="sft-split-head">
              <div className="sft-split-head-img">
                <Image
                  src="/images/sft-acquisition-2.webp"
                  alt="A pair of running shoes on a plain background"
                  width={1920}
                  height={1280}
                  loading="lazy"
                />
              </div>
              <div className="sft-split-head-text">
                <Pill icon="fa-solid fa-arrow-trend-up">Conversion</Pill>
                <h2>Conversion &amp; the fitness shopping experience</h2>
                <p className="sft-lead">
                  Three questions decide a fitness purchase: is this right for my level, will it fit or
                  suit me, and will it actually help me reach the goal.
                </p>
              </div>
            </div>
            <div className="sft-acq-grid">
              {conversionCards.map((c) => (
                <article className="sft-acq-card" key={c.title}>
                  <span className="sft-icon-tile-sm sft-tile-blue">
                    <i className={c.icon} aria-hidden="true" />
                  </span>
                  <h3>{c.title}</h3>
                  <p>{c.intro}</p>
                  <ul className="check-list check-list-blue sft-acq-bullets">
                    {c.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
            <p className="sft-close">
              Every change is measured on conversion rate, order value and return rate together.
            </p>
          </div>
        </section>

        {/* §8 Community */}
        <section className="section sft-page">
          <div className="container">
            <div className="sft-head">
              <Pill icon="fa-solid fa-camera" center>
                Community
              </Pill>
              <h2>Community &amp; content commerce</h2>
              <p className="sft-lead">
                In fitness, the content is not marketing that supports commerce. It is the reason somebody
                keeps training, and therefore the reason they keep buying.
              </p>
            </div>
            <div className="sft-split">
              <div className="sft-split-img">
                <Image
                  src="/images/sft-community.webp"
                  alt="A group class training with dumbbells together"
                  width={1920}
                  height={1280}
                  loading="lazy"
                />
                <figcaption>
                  People who keep training keep buying. Community is a retention channel with a content
                  budget.
                </figcaption>
              </div>
              <div className="sft-split-text">
                <p className="sft-split-body">
                  We build the content and community programme inside commerce reporting rather than beside
                  it, so training guides, programmes and community activity are judged on what they do to
                  repeat purchase — which, done properly, is a great deal.
                </p>
                <ul className="check-list sft-split-checks">
                  {communityChecks.map((c) => (
                    <li key={c}>{c}</li>
                  ))}
                </ul>
                <div className="sft-split-btn">
                  <Link href="/ecommerce-creative-content/" className="btn btn-outline">
                    See our creative &amp; content work <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* §9 Retention */}
        <section className="section sft-page">
          <div className="container">
            <div className="sft-head">
              <Pill icon="fa-solid fa-envelope-open-text" center>
                Retention
              </Pill>
              <h2>Retention, progression &amp; customer lifetime value</h2>
              <p className="sft-lead">
                Fitness retention follows the training, not the calendar. Somebody who is still training in
                month three buys again; somebody who stopped in week two does not, whatever the discount
                says.
              </p>
            </div>
            <div className="sft-loop">
              {retentionLoop.map((step, i) => (
                <span className="sft-loop-step-wrap" key={step}>
                  <span className="sft-loop-step">{step}</span>
                  {i < retentionLoop.length - 1 && (
                    <i className="fa-solid fa-arrow-right sft-loop-arrow" aria-hidden="true" />
                  )}
                </span>
              ))}
            </div>
            <div className="sft-retention-grid">
              {retentionCards.map((c) => (
                <article className="sft-retention-card" key={c.title}>
                  <span className="sft-icon-tile-sm sft-tile-blue">
                    <i className={c.icon} aria-hidden="true" />
                  </span>
                  <h3>{c.title}</h3>
                  <ul className="check-list check-list-blue sft-acq-bullets">
                    {c.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* §10 Platforms & Marketplaces */}
        <section className="section sft-page">
          <div className="container">
            <div className="sft-head">
              <Pill icon="fa-solid fa-screwdriver-wrench" center>
                Platforms
              </Pill>
              <h2>Platforms &amp; marketplaces for sports &amp; fitness brands</h2>
              <p className="sft-lead">
                Apparel, consumables and heavy equipment each behave differently by channel. We work out
                which parts of the catalog belong where, then run them on one margin logic.
              </p>
            </div>
            <div className="sft-platform-grid">
              {platformGroups.map((g) => (
                <article className="sft-platform-card" key={g.title}>
                  <span className="sft-icon-tile-sm sft-tile-blue">
                    <i className={g.icon} aria-hidden="true" />
                  </span>
                  <h3>{g.title}</h3>
                  <p>{g.intro}</p>
                  <div className="sft-platform-links">
                    {g.links.map((l) => (
                      <Link key={l.label} href={l.href}>
                        {l.label}
                      </Link>
                    ))}
                  </div>
                </article>
              ))}
            </div>
            <p className="sft-close">
              Selling on several at once?{" "}
              <Link href="/marketplace-management-marketing/">Marketplace management &amp; marketing</Link>{" "}
              covers the multi-channel side, and <Link href="/platforms/">platforms</Link> lists everything
              we support.
            </p>
          </div>
        </section>

        {/* §11 By business model */}
        <section className="section sft-page">
          <div className="container">
            <div className="sft-head">
              <Pill icon="fa-solid fa-compass" center>
                By business model
              </Pill>
              <h2>Growth solutions by sports &amp; fitness business model</h2>
              <p className="sft-lead">
                An activewear label, a home-gym equipment brand and a supplement business run on completely
                different constraints.
              </p>
            </div>
            <div className="sft-model-rows">
              <div className="sft-model-row sft-model-row-head">
                <h4>Your business model</h4>
                <h4>Where we focus</h4>
              </div>
              {modelRows.map((r) => (
                <div className="sft-model-row" key={r.model}>
                  <h4>{r.model}</h4>
                  <p>{r.focus}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* §12 Framework */}
        <section className="section section-soft sft-page">
          <div className="container">
            <div className="sft-head">
              <Pill icon="fa-solid fa-diagram-project" center>
                How we work
              </Pill>
              <h2>Our sports &amp; fitness eCommerce growth framework</h2>
              <p className="sft-lead">
                The same six-stage method we run for every client, with goal-led discovery, seasonality and
                community built into each stage.
              </p>
            </div>
            <div className="sft-framework-grid">
              {frameworkSteps.map((s) => (
                <article className="sft-step-card" key={s.num}>
                  <span className="sft-step-num">{s.num}</span>
                  <h3>{s.title}</h3>
                  <p>{s.body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* §13 Why Us */}
        <section className="section sft-page">
          <div className="container">
            <div className="sft-head">
              <Pill icon="fa-solid fa-award" center>
                Why us
              </Pill>
              <h2>Why sports &amp; fitness brands choose us</h2>
              <p className="sft-lead">
                Because we treat content and community as commercial infrastructure rather than as a brand
                line item that nobody measures.
              </p>
            </div>
            <div className="sft-whyus-grid">
              {whyUs.map((w) => (
                <article className="sft-whyus-card" key={w.title}>
                  <span className="sft-icon-tile-sm sft-tile-blue">
                    <i className={w.icon} aria-hidden="true" />
                  </span>
                  <h3>{w.title}</h3>
                  <p>{w.body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* §14 Results */}
        <section className="section section-soft sft-page">
          <div className="container">
            <div className="sft-head">
              <Pill icon="fa-solid fa-chart-line" center>
                Results
              </Pill>
              <h2>Sports &amp; fitness results</h2>
              <p className="sft-lead">
                Three sports and fitness engagements, written the way we report internally. Figures are
                rounded and named brands are withheld under NDA.
              </p>
            </div>
            <div className="sft-case-grid">
              {cases.map((c) => (
                <article className="sft-case-card" key={c.title}>
                  <h3>{c.title}</h3>
                  <p className="sft-case-sub">{c.sub}</p>
                  <div className="sft-case-block">
                    <h4 className="sft-case-label">Challenge</h4>
                    <p>{c.challenge}</p>
                  </div>
                  <div className="sft-case-block">
                    <h4 className="sft-case-label">Strategy</h4>
                    <p>{c.strategy}</p>
                  </div>
                  <div className="sft-case-block">
                    <h4 className="sft-case-label">Services</h4>
                    <p>{c.services}</p>
                  </div>
                  <div className="sft-case-metrics">
                    {c.metrics.map((m) => (
                      <div className="sft-metric" key={m.label}>
                        <strong>{m.value}</strong>
                        <span>{m.label}</span>
                      </div>
                    ))}
                  </div>
                </article>
              ))}
            </div>
            <div className="sft-case-btns">
              <Link href="/case-studies/" className="btn">
                Read the full case studies
              </Link>
              <Link href="/portfolio/" className="btn btn-outline">
                See the portfolio <i className="fa-solid fa-arrow-right" aria-hidden="true" />
              </Link>
            </div>
            <p className="sft-close">
              Closest matching case study —{" "}
              <Link href="/nutriblend-supplements-retention-uk/">NutriBlend</Link>, filed as{" "}
              <strong>Retention + WooCommerce + Wellness + UK</strong>.{" "}
              <Link href="/case-studies/">See all six</Link>.
            </p>
          </div>
        </section>

        {/* §15 Insights */}
        <section className="section sft-page">
          <div className="container">
            <div className="sft-head">
              <Pill icon="fa-solid fa-book-open" center>
                Insights
              </Pill>
              <h2>Sports &amp; fitness insights</h2>
              <p className="sft-lead">
                Three pieces from The Margin Memo that come up in almost every fitness conversation we have.
              </p>
            </div>
            <div className="sft-insights-grid">
              {insights.map((a) => (
                <article className="sft-insight-card" key={a.title}>
                  <Link href="/blog/" aria-label={a.title}>
                    <Image src={a.img} alt={a.alt} width={1920} height={1280} loading="lazy" />
                  </Link>
                  <h4>{a.cat}</h4>
                  <h3>
                    <Link href="/blog/">{a.title}</Link>
                  </h3>
                  <p>{a.excerpt}</p>
                </article>
              ))}
            </div>
            <div className="sft-insights-btn">
              <Link href="/blog/" className="btn btn-outline">
                Read the blog <i className="fa-solid fa-arrow-right" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>

        {/* §16 FAQ */}
        <section className="section sft-page" id="sports-faqs">
          <div className="container">
            <div className="sft-head">
              <Pill icon="fa-solid fa-circle-question" center>
                FAQs
              </Pill>
              <h2>Sports &amp; fitness eCommerce FAQs</h2>
              <p className="sft-lead">
                The questions sports and fitness brands ask us most often, answered properly.
              </p>
            </div>
            <FaqAccordion faqs={faqs} rotateIcon />
          </div>
        </section>

        {/* §17 CTA */}
        <section className="section final-cta-blue sft-page sft-cta">
          <div className="container">
            <div className="sft-head">
              <h2>Tell us about your range</h2>
              <p className="sft-lead">
                Send us your store, your catalog and the number you want to move. We will come back with
                where the goal-led journey breaks down and what we would fix first.
              </p>
            </div>
            <div className="sft-cta-btns">
              <Link href="/ecommerce-audit/" className="btn btn-light">
                <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a fitness growth audit
              </Link>
              <Link href="/pricing/" className="btn">
                See pricing and packages <i className="fa-solid fa-arrow-right" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>
      </main>
  );
}

import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Naver Shopping Seller Management Agency | South Korea",
  description: "Naver Shopping seller management for South Korea: Smart Store and Brand Store operations, Korean listings, Naver search and Shopping ads, Shopping Live, reviews and growth.",
  alternates: { canonical: "https://dazzlecommerce.com/naver-shopping-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/naver-shopping-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Naver Shopping Seller Management Agency | South Korea",
    description: "Naver Shopping seller management for South Korea: Smart Store and Brand Store operations, Korean listings, Naver search and Shopping ads, Shopping Live, reviews and growth.",
    modifiedTime: "2026-12-15T00:00:00-08:00",
  },
  twitter: {
    card: "summary_large_image",
    title: "Naver Shopping Seller Management Agency | South Korea",
    description: "Naver Shopping seller management for South Korea: Smart Store and Brand Store operations, Korean listings, Naver search and Shopping ads, Shopping Live, reviews and growth.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  { q: "What is Naver Shopping, and how does selling work?", a: "Naver Shopping is South Korea’s dominant shopping search and price-comparison service, sitting inside the Naver portal. Selling typically happens through a Naver Smart Store for independent sellers or a Brand Store for established brands, with orders paid through Naver Pay and products surfaced in shopping search." },
  { q: "Do we need a Korean business to open a Smart Store?", a: "Smart Store selling generally requires Korean business registration and the associated eCommerce paperwork, so overseas brands usually enter through a local entity, distributor or partner arrangement. We map the right route for your category before building anything." },
  { q: "How do Naver Shopping fees work?", a: "Costs generally combine sales-linked platform and payment charges, delivery costs, and advertising such as Shopping Search Ads. The effective rate varies by category, store type and how much traffic you buy, so we model contribution per product rather than quoting a headline figure." },
  { q: "Smart Store or Brand Store — which do we need?", a: "Smart Store suits independent and growing brands that need a fast, flexible storefront. Brand Store suits established brands that qualify and want stronger brand presentation inside Naver Shopping. Eligibility and category fit decide it; we will tell you which route is realistic." },
  { q: "Why are our products not showing in Naver Shopping search?", a: "Usually Korean keyword coverage is thin, attributes and category placement are incomplete, reviews are too few or too weak, or delivery and price are uncompetitive against other Smart Stores. We diagnose which factor is binding before raising ad budgets." },
  { q: "How much do reviews, blog and cafe content matter?", a: "A great deal in Korea. Shoppers research on Naver Blog and Cafe and read Smart Store reviews closely before buying, so review volume, quality and honest content influence both conversion and visibility. We build that layer deliberately, not with shortcuts." },
  { q: "Can you manage Naver Shopping alongside Coupang?", a: "Yes, and many brands in Korea run both. Catalog, pricing and campaign calendars benefit from being planned together, with each platform’s mechanics respected. See our Coupang and platforms pages for the wider picture." },
  { q: "Who owns the Naver store?", a: "You do, always, through your Korean entity or agreed partner structure. We work under agreed permissions, and if the relationship ends the listings, creative, campaigns and documentation stay with you." },
];

const heroStats = [
  { icon: "fa-solid fa-sack-dollar", value: "+31%", label: "Campaign revenue" },
  { icon: "fa-solid fa-video", value: "Live", label: "Shopping Live run" },
  { icon: "fa-solid fa-chart-line", value: "3.2x", label: "Shopping Ads ROAS" },
  { icon: "fa-solid fa-star", value: "4.8", label: "Review rating held" },
];

const heroChecks = [
  "Korean listings written for Naver search behaviour, not translated from English",
  "Smart Store, Brand Store and price-comparison presence managed as one channel",
  "Shopping Live, blog and review content planned alongside paid search, not as an afterthought"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  { icon: "fa-solid fa-language", title: "Listings translated, not localised", body: "English copy run through translation, missing the Korean search terms and phrasing shoppers actually use." },
  { icon: "fa-solid fa-list-check", title: "Incomplete attributes", body: "Category fields and options left blank, so products miss filtered browsing and price-comparison matching." },
  { icon: "fa-solid fa-star-half-stroke", title: "Thin or weak reviews", body: "Too few reviews, or unanswered negative ones, suppressing conversion in a review-led market." },
  { icon: "fa-solid fa-comments", title: "No blog or cafe presence", body: "Shoppers research on Naver Blog and Cafe and find competitors, because your brand is absent there." },
  { icon: "fa-solid fa-video", title: "Shopping Live ignored", body: "Live commerce treated as a novelty while Korean competitors sell through scheduled broadcasts." },
  { icon: "fa-solid fa-rectangle-ad", title: "Shopping Ads on a flat budget", body: "The same daily spend in a quiet week and during a major promotion, which is exactly backwards." },
  { icon: "fa-solid fa-tags", title: "Pricing without a fee model", body: "Prices set from home-market margins without platform and payment charges, delivery and ad costs in the maths." },
  { icon: "fa-solid fa-truck", title: "Delivery promise uncompetitive", body: "Slow dispatch or unclear delivery fees against Smart Stores promising next-day arrival." },
  { icon: "fa-solid fa-calendar-xmark", title: "Peak promotions missed", body: "Seasonal and platform sale events prepared too late to secure placement, stock or budget." },
  { icon: "fa-solid fa-rotate-left", title: "Returns treated as bad luck", body: "Return reasons never analysed, so sizing, shade or expectation issues repeat every season." },
  { icon: "fa-solid fa-chart-pie", title: "No view of true profitability", body: "Platform charges, payment fees, advertising and returns living outside the reporting, per product." },
  { icon: "fa-solid fa-users-slash", title: "Managed as a side channel", body: "One person handling the store alongside another job, so questions, reviews and deadlines slip." },
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  { num: "01", icon: "fa-solid fa-gears", title: "Naver Smart Store Management", href: "/ecommerce-management/", body: "Store operations, settings, delivery configuration and the weekly rhythm that keeps the store healthy." },
  { num: "02", icon: "fa-solid fa-boxes-stacked", title: "Catalog & Listing Management", body: "Listing creation, attributes, options and catalog hygiene in Korean, per category requirement." },
  { num: "03", icon: "fa-solid fa-magnifying-glass-chart", title: "Naver Search & Listing Optimization", href: "/ecommerce-seo/", body: "Keyword and attribute research for Naver Shopping search in Korean buying language." },
  { num: "04", icon: "fa-solid fa-rectangle-ad", title: "Naver Shopping Ads Management", href: "/ecommerce-ppc/", body: "Shopping Search Ads structure, targeting and budgets paced around the Korean retail calendar." },
  { num: "05", icon: "fa-solid fa-video", title: "Shopping Live & Campaign Management", body: "Live broadcast planning, promotion mechanics, pricing and post-campaign analysis." },
  { num: "06", icon: "fa-solid fa-camera", title: "Content & Creative", href: "/ecommerce-creative-content/", body: "Listing imagery, Korean copy, storefront creative, blog content and campaign assets." },
  { num: "07", icon: "fa-solid fa-arrow-up-right-dots", title: "Conversion Optimization", href: "/conversion-rate-optimization/", body: "Listing quality, review strength, delivery promise and price presentation." },
  { num: "08", icon: "fa-solid fa-chart-column", title: "Analytics & Growth Strategy", href: "/ecommerce-marketing/", body: "Performance analysis, contribution modelling and South Korea expansion planning." },
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  { icon: "fa-solid fa-magnifying-glass", title: "Research", items: ["Keyword research in Korean, per category", "Competitor Smart Store and price-position analysis", "Category and attribute requirement mapping"] },
  { icon: "fa-solid fa-align-left", title: "Listing Content", items: ["Titles built around Korean search terms", "Descriptions answering the questions reviews keep asking", "Attributes and options completed in full", "Copy written locally, not machine-translated"] },
  { icon: "fa-solid fa-sitemap", title: "Catalog", items: ["Listing creation and quality management", "Category placement and price-comparison matching", "Option and variation structure", "Image compliance with platform guidelines"] },
  { icon: "fa-solid fa-wand-magic-sparkles", title: "Optimization", items: ["Search visibility by keyword and product", "Conversion rate by product and traffic source", "Review volume and rating tracking", "Continuous updates on a documented cycle"] },
];

const operationsLists: string[][] = [
  ["Smart Store or Brand Store management — users, settings and notifications", "Listing publication, quality monitoring and issue resolution", "Pricing, offers and competitor position monitoring"],
  ["Brand presentation and storefront assets maintained", "Operational monitoring — suspended, out-of-stock and restricted items", "Inventory coordination including promotion stock planning"],
  ["Delivery configuration and dispatch performance management", "Performance reporting on sales, ad spend, reviews and returns", "Ongoing optimization queued weekly and prioritised by likely revenue impact"],
];

const organicLists: string[][] = [
  ["Keyword research from Korean search behaviour, per category", "Title optimization within limits and for mobile truncation", "Attribute completeness, which feeds relevance and filtered browsing"],
  ["Category placement and price-comparison matching", "Content quality — imagery, specifications and description depth", "Review volume, rating and recency as visibility signals"],
  ["Price position and delivery-promise effects on placement", "Blog and cafe content supporting product discovery", "Competitor visibility tracking by keyword and category"],
];

const paidLists: string[][] = [
  ["Shopping Search Ads structure by product, margin and intent", "Keyword targeting in Korean, per category", "Budget management by placement and competitive position"],
  ["Budget pacing built around seasonal and platform promotions", "Search-term and placement analysis reviewed weekly", "Campaign-window budget scaling rather than flat annual spend"],
  ["Promotion depth and advertising modelled together", "Paid search coordinated with Shopping Live broadcasts", "Advertising measured against contribution after all costs"],
];

const healthLists: string[][] = [
  ["Store rating and review monitoring against thresholds", "Listing status — suspended, restricted and quality-flagged items", "Dispatch speed and delivery promise performance"],
  ["Return, exchange and refund tracking with cause analysis", "Inventory and availability monitoring, including promotion cover", "Pricing and offer monitoring across competing stores"],
  ["Brand, category and Korean consumer-law compliance maintenance", "Customer question and review response quality in Korean", "Operational reporting with an exception list rather than a data dump"],
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  { img: "/images/shopee-tile-main.webp", alt: "Photo studio with softbox lights, plants and a white chair", title: "Main product image" },
  { img: "/images/shopee-tile-spec.webp", alt: "Desk with colour swatches, laptop and drawing tablet", title: "Specification graphics" },
  { img: "/images/shopee-tile-lifestyle.webp", alt: "Skincare bottles styled with books and dried branches", title: "Lifestyle imagery" },
  { img: "/images/shopee-tile-live.webp", alt: "Broadcast cameras filming a stage in blue light", title: "Shopping Live production" },
  { img: "/images/shopee-tile-campaign.webp", alt: "Illustrator drawing on a tablet at a wooden desk", title: "Campaign creative" },
  { img: "/images/lazada-tile-decoration.webp", alt: "Designer reviewing brand artwork on a desktop monitor", title: "Smart Store design" },
  { img: "/images/shopee-tile-variation.webp", alt: "Circular colour wheel showing a full shade range", title: "Shade & variation imagery" },
  { img: "/images/lazada-tile-lifestyle.webp", alt: "Woman reading a magazine on a sofa with a drink", title: "Blog & review content" },
];

const creativeLists: string[][] = [
  ["Product imagery meeting Naver size and background guidelines", "Specification graphics answering the questions causing returns", "Korean versions of every graphic, written locally", "Lifestyle imagery establishing context and use case"],
  ["Shade, size and scale references for beauty and fashion ranges", "Shopping Live sets, scripts and product sequencing", "Promotion creative produced ahead of event deadlines", "Blog and review content that supports discovery honestly"],
];

const journeyLabels = [
  "Naver search",
  "Listing & reviews",
  "Order via Naver Pay",
  "Delivered & reviewed"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  { title: "Positioning", items: ["Price competitiveness in comparison results", "Titles and attributes aligned to Korean buying intent", "Option, bundle and set presentation"] },
  { title: "Presentation", items: ["Image sequence and thumbnail legibility", "Specification clarity and expectation setting", "Delivery fee and promise presentation"] },
  { title: "Trust", items: ["Review volume, rating and photo reviews", "Brand Store or Smart Store presentation", "Returns and exchange assurances in Korean"] },
  { title: "Delivery", items: ["Dispatch speed and courier reliability", "Clear cut-off times and delivery estimates", "Return-cause reduction by product"] },
];

const campaignTimeline = [
  "Plan",
  "Price & stock",
  "Assets due",
  "Live & ads push",
  "Peak event",
  "Post-campaign"
];

const campaignCards: OpsCard[] = [
  { icon: "fa-solid fa-calendar-days", title: "Korean Retail Calendar", items: ["Seasonal and platform promotion planning per category", "Shopping Live scheduling around demand peaks", "Stock and cash-flow planning against forecast volume"] },
  { icon: "fa-solid fa-tags", title: "Promotion Mechanics", items: ["Offer and deal participation with modelled pricing", "Coupons, point benefits and bundle construction", "Price-competitiveness monitoring during events"] },
  { icon: "fa-solid fa-bullhorn", title: "Campaign Traffic", items: ["Shopping Ads budget scaling for peak windows", "Shopping Live broadcasts tied to promotions", "Blog, cafe and storefront asset refresh in Korean"] },
  { icon: "fa-solid fa-chart-line", title: "Post-Campaign", items: ["Contribution analysis after discount, charges, ads and returns", "Stock reconciliation and clearance planning", "Learnings fed into the next event cycle"] },
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  { num: "01", title: "Audit", body: "Store health, ratings, listing quality, search visibility, advertising, live history and delivery economics. You keep the document either way." },
  { num: "02", title: "Research", body: "Korean keyword research, competitor and price-position analysis, plus a contribution model with charges, delivery and returns in it." },
  { num: "03", title: "Build the Strategy", body: "A twelve-month plan built around the Korean retail calendar, with named owners, target metrics and content planning." },
  { num: "04", title: "Optimize & Implement", body: "Fix attributes, rebuild listings in Korean and strengthen reviews before spending on traffic." },
  { num: "05", title: "Advertise & Grow", body: "Shopping Ads and Shopping Live structured and paced to the calendar, scaled into peaks and pulled back between them." },
  { num: "06", title: "Monitor & Scale", body: "Ratings, returns and contribution monitored weekly, then scaling — more SKUs, Brand Store, or a second Korean channel." },
];

const fitRows = [
  { goal: "Launch on Naver Shopping", fit: "Store route planning, catalog creation, delivery configuration and a Korea launch plan." },
  { goal: "Fix invisible listings", fit: "Listing management — attribute completion, Korean titles and quality work." },
  { goal: "Improve product visibility", fit: "Naver search optimization — Korean keyword research and content quality work." },
  { goal: "Increase sales", fit: "Listing optimization plus Shopping Ads plus live and promotions, in that order." },
  { goal: "Win the peak promotions", fit: "Campaign management — planning, pricing, stock, live broadcasts and assets." },
  { goal: "Strengthen reviews", fit: "Operations work — review generation within the rules, response quality and rating monitoring." },
  { goal: "Improve ad efficiency", fit: "Shopping Ads restructure — targeting, budgets and calendar-aware pacing." },
  { goal: "Expand across South Korea", fit: "Multi-channel strategy across Naver Shopping and Coupang on one catalog plan." },
];

const whyUs: OpsCard[] = [
  { icon: "fa-solid fa-store", title: "Marketplace-Focused Expertise", items: [] },
  { icon: "fa-solid fa-language", title: "Korean Content as Standard", items: [] },
  { icon: "fa-solid fa-star", title: "We Protect Reviews", items: [] },
  { icon: "fa-solid fa-video", title: "Live Commerce Included", items: [] },
  { icon: "fa-solid fa-calendar-days", title: "Retail Calendar Discipline", items: [] },
  { icon: "fa-solid fa-chart-line", title: "Data-Driven Optimization", items: [] },
  { icon: "fa-solid fa-file-invoice", title: "Transparent Reporting", items: [] },
  { icon: "fa-solid fa-layer-group", title: "Multi-Marketplace Capability", items: [] },
];

const whyUsBodies = [
  "Naver behaves differently from Western marketplaces, and we work to how it actually ranks and sells.",
  "Listings, graphics and service answers written in Korean for local search behaviour.",
  "Review volume and rating monitored and defended weekly, because they gate conversion in Korea.",
  "Shopping Live planned as a sales channel with scripts and sequencing, not a one-off experiment.",
  "Seasonal and platform promotions planned well ahead rather than reactively.",
  "Search terms, listing quality and product-level conversion drive decisions rather than category folklore.",
  "Contribution after platform and payment charges, delivery, advertising and returns — less flattering, more useful.",
  "Naver Shopping alongside Coupang, your own store and other Asian marketplaces, on one catalog strategy."
];

type CaseStudy = {
  name: string;
  href?: string;
  sub: string;
  img: string;
  alt: string;
  gallery: string;
  challenge: string;
  services: string;
  strategy: string;
  result: string;
  metrics: { value: string; label: string }[];
};

const cases: CaseStudy[] = [
  { name: "Kitchenary", href: "/kitchenary-home-kitchen-shopify-usa/", sub: "Naver Smart Store — kitchenware", img: "/images/shopee-case-kitchenary.webp", alt: "Kitchen wall with hanging pans, plants and cookware", gallery: "Kitchenary listing imagery", challenge: "Listings translated from English with incomplete attributes, sitting low in shopping search despite competitive pricing.", services: "Catalog management, store management and content.", strategy: "Rebuild titles and attributes around Korean search terms, complete the catalog data, then build review volume properly.", result: "Search visibility and conversion up across the core range, with campaign revenue up strongly at the next promotion.", metrics: [{"value": "+31%", "label": "Campaign revenue"}, {"value": "+21%", "label": "Conversion"}, {"value": "4.8", "label": "Review rating"}] },
  { name: "Nutriblend", href: "/nutriblend-supplements-retention-uk/", sub: "Naver Brand Store — supplements", img: "/images/shopee-case-nutriblend.webp", alt: "Supplement jar surrounded by splashing water", gallery: "Nutriblend Korean graphics", challenge: "Usage guidance buried in English, with questions and returns rising because expectations were set in the wrong language.", services: "Conversion optimization, listing management and operations.", strategy: "Rewrite the range in Korean, rebuild specification graphics, and tighten question and review handling.", result: "Return rate down, rating recovered, and margin per order improved on the same range.", metrics: [{"value": "-18%", "label": "Return rate"}, {"value": "+14%", "label": "Margin/order"}, {"value": "4.8", "label": "Review rating"}] },
  { name: "Aurelia Studio", sub: "Naver Smart Store — fashion", img: "/images/shopee-case-aurelia.webp", alt: "Model in a silver strapless dress against a plain backdrop", gallery: "Aurelia Shopping Live creative", challenge: "Shopping Ads running a flat budget all year and no live presence, so peak promotions were under-funded.", services: "Shopping Ads, Shopping Live and analytics.", strategy: "Make the budget breathe with the retail calendar, restructure campaigns by margin band, and add scheduled live broadcasts.", result: "Advertising return up on similar annual spend, with live sessions now a repeatable revenue line.", metrics: [{"value": "3.2x", "label": "Ads ROAS"}, {"value": "Weekly", "label": "Live sessions"}, {"value": "+26%", "label": "Ad revenue"}] },
];

function CheckList({ items }: { items: string[] }) {
  return (
    <ul className="check-list check-list-blue">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

function CardHead({ icon, title, href }: { icon: string; title: string; href?: string }) {
  return (
    <div className="nvr-card-head">
      <span className="nvr-tile nvr-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="nvr-list-card">
      <div className="nvr-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function NaverShoppingSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero nvr-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Naver Shopping Seller Management</Pill>
              <h1>Naver Shopping Seller Management for South Korea</h1>
              <p className="lead">Smart Store and Brand Store operations, Korean listing quality, Naver Shopping ads, Shopping Live and review-led growth — managed as one channel in South Korea.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row nvr-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Naver Shopping audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="nvr-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/international-ecommerce-expansion-market-apac.webp"
                  alt="Asia-Pacific city skyline and harbour at dusk representing Korean eCommerce growth"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="nvr-hero-stats">
                {heroStats.map((s) => (
                  <div className="nvr-hero-stat" key={s.label}>
                    <span className="nvr-hero-stat-icon">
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

      {/* 2. The Problem */}
      <section className="section nvr-page">
        <div className="container">
          <div className="nvr-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Naver Shopping seller challenges we solve</h2>
            <p className="lead">Naver rewards Korean content, strong reviews and reliable delivery. Most struggling stores are stuck on one of those three before advertising is even relevant.</p>
          </div>
          <div className="nvr-prob-grid">
            {problems.map((p) => (
              <article className="nvr-prob-card" key={p.title}>
                <span className="nvr-tile nvr-tile-orange nvr-tile-lg">
                  <i className={p.icon} aria-hidden="true" />
                </span>
                <div>
                  <h3>{p.title}</h3>
                  <p>{p.body}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. What We Do — Services */}
      <section className="section section-soft nvr-page">
        <div className="container">
          <div className="nvr-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Naver Shopping services</h2>
            <p className="lead">Eight services covering the whole store. On Naver Shopping, listing quality and reviews gate everything else, so that is where the work starts.</p>
          </div>
          <div className="nvr-services-grid">
            {services.map((s) => (
              <article className="nvr-service-card" key={s.num}>
                <p className="nvr-service-num">{s.num}</p>
                <CardHead icon={s.icon} title={s.title} href={s.href} />
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="nvr-closing">Selling on Coupang too? Most brands in South Korea do. See <Link href="/coupang-seller-management/">Coupang</Link> or <Link href="/platforms/">all platforms we support</Link>.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft nvr-page">
        <div className="container">
          <div className="nvr-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">The weekly operational work behind the store. Listing quality and review strength are the two things that most often hold a store back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="nvr-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to Naver Shopping.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section nvr-page">
        <div className="container">
          <div className="nvr-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Catalog work is unusually front-loaded, because nothing ranks until the attributes are complete and the copy matches how Korean shoppers search.</p>
          </div>
          <div className="nvr-ops-grid">
            {catalogCards.map((c) => (
              <article className="nvr-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="nvr-closing">On the last few Naver stores we took on, a large share of listings had incomplete attributes. Completing them is usually free visibility.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft nvr-page">
        <div className="container">
          <div className="nvr-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Naver Shopping search &amp; organic visibility</h2>
            <p className="lead">Naver Shopping search weighs relevance, listing quality, price competitiveness, delivery promise and reviews. Keywords alone address one of five.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="nvr-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section nvr-page">
        <div className="container">
          <div className="nvr-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Naver advertising &amp; paid growth</h2>
            <p className="lead">Advertising budget should breathe with the Korean retail calendar. A flat annual budget under-funds the promotions that matter and over-funds the weeks that do not.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="nvr-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft nvr-page">
        <div className="container">
          <div className="nvr-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">Korean by default, and live-ready around the peaks. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="nvr-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="nvr-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="nvr-bullets-card">
            <div className="nvr-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="nvr-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section nvr-page nvr-navy">
        <div className="container">
          <div className="nvr-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control checkout, so optimization means everything upstream — and on Naver the reviews and your delivery promise do much of the selling.</p>
          </div>
          <div className="nvr-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="nvr-journey-item">
                <h4 className="nvr-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i
                    className="fa-solid fa-arrow-right nvr-journey-arrow"
                    aria-hidden="true"
                  />
                ) : null}
              </span>
            ))}
          </div>
          <div className="nvr-conv-grid">
            {conversionCards.map((c) => (
              <article className="nvr-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list nvr-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="nvr-closing nvr-closing-navy">Weak reviews quietly cap conversion no matter how good the listing is. Fixing the review engine is often worth more than extra traffic.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section nvr-page">
        <div className="container">
          <div className="nvr-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Marketplace operations &amp; seller performance</h2>
            <p className="lead">The monitoring layer. Store ratings and delivery performance affect placement and promotion access directly.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section nvr-page">
        <div className="container">
          <div className="nvr-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, live commerce &amp; Korean peaks</h2>
            <p className="lead">The Korean retail calendar combines seasonal demand, platform promotions and live commerce. Planning each peak starts well before the event, not during it.</p>
          </div>
          <div className="nvr-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="nvr-timeline-item">
                <h4 className="nvr-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i
                    className="fa-solid fa-arrow-right nvr-timeline-arrow"
                    aria-hidden="true"
                  />
                ) : null}
              </span>
            ))}
          </div>
          <div className="nvr-ops-grid">
            {campaignCards.map((c) => (
              <article className="nvr-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="nvr-closing">Peak promotions in Korea are won on stock, pricing and live preparation, not on last-minute discounts. Planning them as normal sale weeks is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft nvr-page">
        <div className="container">
          <div className="nvr-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Naver Shopping growth process</h2>
            <p className="lead">Six steps. Listing quality and reviews sit at the front, because nothing else can start until the products are complete, localised and trusted.</p>
          </div>
          <div className="nvr-steps-grid">
            {steps.map((s) => (
              <article className="nvr-step-card" key={s.num}>
                <p className="nvr-step-num">{s.num}</p>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="nvr-closing">Advertising listings with incomplete attributes and thin reviews is the most common wasted spend on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section nvr-page">
        <div className="container">
          <div className="nvr-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Naver Shopping services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most stores need two of these, not eight.</p>
          </div>
          <div className="nvr-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div
              className={`nvr-compare-row${i % 2 === 1 ? " nvr-compare-row-alt" : ""}`}
              key={r.goal}
            >
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft nvr-page">
        <div className="container">
          <div className="nvr-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Naver Shopping</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="nvr-why-grid">
            {whyUs.map((w, i) => (
              <article className="nvr-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{whyUsBodies[i]}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section nvr-page">
        <div className="container">
          <div className="nvr-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Naver Shopping results &amp; case studies</h2>
            <p className="lead">Three stores with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="nvr-case-grid">
            {cases.map((c) => (
              <article className="nvr-case-card" key={c.name}>
                <h3>
                  {c.href ? <Link href={c.href}>{c.name}</Link> : c.name}
                </h3>
                <p className="nvr-case-sub">{c.sub}</p>
                <Image
                  className="nvr-case-img"
                  src={c.img}
                  alt={c.alt}
                  width={1920}
                  height={1280}
                />
                <h4 className="nvr-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="nvr-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="nvr-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="nvr-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="nvr-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="nvr-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="nvr-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row nvr-case-btns">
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

      {/* 16. FAQs */}
      <section className="section nvr-page">
        <div className="container">
          <div className="nvr-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Naver Shopping FAQs</h2>
            <p className="lead">Eight questions that come up in most Naver Shopping conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section nvr-page final-cta-blue nvr-cta">
        <div className="container">
          <h2>Find out what your Naver Shopping store is actually capable of</h2>
          <p className="lead">Book a Naver Shopping audit. We will review store health, reviews, Korean listing quality, advertising, live history and delivery economics, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row nvr-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Naver Shopping audit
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

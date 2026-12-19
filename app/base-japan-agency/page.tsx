import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "BASE Agency Japan | Japanese Storefront Growth",
  description: "BASE (thebase.in) agency for Japan: Japanese store setup, local payments and shipping, SEO, social and retention, with honest SME platform-limit advice.",
  alternates: { canonical: "https://dazzlecommerce.com/base-japan-agency/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/base-japan-agency/",
    siteName: "Dazzle Commerce",
    title: "BASE Agency Japan | Japanese Storefront Growth",
    description: "BASE (thebase.in) agency for Japan: Japanese store setup, local payments and shipping, SEO, social and retention, with honest SME platform-limit advice.",
  },
  twitter: {
    card: "summary_large_image",
    title: "BASE Agency Japan | Japanese Storefront Growth",
    description: "BASE (thebase.in) agency for Japan: Japanese store setup, local payments and shipping, SEO, social and retention, with honest SME platform-limit advice.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  { q: "What is BASE?", a: "A Japanese hosted storefront service (thebase.in) aimed at small brands, creators, shops and individuals who want an online store without commissioning a website — templates, built-in payment handling, apps and extensions, and tools for selling physical and, where supported, digital goods. It is a storefront, not a marketplace with its own guaranteed demand, so your audience still has to come from somewhere." },
  { q: "How much does BASE cost?", a: "It is generally positioned as free to start, with costs arising mainly through transaction and payment-related fees on sales, optional paid plans or apps where offered, a custom domain, and your own shipping and packaging. Exact fee structures, plan names and what is included change over time, so we check the current terms and model your real cost per order rather than quoting figures here that may age badly." },
  { q: "Which payment methods can Japanese shoppers use?", a: "BASE’s built-in payment handling is designed for Japanese buying habits and has generally covered methods such as credit cards and other local options where available — the precise list, eligibility and settlement timing depend on current terms and your account. We confirm what your store can actually offer, then present it clearly, because payment choice is a conversion issue in Japan, not a settings page." },
  { q: "How does shipping work in Japan?", a: "Usually through Japanese carriers and postal services, with rates that depend on size, weight and destination, plus the delivery speed and tracking shoppers in Japan take for granted. We configure shipping rules, free-shipping thresholds and dispatch promises around your actual products and packing, and we write the delivery and returns pages in Japanese before launch, not after the first complaint." },
  { q: "Is BASE only in Japanese?", a: "Effectively, yes — the admin, support, documentation and your shoppers. That means Japanese-speaking operation and copy, correct legal and commercial notices for selling in Japan, and product pages with the detail, measurements and care information local shoppers expect. A machine-translated store will look exactly like one." },
  { q: "BASE, Shopify, or a Japanese marketplace?", a: "Different stages and jobs. BASE suits starting and running a focused Japanese store with low technical overhead; Rakuten, Amazon Japan and similar marketplaces rent demand at marketplace cost and rules; Shopify and larger Japanese platforms offer more customisation, integrations and international selling as you grow. We will tell you which stage you are actually at." },
  { q: "What are the honest limits?", a: "Template and checkout customisation limits, a smaller app and integration ecosystem than global platforms, SEO and content flexibility that suits a focused catalog better than a large one, international selling that needs careful checking, and reporting or B2B needs you may outgrow. For many small brands those limits are a fair trade for simplicity; the mistake is not knowing where they are." },
  { q: "Can you migrate us later, and who owns everything?", a: "Yes — migrations are scoped with URL mapping where possible, product and customer data checks, payment and shipping re-setup and a rankings and audience plan. The store, domain, social accounts and customer relationships should be registered to you, subject to platform terms; we work under our own logins and document the setup." },
];

const heroStats = [
  { icon: "fa-solid fa-language", value: "日本語", label: "Japanese-language store" },
  { icon: "fa-solid fa-store", value: "SME", label: "Small brands & creators" },
  { icon: "fa-solid fa-credit-card", value: "Local", label: "Japanese payments" },
  { icon: "fa-solid fa-cloud", value: "SaaS", label: "No hosting to run" },
];

const heroChecks = [
  "Japanese product pages, legal notices and customer messages written the way shoppers in Japan expect to read them",
  "Payments and delivery configured around Japanese habits, with fees and shipping understood before you price",
  "Social audience and store run as one funnel, plus an honest view of the ceiling if the brand grows",
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  { icon: "fa-solid fa-store", title: "Store without an audience", body: "A tidy BASE shop nobody visits, because a storefront is not a marketplace and brings no demand by itself." },
  { icon: "fa-solid fa-language", title: "Machine-translated Japanese", body: "Product pages and notices that read as foreign, in a market that notices detail and politeness." },
  { icon: "fa-solid fa-credit-card", title: "Fees found after pricing", body: "Transaction, payment and shipping costs understood only once the first payouts arrive." },
  { icon: "fa-solid fa-truck-fast", title: "Shipping rules that lose money", body: "Flat rates across sizes and regions, or delivery promises the packing table cannot keep." },
  { icon: "fa-brands fa-instagram", title: "Social and store disconnected", body: "Followers on Instagram or X who are never given a clear, repeated route to buy." },
  { icon: "fa-solid fa-camera", title: "Photos that undersell the work", body: "Small, dark or inconsistent images for products whose whole appeal is craft and detail." },
  { icon: "fa-solid fa-file-lines", title: "Notices left incomplete", body: "Commercial, delivery, returns and contact information treated as fine print instead of trust." },
  { icon: "fa-solid fa-mobile-screen", title: "Desktop-first pages", body: "Templates checked on a monitor for shoppers who will arrive from social, on a phone." },
  { icon: "fa-solid fa-magnifying-glass", title: "Invisible in Japanese search", body: "No category or product content in the words shoppers actually search in." },
  { icon: "fa-solid fa-rotate-right", title: "One-and-done customers", body: "A launch or event spike, then silence. No list, no lifecycle, no reason to return." },
  { icon: "fa-solid fa-boxes-stacked", title: "Stock kept in someone’s head", body: "Store, events, wholesale and the shelf disagreeing into overselling and apologies." },
  { icon: "fa-solid fa-chart-column", title: "Likes, not revenue", body: "Follower counts reported while conversion, repeat rate and cost per order go unmeasured." },
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  { num: "01", icon: "fa-solid fa-gears", title: "BASE Management", href: "/ecommerce-management/", body: "Day-to-day store, catalog, merchandising and campaign management in Japanese, on a documented weekly rhythm." },
  { num: "02", icon: "fa-solid fa-bullhorn", title: "BASE Marketing", href: "/ecommerce-marketing/", body: "Social, content, search and email growth planned as one funnel into a store you own." },
  { num: "03", icon: "fa-solid fa-magnifying-glass-chart", title: "BASE SEO", href: "/ecommerce-seo/", body: "Product and category optimization in Japanese, within honest template limits, plus the content around the store." },
  { num: "04", icon: "fa-solid fa-rectangle-ad", title: "PPC & Paid Advertising", href: "/ecommerce-ppc/", body: "Meta, Google and Japanese social advertising sized to a small brand’s margins, not a marketplace budget." },
  { num: "05", icon: "fa-solid fa-arrow-up-right-dots", title: "BASE CRO", href: "/conversion-rate-optimization/", body: "Product pages, shipping and payment messaging, cart and checkout-path optimization, tested rather than assumed." },
  { num: "06", icon: "fa-solid fa-envelope-open-text", title: "Email & Retention", href: "/email-retention-marketing/", body: "Email, LINE-aware and social retention in Japanese, so the second order does not depend on another viral post." },
  { num: "07", icon: "fa-solid fa-code", title: "BASE Development", href: "/ecommerce-development/", body: "Template, app, domain and integration work within BASE limits — and a clear plan for the day you outgrow them." },
  { num: "08", icon: "fa-solid fa-camera", title: "Creative & Content", href: "/ecommerce-creative-content/", body: "Product photography direction, Japanese copy and social content that shows the craft behind the price." },
];

type OpsCard = { icon: string; title: string; img: string; alt: string; items: string[] };

const opsCards: OpsCard[] = [
  { icon: "fa-solid fa-box-open", title: "Products & Catalog", img: "/images/ecommerce-creative-content-product-images.webp", alt: "A product styling set with studio lighting", items: ["Japanese product, variant, size and care information", "Categories and collections kept to a defined structure", "Limited, seasonal and event collections merchandised", "Photography and image quality checks"] },
  { icon: "fa-solid fa-sliders", title: "Store Operations", img: "/images/dub-commerce-payment.webp", alt: "Customer making a contactless card payment on a terminal", items: ["Payment options and fee awareness in every price", "Coupons, free-shipping thresholds and campaign rules", "Legal, delivery, returns and contact pages in Japanese"] },
  { icon: "fa-solid fa-boxes-stacked", title: "Orders & Shipping", img: "/images/fsh-returns.webp", alt: "Folded clothing packed into a box ready for delivery or return", items: ["Order and dispatch status monitored on a set rhythm", "Japanese carrier, rate and delivery-promise configuration", "Returns, exchanges and customer messages reviewed"] },
  { icon: "fa-solid fa-chart-column", title: "Reporting", img: "/images/ecommerce-growth-assessment-analyst.webp", alt: "Analyst reviewing eCommerce performance charts on a tablet", items: ["Sales by product, collection, channel and campaign", "Conversion, average order value and repeat rate", "Cost per order after fees, shipping and packaging"] },
];

type Lane = { labels: string[]; title: string; body: string; img: string; alt: string };

const lanes: Lane[] = [
  { labels: ["Social", "Content", "Search", "Events"], title: "Traffic", img: "/images/ecommerce-creative-content-social-graphics.webp", alt: "A laptop, phone and payment card together", body: "Demand from Instagram, X, content, events and Japanese search, given a clear and repeated route into a store you own." },
  { labels: ["CRO", "Product pages", "Trust"], title: "Conversion", img: "/images/ecommerce-development-kitchenary-mobile.webp", alt: "Smartphone showing a fast mobile kitchenware product page", body: "Detail, measurements, delivery and payment clarity in proper Japanese, on pages built for a phone arriving from social." },
  { labels: ["Email", "LINE-aware", "Community"], title: "Repeat Revenue", img: "/images/dub-insight-retention.webp", alt: "Customer opening a delivered order at home", body: "Second orders won through lists, seasonal releases and community, instead of hoping the next post travels as far as the last." },
];

const buildItemsA = [
  "New BASE store setup — account, template, domain, payments, shipping and Japanese notices",
  "Catalog and product-page templates with measurements, care and delivery detail built in",
  "Fee and shipping model per product, so prices are set with the real cost per order in view",
  "Social shop and content connections, so followers have one obvious route to buy",
  "Platform-fit assessment — BASE now, and what would trigger a move later",
];

const buildItemsB = [
  "BASE apps and extensions selected where they genuinely help, not by the bundle",
  "Shipping, tracking and returns configuration around Japanese carriers and your packing",
  "Email, analytics and advertising tracking setup within platform limits",
  "Performance and image-weight discipline for mobile shoppers from social",
  "Migration planning to a larger platform when catalog, B2B or international selling demands it",
];

const journeyLabels = ["Social", "Store", "Product", "Cart", "Payment", "Delivery"];

const conversionCards: { title: string; items: string[] }[] = [
  { title: "Discovery", items: ["Social, search and event entry points", "Categories in the words shoppers use", "Seasonal and limited collections that are easy to find"] },
  { title: "Product", items: ["Measurements, materials, care and honest photography", "Price, shipping and dispatch timing up front", "Trust elements — maker story, notices, contact routes"] },
  { title: "Mobile & Cart", items: ["Phone-first pages for social traffic", "Free-shipping thresholds and set or bundle behaviour", "Cross-sells that do not interrupt the flow"] },
  { title: "Payment & Testing", items: ["Japanese payment options presented clearly", "Small, honest tests with a stated hypothesis", "Changes documented, so a small team can keep them"] },
];

type StackCard = { icon: string; title: string; items: string[] };

const stackCards: StackCard[] = [
  { icon: "fa-solid fa-bullhorn", title: "Marketing", items: ["Email and messaging", "Social and creator tools", "Coupons and seasonal campaigns"] },
  { icon: "fa-solid fa-chart-simple", title: "Analytics", items: ["Store and social analytics", "Simple dashboards a small team reads", "Campaign and event attribution"] },
  { icon: "fa-solid fa-truck-fast", title: "Operations", items: ["Inventory basics that stay accurate", "Japanese carriers and tracking", "Packing and dispatch routines"] },
  { icon: "fa-solid fa-headset", title: "Customer Experience", items: ["Japanese customer messages", "Recommendations and merchandising", "Returns and exchanges"] },
  { icon: "fa-solid fa-database", title: "Business Systems", items: ["Customer list and CRM basics", "Accounting and payout reconciliation", "Wholesale and event records"] },
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  { num: "01", title: "Audit", body: "Store, catalog, fees, shipping, social audience, content and platform fit. You keep the document either way." },
  { num: "02", title: "Identify Growth Opportunities", body: "Everything the audit found, sized by likely impact and the hours a small team actually has." },
  { num: "03", title: "Build the Strategy", body: "A twelve-month plan with a detailed first ninety days, Japanese seasonal dates and named owners." },
  { num: "04", title: "Implement", body: "Weekly delivery against a shared board, with Japanese copy checked before it touches the live store." },
  { num: "05", title: "Measure & Optimize", body: "Monthly reporting on revenue, conversion, repeat rate and cost per order, plus what changes next." },
  { num: "06", title: "Scale", body: "More of what proved out, new collections and channels — or a planned migration when the ceiling is real." },
];

const fitRows: { goal: string; fit: string }[] = [
  { goal: "Start selling in Japan", fit: "A proper Japanese store without building a website — payments, shipping, notices and catalog done first." },
  { goal: "Turn followers into buyers", fit: "Social and store run as one funnel, with releases and content planned around buying moments." },
  { goal: "Grow organic sales", fit: "Japanese product and category content, plus the guides and stories around the store." },
  { goal: "Generate sales quickly", fit: "Small, margin-aware advertising and seasonal campaigns, not marketplace-scale spend." },
  { goal: "Improve conversion rate", fit: "Product detail, shipping and payment clarity, and phone-first pages." },
  { goal: "Increase repeat purchases", fit: "Lists, seasonal releases and lifecycle messages in Japanese." },
  { goal: "Understand your real margins", fit: "Fees, shipping and packaging modelled per product and per order." },
  { goal: "Know when to move up", fit: "An honest ceiling review — stay on BASE, or migrate before limits cost more than simplicity saves." },
];

const whyUs: StackCard[] = [
  { icon: "fa-solid fa-store", title: "eCommerce-First Expertise", items: [] },
  { icon: "fa-solid fa-layer-group", title: "Management + Marketing + Technology", items: [] },
  { icon: "fa-solid fa-language", title: "Japanese Detail, Not Translation", items: [] },
  { icon: "fa-solid fa-sack-dollar", title: "Revenue-Focused Optimization", items: [] },
  { icon: "fa-solid fa-chart-line", title: "Data-Driven Decisions", items: [] },
  { icon: "fa-solid fa-people-group", title: "Integrated Specialist Team", items: [] },
  { icon: "fa-solid fa-scale-balanced", title: "Honest Platform Advice", items: [] },
  { icon: "fa-solid fa-file-invoice", title: "Transparent Reporting", items: [] },
];

const whyUsBodies = [
  "We are not a web shop that also does stores. Every client sells products online, so the pattern library is specific to commerce.",
  "For a small brand these are one job. Here they sit in one team, so the shipping fix and the release campaign happen together.",
  "Notices, measurements, delivery expectations, seasonal dates and tone — the details a translated store misses are the work.",
  "Contribution after fees, shipping, packaging and ad spend — not likes and followers. Less flattering, more useful.",
  "Simple, agreed measurement a small team can actually read, reconciled before anyone argues about performance.",
  "Japanese-speaking operation and specialists per discipline, coordinated by one account lead who owns the number.",
  "If Shopify, Rakuten or a larger Japanese platform fits your stage better, we will say so instead of selling this page.",
  "You own the store, domain and audience. Reporting shows what we did, what it cost and what moved — including failures.",
];

type CaseStudy = {
  name: string; sub: string; img: string; alt: string; challenge: string;
  services: string; strategy: string; execution: string; result: string;
  metrics: { value: string; label: string }[];
};

const cases: CaseStudy[] = [
  {
    name: "Small Skincare Brand",
    sub: "BASE — beauty, Japan",
    img: "/images/case-studies-sabaa-beauty.webp",
    alt: "Skincare dropper bottles and a cream jar with wooden lids on marble",
    challenge: "A loyal social following, but a store with thin product detail and shipping costs discovered late.",
    services: "Store management, Japanese copy and retention.",
    strategy: "Make the store as trustworthy as the maker — ingredients, use, delivery and payment clarity, then a list.",
    execution: "Product-page rebuild in Japanese, shipping and threshold configuration, seasonal release and email rhythm.",
    result: "Followers began buying on a schedule the brand controls, not only when a post travelled.",
    metrics: [
      { value: "日本語", label: "Product detail" },
      { value: "Shipping", label: "Clear up front" },
      { value: "List", label: "Repeat buyers" },
    ],
  },
  {
    name: "Creator-Led Goods Shop",
    sub: "BASE — creator merchandise, Japan",
    img: "/images/aus-ind-sports.webp",
    alt: "A group training together in a gym",
    challenge: "Event spikes that sold out some items and stranded others, with stock kept across spreadsheets and memory.",
    services: "Operations, collections and campaign planning.",
    strategy: "Plan releases like retail, not announcements — quantities, windows, waiting lists and honest dispatch dates.",
    execution: "Inventory routine, limited-collection structure, dispatch promises and customer-message templates in Japanese.",
    result: "Releases became calmer for the team and clearer for buyers, with fewer apologies after each drop.",
    metrics: [
      { value: "Releases", label: "Planned" },
      { value: "Stock", label: "Accurate" },
      { value: "Dispatch", label: "Promised honestly" },
    ],
  },
  {
    name: "Craft and Gift Studio",
    sub: "BASE — craft, Japan",
    img: "/images/ecommerce-creative-content-harvest-table.webp",
    alt: "Cardboard gift boxes with folded tissue paper on a table",
    challenge: "Beautiful work undersold by dark photos, incomplete notices and prices set before fees and shipping were modelled.",
    services: "Creative, pricing model and CRO.",
    strategy: "Show the craft, state the details, and price with the real cost per order in view.",
    execution: "Photography direction, Japanese notices and product detail, fee and shipping model, gift and seasonal sets.",
    result: "A store that looks like the work deserves, with margins the studio can finally see.",
    metrics: [
      { value: "Craft", label: "Shown properly" },
      { value: "Fees", label: "Modelled" },
      { value: "Gifts", label: "Seasonal sets" },
    ],
  },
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
    <div className="bsj-card-head">
      <span className="bsj-tile bsj-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

export default function BaseJapanAgencyPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero bsj-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">BASE Japan Agency</Pill>
              <h1>A BASE Agency for Small Brands and Creators Selling in Japan</h1>
              <p className="lead">Management, marketing, development and creative for BASE (thebase.in), the Japanese storefront built for small brands, creators and shops that want to start selling without building a website first. We run the Japanese store, payments, shipping and social audience properly — and say plainly when you have outgrown it.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row bsj-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a BASE audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="bsj-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/dub-journey-discover.webp"
                  alt="Shopper holding a smartphone while browsing online"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="bsj-hero-stats">
                {heroStats.map((s) => (
                  <div className="bsj-hero-stat" key={s.label}>
                    <span className="bsj-hero-stat-icon">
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
      <section className="section bsj-page">
        <div className="container">
          <div className="bsj-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>BASE challenges we solve</h2>
            <p className="lead">BASE removes the website project, not the business. Audience, Japanese detail, fees, shipping and repeat buyers are still yours to build — and most problems we inherit are those treated as afterthoughts.</p>
          </div>
          <div className="bsj-prob-grid">
            {problems.map((p) => (
              <article className="bsj-prob-card" key={p.title}>
                <span className="bsj-tile bsj-tile-orange bsj-tile-lg">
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
      <section className="section section-soft bsj-page">
        <div className="container">
          <div className="bsj-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our BASE services</h2>
            <p className="lead">Eight services across the whole operation, sized for a small brand. Each links to the specialist page where the method lives — this page is about how they behave on BASE in Japan.</p>
          </div>
          <div className="bsj-services-grid">
            {services.map((s) => (
              <article className="bsj-service-card" key={s.num}>
                <p className="bsj-service-num">{s.num}</p>
                <CardHead icon={s.icon} title={s.title} href={s.href} />
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="bsj-closing">
            Not sure where the money is leaking, or whether BASE still fits your stage? Start with a{" "}
            <Link href="/contact/">BASE audit</Link>. Package detail is on the <Link href="/pricing/">pricing page</Link>.
          </p>
        </div>
      </section>

      {/* 4. Operations — Store Management */}
      <section className="section section-soft bsj-page">
        <div className="container">
          <div className="bsj-head">
            <Pill icon="fa-solid fa-compass" center>
              Operations
            </Pill>
            <h2>BASE store management</h2>
            <p className="lead">Everything that has to happen every week, in Japanese, whether or not the maker has time for it. Documented, scheduled and visible to you on a shared board.</p>
          </div>
          <div className="bsj-ops-grid">
            {opsCards.map((c) => (
              <article className="bsj-ops-card" key={c.title}>
                <Image
                  className="bsj-card-img"
                  src={c.img}
                  alt={c.alt}
                  width={960}
                  height={640}
                />
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="bsj-closing">
            Same operating model as our{" "}
            <Link href="/ecommerce-management/">eCommerce management</Link> service, tuned to the way BASE stores, Japanese payments and local shipping actually behave.
          </p>
        </div>
      </section>

      {/* 5. Growth Model */}
      <section className="section bsj-page">
        <div className="container">
          <div className="bsj-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center>
              Growth Model
            </Pill>
            <h2>BASE marketing &amp; growth</h2>
            <p className="lead">Three lanes, three outcomes. A BASE store converts the audience you bring it; the growth model is social and content in, repeat revenue out.</p>
          </div>
          <div className="bsj-lanes-grid">
            {lanes.map((lane) => (
              <article className="bsj-lane-card" key={lane.title}>
                <Image
                  className="bsj-lane-img"
                  src={lane.img}
                  alt={lane.alt}
                  width={960}
                  height={640}
                />
                <div className="bsj-lane-labels">
                  {lane.labels.map((label, i) => (
                    <span key={label} className="bsj-lane-label-item">
                      <h4 className="bsj-lane-chip">{label}</h4>
                      {i < lane.labels.length - 1 ? (
                        <i
                          className="fa-solid fa-arrow-right bsj-lane-arrow"
                          aria-hidden="true"
                        />
                      ) : null}
                    </span>
                  ))}
                </div>
                <i className="fa-solid fa-arrow-down bsj-lane-down" aria-hidden="true" />
                <h3>{lane.title}</h3>
                <p>{lane.body}</p>
              </article>
            ))}
          </div>
          <p className="bsj-closing">
            Detail on each lane lives on{" "}
            <Link href="/ecommerce-marketing/">eCommerce marketing</Link>,{" "}
            <Link href="/conversion-rate-optimization/">CRO</Link> and{" "}
            <Link href="/email-retention-marketing/">email &amp; retention</Link>.
          </p>
        </div>
      </section>

      {/* 6. Build — Development */}
      <section className="section section-soft bsj-page">
        <div className="container">
          <div className="bsj-head">
            <Pill icon="fa-solid fa-code" center>
              Build
            </Pill>
            <h2>BASE development &amp; technology</h2>
            <p className="lead">Hosted templates and apps, so the work is configuration, content, integrations and discipline within clear limits — with the ceiling named before you hit it.</p>
          </div>
          <Image
            className="bsj-build-img"
            src="/images/ecommerce-web-design-hero.webp"
            alt="Two people reviewing a design on a desktop screen"
            width={1920}
            height={960}
          />
          <p className="bsj-build-intro">Ten areas we work in on BASE. Payments, shipping and Japanese product detail are where most engagements start, because that is where trust and margin quietly accumulate.</p>
          <div className="bsj-build-grid">
            <CheckList items={buildItemsA} />
            <CheckList items={buildItemsB} />
          </div>
          <p className="bsj-closing">
            The full engineering process, stack and QA approach sits on our{" "}
            <Link href="/ecommerce-development/">eCommerce development &amp; technology</Link>{" "}
            page.
          </p>
        </div>
      </section>

      {/* 7. Conversion — CRO & Customer Experience */}
      <section className="section bsj-page bsj-navy">
        <div className="container">
          <div className="bsj-head">
            <Pill icon="fa-solid fa-user-group" center tone="dark">
              Conversion
            </Pill>
            <h2>BASE CRO &amp; customer experience</h2>
            <p className="lead">Every step leaks, and in Japan it leaks on detail: measurements, delivery timing, notices and tone. We measure which step leaks most before changing anything.</p>
          </div>
          <div className="bsj-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="bsj-journey-item">
                <h4 className="bsj-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i
                    className="fa-solid fa-arrow-right bsj-journey-arrow"
                    aria-hidden="true"
                  />
                ) : null}
              </span>
            ))}
          </div>
          <div className="bsj-conv-grid">
            {conversionCards.map((c) => (
              <article className="bsj-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list bsj-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="bsj-closing bsj-closing-navy">
            Templates and the hosted checkout limit what can be customised, which makes product detail, shipping clarity and photography matter more. We change those against evidence, using the method on the{" "}
            <Link href="/conversion-rate-optimization/">CRO page</Link>.
          </p>
        </div>
      </section>

      {/* 8. Stack — Apps & Integrations */}
      <section className="section bsj-page">
        <div className="container">
          <div className="bsj-head">
            <Pill icon="fa-solid fa-screwdriver-wrench" center>
              Stack
            </Pill>
            <h2>BASE apps &amp; integrations</h2>
            <p className="lead">We are vendor-neutral and small-team realistic. Each app or tool has to earn its cost and its upkeep, or it goes.</p>
          </div>
          <div className="bsj-stack-grid">
            {stackCards.map((c) => (
              <article className="bsj-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="bsj-closing">Every engagement starts with an app and cost audit: fees, apps, shipping, social connections and marketing tools checked for overlap, cost and upkeep a small team can sustain.</p>
        </div>
      </section>

      {/* 9. How It Works — Process */}
      <section className="section section-soft bsj-page">
        <div className="container">
          <div className="bsj-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our BASE growth process</h2>
            <p className="lead">Six steps. Here the audit covers fees, shipping and platform fit as well as marketing, because a small brand’s margin can hide in any of them.</p>
          </div>
          <div className="bsj-steps-grid">
            {steps.map((s) => (
              <article className="bsj-step-card" key={s.num}>
                <p className="bsj-step-num">{s.num}</p>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="bsj-closing">The audit covers store, channels, paid media, CRO, retention and technology together, because on BASE the constraint is as often operational as it is traffic.</p>
        </div>
      </section>

      {/* 10. Fit — Services by Business Goal */}
      <section className="section bsj-page">
        <div className="container">
          <div className="bsj-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Fit
            </Pill>
            <h2>BASE services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter — one collection sold properly usually beats a bigger catalog launched thinly.</p>
          </div>
          <div className="bsj-compare-head">
            <h4>Your goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div
              className={`bsj-compare-row${i % 2 === 1 ? " bsj-compare-row-alt" : ""}`}
              key={r.goal}
            >
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 11. Why Us */}
      <section className="section section-soft bsj-page">
        <div className="container">
          <div className="bsj-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us as your BASE agency</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="bsj-why-grid">
            {whyUs.map((w, i) => (
              <article className="bsj-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{whyUsBodies[i]}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 12. Proof — Results / Case Studies */}
      <section className="section bsj-page">
        <div className="container">
          <div className="bsj-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>BASE results &amp; case studies</h2>
            <p className="lead">Three engagement patterns from small Japanese stores, with the baseline, the work and the outcome stated qualitatively. Full write-ups on the case studies page.</p>
          </div>
          <div className="bsj-case-grid">
            {cases.map((c) => (
              <article className="bsj-case-card" key={c.name}>
                <Image
                  className="bsj-case-img"
                  src={c.img}
                  alt={c.alt}
                  width={960}
                  height={640}
                />
                <h3>{c.name}</h3>
                <p className="bsj-case-sub">{c.sub}</p>
                <div>
                  <p className="bsj-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="bsj-case-label">SERVICES USED</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="bsj-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="bsj-case-label">EXECUTION</p>
                  <p>{c.execution}</p>
                </div>
                <div>
                  <p className="bsj-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="bsj-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="bsj-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row bsj-case-btns">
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

      {/* 13. FAQs */}
      <section className="section bsj-page">
        <div className="container">
          <div className="bsj-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>BASE FAQs</h2>
            <p className="lead">
              Eight questions that come up in most BASE conversations, including when to move to a larger platform. More on{" "}
              <Link href="/faqs/">our full FAQ page</Link>.
            </p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 14. Final CTA */}
      <section className="section bsj-page final-cta-blue bsj-cta">
        <div className="container">
          <h2>Find out what your Japanese store could be doing</h2>
          <p className="lead">Book a BASE audit. We will review the store, Japanese copy, fees, shipping, social funnel, conversion, retention and platform fit, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row bsj-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a BASE audit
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

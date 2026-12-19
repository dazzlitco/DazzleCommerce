import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "MakeShop Agency | makeshop byGMO Store Management Japan",
  description: "MakeShop agency for makeshop byGMO in Japan: store build and management, Japanese SEO, Rakuten and Amazon operations, CRO and retention, with honest plan advice.",
  alternates: { canonical: "https://dazzlecommerce.com/makeshop-agency/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article", locale: "en_US", url: "https://dazzlecommerce.com/makeshop-agency/", siteName: "Dazzle Commerce",
    title: "MakeShop Agency | makeshop byGMO Store Management Japan", description: "MakeShop agency for makeshop byGMO in Japan: store build and management, Japanese SEO, Rakuten and Amazon operations, CRO and retention, with honest plan advice.",
  },
  twitter: {
    card: "summary_large_image", title: "MakeShop Agency | makeshop byGMO Store Management Japan", description: "MakeShop agency for makeshop byGMO in Japan: store build and management, Japanese SEO, Rakuten and Amazon operations, CRO and retention, with honest plan advice.",
  },
  other: { "twitter:label1": "Time to read", "twitter:data1": "Less than a minute" },
};

const faqs: Faq[] = [
  { q: "What is MakeShop, and how is it different from STORES or BASE?", a: "makeshop byGMO is a long-established Japanese ASP eCommerce platform for businesses that need more than a quick net shop: deeper product and order management, HTML and CSS customization, B2B and cross-border options, marketing functions and connections to Japanese payment, logistics and marketplace operations. STORES and BASE are faster and simpler; MakeShop is usually the conversation when catalog, operations or design control start to matter." },
  { q: "How much does MakeShop cost in general?", a: "Generally a monthly subscription by plan, with setup or option fees for functions and integrations, payment processing fees, and design or development work. MakeShop has generally positioned its plans without a platform sales commission, which changes the maths at volume — but plan names, included functions and fees change, so we price the current published plan plus payments, options and integrations before recommending it." },
  { q: "Do we need a Japanese company and Japanese-language operation?", a: "In practice, plan for both. The admin, manuals, support, contracts and payment screening are Japanese-first, and payment providers generally require a Japan-based business, representative details and a Japanese bank account. Overseas brands normally enter through a Japanese subsidiary, branch or contracted local partner. We verify eligibility and screening documents first, and never use nominee accounts." },
  { q: "Which payments should a MakeShop store offer?", a: "Cards plus, where screening and plan allow, convenience-store payment, bank transfer, carrier billing, deferred payment and Japanese wallets or ID payments relevant to your audience. GMO group payment services are a common route, not the only question: fees, settlement, fraud screening, refunds and unpaid orders decide the mix." },
  { q: "Can MakeShop run alongside Rakuten, Amazon Japan and Yahoo! Shopping?", a: "Yes, and that is often the point. Product, stock and order operations can be connected through MakeShop functions or external mall-management systems, with channel-specific prices, points, campaigns and copy. We design the master-data rules first, because syncing bad product data faster only creates errors in four places." },
  { q: "What are MakeShop’s honest limits?", a: "It is still hosted software: checkout and core logic have boundaries, the global app ecosystem is far smaller than Shopify’s, advanced content and international storefronts can need workarounds, and some functions sit in paid options or partner systems. For a Japan-focused store those limits are often worth the local depth. For a global multi-country brand, Shopify may be cleaner." },
  { q: "Can you migrate us to or from MakeShop?", a: "Both directions — from STORES, BASE, Color Me, EC-CUBE, WooCommerce or a custom build, and onward if strategy changes. Products, members where consent and law allow, order history needs, URLs and redirects, payment screening, points, coupons, tax and carrier rules are scoped before the move." },
  { q: "Who owns the store and customer data?", a: "Your business does, subject to your MakeShop contract and Japanese privacy law. Domain, catalog, customer data, analytics and ad accounts stay in your name; we work under granted access and leave documentation behind." },
];

const heroStats = [
  { icon: "fa-solid fa-language", value: "JP", label: "Japanese ASP platform" },
  { icon: "fa-solid fa-code", value: "HTML/CSS", label: "Real design control" },
  { icon: "fa-solid fa-store", value: "Malls", label: "Rakuten & Amazon ops" },
  { icon: "fa-solid fa-credit-card", value: "GMO", label: "Japanese payments" },
];

const heroChecks = [
  "Eligibility and payment screening checked before build — Japanese entity or partner, bank, representative and legal display",
  "Own store and Japanese malls run on one product and stock truth, with channel-specific prices and campaigns",
  "Subscription, options and payment fees modelled together, including the value of no platform sales commission where it applies",
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  { icon: "fa-solid fa-layer-group", title: "Outgrown a simple shop", body: "Catalog, members, points and orders squeezed into a platform built for a much smaller business." },
  { icon: "fa-solid fa-boxes-stacked", title: "Four versions of stock", body: "MakeShop, Rakuten, Amazon and Yahoo! each promising the same last unit." },
  { icon: "fa-solid fa-language", title: "Foreign store, Japanese market", body: "Translated copy, unclear tax-included pricing and delivery terms domestic shoppers do not trust." },
  { icon: "fa-solid fa-credit-card", title: "Payment mix by default", body: "Cards only, or every method switched on with no view of fees, fraud and unpaid orders." },
  { icon: "fa-solid fa-code", title: "Customization without discipline", body: "Years of HTML and CSS edits nobody documented, slowing every campaign change." },
  { icon: "fa-solid fa-magnifying-glass", title: "Category pages that do not rank", body: "Product lists with no Japanese search intent, buying guidance or internal linking." },
  { icon: "fa-solid fa-tags", title: "Points and coupons leaking margin", body: "Promotions stacked across own store and malls with no contribution view." },
  { icon: "fa-solid fa-truck-fast", title: "Delivery rules too simple", body: "Cool delivery, remote islands, date selection and gift shipping handled by apology email." },
  { icon: "fa-solid fa-users", title: "Members, but no retention", body: "A large member file and no lifecycle, replenishment or win-back programme in Japanese." },
  { icon: "fa-solid fa-mobile-screen", title: "Desktop-era templates", body: "Heavy banners and dense pages for shoppers who now arrive mainly by phone." },
  { icon: "fa-solid fa-plug", title: "Options bought, not used", body: "Paid functions and integrations renewing long after the problem changed." },
  { icon: "fa-solid fa-chart-pie", title: "Channel profit unknown", body: "Sales by mall reported proudly, fees and ad costs reported somewhere else." },
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  { num: "01", icon: "fa-solid fa-gears", title: "MakeShop Management", href: "/ecommerce-management/", body: "Catalog, orders, members, campaigns and mall operations on a documented weekly rhythm in Japanese." },
  { num: "02", icon: "fa-solid fa-bullhorn", title: "MakeShop Marketing", href: "/ecommerce-marketing/", body: "Search, LINE, social and content around Japanese seasons, gifting and mall campaign calendars." },
  { num: "03", icon: "fa-solid fa-magnifying-glass-chart", title: "MakeShop SEO", href: "/ecommerce-seo/", body: "Native Japanese category, product and guide content, with technical hygiene inside ASP limits." },
  { num: "04", icon: "fa-solid fa-rectangle-ad", title: "PPC & Paid Advertising", href: "/ecommerce-ppc/", body: "Google, Yahoo! Japan, Meta and LINE campaigns, separated from Rakuten and Amazon in-mall spend." },
  { num: "05", icon: "fa-solid fa-arrow-up-right-dots", title: "MakeShop CRO", href: "/conversion-rate-optimization/", body: "Product pages, member registration, cart and payment messaging tested against Japanese buying behaviour." },
  { num: "06", icon: "fa-solid fa-envelope-open-text", title: "Email & Retention", href: "/email-retention-marketing/", body: "Email, LINE, points and member lifecycle marketing that makes the own store worth returning to." },
  { num: "07", icon: "fa-solid fa-code", title: "MakeShop Development", href: "/ecommerce-development/", body: "Theme, HTML/CSS, options and integrations — documented, versioned and tested before release." },
  { num: "08", icon: "fa-solid fa-camera", title: "Creative & Content", href: "/ecommerce-creative-content/", body: "Photography, Japanese copy, landing pages and seasonal creative for own store and malls." },
];

type OpsCard = { icon: string; title: string; img: string; alt: string; items: string[] };

const opsCards: OpsCard[] = [
  { icon: "fa-solid fa-box-open", title: "Products & Master Data", img: "/images/fsh-merchandising.webp", alt: "Folded shirt, wallet, glasses and accessories arranged as a flat lay", items: ["One product master for own store and malls", "Variants, tax-included prices, points and lead times", "Category and attribute taxonomy kept clean", "Channel-specific copy and imagery rules"] },
  { icon: "fa-solid fa-sliders", title: "Store Operations", img: "/images/bty-merchandising.webp", alt: "Skincare tubes, jars and a perfume bottle arranged on striped linen", items: ["Payments, coupons, points and member ranks", "Campaign and sale configuration without margin leaks", "Legal, shipping and returns pages maintained"] },
  { icon: "fa-solid fa-boxes-stacked", title: "Orders & Fulfilment", img: "/images/ecommerce-web-design-category-template.webp", alt: "Laptop showing an online store category page with product cards", items: ["Order, payment and dispatch status across channels", "Carrier, cool-delivery and date-selection rules", "Returns and customer-service exceptions reviewed"] },
  { icon: "fa-solid fa-chart-column", title: "Reporting", img: "/images/ret-unbox.webp", alt: "Hands opening a cardboard delivery box lined with tissue paper", items: ["Contribution by own store, mall and category", "Member repeat rate and points liability", "Options and integrations reviewed against use"] },
];

type Lane = { labels: string[]; title: string; body: string; img: string; alt: string };

const lanes: Lane[] = [
  { labels: ["SEO", "Ads", "LINE", "Malls"], title: "Traffic", img: "/images/ecommerce-creative-content-buying-guides.webp", alt: "Desktop monitor showing mobile content layouts in a bright office", body: "Japanese search, advertising and mall demand planned together, so channels stop bidding against each other for the same customer." },
  { labels: ["CRO", "UX", "Members"], title: "Conversion", img: "/images/ecommerce-development-luxury-comforts-desktop.webp", alt: "Desktop monitor showing a furniture store product page with fabric options", body: "Clear pricing, delivery dates, payment choices, points and member benefits — presented before checkout, in Japanese that sounds domestic." },
  { labels: ["Email", "LINE", "Points"], title: "Repeat Revenue", img: "/images/ecommerce-audit-seo.webp", alt: "Laptop showing search results for a gardening guide on a wooden desk", body: "Member lifecycle, replenishment and seasonal programmes that shift repeat orders from commission-charging malls to your own store." },
];

const buildItemsA = [
  "New MakeShop build — plan, eligibility, payment screening, domain, tax and launch checklist",
  "Custom theme and HTML/CSS work with mobile performance budgets and documentation",
  "Migrations from STORES, BASE, Color Me, EC-CUBE, WooCommerce and custom stores",
  "B2B, wholesale, subscription or cross-border requirements assessed against real functions",
  "Member, points, coupon and rank design with margin rules",
];

const buildItemsB = [
  "Rakuten, Amazon Japan and Yahoo! Shopping product, stock and order connections",
  "Payment, carrier, warehouse, accounting and CRM integrations",
  "Analytics, feeds and ad tracking tested across channels",
  "Option and partner-system selection only where the gap is real",
  "Release, backup and change documentation for custom code",
];

const journeyLabels = [
  "Homepage",
  "Category",
  "Product",
  "Cart",
  "Checkout",
  "Purchase",
];

const conversionCards: { title: string; items: string[] }[] = [
  { title: "Discovery", items: ["Japanese category structure and site search", "Guides and landing pages for search intent", "Mall and own-store assortment logic"] },
  { title: "Product", items: ["Tax-included price, points and shipping clear", "Delivery date, stock and gift options", "Reviews, specifications and returns promise"] },
  { title: "Members & Cart", items: ["Registration benefits stated without friction", "Coupon and points rules shoppers can follow", "Mobile cart and cross-sells that do not block"] },
  { title: "Checkout & Testing", items: ["Local payments explained before checkout", "Unpaid-order and fraud handling", "A/B tests with a hypothesis and stop rule"] },
];

type StackCard = { icon: string; title: string; items: string[] };

const stackCards: StackCard[] = [
  { icon: "fa-solid fa-bullhorn", title: "Marketing", items: ["Email, LINE and points", "Reviews and UGC", "Affiliates and coupons"] },
  { icon: "fa-solid fa-chart-simple", title: "Analytics", items: ["GA4 and ad tracking", "Channel contribution", "Member cohorts"] },
  { icon: "fa-solid fa-truck-fast", title: "Operations", items: ["Mall and inventory management", "Warehouse and carriers", "Order management"] },
  { icon: "fa-solid fa-headset", title: "Customer Experience", items: ["Search and recommendations", "Gift and delivery options", "Support and returns"] },
  { icon: "fa-solid fa-database", title: "Business Systems", items: ["Accounting and invoicing", "CRM", "ERP and POS"] },
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  { num: "01", title: "Audit", body: "Store, malls, master data, payments, options, code, SEO and member file. You keep the document either way." },
  { num: "02", title: "Size the Opportunities", body: "Findings ranked by contribution and effort across own store and malls, not by channel pride." },
  { num: "03", title: "Build the Strategy", body: "Twelve months around Japanese seasons and mall campaigns, with ninety days detailed." },
  { num: "04", title: "Implement", body: "Weekly delivery, custom code documented and tested before it touches the live store." },
  { num: "05", title: "Measure & Optimize", body: "Contribution by channel, conversion, member repeat and points cost, every month." },
  { num: "06", title: "Scale", body: "More assortment, B2B or cross-border only once the Japanese operation can carry it." },
];

const fitRows: { goal: string; fit: string }[] = [
  { goal: "Outgrow STORES or BASE", fit: "Migration to MakeShop with members, URLs, payments and operations planned." },
  { goal: "Unify own store and malls", fit: "One product and stock truth across MakeShop, Rakuten, Amazon and Yahoo!." },
  { goal: "Enter Japan properly", fit: "Entity and screening route checked first, then a domestic-feeling store." },
  { goal: "Grow Japanese organic sales", fit: "Category, product and guide SEO in native Japanese." },
  { goal: "Improve member repeat rate", fit: "Points, ranks, email and LINE lifecycle with margin rules." },
  { goal: "Fix a slow custom store", fit: "Template and code audit, mobile performance and documented changes." },
  { goal: "Add B2B or subscriptions", fit: "Function and option assessment before anything is promised." },
  { goal: "Cut channel cost", fit: "Plan, options, payment and mall fees in one contribution view." },
];

const whyUs: StackCard[] = [
  { icon: "fa-solid fa-store", title: "eCommerce-First", items: [] },
  { icon: "fa-solid fa-language", title: "Japanese Operation", items: [] },
  { icon: "fa-solid fa-layer-group", title: "Own Store Plus Malls", items: [] },
  { icon: "fa-solid fa-code", title: "Documented Customization", items: [] },
  { icon: "fa-solid fa-sack-dollar", title: "Contribution Reporting", items: [] },
  { icon: "fa-solid fa-scale-balanced", title: "Honest Platform Advice", items: [] },
  { icon: "fa-solid fa-people-group", title: "Specialists, One Owner", items: [] },
  { icon: "fa-solid fa-file-invoice", title: "Transparent Reporting", items: [] },
];

const whyUsBodies = [
  "Commerce operations, not generic websites, are the whole pattern library.",
  "Screening, legal display, delivery dates and member expectations handled as core work.",
  "MakeShop beside Rakuten and Amazon on one data and margin plan.",
  "HTML and CSS changes tested and recorded, not inherited mystery code.",
  "Subscription, options, payments, mall fees and ads in the same number.",
  "If STORES is enough or Shopify is cleaner globally, we say so.",
  "One account lead coordinating discipline specialists.",
  "Your store, your data, and a plain account of what moved.",
];

type CaseStudy = {
  name: string; sub: string; img: string; alt: string; challenge: string;
  services: string; strategy: string; execution: string; result: string;
  metrics: { value: string; label: string }[];
};

const cases: CaseStudy[] = [
  { name: "Higashi Home", sub: "MakeShop — home goods, Osaka", img: "/images/aus-ind-home.webp", alt: "Bright living room with a grey sofa and floor-to-ceiling windows", challenge: "Own store, Rakuten and Amazon each holding different stock and product names.", services: "Master data, integrations and management.", strategy: "One catalog truth, channel-specific merchandising on top of it.", execution: "Product rebuild, stock sync rules, campaign calendar and fee-aware reporting.", result: "Overselling fell away and campaigns could be planned across channels.", metrics: [{"value": "1", "label": "Catalog truth"}, {"value": "3", "label": "Channels synced"}, {"value": "Fees", "label": "In one view"}] },
  { name: "Sora Apparel", sub: "MakeShop — fashion, Tokyo", img: "/images/case-studies-lumen-atelier.webp", alt: "Rail of neutral-toned garments in a bright clothing studio", challenge: "A desktop-era custom template, slow on mobile and frightening to edit.", services: "Development, CRO and SEO.", strategy: "Rebuild the front end within MakeShop, document everything, then grow search.", execution: "Template rebuild, image budgets, category copy and release process.", result: "A faster mobile store the team can actually campaign on.", metrics: [{"value": "Mobile", "label": "Rebuilt"}, {"value": "Code", "label": "Documented"}, {"value": "SEO", "label": "Categories"}] },
  { name: "Umi Foods", sub: "MakeShop — regional food, Fukuoka", img: "/images/case-studies-verdano-foods.webp", alt: "Jars and pouches of pantry goods on wooden shelves", challenge: "Cool delivery, gift dates and seasonal sets handled manually, with members never emailed.", services: "Operations, retention and creative.", strategy: "Build delivery and gifting into the store, then wake the member file.", execution: "Carrier rules, gift sets, points review and lifecycle messages in Japanese.", result: "Seasonal peaks ran to a plan and repeat orders shifted to the own store.", metrics: [{"value": "Cool", "label": "Delivery rules"}, {"value": "Gift", "label": "Sets ready"}, {"value": "Members", "label": "Reactivated"}] },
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
    <div className="mks-card-head">
      <span className="mks-tile mks-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

export default function MakeshopAgencyPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero mks-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">MakeShop Agency</Pill>
              <h1>A MakeShop Agency for Established Japanese Stores</h1>
              <p className="lead">Build, management, marketing and development for makeshop byGMO — the established Japanese ASP for stores that need catalog depth, member operations, design control and Rakuten or Amazon running beside the own shop.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row mks-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a MakeShop audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="mks-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/international-ecommerce-expansion-marketplace-apac-aisle.webp"
                  alt="Warehouse aisle with tall shelves of marketplace stock"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="mks-hero-stats">
                {heroStats.map((s) => (
                  <div className="mks-hero-stat" key={s.label}>
                    <span className="mks-hero-stat-icon">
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
      <section className="section mks-page">
        <div className="container">
          <div className="mks-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>MakeShop challenges we solve</h2>
            <p className="lead">MakeShop problems are rarely launch problems. They are scale problems: master data drifting across malls, undocumented customization, points leaking margin, and a member file nobody markets to.</p>
          </div>
          <div className="mks-prob-grid">
            {problems.map((p) => (
              <article className="mks-prob-card" key={p.title}>
                <span className="mks-tile mks-tile-orange mks-tile-lg">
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
      <section className="section section-soft mks-page">
        <div className="container">
          <div className="mks-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our MakeShop services</h2>
            <p className="lead">Eight services across own store and Japanese malls. Each links to the specialist page; this page is about how they behave inside a Japanese ASP with options, screening and real operational depth.</p>
          </div>
          <div className="mks-services-grid">
            {services.map((s) => (
              <article className="mks-service-card" key={s.num}>
                <p className="mks-service-num">{s.num}</p>
                <CardHead icon={s.icon} title={s.title} href={s.href} />
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="mks-closing">Comparing routes? See <Link href="/stores-japan-agency/">STORES.jp</Link>, <Link href="/rakuten-seller-management/">Rakuten</Link> or <Link href="/platforms/">all platforms we support</Link>. Packages are on the <Link href="/pricing/">pricing page</Link>.</p>
        </div>
      </section>

      {/* 4. Operations — Store Management */}
      <section className="section section-soft mks-page">
        <div className="container">
          <div className="mks-head">
            <Pill icon="fa-solid fa-compass" center>
              Operations
            </Pill>
            <h2>MakeShop store &amp; mall management</h2>
            <p className="lead">Products, stock, orders, members and campaigns across MakeShop and the malls, on one documented rhythm instead of four inboxes.</p>
          </div>
          <div className="mks-ops-grid">
            {opsCards.map((c) => (
              <article className="mks-ops-card" key={c.title}>
                <Image
                  className="mks-card-img"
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
          <p className="mks-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, tuned to Japanese malls, carriers and member operations.</p>
        </div>
      </section>

      {/* 5. Growth Model */}
      <section className="section mks-page">
        <div className="container">
          <div className="mks-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center>
              Growth Model
            </Pill>
            <h2>MakeShop marketing &amp; growth</h2>
            <p className="lead">Three lanes, three outcomes. The prize is not more channel sales at any fee — it is demand captured in Japan and repeat revenue moved to the store you own.</p>
          </div>
          <div className="mks-lanes-grid">
            {lanes.map((lane) => (
              <article className="mks-lane-card" key={lane.title}>
                <Image
                  className="mks-lane-img"
                  src={lane.img}
                  alt={lane.alt}
                  width={960}
                  height={640}
                />
                <div className="mks-lane-labels">
                  {lane.labels.map((label, i) => (
                    <span key={label} className="mks-lane-label-item">
                      <h4 className="mks-lane-chip">{label}</h4>
                      {i < lane.labels.length - 1 ? (
                        <i
                          className="fa-solid fa-arrow-right mks-lane-arrow"
                          aria-hidden="true"
                        />
                      ) : null}
                    </span>
                  ))}
                </div>
                <i className="fa-solid fa-arrow-down mks-lane-down" aria-hidden="true" />
                <h3>{lane.title}</h3>
                <p>{lane.body}</p>
              </article>
            ))}
          </div>
          <p className="mks-closing">Detail on each lane lives on <Link href="/ecommerce-marketing/">eCommerce marketing</Link>, <Link href="/conversion-rate-optimization/">CRO</Link> and <Link href="/email-retention-marketing/">email &amp; retention</Link>.</p>
        </div>
      </section>

      {/* 6. Build — Development */}
      <section className="section section-soft mks-page">
        <div className="container">
          <div className="mks-head">
            <Pill icon="fa-solid fa-code" center>
              Build
            </Pill>
            <h2>MakeShop development &amp; technology</h2>
            <p className="lead">Hosted software with genuine HTML and CSS control still has boundaries. We build inside them deliberately, document custom code, and use options only where the gap is real.</p>
          </div>
          <Image
            className="mks-build-img"
            src="/images/ecommerce-development-hero.webp"
            alt="Laptop showing code on screen in a dim workspace"
            width={1920}
            height={960}
          />
          <p className="mks-build-intro">Ten areas we work in on MakeShop. Plan, screening, master data and mall connections come first, because design cannot rescue a catalog that disagrees with itself.</p>
          <div className="mks-build-grid">
            <CheckList items={buildItemsA} />
            <CheckList items={buildItemsB} />
          </div>
          <p className="mks-closing">The full engineering and QA approach sits on our <Link href="/ecommerce-development/">eCommerce development</Link> page.</p>
        </div>
      </section>

      {/* 7. Conversion — CRO & Customer Experience */}
      <section className="section mks-page mks-navy">
        <div className="container">
          <div className="mks-head">
            <Pill icon="fa-solid fa-user-group" center tone="dark">
              Conversion
            </Pill>
            <h2>MakeShop CRO &amp; customer experience</h2>
            <p className="lead">Japanese shoppers check tax-included price, delivery date, points, payment options and returns before they trust a store. We measure which step leaks before redesigning anything.</p>
          </div>
          <div className="mks-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="mks-journey-item">
                <h4 className="mks-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i
                    className="fa-solid fa-arrow-right mks-journey-arrow"
                    aria-hidden="true"
                  />
                ) : null}
              </span>
            ))}
          </div>
          <div className="mks-conv-grid">
            {conversionCards.map((c) => (
              <article className="mks-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list mks-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="mks-closing mks-closing-navy">Checkout boundaries make product, member and payment messaging before checkout matter more. Method on the <Link href="/conversion-rate-optimization/">CRO page</Link>.</p>
        </div>
      </section>

      {/* 8. Stack — Apps & Integrations */}
      <section className="section mks-page">
        <div className="container">
          <div className="mks-head">
            <Pill icon="fa-solid fa-screwdriver-wrench" center>
              Stack
            </Pill>
            <h2>MakeShop options &amp; integrations</h2>
            <p className="lead">MakeShop functions, paid options and partner systems can solve a great deal — or renew quietly for years. Each one has to earn its place.</p>
          </div>
          <div className="mks-stack-grid">
            {stackCards.map((c) => (
              <article className="mks-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="mks-closing">Every engagement starts with an option and integration audit: malls, warehouse, accounting, payments and marketing tools checked for overlap, cost and failure behaviour.</p>
        </div>
      </section>

      {/* 9. How It Works — Process */}
      <section className="section section-soft mks-page">
        <div className="container">
          <div className="mks-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our MakeShop growth process</h2>
            <p className="lead">Six steps. Master data and payment screening sit at the front, because marketing a catalog that oversells is expensive theatre.</p>
          </div>
          <div className="mks-steps-grid">
            {steps.map((s) => (
              <article className="mks-step-card" key={s.num}>
                <p className="mks-step-num">{s.num}</p>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="mks-closing">The constraint is as often master data and margin as traffic. The audit treats store, malls and members as one system.</p>
        </div>
      </section>

      {/* 10. Fit — Services by Business Goal */}
      <section className="section mks-page">
        <div className="container">
          <div className="mks-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Fit
            </Pill>
            <h2>MakeShop services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter — unified channels usually beat another campaign.</p>
          </div>
          <div className="mks-compare-head">
            <h4>Your goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div
              className={`mks-compare-row${i % 2 === 1 ? " mks-compare-row-alt" : ""}`}
              key={r.goal}
            >
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 11. Why Us */}
      <section className="section section-soft mks-page">
        <div className="container">
          <div className="mks-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us as your MakeShop agency</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="mks-why-grid">
            {whyUs.map((w, i) => (
              <article className="mks-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{whyUsBodies[i]}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 12. Proof — Results / Case Studies */}
      <section className="section mks-page">
        <div className="container">
          <div className="mks-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>MakeShop results &amp; case studies</h2>
            <p className="lead">Three Japanese store engagements with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="mks-case-grid">
            {cases.map((c) => (
              <article className="mks-case-card" key={c.name}>
                <Image
                  className="mks-case-img"
                  src={c.img}
                  alt={c.alt}
                  width={960}
                  height={640}
                />
                <h3>{c.name}</h3>
                <p className="mks-case-sub">{c.sub}</p>
                <div>
                  <p className="mks-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="mks-case-label">SERVICES USED</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="mks-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="mks-case-label">EXECUTION</p>
                  <p>{c.execution}</p>
                </div>
                <div>
                  <p className="mks-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="mks-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="mks-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row mks-case-btns">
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
      <section className="section mks-page">
        <div className="container">
          <div className="mks-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>MakeShop FAQs</h2>
            <p className="lead">Eight questions that come up in most MakeShop conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 14. Final CTA */}
      <section className="section mks-page final-cta-blue mks-cta">
        <div className="container">
          <h2>Find out what your Japanese store is costing you</h2>
          <p className="lead">Book a MakeShop audit. We will review store, malls, master data, payments, options, code, SEO, members and margin, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row mks-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a MakeShop audit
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

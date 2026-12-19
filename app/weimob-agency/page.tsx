import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Weimob Agency | China Smart Retail & WeChat Commerce",
  description: "Weimob (微盟) agency for China smart retail: WeChat mini-programs, SCRM, store and offline integration, Chinese operations and honest enterprise platform advice.",
  alternates: { canonical: "https://dazzlecommerce.com/weimob-agency/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/weimob-agency/",
    siteName: "Dazzle Commerce",
    title: "Weimob Agency | China Smart Retail & WeChat Commerce",
    description: "Weimob (微盟) agency for China smart retail: WeChat mini-programs, SCRM, store and offline integration, Chinese operations and honest enterprise platform advice.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Weimob Agency | China Smart Retail & WeChat Commerce",
    description: "Weimob (微盟) agency for China smart retail: WeChat mini-programs, SCRM, store and offline integration, Chinese operations and honest enterprise platform advice.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  { q: "What is Weimob (微盟)?", a: "A China-based smart-retail and digital-commerce SaaS provider, best known for WeChat mini-program stores, membership and SCRM, marketing tools and connecting online selling with physical retail. Its centre of gravity is brands, chains and enterprises operating in China, rather than a solo founder opening a first web store." },
  { q: "Weimob or Youzan?", a: "Broadly, enterprise retail depth versus merchant social commerce. Weimob is usually the conversation when physical stores, membership, SCRM, sales associates and head-office control matter; Youzan is often the lighter route for a merchant selling through WeChat and communities. Product lines overlap and change, so we compare the actual modules you need rather than the brochures." },
  { q: "Can a foreign brand use Weimob?", a: "In practice through a China-registered entity or an authorised local operating partner, with a business licence covering what you sell, verified WeChat and payment accounts, category licences where they apply, and ICP filing where a mainland-hosted website is involved. If you have no China operation yet, software selection is not your first problem, and we will say so." },
  { q: "How much does Weimob cost?", a: "Generally annual SaaS subscriptions by product and module, implementation and integration work, payment processing, and the internal cost of running Chinese retail operations properly. Enterprise scoping is quoted in China and changes over time, so we cost the whole programme — licences, implementation, integrations and people — rather than publishing a headline figure." },
  { q: "What does smart retail mean in practice?", a: "One member record across mini-program and shops, store-level inventory and fulfilment, sales associates selling and serving customers through WeChat, coupons and points that work in both channels, and head office seeing all of it. When those pieces are not joined, you have bought enterprise software to run separate silos." },
  { q: "Is the platform in Chinese?", a: "Effectively yes — admin, documentation, support and your customers. Budget for Chinese-speaking operators, copywriters and customer service, and for bilingual reporting so head office is not flying blind. That staffing reality matters more than any feature comparison." },
  { q: "What are the honest limits?", a: "Enterprise breadth can mean enterprise complexity and cost; dependence on the WeChat ecosystem and its rules; entity, licensing and Chinese data requirements including PIPL; implementation that depends heavily on your ERP, POS and store processes; and no built-in demand. A small brand with no stores may be better served by something lighter." },
  { q: "Who owns the accounts and the member data?", a: "Whoever the entity behind the registrations is — so register the store, mini-program, official account and payment accounts to your own China entity wherever possible, and contract data access and export explicitly. We work under our own logins and document the configuration." },
];

const heroStats = [
  { icon: "fa-brands fa-weixin", value: "WeChat", label: "Mini-program retail" },
  { icon: "fa-solid fa-store", value: "O2O", label: "Online + offline" },
  { icon: "fa-solid fa-users", value: "SCRM", label: "Members & CRM" },
  { icon: "fa-solid fa-language", value: "中文", label: "Chinese operations" },
];

const heroChecks = [
  "Entity, licences and account ownership checked before contracts — China retail software assumes a local operation",
  "Mini-program, physical stores, membership and SCRM configured as one customer record, not rival channels",
  "Chinese-speaking operations and reporting your head office can actually read and challenge",
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  { icon: "fa-solid fa-building", title: "Software before entity", body: "A platform contract signed before the China entity, licences and verified accounts exist to run it." },
  { icon: "fa-solid fa-store", title: "Stores versus online", body: "Shop teams who see the mini-program as a rival, so members, stock and service never join up." },
  { icon: "fa-solid fa-users", title: "Members nobody works", body: "Large membership and follower counts, with no segmentation, lifecycle or reason to buy again." },
  { icon: "fa-solid fa-layer-group", title: "Modules bought, not used", body: "SCRM, marketing and retail tools licensed in a bundle and left at their default settings." },
  { icon: "fa-solid fa-boxes-stacked", title: "Inventory that disagrees", body: "Mini-program, shops, warehouse and marketplaces each holding a different version of the stock." },
  { icon: "fa-solid fa-language", title: "Head office flying blind", body: "Chinese dashboards nobody translates into decisions, so the China business runs on anecdotes." },
  { icon: "fa-solid fa-ticket", title: "Coupon sprawl", body: "Online and in-store promotions stacked until margin and price integrity are anyone’s guess." },
  { icon: "fa-solid fa-mobile-screen", title: "Brochure mini-program", body: "A mini-program that looks like a corporate website instead of a place to buy on a phone." },
  { icon: "fa-solid fa-file-shield", title: "Data and claims risk", body: "Member data, advertising claims and category rules handled after launch instead of by design." },
  { icon: "fa-solid fa-headset", title: "Associates left unequipped", body: "Sales staff given WeChat tools with no playbook, content or incentive to use them." },
  { icon: "fa-solid fa-plug", title: "Integrations half done", body: "ERP, POS and warehouse connected on paper, reconciled by spreadsheet in practice." },
  { icon: "fa-solid fa-chart-column", title: "Vanity reporting", body: "Followers, reads and member counts reported while repeat rate and store contribution are not." },
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  { num: "01", icon: "fa-solid fa-gears", title: "Weimob Management", href: "/ecommerce-management/", body: "Day-to-day mini-program, catalog, promotion and member operations in Chinese, coordinated with your store teams." },
  { num: "02", icon: "fa-solid fa-bullhorn", title: "Weimob Marketing", href: "/ecommerce-marketing/", body: "WeChat, content platforms, community and in-store acquisition planned as one funnel into owned membership." },
  { num: "03", icon: "fa-solid fa-magnifying-glass-chart", title: "Weimob SEO", href: "/ecommerce-seo/", body: "Discoverability in WeChat search, Baidu and Chinese content platforms, where your shoppers actually look." },
  { num: "04", icon: "fa-solid fa-rectangle-ad", title: "PPC & Paid Advertising", href: "/ecommerce-ppc/", body: "Tencent and Chinese social advertising, with creative and landing pages built for the mini-program and the shop." },
  { num: "05", icon: "fa-solid fa-arrow-up-right-dots", title: "Weimob CRO", href: "/conversion-rate-optimization/", body: "Product detail pages, member pricing, coupons and the path to payment, tested rather than assumed." },
  { num: "06", icon: "fa-solid fa-envelope-open-text", title: "Email & Retention", href: "/email-retention-marketing/", body: "SCRM, membership, points and lifecycle messaging across online and offline, so repeat buyers cost less." },
  { num: "07", icon: "fa-solid fa-code", title: "Weimob Development", href: "/ecommerce-development/", body: "Implementation, ERP, POS and warehouse integration, and configuration within honest SaaS limits." },
  { num: "08", icon: "fa-solid fa-camera", title: "Creative & Content", href: "/ecommerce-creative-content/", body: "Chinese detail pages, campaign creative, short video and associate-ready content made for the market." },
];

type OpsCard = { icon: string; title: string; img: string; alt: string; items: string[] };

const opsCards: OpsCard[] = [
  { icon: "fa-solid fa-box-open", title: "Products & Catalog", img: "/images/aus-ind-b2b.webp", alt: "A forklift moving pallets through a distribution warehouse", items: ["Chinese product, variant and specification updates", "Online and store assortments kept to a defined taxonomy", "Detail-page media, video and proof sections maintained", "Campaign, member and store-exclusive collections"] },
  { icon: "fa-solid fa-sliders", title: "Retail Operations", img: "/images/dub-channel-store.webp", alt: "Online store owner holding a packaged customer order", items: ["Coupons, points and member pricing with margin rules", "Store, pickup and associate-selling configuration", "Mini-program pages and navigation in Chinese"] },
  { icon: "fa-solid fa-boxes-stacked", title: "Orders & Fulfilment", img: "/images/international-ecommerce-expansion-operations.webp", alt: "Aerial view of a logistics hub handling multi-market eCommerce fulfilment", items: ["Order, payment and dispatch status monitored daily", "Warehouse, store fulfilment and carrier configuration", "Returns, exchanges and exception handling reviewed"] },
  { icon: "fa-solid fa-chart-column", title: "Reporting", img: "/images/ret-report.webp", alt: "Laptop showing a cohort retention dashboard with repeat purchase data", items: ["Sales by channel, store, member segment and campaign", "Conversion, average order value and repeat rate", "Bilingual summaries head office can challenge"] },
];

type Lane = { labels: string[]; title: string; body: string; img: string; alt: string };

const lanes: Lane[] = [
  { labels: ["WeChat", "Content", "Stores", "Community"], title: "Traffic", img: "/images/ecommerce-marketing-hero.webp", alt: "Marketing team reviewing strategy at a whiteboard", body: "Demand from Chinese content, communities, paid social and your own shop floors, routed into membership you own rather than a marketplace." },
  { labels: ["CRO", "Detail pages", "Membership"], title: "Conversion", img: "/images/dub-conv-conversion.webp", alt: "Online checkout screen showing payment details and cart", body: "Specification-rich Chinese detail pages, member value made obvious, and coupons that convert without giving away the margin." },
  { labels: ["SCRM", "Points", "Associates"], title: "Repeat Revenue", img: "/images/ecommerce-growth-assessment-statistics.webp", alt: "Printed performance charts and a laptop used to review eCommerce market data", body: "Members brought back online and in store by segment, associate and buying habit — the return on enterprise tooling, measured." },
];

const buildItemsA = [
  "Eligibility and registration plan — entity, licences, WeChat and payment verification, ICP where a website is involved",
  "Mini-program store, official account and membership setup, designed around your store network",
  "SCRM, points, coupons and associate-selling configuration with clear rules and incentives",
  "Migration from a lighter Chinese storefront, distributor-run store or marketplace-only operation",
  "Module and licence assessment against real use, including what to stop paying for",
];

const buildItemsB = [
  "ERP, POS, warehouse and marketplace integrations, reconciled rather than merely connected",
  "WeChat Pay, Alipay, carrier, pickup and store-fulfilment configuration",
  "Member data model and consent handling aligned with Chinese data rules",
  "Performance and page-weight discipline for in-WeChat mobile shopping",
  "Tracking, dashboards and bilingual reporting, monitored through campaign peaks",
];

const journeyLabels = ["Discover", "Mini-program", "Member", "Product", "Pay / Pickup", "Repeat"];

const conversionCards: { title: string; items: string[] }[] = [
  { title: "Discovery", items: ["WeChat, content and in-store entry points", "Search terms in the words shoppers use", "Campaign and store pages built for phones"] },
  { title: "Product", items: ["Detail pages with specifications, proof and video", "Member price, coupon and final-price clarity", "Stock by warehouse and nearby store"] },
  { title: "Mobile & Cart", items: ["In-WeChat UX and sticky buy actions", "Threshold gifts, bundles and points behaviour", "Cross-sells that do not interrupt the flow"] },
  { title: "Payment & Testing", items: ["WeChat Pay, Alipay, delivery and pickup checked end to end", "A/B testing with a stated hypothesis and a stop rule", "Rollout by store group, monitoring and documentation"] },
];

type StackCard = { icon: string; title: string; items: string[] };

const stackCards: StackCard[] = [
  { icon: "fa-solid fa-bullhorn", title: "Marketing", items: ["Official account and community", "Membership, points and coupons", "Creators, livestream and campaigns"] },
  { icon: "fa-solid fa-chart-simple", title: "Analytics", items: ["Store and member analytics", "Dashboards and bilingual reporting", "Campaign and associate attribution"] },
  { icon: "fa-solid fa-truck-fast", title: "Operations", items: ["Inventory and order management", "Carriers, pickup and store fulfilment", "Warehouse and marketplace connections"] },
  { icon: "fa-solid fa-headset", title: "Customer Experience", items: ["WeChat service and associates", "Recommendations and merchandising", "Returns and after-sales"] },
  { icon: "fa-solid fa-database", title: "Business Systems", items: ["SCRM and CRM", "ERP, POS and invoicing (fapiao)", "Accounting and reconciliation"] },
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  { num: "01", title: "Audit", body: "Entity and eligibility, modules, stores, members, integrations and fulfilment. You keep the document either way." },
  { num: "02", title: "Identify Growth Opportunities", body: "Everything the audit found, sized by likely impact and effort across online and offline." },
  { num: "03", title: "Build the Strategy", body: "A twelve-month plan with a detailed first ninety days, Chinese campaign dates and named owners in both teams." },
  { num: "04", title: "Implement", body: "Weekly delivery against a shared board, with store-team training treated as part of the build, not an extra." },
  { num: "05", title: "Measure & Optimize", body: "Monthly reporting on revenue, conversion, member repeat rate and store contribution, plus what changes next." },
  { num: "06", title: "Scale", body: "Roll what proved out to more stores and segments, and stop paying for modules nobody uses." },
];

const fitRows: { goal: string; fit: string }[] = [
  { goal: "Join online and offline", fit: "One member, stock and promotion model across mini-program and shops, with associates equipped to sell." },
  { goal: "Enter China retail properly", fit: "Eligibility first, then entity-aware setup — mini-program, membership, payments and Chinese operations." },
  { goal: "Make membership pay", fit: "SCRM segmentation, points and lifecycle messaging measured on repeat revenue, not member counts." },
  { goal: "Generate sales quickly", fit: "Tencent and social advertising with Chinese creative and offers structured for margin." },
  { goal: "Improve conversion rate", fit: "Detail pages, member value and the in-WeChat path to payment or pickup." },
  { goal: "Increase repeat purchases", fit: "Lifecycle and associate-led outreach by segment, store and buying habit." },
  { goal: "Fix half-done integrations", fit: "ERP, POS and warehouse reconciled so stock and orders can be trusted." },
  { goal: "Scale an established chain", fit: "Integrated growth strategy — every channel and store group on one plan and one forecast." },
];

const whyUs: StackCard[] = [
  { icon: "fa-solid fa-store", title: "eCommerce-First Expertise", items: [] },
  { icon: "fa-solid fa-layer-group", title: "Management + Marketing + Technology", items: [] },
  { icon: "fa-solid fa-language", title: "Chinese Detail, Not Translation", items: [] },
  { icon: "fa-solid fa-sack-dollar", title: "Revenue-Focused Optimization", items: [] },
  { icon: "fa-solid fa-chart-line", title: "Data-Driven Decisions", items: [] },
  { icon: "fa-solid fa-people-group", title: "Integrated Specialist Team", items: [] },
  { icon: "fa-solid fa-scale-balanced", title: "Honest Platform Advice", items: [] },
  { icon: "fa-solid fa-file-invoice", title: "Transparent Reporting", items: [] },
];

const whyUsBodies = [
  "We are not a web shop that also does stores. Every client sells products, so the pattern library is specific to commerce and retail.",
  "Smart retail fails when those three sit in different vendors. Here they sit in one team with your store operation.",
  "Fapiao, member expectations, campaign dates, claim rules and associate habits — the details are the work, not a footnote.",
  "Contribution after promotions, ad spend, fees and COGS, by channel and store — not follower counts.",
  "One member and measurement model across mini-program, POS and ad platforms, reconciled before arguments start.",
  "Chinese-speaking operators and specialists per discipline, coordinated by one account lead who owns the number.",
  "If Youzan, a marketplace or a lighter stack fits your size better, we will say so instead of selling enterprise breadth.",
  "Accounts registered to you wherever possible, bilingual reporting, and failures shown alongside wins.",
];

type CaseStudy = {
  name: string; sub: string; img: string; alt: string; challenge: string;
  services: string; strategy: string; execution: string; result: string;
  metrics: { value: string; label: string }[];
};

const cases: CaseStudy[] = [
  {
    name: "Apparel Chain",
    sub: "Weimob — fashion retail, China",
    img: "/images/aus-ind-fashion.webp",
    alt: "Rails of colourful garments in a fashion boutique",
    challenge: "Shops and mini-program competing for the same customer, with separate stock, coupons and member records.",
    services: "Smart-retail implementation, SCRM and operations.",
    strategy: "One member and one stock picture, with associates credited for online sales they influence.",
    execution: "POS and warehouse integration, member and points rebuild, associate playbooks and store-group rollout.",
    result: "Store teams started recruiting members instead of defending against the website.",
    metrics: [
      { value: "O2O", label: "One member" },
      { value: "POS", label: "Stock joined" },
      { value: "SCRM", label: "Repeat buyers" },
    ],
  },
  {
    name: "Beauty Retailer",
    sub: "Weimob — beauty, China",
    img: "/images/aus-ind-beauty.webp",
    alt: "Shelves stocked with skincare and cosmetics products",
    challenge: "A large member base collected at counters and never segmented, messaged or measured.",
    services: "SCRM, lifecycle marketing and CRO.",
    strategy: "Turn the member file into repeat revenue before buying more traffic.",
    execution: "Segmentation by regimen and replenishment cycle, Chinese lifecycle content, member pricing clarity.",
    result: "Repeat purchase became a managed number rather than a campaign accident.",
    metrics: [
      { value: "Members", label: "Segmented" },
      { value: "CRM", label: "Lifecycle" },
      { value: "WeChat", label: "Replenishment" },
    ],
  },
  {
    name: "Home Goods Brand",
    sub: "Weimob — home, China",
    img: "/images/aus-ind-home.webp",
    alt: "A modern living room furnished around a large window",
    challenge: "Enterprise modules licensed in a bundle, half unused, while ERP reconciliation still happened in spreadsheets.",
    services: "Module audit, integrations and reporting.",
    strategy: "Use what earns its keep, integrate what matters, and stop paying for the rest.",
    execution: "Licence and module review, ERP and warehouse reconciliation, bilingual dashboards for head office.",
    result: "A leaner stack the China team actually uses, and numbers head office can challenge.",
    metrics: [
      { value: "Modules", label: "Rationalised" },
      { value: "ERP", label: "Reconciled" },
      { value: "中文/EN", label: "Reporting" },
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
    <div className="wei-card-head">
      <span className="wei-tile wei-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

export default function WeimobAgencyPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero wei-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Weimob 微盟 Agency</Pill>
              <h1>A Weimob Agency for Retailers Joining WeChat, Stores and CRM in China</h1>
              <p className="lead">Management, marketing, development and creative for Weimob (微盟), the Chinese smart-retail SaaS used by brands and chains to run WeChat mini-programs, membership, SCRM and offline stores as one operation. We make the enterprise tooling earn its keep — and say plainly when a smaller store does not need it.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row wei-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Weimob audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="wei-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/dub-commerce-mall.webp"
                  alt="Interior of a large multi-level shopping mall"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="wei-hero-stats">
                {heroStats.map((s) => (
                  <div className="wei-hero-stat" key={s.label}>
                    <span className="wei-hero-stat-icon">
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
      <section className="section wei-page">
        <div className="container">
          <div className="wei-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Weimob challenges we solve</h2>
            <p className="lead">Enterprise retail software does not join up a business by itself. Entity and licences, store teams, member data and integrations are the real project — and most problems we inherit are modules bought faster than the operation changed.</p>
          </div>
          <div className="wei-prob-grid">
            {problems.map((p) => (
              <article className="wei-prob-card" key={p.title}>
                <span className="wei-tile wei-tile-orange wei-tile-lg">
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
      <section className="section section-soft wei-page">
        <div className="container">
          <div className="wei-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Weimob services</h2>
            <p className="lead">Eight services across the whole operation. Each links to the specialist page where the method lives — this page is about how they behave in Chinese smart retail.</p>
          </div>
          <div className="wei-services-grid">
            {services.map((s) => (
              <article className="wei-service-card" key={s.num}>
                <p className="wei-service-num">{s.num}</p>
                <CardHead icon={s.icon} title={s.title} href={s.href} />
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="wei-closing">
            Not sure whether the modules you own are earning their keep? Start with a{" "}
            <Link href="/contact/">Weimob audit</Link>. Package detail is on the <Link href="/pricing/">pricing page</Link>.
          </p>
        </div>
      </section>

      {/* 4. Operations — Store Management */}
      <section className="section section-soft wei-page">
        <div className="container">
          <div className="wei-head">
            <Pill icon="fa-solid fa-compass" center>
              Operations
            </Pill>
            <h2>Weimob store management</h2>
            <p className="lead">Everything that has to happen every week, in Chinese, across mini-program and shops. Documented, scheduled and visible to you on a shared board.</p>
          </div>
          <div className="wei-ops-grid">
            {opsCards.map((c) => (
              <article className="wei-ops-card" key={c.title}>
                <Image
                  className="wei-card-img"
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
          <p className="wei-closing">
            Same operating model as our{" "}
            <Link href="/ecommerce-management/">eCommerce management</Link> service, tuned to the way Weimob, WeChat selling and Chinese store operations actually behave.
          </p>
        </div>
      </section>

      {/* 5. Growth Model */}
      <section className="section wei-page">
        <div className="container">
          <div className="wei-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center>
              Growth Model
            </Pill>
            <h2>Weimob marketing &amp; growth</h2>
            <p className="lead">Three lanes, three outcomes. Weimob gives you the retail plumbing and the member record; demand and repeat purchase still have to be earned.</p>
          </div>
          <div className="wei-lanes-grid">
            {lanes.map((lane) => (
              <article className="wei-lane-card" key={lane.title}>
                <Image
                  className="wei-lane-img"
                  src={lane.img}
                  alt={lane.alt}
                  width={960}
                  height={640}
                />
                <div className="wei-lane-labels">
                  {lane.labels.map((label, i) => (
                    <span key={label} className="wei-lane-label-item">
                      <h4 className="wei-lane-chip">{label}</h4>
                      {i < lane.labels.length - 1 ? (
                        <i
                          className="fa-solid fa-arrow-right wei-lane-arrow"
                          aria-hidden="true"
                        />
                      ) : null}
                    </span>
                  ))}
                </div>
                <i className="fa-solid fa-arrow-down wei-lane-down" aria-hidden="true" />
                <h3>{lane.title}</h3>
                <p>{lane.body}</p>
              </article>
            ))}
          </div>
          <p className="wei-closing">
            Detail on each lane lives on{" "}
            <Link href="/ecommerce-marketing/">eCommerce marketing</Link>,{" "}
            <Link href="/conversion-rate-optimization/">CRO</Link> and{" "}
            <Link href="/email-retention-marketing/">email &amp; retention</Link>.
          </p>
        </div>
      </section>

      {/* 6. Build — Development */}
      <section className="section section-soft wei-page">
        <div className="container">
          <div className="wei-head">
            <Pill icon="fa-solid fa-code" center>
              Build
            </Pill>
            <h2>Weimob development &amp; technology</h2>
            <p className="lead">Hosted SaaS inside the WeChat ecosystem, so the work is implementation, configuration, integrations and compliance within clear limits — planned around your stores and systems, not a feature list.</p>
          </div>
          <Image
            className="wei-build-img"
            src="/images/ecommerce-web-design-clickable-prototype.webp"
            alt="Two monitors on a wooden desk in a design studio"
            width={1920}
            height={960}
          />
          <p className="wei-build-intro">Ten areas we work in on Weimob. Registration, integrations and the member model are where most engagements start, because that is where cost and risk quietly accumulate.</p>
          <div className="wei-build-grid">
            <CheckList items={buildItemsA} />
            <CheckList items={buildItemsB} />
          </div>
          <p className="wei-closing">
            The full engineering process, stack and QA approach sits on our{" "}
            <Link href="/ecommerce-development/">eCommerce development &amp; technology</Link>{" "}
            page.
          </p>
        </div>
      </section>

      {/* 7. Conversion — CRO & Customer Experience */}
      <section className="section wei-page wei-navy">
        <div className="container">
          <div className="wei-head">
            <Pill icon="fa-solid fa-user-group" center tone="dark">
              Conversion
            </Pill>
            <h2>Weimob CRO &amp; customer experience</h2>
            <p className="lead">Every step leaks, and in smart retail it can leak in the shop as easily as on the phone. We measure which step and which channel leaks most first.</p>
          </div>
          <div className="wei-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="wei-journey-item">
                <h4 className="wei-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i
                    className="fa-solid fa-arrow-right wei-journey-arrow"
                    aria-hidden="true"
                  />
                ) : null}
              </span>
            ))}
          </div>
          <div className="wei-conv-grid">
            {conversionCards.map((c) => (
              <article className="wei-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list wei-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="wei-closing wei-closing-navy">
            WeChat and the hosted checkout limit what can be customised, which makes detail pages, member value and associate service matter more. We change those against evidence, using the method on the{" "}
            <Link href="/conversion-rate-optimization/">CRO page</Link>.
          </p>
        </div>
      </section>

      {/* 8. Stack — Apps & Integrations */}
      <section className="section wei-page">
        <div className="container">
          <div className="wei-head">
            <Pill icon="fa-solid fa-screwdriver-wrench" center>
              Stack
            </Pill>
            <h2>Weimob apps &amp; integrations</h2>
            <p className="lead">We are vendor-neutral. Chinese retail tooling overlaps heavily, so each module has to earn its licence — including the ones already in your bundle.</p>
          </div>
          <div className="wei-stack-grid">
            {stackCards.map((c) => (
              <article className="wei-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="wei-closing">Every engagement starts with a module and integration audit: ERP, POS, warehouse, payments, marketplaces and SCRM checked for overlap, cost and what happens when one of them fails during a campaign.</p>
        </div>
      </section>

      {/* 9. How It Works — Process */}
      <section className="section section-soft wei-page">
        <div className="container">
          <div className="wei-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Weimob growth process</h2>
            <p className="lead">Six steps. Here the audit starts with eligibility, account ownership and what your current modules actually do, before anyone proposes more software.</p>
          </div>
          <div className="wei-steps-grid">
            {steps.map((s) => (
              <article className="wei-step-card" key={s.num}>
                <p className="wei-step-num">{s.num}</p>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="wei-closing">The audit covers store, channels, paid media, CRO, retention and technology together, because on Weimob the constraint is as often operational as it is traffic.</p>
        </div>
      </section>

      {/* 10. Fit — Services by Business Goal */}
      <section className="section wei-page">
        <div className="container">
          <div className="wei-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Fit
            </Pill>
            <h2>Weimob services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter — one store group joined up properly usually beats a national rollout done thinly.</p>
          </div>
          <div className="wei-compare-head">
            <h4>Your goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div
              className={`wei-compare-row${i % 2 === 1 ? " wei-compare-row-alt" : ""}`}
              key={r.goal}
            >
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 11. Why Us */}
      <section className="section section-soft wei-page">
        <div className="container">
          <div className="wei-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us as your Weimob agency</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="wei-why-grid">
            {whyUs.map((w, i) => (
              <article className="wei-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{whyUsBodies[i]}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 12. Proof — Results / Case Studies */}
      <section className="section wei-page">
        <div className="container">
          <div className="wei-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Weimob results &amp; case studies</h2>
            <p className="lead">Three engagement patterns from Chinese smart retail, with the baseline, the work and the outcome stated qualitatively. Full write-ups on the case studies page.</p>
          </div>
          <div className="wei-case-grid">
            {cases.map((c) => (
              <article className="wei-case-card" key={c.name}>
                <Image
                  className="wei-case-img"
                  src={c.img}
                  alt={c.alt}
                  width={960}
                  height={640}
                />
                <h3>{c.name}</h3>
                <p className="wei-case-sub">{c.sub}</p>
                <div>
                  <p className="wei-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="wei-case-label">SERVICES USED</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="wei-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="wei-case-label">EXECUTION</p>
                  <p>{c.execution}</p>
                </div>
                <div>
                  <p className="wei-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="wei-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="wei-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row wei-case-btns">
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
      <section className="section wei-page">
        <div className="container">
          <div className="wei-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Weimob FAQs</h2>
            <p className="lead">
              Eight questions that come up in most Weimob conversations, including whether you need enterprise breadth at all. More on{" "}
              <Link href="/faqs/">our full FAQ page</Link>.
            </p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 14. Final CTA */}
      <section className="section wei-page final-cta-blue wei-cta">
        <div className="container">
          <h2>Find out what your China retail stack is really doing</h2>
          <p className="lead">Book a Weimob audit. We will review eligibility and account ownership first, then modules, stores, members, integrations, conversion and retention, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row wei-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Weimob audit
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

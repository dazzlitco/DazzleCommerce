import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Youzan Agency | WeChat Store & China Social Commerce",
  description: "Youzan (有赞) agency for China: WeChat mini-program stores, social commerce, Chinese content, CRM and operations, with honest entity, ICP and eligibility advice.",
  alternates: { canonical: "https://dazzlecommerce.com/youzan-agency/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/youzan-agency/",
    siteName: "Dazzle Commerce",
    title: "Youzan Agency | WeChat Store & China Social Commerce",
    description: "Youzan (有赞) agency for China: WeChat mini-program stores, social commerce, Chinese content, CRM and operations, with honest entity, ICP and eligibility advice.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Youzan Agency | WeChat Store & China Social Commerce",
    description: "Youzan (有赞) agency for China: WeChat mini-program stores, social commerce, Chinese content, CRM and operations, with honest entity, ICP and eligibility advice.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  { q: "What is Youzan (有赞)?", a: "A China-based SaaS commerce provider whose storefront is designed for selling through WeChat and other Chinese social channels — mini-programs, official accounts, community and distributor-style selling, marketing tools and customer management. It is not a Chinese translation of Shopify, and it is not a marketplace: you still have to bring and keep your own audience." },
  { q: "Can a foreign company open a Youzan store?", a: "Usually not on its own in the way it can open a Shopify store. In practice you generally need a China-registered entity (or an authorised local partner operating on your behalf), a business licence whose scope covers what you sell, Chinese payment and WeChat verification, and category licences where they apply. Cross-border routes exist for some models, but they are narrower than many decks suggest. We check eligibility before quoting a build." },
  { q: "Do we need an ICP filing?", a: "An ICP filing (or licence, depending on the activity) is tied to operating a website hosted in mainland China, and it requires a qualifying local entity. A store living mainly inside a WeChat mini-program raises a different set of registrations — mini-program, official account and payment verification — rather than removing compliance altogether. We map which applies to your exact setup with local counsel, not guesswork." },
  { q: "How much does Youzan cost?", a: "Generally an annual SaaS subscription by product line and tier, plus payment processing, marketing or CRM modules, mini-program and verification costs, and the local operating cost most budgets forget — Chinese content, customer service and fulfilment. Plan names and pricing change and are quoted in China, so we scope total cost in renminbi rather than publishing a headline figure here." },
  { q: "Youzan, Tmall, or a WeChat store of our own?", a: "Different jobs. Tmall and JD rent you demand and trust at marketplace cost and rules; Youzan gives you an owned, WeChat-centred store where repeat buyers and customer data are yours to work, but traffic is your problem. Most serious China operations end up running both and moving repeat purchase off the marketplaces. If you have no audience and no entity, a marketplace or cross-border route may honestly come first." },
  { q: "Is everything in Chinese?", a: "Effectively, yes — the admin, support, documentation and, far more importantly, your shoppers. That means Chinese-speaking operators, copywriters and customer service, plus product detail pages built to Chinese expectations: long, visual, specification-heavy and promotion-aware. A translated Western product page will underperform even if the translation is accurate." },
  { q: "What are the honest limits?", a: "Dependence on the WeChat ecosystem and its rules, a Chinese-language platform and support model, entity and licensing requirements, data handling under Chinese law including PIPL, and far less flexibility than an open-source build. Youzan also does not create demand by itself. Where those limits bite, we say so before the contract, not after launch." },
  { q: "Who owns the store, the accounts and the customer data?", a: "That depends on whose entity the store, mini-program, official account and payment accounts are registered to — which is exactly why registration structure matters. Our advice is consistent: register to your own China entity wherever possible, document everything, and never let an agency or distributor quietly own your WeChat audience. We work under our own logins." },
];

const heroStats = [
  { icon: "fa-brands fa-weixin", value: "WeChat", label: "Mini-program first" },
  { icon: "fa-solid fa-language", value: "中文", label: "Chinese-language store" },
  { icon: "fa-solid fa-people-group", value: "Social", label: "Community commerce" },
  { icon: "fa-solid fa-cloud", value: "SaaS", label: "Hosted storefront" },
];

const heroChecks = [
  "Eligibility checked first — China entity, business scope, WeChat and payment verification, and ICP filing where a website is involved",
  "Mini-program, official account, community and CRM run as one funnel, not four disconnected channels",
  "Chinese product pages, campaigns and customer service written for how shoppers in China actually buy",
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  { icon: "fa-solid fa-building", title: "No entity, no store", body: "A launch plan built on a foreign company, discovered late to need a China entity, licences and verified accounts." },
  { icon: "fa-brands fa-weixin", title: "Store without an audience", body: "A mini-program nobody can find. WeChat does not hand you marketplace traffic just for existing." },
  { icon: "fa-solid fa-language", title: "Translated product pages", body: "Short Western copy in Chinese characters, missing the detail, proof and promotion logic shoppers expect." },
  { icon: "fa-solid fa-store", title: "Marketplace dependence", body: "Every order rented from Tmall or JD, with no owned list, no community and no cheaper second order." },
  { icon: "fa-solid fa-users", title: "Communities left idle", body: "WeChat groups and official-account followers collected during a campaign, then never sold to again." },
  { icon: "fa-solid fa-ticket", title: "Promotion sprawl", body: "Coupons, group buys, flash sales and points stacked until nobody knows the real margin on an order." },
  { icon: "fa-solid fa-mobile-screen", title: "Desktop thinking", body: "Pages designed on a monitor for shoppers who will only ever see them inside WeChat on a phone." },
  { icon: "fa-solid fa-file-shield", title: "Compliance as an afterthought", body: "Advertising claims, category licences, labelling and data handling checked after the campaign is live." },
  { icon: "fa-solid fa-truck-fast", title: "Delivery promises that slip", body: "Slow dispatch and vague tracking in a market where fast, visible delivery is the baseline expectation." },
  { icon: "fa-solid fa-headset", title: "Customer service gaps", body: "Questions in WeChat answered hours later, in a channel where the sale often happens in the conversation." },
  { icon: "fa-solid fa-boxes-stacked", title: "Stock that disagrees", body: "Mini-program, marketplaces, offline shop and warehouse drifting apart into overselling and refunds." },
  { icon: "fa-solid fa-chart-column", title: "Followers, not revenue", body: "Reporting that counts reads and followers while repeat rate and contribution go unmeasured." },
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  { num: "01", icon: "fa-solid fa-gears", title: "Youzan Management", href: "/ecommerce-management/", body: "Day-to-day mini-program store, catalog, promotion and campaign management in Chinese, on a documented weekly rhythm." },
  { num: "02", icon: "fa-solid fa-bullhorn", title: "Youzan Marketing", href: "/ecommerce-marketing/", body: "WeChat, Xiaohongshu, short video and community growth planned as one funnel into the owned store." },
  { num: "03", icon: "fa-solid fa-magnifying-glass-chart", title: "Youzan SEO", href: "/ecommerce-seo/", body: "Discoverability where it actually happens in China — WeChat search, Baidu, Xiaohongshu and content platforms, not Google habits." },
  { num: "04", icon: "fa-solid fa-rectangle-ad", title: "PPC & Paid Advertising", href: "/ecommerce-ppc/", body: "Tencent, WeChat Moments and Chinese social advertising, with creative and landing pages built for the mini-program." },
  { num: "05", icon: "fa-solid fa-arrow-up-right-dots", title: "Youzan CRO", href: "/conversion-rate-optimization/", body: "Product detail pages, promotion mechanics, cart and payment-path optimization inside WeChat, tested rather than assumed." },
  { num: "06", icon: "fa-solid fa-envelope-open-text", title: "Email & Retention", href: "/email-retention-marketing/", body: "Official-account, community, membership and CRM lifecycle marketing, so the second order does not pay marketplace commission." },
  { num: "07", icon: "fa-solid fa-code", title: "Youzan Development", href: "/ecommerce-development/", body: "Mini-program configuration, integrations, marketing modules and API work within honest SaaS and WeChat limits." },
  { num: "08", icon: "fa-solid fa-camera", title: "Creative & Content", href: "/ecommerce-creative-content/", body: "Chinese product detail pages, short video, livestream support and campaign creative made for the market, not translated." },
];

type OpsCard = { icon: string; title: string; img: string; alt: string; items: string[] };

const opsCards: OpsCard[] = [
  { icon: "fa-solid fa-box-open", title: "Products & Catalog", img: "/images/fsh-merchandising.webp", alt: "Flat lay of apparel and accessories styled for a product shoot", items: ["Chinese product, variant and specification updates", "Categories, search terms and filters kept to a defined taxonomy", "Detail-page images, video and proof sections maintained", "Bundles, gift sets and campaign collections merchandised"] },
  { icon: "fa-solid fa-sliders", title: "Store & Promotions", img: "/images/bty-merchandising.webp", alt: "Skincare products and a jade roller laid out as a daily routine", items: ["Coupons, group buys, flash sales and points configured with margin rules", "Mini-program pages, banners and navigation in Chinese", "Membership tiers and distributor or community selling settings"] },
  { icon: "fa-solid fa-boxes-stacked", title: "Orders & Fulfilment", img: "/images/ecommerce-web-design-category-template.webp", alt: "A laptop on a plain surface", items: ["Order, payment and dispatch status monitored daily", "Chinese carrier, tracking and delivery-promise configuration", "Returns, refunds and exception handling reviewed"] },
  { icon: "fa-solid fa-chart-column", title: "Reporting", img: "/images/ret-unbox.webp", alt: "Hands holding a branded delivery box, the unboxing moment that sets up a second order", items: ["Sales by channel, campaign, product and community", "Conversion, average order value and repeat rate", "Growth opportunities sized by likely impact and effort"] },
];

type Lane = { labels: string[]; title: string; body: string; img: string; alt: string };

const lanes: Lane[] = [
  { labels: ["WeChat", "Xiaohongshu", "Short video", "Community"], title: "Traffic", img: "/images/ecommerce-creative-content-short-form-videos.webp", alt: "A smartphone set up to film", body: "Demand created where Chinese shoppers actually discover products — content, creators, communities and paid social — and routed into a store you own." },
  { labels: ["CRO", "Detail pages", "Promotions"], title: "Conversion", img: "/images/ecommerce-development-luxury-comforts-mobile.webp", alt: "Smartphone showing a furniture product configurator with fabric colour options", body: "Long, visual, specification-rich product pages and promotion mechanics that are generous to the shopper and still honest about margin." },
  { labels: ["CRM", "Membership", "Community"], title: "Repeat Revenue", img: "/images/ret-email.webp", alt: "Close-up of a smartphone showing an email inbox", body: "Official-account followers, members and community buyers brought back in Chinese, without paying a marketplace for your own customer again." },
];

const buildItemsA = [
  "Eligibility and registration plan — entity, business scope, licences, WeChat and payment verification, ICP where a website is involved",
  "New Youzan store and WeChat mini-program setup, with official account linked from day one",
  "Chinese catalog, detail-page templates and promotion architecture with margin guardrails",
  "Migration from a marketplace-only operation, another Chinese SaaS storefront or a distributor-run store",
  "Plan and module assessment against real volume — store, CRM, marketing and retail tools",
];

const buildItemsB = [
  "WeChat Pay, Alipay and carrier configuration, including tracking and after-sales flows",
  "API and system integrations — ERP, warehouse, CRM, POS and marketplace order sync",
  "Community, membership, points and distributor-selling configuration",
  "Performance and page-weight discipline for in-WeChat mobile shopping",
  "Tracking and analytics setup that respects Chinese data rules, monitored through campaign peaks",
];

const journeyLabels = ["Content", "Mini-program", "Product", "Cart", "WeChat Pay", "Repeat"];

const conversionCards: { title: string; items: string[] }[] = [
  { title: "Discovery", items: ["WeChat search, official-account and community entry points", "Category and search terms in the words shoppers use", "Campaign and collection pages built for phones"] },
  { title: "Product", items: ["Detail pages with specifications, proof and video", "Promotion, coupon and final-price clarity", "Trust elements — licences, reviews, after-sales promise"] },
  { title: "Mobile & Cart", items: ["In-WeChat UX, tap targets and sticky buy actions", "Threshold gifts and bundle behaviour", "Cross-sells that do not interrupt the flow"] },
  { title: "Payment & Testing", items: ["WeChat Pay and Alipay paths checked end to end", "A/B testing with a stated hypothesis and a stop rule", "Rollout, monitoring and documentation in both languages"] },
];

type StackCard = { icon: string; title: string; items: string[] };

const stackCards: StackCard[] = [
  { icon: "fa-solid fa-bullhorn", title: "Marketing", items: ["Official account and community tools", "Membership, points and coupons", "Creators, livestream and affiliates"] },
  { icon: "fa-solid fa-chart-simple", title: "Analytics", items: ["Store and mini-program analytics", "Reporting and dashboards", "Campaign and community attribution"] },
  { icon: "fa-solid fa-truck-fast", title: "Operations", items: ["Inventory and order management", "Chinese carriers and tracking", "Warehouse and marketplace connections"] },
  { icon: "fa-solid fa-headset", title: "Customer Experience", items: ["WeChat customer service", "Recommendations and merchandising", "Returns and after-sales"] },
  { icon: "fa-solid fa-database", title: "Business Systems", items: ["CRM and SCRM", "ERP and invoicing (fapiao)", "Accounting and reconciliation"] },
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  { num: "01", title: "Audit", body: "Entity and eligibility, store, catalog, channels, promotions, CRM and fulfilment. You keep the document either way." },
  { num: "02", title: "Identify Growth Opportunities", body: "Everything the audit found, sized by likely revenue impact and effort, so sequencing is argued on evidence." },
  { num: "03", title: "Build the Strategy", body: "A twelve-month plan with a detailed first ninety days, Chinese campaign calendar dates and named owners." },
  { num: "04", title: "Implement", body: "Weekly delivery against a shared board, with Chinese copy and configuration checked before they touch the live store." },
  { num: "05", title: "Measure & Optimize", body: "Monthly reporting on revenue, conversion, average order value and repeat rate by channel, plus what changes next." },
  { num: "06", title: "Scale", body: "Budget into what proved out, cut what did not, and widen communities and channels once operations can carry it." },
];

const fitRows: { goal: string; fit: string }[] = [
  { goal: "Enter China with an owned store", fit: "Eligibility first, then entity-aware setup — mini-program, official account, payments and a Chinese catalog." },
  { goal: "Reduce marketplace dependence", fit: "Move repeat purchase into WeChat — membership, community and CRM so commission stops setting your margin." },
  { goal: "Grow through content", fit: "Xiaohongshu, short video and WeChat content built to sell into the mini-program, not just to be seen." },
  { goal: "Generate sales quickly", fit: "Tencent and social advertising with Chinese creative and promotion mechanics structured for margin." },
  { goal: "Improve conversion rate", fit: "Detail pages, promotion clarity and the in-WeChat path to payment, tested step by step." },
  { goal: "Increase repeat purchases", fit: "Membership, points, community and lifecycle messaging in Chinese, by segment and buying habit." },
  { goal: "Sell through communities", fit: "Group buying, community leaders and distributor settings configured with rules you control." },
  { goal: "Scale an established operation", fit: "Integrated growth strategy — every channel running on one plan, one forecast and one owner." },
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
  "We are not a web shop that also does stores. Every client sells products online, so the pattern library is specific to commerce.",
  "On a WeChat store these three are inseparable. Here they sit in one team, so the promotion fix and the campaign change happen in the same week.",
  "Detail pages, fapiao, after-sales expectations, campaign dates, advertising-claim rules — the details a translated store misses are the work.",
  "We report contribution after ad spend, promotions, fees and COGS — not followers and reads. Less flattering, more useful.",
  "One agreed measurement setup across store, WeChat and ad platforms, reconciled before anyone argues about performance.",
  "Chinese-speaking operators and specialists per discipline, coordinated by one account lead who owns the number.",
  "If Tmall, JD, cross-border or no China store yet is the right answer, we will say so instead of selling the platform this page is about.",
  "Accounts registered to you wherever possible. Reporting shows what we did, what it cost and what moved — including failures.",
];

type CaseStudy = {
  name: string; sub: string; img: string; alt: string; challenge: string;
  services: string; strategy: string; execution: string; result: string;
  metrics: { value: string; label: string }[];
};

const cases: CaseStudy[] = [
  {
    name: "Hangzhou Skincare Label",
    sub: "Youzan — beauty, China",
    img: "/images/bty-hero.webp",
    alt: "Shelves stocked with skincare and cosmetics products",
    challenge: "Healthy marketplace sales, but a mini-program with translated detail pages and followers who were never sold to twice.",
    services: "Youzan management, Chinese content and CRM.",
    strategy: "Make the owned store worth choosing — proper Chinese detail pages, membership and community offers the marketplaces cannot copy.",
    execution: "Catalog and detail-page rebuild, membership and points setup, official-account lifecycle and community selling.",
    result: "Repeat orders began moving into WeChat across successive campaign cycles, at a cost marketplaces could not match.",
    metrics: [
      { value: "中文", label: "Detail pages" },
      { value: "CRM", label: "Membership" },
      { value: "D2C", label: "Repeat revenue" },
    ],
  },
  {
    name: "Regional Food Brand",
    sub: "Youzan — packaged food, China",
    img: "/images/aus-ind-food.webp",
    alt: "Bags of roasted coffee lined up on a shelf",
    challenge: "Group buys and coupons stacked by different team members until nobody could state the margin on a campaign order.",
    services: "Promotions architecture, operations and reporting.",
    strategy: "Fewer, clearer mechanics with guardrails — thresholds and bundles designed backwards from contribution.",
    execution: "Promotion audit and rebuild, bundle and gift-set merchandising, warehouse and stock sync, weekly margin reporting.",
    result: "Campaigns kept their volume with a margin the finance team could finally reconcile.",
    metrics: [
      { value: "Margin", label: "Guardrails" },
      { value: "Groups", label: "Community sales" },
      { value: "ERP", label: "Stock synced" },
    ],
  },
  {
    name: "Apparel Studio",
    sub: "Youzan — fashion, China",
    img: "/images/case-studies-lumen-atelier.webp",
    alt: "Rail of neutral-toned garments in a bright clothing studio",
    challenge: "A store launched before eligibility was settled, with accounts registered to a distributor and no owned audience.",
    services: "Registration restructuring, store build and content.",
    strategy: "Put the accounts where they belong first, then build demand through short video and community rather than discounts.",
    execution: "Entity-aware re-registration support, mini-program rebuild, Chinese content rhythm and customer-service cover.",
    result: "The brand ended up owning its store, its WeChat audience and its repeat buyers.",
    metrics: [
      { value: "Owned", label: "Accounts" },
      { value: "Video", label: "Discovery" },
      { value: "WeChat", label: "Repeat buyers" },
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
    <div className="you-card-head">
      <span className="you-tile you-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

export default function YouzanAgencyPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero you-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Youzan 有赞 Agency</Pill>
              <h1>A Youzan Agency for Brands Selling Inside China’s Social Commerce Ecosystem</h1>
              <p className="lead">Management, marketing, development and creative for Youzan (有赞), the Chinese SaaS storefront built around WeChat — mini-programs, official accounts, community selling and repeat buyers. We build the Chinese-language store and the audience behind it, and we tell you plainly what a China entity, licences and WeChat verification require before you spend.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row you-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Youzan audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="you-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/ecommerce-app-development-hero.webp"
                  alt="Shopper browsing an online store on a smartphone at home"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="you-hero-stats">
                {heroStats.map((s) => (
                  <div className="you-hero-stat" key={s.label}>
                    <span className="you-hero-stat-icon">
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
      <section className="section you-page">
        <div className="container">
          <div className="you-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Youzan challenges we solve</h2>
            <p className="lead">Hosted software removes servers, not China. Entity and licensing, WeChat rules, Chinese-language operations and an audience you must build yourself are the real project — and most problems we inherit are those four treated as details.</p>
          </div>
          <div className="you-prob-grid">
            {problems.map((p) => (
              <article className="you-prob-card" key={p.title}>
                <span className="you-tile you-tile-orange you-tile-lg">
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
      <section className="section section-soft you-page">
        <div className="container">
          <div className="you-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Youzan services</h2>
            <p className="lead">Eight services across the whole operation. Each links to the specialist page where the method lives — this page is about how they behave inside WeChat and Chinese social commerce.</p>
          </div>
          <div className="you-services-grid">
            {services.map((s) => (
              <article className="you-service-card" key={s.num}>
                <p className="you-service-num">{s.num}</p>
                <CardHead icon={s.icon} title={s.title} href={s.href} />
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="you-closing">
            Not sure whether you are even eligible, or where the money is leaking? Start with a{" "}
            <Link href="/contact/">Youzan audit</Link>. Package detail is on the <Link href="/pricing/">pricing page</Link>.
          </p>
        </div>
      </section>

      {/* 4. Operations — Store Management */}
      <section className="section section-soft you-page">
        <div className="container">
          <div className="you-head">
            <Pill icon="fa-solid fa-compass" center>
              Operations
            </Pill>
            <h2>Youzan store management</h2>
            <p className="lead">Everything that has to happen every week, in Chinese and inside WeChat, whether or not anyone has time for it. Documented, scheduled and visible to you on a shared board.</p>
          </div>
          <div className="you-ops-grid">
            {opsCards.map((c) => (
              <article className="you-ops-card" key={c.title}>
                <Image
                  className="you-card-img"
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
          <p className="you-closing">
            Same operating model as our{" "}
            <Link href="/ecommerce-management/">eCommerce management</Link> service, tuned to the way Youzan stores, WeChat selling and Chinese fulfilment actually behave.
          </p>
        </div>
      </section>

      {/* 5. Growth Model */}
      <section className="section you-page">
        <div className="container">
          <div className="you-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center>
              Growth Model
            </Pill>
            <h2>Youzan marketing &amp; growth</h2>
            <p className="lead">Three lanes, three outcomes. Youzan gives you the store and the customer relationship; it does not give you traffic. The growth model is therefore content and community in, repeat revenue out.</p>
          </div>
          <div className="you-lanes-grid">
            {lanes.map((lane) => (
              <article className="you-lane-card" key={lane.title}>
                <Image
                  className="you-lane-img"
                  src={lane.img}
                  alt={lane.alt}
                  width={960}
                  height={640}
                />
                <div className="you-lane-labels">
                  {lane.labels.map((label, i) => (
                    <span key={label} className="you-lane-label-item">
                      <h4 className="you-lane-chip">{label}</h4>
                      {i < lane.labels.length - 1 ? (
                        <i
                          className="fa-solid fa-arrow-right you-lane-arrow"
                          aria-hidden="true"
                        />
                      ) : null}
                    </span>
                  ))}
                </div>
                <i className="fa-solid fa-arrow-down you-lane-down" aria-hidden="true" />
                <h3>{lane.title}</h3>
                <p>{lane.body}</p>
              </article>
            ))}
          </div>
          <p className="you-closing">
            Detail on each lane lives on{" "}
            <Link href="/ecommerce-marketing/">eCommerce marketing</Link>,{" "}
            <Link href="/conversion-rate-optimization/">CRO</Link> and{" "}
            <Link href="/email-retention-marketing/">email &amp; retention</Link>.
          </p>
        </div>
      </section>

      {/* 6. Build — Development */}
      <section className="section section-soft you-page">
        <div className="container">
          <div className="you-head">
            <Pill icon="fa-solid fa-code" center>
              Build
            </Pill>
            <h2>Youzan development &amp; technology</h2>
            <p className="lead">This is hosted SaaS inside someone else’s ecosystem, so the work is configuration, modules, integrations and compliance within Youzan and WeChat limits — planned around the operation, not custom code the platform will not allow.</p>
          </div>
          <Image
            className="you-build-img"
            src="/images/ecommerce-development-hero.webp"
            alt="Developer editing code on a laptop screen"
            width={1920}
            height={960}
          />
          <p className="you-build-intro">Ten areas we work in on Youzan. Registration, payments and the promotion stack are where most engagements start, because that is where risk and margin quietly accumulate.</p>
          <div className="you-build-grid">
            <CheckList items={buildItemsA} />
            <CheckList items={buildItemsB} />
          </div>
          <p className="you-closing">
            The full engineering process, stack and QA approach sits on our{" "}
            <Link href="/ecommerce-development/">eCommerce development &amp; technology</Link>{" "}
            page.
          </p>
        </div>
      </section>

      {/* 7. Conversion — CRO & Customer Experience */}
      <section className="section you-page you-navy">
        <div className="container">
          <div className="you-head">
            <Pill icon="fa-solid fa-user-group" center tone="dark">
              Conversion
            </Pill>
            <h2>Youzan CRO &amp; customer experience</h2>
            <p className="lead">Every step leaks, and in WeChat it leaks in Chinese, on a phone, often mid-conversation. We measure which step leaks most before changing anything.</p>
          </div>
          <div className="you-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="you-journey-item">
                <h4 className="you-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i
                    className="fa-solid fa-arrow-right you-journey-arrow"
                    aria-hidden="true"
                  />
                ) : null}
              </span>
            ))}
          </div>
          <div className="you-conv-grid">
            {conversionCards.map((c) => (
              <article className="you-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list you-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="you-closing you-closing-navy">
            WeChat and the hosted checkout limit what can be customised, which makes detail pages, promotion clarity and customer-service speed matter more. We change those against evidence, using the method on the{" "}
            <Link href="/conversion-rate-optimization/">CRO page</Link>.
          </p>
        </div>
      </section>

      {/* 8. Stack — Apps & Integrations */}
      <section className="section you-page">
        <div className="container">
          <div className="you-head">
            <Pill icon="fa-solid fa-screwdriver-wrench" center>
              Stack
            </Pill>
            <h2>Youzan apps &amp; integrations</h2>
            <p className="lead">We are vendor-neutral. Chinese commerce tooling overlaps heavily, so each module has to earn its place — and some gaps are better solved with an integration than another subscription.</p>
          </div>
          <div className="you-stack-grid">
            {stackCards.map((c) => (
              <article className="you-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="you-closing">Every engagement starts with a module and integration audit: payments, carriers, ERP, marketplaces, CRM and marketing tools checked for overlap, cost and what happens when one of them fails during a campaign.</p>
        </div>
      </section>

      {/* 9. How It Works — Process */}
      <section className="section section-soft you-page">
        <div className="container">
          <div className="you-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Youzan growth process</h2>
            <p className="lead">Six steps. Here the audit starts with eligibility, licences and account ownership, because no amount of marketing fixes a store registered to the wrong entity.</p>
          </div>
          <div className="you-steps-grid">
            {steps.map((s) => (
              <article className="you-step-card" key={s.num}>
                <p className="you-step-num">{s.num}</p>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="you-closing">The audit covers store, channels, paid media, CRO, retention and technology together, because on Youzan the constraint is as often operational as it is traffic.</p>
        </div>
      </section>

      {/* 10. Fit — Services by Business Goal */}
      <section className="section you-page">
        <div className="container">
          <div className="you-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Fit
            </Pill>
            <h2>Youzan services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter — one owned channel done properly usually beats five launched thinly.</p>
          </div>
          <div className="you-compare-head">
            <h4>Your goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div
              className={`you-compare-row${i % 2 === 1 ? " you-compare-row-alt" : ""}`}
              key={r.goal}
            >
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 11. Why Us */}
      <section className="section section-soft you-page">
        <div className="container">
          <div className="you-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us as your Youzan agency</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="you-why-grid">
            {whyUs.map((w, i) => (
              <article className="you-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{whyUsBodies[i]}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 12. Proof — Results / Case Studies */}
      <section className="section you-page">
        <div className="container">
          <div className="you-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Youzan results &amp; case studies</h2>
            <p className="lead">Three engagement patterns from Chinese social commerce, with the baseline, the work and the outcome stated qualitatively. Full write-ups on the case studies page.</p>
          </div>
          <div className="you-case-grid">
            {cases.map((c) => (
              <article className="you-case-card" key={c.name}>
                <Image
                  className="you-case-img"
                  src={c.img}
                  alt={c.alt}
                  width={960}
                  height={640}
                />
                <h3>{c.name}</h3>
                <p className="you-case-sub">{c.sub}</p>
                <div>
                  <p className="you-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="you-case-label">SERVICES USED</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="you-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="you-case-label">EXECUTION</p>
                  <p>{c.execution}</p>
                </div>
                <div>
                  <p className="you-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="you-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="you-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row you-case-btns">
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
      <section className="section you-page">
        <div className="container">
          <div className="you-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Youzan FAQs</h2>
            <p className="lead">
              Eight questions that come up in most Youzan conversations, starting with whether you can open the store at all. More on{" "}
              <Link href="/faqs/">our full FAQ page</Link>.
            </p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 14. Final CTA */}
      <section className="section you-page final-cta-blue you-cta">
        <div className="container">
          <h2>Find out what a China store would really require</h2>
          <p className="lead">Book a Youzan audit. We will review eligibility and account ownership first, then the store, promotions, channels, CRM, conversion and retention, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row you-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Youzan audit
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

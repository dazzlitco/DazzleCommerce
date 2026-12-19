import "./page.css";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Wix Agency | Store Management & Growth | Dazzle",
  description:
    "Wix agency for store management, marketing, SEO, PPC, CRO, retention and Velo development. One team running your Wix or Wix Studio store end to end.",
  alternates: { canonical: "https://dazzlecommerce.com/wix-agency/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/wix-agency/",
    siteName: "Dazzle Commerce",
    title: "Wix Agency | Store Management & Growth | Dazzle",
    description:
      "Wix agency for store management, marketing, SEO, PPC, CRO, retention and Velo development. One team running your Wix or Wix Studio store end to end.",
    modifiedTime: "2026-09-04T08:37:27-05:00",
  },
  twitter: {
    card: "summary_large_image",
    title: "Wix Agency | Store Management & Growth | Dazzle",
    description:
      "Wix agency for store management, marketing, SEO, PPC, CRO, retention and Velo development. One team running your Wix or Wix Studio store end to end.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    q: "Is Wix actually good enough for a serious store?",
    a: "For a large share of stores, yes. Wix handles catalog, payments, shipping, tax, automations and multi-currency perfectly well, and Wix Studio removed most of the old design constraints. Where it genuinely struggles is very large catalogs, complex B2B pricing rules and heavy custom checkout logic. We will tell you honestly if your requirements sit outside what the platform does well \u2014 but in most cases the store is underperforming because of configuration, not the platform.",
  },
  {
    q: "Can Wix rank in Google?",
    a: "Yes. The old reputation dates from a time when Wix genuinely was weak on SEO, and it stuck long after the platform fixed it. You get control over slugs, titles, meta descriptions, canonicals, structured data, redirects and robots. The problem is that almost nobody configures any of it. Technical SEO is normally the highest-return work available on an inherited Wix store, and it costs nothing but the effort.",
  },
  {
    q: "Do you build on Wix or just manage existing stores?",
    a: "Both. We build new stores on Wix Studio, redesign existing ones using the current conversion data as the brief, and take over stores built by someone else. Migrations onto Wix from Squarespace, WordPress and other hosted builders are scoped as projects rather than folded into a retainer.",
  },
  {
    q: "What is Velo and when do we need it?",
    a: "Velo is the development platform inside Wix \u2014 JavaScript, data collections, dynamic pages and API access. You need it when your requirement is real but no app covers it: custom quote forms, bespoke product configurators, dynamic pages generated from a data set, or integrations with a system that has no Wix app. Most stores never need it. The ones that do usually get told Wix cannot do it, which is wrong.",
  },
  {
    q: "Our Wix site is slow. Can that be fixed?",
    a: "Almost always, and usually without a rebuild. The common causes are uncompressed images, video backgrounds, animation on every section, and six apps each injecting scripts. We audit media weight, app scripts and third-party tags, then fix in that order. A typical store gets most of the available gain from image and app work alone.",
  },
  {
    q: "How much of the store do you actually run?",
    a: "As much as you want. Some clients hand over the whole store \u2014 catalog, merchandising, promotions, content, campaigns and reporting. Others keep operations in-house and use us for growth only. Either way you keep the account and the ownership; we work under our own permissions inside it.",
  },
  {
    q: "Should we move off Wix to Shopify?",
    a: (
      <>
        Sometimes, but far less often than people assume. Replatforming costs money,
        time and rankings, and it does not fix bad configuration — it just moves it. We would rather audit the store first and tell you
        whether the problem follows you. If the answer is genuinely yes, we run{" "}
        <Link href="/shopify-agency/">Shopify</Link> too and will say so plainly.
      </>
    ),
  },
  {
    q: "Who owns the Wix account?",
    a: "You do, always. We work as collaborators under our own permissions inside your account. If the relationship ends, we remove our access and everything \u2014 the site, content, creative, campaigns, documentation \u2014 stays with you.",
  },
];

const heroStats = [
  { icon: "fa-solid fa-seedling", value: "+2.7x", label: "Organic sessions" },
  { icon: "fa-solid fa-bullseye", value: "+41%", label: "Conversion rate" },
  { icon: "fa-solid fa-clock", value: "-58%", label: "Load time" },
  { icon: "fa-solid fa-chart-line", value: "+33%", label: "Repeat revenue" },
];

const heroChecks = [
  "Wix SEO done properly \u2014 the platform can rank, most stores just never configure it",
  "Velo development for the functionality the App Market does not cover",
  "Measured on contribution and repeat rate, not on sessions",
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    icon: "fa-solid fa-magnifying-glass-minus",
    title: "SEO left at defaults",
    body: "Wix ships a capable SEO toolset that most stores never open \u2014 no custom slugs, no structured data, no canonical strategy.",
  },
  {
    icon: "fa-solid fa-gauge-high",
    title: "Slow, heavy pages",
    body: "Uncompressed hero media, six overlapping apps and animation on every section, then confusion about why mobile bounces.",
  },
  {
    icon: "fa-solid fa-mobile-screen",
    title: "Desktop-first layouts",
    body: "Designed on a wide canvas and adjusted for mobile afterwards, where most of the traffic and almost none of the conversion happens.",
  },
  {
    icon: "fa-solid fa-boxes-stacked",
    title: "Catalog structure as an afterthought",
    body: "Collections, filters and product options set up ad hoc, so browsing breaks down past a few dozen SKUs.",
  },
  {
    icon: "fa-solid fa-puzzle-piece",
    title: "App sprawl",
    body: "Apps installed to solve one problem each, never reviewed, each adding scripts and monthly cost.",
  },
  {
    icon: "fa-solid fa-cart-shopping",
    title: "Checkout left untouched",
    body: "Default checkout settings, no wallet payments, no express options and shipping revealed too late.",
  },
  {
    icon: "fa-solid fa-envelope-open-text",
    title: "Automations never built",
    body: "Wix Automations sitting idle while abandoned carts and post-purchase follow-up go unhandled.",
  },
  {
    icon: "fa-solid fa-code",
    title: "No Velo capability",
    body: "Requirements dismissed as impossible when Velo would handle them, so the store gets rebuilt elsewhere instead.",
  },
  {
    icon: "fa-solid fa-chart-line",
    title: "Analytics not trusted",
    body: "No GA4 events, no consent handling and reporting nobody believes, so decisions come from instinct.",
  },
  {
    icon: "fa-solid fa-image",
    title: "Template creative",
    body: "Stock imagery from the template still in place, doing nothing for differentiation or conversion.",
  },
  {
    icon: "fa-solid fa-users-slash",
    title: "Nobody owns the store",
    body: "A designer built it, a freelancer patches it, and no one is accountable for revenue.",
  },
  {
    icon: "fa-solid fa-arrows-turn-right",
    title: "Migration threatened annually",
    body: "Replatforming discussed every year instead of fixing the three things actually holding the store back.",
  },
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    num: "01",
    icon: "fa-solid fa-gears",
    title: "Wix Store Management",
    href: "/ecommerce-management/",
    body: "Day-to-day store, catalog, merchandising and operational management on a weekly rhythm.",
  },
  {
    num: "02",
    icon: "fa-solid fa-bullhorn",
    title: "Wix Marketing",
    href: "/ecommerce-marketing/",
    body: "Integrated acquisition and growth strategy across search, paid, social and lifecycle.",
  },
  {
    num: "03",
    icon: "fa-solid fa-magnifying-glass-chart",
    title: "Wix SEO",
    href: "/ecommerce-seo/",
    body: "Technical, category, product and content optimization using the SEO controls Wix actually gives you.",
  },
  {
    num: "04",
    icon: "fa-solid fa-rectangle-ad",
    title: "Wix PPC & Paid Advertising",
    href: "/ecommerce-ppc/",
    body: "Google, Shopping, Meta and paid acquisition, with the feed and tracking set up correctly.",
  },
  {
    num: "05",
    icon: "fa-solid fa-arrow-up-right-dots",
    title: "Wix CRO",
    href: "/conversion-rate-optimization/",
    body: "Product pages, mobile UX, cart and checkout optimization, tested rather than guessed.",
  },
  {
    num: "06",
    icon: "fa-solid fa-envelope",
    title: "Wix Email & Retention",
    href: "/email-retention-marketing/",
    body: "Wix Automations, email, SMS and the repeat-purchase programme behind them.",
  },
  {
    num: "07",
    icon: "fa-solid fa-code",
    title: "Wix Development",
    href: "/ecommerce-development/",
    body: "Wix Studio builds, Velo custom functionality, integrations and technical optimization.",
  },
  {
    num: "08",
    icon: "fa-solid fa-camera",
    title: "Wix Creative & Content",
    href: "/ecommerce-creative-content/",
    body: "Product, campaign and performance creative built to replace the template imagery.",
  },
];

type OpsCard = { icon: string; title: string; items: string[] };

const opsCards: OpsCard[] = [
  {
    icon: "fa-solid fa-box-open",
    title: "Products & Catalog",
    items: [
      "Product updates, new launches and end-of-life handling",
      "Collections, product options and custom fields kept consistent",
      "Merchandising \u2014 featured products, bundles, cross-sells and badging",
      "Catalog organization, ribbons, naming standards and inventory rules",
    ],
  },
  {
    icon: "fa-solid fa-sliders",
    title: "Store Operations",
    items: [
      "Store settings, shipping regions, tax rules and payment methods",
      "Coupons, automatic discounts and promotional campaigns",
      "Content updates \u2014 pages, banners, menus and announcement bars",
    ],
  },
  {
    icon: "fa-solid fa-wand-magic-sparkles",
    title: "Optimization",
    items: [
      "Store health \u2014 broken links, redirects and out-of-stock handling",
      "Performance monitoring against Core Web Vitals and media weight",
      "Continuous improvements shipped in a prioritised weekly queue",
    ],
  },
  {
    icon: "fa-solid fa-chart-column",
    title: "Reporting",
    items: [
      "Sales by collection, product and channel with period comparison",
      "Store performance \u2014 conversion rate, AOV, sessions and repeat rate",
      "Growth opportunities flagged with an estimated size and effort",
    ],
  },
];

type Lane = { labels: string[]; title: string; body: string };

const lanes: Lane[] = [
  {
    labels: ["SEO", "Google Ads", "Meta Ads", "Content"],
    title: "Traffic",
    body: "Qualified sessions from people with commercial intent, at a cost you can defend against contribution margin rather than revenue.",
  },
  {
    labels: ["CRO", "Mobile UX", "Product pages"],
    title: "Conversion",
    body: "More of that traffic buying, from research-led changes to navigation, product pages, cart and checkout \u2014 tested, not guessed.",
  },
  {
    labels: ["Email", "SMS", "Automations"],
    title: "Repeat Revenue",
    body: "Second and third orders that arrive without paying for the click again, which is what makes the first lane affordable.",
  },
];

const buildItemsA = [
  "Wix and Wix Studio store development \u2014 new builds from scoping to launch",
  "Template customization, or a bespoke Studio build where the template fights you",
  "Store redesign with the existing conversion data as the brief",
  "Migrations to Wix from Squarespace, WordPress and hosted builders",
  "Velo custom functionality \u2014 dynamic pages, data collections and bespoke logic",
];

const buildItemsB = [
  "App Market selection, configuration and the audit that removes three",
  "API integrations to ERP, 3PL, CRM, accounting and subscription tools",
  "Performance optimization against Core Web Vitals and real device data",
  "Technical maintenance, monitoring and a release routine that catches regressions",
  "Wix Studio client handover, editor permissions and multi-site management",
];

const journeyLabels = ["Homepage", "Category", "Product", "Cart", "Checkout", "Purchase"];

const conversionCards: { title: string; items: string[] }[] = [
  {
    title: "Discovery",
    items: [
      "Navigation and menu structure",
      "Product discovery, search and filtering",
      "Category page layout and sort logic",
    ],
  },
  {
    title: "Product",
    items: [
      "Product page structure and content order",
      "Imagery, option selection and stock messaging",
      "Trust elements \u2014 reviews, guarantees, delivery promise",
    ],
  },
  {
    title: "Mobile & Cart",
    items: [
      "Mobile UX, tap targets and sticky add-to-cart",
      "Cart experience and continue-shopping path",
      "Upsells and cross-sells that do not interrupt",
    ],
  },
  {
    title: "Checkout & Testing",
    items: [
      "Checkout friction, wallets and shipping transparency",
      "A/B testing with a stated hypothesis and stop rule",
      "Post-test rollout, monitoring and documentation",
    ],
  },
];

const stackCards: OpsCard[] = [
  {
    icon: "fa-solid fa-bullhorn",
    title: "Marketing",
    items: ["Email and SMS", "Reviews and user content", "Loyalty and referrals"],
  },
  {
    icon: "fa-solid fa-chart-simple",
    title: "Analytics",
    items: ["Tracking and event setup", "Reporting dashboards", "Attribution and consent"],
  },
  {
    icon: "fa-solid fa-truck",
    title: "Operations",
    items: ["Inventory sync", "Shipping and rates", "Fulfilment and returns"],
  },
  {
    icon: "fa-solid fa-headset",
    title: "Customer Experience",
    items: ["Site search", "Personalisation", "Support and live chat"],
  },
  {
    icon: "fa-solid fa-building",
    title: "Business Systems",
    items: ["CRM", "ERP", "Accounting"],
  },
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    num: "01",
    title: "Audit",
    body: "Store, SEO, paid media, CRO, retention and technology reviewed together. You keep the document either way.",
  },
  {
    num: "02",
    title: "Identify Growth Opportunities",
    body: "The three things costing you most, sized and ranked by likely revenue impact against the effort to fix them.",
  },
  {
    num: "03",
    title: "Build the Strategy",
    body: "A twelve-month plan with named owners, target metrics and a sequence that fixes the store before it scales the spend.",
  },
  {
    num: "04",
    title: "Implement",
    body: "Technical fixes, catalog and content first, then campaigns \u2014 so traffic lands on a store that can convert it.",
  },
  {
    num: "05",
    title: "Measure & Optimize",
    body: "Weekly reporting on contribution, conversion and repeat rate, with a documented change log.",
  },
  {
    num: "06",
    title: "Scale",
    body: "More channels, more SKUs, more markets \u2014 added once the current mix is genuinely working.",
  },
];

const fitRows: { goal: string; fit: string }[] = [
  {
    goal: "Launch a Wix store",
    fit: "Design and development \u2014 Wix Studio build, catalog setup, payments and launch plan.",
  },
  {
    goal: "Grow organic sales",
    fit: "Wix SEO \u2014 technical configuration, category and product optimization, content.",
  },
  {
    goal: "Generate sales quickly",
    fit: "PPC and Shopping \u2014 feed setup, campaign structure and tracking that reports correctly.",
  },
  {
    goal: "Improve conversion rate",
    fit: "Wix CRO \u2014 mobile UX, product pages, cart and checkout, tested against a hypothesis.",
  },
  {
    goal: "Increase repeat purchases",
    fit: "Email and retention \u2014 Wix Automations, flows, segmentation and win-back.",
  },
  {
    goal: "Improve store performance",
    fit: "Development and optimization \u2014 media, apps, scripts and Core Web Vitals.",
  },
  {
    goal: "Manage day-to-day operations",
    fit: "Wix store management \u2014 catalog, merchandising, promotions and reporting.",
  },
  {
    goal: "Scale an established store",
    fit: "Integrated growth strategy across acquisition, conversion and retention.",
  },
];

const whyUs: OpsCard[] = [
  { icon: "fa-solid fa-store", title: "eCommerce-First Expertise", items: [] },
  {
    icon: "fa-solid fa-people-group",
    title: "Management + Marketing + Technology",
    items: [],
  },
  {
    icon: "fa-solid fa-diagram-project",
    title: "Full-Funnel Growth Strategy",
    items: [],
  },
  {
    icon: "fa-solid fa-calculator",
    title: "Revenue-Focused Optimization",
    items: [],
  },
  { icon: "fa-solid fa-chart-line", title: "Data-Driven Decisions", items: [] },
  { icon: "fa-solid fa-code", title: "Real Velo Capability", items: [] },
  {
    icon: "fa-solid fa-arrows-up-to-line",
    title: "Scalable Support",
    items: [],
  },
  { icon: "fa-solid fa-file-invoice", title: "Transparent Reporting", items: [] },
];

const whyUsBodies = [
  "We run stores for a living rather than building websites that happen to sell things.",
  "One team for operations, growth and build, so nothing falls between three suppliers.",
  "Traffic, conversion and retention planned together rather than bought as three retainers.",
  "Contribution after ad spend, discounts, fees and returns \u2014 not sessions and impressions.",
  "Analytics fixed first, so the numbers we act on are ones you can actually trust.",
  "We build what the App Market cannot, instead of telling you Wix will not do it.",
  "Add a channel, a market or a second site without rebuilding your team.",
  "One monthly report and a live dashboard, reconciled against your own numbers.",
];

type CaseStudy = {
  name: string;
  sub: string;
  image: string;
  imageAlt: string;
  imageCap: string;
  challenge: string;
  services: string;
  strategy: string;
  execution: string;
  result: string;
  metrics: { value: string; label: string }[];
};

const cases: CaseStudy[] = [
  {
    name: "Thistle & Fern",
    sub: "Wix Stores \u2014 home fragrance, UK",
    image: "/images/wix-case-thistle.webp",
    imageAlt: "Shaping clay on a potter\u2019s wheel",
    imageCap: "Thistle & Fern product imagery",
    challenge:
      "Beautiful template build with default SEO settings, no structured data and 4.8MB hero images. Ranked for the brand name and almost nothing else.",
    services: "Wix SEO, development and store management.",
    strategy:
      "Fix the technical layer first \u2014 slugs, metadata, structured data, redirects \u2014 then compress media and rebuild category pages around real search demand.",
    execution:
      "Eleven weeks. Technical fixes in the first three, category and product content over the rest, no paid spend added.",
    result:
      "Organic sessions up 2.7x, non-brand keywords in the top ten from 4 to 71, and revenue up 63% on flat advertising.",
    metrics: [
      { value: "2.7x", label: "Organic sessions" },
      { value: "71", label: "Top-ten keywords" },
      { value: "+63%", label: "Revenue" },
    ],
  },
  {
    name: "Ridgeway Supply",
    sub: "Wix Studio \u2014 workwear and safety equipment",
    image: "/images/wix-case-ridgeway.webp",
    imageAlt: "A worker in protective workwear on the factory floor",
    imageCap: "Ridgeway mobile rebuild",
    challenge:
      "Desktop-first layout with 71% of traffic on mobile and a 0.9% mobile conversion rate. Checkout abandoned at the shipping step.",
    services: "Wix CRO, development and creative.",
    strategy:
      "Rebuild the mobile experience in Wix Studio, surface delivery cost and timing on the product page, and add wallet payments.",
    execution:
      "Mobile rebuild shipped in stages behind a test, with each change measured before the next went live.",
    result:
      "Mobile conversion rate from 0.9% to 2.4%, overall conversion up 41%, and checkout abandonment down 19 points.",
    metrics: [
      { value: "+41%", label: "Conversion rate" },
      { value: "2.4%", label: "Mobile CR" },
      { value: "-19pt", label: "Abandonment" },
    ],
  },
  {
    name: "Marlowe Kids",
    sub: "Wix Stores \u2014 childrenswear, US",
    image: "/images/wix-case-marlowe.webp",
    imageAlt: "A model in a shirt and hat",
    imageCap: "Marlowe Kids lifestyle creative",
    challenge:
      "Wix Automations switched on but never configured. No abandoned-cart recovery, no post-purchase sequence, and a first-order-only customer base.",
    services: "Email and retention, store management, creative.",
    strategy:
      "Build the core flows properly, segment by category and purchase interval, and add a size-based replenishment prompt.",
    execution:
      "Six flows built and tested over eight weeks, with creative produced alongside rather than after.",
    result:
      "Repeat revenue up 33%, email share of revenue from 6% to 19%, and 28% of recovered carts attributable to one flow.",
    metrics: [
      { value: "+33%", label: "Repeat revenue" },
      { value: "19%", label: "Email share" },
      { value: "28%", label: "Carts recovered" },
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
    <div className="wix-card-head">
      <span className="wix-tile wix-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

export default function WixAgencyPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero wix-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-globe">Wix eCommerce Agency</Pill>
              <h1>Wix Agency for Store Management, Marketing and Growth</h1>
              <p className="lead">
                Wix Stores operations, catalog and merchandising, SEO, paid media, CRO, email
                and retention, Velo development and performance creative — one team running
                your Wix or Wix Studio store end to end.
              </p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row wix-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a
                  Wix audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="wix-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/wix-hero.webp"
                  alt="Wooden desk with a monitor and keyboard in a design workspace"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="wix-hero-stats">
                {heroStats.map((s) => (
                  <div className="wix-hero-stat" key={s.label}>
                    <span className="wix-hero-stat-icon">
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
      <section className="section wix-page">
        <div className="container">
          <div className="wix-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Wix challenges we solve</h2>
            <p className="lead">
              Wix gets dismissed as a hobby platform, usually by people who last looked at it
              years ago. The real problems are configuration and discipline, not the platform
              — twelve of them below.
            </p>
          </div>
          <div className="wix-prob-grid">
            {problems.map((p) => (
              <article className="wix-prob-card" key={p.title}>
                <span className="wix-tile wix-tile-orange wix-tile-lg">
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
      <section className="section section-soft wix-page">
        <div className="container">
          <div className="wix-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Wix services</h2>
            <p className="lead">
              Eight services covering the whole store. Each links through to the specialist
              service behind it — the methodology lives there, the Wix application
              lives here.
            </p>
          </div>
          <div className="wix-services-grid">
            {services.map((s) => (
              <article className="wix-service-card" key={s.num}>
                <p className="wix-service-num">{s.num}</p>
                <CardHead icon={s.icon} title={s.title} href={s.href} />
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="wix-closing">
            On a different platform, or weighing a move? See{" "}
            <Link href="/shopify-agency/">Shopify</Link>,{" "}
            <Link href="/woocommerce-agency/">WooCommerce</Link>,{" "}
            <Link href="/squarespace-agency/">Squarespace</Link>, or{" "}
            <Link href="/platforms/">every platform we support</Link>.
          </p>
        </div>
      </section>

      {/* 4. Operations — Store Management */}
      <section className="section section-soft wix-page">
        <div className="container">
          <div className="wix-head">
            <Pill icon="fa-solid fa-compass" center>
              Operations
            </Pill>
            <h2>Wix store management</h2>
            <p className="lead">
              The unglamorous work that decides whether everything else compounds. Run weekly,
              documented, and visible to you in a shared board.
            </p>
          </div>
          <div className="wix-ops-grid">
            {opsCards.map((c) => (
              <article className="wix-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="wix-closing">
            This is the same operating model described on our{" "}
            <Link href="/ecommerce-management/">eCommerce management</Link> page, applied
            specifically to Wix.
          </p>
        </div>
      </section>

      {/* 5. Growth Model */}
      <section className="section wix-page">
        <div className="container">
          <div className="wix-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center>
              Growth Model
            </Pill>
            <h2>Wix marketing &amp; growth</h2>
            <p className="lead">
              Three lanes, three outcomes. Most Wix stores run one of them well and
              treat the other two as someone else’s problem, which is why growth stalls.
            </p>
          </div>
          <div className="wix-lanes-grid">
            {lanes.map((lane) => (
              <article className="wix-lane-card" key={lane.title}>
                <div className="wix-lane-labels">
                  {lane.labels.map((label, i) => (
                    <span key={label} className="wix-lane-label-item">
                      <h4 className="wix-lane-chip">{label}</h4>
                      {i < lane.labels.length - 1 ? (
                        <i
                          className="fa-solid fa-arrow-right wix-lane-arrow"
                          aria-hidden="true"
                        />
                      ) : null}
                    </span>
                  ))}
                </div>
                <i className="fa-solid fa-arrow-down wix-lane-down" aria-hidden="true" />
                <h3>{lane.title}</h3>
                <p>{lane.body}</p>
              </article>
            ))}
          </div>
          <p className="wix-closing">
            Full detail on each lane lives on{" "}
            <Link href="/ecommerce-marketing/">eCommerce marketing</Link>,{" "}
            <Link href="/conversion-rate-optimization/">CRO</Link> and{" "}
            <Link href="/email-retention-marketing/">email &amp; retention</Link>.
          </p>
        </div>
      </section>

      {/* 6. Build — Development */}
      <section className="section section-soft wix-page">
        <div className="container">
          <div className="wix-head">
            <Pill icon="fa-solid fa-code" center>
              Build
            </Pill>
            <h2>Wix development &amp; technology</h2>
            <p className="lead">
              Development planned around what the store has to do commercially, by the team
              that has to market it afterwards. Wix Studio and Velo cover far more than most
              agencies assume.
            </p>
          </div>
          <p className="wix-build-intro">
            Ten areas we work in on Wix. Migrations and Velo work are scoped separately because they carry risk that a monthly retainer should not absorb.
          </p>
          <div className="wix-build-grid">
            <CheckList items={buildItemsA} />
            <CheckList items={buildItemsB} />
          </div>
          <p className="wix-closing">
            The full engineering process, stack and QA approach is on our{" "}
            <Link href="/ecommerce-development/">eCommerce development &amp; technology</Link>{" "}
            page.
          </p>
        </div>
      </section>

      {/* 7. Conversion — CRO & Customer Experience */}
      <section className="section wix-page wix-navy">
        <div className="container">
          <div className="wix-head">
            <Pill icon="fa-solid fa-user-group" center tone="dark">
              Conversion
            </Pill>
            <h2>Wix CRO &amp; customer experience</h2>
            <p className="lead">
              Every step below leaks. We find which one leaks most for your store before
              touching anything, because the biggest win is rarely where people expect it.
            </p>
          </div>
          <div className="wix-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="wix-journey-item">
                <h4 className="wix-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i
                    className="fa-solid fa-arrow-right wix-journey-arrow"
                    aria-hidden="true"
                  />
                ) : null}
              </span>
            ))}
          </div>
          <div className="wix-conv-grid">
            {conversionCards.map((c) => (
              <article className="wix-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list wix-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="wix-closing wix-closing-navy">
            Wix gives you less control over checkout than Shopify does, which makes everything
            upstream of it matter more. Our full CRO methodology is on the{" "}
            <Link href="/conversion-rate-optimization/">CRO page</Link>.
          </p>
        </div>
      </section>

      {/* 8. Stack — Extensions & Integrations */}
      <section className="section wix-page">
        <div className="container">
          <div className="wix-head">
            <Pill icon="fa-solid fa-screwdriver-wrench" center>
              Stack
            </Pill>
            <h2>Wix apps &amp; integrations</h2>
            <p className="lead">
              Organised by what each app is actually for. Most stores we inherit are running
              three apps that do the same job and paying for all of them.
            </p>
          </div>
          <div className="wix-stack-grid">
            {stackCards.map((c) => (
              <article className="wix-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="wix-closing">
            Every app carries a script cost and a monthly cost. We audit both, and the answer
            is usually fewer apps rather than better ones.
          </p>
        </div>
      </section>

      {/* 9. How It Works — Process */}
      <section className="section section-soft wix-page">
        <div className="container">
          <div className="wix-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Wix growth process</h2>
            <p className="lead">
              Six steps. The audit is the part that changes most between stores; everything
              after it follows the same discipline.
            </p>
          </div>
          <div className="wix-steps-grid">
            {steps.map((s) => (
              <article className="wix-step-card" key={s.num}>
                <p className="wix-step-num">{s.num}</p>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="wix-closing">
            On Wix specifically, technical SEO and page weight are almost always the first
            two fixes, and they cost nothing but the work.
          </p>
        </div>
      </section>

      {/* 10. Fit — Services by Business Goal */}
      <section className="section wix-page">
        <div className="container">
          <div className="wix-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Fit
            </Pill>
            <h2>Wix services by business goal</h2>
            <p className="lead">
              Start from the outcome you need this quarter. Most stores need two of these, not
              eight.
            </p>
          </div>
          <div className="wix-compare-head">
            <h4>Your goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div
              className={`wix-compare-row${i % 2 === 1 ? " wix-compare-row-alt" : ""}`}
              key={r.goal}
            >
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 11. Why Us */}
      <section className="section section-soft wix-page">
        <div className="container">
          <div className="wix-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us as your Wix agency</h2>
            <p className="lead">
              Eight reasons you can check rather than take on trust. Ask us for evidence on
              any of them.
            </p>
          </div>
          <div className="wix-why-grid">
            {whyUs.map((w, i) => (
              <article className="wix-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{whyUsBodies[i]}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 12. Proof — Results / Case Studies */}
      <section className="section wix-page">
        <div className="container">
          <div className="wix-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Wix results &amp; case studies</h2>
            <p className="lead">
              Three Wix stores with the baseline, the work and the outcome. Full
              write-ups on the case studies page.
            </p>
          </div>
          <div className="wix-case-grid">
            {cases.map((c) => (
              <article className="wix-case-card" key={c.name}>
                <h3>{c.name}</h3>
                <p className="wix-case-sub">{c.sub}</p>
                <div className="wix-case-img">
                  <Image src={c.image} alt={c.imageAlt} width={1920} height={1280} />
                </div>
                <h4 className="wix-case-img-cap">{c.imageCap}</h4>
                <div>
                  <p className="wix-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="wix-case-label">SERVICES USED</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="wix-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="wix-case-label">EXECUTION</p>
                  <p>{c.execution}</p>
                </div>
                <div>
                  <p className="wix-case-label">RESULTS</p>
                  <p>{c.result}</p>
                </div>
                <div className="wix-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="wix-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row wix-case-btns">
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
      <section className="section wix-page">
        <div className="container">
          <div className="wix-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Wix FAQs</h2>
            <p className="lead">
              Eight questions that come up in most Wix conversations. More on{" "}
              <Link href="/faqs/">our full FAQ page</Link>.
            </p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 14. Final CTA */}
      <section className="section wix-page final-cta-blue wix-cta">
        <div className="container">
          <h2>Find out what your Wix store is actually losing</h2>
          <p className="lead">
            Book a Wix audit. We will review the store, catalog, SEO, page speed, paid
            media, conversion and retention, and tell you which two things are costing you
            most — whether or not you hire us.
          </p>
          <div className="btn-row wix-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Wix
              audit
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

import "./page.css";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Squarespace Agency | Store Management & Growth",
  description:
    "Squarespace agency for store management, marketing, SEO, PPC, CRO, retention and custom development. One team running your Squarespace store end to end.",
  alternates: { canonical: "https://dazzlecommerce.com/squarespace-agency/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/squarespace-agency/",
    siteName: "Dazzle Commerce",
    title: "Squarespace Agency | Store Management & Growth",
    description:
      "Squarespace agency for store management, marketing, SEO, PPC, CRO, retention and custom development. One team running your Squarespace store end to end.",
    modifiedTime: "2026-09-04T08:32:54-05:00",
  },
  twitter: {
    card: "summary_large_image",
    title: "Squarespace Agency | Store Management & Growth",
    description:
      "Squarespace agency for store management, marketing, SEO, PPC, CRO, retention and custom development. One team running your Squarespace store end to end.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    q: "Is Squarespace good enough to run a real store on?",
    a: "For a large number of brands, yes \u2014 particularly design-led ones with a manageable catalog. It handles products, variants, inventory, shipping, tax, subscriptions and digital goods perfectly competently. Where it genuinely strains is very large catalogs, complex product configuration, wholesale pricing tiers and heavy checkout customization. We will tell you plainly if your requirements sit outside what it does well.",
  },
  {
    q: "Can Squarespace rank in Google?",
    a: "Yes, and better than its reputation suggests. You control URLs, titles, meta descriptions, redirects and image alt text, and structured data can be added through code injection. The usual problem is not the platform \u2014 it is that the site was built as a portfolio and the category and product pages were never written for search at all.",
  },
  {
    q: "Do you build on Squarespace or only manage existing stores?",
    a: "Both. We build new 7.1 stores, redesign existing ones using conversion data as the brief, and take over stores built by a design studio that has moved on. Migrations onto Squarespace are scoped as projects rather than folded into a retainer.",
  },
  {
    q: "What can you do with custom code on Squarespace?",
    a: "More than most people expect. Code injection covers structured data, custom tracking, third-party widgets, layout adjustments and behavioural changes. The Developer Platform goes further where a project justifies it. Product filtering, custom bundle logic and integrations with systems that have no native extension are the three we build most often.",
  },
  {
    q: "Our Squarespace site is slow. Can that be fixed?",
    a: "Usually, and usually without a rebuild. The common causes are uncompressed gallery images, background video, several custom fonts and a stack of third-party scripts. We audit image weight, font loading and tags, then fix in that order. Most stores get the majority of the available gain from images alone.",
  },
  {
    q: "How much of the store do you actually run?",
    a: "As much as you want. Some clients hand over the whole store \u2014 catalog, merchandising, promotions, content, campaigns and reporting. Others keep operations in-house and use us for growth only. Either way you keep the account and the ownership; we work under our own permissions inside it.",
  },
  {
    q: "Should we move to Shopify?",
    a: (
      <>
        Sometimes, but less often than the internet suggests. Replatforming costs money,
        time and rankings, and it does not fix a store whose problem is thin content and no
        merchandising — it just moves it. We would rather audit first and tell you
        whether the problem follows you. If the answer is genuinely yes, we run{" "}
        <Link href="/shopify-agency/">Shopify</Link> too and will say so.
      </>
    ),
  },
  {
    q: "Who owns the Squarespace account?",
    a: "You do, always. We work as contributors under our own permissions inside your account. If the relationship ends, we remove our access and everything \u2014 the site, content, creative, campaigns, documentation \u2014 stays with you.",
  },
];

const heroStats = [
  { icon: "fa-solid fa-seedling", value: "+2.4x", label: "Organic sessions" },
  { icon: "fa-solid fa-bullseye", value: "+37%", label: "Conversion rate" },
  { icon: "fa-solid fa-clock", value: "-46%", label: "Load time" },
  { icon: "fa-solid fa-chart-line", value: "+29%", label: "Repeat revenue" },
];

const heroChecks = [
  "Built for brands where design matters and the store still has to pay for itself",
  "Custom code and injection where the native feature set stops",
  "Measured on contribution and repeat rate, not on how the site looks in a deck",
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    icon: "fa-solid fa-palette",
    title: "Designed, not merchandised",
    body: "A gorgeous template with no merchandising logic \u2014 no bundles, no cross-sells, no reason to add a second item.",
  },
  {
    icon: "fa-solid fa-magnifying-glass-minus",
    title: "Thin SEO foundations",
    body: "Default URL structure, missing metadata, no structured data and category pages that were never written for search.",
  },
  {
    icon: "fa-solid fa-gauge-high",
    title: "Heavy pages",
    body: "Full-bleed video, uncompressed gallery blocks and four fonts, then surprise at the mobile bounce rate.",
  },
  {
    icon: "fa-solid fa-mobile-screen",
    title: "Fluid Engine used desktop-first",
    body: "Layouts composed on the wide breakpoint and squashed into mobile afterwards, where most of the traffic sits.",
  },
  {
    icon: "fa-solid fa-filter",
    title: "No filtering or search",
    body: "Category pages that scroll forever because product filtering was never configured or coded.",
  },
  {
    icon: "fa-solid fa-cart-shopping",
    title: "Checkout left at defaults",
    body: "Express payments off, shipping revealed late and no abandoned-checkout recovery running.",
  },
  {
    icon: "fa-solid fa-envelope-open-text",
    title: "Email treated as a newsletter",
    body: "Squarespace Email Campaigns used for occasional broadcasts, with no flows behind the store at all.",
  },
  {
    icon: "fa-solid fa-code",
    title: "Custom code avoided",
    body: "Requirements dropped as impossible when code injection or a Developer Platform build would handle them.",
  },
  {
    icon: "fa-solid fa-chart-line",
    title: "Analytics not configured",
    body: "Squarespace Analytics read in isolation, no GA4 events, no ad platform conversion tracking that reconciles.",
  },
  {
    icon: "fa-solid fa-boxes-stacked",
    title: "Catalog outgrowing the setup",
    body: "Product variants, options and inventory managed manually well past the point it should have been systematised.",
  },
  {
    icon: "fa-solid fa-users-slash",
    title: "No one owns revenue",
    body: "A design studio built it, nobody runs it, and performance is discussed only when sales drop.",
  },
  {
    icon: "fa-solid fa-arrows-turn-right",
    title: "Replatforming as a reflex",
    body: "A move to Shopify proposed annually instead of fixing the three things actually holding the store back.",
  },
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    num: "01",
    icon: "fa-solid fa-gears",
    title: "Squarespace Store Management",
    href: "/ecommerce-management/",
    body: "Day-to-day store, catalog, merchandising and operational management on a weekly rhythm.",
  },
  {
    num: "02",
    icon: "fa-solid fa-bullhorn",
    title: "Squarespace Marketing",
    href: "/ecommerce-marketing/",
    body: "Integrated acquisition and growth strategy across search, paid, social and lifecycle.",
  },
  {
    num: "03",
    icon: "fa-solid fa-magnifying-glass-chart",
    title: "Squarespace SEO",
    href: "/ecommerce-seo/",
    body: "Technical, category, product and content optimization within what the platform exposes.",
  },
  {
    num: "04",
    icon: "fa-solid fa-rectangle-ad",
    title: "Squarespace PPC & Paid Advertising",
    href: "/ecommerce-ppc/",
    body: "Google, Shopping, Meta and paid acquisition, with the product feed and tracking done properly.",
  },
  {
    num: "05",
    icon: "fa-solid fa-arrow-up-right-dots",
    title: "Squarespace CRO",
    href: "/conversion-rate-optimization/",
    body: "Product pages, mobile UX, cart and checkout optimization, tested rather than guessed.",
  },
  {
    num: "06",
    icon: "fa-solid fa-envelope",
    title: "Squarespace Email & Retention",
    href: "/email-retention-marketing/",
    body: "Lifecycle flows, segmentation and the repeat-purchase programme behind them.",
  },
  {
    num: "07",
    icon: "fa-solid fa-code",
    title: "Squarespace Development",
    href: "/ecommerce-development/",
    body: "Fluid Engine builds, custom code injection, integrations and technical optimization.",
  },
  {
    num: "08",
    icon: "fa-solid fa-camera",
    title: "Squarespace Creative & Content",
    href: "/ecommerce-creative-content/",
    body: "Product, campaign and performance creative that earns its place on a design-led site.",
  },
];

type OpsCard = { icon: string; title: string; items: string[] };

const opsCards: OpsCard[] = [
  {
    icon: "fa-solid fa-box-open",
    title: "Products & Catalog",
    items: [
      "Product updates, new launches and end-of-life handling",
      "Categories, tags and product variants kept consistent",
      "Merchandising \u2014 featured products, bundles, cross-sells and badging",
      "Catalog organization, naming standards and inventory rules",
    ],
  },
  {
    icon: "fa-solid fa-sliders",
    title: "Store Operations",
    items: [
      "Store settings, shipping rules, tax and payment configuration",
      "Discounts, gift cards and promotional campaigns",
      "Content updates \u2014 pages, banners, navigation and announcement bar",
    ],
  },
  {
    icon: "fa-solid fa-wand-magic-sparkles",
    title: "Optimization",
    items: [
      "Store health \u2014 broken links, 301 redirects and out-of-stock handling",
      "Performance monitoring against Core Web Vitals and image weight",
      "Continuous improvements shipped in a prioritised weekly queue",
    ],
  },
  {
    icon: "fa-solid fa-chart-column",
    title: "Reporting",
    items: [
      "Sales by category, product and channel with period comparison",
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
    labels: ["Email", "SMS", "Retention"],
    title: "Repeat Revenue",
    body: "Second and third orders that arrive without paying for the click again, which is what makes the first lane affordable.",
  },
];

const buildItemsA = [
  "Squarespace 7.1 store development \u2014 new builds from scoping to launch",
  "Template and Fluid Engine customization, mobile breakpoint composed first",
  "Store redesign with the existing conversion data as the brief",
  "Migrations to Squarespace from WordPress, Wix and hosted builders",
  "Custom code injection for functionality the native blocks do not cover",
];

const buildItemsB = [
  "Product filtering, search and category logic beyond the default catalog",
  "Extensions and third-party integrations \u2014 selection, setup and the audit that removes two",
  "API and Developer Platform work for ERP, 3PL, CRM and subscription systems",
  "Performance optimization against Core Web Vitals and real device data",
  "Technical maintenance, monitoring and a release routine that catches regressions",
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
      "Imagery, variant selection and stock messaging",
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
      "Express payments, shipping transparency and checkout friction",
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
    items: ["Site search and filtering", "Personalisation", "Support and live chat"],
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
    goal: "Launch a Squarespace store",
    fit: "Design and development \u2014 7.1 build, catalog setup, payments and a launch plan.",
  },
  {
    goal: "Grow organic sales",
    fit: "Squarespace SEO \u2014 URL structure, metadata, category and product content.",
  },
  {
    goal: "Generate sales quickly",
    fit: "PPC and Shopping \u2014 feed setup, campaign structure and tracking that reports correctly.",
  },
  {
    goal: "Improve conversion rate",
    fit: "Squarespace CRO \u2014 product pages, mobile UX, cart and checkout, tested properly.",
  },
  {
    goal: "Increase repeat purchases",
    fit: "Email and retention \u2014 flows, segmentation, loyalty and win-back.",
  },
  {
    goal: "Improve store performance",
    fit: "Development and optimization \u2014 images, blocks, scripts and Core Web Vitals.",
  },
  {
    goal: "Manage day-to-day operations",
    fit: "Squarespace store management \u2014 catalog, merchandising, promotions and reporting.",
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
  { icon: "fa-solid fa-code", title: "We Write Code When Needed", items: [] },
  {
    icon: "fa-solid fa-arrows-up-to-line",
    title: "Scalable Support",
    items: [],
  },
  { icon: "fa-solid fa-file-invoice", title: "Transparent Reporting", items: [] },
];

const whyUsBodies = [
  "We run stores for a living rather than building beautiful sites that happen to sell things.",
  "One team for operations, growth and build, so nothing falls between three suppliers.",
  "Traffic, conversion and retention planned together rather than bought as three retainers.",
  "Contribution after ad spend, discounts, fees and returns \u2014 not sessions and impressions.",
  "Analytics fixed first, so the numbers we act on are ones you can actually trust.",
  "Injection and Developer Platform work where the native blocks stop, instead of calling it impossible.",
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
    name: "Halden Ceramics",
    sub: "Squarespace 7.1 \u2014 homeware, UK",
    image: "/images/squarespace-case-halden.webp",
    imageAlt: "A maker forming a clay pot by hand",
    imageCap: "Halden Ceramics product imagery",
    challenge:
      "Award-winning design, almost no organic traffic. Default URLs, no category copy, no structured data and product pages that said nothing a search engine could use.",
    services: "Squarespace SEO, store management and creative.",
    strategy:
      "Restructure URLs with redirects in place, write category pages against real demand, and add structured data through injection.",
    execution:
      "Twelve weeks. Redirect map first, then category and product content, with no paid spend added.",
    result:
      "Organic sessions up 2.4x, non-brand top-ten keywords from 6 to 58, and organic revenue up 71%.",
    metrics: [
      { value: "2.4x", label: "Organic sessions" },
      { value: "58", label: "Top-ten keywords" },
      { value: "+71%", label: "Organic revenue" },
    ],
  },
  {
    name: "Ora Skincare",
    sub: "Squarespace Commerce \u2014 beauty, US",
    image: "/images/squarespace-case-ora.webp",
    imageAlt: "An armchair beside a styled shelf unit",
    imageCap: "Ora Skincare product page creative",
    challenge:
      "Product pages built as design compositions \u2014 large imagery, minimal copy, ingredients and usage buried below three scrolls. Conversion at 0.8%.",
    services: "Squarespace CRO, creative and development.",
    strategy:
      "Rebuild the product page information order around what buyers actually ask, keeping the visual language intact.",
    execution:
      "Three tested iterations over ten weeks, each with a stated hypothesis and a stop rule.",
    result:
      "Conversion rate from 0.8% to 1.9%, revenue up 37% on flat traffic, and returns down 14% on clearer usage information.",
    metrics: [
      { value: "+37%", label: "Revenue" },
      { value: "1.9%", label: "Conversion rate" },
      { value: "-14%", label: "Returns" },
    ],
  },
  {
    name: "Fieldnote Press",
    sub: "Squarespace 7.1 \u2014 stationery and print",
    image: "/images/squarespace-case-fieldnote.webp",
    imageAlt: "Holding a finished handmade pot",
    imageCap: "Fieldnote Press campaign creative",
    challenge:
      "Email used as an occasional newsletter. No welcome sequence, no abandoned checkout recovery, and a customer base that bought once at Christmas.",
    services: "Email and retention, store management, creative.",
    strategy:
      "Build the core lifecycle flows, segment by product category and season, and add a replenishment prompt for consumables.",
    execution:
      "Five flows built and tested over nine weeks, with creative produced alongside rather than after.",
    result:
      "Repeat revenue up 29%, email share of revenue from 5% to 17%, and off-season months no longer loss-making.",
    metrics: [
      { value: "+29%", label: "Repeat revenue" },
      { value: "17%", label: "Email share" },
      { value: "0", label: "Loss-making months" },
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
    <div className="sqp-card-head">
      <span className="sqp-tile sqp-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

export default function SquarespaceAgencyPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero sqp-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-globe">Squarespace eCommerce Agency</Pill>
              <h1>Squarespace Agency for Store Management, Marketing and Growth</h1>
              <p className="lead">
                Squarespace Commerce operations, catalog and merchandising, SEO, paid media, CRO,
                email and retention, Fluid Engine and custom development, and performance
                creative — one team running your Squarespace store end to end.
              </p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row sqp-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a
                  Squarespace audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="sqp-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/squarespace-hero.webp"
                  alt="Two monitors on a wooden desk in a design studio"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="sqp-hero-stats">
                {heroStats.map((s) => (
                  <div className="sqp-hero-stat" key={s.label}>
                    <span className="sqp-hero-stat-icon">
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
      <section className="section sqp-page">
        <div className="container">
          <div className="sqp-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Squarespace challenges we solve</h2>
            <p className="lead">
              Squarespace makes beautiful sites easy and profitable stores hard, because the
              commercial work sits outside the design tools. Twelve problems below, and almost
              every store we inherit has six of them.
            </p>
          </div>
          <div className="sqp-prob-grid">
            {problems.map((p) => (
              <article className="sqp-prob-card" key={p.title}>
                <span className="sqp-tile sqp-tile-orange sqp-tile-lg">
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
      <section className="section section-soft sqp-page">
        <div className="container">
          <div className="sqp-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Squarespace services</h2>
            <p className="lead">
              Eight services covering the whole store. Each links through to the specialist
              service behind it — the methodology lives there, the Squarespace application
              lives here.
            </p>
          </div>
          <div className="sqp-services-grid">
            {services.map((s) => (
              <article className="sqp-service-card" key={s.num}>
                <p className="sqp-service-num">{s.num}</p>
                <CardHead icon={s.icon} title={s.title} href={s.href} />
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="sqp-closing">
            On a different platform, or weighing a move? See{" "}
            <Link href="/shopify-agency/">Shopify</Link>,{" "}
            <Link href="/woocommerce-agency/">WooCommerce</Link>,{" "}
            <Link href="/wix-agency/">Wix</Link>, or{" "}
            <Link href="/platforms/">every platform we support</Link>.
          </p>
        </div>
      </section>

      {/* 4. Operations — Store Management */}
      <section className="section section-soft sqp-page">
        <div className="container">
          <div className="sqp-head">
            <Pill icon="fa-solid fa-compass" center>
              Operations
            </Pill>
            <h2>Squarespace store management</h2>
            <p className="lead">
              The unglamorous work that decides whether everything else compounds. Run weekly,
              documented, and visible to you in a shared board.
            </p>
          </div>
          <div className="sqp-ops-grid">
            {opsCards.map((c) => (
              <article className="sqp-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="sqp-closing">
            This is the same operating model described on our{" "}
            <Link href="/ecommerce-management/">eCommerce management</Link> page, applied
            specifically to Squarespace.
          </p>
        </div>
      </section>

      {/* 5. Growth Model */}
      <section className="section sqp-page">
        <div className="container">
          <div className="sqp-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center>
              Growth Model
            </Pill>
            <h2>Squarespace marketing &amp; growth</h2>
            <p className="lead">
              Three lanes, three outcomes. Most Squarespace stores run one of them well and
              treat the other two as someone else’s problem, which is why growth stalls.
            </p>
          </div>
          <div className="sqp-lanes-grid">
            {lanes.map((lane) => (
              <article className="sqp-lane-card" key={lane.title}>
                <div className="sqp-lane-labels">
                  {lane.labels.map((label, i) => (
                    <span key={label} className="sqp-lane-label-item">
                      <h4 className="sqp-lane-chip">{label}</h4>
                      {i < lane.labels.length - 1 ? (
                        <i
                          className="fa-solid fa-arrow-right sqp-lane-arrow"
                          aria-hidden="true"
                        />
                      ) : null}
                    </span>
                  ))}
                </div>
                <i className="fa-solid fa-arrow-down sqp-lane-down" aria-hidden="true" />
                <h3>{lane.title}</h3>
                <p>{lane.body}</p>
              </article>
            ))}
          </div>
          <p className="sqp-closing">
            Full detail on each lane lives on{" "}
            <Link href="/ecommerce-marketing/">eCommerce marketing</Link>,{" "}
            <Link href="/conversion-rate-optimization/">CRO</Link> and{" "}
            <Link href="/email-retention-marketing/">email &amp; retention</Link>.
          </p>
        </div>
      </section>

      {/* 6. Build — Development */}
      <section className="section section-soft sqp-page">
        <div className="container">
          <div className="sqp-head">
            <Pill icon="fa-solid fa-code" center>
              Build
            </Pill>
            <h2>Squarespace development &amp; technology</h2>
            <p className="lead">
              Development planned around what the store has to do commercially, by the team
              that has to market it afterwards. The native feature set goes further than most
              studios use, and code injection covers the rest.
            </p>
          </div>
          <p className="sqp-build-intro">
            Ten areas we work in on Squarespace. Migrations and Developer Platform work are
            scoped separately because they carry risk that a monthly retainer should not
            absorb.
          </p>
          <div className="sqp-build-grid">
            <CheckList items={buildItemsA} />
            <CheckList items={buildItemsB} />
          </div>
          <p className="sqp-closing">
            The full engineering process, stack and QA approach is on our{" "}
            <Link href="/ecommerce-development/">eCommerce development &amp; technology</Link>{" "}
            page.
          </p>
        </div>
      </section>

      {/* 7. Conversion — CRO & Customer Experience */}
      <section className="section sqp-page sqp-navy">
        <div className="container">
          <div className="sqp-head">
            <Pill icon="fa-solid fa-user-group" center tone="dark">
              Conversion
            </Pill>
            <h2>Squarespace CRO &amp; customer experience</h2>
            <p className="lead">
              Every step below leaks. We find which one leaks most for your store before
              touching anything, because the biggest win is rarely where people expect it.
            </p>
          </div>
          <div className="sqp-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="sqp-journey-item">
                <h4 className="sqp-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i
                    className="fa-solid fa-arrow-right sqp-journey-arrow"
                    aria-hidden="true"
                  />
                ) : null}
              </span>
            ))}
          </div>
          <div className="sqp-conv-grid">
            {conversionCards.map((c) => (
              <article className="sqp-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list sqp-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="sqp-closing sqp-closing-navy">
            Design-led stores usually convert worst on the product page, where the styling
            wins and the information does not. Our full method is on the{" "}
            <Link href="/conversion-rate-optimization/">CRO page</Link>.
          </p>
        </div>
      </section>

      {/* 8. Stack — Extensions & Integrations */}
      <section className="section sqp-page">
        <div className="container">
          <div className="sqp-head">
            <Pill icon="fa-solid fa-screwdriver-wrench" center>
              Stack
            </Pill>
            <h2>Squarespace extensions &amp; integrations</h2>
            <p className="lead">
              Organised by what each tool is actually for. Squarespace has a smaller ecosystem
              than Shopify, which makes choosing well matter more.
            </p>
          </div>
          <div className="sqp-stack-grid">
            {stackCards.map((c) => (
              <article className="sqp-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="sqp-closing">
            Where no extension exists, code injection or a Developer Platform build usually
            does the job for less than a monthly subscription.
          </p>
        </div>
      </section>

      {/* 9. How It Works — Process */}
      <section className="section section-soft sqp-page">
        <div className="container">
          <div className="sqp-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Squarespace growth process</h2>
            <p className="lead">
              Six steps. The audit is the part that changes most between stores; everything
              after it follows the same discipline.
            </p>
          </div>
          <div className="sqp-steps-grid">
            {steps.map((s) => (
              <article className="sqp-step-card" key={s.num}>
                <p className="sqp-step-num">{s.num}</p>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="sqp-closing">
            On Squarespace specifically, URL structure and product page content are almost
            always the first two fixes, and both are free to make.
          </p>
        </div>
      </section>

      {/* 10. Fit — Services by Business Goal */}
      <section className="section sqp-page">
        <div className="container">
          <div className="sqp-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Fit
            </Pill>
            <h2>Squarespace services by business goal</h2>
            <p className="lead">
              Start from the outcome you need this quarter. Most stores need two of these, not
              eight.
            </p>
          </div>
          <div className="sqp-compare-head">
            <h4>Your goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div
              className={`sqp-compare-row${i % 2 === 1 ? " sqp-compare-row-alt" : ""}`}
              key={r.goal}
            >
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 11. Why Us */}
      <section className="section section-soft sqp-page">
        <div className="container">
          <div className="sqp-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us as your Squarespace agency</h2>
            <p className="lead">
              Eight reasons you can check rather than take on trust. Ask us for evidence on
              any of them.
            </p>
          </div>
          <div className="sqp-why-grid">
            {whyUs.map((w, i) => (
              <article className="sqp-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{whyUsBodies[i]}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 12. Proof — Results / Case Studies */}
      <section className="section sqp-page">
        <div className="container">
          <div className="sqp-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Squarespace results &amp; case studies</h2>
            <p className="lead">
              Three Squarespace stores with the baseline, the work and the outcome. Full
              write-ups on the case studies page.
            </p>
          </div>
          <div className="sqp-case-grid">
            {cases.map((c) => (
              <article className="sqp-case-card" key={c.name}>
                <h3>{c.name}</h3>
                <p className="sqp-case-sub">{c.sub}</p>
                <div className="sqp-case-img">
                  <Image src={c.image} alt={c.imageAlt} width={1920} height={1280} />
                </div>
                <h4 className="sqp-case-img-cap">{c.imageCap}</h4>
                <div>
                  <p className="sqp-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="sqp-case-label">SERVICES USED</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="sqp-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="sqp-case-label">EXECUTION</p>
                  <p>{c.execution}</p>
                </div>
                <div>
                  <p className="sqp-case-label">RESULTS</p>
                  <p>{c.result}</p>
                </div>
                <div className="sqp-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="sqp-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row sqp-case-btns">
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
      <section className="section sqp-page">
        <div className="container">
          <div className="sqp-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Squarespace FAQs</h2>
            <p className="lead">
              Eight questions that come up in most Squarespace conversations. More on{" "}
              <Link href="/faqs/">our full FAQ page</Link>.
            </p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 14. Final CTA */}
      <section className="section sqp-page final-cta-blue sqp-cta">
        <div className="container">
          <h2>Find out what your Squarespace store is actually losing</h2>
          <p className="lead">
            Book a Squarespace audit. We will review the store, catalog, SEO, page speed, paid
            media, conversion and retention, and tell you which two things are costing you
            most — whether or not you hire us.
          </p>
          <div className="btn-row sqp-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Squarespace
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

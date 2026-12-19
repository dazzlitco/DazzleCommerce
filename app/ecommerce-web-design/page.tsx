import "./page.css";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";

export const metadata: Metadata = {
  title: "eCommerce Web Design Agency | UX & Templates",
  description:
    "UX research, information architecture, wireframes, accessible templates and a design system for online stores. Measured per template, handed over as components.",
  alternates: { canonical: "https://dazzlecommerce.com/ecommerce-web-design/" },
  openGraph: {
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/ecommerce-web-design/",
    siteName: "Dazzle Commerce",
    title: "eCommerce Web Design Agency | UX & Templates",
    description:
      "UX research, information architecture, wireframes, accessible templates and a design system for online stores. Measured per template, handed over as components.",
    images: [
      {
        url: "/images/ecommerce-web-design-hero.webp",
        width: 1200,
        height: 800,
        alt: "Two people reviewing a design on a desktop screen",
      },
    ],
    modifiedTime: "2026-10-09T11:17:52-05:00",
  },
  twitter: {
    card: "summary_large_image",
    title: "eCommerce Web Design Agency | UX & Templates",
    description:
      "UX research, information architecture, wireframes, accessible templates and a design system for online stores. Measured per template, handed over as components.",
    images: ["/images/ecommerce-web-design-hero.webp"],
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    q: "How is this different from your development service?",
    a: "Design decides what the store should do and how it should behave; development makes it exist. They are usually bought together and they are genuinely different work: one produces research, architecture, templates and a design system, the other produces a working storefront, integrations and a release process. If your problem is that pages are slow or the platform cannot do something, that is development. If the pages work and customers still leave, that is this.",
  },
  {
    q: "Do we need a full redesign?",
    a: "Usually not, and we will say so. Most stores we review need three or four templates rebuilt rather than a full redesign — typically category, product and checkout — because those carry the revenue and are where the research points. A full rebuild is the right answer when you are replatforming anyway, when the navigation cannot carry the catalogue any more, or when there is no system and every page is bespoke.",
  },
  {
    q: "What does eCommerce web design cost?",
    a: (
      <>
        It depends on how many templates are in scope, whether a design system exists
        already, and whether research has to be done from scratch. A template programme on
        an existing store is the smallest piece of work here; a full replatform design is
        several times that; a design system on its own sits between them. We scope from the
        audit rather than quoting a package, and{" "}
        <Link href="/pricing/">our pricing page</Link> explains the approach.
      </>
    ),
  },
  {
    q: "How is this different from hiring a design studio?",
    a: "A studio optimises for the work looking right, and it is usually judged at presentation. We optimise for what the templates do to conversion rate and revenue per session, because the same team runs the store afterwards. In practice that changes three things: research comes before layout, every state gets designed rather than just the happy path, and we agree the number the work will be judged against before we start.",
  },
  {
    q: "Do you build what you design?",
    a: (
      <>
        We can, and often do, but it is a separate decision. Our{" "}
        <Link href="/ecommerce-development/">development team</Link> works on Shopify,
        WooCommerce, BigCommerce and Adobe Commerce, and taking both halves means nobody
        argues about whether a handover was complete. If you have an in-house team or an
        existing agency, we hand over to them and we do not make that awkward — the design
        system is documented for exactly that case.
      </>
    ),
  },
  {
    q: "What do you hand over?",
    a: "Editable source files, a design system with tokens and components, documented states for every template including empty, loading and error, accessibility annotations, and the written rationale for the decisions we made. Not a PDF of screenshots. The test we hold ourselves to is whether a developer who has never spoken to us could build it correctly from what we handed over.",
  },
  {
    q: "Is accessibility really necessary?",
    a: "Yes, for two reasons. It is a legal requirement in a growing number of markets, and the exposure sits with the retailer rather than the agency. Commercially it also overlaps almost entirely with good design: contrast, target sizes, focus order, clear labels and keyboard operation help every customer on a phone in bright sunlight, not only screen-reader users. We design to WCAG 2.2 AA because retrofitting it later costs several times more than building it in.",
  },
  {
    q: "How is a redesign measured?",
    a: "Against the baseline agreed before we start: conversion rate and revenue per session per template and per device, funnel progression between steps, Core Web Vitals, and an accessibility pass. We report the templates that got worse as well as the ones that improved, because a redesign almost never moves everything in one direction and pretending otherwise makes the next decision worse.",
  },
];

const heroChecks = [
  "Research before layout: your own session data, search queries and funnel drops",
  "A design system handed over as components your developers can actually build",
  "WCAG 2.2 AA as a build standard, not an audit you fail after launch",
];

const heroCards = [
  { title: "Research", body: "Before a single layout", icon: "fa-solid fa-image" },
  { title: "WCAG 2.2", body: "AA as the build standard", icon: "fa-solid fa-chart-line" },
  { title: "Components", body: "Handed over, not screenshots", icon: "fa-solid fa-file-code" },
  { title: "Mobile first", body: "Designed on the handset, not the monitor", icon: "fa-solid fa-pen-nib" },
];

const problems = [
  {
    title: "It started with the homepage",
    body: "The page that gets the design budget is the page that carries the least revenue. Category and product templates are where buying decisions happen and where the work usually is not.",
    icon: "fa-solid fa-house",
  },
  {
    title: "No research went into it",
    body: "A redesign based on internal preference and a competitor screenshot. Nobody looked at the session recordings, the on-site search queries or where the funnel actually drops.",
    icon: "fa-solid fa-magnifying-glass",
  },
  {
    title: "Designed on a desktop monitor",
    body: "Signed off at 1440px by people on fast connections, then shipped to an audience that is three-quarters mobile on mid-range handsets.",
    icon: "fa-solid fa-desktop",
  },
  {
    title: "Delivered as pictures, not components",
    body: "Flat mockups of twelve screens, handed to developers who then invent the other two hundred states the catalogue actually needs.",
    icon: "fa-solid fa-image",
  },
  {
    title: "Accessibility came up after launch",
    body: "Contrast, focus states, target sizes and keyboard order treated as a remediation project rather than a design constraint. It costs several times more to retrofit.",
    icon: "fa-solid fa-universal-access",
  },
  {
    title: "Nobody designed the empty and error states",
    body: "Out of stock, no search results, a declined card, a slow image. The states nobody mocked up are the ones that lose the order.",
    icon: "fa-solid fa-triangle-exclamation",
  },
  {
    title: "It is unmaintainable by marketers",
    body: "A design that needs a developer for every landing page means the team stops shipping, and the site slowly diverges from the system it was designed around.",
    icon: "fa-solid fa-screwdriver-wrench",
  },
  {
    title: "No baseline was measured first",
    body: "Without before-and-after numbers per template and per device, nobody can say whether the redesign helped, and the next one will be argued on taste too.",
    icon: "fa-solid fa-chart-simple",
  },
];

const services = [
  {
    title: "UX Research & Funnel Review",
    body: "Session recordings, heatmaps, on-site search queries and funnel drops read per device, before any layout exists.",
    icon: "fa-solid fa-file-lines",
  },
  {
    title: "Information Architecture",
    body: "Navigation, category hierarchy, filtering and on-site search structured around how your customers actually search rather than how the catalogue is organised internally.",
    icon: "fa-solid fa-camera",
  },
  {
    title: "Wireframes & Prototypes",
    body: "Low-fidelity structure agreed before visual design, then clickable prototypes tested on real handsets.",
    icon: "fa-solid fa-bullseye",
  },
  {
    title: "Template & Page Design",
    body: "Category, product, basket, checkout, search and account templates — including the empty, loading and error states.",
    icon: "fa-solid fa-hashtag",
  },
  {
    title: "Design Systems",
    body: "Tokens, components and documented states, handed over as something your developers build from and your marketers can extend.",
    icon: "fa-solid fa-envelope-open-text",
  },
  {
    title: "Accessibility Design",
    body: "Contrast, focus states, target sizes, keyboard order and screen-reader semantics designed in to WCAG 2.2 AA rather than remediated afterwards.",
    icon: "fa-solid fa-store",
  },
  {
    title: "Replatform & Redesign Design",
    body: "The design half of a migration, mapped template by template so nothing that currently converts quietly disappears in the move.",
    icon: "fa-solid fa-pen-nib",
  },
  {
    title: "Landing Page Design",
    body: "Campaign and paid-media landing pages built from the system, so marketers can ship them without a developer.",
    icon: "fa-solid fa-film",
  },
];

const templates = [
  {
    num: "01",
    title: "Category & listing",
    icon: "fa-solid fa-binoculars",
    points: [
      "Filtering and sort that works on a phone",
      "In-stock products in the first row",
      "Orienting copy above the grid",
      "Buying guidance below it",
    ],
  },
  {
    num: "02",
    title: "Product page",
    icon: "fa-solid fa-scale-balanced",
    points: [
      "Price, delivery date and stock above the fold",
      "Imagery that answers scale and fit",
      "Specifications and objections, not a blurb",
      "Variant selection that cannot be misread",
    ],
  },
  {
    num: "03",
    title: "Basket & checkout",
    icon: "fa-solid fa-cart-shopping",
    points: [
      "Delivery cost and date shown before the final step",
      "Guest checkout with equal visual weight",
      "Every field you do not use, removed",
      "Error and decline states designed, not inherited",
    ],
  },
  {
    num: "04",
    title: "Search & account",
    icon: "fa-solid fa-arrows-rotate",
    points: [
      "On-site search results that handle no-result queries",
      "Order tracking without a support ticket",
      "Returns initiated in the account area",
      "Reorder from history in two taps",
    ],
  },
];

const breakpoints = [
  { title: "Mobile", body: "Designed first, on a mid-range handset", icon: "fa-solid fa-store" },
  { title: "Tablet", body: "Where most grids quietly break", icon: "fa-brands fa-google" },
  { title: "Desktop", body: "More room, not a different experience", icon: "fa-brands fa-meta" },
  { title: "Dark mode", body: "Handled in tokens, not retrofitted", icon: "fa-brands fa-tiktok" },
  { title: "Accessibility", body: "WCAG 2.2 AA across every state", icon: "fa-brands fa-amazon" },
  { title: "Performance", body: "Image and layout budgets set in design", icon: "fa-solid fa-envelope" },
  { title: "Localisation", body: "Room for longer strings and RTL", icon: "fa-solid fa-hashtag" },
];

const deliverables = [
  {
    title: "UX research findings",
    img: "/images/ecommerce-web-design-ux-research-findings.webp",
    alt: "A flat screen monitor in a design workspace",
  },
  {
    title: "Funnel analysis per device",
    img: "/images/ecommerce-web-design-funnel-analysis.webp",
    alt: "A white desk with a keyboard, mouse and other devices",
  },
  {
    title: "Information architecture map",
    img: "/images/portfolio-hero.webp",
    alt: "Desk at night with a laptop and lamp overlooking city lights",
  },
  {
    title: "Wireframes",
    img: "/images/ecommerce-web-design-wireframes.webp",
    alt: "Wooden desk with a monitor and keyboard in a design workspace",
  },
  {
    title: "Clickable prototype",
    img: "/images/ecommerce-web-design-clickable-prototype.webp",
    alt: "Two monitors on a wooden desk in a design studio",
  },
  {
    title: "Category template design",
    img: "/images/ecommerce-web-design-category-template.webp",
    alt: "A laptop on a plain surface",
  },
  {
    title: "Product template design",
    img: "/images/ecommerce-web-design-product-template.webp",
    alt: "A laptop open on a white desk",
  },
  {
    title: "Basket & checkout design",
    img: "/images/ecommerce-web-design-basket-checkout.webp",
    alt: "Laptop open on a wooden desk in a workspace",
  },
  {
    title: "Design system & components",
    img: "/images/ecommerce-web-design-design-system.webp",
    alt: "A laptop, mouse and phone laid out on a desk for comparison",
  },
  {
    title: "Accessibility annotations",
    img: "/images/ecommerce-web-design-accessibility-annotations.webp",
    alt: "A laptop being used at a desk",
  },
  {
    title: "Landing page kit",
    img: "/images/ecommerce-web-design-landing-page-kit.webp",
    alt: "A flat screen monitor on a wooden desk",
  },
  {
    title: "Developer handover pack",
    img: "/images/ecommerce-web-design-developer-handover.webp",
    alt: "A person working on a laptop computer",
  },
];

const processSteps: { num: string; title: string; body: ReactNode }[] = [
  {
    num: "01",
    title: "Baseline",
    body: "Conversion rate, revenue per session and funnel drop-off recorded per template and per device before anything changes. This is the number the redesign will be judged against, agreed in writing first.",
  },
  {
    num: "02",
    title: "Research",
    body: "Session recordings, heatmaps, on-site search queries including the ones returning nothing, support tickets, and a usability pass on your current templates on real handsets.",
  },
  {
    num: "03",
    title: "Structure",
    body: "Information architecture, navigation and wireframes agreed before any visual design exists, because arguing about layout and colour at the same time is how both decisions get made badly.",
  },
  {
    num: "04",
    title: "Design",
    body: "Templates designed mobile-first, every state included, against a design system rather than as one-off screens. Accessibility and image-weight budgets applied as we go.",
  },
  {
    num: "05",
    title: "Handover",
    body: (
      <>
        Components, tokens and documented states handed to whoever builds it, with
        annotations for behaviour that a static file cannot show. Our{" "}
        <Link href="/ecommerce-development/">development team</Link> can take it, or
        yours can.
      </>
    ),
  },
  {
    num: "06",
    title: "Measure & iterate",
    body: (
      <>
        The baseline re-measured per template after launch, then{" "}
        <Link href="/conversion-rate-optimization/">conversion testing</Link> on what the
        data says to question. A redesign that is never measured cannot be defended or
        repeated.
      </>
    ),
  },
];

const designAgainstCol1 = [
  "Information architecture",
  "Filtering and on-site search",
  "Above-the-fold hierarchy",
  "Variant and stock clarity",
  "Delivery and returns messaging",
];

const designAgainstCol2 = [
  "Empty, loading and error states",
  "Target sizes and focus order",
  "Contrast and type scale",
  "Image weight budgets",
  "Component reuse across templates",
];

const measures = [
  {
    title: "Conversion rate",
    body: "Per template and per device, against the baseline agreed before we started.",
    icon: "fa-solid fa-hand-pointer",
  },
  {
    title: "Revenue per session",
    body: "Because a conversion rate can be lifted while the business earns less.",
    icon: "fa-solid fa-heart",
  },
  {
    title: "Funnel progression",
    body: "Category to product, product to basket, basket to order. The biggest relative drop is the work.",
    icon: "fa-solid fa-percent",
  },
  {
    title: "Core Web Vitals",
    body: "Design decides most of LCP. A heavier page is a design choice, not just a build one.",
    icon: "fa-solid fa-arrow-down-wide-short",
  },
  {
    title: "Accessibility",
    body: "Automated and manual checks against WCAG 2.2 AA, including keyboard-only completion of a purchase.",
    icon: "fa-solid fa-coins",
  },
];

const businessNeeds = [
  { need: "Conversion Is Flat", work: "Template programme, not a rebuild", icon: "fa-solid fa-rocket" },
  { need: "Mobile Converts at Half of Desktop", work: "Mobile-first template redesign", icon: "fa-solid fa-chart-line" },
  { need: "Replatforming", work: "Design mapped template by template", icon: "fa-solid fa-box-open" },
  { need: "Every Page Needs a Developer", work: "Design system & landing page kit", icon: "fa-solid fa-percent" },
  { need: "Failed an Accessibility Review", work: "Accessibility design & remediation", icon: "fa-solid fa-gem" },
  { need: "Catalogue Has Outgrown the Navigation", work: "Information architecture rework", icon: "fa-solid fa-store" },
  { need: "Brand Refresh Landing on the Store", work: "Design system rollout", icon: "fa-solid fa-heart" },
  { need: "Nobody Can Agree on a Redesign", work: "Research and baseline first", icon: "fa-solid fa-arrows-rotate" },
];

const whyUs = [
  {
    title: "We Measure the Redesign",
    body: "A baseline per template and per device agreed in writing before work starts, and re-measured after launch. Most redesigns are never judged, which is why the next one is argued on taste.",
    icon: "fa-solid fa-chart-simple",
  },
  {
    title: "Research Before Layout",
    body: "Your own session recordings, on-site search queries and funnel drops come first. We are not redesigning from a competitor screenshot.",
    icon: "fa-solid fa-magnifying-glass",
  },
  {
    title: "Templates, Not Pages",
    body: "A store is a handful of templates producing thousands of URLs. We design the templates and their states, not twelve hero screens.",
    icon: "fa-solid fa-table-cells",
  },
  {
    title: "Components, Not Screenshots",
    body: "Handover is a design system with tokens, components and documented states, so your developers build from it rather than interpreting it.",
    icon: "fa-solid fa-cubes",
  },
  {
    title: "Accessibility by Default",
    body: "WCAG 2.2 AA designed in across every state, including keyboard-only completion of a purchase. Retrofitting it after launch costs several times more.",
    icon: "fa-solid fa-universal-access",
  },
  {
    title: "Designed on the Handset",
    body: "Mobile first on a mid-range phone on mobile data, because that is the audience. Desktop gets more room, not a different experience.",
    icon: "fa-solid fa-mobile-screen",
  },
  {
    title: "The Team That Markets It",
    body: "The people designing the store also run its SEO, paid media and conversion testing, so nobody ships a template that cannot be marketed or measured.",
    icon: "fa-solid fa-people-group",
  },
  {
    title: "You Own the Files",
    body: "Editable source files, the design system and the written rationale, handed over whether or not we build it and whether or not you stay.",
    icon: "fa-solid fa-key",
  },
];

export default function EcommerceWebDesignPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero ewd-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-camera">Design &amp; UX</Pill>
              <h1>eCommerce Web Design Built Around the Decision to Buy</h1>
              <p className="lead">
                User research, information architecture, wireframes, a design system and
                accessible templates for online stores — designed by the team that then has to
                market the store and defend its conversion rate. We are an eCommerce web design
                agency that measures the work, not a studio that presents it.
              </p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row ewd-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Get a UX audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  How we scope and price{" "}
                  <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="ewd-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/ecommerce-web-design-hero.webp"
                  alt="Two people reviewing a design on a desktop screen"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="ewd-hero-cards">
                {heroCards.map((c) => (
                  <div className="ewd-hero-card" key={c.title}>
                    <span className="ewd-hero-card-icon">
                      <i className={c.icon} aria-hidden="true" />
                    </span>
                    <div>
                      <h3>{c.title}</h3>
                      <span>{c.body}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. The Problem */}
      <section className="section ewd-page">
        <div className="container">
          <Pill icon="fa-solid fa-triangle-exclamation" center>
            The Problem
          </Pill>
          <h2>Why eCommerce stores get redesigned and convert no better</h2>
          <p className="lead">
            Eight reasons a redesign fails to move the number. Almost none of them is a taste
            problem, which is the difference between an eCommerce design agency and a studio
            that delivers a beautiful homepage and no category template.
          </p>
          <div className="ewd-grid">
            {problems.map((p) => (
              <article className="ewd-card ewd-iconbox-card" key={p.title}>
                <span className="ewd-icon-tile ewd-tile-orange">
                  <i className={p.icon} aria-hidden="true" />
                </span>
                <h3>{p.title}</h3>
                <p>{p.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. What We Do */}
      <section className="section section-soft ewd-page">
        <div className="container">
          <Pill icon="fa-solid fa-layer-group" center>
            What We Do
          </Pill>
          <h2>Our eCommerce web design services</h2>
          <p className="lead">
            Eight services covering the experience layer of an online store. Scope what you
            need from the audit rather than from a package — most engagements are a template
            programme plus a design system, not a full rebuild.
          </p>
          <div className="ewd-serv-grid">
            {services.map((s) => (
              <article className="ewd-card ewd-serv-card" key={s.title}>
                <div className="ewd-serv-head">
                  <span className="ewd-icon-tile ewd-tile-blue ewd-icon-tile-sm">
                    <i className={s.icon} aria-hidden="true" />
                  </span>
                  <h3>{s.title}</h3>
                </div>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="ewd-serv-close">
            Design sits between three things rather than replacing any of them.{" "}
            <Link href="/ecommerce-development/">eCommerce development</Link> builds what we
            design; <Link href="/conversion-rate-optimization/">conversion optimization</Link>{" "}
            tests it once it is live and tells us what to change;{" "}
            <Link href="/ecommerce-creative-content/">creative and content</Link> produces the
            imagery, video and copy that fill it. If you only need one of the four, the audit
            will say which.
          </p>
        </div>
      </section>

      {/* 4. Coverage */}
      <section className="section ewd-page">
        <div className="container">
          <Pill icon="fa-solid fa-arrow-trend-up" center>
            Coverage
          </Pill>
          <h2>The templates that actually decide the sale</h2>
          <p className="lead">
            A store is a small number of templates producing thousands of URLs, so design work
            is template work. These four carry almost all of the revenue, and they are ranked
            here in the order we normally take them — which is rarely the order a brand
            expects.
          </p>
          <div className="ewd-tpl-grid">
            {templates.map((t) => (
              <article className="ewd-card ewd-tpl-card" key={t.title}>
                <h6 className="ewd-tpl-num">{t.num}</h6>
                <div className="ewd-tpl-head">
                  <span className="ewd-icon-tile ewd-tile-blue ewd-icon-tile-sm">
                    <i className={t.icon} aria-hidden="true" />
                  </span>
                  <h3>{t.title}</h3>
                </div>
                <ul className="check-list check-list-blue">
                  {t.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <h3 className="ewd-sub-h3">Designed per breakpoint</h3>
          <div className="ewd-bp-list">
            {breakpoints.map((b) => (
              <article className="ewd-card ewd-bp-item" key={b.title}>
                <div className="ewd-bp-inner">
                  <div className="ewd-bp-left">
                    <span className="ewd-icon-tile ewd-tile-blue ewd-icon-tile-sm">
                      <i className={b.icon} aria-hidden="true" />
                    </span>
                    <h3>{b.title}</h3>
                  </div>
                  <p className="ewd-bp-right">{b.body}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Deliverables */}
      <section className="section section-soft ewd-page">
        <div className="container">
          <Pill icon="fa-solid fa-compass" center>
            Deliverables
          </Pill>
          <h2>What you get as an eCommerce UX agency engagement</h2>
          <p className="lead">
            Twelve deliverables. Everything here is handed over in a form your team can use
            without us — editable files, documented components and written rationale. An
            eCommerce UX agency that gives you a PDF of screenshots has handed over a
            document, not a system.
          </p>
          <div className="ewd-del-grid">
            {deliverables.map((d) => (
              <article className="ewd-del-card" key={d.title}>
                <Image src={d.img} alt={d.alt} width={1920} height={1280} loading="lazy" />
                <h4>{d.title}</h4>
              </article>
            ))}
          </div>
          <p className="ewd-del-close">
            Not every engagement needs all twelve. A template programme on an existing store
            is usually five or six of these; a replatform design is most of them.
          </p>
        </div>
      </section>

      {/* 6. The Process */}
      <section className="section ewd-page">
        <div className="container">
          <Pill icon="fa-solid fa-diagram-project" center>
            The Process
          </Pill>
          <h2>Our eCommerce design process</h2>
          <p className="lead">
            Six stages. Stage one is measurement, and stage six is measurement again — without
            both, a redesign is an opinion with a budget.
          </p>
          <div className="ewd-process-grid">
            {processSteps.map((s) => (
              <article className="ewd-card ewd-step-card" key={s.num}>
                <span className="ewd-step-num">{s.num}</span>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Accountability */}
      <section className="section section-soft ewd-page">
        <div className="container">
          <Pill icon="fa-solid fa-chart-line" center>
            Accountability
          </Pill>
          <h2>How we judge whether the design worked</h2>
          <p className="lead">
            This is where we differ from a conventional design studio. A redesign is a change
            to a revenue-generating asset, so it is measured down the same funnel your media
            buyer reports on, per template and per device.
          </p>
          <div className="ewd-card ewd-against-card">
            <div className="ewd-against-head">
              <span className="ewd-icon-tile ewd-tile-blue ewd-icon-tile-sm">
                <i className="fa-solid fa-flask-vial" aria-hidden="true" />
              </span>
              <h3>What we design against</h3>
            </div>
            <div className="ewd-against-grid">
              <ul className="check-list check-list-blue">
                {designAgainstCol1.map((d) => (
                  <li key={d}>{d}</li>
                ))}
              </ul>
              <ul className="check-list check-list-blue">
                {designAgainstCol2.map((d) => (
                  <li key={d}>{d}</li>
                ))}
              </ul>
            </div>
          </div>
          <h3 className="ewd-sub-h3 ewd-sub-h3-sm">What we measure, per template</h3>
          <div className="ewd-measure-grid">
            {measures.map((m) => (
              <article className="ewd-card ewd-measure-card" key={m.title}>
                <span className="ewd-icon-tile ewd-tile-blue ewd-icon-tile-sm">
                  <i className={m.icon} aria-hidden="true" />
                </span>
                <h3>{m.title}</h3>
                <p>{m.body}</p>
              </article>
            ))}
          </div>
          <h3 className="ewd-sub-h3">Design work by business need</h3>
          <div className="ewd-need-list">
            {businessNeeds.map((b) => (
              <article className="ewd-card ewd-need-card" key={b.need}>
                <div className="ewd-need-left">
                  <span className="ewd-icon-tile ewd-tile-blue ewd-icon-tile-sm">
                    <i className={b.icon} aria-hidden="true" />
                  </span>
                  <h3>{b.need}</h3>
                </div>
                <h4 className="ewd-need-right">{b.work}</h4>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Why Us */}
      <section className="section ewd-page">
        <div className="container">
          <Pill icon="fa-solid fa-award" center>
            Why Us
          </Pill>
          <h2>Why choose our eCommerce design agency</h2>
          <p className="lead">
            Eight things that separate this from a studio engagement. The questions worth
            asking are the same whether you are weighing an eCommerce website design agency,
            an eCommerce website agency or a freelancer against us: who does the research,
            what actually gets handed over, and which number is the work judged against.
          </p>
          <div className="ewd-why-grid">
            {whyUs.map((w) => (
              <article className="ewd-card ewd-iconbox-card" key={w.title}>
                <span className="ewd-icon-tile ewd-tile-blue">
                  <i className={w.icon} aria-hidden="true" />
                </span>
                <h3>{w.title}</h3>
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Our work */}
      <section className="section ewd-page">
        <div className="container">
          <Pill icon="fa-solid fa-star" center>
            Our work
          </Pill>
          <h2>Design work in context</h2>
          <p className="lead">
            Our published case studies include the design and template work inside each
            engagement rather than separating it out, because on a live store the design, the
            build and the testing are one programme. The portfolio and the case studies both
            show the before-and-after figures per engagement.
          </p>
          <div className="btn-row ewd-work-btns">
            <Link className="btn" href="/portfolio/">
              See the portfolio{" "}
              <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
            <Link className="btn btn-outline" href="/case-studies/">
              Read the case studies
            </Link>
          </div>
        </div>
      </section>

      {/* 10. FAQs */}
      <section className="section section-soft ewd-page">
        <div className="container">
          <Pill icon="fa-solid fa-circle-question" center>
            FAQs
          </Pill>
          <h2>eCommerce web design FAQs</h2>
          <p className="lead">
            Eight questions that come up before most design engagements. More on{" "}
            <Link href="/faqs/">our full FAQ page</Link>.
          </p>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 11. Final CTA */}
      <section className="section final-cta final-cta-blue ewd-page ewd-cta">
        <div className="container">
          <h2>Find out which templates are costing you</h2>
          <p className="lead">
            Get a UX audit. We will walk your category, product and checkout templates on a
            real handset, read your funnel per device, and tell you which two or three
            templates are worth redesigning — whether or not you hire us.
          </p>
          <div className="btn-row ewd-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Get a UX audit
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

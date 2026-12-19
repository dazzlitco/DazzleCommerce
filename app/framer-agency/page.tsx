import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Framer Agency | Framer Website, SEO & Commerce Growth",
  description: "Framer agency for design-led Framer sites with commerce: management, SEO, PPC, CRO and retention, with honest advice on Framer commerce limits and migration.",
  alternates: { canonical: "https://dazzlecommerce.com/framer-agency/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/framer-agency/",
    siteName: "Dazzle Commerce",
    title: "Framer Agency | Framer Website, SEO & Commerce Growth",
    description: "Framer agency for design-led Framer sites with commerce: management, SEO, PPC, CRO and retention, with honest advice on Framer commerce limits and migration.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Framer Agency | Framer Website, SEO & Commerce Growth",
    description: "Framer agency for design-led Framer sites with commerce: management, SEO, PPC, CRO and retention, with honest advice on Framer commerce limits and migration.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "How much does Framer cost?",
    "a": "Framer plans are generally per-site subscriptions with tiers for CMS items, editor seats and bandwidth, plus your commerce platform and payment costs if you sell. Pricing changes over time, so check the current plan page. The honest total includes design, content and marketing — the subscription is rarely the big line."
  },
  {
    "q": "Can Framer run a full online store on its own?",
    "a": "Not in the way Shopify or WooCommerce can. Framer is a website builder with CMS and commerce integrations; serious catalogs, checkout, tax, fulfilment and order management belong in a real store platform. The setup that works is Framer for experience plus a store behind it — and we will tell you when even that split is wrong for you."
  },
  {
    "q": "Framer or Webflow or Shopify?",
    "a": "Framer wins on design speed and marketing-site polish. Webflow offers deeper CMS and custom-code control. Shopify is the commerce platform. Many brands run Framer or Webflow in front of Shopify; the right choice turns on how much commerce depth versus design freedom you need."
  },
  {
    "q": "Can you migrate us to or from Framer?",
    "a": "Both directions. Migrations are scoped as projects with URL mapping and redirects, CMS content checks, commerce connections re-pointed, and a rankings-protection plan agreed before anything moves."
  },
  {
    "q": "What are Framer's limits we should know about?",
    "a": "Commerce depth, very large CMS collections, complex filtering, and anything needing custom backend logic. Within its lane — design-led sites, landing pages, content — it is excellent. We flag early when a request needs a different tool."
  },
  {
    "q": "Will a Framer site rank on Google?",
    "a": "Yes, if the basics are done: titles, descriptions, crawlable content, internal linking, fast media and a sensible sitemap. Framer gives you the controls; most Framer sites simply never use them. That is usually our first job."
  },
  {
    "q": "How long does a Framer build take?",
    "a": "Typically weeks for a marketing site with CMS and commerce connection, depending on design scope and content readiness. Landing-page systems then make later pages a matter of days."
  },
  {
    "q": "Who owns the site, the data and the accounts?",
    "a": "You do — the site, the data, the domain, the store and the ad accounts, subject to your Framer plan contract. We work under our own logins. If we part ways, our access is removed and everything stays with you, documented."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-pen-ruler",
    "value": "Design",
    "label": "Canvas-grade control"
  },
  {
    "icon": "fa-solid fa-database",
    "value": "CMS",
    "label": "Collections & landing pages"
  },
  {
    "icon": "fa-solid fa-chart-column",
    "value": "+34%",
    "label": "Organic revenue"
  },
  {
    "icon": "fa-solid fa-gauge-high",
    "value": "1.8s",
    "label": "Mobile LCP"
  }
];

const heroChecks = [
  "Commerce scoped honestly — Framer for the experience, a real checkout behind it, no pretending the builder is a store platform",
  "CMS collections, landing pages and campaign pages shipped fast without breaking the design system",
  "Reporting by page, campaign and margin, so beautiful pages are judged on revenue, not compliments"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-cart-shopping",
    "title": "Commerce bolted on badly",
    "body": "Buy buttons and embeds dropped into a design that was never planned around a basket."
  },
  {
    "icon": "fa-solid fa-sack-dollar",
    "title": "Plan and seats creep",
    "body": "Editor seats, CMS items and bandwidth tiers bought reactively as the site grows."
  },
  {
    "icon": "fa-solid fa-database",
    "title": "CMS collections in chaos",
    "body": "Collections, fields and slugs invented per page until nothing can be reused or filtered."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "SEO as an afterthought",
    "body": "Stunning pages with missing titles, thin copy and no internal linking to rank."
  },
  {
    "icon": "fa-solid fa-mobile-screen",
    "title": "Breakpoints nobody checked",
    "body": "A desktop masterpiece with overlapping text and broken stacks on phones."
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Animation over substance",
    "body": "Motion everywhere, message nowhere — visitors admire the site and leave without buying."
  },
  {
    "icon": "fa-solid fa-gauge-high",
    "title": "Heavy media, slow pages",
    "body": "Uncompressed video and oversized images undoing Framer's speed advantage."
  },
  {
    "icon": "fa-solid fa-pen-ruler",
    "title": "Design system drift",
    "body": "Components copied and tweaked per page until the brand looks like five brands."
  },
  {
    "icon": "fa-solid fa-language",
    "title": "Localization left late",
    "body": "New markets added by duplicating pages, with hreflang and local content ignored."
  },
  {
    "icon": "fa-solid fa-rotate-right",
    "title": "No repeat-purchase engine",
    "body": "Campaign traffic converted once, then no email capture or lifecycle follow-up."
  },
  {
    "icon": "fa-solid fa-plug",
    "title": "Integrations by embed",
    "body": "Forms, chat, reviews and checkout embeds stacked until tracking and speed suffer."
  },
  {
    "icon": "fa-solid fa-users-slash",
    "title": "Nobody owns the numbers",
    "body": "Designers, marketers and founders each editing live, with no one accountable for revenue."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Framer Management",
    "href": "/ecommerce-management/",
    "body": "Day-to-day site, CMS, landing-page and campaign management on a documented weekly rhythm."
  },
  {
    "num": "02",
    "icon": "fa-solid fa-bullhorn",
    "title": "Framer Marketing",
    "href": "/ecommerce-marketing/",
    "body": "Integrated acquisition across search, paid, social, email and content, landing on pages built to convert."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Framer SEO",
    "href": "/ecommerce-seo/",
    "body": "Technical basics, CMS-driven category and guide content, and internal linking within Framer's SEO controls."
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Framer PPC & Paid Advertising",
    "href": "/ecommerce-ppc/",
    "body": "Google Search, Shopping, Performance Max and Meta, with landing pages matched to each campaign."
  },
  {
    "num": "05",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Framer CRO",
    "href": "/conversion-rate-optimization/",
    "body": "Landing, product-story and checkout-handoff optimization, tested rather than assumed."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-envelope-open-text",
    "title": "Framer Email & Retention",
    "href": "/email-retention-marketing/",
    "body": "Lifecycle email and automation so the second order is cheaper than the first."
  },
  {
    "num": "07",
    "icon": "fa-solid fa-code",
    "title": "Framer Development",
    "href": "/ecommerce-development/",
    "body": "Framer design and build, CMS architecture, components, embeds and commerce integrations done properly."
  },
  {
    "num": "08",
    "icon": "fa-solid fa-camera",
    "title": "Framer Creative & Content",
    "href": "/ecommerce-creative-content/",
    "body": "Product, campaign and motion content that uses Framer's strengths without burying the offer."
  }
];

type OpsCard = { icon: string; title: string; img: string; alt: string; items: string[] };

const opsCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-box-open",
    "title": "Products & Collections",
    "img": "/images/fsh-hero.webp",
    "alt": "Rails of colourful garments in a fashion boutique",
    "items": [
      "Product-story pages and CMS items kept accurate and on brand",
      "Collections structured for filtering, reuse and SEO",
      "Prices, availability and buy links checked against the store"
    ]
  },
  {
    "icon": "fa-solid fa-sliders",
    "title": "Site Operations",
    "img": "/images/ecommerce-creative-content-hero.webp",
    "alt": "Photographer setting up studio lighting for product photography",
    "items": [
      "Landing and campaign pages published to a calendar",
      "Components and styles maintained as one design system",
      "Forms, embeds and tracking checked after every publish"
    ]
  },
  {
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Orders & Handoff",
    "img": "/images/ret-hero.webp",
    "alt": "Store owner packing repeat customer orders beside a laptop in a small eCommerce workspace",
    "items": [
      "Checkout handoff to Shopify or your store platform monitored",
      "Order, payment and fulfilment status owned in the store system",
      "Returns and support paths linked clearly from Framer pages"
    ]
  },
  {
    "icon": "fa-solid fa-chart-column",
    "title": "Reporting",
    "img": "/images/our-technology-stack-hero.webp",
    "alt": "Workspace with computers showing eCommerce performance graphs",
    "items": [
      "Traffic and conversion by page, campaign and collection",
      "Store revenue reconciled with Framer landing-page data",
      "Growth opportunities sized by likely impact and effort"
    ]
  }
];

type Lane = { labels: string[]; title: string; body: string; img: string; alt: string };

const lanes: Lane[] = [
  {
    "labels": [
      "SEO",
      "Google Ads",
      "Meta Ads",
      "Content"
    ],
    "title": "Traffic",
    "img": "/images/ecommerce-marketing-hero.webp",
    "alt": "Marketing team reviewing strategy at a whiteboard",
    "body": "Qualified sessions landing on fast, specific pages — guides, collections and campaigns built in Framer at marketing speed."
  },
  {
    "labels": [
      "CRO",
      "UX",
      "Landing pages"
    ],
    "title": "Conversion",
    "img": "/images/ecommerce-development-luxury-comforts-desktop.webp",
    "alt": "Desktop monitor showing an elegant modern furniture eCommerce storefront",
    "body": "More of that traffic buying, from message-matched landing pages and a checkout handoff with no friction or surprises."
  },
  {
    "labels": [
      "Email",
      "SMS",
      "Retention"
    ],
    "title": "Repeat Revenue",
    "img": "/images/ret-email.webp",
    "alt": "Hand holding a phone showing an email inbox beside a coffee cup",
    "body": "Second orders won with flows and campaign pages that look like the brand, without paying for the click again."
  }
];

const buildItemsA = [
  "Framer site build or rebuild — design system, components and breakpoints done properly",
  "CMS architecture — collections, fields and slugs planned for reuse and SEO",
  "Commerce connection — Shopify or store-platform checkout, buy buttons and embeds",
  "Landing-page system for campaigns, launches and seasonal collections",
  "Migration planning to or from Framer with URL mapping and rankings protection"
];

const buildItemsB = [
  "SEO setup — titles, descriptions, sitemap, redirects and structured content",
  "Performance work — media compression, font loading and embed discipline",
  "Localization structure for multi-market sites",
  "Forms, CRM and email integrations with tracking verified",
  "Analytics and experimentation setup across Framer and the store"
];

const journeyLabels = ["Homepage", "Category", "Product", "Cart", "Checkout", "Purchase"];

const conversionCards: { title: string; items: string[] }[] = [
  {
    "title": "Discovery",
    "items": [
      "Navigation and collection structure a first-time visitor can follow",
      "Search, filtering and featured content that surface bestsellers",
      "Guide and category pages that help shoppers and search engines"
    ]
  },
  {
    "title": "Product Story",
    "items": [
      "Product page structure, imagery and proof order",
      "Price, availability and delivery messaging up front",
      "Trust elements — reviews, guarantees, returns promise"
    ]
  },
  {
    "title": "Mobile & Motion",
    "items": [
      "Breakpoints checked on real phones, not just the canvas",
      "Animation that guides attention instead of delaying the offer",
      "Sticky calls to action where they help, removed where they annoy"
    ]
  },
  {
    "title": "Checkout Handoff",
    "items": [
      "Buy-button and cart handoff to the store with no dead ends",
      "A/B testing with a stated hypothesis and a stop rule",
      "Changes rolled out with monitoring and documentation"
    ]
  }
];

type StackCard = { icon: string; title: string; items: string[] };

const stackCards: StackCard[] = [
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Marketing",
    "items": [
      "Email and SMS platforms",
      "Reviews and UGC embeds",
      "Loyalty, referrals and affiliates"
    ]
  },
  {
    "icon": "fa-solid fa-chart-simple",
    "title": "Analytics",
    "items": [
      "Tracking across Framer and store",
      "Reporting and dashboards",
      "Attribution and post-purchase surveys"
    ]
  },
  {
    "icon": "fa-solid fa-truck-fast",
    "title": "Operations",
    "items": [
      "Store platform inventory and orders",
      "Carriers, rates and labels in the store system",
      "Fulfilment and 3PL connections"
    ]
  },
  {
    "icon": "fa-solid fa-headset",
    "title": "Customer Experience",
    "items": [
      "Site search and recommendations",
      "Support, helpdesk and returns",
      "Forms, chat and booking embeds"
    ]
  },
  {
    "icon": "fa-solid fa-database",
    "title": "Business Systems",
    "items": [
      "CRM",
      "Store platform as system of record",
      "Accounting and reconciliation"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Site, CMS, design system, commerce handoff, SEO, paid media, CRO and retention. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Identify Growth Opportunities",
    "body": "Everything the audit found, sized by likely revenue impact and effort, including whether Framer plus a store is still the right split."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan with a detailed first ninety days, named owners and the numbers we expect to move."
  },
  {
    "num": "04",
    "title": "Implement",
    "body": "Weekly delivery against a shared board, with breakpoints and tracking checked before every publish."
  },
  {
    "num": "05",
    "title": "Measure & Optimize",
    "body": "Monthly reporting on revenue, conversion rate, AOV and repeat rate, plus what we learned and what changes."
  },
  {
    "num": "06",
    "title": "Scale",
    "body": "Budget into what proved out, cut what did not, and add markets or collections once the system can carry them."
  }
];

const fitRows: { goal: string; fit: string }[] = [
  {
    "goal": "Launch on Framer",
    "fit": "Site build — design system, CMS, commerce connection, SEO basics and launch checklist."
  },
  {
    "goal": "Sell with a design-led front end",
    "fit": "Framer plus store — brand experience in Framer, transactions in Shopify or your platform."
  },
  {
    "goal": "Grow organic sales",
    "fit": "Framer SEO — CMS content, guides, internal linking and technical basics done properly."
  },
  {
    "goal": "Generate sales quickly",
    "fit": "PPC & landing pages — campaign-matched pages built fast, feeds maintained in the store."
  },
  {
    "goal": "Improve conversion rate",
    "fit": "Framer CRO — research, prioritised hypotheses and testing across landing, product and handoff."
  },
  {
    "goal": "Increase repeat purchases",
    "fit": "Email & retention — lifecycle flows and campaign pages built on store customer data."
  },
  {
    "goal": "Fix CMS and design drift",
    "fit": "Clean-up — collections, components and breakpoints brought back to one system."
  },
  {
    "goal": "Outgrow the setup",
    "fit": "Migration planning — an honest platform comparison and a move scoped to protect rankings and data."
  }
];

const whyUs: StackCard[] = [
  {
    "icon": "fa-solid fa-store",
    "title": "eCommerce-First Expertise",
    "items": []
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Management + Marketing + Technology",
    "items": []
  },
  {
    "icon": "fa-solid fa-server",
    "title": "Honest Platform Advice",
    "items": []
  },
  {
    "icon": "fa-solid fa-sack-dollar",
    "title": "Revenue-Focused Optimization",
    "items": []
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Decisions",
    "items": []
  },
  {
    "icon": "fa-solid fa-people-group",
    "title": "Integrated Specialist Team",
    "items": []
  },
  {
    "icon": "fa-solid fa-pen-ruler",
    "title": "Design System Discipline",
    "items": []
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "items": []
  }
];

const whyUsBodies = [
  "We are not a design studio that also does stores. Every client sells products online, so pages are judged on trading.",
  "On Framer these are inseparable. Here they sit in one team, so the landing page and the campaign change in the same week.",
  "If Framer is the wrong fit for your commerce depth, we will say so and recommend the store-led setup instead.",
  "We report contribution after ad spend and COGS by campaign and page — not just ROAS or design awards.",
  "One agreed measurement setup across Framer and the store, reconciled before anyone argues about performance.",
  "Specialists per discipline rather than generalists spread thin, coordinated by one account lead who owns the number.",
  "Components, styles and breakpoints maintained as a system, so marketing speed does not become design drift.",
  "You own the site and the data. Reporting shows what we did, what it cost and what moved — including failures."
];

type CaseStudy = {
  name: string;
  sub: string;
  img: string;
  alt: string;
  challenge: string;
  services: string;
  strategy: string;
  execution: string;
  result: string;
  metrics: { value: string; label: string }[];
};

const cases: CaseStudy[] = [
  {
    "name": "Atelier Nord",
    "sub": "Framer + Shopify — fashion, EU",
    "img": "/images/aus-ind-fashion.webp",
    "alt": "Colourful clothing rails inside a bright fashion store",
    "challenge": "A beautiful Framer site with buy buttons that sent shoppers to a store that looked like a different brand.",
    "services": "Framer management, CRO and development.",
    "strategy": "Unify the handoff — matched design, product-story pages in Framer, checkout in Shopify with no visual cliff.",
    "execution": "CMS rebuild, component system, buy-button and cart integration, breakpoint fixes.",
    "result": "Conversion up 34% in five months, with bounce from product pages down sharply.",
    "metrics": [
      {
        "value": "+34%",
        "label": "Conversion rate"
      },
      {
        "value": "1",
        "label": "Design system"
      },
      {
        "value": "1.8s",
        "label": "Mobile LCP"
      }
    ]
  },
  {
    "name": "Kiln & Co.",
    "sub": "Framer — ceramics, guides-led SEO",
    "img": "/images/etsy-hero.webp",
    "alt": "Hands shaping clay on a pottery wheel in a maker workshop",
    "challenge": "Strong Instagram demand, a gorgeous site, and almost no organic traffic to show for it.",
    "services": "SEO, creative and email & retention.",
    "strategy": "CMS-driven care and gift guides targeting real searches, each landing on a shoppable collection.",
    "execution": "Collection architecture, twelve guides, internal linking and three lifecycle flows.",
    "result": "Organic revenue up 41% in two quarters, email became the second-largest channel.",
    "metrics": [
      {
        "value": "+41%",
        "label": "Organic revenue"
      },
      {
        "value": "12",
        "label": "Guides live"
      },
      {
        "value": "No. 2",
        "label": "Email channel"
      }
    ]
  },
  {
    "name": "Pulse Audio",
    "sub": "Framer — product launch pages",
    "img": "/images/elc-hero.webp",
    "alt": "A retail display of headphones, audio devices and a speaker",
    "challenge": "Paid campaigns landing on the homepage because new pages took weeks to ship.",
    "services": "PPC, CRO and Framer development.",
    "strategy": "A landing-page system in Framer so every campaign gets a matched page within days.",
    "execution": "Component library, campaign templates, tracking across Framer and store.",
    "result": "Cost per acquisition down 29% with landing-page turnaround cut from weeks to days.",
    "metrics": [
      {
        "value": "-29%",
        "label": "Cost per acquisition"
      },
      {
        "value": "Days",
        "label": "Page turnaround"
      },
      {
        "value": "+22%",
        "label": "Landing conversion"
      }
    ]
  }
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
    <div className="frm-card-head">
      <span className="frm-tile frm-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

export default function FramerAgencyPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero frm-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Framer Agency</Pill>
              <h1>A Framer Agency for Beautiful Sites That Also Need to Sell</h1>
              <p className="lead">Management, marketing, design and creative for Framer websites — built around what the platform does best: fast, design-led marketing sites with CMS collections, animations and landing pages that convert, connected to a commerce setup that is honest about where Framer ends and a real store platform begins.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row frm-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Framer audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="frm-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/squarespace-hero.webp"
                  alt="Two monitors on a wooden desk in a design studio"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="frm-hero-stats">
                {heroStats.map((s) => (
                  <div className="frm-hero-stat" key={s.label}>
                    <span className="frm-hero-stat-icon">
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
      <section className="section frm-page">
        <div className="container">
          <div className="frm-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Framer challenges we solve</h2>
            <p className="lead">Framer is a design and publishing platform for websites, not a full commerce platform. Used well, it is superb for brand, content and landing pages with commerce connected. Most problems we see are teams expecting store-platform depth from a site builder, or gorgeous pages nobody can find.</p>
          </div>
          <div className="frm-prob-grid">
            {problems.map((p) => (
              <article className="frm-prob-card" key={p.title}>
                <span className="frm-tile frm-tile-orange frm-tile-lg">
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
      <section className="section section-soft frm-page">
        <div className="container">
          <div className="frm-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Framer services</h2>
            <p className="lead">Eight services across the whole operation. Each links to the specialist page where the method lives — this page is about how they behave on Framer specifically.</p>
          </div>
          <div className="frm-services-grid">
            {services.map((s) => (
              <article className="frm-service-card" key={s.num}>
                <p className="frm-service-num">{s.num}</p>
                <CardHead icon={s.icon} title={s.title} href={s.href} />
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="frm-closing">
            Not sure where to start? A{" "}
            <Link href="/contact/">Framer audit</Link> covers all eight plus the platform setup and its limits.
            Package detail is on the <Link href="/pricing/">pricing page</Link>.
          </p>
        </div>
      </section>

      {/* 4. Operations — Store Management */}
      <section className="section section-soft frm-page">
        <div className="container">
          <div className="frm-head">
            <Pill icon="fa-solid fa-compass" center>
              Operations
            </Pill>
            <h2>Framer store management</h2>
            <p className="lead">Everything that has to happen every week on Framer, whether or not anyone has time for it. Documented, scheduled and visible to you on a shared board.</p>
          </div>
          <div className="frm-ops-grid">
            {opsCards.map((c) => (
              <article className="frm-ops-card" key={c.title}>
                <Image
                  className="frm-card-img"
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
          <p className="frm-closing">
            Same operating model as our{" "}
            <Link href="/ecommerce-management/">eCommerce management</Link> service, tuned to the way Framer actually behaves — its strengths, its settings and its limits.
          </p>
        </div>
      </section>

      {/* 5. Growth Model */}
      <section className="section frm-page">
        <div className="container">
          <div className="frm-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center>
              Growth Model
            </Pill>
            <h2>Framer marketing &amp; growth</h2>
            <p className="lead">Three lanes, three outcomes. On Framer the order matters: fix the foundation first, then buy traffic, then keep the customers you win.</p>
          </div>
          <div className="frm-lanes-grid">
            {lanes.map((lane) => (
              <article className="frm-lane-card" key={lane.title}>
                <Image
                  className="frm-lane-img"
                  src={lane.img}
                  alt={lane.alt}
                  width={960}
                  height={640}
                />
                <div className="frm-lane-labels">
                  {lane.labels.map((label, i) => (
                    <span key={label} className="frm-lane-label-item">
                      <h4 className="frm-lane-chip">{label}</h4>
                      {i < lane.labels.length - 1 ? (
                        <i
                          className="fa-solid fa-arrow-right frm-lane-arrow"
                          aria-hidden="true"
                        />
                      ) : null}
                    </span>
                  ))}
                </div>
                <i className="fa-solid fa-arrow-down frm-lane-down" aria-hidden="true" />
                <h3>{lane.title}</h3>
                <p>{lane.body}</p>
              </article>
            ))}
          </div>
          <p className="frm-closing">
            Detail on each lane lives on{" "}
            <Link href="/ecommerce-marketing/">eCommerce marketing</Link>,{" "}
            <Link href="/conversion-rate-optimization/">CRO</Link> and{" "}
            <Link href="/email-retention-marketing/">email &amp; retention</Link>.
          </p>
        </div>
      </section>

      {/* 6. Build — Development */}
      <section className="section section-soft frm-page">
        <div className="container">
          <div className="frm-head">
            <Pill icon="fa-solid fa-code" center>
              Build
            </Pill>
            <h2>Framer development &amp; technology</h2>
            <p className="lead">Framer development is design engineering — components, CMS, interactions and integrations — with commerce connected from a real store platform. We are explicit about that split, because it is exactly what makes the setup work.</p>
          </div>
          <Image
            className="frm-build-img"
            src="/images/ecommerce-web-design-hero.webp"
            alt="Two people reviewing a design on a desktop screen"
            width={1920}
            height={960}
          />
          <p className="frm-build-intro">Ten areas we work in on Framer. The CMS structure, design system and commerce handoff are where most engagements start, because they decide how fast marketing can move.</p>
          <div className="frm-build-grid">
            <CheckList items={buildItemsA} />
            <CheckList items={buildItemsB} />
          </div>
          <p className="frm-closing">
            The full engineering process, stack and QA approach sits on our{" "}
            <Link href="/ecommerce-development/">eCommerce development &amp; technology</Link>{" "}
            page.
          </p>
        </div>
      </section>

      {/* 7. Conversion — CRO & Customer Experience */}
      <section className="section frm-page frm-navy">
        <div className="container">
          <div className="frm-head">
            <Pill icon="fa-solid fa-user-group" center tone="dark">
              Conversion
            </Pill>
            <h2>Framer CRO &amp; customer experience</h2>
            <p className="lead">Every step leaks, and on a design-led site the leak is often a beautiful page that never quite asks for the order. We measure which step leaks most before changing anything.</p>
          </div>
          <div className="frm-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="frm-journey-item">
                <h4 className="frm-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i
                    className="fa-solid fa-arrow-right frm-journey-arrow"
                    aria-hidden="true"
                  />
                ) : null}
              </span>
            ))}
          </div>
          <div className="frm-conv-grid">
            {conversionCards.map((c) => (
              <article className="frm-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list frm-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="frm-closing frm-closing-navy">
            Framer pages and checkout are configurable enough to help or to hurt. We change them against evidence, using the method on the{" "}
            <Link href="/conversion-rate-optimization/">CRO page</Link>.
          </p>
        </div>
      </section>

      {/* 8. Stack — Apps & Integrations */}
      <section className="section frm-page">
        <div className="container">
          <div className="frm-head">
            <Pill icon="fa-solid fa-screwdriver-wrench" center>
              Stack
            </Pill>
            <h2>Framer apps &amp; integrations</h2>
            <p className="lead">We are vendor-neutral. On Framer the right stack is Framer for experience, a real commerce platform for transactions, and the fewest embeds that cover the rest.</p>
          </div>
          <div className="frm-stack-grid">
            {stackCards.map((c) => (
              <article className="frm-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="frm-closing">Every engagement starts with a stack and integration audit. Across recent Framer setups we have taken on, consolidation typically removes duplicate tools and fragile workarounds with no loss of function.</p>
        </div>
      </section>

      {/* 9. How It Works — Process */}
      <section className="section section-soft frm-page">
        <div className="container">
          <div className="frm-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Framer growth process</h2>
            <p className="lead">Six steps. On Framer the audit has to cover platform setup and integrations as well as marketing, because one wrong setting can cap a whole channel’s conversion rate.</p>
          </div>
          <div className="frm-steps-grid">
            {steps.map((s) => (
              <article className="frm-step-card" key={s.num}>
                <p className="frm-step-num">{s.num}</p>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="frm-closing">The audit covers store, SEO, paid media, CRO, retention and technology together. On Framer the constraint is as often configuration as it is traffic.</p>
        </div>
      </section>

      {/* 10. Fit — Services by Business Goal */}
      <section className="section frm-page">
        <div className="container">
          <div className="frm-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Fit
            </Pill>
            <h2>Framer services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most Framer stores need two of these, not all eight.</p>
          </div>
          <div className="frm-compare-head">
            <h4>Your goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div
              className={`frm-compare-row${i % 2 === 1 ? " frm-compare-row-alt" : ""}`}
              key={r.goal}
            >
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 11. Why Us */}
      <section className="section section-soft frm-page">
        <div className="container">
          <div className="frm-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us as your Framer agency</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them, Framer included.</p>
          </div>
          <div className="frm-why-grid">
            {whyUs.map((w, i) => (
              <article className="frm-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{whyUsBodies[i]}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 12. Proof — Results / Case Studies */}
      <section className="section frm-page">
        <div className="container">
          <div className="frm-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Framer results &amp; case studies</h2>
            <p className="lead">Three Framer engagements with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="frm-case-grid">
            {cases.map((c) => (
              <article className="frm-case-card" key={c.name}>
                <Image
                  className="frm-case-img"
                  src={c.img}
                  alt={c.alt}
                  width={960}
                  height={640}
                />
                <h3>{c.name}</h3>
                <p className="frm-case-sub">{c.sub}</p>
                <div>
                  <p className="frm-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="frm-case-label">SERVICES USED</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="frm-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="frm-case-label">EXECUTION</p>
                  <p>{c.execution}</p>
                </div>
                <div>
                  <p className="frm-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="frm-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="frm-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row frm-case-btns">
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
      <section className="section frm-page">
        <div className="container">
          <div className="frm-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Framer FAQs</h2>
            <p className="lead">
              Eight questions that come up in most Framer conversations, pricing and limits included. More on{" "}
              <Link href="/faqs/">our full FAQ page</Link>.
            </p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 14. Final CTA */}
      <section className="section frm-page final-cta-blue frm-cta">
        <div className="container">
          <h2>Find out what your Framer site is costing you in sales</h2>
          <p className="lead">Book a Framer audit. We will review the site, CMS, commerce handoff, SEO, paid media, conversion and retention, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row frm-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Framer audit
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

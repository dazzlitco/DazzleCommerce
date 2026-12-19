import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";
import { ORGANIZATION_ID, serializeJsonLd } from "@/components/structuredData";

const PAGE_URL = "https://dazzlecommerce.com/shopify-plus-agency/";

export const metadata: Metadata = {
  title: "Shopify Plus Agency & Development | Dazzle Commerce",
  description: "Shopify Plus agency for development, checkout, B2B, international stores and migrations. Independent specialists, honest about fit and scope.",
  alternates: { canonical: PAGE_URL },
  openGraph: {
    images: ogDefaultImages,
    type: "website",
    locale: "en_US",
    url: PAGE_URL,
    siteName: "Dazzle Commerce",
    title: "Shopify Plus Agency & Development | Dazzle Commerce",
    description: "Shopify Plus agency for development, checkout, B2B, international stores and migrations. Independent specialists, honest about fit and scope.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Shopify Plus Agency & Development | Dazzle Commerce",
    description: "Shopify Plus agency for development, checkout, B2B, international stores and migrations. Independent specialists, honest about fit and scope.",
  },
};

const heroFocus = [
  {
    "value": "Checkout",
    "label": "Extensions and functions",
    "icon": "fa-solid fa-cart-shopping"
  },
  {
    "value": "B2B",
    "label": "Catalogs, pricing and terms",
    "icon": "fa-solid fa-briefcase"
  },
  {
    "value": "Global",
    "label": "Markets and multi-store",
    "icon": "fa-solid fa-globe"
  },
  {
    "value": "Scale",
    "label": "Performance and automation",
    "icon": "fa-solid fa-gauge-high"
  }
];
const heroChecks = [
  "Checkout, functions and automation built for your commercial rules, not app-store guesswork",
  "B2B, multi-store and international structures planned before themes and apps multiply",
  "Independent specialists: we do not claim Shopify Plus Partner status we have not been awarded"
];
const intro = [
  "Shopify Plus is not simply Shopify with a bigger invoice. It unlocks checkout customisation, Shopify Functions, serious B2B, higher limits, more stores and automation that standard plans cannot reach. Used well, it removes the pile of apps and workarounds a growing brand accumulates. Used as a status purchase, it is an expensive way to run the same store with the same problems and a larger monthly commitment.",
  "Our work starts by naming the constraint. If checkout rules, wholesale pricing, international structures or operational automation are genuinely holding revenue back, we design the Plus architecture around them: stores and markets, catalogs and price lists, functions instead of fragile apps, integrations with your warehouse and finance systems, and a theme your team can actually merchandise. If the constraint is traffic or conversion on a simple catalog, we will say so and point you at the cheaper fix first."
];
const problems = [
  {
    "title": "Checkout that cannot follow your rules",
    "body": "Delivery options, discounts, payment methods and validation that should depend on customer, cart or destination, approximated by apps that break at the worst moment.",
    "icon": "fa-solid fa-cart-shopping"
  },
  {
    "title": "Wholesale run through spreadsheets",
    "body": "Trade customers emailing orders, price lists in documents, net terms tracked by hand. B2B revenue grows while the process quietly caps it.",
    "icon": "fa-solid fa-briefcase"
  },
  {
    "title": "International as an afterthought",
    "body": "One store, machine-translated, with duties, delivery and returns discovered by customers at checkout. Or five stores nobody can keep in sync.",
    "icon": "fa-solid fa-globe"
  },
  {
    "title": "An app for every problem",
    "body": "Subscriptions, bundles, loyalty, reviews and fulfilment tools stacked until performance, data and checkout all depend on vendors who have never met each other.",
    "icon": "fa-solid fa-cubes"
  },
  {
    "title": "Operations that do not scale with orders",
    "body": "Tagging, routing, fraud checks, inventory and customer communication done by hand because that worked when the store was smaller.",
    "icon": "fa-solid fa-gears"
  },
  {
    "title": "A migration planned as a redesign",
    "body": "New theme, same data chaos, redirects forgotten. The store looks better on launch day and organic revenue pays for it for months.",
    "icon": "fa-solid fa-truck-ramp-box"
  }
];
const included = [
  {
    "title": "Plus store builds and rebuilds",
    "body": "Architecture, theme development and merchandising tools designed for a large catalog and a team that needs to trade daily without calling a developer.",
    "img": "/images/ecommerce-development-hero.webp",
    "alt": "Shopify Plus storefront development in progress"
  },
  {
    "title": "Checkout extensions and Functions",
    "body": "Delivery, discount, payment and validation rules built with Shopify Functions and checkout extensions, replacing brittle workarounds with platform-native logic.",
    "img": "/images/ecommerce-web-design-basket-checkout.webp",
    "alt": "Customised basket and checkout experience"
  },
  {
    "title": "B2B and wholesale",
    "body": "Company accounts, catalogs, price lists, minimums, payment terms and reorder flows, so trade customers get a store instead of an email thread.",
    "img": "/images/b2b-capabilities.webp",
    "alt": "Wholesale and B2B commerce capabilities for trade buyers"
  },
  {
    "title": "International and multi-store",
    "body": "Markets, currencies, duties, localised content and the honest choice between one store and several, with product and content workflows your team can maintain.",
    "img": "/images/usa-region-multilocation.webp",
    "alt": "Multi-location retail operations across markets"
  },
  {
    "title": "Migrations to Shopify Plus",
    "body": "Catalog, customer, order and content migration with redirect mapping, SEO preservation and integration rebuilds, planned as a commercial move rather than a theme launch.",
    "img": "/images/ecommerce-development-luxury-comforts-desktop.webp",
    "alt": "Migrated storefront shown on a desktop screen"
  },
  {
    "title": "Integrations and automation",
    "body": "Warehouse, ERP, finance, subscriptions and customer platforms connected properly, with Flow and custom automation removing the manual work between them.",
    "img": "/images/ecommerce-growth-assessment-stock-check.webp",
    "alt": "Warehouse stock systems connected to the store"
  },
  {
    "title": "Performance and conversion",
    "body": "Theme speed, app rationalisation, product and collection templates and testing, because Plus limits do not excuse a slow storefront.",
    "img": "/images/ecommerce-web-design-product-template.webp",
    "alt": "High-performing product page template"
  },
  {
    "title": "Ongoing development and management",
    "body": "A retained team for roadmap development, trading support, releases and the unglamorous maintenance that keeps a large store fast and safe.",
    "img": "/images/ecommerce-web-design-developer-handover.webp",
    "alt": "Developers handing over and documenting store changes"
  }
];
const processSteps = [
  {
    "num": "01",
    "title": "Fit and architecture review",
    "body": "Your catalog, rules, integrations, markets and roadmap examined honestly, including whether Plus is justified now or later. Architecture decided before design begins."
  },
  {
    "num": "02",
    "title": "Commercial rules documented",
    "body": "Pricing, discounts, delivery, B2B terms, tax and fulfilment logic written down and agreed. This document prevents most rebuilds we get called into."
  },
  {
    "num": "03",
    "title": "Design and theme development",
    "body": "Storefront designed around merchandising and conversion, built for speed and for a trading team that should not need tickets to change a homepage."
  },
  {
    "num": "04",
    "title": "Functions, apps and integrations",
    "body": "Platform-native functions first, apps chosen deliberately, warehouse and finance systems connected and tested with real order scenarios, not happy paths."
  },
  {
    "num": "05",
    "title": "Migration, QA and launch",
    "body": "Data migrated, redirects mapped, checkout and B2B flows tested by customer type, and launch rehearsed. SEO and analytics checked before and after go-live."
  },
  {
    "num": "06",
    "title": "Trade, test and improve",
    "body": "Post-launch monitoring, conversion testing and a development roadmap reprioritised by revenue. Plus should keep removing constraints, not sit there as a licence."
  }
];
const whyUs = [
  {
    "title": "Honest about fit",
    "body": "We do not earn more by putting you on Plus, and we do not claim partner status we have not been awarded. If standard Shopify is enough, that is the recommendation.",
    "icon": "fa-solid fa-scale-balanced"
  },
  {
    "title": "Rules before themes",
    "body": "Checkout, pricing and fulfilment logic designed first, so the storefront is built on decisions rather than discovering them during QA.",
    "icon": "fa-solid fa-list-check"
  },
  {
    "title": "Functions over app piles",
    "body": "Native Shopify Functions and extensions where they fit, fewer subscriptions, fewer conflicts and a checkout that behaves under load.",
    "icon": "fa-solid fa-code"
  },
  {
    "title": "Commerce, not just code",
    "body": "SEO, conversion, marketplaces and retention sit in the same agency, so development decisions are judged by revenue rather than technical elegance.",
    "icon": "fa-solid fa-store"
  },
  {
    "title": "Migration discipline",
    "body": "Redirects, data integrity, analytics and search visibility treated as launch-critical, because a prettier store with less traffic is a failure.",
    "icon": "fa-solid fa-shield-halved"
  },
  {
    "title": "A team your team can use",
    "body": "Documentation, training and merchandising tools included. Independence for daily trading is a feature, not a threat to our retainer.",
    "icon": "fa-solid fa-people-group"
  }
];
const scenarios = [
  {
    "title": "Wholesale outgrowing email",
    "meta": "Consumer brand · Growing trade accounts",
    "img": "/images/b2b-hero.webp",
    "alt": "Wholesale buyers and B2B storefront planning",
    "problem": "Retailers order by email against PDF price lists, terms are tracked manually, and the direct store cannot show trade pricing without exposing it to everyone.",
    "strategy": "Design B2B company accounts, catalogs and price lists on Plus, with approval, minimums and payment terms, while keeping the direct storefront clean and separate.",
    "watch": [
      "Trade orders placed self-serve",
      "Order errors and manual corrections",
      "Reorder frequency by account"
    ]
  },
  {
    "title": "Checkout rules held together by apps",
    "meta": "Home and kitchen · Complex delivery",
    "img": "/images/ecommerce-development-kitchenary-desktop.webp",
    "alt": "Home and kitchen storefront on a desktop screen",
    "problem": "Delivery options, surcharges and discount exclusions depend on product, postcode and cart value, approximated by overlapping apps that conflict during promotions.",
    "strategy": "Rebuild the logic with Shopify Functions and checkout extensions, rationalise the apps, and test the promotion and delivery scenarios that used to break.",
    "watch": [
      "Checkout completion by delivery type",
      "Support tickets about delivery charges",
      "App subscriptions retired"
    ]
  },
  {
    "title": "Expanding beyond one market",
    "meta": "Beauty · International demand",
    "img": "/images/ecommerce-development-northline-mobile.webp",
    "alt": "Localised mobile storefront for a new market",
    "problem": "Overseas customers buy despite duties surprises, slow delivery promises and untranslated content, while the team debates stores, warehouses and tax in circles.",
    "strategy": "Decide markets versus multi-store from fulfilment and tax reality, localise content and checkout properly, and sequence launches so operations can keep the promises marketing makes.",
    "watch": [
      "Conversion by market",
      "Duties and delivery complaints",
      "Return rates by destination"
    ]
  }
];
const engagement = [
  {
    "title": "Plus fit and architecture",
    "icon": "fa-solid fa-diagram-project",
    "items": [
      "Constraint and licence review",
      "Store, market and B2B structure",
      "Integration and app plan",
      "Costed roadmap, honestly scoped"
    ]
  },
  {
    "title": "Build or migration",
    "icon": "fa-solid fa-truck-ramp-box",
    "items": [
      "Theme, functions and integrations",
      "Data and redirect migration",
      "Checkout and B2B testing",
      "Launch and post-launch monitoring"
    ]
  },
  {
    "title": "Ongoing development",
    "icon": "fa-solid fa-code",
    "items": [
      "Roadmap releases",
      "Conversion testing support",
      "App and performance maintenance",
      "Trading-season readiness"
    ]
  },
  {
    "title": "Inside full management",
    "icon": "fa-solid fa-store",
    "items": [
      "Development, SEO and media together",
      "One accountable growth team",
      "Shared commercial reporting",
      "Scoped in the wider engagement"
    ]
  }
];
const relatedLinks = [
  {
    "href": "/shopify-agency/",
    "label": "Shopify agency"
  },
  {
    "href": "/shopify-development-services/",
    "label": "Shopify development services"
  },
  {
    "href": "/shopify-seo-agency/",
    "label": "Shopify SEO agency"
  },
  {
    "href": "/ecommerce-development/",
    "label": "eCommerce development"
  },
  {
    "href": "/conversion-rate-optimization/",
    "label": "Conversion optimization"
  }
];
const faqs: Faq[] = [
  {
    "q": "Are you a Shopify Plus Partner?",
    "a": "No, and we will not imply otherwise. We are an independent eCommerce agency with Shopify development, SEO, conversion and management under one roof. If an official partner badge is a procurement requirement for you, we would rather you know now than discover it in a contract."
  },
  {
    "q": "How do we know if Shopify Plus is worth it for us?",
    "a": "Look for a named constraint: checkout rules you cannot express, wholesale you cannot run properly, international structures, automation limits or store count. If the honest constraint is traffic or a simple catalog converting poorly, Plus will not fix it, and our fit review will say so before you commit to the licence."
  },
  {
    "q": "What can Plus checkout customisation actually do?",
    "a": "Through checkout extensions and Shopify Functions, delivery options, discounts, payment methods and validation can follow rules based on cart, customer and destination, and the checkout itself can carry branding and content standard plans cannot. It is powerful within Shopify's framework; it is not unlimited code access, and we design within that reality."
  },
  {
    "q": "Can Plus run our B2B and direct sales together?",
    "a": "Usually yes. Company accounts, catalogs, price lists, minimums and payment terms can sit alongside the direct storefront, though some brands still choose a separate store for operational or branding reasons. The right structure depends on your pricing, fulfilment and team, which is an architecture decision, not a default."
  },
  {
    "q": "What does a migration to Shopify Plus involve?",
    "a": "Catalog, customers, orders, content, redirects, integrations and the commercial rules behind them, plus SEO and analytics preservation. The theme is the visible part. We plan data and redirects first, rehearse launch, and monitor search and revenue afterwards, because migrations fail in the spreadsheets long before they fail in design."
  },
  {
    "q": "Will we still need lots of apps?",
    "a": "Fewer, if the build is done properly. Functions, Flow and native B2B replace several common workarounds, while subscriptions, reviews or specialist fulfilment may still justify good apps. Every app in our builds has to earn its subscription, its performance cost and its access to your checkout."
  },
  {
    "q": "How long does a Plus build take?",
    "a": "It depends on integrations, B2B and international complexity, data quality and how quickly commercial decisions get made, far more than on page count. After the architecture review we give a sequenced plan with dependencies named, rather than a launch date invented to win the pitch."
  },
  {
    "q": "How are Shopify Plus development services priced?",
    "a": "Shopify sets and charges the Plus subscription under its current terms. Our work is quoted by scope: architecture, design, development, integrations, migration and ongoing support. We explain what is included and what would change the price, so the licence and the agency fee are never blurred into one mysterious number."
  }
];

// Service + Breadcrumb + FAQPage for this non-platform page. The root
// StructuredData component emits only the Organization here, and
// FaqAccordion emits FAQPage only on platform pages, so nothing is
// duplicated. No prices, ratings, partner status or results are claimed.
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      "@id": `${PAGE_URL}#service`,
      name: "Shopify Plus agency and development services",
      serviceType: "Shopify Plus development, migration and store management",
      url: PAGE_URL,
      description: "Shopify Plus agency for development, checkout, B2B, international stores and migrations. Independent specialists, honest about fit and scope.",
      provider: { "@id": ORGANIZATION_ID },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${PAGE_URL}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://dazzlecommerce.com/" },
        { "@type": "ListItem", position: 2, name: "Services", item: "https://dazzlecommerce.com/services/" },
        { "@type": "ListItem", position: 3, name: "Shopify Plus agency and development services", item: PAGE_URL },
      ],
    },
    {
      "@type": "FAQPage",
      "@id": `${PAGE_URL}#faq`,
      url: PAGE_URL,
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a as string },
      })),
    },
  ],
};

export default function ShopifyPlusAgencyPage() {
  return (
    <div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }} />

      {/* 1. Hero */}
      <section className="hero splusa-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Shopify Plus Agency</Pill>
              <h1>A Shopify Plus Agency for Stores That Have Outgrown the Basics</h1>
              <p className="lead">Plus is worth paying for when checkout, B2B, international expansion or automation are the constraint. Our Shopify Plus development services build and run those capabilities properly, and we will tell you plainly if standard Shopify would serve you just as well.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (<li key={c}>{c}</li>))}
              </ul>
              <div className="btn-row splusa-hero-btns">
                <Link className="btn" href="/book-a-strategy-call/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a strategy call
                </Link>
                <Link className="btn btn-outline" href="/shopify-development-services/">
                  Shopify development services <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="splusa-hero-imgcol">
              <div className="hero-img">
                <Image src="/images/shopify-hero.webp" alt="Shopify storefront and commerce dashboard for a growing retail brand" width={1920} height={1280} priority />
              </div>
              <div className="splusa-hero-stats">
                {heroFocus.map((s) => (
                  <div className="splusa-hero-stat" key={s.label}>
                    <span className="splusa-hero-stat-icon"><i className={s.icon} aria-hidden="true" /></span>
                    <div><strong>{s.value}</strong><span>{s.label}</span></div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Intro and the problem */}
      <section className="section splusa-page">
        <div className="container">
          <Pill icon="fa-solid fa-triangle-exclamation" center>The Problem</Pill>
          <h2>The point where a good store starts fighting itself</h2>
          <p className="lead">Plus-level problems are rarely about traffic. They are about rules: who sees which price, how checkout behaves, which warehouse ships what, and how many apps it takes to pretend the platform agrees.</p>
          <div className="splusa-prose">{intro.map((t) => (<p key={t.slice(0, 40)}>{t}</p>))}</div>
          <div className="splusa-grid">
            {problems.map((x) => (
              <article className="splusa-card splusa-iconbox-card" key={x.title}>
                <span className="splusa-icon-tile splusa-tile-orange"><i className={x.icon} aria-hidden="true" /></span>
                <h3>{x.title}</h3><p>{x.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. What is included */}
      <section className="section section-soft splusa-page">
        <div className="container">
          <Pill icon="fa-solid fa-layer-group" center>What We Do</Pill>
          <h2>What our Shopify Plus development services include</h2>
          <p className="lead">Eight areas, from the storefront customers see to the operations behind it. As a Shopify Plus development agency we scope around the constraint you actually have, not the feature list.</p>
          <div className="splusa-incl-grid">
            {included.map((x) => (
              <article className="splusa-card splusa-incl-card" key={x.title}>
                <Image src={x.img} alt={x.alt} width={1920} height={1280} />
                <div className="splusa-incl-body"><h3>{x.title}</h3><p>{x.body}</p></div>
              </article>
            ))}
          </div>
          <p className="splusa-related">
            Plus work usually connects to:{" "}
            {relatedLinks.map((l, i) => (
              <span key={l.href}>{i > 0 ? " · " : ""}<Link href={l.href}>{l.label}</Link></span>
            ))}
          </p>
        </div>
      </section>

      {/* 4. Process */}
      <section className="section splusa-page">
        <div className="container">
          <Pill icon="fa-solid fa-diagram-project" center>The Process</Pill>
          <h2>How a Plus build or migration runs</h2>
          <p className="lead">Six stages with the commercial rules written down first. Most expensive Plus mistakes are decisions made in a theme editor that belonged in a planning document.</p>
          <div className="splusa-process-grid">
            {processSteps.map((s) => (
              <article className="splusa-card splusa-step-card" key={s.num}>
                <span className="splusa-step-num">{s.num}</span><h3>{s.title}</h3><p>{s.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Why us */}
      <section className="section section-soft splusa-page">
        <div className="container">
          <Pill icon="fa-solid fa-award" center>Why Us</Pill>
          <h2>Why brands work with an independent Plus team</h2>
          <p className="lead">You need people who know where Plus is powerful, where it is rigid, and when the honest answer is a different structure or no upgrade at all.</p>
          <div className="splusa-why-grid">
            {whyUs.map((x) => (
              <article className="splusa-card splusa-iconbox-card" key={x.title}>
                <span className="splusa-icon-tile splusa-tile-blue"><i className={x.icon} aria-hidden="true" /></span>
                <h3>{x.title}</h3><p>{x.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Illustrative scenarios — no invented clients or statistics */}
      <section className="section splusa-page">
        <div className="container">
          <Pill icon="fa-solid fa-chart-line" center>How It Plays Out</Pill>
          <h2>Three Plus decisions, worked through</h2>
          <p className="lead">Illustrative scenarios rather than borrowed logos. The situations are familiar; whether Plus is right for you depends on your rules, margins and roadmap.</p>
          <div className="splusa-proof-grid">
            {scenarios.map((c) => (
              <article className="splusa-card splusa-case-card" key={c.title}>
                <Image className="splusa-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h6 className="splusa-case-label">ILLUSTRATIVE SCENARIO</h6>
                <h3>{c.title}</h3>
                <p className="splusa-case-sector">{c.meta}</p>
                <h6 className="splusa-case-label">SITUATION</h6>
                <p className="splusa-case-problem">{c.problem}</p>
                <h6 className="splusa-case-label">WHAT WE WOULD DO</h6>
                <p className="splusa-case-strategy">{c.strategy}</p>
                <h6 className="splusa-case-label">WHAT WE WOULD WATCH</h6>
                <ul className="check-list check-list-blue splusa-watch">
                  {c.watch.map((w) => (<li key={w}>{w}</li>))}
                </ul>
              </article>
            ))}
          </div>
          <p className="splusa-proof-disclaimer">These are illustrative scenarios, not client case studies, and we publish no invented revenue figures or partner badges. Shopify Plus pricing and terms are set by Shopify and change over time; we will work from the current terms in any proposal rather than numbers printed on a marketing page.</p>
        </div>
      </section>

      {/* 7. Engagement guidance */}
      <section className="section section-soft splusa-page">
        <div className="container">
          <Pill icon="fa-solid fa-list-check" center>Engagement</Pill>
          <h2>How engagements are usually structured</h2>
          <p className="lead">A build, a migration, or ongoing development and management. Scope follows integrations and commercial complexity far more than page count.</p>
          <div className="splusa-scope-grid">
            {engagement.map((g) => (
              <article className="splusa-card splusa-scope-card" key={g.title}>
                <div className="splusa-scope-head">
                  <span className="splusa-icon-tile splusa-tile-blue splusa-icon-tile-sm"><i className={g.icon} aria-hidden="true" /></span>
                  <h3>{g.title}</h3>
                </div>
                <ul className="check-list check-list-blue">{g.items.map((i) => (<li key={i}>{i}</li>))}</ul>
              </article>
            ))}
          </div>
          <p className="splusa-note">Shopify Plus subscription fees are paid to Shopify under its current terms; our fees cover the design, development and management scope agreed with you. Dazzle Commerce is an independent agency, not affiliated with or endorsed by Shopify, and does not claim Shopify Plus Partner status.</p>
        </div>
      </section>

      {/* 8. FAQs */}
      <section className="section splusa-page">
        <div className="container">
          <Pill icon="fa-solid fa-circle-question" center>FAQs</Pill>
          <h2>Shopify Plus agency FAQs</h2>
          <p className="lead">Eight questions brands ask before upgrading, migrating or rebuilding. More on <Link href="/faqs/">our full FAQ page</Link>, or <Link href="/contact/">contact us</Link> directly.</p>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 9. Final CTA */}
      <section className="section final-cta final-cta-blue splusa-page splusa-cta">
        <div className="container">
          <h2>Find out if Plus is your constraint or your distraction</h2>
          <p className="lead">Book a strategy call and we will review your store, rules and roadmap, then tell you plainly whether Shopify Plus, a rebuild on your current plan, or growth work should come first.</p>
          <div className="btn-row splusa-cta-btns">
            <Link className="btn btn-light" href="/book-a-strategy-call/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a strategy call
            </Link>
            <Link className="btn" href="/contact/" style={{ background: "transparent", borderColor: "#fff" }}>
              Contact us <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

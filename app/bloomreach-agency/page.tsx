import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Bloomreach Agency | Search, Personalization & Engagement",
  description: "Bloomreach agency for discovery and engagement: site search, merchandising, personalization, email and SEO, with honest advice on licensing and fit.",
  alternates: { canonical: "https://dazzlecommerce.com/bloomreach-agency/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/bloomreach-agency/",
    siteName: "Dazzle Commerce",
    title: "Bloomreach Agency | Search, Personalization & Engagement",
    description: "Bloomreach agency for discovery and engagement: site search, merchandising, personalization, email and SEO, with honest advice on licensing and fit.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Bloomreach Agency | Search, Personalization & Engagement",
    description: "Bloomreach agency for discovery and engagement: site search, merchandising, personalization, email and SEO, with honest advice on licensing and fit.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "How much does Bloomreach cost?",
    "a": "Bloomreach licensing is negotiated and typically scales with traffic, catalog or engagement volume across modules like Discovery, Engagement and Content — there is no honest public headline number. Implementation, feed and tracking work, and ongoing tuning usually rival the licence. We scope total cost against the revenue it has to move, and tell you plainly if a lighter search or email tool would serve you better."
  },
  {
    "q": "Is Bloomreach a commerce platform?",
    "a": "No — and that distinction matters. Bloomreach is a discovery and engagement layer: site search, merchandising, personalization, content and marketing automation that sit on top of a commerce platform such as Shopify, Adobe Commerce or Salesforce Commerce Cloud, which still owns catalog transactions and checkout. Buy it to make an existing store findable and relevant, not to replace the store."
  },
  {
    "q": "Bloomreach or Algolia or Klaviyo?",
    "a": "It depends which job is broken. Algolia is a strong focused search product; Klaviyo is a strong focused email and SMS platform. Bloomreach's case is unification — search, merchandising, CDP and engagement sharing data — which pays when catalog scale and cross-channel personalization justify it, and overpays when one focused tool covers the need. We recommend based on your stack and data maturity, not billable scope."
  },
  {
    "q": "How long does a Bloomreach implementation take?",
    "a": "A focused search rollout can land in weeks once the catalog feed is clean; engagement with tracking, identity and consent architecture takes longer. Timelines expand when feed quality or consent foundations are skipped and revisited. We phase modules so value lands early and measurement is in place before scale."
  },
  {
    "q": "Can you take over a Bloomreach setup another partner built?",
    "a": "Yes. Onboarding starts with a documented audit: licence and module inventory, feed quality, search relevance and rules, segments and journeys, tracking and consent, and holdout history. You keep that document whether or not we continue together."
  },
  {
    "q": "How do we know personalization is actually working?",
    "a": "Holdouts. A slice of traffic or subscribers does not receive the personalization, and we compare revenue and margin — not clicks — over a stated window. Platform dashboards attribute generously; holdouts do not. If a placement cannot prove lift, we remove it and spend the effort elsewhere."
  },
  {
    "q": "Can you migrate us to or from Bloomreach?",
    "a": "Both directions. Migrations cover catalog feeds, search synonyms and rules, segments and journey logic, templates, consent and suppression lists, and a relevance-parity check before cutover so search quality does not dip at launch."
  },
  {
    "q": "Who owns the data and the accounts?",
    "a": "You do — the customer data, catalog, domain, ad accounts and email platform, subject to any Bloomreach contract and your privacy obligations. We work under our own logins. If we part ways, our access is removed and everything stays with you, documented."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "value": "Search",
    "label": "Discovery-led growth"
  },
  {
    "icon": "fa-solid fa-user-group",
    "value": "1:1",
    "label": "Engagement & CDP"
  },
  {
    "icon": "fa-solid fa-chart-column",
    "value": "+22%",
    "label": "Revenue per visit"
  },
  {
    "icon": "fa-solid fa-envelope",
    "value": "-31%",
    "label": "Email unsubscribe rate"
  }
];

const heroChecks = [
  "Site search and merchandising tuned weekly — relevance, synonyms, ranking rules and zero-result queries reviewed, not left to automation alone",
  "Engagement and personalization governed by consent, data quality and holdout testing, so lift is proven rather than asserted",
  "Honest scope: Bloomreach is not your storefront or checkout, and we will say when a lighter tool covers the job"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-sack-dollar",
    "title": "Licence tiers, unclear return",
    "body": "Search, engagement and content modules contracted together before anyone proved each one pays."
  },
  {
    "icon": "fa-solid fa-puzzle-piece",
    "title": "Search relevance left to autopilot",
    "body": "AI ranking live, but synonyms, zero-result queries and seasonal intent unreviewed for months."
  },
  {
    "icon": "fa-solid fa-arrow-up-from-bracket",
    "title": "Merchandising rules fighting the algorithm",
    "body": "Manual boosts and bury rules layered until nobody can explain why products rank where they do."
  },
  {
    "icon": "fa-solid fa-language",
    "title": "Catalog feed quality",
    "body": "Missing attributes and stale stock data making search and recommendations confidently wrong."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Personalization without proof",
    "body": "Widgets and segments everywhere, no holdouts, so claimed lift is really seasonality."
  },
  {
    "icon": "fa-solid fa-pen-ruler",
    "title": "Consent and data risk",
    "body": "Event tracking and profiles built faster than the privacy and consent model underneath them."
  },
  {
    "icon": "fa-solid fa-gauge-high",
    "title": "Email volume over value",
    "body": "Engagement automation sending more, converting less, and training subscribers to ignore you."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "SEO and site search disconnected",
    "body": "Category content written for Google while on-site search sends shoppers somewhere else entirely."
  },
  {
    "icon": "fa-solid fa-cart-arrow-down",
    "title": "Recommendations cannibalising margin",
    "body": "Cross-sells pushing discounted lines because revenue, not contribution, drives the ranking."
  },
  {
    "icon": "fa-solid fa-rotate-right",
    "title": "One-and-done customers",
    "body": "Strong acquisition, weak repeat. Lifecycle journeys built at launch and never revisited."
  },
  {
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Overlapping tools",
    "body": "A separate CDP, email platform and search tool duplicating Bloomreach modules already licensed."
  },
  {
    "icon": "fa-solid fa-users-slash",
    "title": "Split vendors",
    "body": "An implementation partner, a marketing freelancer and an internal team each owning a slice and nobody owning the outcome."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Bloomreach Management",
    "href": "/ecommerce-management/",
    "body": "Day-to-day search, merchandising, campaign and catalog-feed management on a documented weekly rhythm."
  },
  {
    "num": "02",
    "icon": "fa-solid fa-bullhorn",
    "title": "Bloomreach Marketing",
    "href": "/ecommerce-marketing/",
    "body": "Integrated acquisition and growth across search, paid, social, email and content, planned as one demand system."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Bloomreach SEO",
    "href": "/ecommerce-seo/",
    "body": "Technical, category and product optimization, aligned with the terms shoppers use on site."
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Bloomreach PPC & Paid Advertising",
    "href": "/ecommerce-ppc/",
    "body": "Google Search, Shopping, Performance Max and Meta, running off feeds reconciled with Bloomreach catalog data."
  },
  {
    "num": "05",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Bloomreach CRO",
    "href": "/conversion-rate-optimization/",
    "body": "Search, category, product and recommendation optimization, tested with holdouts rather than assumed."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-envelope-open-text",
    "title": "Bloomreach Email & Retention",
    "href": "/email-retention-marketing/",
    "body": "Lifecycle marketing and automation in Bloomreach Engagement, so the second order is cheaper than the first."
  },
  {
    "num": "07",
    "icon": "fa-solid fa-code",
    "title": "Bloomreach Development",
    "href": "/ecommerce-development/",
    "body": "Feed, event, API and consent engineering, plus storefront integration work where discovery meets the page."
  },
  {
    "num": "08",
    "icon": "fa-solid fa-camera",
    "title": "Bloomreach Creative & Content",
    "href": "/ecommerce-creative-content/",
    "body": "Product, campaign and content production that gives search and personalization something worth surfacing."
  }
];

type OpsCard = { icon: string; title: string; img: string; alt: string; items: string[] };

const opsCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-box-open",
    "title": "Products & Catalog",
    "img": "/images/ecommerce-audit-seo.webp",
    "alt": "Laptop showing search results for a gardening guide on a wooden desk",
    "items": [
      "Catalog feed completeness, attribute and stock-accuracy checks",
      "Synonyms, redirects and zero-result queries reviewed weekly",
      "Merchandising rules documented with owners and expiry dates",
      "Media management and image quality checks"
    ]
  },
  {
    "icon": "fa-solid fa-sliders",
    "title": "Store Operations",
    "img": "/images/ecommerce-development-hero.webp",
    "alt": "Laptop showing code on screen in a dim workspace",
    "items": [
      "Search ranking, facets and recommendation placements tuned",
      "Segments, scenarios and personalization rules governed",
      "Content and landing-page updates without developer tickets where possible"
    ]
  },
  {
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Orders & Fulfilment",
    "img": "/images/aus-ind-home.webp",
    "alt": "Bright living room with a grey sofa and floor-to-ceiling windows",
    "items": [
      "Campaign and journey performance monitored daily in peak",
      "Deliverability, consent and suppression hygiene maintained",
      "On-site search conversion and revenue per search tracked"
    ]
  },
  {
    "icon": "fa-solid fa-chart-column",
    "title": "Reporting",
    "img": "/images/b2b-capabilities.webp",
    "alt": "Stacked cardboard boxes and packaging rolls on wooden pallets",
    "items": [
      "Sales by channel, category and campaign with period comparison",
      "Search and recommendation contribution with holdout results",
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
    "img": "/images/case-studies-lumen-atelier.webp",
    "alt": "Rail of neutral-toned garments in a bright clothing studio",
    "body": "Qualified sessions from search and paid media, landing on category and product content that matches the terms shoppers actually use."
  },
  {
    "labels": [
      "CRO",
      "UX",
      "Product pages"
    ],
    "title": "Conversion",
    "img": "/images/adobe-commerce-hero.webp",
    "alt": "Grand retail hall with market stalls and shoppers under a high ceiling",
    "body": "More of that traffic buying, from relevant site search, honest recommendations and product pages that answer the next question."
  },
  {
    "labels": [
      "Email",
      "SMS",
      "Retention"
    ],
    "title": "Repeat Revenue",
    "img": "/images/fsh-merchandising.webp",
    "alt": "Folded shirt, wallet, glasses and accessories arranged as a flat lay",
    "body": "Second and third orders won by lifecycle journeys and replenishment timing, without paying for the click again — which is what makes the licence maths work."
  }
];

const buildItemsA = [
  "Bloomreach implementation support — module selection, phased rollout and honest scope control",
  "Catalog feed design and attribute-model work for search and recommendations",
  "Event tracking, identity and consent architecture with privacy review",
  "Search and merchandising configuration — ranking, facets, synonyms and rules governance",
  "Engagement setup — segments, scenarios, journeys and deliverability foundations"
];

const buildItemsB = [
  "API and system integrations — commerce platform, ERP, PIM, CRM and support tools",
  "Recommendation and personalization placements with holdout measurement",
  "Content and conversational-shopping experiences where they genuinely help",
  "Performance work so discovery widgets never slow the storefront",
  "Monitoring, alerting and incident response across feeds and events"
];

const journeyLabels = ["Homepage", "Category", "Product", "Cart", "Checkout", "Purchase"];

const conversionCards: { title: string; items: string[] }[] = [
  {
    "title": "Discovery",
    "items": [
      "Navigation and category structure aligned with search demand",
      "Site search relevance, synonyms and zero-result recovery",
      "Facet order, filters and sort logic"
    ]
  },
  {
    "title": "Product",
    "items": [
      "Product page structure and content order",
      "Recommendation placement and margin-aware ranking",
      "Reviews, guarantees and delivery messaging"
    ]
  },
  {
    "title": "Mobile & Cart",
    "items": [
      "Mobile search UX and tap targets",
      "Cart behaviour across promotions and segments",
      "Cross-sells that do not interrupt the flow"
    ]
  },
  {
    "title": "Checkout & Testing",
    "items": [
      "Checkout clarity on the commerce platform underneath",
      "A/B and holdout testing with a stated hypothesis and stop rule",
      "Rollout, monitoring and documentation"
    ]
  }
];

type StackCard = { icon: string; title: string; items: string[] };

const stackCards: StackCard[] = [
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Marketing",
    "items": [
      "Email & SMS platforms",
      "Reviews and UGC",
      "Loyalty, referrals and affiliates"
    ]
  },
  {
    "icon": "fa-solid fa-chart-simple",
    "title": "Analytics",
    "items": [
      "Tracking and server-side events",
      "Reporting and dashboards",
      "Attribution and post-purchase surveys"
    ]
  },
  {
    "icon": "fa-solid fa-truck-fast",
    "title": "Operations",
    "items": [
      "Inventory and order management",
      "Carriers, rates and labels",
      "Fulfilment and 3PL connections"
    ]
  },
  {
    "icon": "fa-solid fa-headset",
    "title": "Customer Experience",
    "items": [
      "Commerce platform and storefront",
      "Recommendations and merchandising",
      "Support, helpdesk and returns"
    ]
  },
  {
    "icon": "fa-solid fa-database",
    "title": "Business Systems",
    "items": [
      "CRM and CDP",
      "ERP and PIM",
      "Accounting and reconciliation"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Search relevance, feed quality, tracking and consent, campaigns, SEO, paid media and CRO, plus licence scope. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Identify Growth Opportunities",
    "body": "Everything the audit found, sized by likely revenue impact and effort, so sequencing is argued on evidence."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan with a detailed first ninety days, named owners, a measurement framework and the numbers we expect to move."
  },
  {
    "num": "04",
    "title": "Implement",
    "body": "Weekly delivery against a shared board, with rules and journeys tested before they touch live shoppers."
  },
  {
    "num": "05",
    "title": "Measure & Optimize",
    "body": "Monthly reporting on revenue per visit, search conversion, repeat rate and holdout results, plus what we learned and what changes."
  },
  {
    "num": "06",
    "title": "Scale",
    "body": "Budget into what proved out, cut what did not, and add modules only once the data and team can carry them."
  }
];

const fitRows: { goal: string; fit: string }[] = [
  {
    "goal": "Fix site search",
    "fit": "Discovery optimisation — relevance, synonyms, facets and merchandising rules with weekly governance."
  },
  {
    "goal": "Launch Bloomreach properly",
    "fit": "Implementation support — module scope, feeds, events, consent and phased rollout with measurement from day one."
  },
  {
    "goal": "Grow organic sales",
    "fit": "SEO aligned with on-site search demand — category and product optimization in the language shoppers use."
  },
  {
    "goal": "Generate sales quickly",
    "fit": "PPC & Shopping — feed hygiene first, then Search, Shopping and Performance Max structured for margin."
  },
  {
    "goal": "Improve conversion rate",
    "fit": "CRO with holdouts — search, recommendations and personalization proven, not asserted."
  },
  {
    "goal": "Increase repeat purchases",
    "fit": "Engagement journeys — lifecycle automation, replenishment and win-back with deliverability discipline."
  },
  {
    "goal": "Cut overlapping tools",
    "fit": "Stack consolidation — retire duplicated CDP, email or search contracts Bloomreach already covers."
  },
  {
    "goal": "Scale an established operation",
    "fit": "Integrated growth strategy — every lane and channel running on one plan, one forecast and one owner."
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
    "icon": "fa-solid fa-code-branch",
    "title": "Proper Engineering Practice",
    "items": []
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "items": []
  }
];

const whyUsBodies = [
  "We are not a web shop that also does stores. Every client sells products online, so the pattern library is specific to commerce.",
  "With Bloomreach these three are inseparable. Here they sit in one team, so the feed fix and the campaign change happen in the same week.",
  "If Bloomreach is more platform than your traffic or data maturity needs, we will say so and recommend the lighter tool instead of selling the bigger programme.",
  "We report contribution after ad spend and COGS, with holdout-proven lift — not platform-attributed revenue. Less flattering, more useful.",
  "One agreed measurement setup, so analytics, Bloomreach and the ad platforms are reconciled before anyone argues about performance.",
  "Specialists per discipline rather than generalists spread thin, coordinated by one account lead who owns the number.",
  "Staging, version control, rule documentation and rollback. No merchandising rules changed live without an owner and an expiry date.",
  "You own the store and the data. Reporting shows what we did, what it cost and what moved — including failures."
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
    "name": "Fern & Field",
    "sub": "Bloomreach — garden retail, discovery",
    "img": "/images/ecommerce-web-design-category-template.webp",
    "alt": "Laptop showing an online store category page with product cards",
    "challenge": "Site search returning irrelevant results for seasonal queries, with zero-result searches quietly killing peak demand.",
    "services": "Discovery optimisation, SEO and catalog management.",
    "strategy": "Weekly relevance governance — synonyms, seasonal ranking rules with expiry dates, and feed attributes shoppers actually filter by.",
    "execution": "Synonym and seasonal-rule governance, feed attribute fixes and weekly zero-result review.",
    "result": "Revenue per search up sharply and zero-result rate halved within one season.",
    "metrics": [
      {
        "value": "+34%",
        "label": "Revenue per search"
      },
      {
        "value": "-52%",
        "label": "Zero-result rate"
      },
      {
        "value": "+22%",
        "label": "Revenue per visit"
      }
    ]
  },
  {
    "name": "Lumen Beauty Group",
    "sub": "Bloomreach — beauty, engagement",
    "img": "/images/ret-unbox.webp",
    "alt": "Hands opening a cardboard delivery box lined with tissue paper",
    "challenge": "Lifecycle email volume rising while repeat rate fell, and subscribers unsubscribing faster than acquisition replaced them.",
    "services": "Engagement journeys, retention and creative.",
    "strategy": "Rebuild journeys around replenishment timing and shade/routine data, cut low-value sends, and prove lift with holdouts.",
    "execution": "Journey rebuild around replenishment timing, send-volume cuts and holdout measurement on every flow.",
    "result": "Repeat rate recovered and unsubscribes fell 31% on lower send volume.",
    "metrics": [
      {
        "value": "-31%",
        "label": "Unsubscribe rate"
      },
      {
        "value": "+18%",
        "label": "Repeat rate"
      },
      {
        "value": "-24%",
        "label": "Send volume"
      }
    ]
  },
  {
    "name": "Casa Living",
    "sub": "Bloomreach — homeware, personalization",
    "img": "/images/ecommerce-creative-content-buying-guides.webp",
    "alt": "Desktop monitor showing mobile content layouts in a bright office",
    "challenge": "Recommendation widgets on every page, claimed lift in every report, and no holdout ever run to check.",
    "services": "CRO, personalization governance and development.",
    "strategy": "Margin-aware ranking, placement pruning and permanent holdouts so personalization has to earn its space.",
    "execution": "Margin-aware ranking, placement pruning and permanent holdouts across recommendation slots.",
    "result": "Fewer, better placements lifted contribution per session with proof the board could trust.",
    "metrics": [
      {
        "value": "+13%",
        "label": "Contribution / session"
      },
      {
        "value": "Holdout",
        "label": "Proven lift"
      },
      {
        "value": "-40%",
        "label": "Widget placements"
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
    <div className="blm-card-head">
      <span className="blm-tile blm-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

export default function BloomreachAgencyPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero blm-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Bloomreach Agency</Pill>
              <h1>A Bloomreach Agency for Stores That Want Search and Personalization to Earn Their Keep</h1>
              <p className="lead">Management, marketing, development and creative around Bloomreach — the discovery and engagement platform whose search, merchandising, content and marketing-automation tools sit on top of your commerce platform. We make that layer pay: relevant search, governed personalization and lifecycle campaigns measured against revenue, not platform dashboards.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row blm-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Bloomreach audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="blm-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/ecommerce-development-luxury-comforts-desktop.webp"
                  alt="Desktop monitor showing a furniture store product page with fabric options"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="blm-hero-stats">
                {heroStats.map((s) => (
                  <div className="blm-hero-stat" key={s.label}>
                    <span className="blm-hero-stat-icon">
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
      <section className="section blm-page">
        <div className="container">
          <div className="blm-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Bloomreach challenges we solve</h2>
            <p className="lead">Bloomreach does not run your checkout. It decides what shoppers find, what they see next and what lands in their inbox — which means its value lives or dies on catalog data, relevance tuning and campaign discipline. Licensed and left alone, it is an expensive dashboard.</p>
          </div>
          <div className="blm-prob-grid">
            {problems.map((p) => (
              <article className="blm-prob-card" key={p.title}>
                <span className="blm-tile blm-tile-orange blm-tile-lg">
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
      <section className="section section-soft blm-page">
        <div className="container">
          <div className="blm-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Bloomreach services</h2>
            <p className="lead">Eight services across the whole operation. Each links to the specialist page where the method lives — this page is about how they behave with Bloomreach in the stack.</p>
          </div>
          <div className="blm-services-grid">
            {services.map((s) => (
              <article className="blm-service-card" key={s.num}>
                <p className="blm-service-num">{s.num}</p>
                <CardHead icon={s.icon} title={s.title} href={s.href} />
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="blm-closing">Not sure where the money is leaking? A <Link href="/contact/">Bloomreach audit</Link> covers all eight plus feed quality, relevance and consent. Package detail is on the <Link href="/pricing/">pricing page</Link>.</p>
        </div>
      </section>

      {/* 4. Operations — Store Management */}
      <section className="section section-soft blm-page">
        <div className="container">
          <div className="blm-head">
            <Pill icon="fa-solid fa-compass" center>
              Operations
            </Pill>
            <h2>Bloomreach store management</h2>
            <p className="lead">Whether Bloomreach powers search, engagement or both, the weekly work is the same: clean product data, merchandising decisions, campaigns shipped and reporting somebody reads.</p>
          </div>
          <div className="blm-ops-grid">
            {opsCards.map((c) => (
              <article className="blm-ops-card" key={c.title}>
                <Image
                  className="blm-card-img"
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
          <p className="blm-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, tuned to discovery, merchandising and engagement operations.</p>
        </div>
      </section>

      {/* 5. Growth Model */}
      <section className="section blm-page">
        <div className="container">
          <div className="blm-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center>
              Growth Model
            </Pill>
            <h2>Bloomreach marketing & growth</h2>
            <p className="lead">Three lanes, three outcomes. Bloomreach strengthens all three — discovery for traffic quality, personalization for conversion, engagement for repeat revenue — when each is measured honestly.</p>
          </div>
          <div className="blm-lanes-grid">
            {lanes.map((lane) => (
              <article className="blm-lane-card" key={lane.title}>
                <Image
                  className="blm-lane-img"
                  src={lane.img}
                  alt={lane.alt}
                  width={960}
                  height={640}
                />
                <div className="blm-lane-labels">
                  {lane.labels.map((label, i) => (
                    <span key={label} className="blm-lane-label-item">
                      <h4 className="blm-lane-chip">{label}</h4>
                      {i < lane.labels.length - 1 ? (
                        <i
                          className="fa-solid fa-arrow-right blm-lane-arrow"
                          aria-hidden="true"
                        />
                      ) : null}
                    </span>
                  ))}
                </div>
                <i className="fa-solid fa-arrow-down blm-lane-down" aria-hidden="true" />
                <h3>{lane.title}</h3>
                <p>{lane.body}</p>
              </article>
            ))}
          </div>
          <p className="blm-closing">Detail on each lane lives on <Link href="/ecommerce-marketing/">eCommerce marketing</Link>, <Link href="/conversion-rate-optimization/">CRO</Link> and <Link href="/email-retention-marketing/">email &amp; retention</Link>.</p>
        </div>
      </section>

      {/* 6. Build — Development */}
      <section className="section section-soft blm-page">
        <div className="container">
          <div className="blm-head">
            <Pill icon="fa-solid fa-code" center>
              Build
            </Pill>
            <h2>Bloomreach development & technology</h2>
            <p className="lead">Bloomreach integrates with your commerce platform rather than replacing it, so the engineering is feeds, events, APIs and consent — planned around the trading operation.</p>
          </div>
          <Image
            className="blm-build-img"
            src="/images/bty-merchandising.webp"
            alt="Skincare tubes, jars and a perfume bottle arranged on striped linen"
            width={1920}
            height={960}
          />
          <p className="blm-build-intro">Ten areas we work in on Bloomreach. Feed quality, event tracking and relevance governance are where most engagements start, because they decide whether the licence can pay back.</p>
          <div className="blm-build-grid">
            <CheckList items={buildItemsA} />
            <CheckList items={buildItemsB} />
          </div>
          <p className="blm-closing">The full engineering process, stack and QA approach sits on our <Link href="/ecommerce-development/">eCommerce development &amp; technology</Link> page.</p>
        </div>
      </section>

      {/* 7. Conversion — CRO & Customer Experience */}
      <section className="section blm-page blm-navy">
        <div className="container">
          <div className="blm-head">
            <Pill icon="fa-solid fa-user-group" center tone="dark">
              Conversion
            </Pill>
            <h2>Bloomreach CRO & customer experience</h2>
            <p className="lead">Every step leaks, and personalization can plug leaks or quietly widen them. We measure which step loses the most before adding another recommendation widget.</p>
          </div>
          <div className="blm-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="blm-journey-item">
                <h4 className="blm-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i
                    className="fa-solid fa-arrow-right blm-journey-arrow"
                    aria-hidden="true"
                  />
                ) : null}
              </span>
            ))}
          </div>
          <div className="blm-conv-grid">
            {conversionCards.map((c) => (
              <article className="blm-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list blm-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="blm-closing blm-closing-navy">Personalization is configurable enough to help or to hurt. We change it against holdout evidence, using the method on the <Link href="/conversion-rate-optimization/">CRO page</Link>.</p>
        </div>
      </section>

      {/* 8. Stack — Apps & Integrations */}
      <section className="section blm-page">
        <div className="container">
          <div className="blm-head">
            <Pill icon="fa-solid fa-screwdriver-wrench" center>
              Stack
            </Pill>
            <h2>Bloomreach apps & integrations</h2>
            <p className="lead">We are vendor-neutral. Bloomreach overlaps email, CDP, search and content tools you may already pay for — duplication is where cost and consent risk creep in.</p>
          </div>
          <div className="blm-stack-grid">
            {stackCards.map((c) => (
              <article className="blm-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="blm-closing">Every engagement starts with an overlap audit. Across recent Bloomreach stacks we have taken on, retiring duplicated email, CDP or search tools has funded the optimisation work outright.</p>
        </div>
      </section>

      {/* 9. How It Works — Process */}
      <section className="section section-soft blm-page">
        <div className="container">
          <div className="blm-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Bloomreach growth process</h2>
            <p className="lead">Six steps. With Bloomreach the audit has to cover catalog feed quality, event tracking and consent alongside marketing, because bad data personalizes confidently in the wrong direction.</p>
          </div>
          <div className="blm-steps-grid">
            {steps.map((s) => (
              <article className="blm-step-card" key={s.num}>
                <p className="blm-step-num">{s.num}</p>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="blm-closing">The audit covers discovery, data, campaigns, SEO, paid media, CRO and technology together. With Bloomreach the constraint is as often feed quality as it is traffic.</p>
        </div>
      </section>

      {/* 10. Fit — Services by Business Goal */}
      <section className="section blm-page">
        <div className="container">
          <div className="blm-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Fit
            </Pill>
            <h2>Bloomreach services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most brands need two of these, not all eight — and some need to hear Bloomreach is more platform than they require.</p>
          </div>
          <div className="blm-compare-head">
            <h4>Your goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div
              className={`blm-compare-row${i % 2 === 1 ? " blm-compare-row-alt" : ""}`}
              key={r.goal}
            >
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 11. Why Us */}
      <section className="section section-soft blm-page">
        <div className="container">
          <div className="blm-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us as your Bloomreach agency</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="blm-why-grid">
            {whyUs.map((w, i) => (
              <article className="blm-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{whyUsBodies[i]}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 12. Proof — Results / Case Studies */}
      <section className="section blm-page">
        <div className="container">
          <div className="blm-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Bloomreach results & case studies</h2>
            <p className="lead">Three Bloomreach engagements with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="blm-case-grid">
            {cases.map((c) => (
              <article className="blm-case-card" key={c.name}>
                <Image
                  className="blm-case-img"
                  src={c.img}
                  alt={c.alt}
                  width={960}
                  height={640}
                />
                <h3>{c.name}</h3>
                <p className="blm-case-sub">{c.sub}</p>
                <div>
                  <p className="blm-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="blm-case-label">SERVICES USED</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="blm-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="blm-case-label">EXECUTION</p>
                  <p>{c.execution}</p>
                </div>
                <div>
                  <p className="blm-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="blm-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="blm-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row blm-case-btns">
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
      <section className="section blm-page">
        <div className="container">
          <div className="blm-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Bloomreach FAQs</h2>
            <p className="lead">
              Eight questions that come up in most Bloomreach conversations. More on <Link href="/faqs/">our full FAQ page</Link>.
            </p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 14. Final CTA */}
      <section className="section blm-page final-cta-blue blm-cta">
        <div className="container">
          <h2>Find out whether Bloomreach is earning its licence</h2>
          <p className="lead">Book a Bloomreach audit. We will review search relevance, merchandising rules, data and consent, campaigns, SEO, paid media and conversion, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row blm-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Bloomreach audit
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

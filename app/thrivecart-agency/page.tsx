import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "ThriveCart Agency | Checkout, Upsells & Subscription Growth",
  description: "ThriveCart agency for digital products, courses and subscriptions: cart and funnel optimization, bumps, upsells, affiliates, Learn setup, PPC, SEO and retention.",
  alternates: { canonical: "https://dazzlecommerce.com/thrivecart-agency/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/thrivecart-agency/",
    siteName: "Dazzle Commerce",
    title: "ThriveCart Agency | Checkout, Upsells & Subscription Growth",
    description: "ThriveCart agency for digital products, courses and subscriptions: cart and funnel optimization, bumps, upsells, affiliates, Learn setup, PPC, SEO and retention.",
  },
  twitter: {
    card: "summary_large_image",
    title: "ThriveCart Agency | Checkout, Upsells & Subscription Growth",
    description: "ThriveCart agency for digital products, courses and subscriptions: cart and funnel optimization, bumps, upsells, affiliates, Learn setup, PPC, SEO and retention.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "How much does ThriveCart cost?",
    "a": "ThriveCart has historically been sold differently from subscription-first rivals, and its plans and add-ons — such as advanced features, course tools and tax handling — have changed over time, so check the current offer before budgeting. On top of the platform cost you pay payment-processing fees on each sale, plus the tools around it for email and support. We scope the full stack against your funnel margin and tell you plainly if a simpler checkout would serve you better."
  },
  {
    "q": "Is ThriveCart a full online store?",
    "a": "No. ThriveCart is a cart and checkout layer for defined offers: digital products, courses, memberships, subscriptions and simple physical products. It is not built for large catalogues, faceted browsing or inventory-led merchandising. Pair it with a website and content that create demand, or choose a storefront platform if browsing is how your buyers shop."
  },
  {
    "q": "ThriveCart or SamCart or ClickFunnels?",
    "a": "Usually the decision turns on what sits around the checkout. ThriveCart suits sellers who already have traffic and a site and want a strong cart with bumps, upsells, affiliates and built-in courses. SamCart leans into creator sales pages. ClickFunnels adds broader funnel and page building. We recommend based on your offer and team, not on which generates more setup work."
  },
  {
    "q": "Does ThriveCart handle VAT and sales tax?",
    "a": "It offers tax features and integrations that can calculate and collect tax in many situations, but configuration is not the same as advice. Your obligations depend on what you sell, where your buyers are and your own registrations. We configure the settings carefully and flag where you need your accountant or a tax specialist to confirm them."
  },
  {
    "q": "How do affiliates work on ThriveCart?",
    "a": "ThriveCart includes affiliate programme tools: commission settings, partner links, tracking and payout support. The software is the easy part. Programmes succeed on partner recruitment, assets, launch support and transparent payouts — and on modelling commission against refund-adjusted margin before partners start mailing."
  },
  {
    "q": "Can you take over a ThriveCart account another team built?",
    "a": "Yes. Onboarding starts with a documented audit: products and pricing, cart and funnel configuration, subscriptions and dunning, affiliates, tax and payment settings, integrations and course access, plus tracking reconciliation. You keep that document either way."
  },
  {
    "q": "Can you migrate us to or from ThriveCart?",
    "a": "Both directions. Products, pages and course content move as a project; subscribers and stored payment methods are the hard part, because card tokens sit with the payment provider and may not transfer cleanly. We scope that honestly before anything moves, with a plan for re-collecting payment details if needed."
  },
  {
    "q": "Who owns the account, the data and the audience?",
    "a": "You do — the ThriveCart account, customer data, domain, ad accounts and email platform, subject to your ThriveCart plan. We work under our own logins. If we part ways, our access is removed and everything stays with you, documented."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-cart-shopping",
    "value": "Cart",
    "label": "Checkout-first design"
  },
  {
    "icon": "fa-solid fa-arrow-trend-up",
    "value": "Upsells",
    "label": "Bumps and downsells"
  },
  {
    "icon": "fa-solid fa-rotate",
    "value": "Subscriptions",
    "label": "Plans and payment options"
  },
  {
    "icon": "fa-solid fa-graduation-cap",
    "value": "Learn",
    "label": "Courses built in"
  }
];

const heroChecks = [
  "Plan, add-on and payment-processing costs scoped honestly against the margin your funnel actually carries",
  "Cart, bump, upsell and downsell designed as one buying decision, not four separate surprises",
  "Reporting by product, traffic source and affiliate, so scaling decisions rest on contribution rather than gross sales"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-sack-dollar",
    "title": "Add-ons bought blind",
    "body": "Pro features, course tools or tax add-ons switched on before anyone checked whether your funnel uses them."
  },
  {
    "icon": "fa-solid fa-store-slash",
    "title": "Cart asked to be a store",
    "body": "A growing catalogue squeezed into cart pages, with no browsing, search or merchandising for buyers who are not ready yet."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Funnel stack overload",
    "body": "Bump, upsell and downsell all firing on every order, lifting order value on paper while refunds climb behind it."
  },
  {
    "icon": "fa-solid fa-file-lines",
    "title": "Cart page, no case made",
    "body": "Traffic sent straight to a checkout with no sales page doing the persuading, then blamed on the cart for not converting."
  },
  {
    "icon": "fa-solid fa-credit-card",
    "title": "Renewals left to fail",
    "body": "Subscription payments declining with weak dunning, no card updater and no save offer, so members lapse silently."
  },
  {
    "icon": "fa-solid fa-users-slash",
    "title": "Affiliates left idle",
    "body": "Partners approved and forgotten — no assets, no launch support, no tracking checks — so promotion never really starts."
  },
  {
    "icon": "fa-solid fa-receipt",
    "title": "Tax set up by guesswork",
    "body": "VAT and sales-tax settings copied from a tutorial, creating liability in markets nobody meant to sell into."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Invisible to search",
    "body": "A cart with nothing indexable around it, so every sale depends on paid clicks or a launch list."
  },
  {
    "icon": "fa-solid fa-cart-arrow-down",
    "title": "Abandoned carts",
    "body": "Buyers reaching the cart and vanishing, with no recovery sequence, retargeting or friction fix in place."
  },
  {
    "icon": "fa-solid fa-rotate-right",
    "title": "Churn at first renewal",
    "body": "A good first purchase followed by silence. No onboarding, progress nudges or reason to stay past month one."
  },
  {
    "icon": "fa-solid fa-plug-circle-xmark",
    "title": "Access that never arrives",
    "body": "Course enrolment or downloads depending on an integration nobody has tested since the funnel was built."
  },
  {
    "icon": "fa-solid fa-chart-column",
    "title": "Numbers that disagree",
    "body": "ThriveCart, the ad platforms and the bank each telling a different story about the same campaign."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "ThriveCart Management",
    "href": "/ecommerce-management/",
    "body": "Day-to-day product, cart, subscription and affiliate management on a documented weekly rhythm."
  },
  {
    "num": "02",
    "icon": "fa-solid fa-bullhorn",
    "title": "ThriveCart Marketing",
    "href": "/ecommerce-marketing/",
    "body": "Integrated acquisition across search, paid, social, email and affiliates, planned around launches and evergreen funnels."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "ThriveCart SEO",
    "href": "/ecommerce-seo/",
    "body": "Search strategy for the site and content around your cart, where ThriveCart itself gives you little to rank."
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "ThriveCart PPC & Paid Advertising",
    "href": "/ecommerce-ppc/",
    "body": "Google, Meta and YouTube campaigns judged on contribution after refunds, not on platform-reported conversions."
  },
  {
    "num": "05",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "ThriveCart CRO",
    "href": "/conversion-rate-optimization/",
    "body": "Cart, bump, upsell and downsell optimization, tested rather than assumed."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-envelope-open-text",
    "title": "ThriveCart Email & Retention",
    "href": "/email-retention-marketing/",
    "body": "Onboarding, completion, renewal-save and next-offer flows, so the second purchase is cheaper than the first."
  },
  {
    "num": "07",
    "icon": "fa-solid fa-code",
    "title": "ThriveCart Setup & Integrations",
    "href": "/ecommerce-development/",
    "body": "Cart and funnel configuration, Learn course setup, webhooks and the integrations that deliver what was sold."
  },
  {
    "num": "08",
    "icon": "fa-solid fa-camera",
    "title": "ThriveCart Creative & Content",
    "href": "/ecommerce-creative-content/",
    "body": "Sales-page copy support, product visuals, video and campaign creative that match the promise being sold."
  }
];

type OpsCard = { icon: string; title: string; img: string; alt: string; items: string[] };

const opsCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-box-open",
    "title": "Products & Pricing",
    "img": "/images/dub-insight-payments.webp",
    "alt": "Hands placing a card above a tablet showing product photos",
    "items": [
      "Product, pricing and payment-plan updates checked before they go live",
      "Bumps, upsells and downsells kept relevant to the core offer",
      "Coupons, trials and launch windows opened and closed on schedule",
      "Cart-page content, proof and guarantees kept current"
    ]
  },
  {
    "icon": "fa-solid fa-sliders",
    "title": "Cart Operations",
    "img": "/images/fdb-subscription.webp",
    "alt": "Open gift box of pastries and flowers tied with ribbon",
    "items": [
      "Cart fields, payment methods, currencies and tax settings per market",
      "Subscription, dunning and cancellation-save configuration",
      "Affiliate commissions, assets and payout checks"
    ]
  },
  {
    "icon": "fa-solid fa-key",
    "title": "Delivery & Access",
    "img": "/images/ecommerce-audit-conversion.webp",
    "alt": "Woman holding a payment card while shopping on a laptop",
    "items": [
      "Learn course, download and community access tested after every change",
      "Receipts, onboarding emails and support routes monitored",
      "Refunds, chargebacks and failed renewals reviewed weekly"
    ]
  },
  {
    "icon": "fa-solid fa-chart-column",
    "title": "Reporting",
    "img": "/images/tro-analytics.webp",
    "alt": "Desk with monitors showing analytics charts and dashboards",
    "items": [
      "Sales by product, source and affiliate with refund-adjusted revenue",
      "Cart conversion, bump and upsell take rates, and churn",
      "Growth opportunities sized by likely impact and effort"
    ]
  }
];

type Lane = { labels: string[]; title: string; body: string; img: string; alt: string };

const lanes: Lane[] = [
  {
    "labels": [
      "Content",
      "SEO",
      "Paid social",
      "Affiliates"
    ],
    "title": "Traffic",
    "img": "/images/ecommerce-creative-content-short-form-videos.webp",
    "alt": "Phone on a tripod filming waves on a beach",
    "body": "Qualified buyers arriving from content, search, ads and partners who already understand the problem your offer solves — because a cart page cannot do the educating on its own."
  },
  {
    "labels": [
      "CRO",
      "Cart",
      "Upsells"
    ],
    "title": "Conversion",
    "img": "/images/ecommerce-web-design-landing-page-kit.webp",
    "alt": "Monitor showing a product landing page on a wooden desk",
    "body": "More of that traffic buying, from research-led work on the offer, price presentation and a cart that asks for as little as possible."
  },
  {
    "labels": [
      "Email",
      "Community",
      "Retention"
    ],
    "title": "Repeat Revenue",
    "img": "/images/ecommerce-creative-content-email-graphics.webp",
    "alt": "Laptop with a blank screen in front of a wall of sticky notes",
    "body": "Second purchases and renewals won through onboarding, completion and save flows, without paying for the click again — which is what makes digital economics work."
  }
];

const buildItemsA = [
  "ThriveCart setup and migration support — products, pricing, payment plans and launch planning",
  "Cart-page design and embed configuration with mobile and speed budgets",
  "Bump, upsell and downsell architecture matched to the offer and its margins",
  "Subscription, membership and dunning configuration with save offers",
  "ThriveCart Learn course setup — structure, access rules and student onboarding"
];

const buildItemsB = [
  "Affiliate programme setup — commissions, tracking, assets and partner onboarding",
  "Email platform, CRM and analytics connections with server-side purchase events",
  "Custom domains, tracking pixels, consent and tax configuration",
  "A/B testing setup on cart and funnel variants with a stop rule",
  "Migration planning to or from ThriveCart, including subscriber and payment-token realities"
];

const journeyLabels = [
  "Traffic",
  "Sales page",
  "Cart",
  "Bump",
  "Upsell",
  "Delivery"
];

const conversionCards: { title: string; items: string[] }[] = [
  {
    "title": "Discovery",
    "items": [
      "Offer and audience fit before cart design",
      "Sales-page promise matched to the traffic source",
      "Proof and outcome detail before the cart link"
    ]
  },
  {
    "title": "Cart Page",
    "items": [
      "Cart layout, fields and payment options",
      "Price, guarantee and payment-plan clarity",
      "Trust elements — support, secure payment, refunds"
    ]
  },
  {
    "title": "Bump & Upsell",
    "items": [
      "Bump relevance and price against the core offer",
      "Upsell and downsell logic that respects the first yes",
      "Mobile experience across every funnel step"
    ]
  },
  {
    "title": "Testing & Trust",
    "items": [
      "A/B testing with a stated hypothesis and a stop rule",
      "Refund and complaint monitoring alongside take rate",
      "Rollout per product, monitoring and documentation"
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
      "Affiliate networks and partners",
      "Webinar and launch tools"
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
    "icon": "fa-solid fa-graduation-cap",
    "title": "Delivery",
    "items": [
      "ThriveCart Learn and course platforms",
      "Community tools",
      "Digital download delivery"
    ]
  },
  {
    "icon": "fa-solid fa-headset",
    "title": "Customer Experience",
    "items": [
      "Helpdesk and support inboxes",
      "Reviews and testimonials",
      "Cancellation-save and dunning tools"
    ]
  },
  {
    "icon": "fa-solid fa-database",
    "title": "Business Systems",
    "items": [
      "CRM",
      "Accounting and reconciliation",
      "Tax and invoicing tools"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Offer, sales page, cart, bumps and upsells, subscriptions, affiliates, tax setup, tracking and course access. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Identify Growth Opportunities",
    "body": "Everything the audit found, sized by likely revenue impact and effort per product, so sequencing is argued on evidence."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan with a detailed first ninety days, named owners, a measurement framework and the numbers we expect to move."
  },
  {
    "num": "04",
    "title": "Implement",
    "body": "Weekly delivery against a shared board, with cart and funnel changes tested before they touch live traffic."
  },
  {
    "num": "05",
    "title": "Measure & Optimize",
    "body": "Monthly reporting on revenue, cart conversion, average order value, refunds and churn, plus what we learned and what changes."
  },
  {
    "num": "06",
    "title": "Scale",
    "body": "Budget into what proved out, cut what did not, and add products, affiliates or channels once delivery can carry them."
  }
];

const fitRows: { goal: string; fit: string }[] = [
  {
    "goal": "Launch a digital product",
    "fit": "Setup support — product, cart, bump, delivery access, launch checklist and post-launch monitoring."
  },
  {
    "goal": "Sell a course or membership",
    "fit": "Learn and subscription configuration — pricing plans, access rules, onboarding and dunning."
  },
  {
    "goal": "Grow organic sales",
    "fit": "SEO and content around the cart — the indexable pages ThriveCart does not give you, pointing at the offer."
  },
  {
    "goal": "Generate sales quickly",
    "fit": "PPC and paid social — funnel and tracking hygiene first, then campaigns judged on refund-adjusted contribution."
  },
  {
    "goal": "Improve conversion rate",
    "fit": "ThriveCart CRO — research, prioritised hypotheses and testing across cart, bump, upsell and downsell."
  },
  {
    "goal": "Increase repeat purchases",
    "fit": "Email and retention — onboarding, completion, renewal-save and next-offer flows by customer segment."
  },
  {
    "goal": "Fix tax, affiliates or tracking",
    "fit": "Clean-up work — tax settings reviewed with your adviser, partner assets rebuilt, tracking reconciled."
  },
  {
    "goal": "Scale an established funnel",
    "fit": "Integrated growth strategy — every lane and partner running on one plan, one forecast and one owner."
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
    "title": "Proper Testing Practice",
    "items": []
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "items": []
  }
];

const whyUsBodies = [
  "We are not a web shop that also does carts. Every client sells online, so the pattern library is specific to commerce.",
  "On ThriveCart these three are inseparable. Here they sit in one team, so the cart fix and the campaign change happen in the same week.",
  "If ThriveCart is the wrong fit — a large catalogue, complex inventory, deep merchandising — we will say so and recommend the fuller storefront instead.",
  "We report contribution after ad spend, refunds and fees, by product and source — not just gross sales. Less flattering, more useful.",
  "One agreed measurement setup, so analytics, ThriveCart and the ad platforms are reconciled before anyone argues about performance.",
  "Specialists per discipline rather than generalists spread thin, coordinated by one account lead who owns the number.",
  "Test purchases, staging checks and rollback plans. No funnel changes pushed live during a launch without a test order.",
  "You own the account and the data. Reporting shows what we did, what it cost and what moved — including failures."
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
    "name": "The Pantry Club",
    "sub": "ThriveCart — subscription box and digital add-ons",
    "img": "/images/hlt-subscription.webp",
    "alt": "Breakfast plate with berries beside coffee, avocado and honey",
    "challenge": "A subscription offer with healthy first orders and weak renewals, plus a bump that duplicated what subscribers already received.",
    "services": "ThriveCart management, CRO and retention.",
    "strategy": "Rebuild the bump around a genuine complement, add renewal reminders with a save offer, and simplify payment-plan choices at the cart.",
    "execution": "Cart redesign, bump replacement, dunning sequence and onboarding emails tied to the first delivery.",
    "result": "Renewal retention steadied and bump refunds fell, while average order value held without heavier discounting.",
    "metrics": [
      {
        "value": "Steadier",
        "label": "Renewal retention"
      },
      {
        "value": "Fewer",
        "label": "Bump refunds"
      },
      {
        "value": "Held",
        "label": "Average order value"
      }
    ]
  },
  {
    "name": "Studio Form Pilates",
    "sub": "ThriveCart Learn — courses and membership",
    "img": "/images/about-team-1.webp",
    "alt": "Portrait of a smiling woman with long dark hair",
    "challenge": "Courses sold through ThriveCart but delivered through a tangle of manual enrolments, with students emailing for access after every launch.",
    "services": "Learn setup, integrations and email retention.",
    "strategy": "Move delivery into ThriveCart Learn, automate access on purchase, and build onboarding that gets students to a first class quickly.",
    "execution": "Course migration, access-rule configuration, test purchases across every product and a completion-nudge sequence.",
    "result": "Access support tickets largely disappeared and course completion became measurable for the first time.",
    "metrics": [
      {
        "value": "Automated",
        "label": "Course access"
      },
      {
        "value": "Fewer",
        "label": "Support tickets"
      },
      {
        "value": "Measured",
        "label": "Completion rate"
      }
    ]
  },
  {
    "name": "Atlas Language Lab",
    "sub": "ThriveCart — digital products and affiliates",
    "img": "/images/aus-ind-beauty.webp",
    "alt": "Shelves of blue and white skincare bottles in a bright room",
    "challenge": "Affiliates driving most sales on commission terms nobody had modelled, with tax settings copied from another seller in another country.",
    "services": "Affiliate clean-up, funnel CRO and reporting.",
    "strategy": "Model commission against refund-adjusted margin, rebuild partner assets, and have tax configuration reviewed properly before the next launch.",
    "execution": "Commission restructure, tracking reconciliation, cart-page proof sections and a partner launch calendar.",
    "result": "Partner promotion became profitable to scale and the next launch ran without tax or tracking surprises.",
    "metrics": [
      {
        "value": "Modelled",
        "label": "Affiliate margin"
      },
      {
        "value": "Reconciled",
        "label": "Partner tracking"
      },
      {
        "value": "Cleaner",
        "label": "Launch operations"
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
    <div className="thr-card-head">
      <span className="thr-tile thr-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

export default function ThriveCartAgencyPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero thr-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">ThriveCart Agency</Pill>
              <h1>A ThriveCart Agency for Checkouts That Earn Their Keep</h1>
              <p className="lead">Cart, funnel, marketing and retention support for ThriveCart — built around what the platform does best: high-converting checkout pages for digital products, courses, memberships and subscriptions, with bumps, upsells, downsells and affiliate tools attached to the offer you already sell.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row thr-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a ThriveCart audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="thr-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/crg-checkout.webp"
                  alt="Hands holding a payment card while typing on a laptop at a desk"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="thr-hero-stats">
                {heroStats.map((s) => (
                  <div className="thr-hero-stat" key={s.label}>
                    <span className="thr-hero-stat-icon">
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
      <section className="section thr-page">
        <div className="container">
          <div className="thr-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>ThriveCart challenges we solve</h2>
            <p className="lead">ThriveCart is a checkout layer, not a storefront or a website. That focus is its strength when traffic arrives ready to buy, and its limit when you need catalogue browsing, content-led discovery or deep inventory handling. Most of what goes wrong is funnel maths and follow-through, not the cart itself.</p>
          </div>
          <div className="thr-prob-grid">
            {problems.map((p) => (
              <article className="thr-prob-card" key={p.title}>
                <span className="thr-tile thr-tile-orange thr-tile-lg">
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
      <section className="section section-soft thr-page">
        <div className="container">
          <div className="thr-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our ThriveCart services</h2>
            <p className="lead">Eight services across the whole funnel. Each links to the specialist page where the method lives — this page is about how they behave on ThriveCart specifically.</p>
          </div>
          <div className="thr-services-grid">
            {services.map((s) => (
              <article className="thr-service-card" key={s.num}>
                <p className="thr-service-num">{s.num}</p>
                <CardHead icon={s.icon} title={s.title} href={s.href} />
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="thr-closing">Not sure where the money is leaking? A{" "}<Link href="/contact/">ThriveCart audit</Link> covers all eight plus the funnel economics. Package detail is on the <Link href="/pricing/">pricing page</Link>.</p>
        </div>
      </section>

      {/* 4. Operations — Store Management */}
      <section className="section section-soft thr-page">
        <div className="container">
          <div className="thr-head">
            <Pill icon="fa-solid fa-compass" center>
              Operations
            </Pill>
            <h2>ThriveCart cart and funnel management</h2>
            <p className="lead">Everything that has to happen every week around your products, subscribers and affiliates, whether or not anyone has time for it. Documented, scheduled and visible to you on a shared board.</p>
          </div>
          <div className="thr-ops-grid">
            {opsCards.map((c) => (
              <article className="thr-ops-card" key={c.title}>
                <Image
                  className="thr-card-img"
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
          <p className="thr-closing">Same operating model as our{" "}<Link href="/ecommerce-management/">eCommerce management</Link> service, tuned to the way ThriveCart carts, subscriptions and affiliates actually behave.</p>
        </div>
      </section>

      {/* 5. Growth Model */}
      <section className="section thr-page">
        <div className="container">
          <div className="thr-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center>
              Growth Model
            </Pill>
            <h2>ThriveCart marketing &amp; growth</h2>
            <p className="lead">Three lanes, three outcomes. On ThriveCart the first lane usually lives elsewhere — your site, content and ads sending buyers to a cart page built to finish the job.</p>
          </div>
          <div className="thr-lanes-grid">
            {lanes.map((lane) => (
              <article className="thr-lane-card" key={lane.title}>
                <Image
                  className="thr-lane-img"
                  src={lane.img}
                  alt={lane.alt}
                  width={960}
                  height={640}
                />
                <div className="thr-lane-labels">
                  {lane.labels.map((label, i) => (
                    <span key={label} className="thr-lane-label-item">
                      <h4 className="thr-lane-chip">{label}</h4>
                      {i < lane.labels.length - 1 ? (
                        <i
                          className="fa-solid fa-arrow-right thr-lane-arrow"
                          aria-hidden="true"
                        />
                      ) : null}
                    </span>
                  ))}
                </div>
                <i className="fa-solid fa-arrow-down thr-lane-down" aria-hidden="true" />
                <h3>{lane.title}</h3>
                <p>{lane.body}</p>
              </article>
            ))}
          </div>
          <p className="thr-closing">Detail on each lane lives on{" "}<Link href="/ecommerce-marketing/">eCommerce marketing</Link>,{" "}<Link href="/conversion-rate-optimization/">CRO</Link> and{" "}<Link href="/email-retention-marketing/">email &amp; retention</Link>.</p>
        </div>
      </section>

      {/* 6. Build — Development */}
      <section className="section section-soft thr-page">
        <div className="container">
          <div className="thr-head">
            <Pill icon="fa-solid fa-code" center>
              Build
            </Pill>
            <h2>ThriveCart setup &amp; technology</h2>
            <p className="lead">ThriveCart is hosted software, so the work is cart design, funnel configuration, integrations and testing rather than maintaining a codebase — planned around the margins the business has to protect.</p>
          </div>
          <Image
            className="thr-build-img"
            src="/images/ecommerce-development-hero.webp"
            alt="Laptop showing code on screen in a dim workspace"
            width={1920}
            height={960}
          />
          <p className="thr-build-intro">Ten areas we work in on ThriveCart. Cart design, payment and tax configuration and post-purchase access are where most engagements start, because they are where refunds and support tickets quietly begin.</p>
          <div className="thr-build-grid">
            <CheckList items={buildItemsA} />
            <CheckList items={buildItemsB} />
          </div>
          <p className="thr-closing">The full engineering process, stack and QA approach sits on our{" "}<Link href="/ecommerce-development/">eCommerce development &amp; technology</Link>{" "}page.</p>
        </div>
      </section>

      {/* 7. Conversion — CRO & Customer Experience */}
      <section className="section thr-page thr-navy">
        <div className="container">
          <div className="thr-head">
            <Pill icon="fa-solid fa-user-group" center tone="dark">
              Conversion
            </Pill>
            <h2>ThriveCart CRO &amp; customer experience</h2>
            <p className="lead">Every step leaks, and on a cart-first funnel the expensive leak is often after the first yes: a bump nobody wants, an upsell that breaks trust, or a subscription that churns at the first renewal.</p>
          </div>
          <div className="thr-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="thr-journey-item">
                <h4 className="thr-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i
                    className="fa-solid fa-arrow-right thr-journey-arrow"
                    aria-hidden="true"
                  />
                ) : null}
              </span>
            ))}
          </div>
          <div className="thr-conv-grid">
            {conversionCards.map((c) => (
              <article className="thr-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list thr-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="thr-closing thr-closing-navy">ThriveCart bumps, upsells and downsells are configurable enough to help or to hurt. We change them against evidence, using the method on the{" "}<Link href="/conversion-rate-optimization/">CRO page</Link>.</p>
        </div>
      </section>

      {/* 8. Stack — Apps & Integrations */}
      <section className="section thr-page">
        <div className="container">
          <div className="thr-head">
            <Pill icon="fa-solid fa-screwdriver-wrench" center>
              Stack
            </Pill>
            <h2>ThriveCart apps &amp; integrations</h2>
            <p className="lead">We are vendor-neutral. The right stack is the smallest one that delivers the product, emails the buyer and reconciles the money — every extra tool is another login and another renewal.</p>
          </div>
          <div className="thr-stack-grid">
            {stackCards.map((c) => (
              <article className="thr-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="thr-closing">Every engagement starts with an integration and access audit: what fires on purchase, what the buyer actually receives, and where a failed connection would leave them. Consolidation usually removes duplicate tools with no loss of function.</p>
        </div>
      </section>

      {/* 9. How It Works — Process */}
      <section className="section section-soft thr-page">
        <div className="container">
          <div className="thr-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our ThriveCart growth process</h2>
            <p className="lead">Six steps. On ThriveCart the audit has to cover funnel economics, tax and payment configuration and course access as well as marketing, because a mispriced upsell can cap a whole campaign.</p>
          </div>
          <div className="thr-steps-grid">
            {steps.map((s) => (
              <article className="thr-step-card" key={s.num}>
                <p className="thr-step-num">{s.num}</p>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="thr-closing">The audit covers offer, traffic, cart, retention and technology together. On ThriveCart the constraint is as often funnel structure as it is traffic volume.</p>
        </div>
      </section>

      {/* 10. Fit — Services by Business Goal */}
      <section className="section thr-page">
        <div className="container">
          <div className="thr-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Fit
            </Pill>
            <h2>ThriveCart services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most sellers need two of these, not all eight.</p>
          </div>
          <div className="thr-compare-head">
            <h4>Your goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div
              className={`thr-compare-row${i % 2 === 1 ? " thr-compare-row-alt" : ""}`}
              key={r.goal}
            >
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 11. Why Us */}
      <section className="section section-soft thr-page">
        <div className="container">
          <div className="thr-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us as your ThriveCart agency</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="thr-why-grid">
            {whyUs.map((w, i) => (
              <article className="thr-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{whyUsBodies[i]}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 12. Proof — Results / Case Studies */}
      <section className="section thr-page">
        <div className="container">
          <div className="thr-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>ThriveCart results &amp; case studies</h2>
            <p className="lead">Three ThriveCart engagements with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="thr-case-grid">
            {cases.map((c) => (
              <article className="thr-case-card" key={c.name}>
                <Image
                  className="thr-case-img"
                  src={c.img}
                  alt={c.alt}
                  width={960}
                  height={640}
                />
                <h3>{c.name}</h3>
                <p className="thr-case-sub">{c.sub}</p>
                <div>
                  <p className="thr-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="thr-case-label">SERVICES USED</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="thr-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="thr-case-label">EXECUTION</p>
                  <p>{c.execution}</p>
                </div>
                <div>
                  <p className="thr-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="thr-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="thr-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row thr-case-btns">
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
      <section className="section thr-page">
        <div className="container">
          <div className="thr-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>ThriveCart FAQs</h2>
            <p className="lead">Eight questions that come up in most ThriveCart conversations. More on{" "}<Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 14. Final CTA */}
      <section className="section thr-page final-cta-blue thr-cta">
        <div className="container">
          <h2>Find out what your ThriveCart funnel is costing you</h2>
          <p className="lead">Book a ThriveCart audit. We will review the cart, bumps, upsells and downsells, subscriptions, affiliates, tax and payment setup, tracking and retention, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row thr-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a ThriveCart audit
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

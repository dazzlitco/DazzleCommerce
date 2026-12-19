import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "SamCart Agency | Checkout, Funnels & Creator Commerce Growth",
  description: "SamCart agency for creators and digital brands: checkout and sales-page optimization, order bumps, upsells, subscriptions, affiliates, SEO, PPC and retention.",
  alternates: { canonical: "https://dazzlecommerce.com/samcart-agency/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/samcart-agency/",
    siteName: "Dazzle Commerce",
    title: "SamCart Agency | Checkout, Funnels & Creator Commerce Growth",
    description: "SamCart agency for creators and digital brands: checkout and sales-page optimization, order bumps, upsells, subscriptions, affiliates, SEO, PPC and retention.",
  },
  twitter: {
    card: "summary_large_image",
    title: "SamCart Agency | Checkout, Funnels & Creator Commerce Growth",
    description: "SamCart agency for creators and digital brands: checkout and sales-page optimization, order bumps, upsells, subscriptions, affiliates, SEO, PPC and retention.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "How much does SamCart cost?",
    "a": "SamCart is sold as a subscription with tiers that unlock features such as upsells, affiliates and additional seats, and you also pay payment-processing fees on each sale. The honest total depends on your tier, sales volume, payment provider and the tools around it for email, course delivery and support. We scope the full stack cost against the margin your offer carries, and tell you plainly if a simpler checkout would serve you better."
  },
  {
    "q": "Is SamCart a full online store?",
    "a": "Not really, and that is the point. SamCart is checkout-first: sales pages and a focused buying flow for a defined offer. It is not built for large catalogues, faceted browsing, complex variants or inventory-led merchandising. If buyers need to browse hundreds of products, a storefront platform will serve you better; if they need to say yes to one clear offer, SamCart is in its element."
  },
  {
    "q": "SamCart or ThriveCart or ClickFunnels?",
    "a": "Usually the decision turns on what sits around the checkout. SamCart suits creators who want polished sales pages, bumps, upsells, subscriptions and affiliates in one hosted tool. ThriveCart is a checkout layer often paired with an existing site. ClickFunnels adds broader funnel and page building. We recommend based on your offer, traffic and team — not on which generates more billable setup work."
  },
  {
    "q": "Can SamCart sell physical products?",
    "a": "Yes, within limits. Simple physical products and bundles work, and many brands pair a SamCart checkout with fulfilment elsewhere. But shipping rules, inventory depth and catalogue merchandising are not its strengths. We will tell you when the physical side has outgrown a checkout-first setup."
  },
  {
    "q": "How do affiliates work on SamCart?",
    "a": "SamCart includes affiliate programme tools on suitable plans: commission settings, partner links and tracking. The software is the easy part. Programmes succeed on partner recruitment, assets, launch support and prompt, transparent payouts — and on checking that tracking still fires before a partner mails their list."
  },
  {
    "q": "Can you take over a SamCart account another team built?",
    "a": "Yes. Onboarding starts with a documented audit: products and pricing, checkout and upsell configuration, subscriptions and dunning, affiliates, integrations and delivery access, plus tracking reconciliation. You keep that document whether or not we continue together."
  },
  {
    "q": "Can you migrate us to or from SamCart?",
    "a": "Both directions. Products, pages and content move as a project; subscribers and stored payment methods are the hard part, because card tokens sit with the payment provider and may not transfer cleanly. We scope that honestly before anything moves, with a plan for re-collecting payment details if needed."
  },
  {
    "q": "Who owns the account, the data and the audience?",
    "a": "You do — the SamCart account, customer data, domain, ad accounts and email platform, subject to your SamCart subscription. We work under our own logins. If we part ways, our access is removed and everything stays with you, documented."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-cart-shopping",
    "value": "Checkout",
    "label": "First, by design"
  },
  {
    "icon": "fa-solid fa-arrow-trend-up",
    "value": "Bumps",
    "label": "And one-click upsells"
  },
  {
    "icon": "fa-solid fa-rotate",
    "value": "Subscriptions",
    "label": "Memberships and plans"
  },
  {
    "icon": "fa-solid fa-users",
    "value": "Affiliates",
    "label": "Built-in programme tools"
  }
];

const heroChecks = [
  "Plan, payment processing and add-on costs scoped honestly against the margin your offer actually carries",
  "Sales page, checkout, order bump and upsell stack designed as one buying decision, not four separate pages",
  "Reporting by offer, traffic source and affiliate, so scaling decisions rest on contribution rather than gross sales"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-sack-dollar",
    "title": "Plan cost, unclear return",
    "body": "A higher SamCart tier signed before anyone checked whether the features it unlocks are the ones your offer needs."
  },
  {
    "icon": "fa-solid fa-store-slash",
    "title": "Checkout asked to be a store",
    "body": "Dozens of products forced into a checkout-first tool, with no real catalogue, search or merchandising for buyers to browse."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Bump and upsell pile-up",
    "body": "Every add-on switched on at once, lifting the headline order value while refunds and complaints climb behind it."
  },
  {
    "icon": "fa-solid fa-file-lines",
    "title": "Sales page that undersells",
    "body": "A strong course or membership described in generic claims, with no proof, curriculum detail or answer to the obvious objections."
  },
  {
    "icon": "fa-solid fa-credit-card",
    "title": "Failed payments ignored",
    "body": "Subscription renewals declining with no dunning sequence, card updater or save offer, so members lapse silently."
  },
  {
    "icon": "fa-solid fa-users-slash",
    "title": "Affiliates unmanaged",
    "body": "Partners recruited, then left without assets, commission clarity or tracking checks, so promotion stalls after launch week."
  },
  {
    "icon": "fa-solid fa-gauge-high",
    "title": "Slow, heavy pages",
    "body": "Oversized video and images on the sales page turning warm traffic cold before the checkout ever loads."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "No search presence",
    "body": "A checkout with nothing indexable around it, so every sale depends on paid clicks or a launch list."
  },
  {
    "icon": "fa-solid fa-cart-arrow-down",
    "title": "Abandoned checkouts",
    "body": "Buyers starting checkout and vanishing, with no recovery email, retargeting or friction fix in place."
  },
  {
    "icon": "fa-solid fa-rotate-right",
    "title": "One-and-done buyers",
    "body": "A good first purchase followed by silence. No onboarding, completion nudges or next-offer path for existing customers."
  },
  {
    "icon": "fa-solid fa-plug-circle-xmark",
    "title": "Access that never arrives",
    "body": "Course enrolment, downloads or community invites depending on a webhook nobody has tested since setup."
  },
  {
    "icon": "fa-solid fa-chart-column",
    "title": "Numbers that disagree",
    "body": "SamCart, the ad platforms and the bank each telling a different story about the same launch."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "SamCart Management",
    "href": "/ecommerce-management/",
    "body": "Day-to-day product, checkout, subscription and affiliate management on a documented weekly rhythm."
  },
  {
    "num": "02",
    "icon": "fa-solid fa-bullhorn",
    "title": "SamCart Marketing",
    "href": "/ecommerce-marketing/",
    "body": "Integrated acquisition across search, paid, social, email and affiliates, planned around launches and evergreen offers."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "SamCart SEO",
    "href": "/ecommerce-seo/",
    "body": "Search strategy for the content and sales pages around your checkout, where SamCart itself gives you little to rank."
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "SamCart PPC & Paid Advertising",
    "href": "/ecommerce-ppc/",
    "body": "Google, Meta and YouTube campaigns judged on contribution after refunds, not on platform-reported conversions."
  },
  {
    "num": "05",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "SamCart CRO",
    "href": "/conversion-rate-optimization/",
    "body": "Sales page, checkout, bump and upsell optimization, tested rather than assumed."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-envelope-open-text",
    "title": "SamCart Email & Retention",
    "href": "/email-retention-marketing/",
    "body": "Onboarding, completion, renewal-save and next-offer flows, so the second purchase is cheaper than the first."
  },
  {
    "num": "07",
    "icon": "fa-solid fa-code",
    "title": "SamCart Setup & Integrations",
    "href": "/ecommerce-development/",
    "body": "Product and checkout configuration, custom page work, webhooks and the integrations that deliver what was sold."
  },
  {
    "num": "08",
    "icon": "fa-solid fa-camera",
    "title": "SamCart Creative & Content",
    "href": "/ecommerce-creative-content/",
    "body": "Sales-page copy support, product visuals, video and campaign creative that match the promise being sold."
  }
];

type OpsCard = { icon: string; title: string; img: string; alt: string; items: string[] };

const opsCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-box-open",
    "title": "Products & Offers",
    "img": "/images/ecommerce-creative-content-landing-page-creative.webp",
    "alt": "Laptop showing a photo gallery landing page on a garden table",
    "items": [
      "Product, pricing and payment-plan updates checked before they go live",
      "Order bumps, upsells and downsells kept relevant to the core offer",
      "Coupons, trials and launch windows opened and closed on schedule",
      "Sales-page content, proof and FAQs kept current"
    ]
  },
  {
    "icon": "fa-solid fa-sliders",
    "title": "Checkout Operations",
    "img": "/images/ind-conv-checkout.webp",
    "alt": "Laptop showing a checkout form with order summary on a desk",
    "items": [
      "Checkout fields, payment methods and tax settings per market",
      "Subscription, dunning and cancellation-save configuration",
      "Affiliate commissions, assets and payout checks"
    ]
  },
  {
    "icon": "fa-solid fa-key",
    "title": "Delivery & Access",
    "img": "/images/ret-email.webp",
    "alt": "Hand holding a phone showing an email inbox beside a coffee cup",
    "items": [
      "Course, download and community access tested after every change",
      "Receipts, onboarding emails and support routes monitored",
      "Refunds, chargebacks and failed renewals reviewed weekly"
    ]
  },
  {
    "icon": "fa-solid fa-chart-column",
    "title": "Reporting",
    "img": "/images/ecommerce-growth-assessment-statistics.webp",
    "alt": "Printed financial reports with charts beside a calculator on a desk",
    "items": [
      "Sales by offer, source and affiliate with refund-adjusted revenue",
      "Checkout conversion, bump and upsell take rates, and churn",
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
    "img": "/images/ecommerce-creative-content-buying-guides.webp",
    "alt": "Desktop monitor showing mobile content layouts in a bright office",
    "body": "Qualified buyers arriving from content, search, ads and partners who already understand the problem your offer solves — because a checkout page cannot do the educating on its own."
  },
  {
    "labels": [
      "CRO",
      "Sales page",
      "Checkout"
    ],
    "title": "Conversion",
    "img": "/images/ecommerce-web-design-funnel-analysis.webp",
    "alt": "Laptop showing funnel charts on a tidy office desk",
    "body": "More of that traffic buying, from research-led work on the promise, proof, price presentation and a checkout that asks for as little as possible."
  },
  {
    "labels": [
      "Email",
      "Community",
      "Retention"
    ],
    "title": "Repeat Revenue",
    "img": "/images/email-retention-marketing-hero.webp",
    "alt": "Phone screen showing a blue email app icon with a notification badge",
    "body": "Second purchases and renewals won through onboarding, completion and save flows, without paying for the click again — which is what makes creator economics work."
  }
];

const buildItemsA = [
  "SamCart setup and migration support — products, pricing, payment plans and launch planning",
  "Sales-page and checkout design with performance and mobile budgets",
  "Order bump, one-click upsell and downsell architecture matched to the offer",
  "Subscription, membership and dunning configuration with save offers",
  "Affiliate programme setup — commissions, tracking, assets and partner onboarding"
];

const buildItemsB = [
  "Course, community and download delivery integrations, tested end to end",
  "Email platform, CRM and analytics connections with server-side purchase events",
  "Custom domains, tracking pixels and consent configuration",
  "A/B testing setup on pages and checkout variants with a stop rule",
  "Migration planning to or from SamCart, including subscriber and payment-token realities"
];

const journeyLabels = [
  "Content",
  "Sales page",
  "Checkout",
  "Order bump",
  "Upsell",
  "Access"
];

const conversionCards: { title: string; items: string[] }[] = [
  {
    "title": "Discovery",
    "items": [
      "Offer and audience fit before page design",
      "Headline promise matched to the traffic source",
      "Proof, curriculum and outcome detail above the fold"
    ]
  },
  {
    "title": "Sales Page",
    "items": [
      "Page structure and objection order",
      "Price, guarantee and payment-plan clarity",
      "Video, imagery and load speed on mobile"
    ]
  },
  {
    "title": "Checkout & Bump",
    "items": [
      "Checkout fields and payment options",
      "Bump relevance and price against the core offer",
      "Trust elements — guarantee, support, secure payment"
    ]
  },
  {
    "title": "Upsell & Testing",
    "items": [
      "One-click upsell and downsell logic",
      "A/B testing with a stated hypothesis and a stop rule",
      "Refund and complaint monitoring alongside take rate"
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
      "Course and membership platforms",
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
    "body": "Offer, sales page, checkout, bumps and upsells, subscriptions, affiliates, tracking and delivery access. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Identify Growth Opportunities",
    "body": "Everything the audit found, sized by likely revenue impact and effort per offer, so sequencing is argued on evidence."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan with a detailed first ninety days, named owners, a measurement framework and the numbers we expect to move."
  },
  {
    "num": "04",
    "title": "Implement",
    "body": "Weekly delivery against a shared board, with page and checkout changes tested before they touch live traffic."
  },
  {
    "num": "05",
    "title": "Measure & Optimize",
    "body": "Monthly reporting on revenue, checkout conversion, average order value, refunds and churn, plus what we learned and what changes."
  },
  {
    "num": "06",
    "title": "Scale",
    "body": "Budget into what proved out, cut what did not, and add offers, affiliates or channels once delivery can carry them."
  }
];

const fitRows: { goal: string; fit: string }[] = [
  {
    "goal": "Launch a digital product",
    "fit": "Setup support — product, sales page, checkout, bump and delivery access, launch checklist and post-launch monitoring."
  },
  {
    "goal": "Sell a course or membership",
    "fit": "Subscription and access configuration — pricing plans, onboarding, dunning and completion flows."
  },
  {
    "goal": "Grow organic sales",
    "fit": "SEO and content around the checkout — the indexable pages SamCart does not give you, pointing at the offer."
  },
  {
    "goal": "Generate sales quickly",
    "fit": "PPC and paid social — offer and tracking hygiene first, then campaigns judged on refund-adjusted contribution."
  },
  {
    "goal": "Improve conversion rate",
    "fit": "SamCart CRO — research, prioritised hypotheses and testing across sales page, checkout, bump and upsell."
  },
  {
    "goal": "Increase repeat purchases",
    "fit": "Email and retention — onboarding, completion, renewal-save and next-offer flows by customer segment."
  },
  {
    "goal": "Fix affiliates and tracking",
    "fit": "Programme clean-up — commission structure, partner assets, tracking reconciliation and payout checks."
  },
  {
    "goal": "Scale an established offer",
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
  "We are not a web shop that also does checkouts. Every client sells online, so the pattern library is specific to commerce.",
  "On SamCart these three are inseparable. Here they sit in one team, so the checkout fix and the campaign change happen in the same week.",
  "If SamCart is the wrong fit — a large catalogue, complex inventory, deep merchandising — we will say so and recommend the fuller storefront instead.",
  "We report contribution after ad spend, refunds and fees, by offer and source — not just gross sales. Less flattering, more useful.",
  "One agreed measurement setup, so analytics, SamCart and the ad platforms are reconciled before anyone argues about performance.",
  "Specialists per discipline rather than generalists spread thin, coordinated by one account lead who owns the number.",
  "Staging checks, test purchases and rollback plans. No checkout changes pushed live during a launch without a test order.",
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
    "name": "North Peak Coaching",
    "sub": "SamCart — fitness programme and membership",
    "img": "/images/aus-ind-sports.webp",
    "alt": "People training with weights in a bright gym",
    "challenge": "A strong coaching offer sold from a generic sales page, with a membership renewal flow that let failed cards lapse without a single recovery email.",
    "services": "SamCart management, CRO and email retention.",
    "strategy": "Rebuild the page around outcomes and proof, simplify the bump to one relevant add-on, and put dunning and save offers behind every renewal.",
    "execution": "Sales-page rewrite, checkout field reduction, bump repricing and a three-step failed-payment sequence.",
    "result": "Checkout completion and renewal recovery both improved materially, with fewer refund requests after the bump change.",
    "metrics": [
      {
        "value": "Higher",
        "label": "Checkout completion"
      },
      {
        "value": "Recovered",
        "label": "Failed renewals"
      },
      {
        "value": "Fewer",
        "label": "Refund requests"
      }
    ]
  },
  {
    "name": "Lumen Skin Studio",
    "sub": "SamCart — digital guides and product bundles",
    "img": "/images/case-studies-sabaa-beauty.webp",
    "alt": "Skincare bottles and jars arranged with leaves on linen",
    "challenge": "Digital guides and physical bundles mixed in one checkout, with affiliates promoting links nobody had checked since launch.",
    "services": "Affiliate clean-up, PPC and creative.",
    "strategy": "Separate the digital and physical offers, rebuild partner assets, and judge paid traffic on refund-adjusted contribution.",
    "execution": "Offer restructure, affiliate tracking reconciliation, new creative and landing-page proof sections.",
    "result": "Affiliate sales became measurable again and paid campaigns were cut back to the offers that actually carried their cost.",
    "metrics": [
      {
        "value": "Tracked",
        "label": "Affiliate sales"
      },
      {
        "value": "Cleaner",
        "label": "Offer structure"
      },
      {
        "value": "Lower",
        "label": "Wasted ad spend"
      }
    ]
  },
  {
    "name": "Harbour & Pine",
    "sub": "SamCart — templates, subscriptions and add-ons",
    "img": "/images/ret-hero.webp",
    "alt": "Seller packing cardboard orders at a desk with a laptop",
    "challenge": "Template subscriptions with rising churn, an upsell stack buyers described as pushy, and course access that failed for a share of new customers.",
    "services": "Setup and integrations, CRO and retention.",
    "strategy": "Fix delivery access first, then trim the upsell stack and rebuild onboarding so new subscribers reached a first result quickly.",
    "execution": "Webhook and enrolment testing, upsell removal, onboarding sequence and cancellation-save offer.",
    "result": "Access complaints dropped away, churn steadied and average order value held despite fewer upsells.",
    "metrics": [
      {
        "value": "Fixed",
        "label": "Course access"
      },
      {
        "value": "Steadier",
        "label": "Subscription churn"
      },
      {
        "value": "Held",
        "label": "Average order value"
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
    <div className="sam-card-head">
      <span className="sam-tile sam-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

export default function SamCartAgencyPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero sam-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">SamCart Agency</Pill>
              <h1>A SamCart Agency for Creators Who Sell Offers, Not Catalogues</h1>
              <p className="lead">Checkout, sales-page, marketing and retention support for SamCart — built around what the platform does best: turning a single clear offer for a digital product, course, membership or coaching programme into a fast, focused buying experience with order bumps, one-click upsells and subscriptions attached.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row sam-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a SamCart audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="sam-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/ecommerce-web-design-basket-checkout.webp"
                  alt="Laptop showing an online checkout page beside a coffee cup on a wooden desk"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="sam-hero-stats">
                {heroStats.map((s) => (
                  <div className="sam-hero-stat" key={s.label}>
                    <span className="sam-hero-stat-icon">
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
      <section className="section sam-page">
        <div className="container">
          <div className="sam-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>SamCart challenges we solve</h2>
            <p className="lead">SamCart is checkout-first, not a full storefront. That focus is its strength when you sell a handful of offers, and its limit when you need deep catalogue browsing, complex variants or inventory-led merchandising. Most of what goes wrong is offer structure and traffic quality, not the checkout button.</p>
          </div>
          <div className="sam-prob-grid">
            {problems.map((p) => (
              <article className="sam-prob-card" key={p.title}>
                <span className="sam-tile sam-tile-orange sam-tile-lg">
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
      <section className="section section-soft sam-page">
        <div className="container">
          <div className="sam-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our SamCart services</h2>
            <p className="lead">Eight services across the whole offer. Each links to the specialist page where the method lives — this page is about how they behave on SamCart specifically.</p>
          </div>
          <div className="sam-services-grid">
            {services.map((s) => (
              <article className="sam-service-card" key={s.num}>
                <p className="sam-service-num">{s.num}</p>
                <CardHead icon={s.icon} title={s.title} href={s.href} />
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="sam-closing">Not sure where the money is leaking? A{" "}<Link href="/contact/">SamCart audit</Link> covers all eight plus the offer economics. Package detail is on the <Link href="/pricing/">pricing page</Link>.</p>
        </div>
      </section>

      {/* 4. Operations — Store Management */}
      <section className="section section-soft sam-page">
        <div className="container">
          <div className="sam-head">
            <Pill icon="fa-solid fa-compass" center>
              Operations
            </Pill>
            <h2>SamCart store and offer management</h2>
            <p className="lead">Everything that has to happen every week around your products, subscribers and affiliates, whether or not anyone has time for it. Documented, scheduled and visible to you on a shared board.</p>
          </div>
          <div className="sam-ops-grid">
            {opsCards.map((c) => (
              <article className="sam-ops-card" key={c.title}>
                <Image
                  className="sam-card-img"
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
          <p className="sam-closing">Same operating model as our{" "}<Link href="/ecommerce-management/">eCommerce management</Link> service, tuned to the way SamCart products, subscriptions and affiliates actually behave.</p>
        </div>
      </section>

      {/* 5. Growth Model */}
      <section className="section sam-page">
        <div className="container">
          <div className="sam-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center>
              Growth Model
            </Pill>
            <h2>SamCart marketing &amp; growth</h2>
            <p className="lead">Three lanes, three outcomes. On SamCart the first lane usually needs a home outside the checkout — content, search and social that send warm buyers to a sales page built to close them.</p>
          </div>
          <div className="sam-lanes-grid">
            {lanes.map((lane) => (
              <article className="sam-lane-card" key={lane.title}>
                <Image
                  className="sam-lane-img"
                  src={lane.img}
                  alt={lane.alt}
                  width={960}
                  height={640}
                />
                <div className="sam-lane-labels">
                  {lane.labels.map((label, i) => (
                    <span key={label} className="sam-lane-label-item">
                      <h4 className="sam-lane-chip">{label}</h4>
                      {i < lane.labels.length - 1 ? (
                        <i
                          className="fa-solid fa-arrow-right sam-lane-arrow"
                          aria-hidden="true"
                        />
                      ) : null}
                    </span>
                  ))}
                </div>
                <i className="fa-solid fa-arrow-down sam-lane-down" aria-hidden="true" />
                <h3>{lane.title}</h3>
                <p>{lane.body}</p>
              </article>
            ))}
          </div>
          <p className="sam-closing">Detail on each lane lives on{" "}<Link href="/ecommerce-marketing/">eCommerce marketing</Link>,{" "}<Link href="/conversion-rate-optimization/">CRO</Link> and{" "}<Link href="/email-retention-marketing/">email &amp; retention</Link>.</p>
        </div>
      </section>

      {/* 6. Build — Development */}
      <section className="section section-soft sam-page">
        <div className="container">
          <div className="sam-head">
            <Pill icon="fa-solid fa-code" center>
              Build
            </Pill>
            <h2>SamCart setup &amp; technology</h2>
            <p className="lead">SamCart is hosted software, so the work is configuration, page building, integrations and testing rather than maintaining a codebase — planned around the offer the business has to sell profitably.</p>
          </div>
          <Image
            className="sam-build-img"
            src="/images/ecommerce-web-design-hero.webp"
            alt="Designers working at laptops and monitors in a bright studio office"
            width={1920}
            height={960}
          />
          <p className="sam-build-intro">Ten areas we work in on SamCart. Product setup, payment configuration and post-purchase access are where most engagements start, because they are where refunds and support tickets quietly begin.</p>
          <div className="sam-build-grid">
            <CheckList items={buildItemsA} />
            <CheckList items={buildItemsB} />
          </div>
          <p className="sam-closing">The full engineering process, stack and QA approach sits on our{" "}<Link href="/ecommerce-development/">eCommerce development &amp; technology</Link>{" "}page.</p>
        </div>
      </section>

      {/* 7. Conversion — CRO & Customer Experience */}
      <section className="section sam-page sam-navy">
        <div className="container">
          <div className="sam-head">
            <Pill icon="fa-solid fa-user-group" center tone="dark">
              Conversion
            </Pill>
            <h2>SamCart CRO &amp; customer experience</h2>
            <p className="lead">Every step leaks, and on a one-page offer the leak is usually before the checkout: a promise the page does not prove, or a price the bump and upsell stack makes feel heavier than it is.</p>
          </div>
          <div className="sam-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="sam-journey-item">
                <h4 className="sam-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i
                    className="fa-solid fa-arrow-right sam-journey-arrow"
                    aria-hidden="true"
                  />
                ) : null}
              </span>
            ))}
          </div>
          <div className="sam-conv-grid">
            {conversionCards.map((c) => (
              <article className="sam-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list sam-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="sam-closing sam-closing-navy">SamCart bumps and upsells can lift average order value or quietly train buyers to distrust the price. We change them against evidence, using the method on the{" "}<Link href="/conversion-rate-optimization/">CRO page</Link>.</p>
        </div>
      </section>

      {/* 8. Stack — Apps & Integrations */}
      <section className="section sam-page">
        <div className="container">
          <div className="sam-head">
            <Pill icon="fa-solid fa-screwdriver-wrench" center>
              Stack
            </Pill>
            <h2>SamCart apps &amp; integrations</h2>
            <p className="lead">We are vendor-neutral. The right stack is the smallest one that delivers the product, emails the buyer and reconciles the money — every extra tool is another login and another renewal.</p>
          </div>
          <div className="sam-stack-grid">
            {stackCards.map((c) => (
              <article className="sam-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="sam-closing">Every engagement starts with an integration and access audit: what fires on purchase, what the buyer actually receives, and where a failed webhook would leave them. Consolidation usually removes duplicate tools with no loss of function.</p>
        </div>
      </section>

      {/* 9. How It Works — Process */}
      <section className="section section-soft sam-page">
        <div className="container">
          <div className="sam-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our SamCart growth process</h2>
            <p className="lead">Six steps. On SamCart the audit has to cover offer economics, checkout configuration and fulfilment access as well as marketing, because a broken course enrolment can undo a winning campaign overnight.</p>
          </div>
          <div className="sam-steps-grid">
            {steps.map((s) => (
              <article className="sam-step-card" key={s.num}>
                <p className="sam-step-num">{s.num}</p>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="sam-closing">The audit covers offer, traffic, checkout, retention and technology together. On SamCart the constraint is as often the promise on the page as it is the traffic arriving at it.</p>
        </div>
      </section>

      {/* 10. Fit — Services by Business Goal */}
      <section className="section sam-page">
        <div className="container">
          <div className="sam-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Fit
            </Pill>
            <h2>SamCart services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most creators need two of these, not all eight.</p>
          </div>
          <div className="sam-compare-head">
            <h4>Your goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div
              className={`sam-compare-row${i % 2 === 1 ? " sam-compare-row-alt" : ""}`}
              key={r.goal}
            >
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 11. Why Us */}
      <section className="section section-soft sam-page">
        <div className="container">
          <div className="sam-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us as your SamCart agency</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="sam-why-grid">
            {whyUs.map((w, i) => (
              <article className="sam-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{whyUsBodies[i]}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 12. Proof — Results / Case Studies */}
      <section className="section sam-page">
        <div className="container">
          <div className="sam-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>SamCart results &amp; case studies</h2>
            <p className="lead">Three SamCart engagements with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="sam-case-grid">
            {cases.map((c) => (
              <article className="sam-case-card" key={c.name}>
                <Image
                  className="sam-case-img"
                  src={c.img}
                  alt={c.alt}
                  width={960}
                  height={640}
                />
                <h3>{c.name}</h3>
                <p className="sam-case-sub">{c.sub}</p>
                <div>
                  <p className="sam-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="sam-case-label">SERVICES USED</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="sam-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="sam-case-label">EXECUTION</p>
                  <p>{c.execution}</p>
                </div>
                <div>
                  <p className="sam-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="sam-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="sam-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row sam-case-btns">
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
      <section className="section sam-page">
        <div className="container">
          <div className="sam-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>SamCart FAQs</h2>
            <p className="lead">Eight questions that come up in most SamCart conversations. More on{" "}<Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 14. Final CTA */}
      <section className="section sam-page final-cta-blue sam-cta">
        <div className="container">
          <h2>Find out what your SamCart funnel is costing you</h2>
          <p className="lead">Book a SamCart audit. We will review the offer, sales page, checkout, bumps and upsells, subscriptions, affiliates, tracking and retention, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row sam-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a SamCart audit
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

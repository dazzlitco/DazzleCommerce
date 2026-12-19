import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "ClickFunnels Agency | Funnel Builds, CRO & Growth Marketing",
  description: "ClickFunnels agency for funnels that convert: opt-in, sales and webinar funnels, order bumps and upsells, courses, email automation, PPC, SEO and retention.",
  alternates: { canonical: "https://dazzlecommerce.com/clickfunnels-agency/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/clickfunnels-agency/",
    siteName: "Dazzle Commerce",
    title: "ClickFunnels Agency | Funnel Builds, CRO & Growth Marketing",
    description: "ClickFunnels agency for funnels that convert: opt-in, sales and webinar funnels, order bumps and upsells, courses, email automation, PPC, SEO and retention.",
  },
  twitter: {
    card: "summary_large_image",
    title: "ClickFunnels Agency | Funnel Builds, CRO & Growth Marketing",
    description: "ClickFunnels agency for funnels that convert: opt-in, sales and webinar funnels, order bumps and upsells, courses, email automation, PPC, SEO and retention.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "How much does ClickFunnels cost?",
    "a": "ClickFunnels is sold as a subscription with tiers that differ by features, funnels, contacts and users, and you also pay payment-processing fees on each sale. Contact growth and add-on tools for email, webinars or community can move the total materially. We scope the full stack against the margin your funnel carries, and tell you plainly if a simpler page-and-checkout setup would serve you better."
  },
  {
    "q": "Is ClickFunnels a full online store or website?",
    "a": "It can host pages, products, courses and community, but it is funnel-first. It is not built for large catalogues, faceted browsing, deep content publishing or search-led discovery. Many businesses pair ClickFunnels with a content site that creates demand, or choose a storefront platform when browsing is how buyers shop."
  },
  {
    "q": "ClickFunnels or SamCart or ThriveCart?",
    "a": "Usually the decision turns on how much of the journey you need in one tool. ClickFunnels covers opt-in, sales, webinar and order steps plus email and courses. SamCart leans into creator sales pages and checkout. ThriveCart is a checkout layer for traffic you already have. We recommend based on your offer and team, not on which generates more build work."
  },
  {
    "q": "Will a funnel fix a weak offer?",
    "a": "No. A funnel amplifies the offer and the traffic you feed it; it cannot create demand for something buyers do not want at a price they will not pay. Our audit starts with offer economics and message fit, and we will say so plainly if the constraint is the offer rather than the pages."
  },
  {
    "q": "Can ClickFunnels handle courses and memberships?",
    "a": "Yes, within limits. Built-in course and community features suit many creators and coaches, especially when the funnel and delivery living together simplifies access. Larger catalogues, complex cohorts or advanced learning requirements may outgrow it, and we will flag that before you build a library inside the wrong tool."
  },
  {
    "q": "Can you take over a ClickFunnels account another team built?",
    "a": "Yes. Onboarding starts with a documented audit: funnels and steps, products and pricing, automations, list health and deliverability, integrations and delivery access, plus tracking reconciliation. You keep that document either way."
  },
  {
    "q": "Can you migrate us to or from ClickFunnels?",
    "a": "Both directions. Pages and funnels are rebuilt rather than copied blindly; lists move with consent and deliverability care; subscribers and stored payment methods are the hard part, because card tokens sit with the payment provider. We scope that honestly before anything moves."
  },
  {
    "q": "Who owns the account, the list and the data?",
    "a": "You do — the ClickFunnels account, contacts, funnels, domain, ad accounts and email data, subject to your subscription. We work under our own logins. If we part ways, our access is removed and everything stays with you, documented."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-filter",
    "value": "Funnels",
    "label": "Opt-in to thank-you"
  },
  {
    "icon": "fa-solid fa-arrow-trend-up",
    "value": "Upsells",
    "label": "Bumps and one-click offers"
  },
  {
    "icon": "fa-solid fa-envelope",
    "value": "Email",
    "label": "Automation built in"
  },
  {
    "icon": "fa-solid fa-graduation-cap",
    "value": "Courses",
    "label": "And community options"
  }
];

const heroChecks = [
  "Plan tier, contact limits and payment-processing costs scoped honestly against the margin your funnel actually carries",
  "Opt-in, sales page, order form, bump and upsell designed as one argument, not five separate pages",
  "Reporting by funnel step, traffic source and campaign, so scaling decisions rest on contribution rather than opt-in counts"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-sack-dollar",
    "title": "Tier cost, unclear return",
    "body": "A higher ClickFunnels plan signed for features the funnel never uses, while contact counts quietly push the bill up."
  },
  {
    "icon": "fa-solid fa-store-slash",
    "title": "Funnel asked to be a store",
    "body": "A growing catalogue forced through funnel pages, with no browsing, search or merchandising for returning buyers."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Upsell stack overload",
    "body": "Bump, upsell and downsell all firing on every order, lifting order value on paper while refunds and complaints climb."
  },
  {
    "icon": "fa-solid fa-file-lines",
    "title": "Promise the page cannot prove",
    "body": "An opt-in headline written for click-through, followed by a sales page that never substantiates it."
  },
  {
    "icon": "fa-solid fa-envelope-open-text",
    "title": "List burned by launches",
    "body": "Email automation that only ever sells, so deliverability, opens and trust decay between campaigns."
  },
  {
    "icon": "fa-solid fa-video",
    "title": "Webinar funnel, no follow-up",
    "body": "Registrations celebrated, attendance ignored, and no replay or deadline sequence for the majority who never show up live."
  },
  {
    "icon": "fa-solid fa-gauge-high",
    "title": "Slow, heavy pages",
    "body": "Oversized video, scripts and images on funnel pages turning paid clicks into bounces before the headline renders."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Invisible to search",
    "body": "Funnel pages with nothing indexable around them, so every lead depends on paid traffic or partners."
  },
  {
    "icon": "fa-solid fa-cart-arrow-down",
    "title": "Order form friction",
    "body": "Buyers reaching the order page and stalling on fields, payment options or a price presentation that changed since the sales page."
  },
  {
    "icon": "fa-solid fa-rotate-right",
    "title": "One launch, then silence",
    "body": "A good campaign followed by no evergreen path, onboarding or next offer for the buyers it won."
  },
  {
    "icon": "fa-solid fa-plug-circle-xmark",
    "title": "Delivery that never arrives",
    "body": "Course access or downloads depending on an automation nobody has tested since the funnel was cloned."
  },
  {
    "icon": "fa-solid fa-chart-column",
    "title": "Numbers that disagree",
    "body": "ClickFunnels, the ad platforms and the bank each telling a different story about the same campaign."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "ClickFunnels Management",
    "href": "/ecommerce-management/",
    "body": "Day-to-day funnel, list, offer and automation management on a documented weekly rhythm."
  },
  {
    "num": "02",
    "icon": "fa-solid fa-bullhorn",
    "title": "ClickFunnels Marketing",
    "href": "/ecommerce-marketing/",
    "body": "Integrated acquisition across search, paid, social, email and partners, planned around launches and evergreen funnels."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "ClickFunnels SEO",
    "href": "/ecommerce-seo/",
    "body": "Search strategy for the site and content around your funnels, where funnel pages themselves give you little to rank."
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "ClickFunnels PPC & Paid Advertising",
    "href": "/ecommerce-ppc/",
    "body": "Google, Meta and YouTube campaigns judged on contribution after refunds, not on platform-reported conversions."
  },
  {
    "num": "05",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "ClickFunnels CRO",
    "href": "/conversion-rate-optimization/",
    "body": "Opt-in, sales page, order form, bump and upsell optimization, tested rather than assumed."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-envelope-open-text",
    "title": "ClickFunnels Email & Retention",
    "href": "/email-retention-marketing/",
    "body": "Nurture, launch, onboarding and next-offer flows that protect deliverability while they sell."
  },
  {
    "num": "07",
    "icon": "fa-solid fa-code",
    "title": "ClickFunnels Builds & Integrations",
    "href": "/ecommerce-development/",
    "body": "Funnel builds, custom page work, domains, tracking and the integrations that deliver what was sold."
  },
  {
    "num": "08",
    "icon": "fa-solid fa-camera",
    "title": "ClickFunnels Creative & Content",
    "href": "/ecommerce-creative-content/",
    "body": "Funnel copy support, video, product visuals and campaign creative that match the promise being sold."
  }
];

type OpsCard = { icon: string; title: string; img: string; alt: string; items: string[] };

const opsCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-box-open",
    "title": "Funnels & Offers",
    "img": "/images/ecommerce-web-design-landing-page-kit.webp",
    "alt": "Monitor showing a product landing page on a wooden desk",
    "items": [
      "Funnel steps, pricing and payment plans checked before traffic arrives",
      "Bumps, upsells and downsells kept relevant to the core offer",
      "Launch windows, deadlines and evergreen paths opened and closed on schedule",
      "Page proof, FAQs and guarantees kept current"
    ]
  },
  {
    "icon": "fa-solid fa-sliders",
    "title": "List & Automation",
    "img": "/images/ecommerce-creative-content-social-graphics.webp",
    "alt": "Laptop showing a payments page on a bed beside a bank card",
    "items": [
      "Opt-in forms, tags and automation triggers per funnel",
      "Email deliverability, list hygiene and sender configuration",
      "Webinar registration, reminder and replay sequences"
    ]
  },
  {
    "icon": "fa-solid fa-key",
    "title": "Delivery & Access",
    "img": "/images/ecommerce-marketing-hero.webp",
    "alt": "Team reviewing sticky-note plans on a wall in an office",
    "items": [
      "Course, community and download access tested after every change",
      "Receipts, onboarding emails and support routes monitored",
      "Refunds, chargebacks and failed payments reviewed weekly"
    ]
  },
  {
    "icon": "fa-solid fa-chart-column",
    "title": "Reporting",
    "img": "/images/tlm-dashboard.webp",
    "alt": "Laptop showing a dark analytics dashboard with world map and charts",
    "items": [
      "Conversion by funnel step, source and campaign with refund-adjusted revenue",
      "Cost per lead, cost per acquisition and bump and upsell take rates",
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
      "Partners"
    ],
    "title": "Traffic",
    "img": "/images/ecommerce-creative-content-ad-banners.webp",
    "alt": "Hand sketching with a stylus beside an open illustrated book",
    "body": "Qualified visitors arriving from content, search, ads and partners who already recognise the problem — because a funnel converts intent, it does not manufacture it from nothing."
  },
  {
    "labels": [
      "CRO",
      "Funnel",
      "Order form"
    ],
    "title": "Conversion",
    "img": "/images/ecommerce-creative-content-buying-guides.webp",
    "alt": "Desktop monitor showing mobile content layouts in a bright office",
    "body": "More of that traffic buying, from research-led work on the promise, proof, price presentation and an order form that asks for as little as possible."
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
    "body": "Second purchases won through nurture, onboarding and next-offer flows that keep the list healthy, without paying for the click again."
  }
];

const buildItemsA = [
  "ClickFunnels setup and migration support — workspace, domains, products and launch planning",
  "Opt-in, sales, webinar and application funnel builds with mobile and speed budgets",
  "Order bump, one-click upsell and downsell architecture matched to the offer",
  "Course and community setup — structure, access rules and member onboarding",
  "Email automation builds — nurture, launch, cart recovery and onboarding sequences"
];

const buildItemsB = [
  "Payment, tax and checkout configuration checked against your markets",
  "CRM, analytics and ad-platform connections with server-side purchase events",
  "Custom domains, tracking pixels, consent and deliverability configuration",
  "A/B testing setup on funnel steps with a stated hypothesis and stop rule",
  "Migration planning to or from ClickFunnels, including list, funnel and subscriber realities"
];

const journeyLabels = [
  "Opt-in",
  "Offer",
  "Order",
  "Bump",
  "Upsell",
  "Thank-you"
];

const conversionCards: { title: string; items: string[] }[] = [
  {
    "title": "Opt-in",
    "items": [
      "Promise matched to the traffic source",
      "Form fields kept to what follow-up actually needs",
      "Thank-you step that sets up the offer honestly"
    ]
  },
  {
    "title": "Sales Page",
    "items": [
      "Page structure and objection order",
      "Proof, curriculum and outcome detail",
      "Price, guarantee and payment-plan clarity"
    ]
  },
  {
    "title": "Order & Bump",
    "items": [
      "Order-form fields and payment options",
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
      "Webinar and launch tools",
      "Affiliate and partner tracking"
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
      "Courses and community",
      "Membership tools",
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
    "body": "Offer, funnel steps, order form, upsells, email automation, list health, tracking and delivery access. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Identify Growth Opportunities",
    "body": "Everything the audit found, sized by likely revenue impact and effort per funnel, so sequencing is argued on evidence."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan with a detailed first ninety days, named owners, a measurement framework and the numbers we expect to move."
  },
  {
    "num": "04",
    "title": "Implement",
    "body": "Weekly delivery against a shared board, with funnel changes tested before they touch live traffic."
  },
  {
    "num": "05",
    "title": "Measure & Optimize",
    "body": "Monthly reporting on revenue, step conversion, cost per acquisition, refunds and list health, plus what we learned and what changes."
  },
  {
    "num": "06",
    "title": "Scale",
    "body": "Budget into what proved out, cut what did not, and add funnels, partners or channels once delivery can carry them."
  }
];

const fitRows: { goal: string; fit: string }[] = [
  {
    "goal": "Launch a new offer",
    "fit": "Funnel build support — opt-in, sales page, order form, bump, delivery access and launch checklist."
  },
  {
    "goal": "Fill a webinar or challenge",
    "fit": "Registration funnel plus reminder, replay and deadline sequences that respect the list."
  },
  {
    "goal": "Grow organic leads",
    "fit": "SEO and content around the funnel — the indexable pages funnel software does not give you."
  },
  {
    "goal": "Generate sales quickly",
    "fit": "PPC and paid social — funnel and tracking hygiene first, then campaigns judged on refund-adjusted contribution."
  },
  {
    "goal": "Improve conversion rate",
    "fit": "ClickFunnels CRO — research, prioritised hypotheses and testing across every funnel step."
  },
  {
    "goal": "Increase repeat purchases",
    "fit": "Email and retention — nurture, onboarding and next-offer flows that protect deliverability."
  },
  {
    "goal": "Fix list and tracking",
    "fit": "Clean-up work — list hygiene, sender configuration, automation audit and tracking reconciliation."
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
  "We are not a web shop that also does funnels. Every client sells online, so the pattern library is specific to commerce.",
  "On ClickFunnels these three are inseparable. Here they sit in one team, so the funnel fix and the campaign change happen in the same week.",
  "If ClickFunnels is the wrong fit — a large catalogue, content-led discovery, deep merchandising — we will say so and recommend the fuller storefront or site instead.",
  "We report contribution after ad spend, refunds and fees, by funnel and source — not just opt-ins. Less flattering, more useful.",
  "One agreed measurement setup, so analytics, ClickFunnels and the ad platforms are reconciled before anyone argues about performance.",
  "Specialists per discipline rather than generalists spread thin, coordinated by one account lead who owns the number.",
  "Test opt-ins, test purchases and rollback plans. No funnel changes pushed live during a launch without a test order.",
  "You own the account, the list and the data. Reporting shows what we did, what it cost and what moved — including failures."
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
    "name": "Summit Strength Co.",
    "sub": "ClickFunnels — challenge funnel and coaching offer",
    "img": "/images/aus-ind-sports.webp",
    "alt": "People training with weights in a bright gym",
    "challenge": "A paid challenge funnel with strong opt-ins and weak order completion, followed by an upsell stack buyers called confusing.",
    "services": "Funnel CRO, PPC and email retention.",
    "strategy": "Align the opt-in promise with the sales page, simplify the order form, and cut the upsell stack to one relevant continuation offer.",
    "execution": "Page rewrites, order-form field reduction, bump repricing and a replay sequence for non-attendees.",
    "result": "Order completion improved and refund requests fell, while paid campaigns could finally be judged on contribution.",
    "metrics": [
      {
        "value": "Higher",
        "label": "Order completion"
      },
      {
        "value": "Fewer",
        "label": "Refund requests"
      },
      {
        "value": "Clearer",
        "label": "Campaign economics"
      }
    ]
  },
  {
    "name": "Meridian Advisory",
    "sub": "ClickFunnels — webinar funnel for B2B services",
    "img": "/images/b2b-acquisition.webp",
    "alt": "Business people in suits meeting around a table with laptops",
    "challenge": "Webinar registrations bought expensively, attendance left to chance, and no structured follow-up for the majority who never attended live.",
    "services": "Webinar funnel build, automation and reporting.",
    "strategy": "Rebuild registration around a specific outcome, add reminder and replay sequences, and route qualified viewers to an application step.",
    "execution": "New registration and thank-you pages, email and SMS reminders, replay deadline and application routing.",
    "result": "Attendance and application quality both improved, and cost per qualified call became measurable for the first time.",
    "metrics": [
      {
        "value": "Higher",
        "label": "Webinar attendance"
      },
      {
        "value": "Better",
        "label": "Application quality"
      },
      {
        "value": "Measured",
        "label": "Cost per call"
      }
    ]
  },
  {
    "name": "Casa Verde Foods",
    "sub": "ClickFunnels — product bundle and subscription offer",
    "img": "/images/case-studies-verdano-foods.webp",
    "alt": "Shelves of jars and paper pouches of pantry foods",
    "challenge": "A bundle offer sold through a cloned funnel with broken course-style delivery emails, duplicate automations and a list mailed only at launch.",
    "services": "Funnel clean-up, email and creative.",
    "strategy": "Strip duplicate automations, fix post-purchase delivery, and build an evergreen nurture path between launches.",
    "execution": "Automation audit, delivery testing, list hygiene and a monthly content-to-offer email rhythm.",
    "result": "Delivery complaints dropped away and evergreen sales steadied between launches without heavier discounting.",
    "metrics": [
      {
        "value": "Fixed",
        "label": "Post-purchase delivery"
      },
      {
        "value": "Healthier",
        "label": "Email list"
      },
      {
        "value": "Steadier",
        "label": "Evergreen sales"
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
    <div className="clf-card-head">
      <span className="clf-tile clf-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

export default function ClickFunnelsAgencyPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero clf-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">ClickFunnels Agency</Pill>
              <h1>A ClickFunnels Agency for Funnels Built on Maths, Not Hype</h1>
              <p className="lead">Funnel strategy, page building, marketing and retention support for ClickFunnels — built around what the platform does best: guiding a visitor through one clear path from opt-in or sales page to order, bump, upsell and thank-you, with courses, community and email attached where they earn their place.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row clf-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a ClickFunnels audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="clf-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/ecommerce-web-design-funnel-analysis.webp"
                  alt="Laptop showing funnel charts on a tidy office desk"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="clf-hero-stats">
                {heroStats.map((s) => (
                  <div className="clf-hero-stat" key={s.label}>
                    <span className="clf-hero-stat-icon">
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
      <section className="section clf-page">
        <div className="container">
          <div className="clf-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>ClickFunnels challenges we solve</h2>
            <p className="lead">ClickFunnels is funnel-first, not a catalogue store or a content platform. That focus is its strength when one offer needs one path, and its limit when buyers want to browse, compare and return through search. Most of what goes wrong is offer economics and traffic quality, not the page builder.</p>
          </div>
          <div className="clf-prob-grid">
            {problems.map((p) => (
              <article className="clf-prob-card" key={p.title}>
                <span className="clf-tile clf-tile-orange clf-tile-lg">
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
      <section className="section section-soft clf-page">
        <div className="container">
          <div className="clf-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our ClickFunnels services</h2>
            <p className="lead">Eight services across the whole funnel. Each links to the specialist page where the method lives — this page is about how they behave on ClickFunnels specifically.</p>
          </div>
          <div className="clf-services-grid">
            {services.map((s) => (
              <article className="clf-service-card" key={s.num}>
                <p className="clf-service-num">{s.num}</p>
                <CardHead icon={s.icon} title={s.title} href={s.href} />
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="clf-closing">Not sure where the money is leaking? A{" "}<Link href="/contact/">ClickFunnels audit</Link> covers all eight plus the funnel economics. Package detail is on the <Link href="/pricing/">pricing page</Link>.</p>
        </div>
      </section>

      {/* 4. Operations — Store Management */}
      <section className="section section-soft clf-page">
        <div className="container">
          <div className="clf-head">
            <Pill icon="fa-solid fa-compass" center>
              Operations
            </Pill>
            <h2>ClickFunnels funnel management</h2>
            <p className="lead">Everything that has to happen every week around your funnels, lists and offers, whether or not anyone has time for it. Documented, scheduled and visible to you on a shared board.</p>
          </div>
          <div className="clf-ops-grid">
            {opsCards.map((c) => (
              <article className="clf-ops-card" key={c.title}>
                <Image
                  className="clf-card-img"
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
          <p className="clf-closing">Same operating model as our{" "}<Link href="/ecommerce-management/">eCommerce management</Link> service, tuned to the way ClickFunnels funnels, lists and automations actually behave.</p>
        </div>
      </section>

      {/* 5. Growth Model */}
      <section className="section clf-page">
        <div className="container">
          <div className="clf-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center>
              Growth Model
            </Pill>
            <h2>ClickFunnels marketing &amp; growth</h2>
            <p className="lead">Three lanes, three outcomes. On ClickFunnels the first lane has to be fed deliberately — content, search, partners and ads sending the right people into a path built for them.</p>
          </div>
          <div className="clf-lanes-grid">
            {lanes.map((lane) => (
              <article className="clf-lane-card" key={lane.title}>
                <Image
                  className="clf-lane-img"
                  src={lane.img}
                  alt={lane.alt}
                  width={960}
                  height={640}
                />
                <div className="clf-lane-labels">
                  {lane.labels.map((label, i) => (
                    <span key={label} className="clf-lane-label-item">
                      <h4 className="clf-lane-chip">{label}</h4>
                      {i < lane.labels.length - 1 ? (
                        <i
                          className="fa-solid fa-arrow-right clf-lane-arrow"
                          aria-hidden="true"
                        />
                      ) : null}
                    </span>
                  ))}
                </div>
                <i className="fa-solid fa-arrow-down clf-lane-down" aria-hidden="true" />
                <h3>{lane.title}</h3>
                <p>{lane.body}</p>
              </article>
            ))}
          </div>
          <p className="clf-closing">Detail on each lane lives on{" "}<Link href="/ecommerce-marketing/">eCommerce marketing</Link>,{" "}<Link href="/conversion-rate-optimization/">CRO</Link> and{" "}<Link href="/email-retention-marketing/">email &amp; retention</Link>.</p>
        </div>
      </section>

      {/* 6. Build — Development */}
      <section className="section section-soft clf-page">
        <div className="container">
          <div className="clf-head">
            <Pill icon="fa-solid fa-code" center>
              Build
            </Pill>
            <h2>ClickFunnels builds &amp; technology</h2>
            <p className="lead">ClickFunnels is hosted software, so the work is funnel architecture, page building, integrations and testing rather than maintaining a codebase — planned around the cost per acquisition the business can actually afford.</p>
          </div>
          <Image
            className="clf-build-img"
            src="/images/ecommerce-web-design-hero.webp"
            alt="Designers working at laptops and monitors in a bright studio office"
            width={1920}
            height={960}
          />
          <p className="clf-build-intro">Ten areas we work in on ClickFunnels. Funnel architecture, domain and tracking setup and post-purchase delivery are where most engagements start, because they are where cost per acquisition quietly inflates.</p>
          <div className="clf-build-grid">
            <CheckList items={buildItemsA} />
            <CheckList items={buildItemsB} />
          </div>
          <p className="clf-closing">The full engineering process, stack and QA approach sits on our{" "}<Link href="/ecommerce-development/">eCommerce development &amp; technology</Link>{" "}page.</p>
        </div>
      </section>

      {/* 7. Conversion — CRO & Customer Experience */}
      <section className="section clf-page clf-navy">
        <div className="container">
          <div className="clf-head">
            <Pill icon="fa-solid fa-user-group" center tone="dark">
              Conversion
            </Pill>
            <h2>ClickFunnels CRO &amp; customer experience</h2>
            <p className="lead">Every step leaks, and in a funnel the leaks compound: a weak opt-in promise, a sales page that oversells, an order form that asks too much, an upsell that breaks trust.</p>
          </div>
          <div className="clf-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="clf-journey-item">
                <h4 className="clf-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i
                    className="fa-solid fa-arrow-right clf-journey-arrow"
                    aria-hidden="true"
                  />
                ) : null}
              </span>
            ))}
          </div>
          <div className="clf-conv-grid">
            {conversionCards.map((c) => (
              <article className="clf-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list clf-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="clf-closing clf-closing-navy">ClickFunnels bumps and one-click upsells are configurable enough to help or to hurt. We change them against evidence, using the method on the{" "}<Link href="/conversion-rate-optimization/">CRO page</Link>.</p>
        </div>
      </section>

      {/* 8. Stack — Apps & Integrations */}
      <section className="section clf-page">
        <div className="container">
          <div className="clf-head">
            <Pill icon="fa-solid fa-screwdriver-wrench" center>
              Stack
            </Pill>
            <h2>ClickFunnels apps &amp; integrations</h2>
            <p className="lead">We are vendor-neutral. The right stack is the smallest one that captures the lead, takes the payment, delivers the product and reconciles the money — every extra tool is another login and another renewal.</p>
          </div>
          <div className="clf-stack-grid">
            {stackCards.map((c) => (
              <article className="clf-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="clf-closing">Every engagement starts with an integration and deliverability audit: what fires on opt-in and purchase, what the buyer actually receives, and whether your emails reach the inbox. Consolidation usually removes duplicate tools with no loss of function.</p>
        </div>
      </section>

      {/* 9. How It Works — Process */}
      <section className="section section-soft clf-page">
        <div className="container">
          <div className="clf-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our ClickFunnels growth process</h2>
            <p className="lead">Six steps. On ClickFunnels the audit has to cover funnel economics, list health and deliverability as well as pages, because a burned email list can cap every future launch.</p>
          </div>
          <div className="clf-steps-grid">
            {steps.map((s) => (
              <article className="clf-step-card" key={s.num}>
                <p className="clf-step-num">{s.num}</p>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="clf-closing">The audit covers offer, traffic, funnel, list and technology together. On ClickFunnels the constraint is as often the promise at the top as it is the pages below it.</p>
        </div>
      </section>

      {/* 10. Fit — Services by Business Goal */}
      <section className="section clf-page">
        <div className="container">
          <div className="clf-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Fit
            </Pill>
            <h2>ClickFunnels services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most funnel owners need two of these, not all eight.</p>
          </div>
          <div className="clf-compare-head">
            <h4>Your goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div
              className={`clf-compare-row${i % 2 === 1 ? " clf-compare-row-alt" : ""}`}
              key={r.goal}
            >
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 11. Why Us */}
      <section className="section section-soft clf-page">
        <div className="container">
          <div className="clf-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us as your ClickFunnels agency</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="clf-why-grid">
            {whyUs.map((w, i) => (
              <article className="clf-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{whyUsBodies[i]}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 12. Proof — Results / Case Studies */}
      <section className="section clf-page">
        <div className="container">
          <div className="clf-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>ClickFunnels results &amp; case studies</h2>
            <p className="lead">Three ClickFunnels engagements with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="clf-case-grid">
            {cases.map((c) => (
              <article className="clf-case-card" key={c.name}>
                <Image
                  className="clf-case-img"
                  src={c.img}
                  alt={c.alt}
                  width={960}
                  height={640}
                />
                <h3>{c.name}</h3>
                <p className="clf-case-sub">{c.sub}</p>
                <div>
                  <p className="clf-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="clf-case-label">SERVICES USED</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="clf-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="clf-case-label">EXECUTION</p>
                  <p>{c.execution}</p>
                </div>
                <div>
                  <p className="clf-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="clf-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="clf-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row clf-case-btns">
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
      <section className="section clf-page">
        <div className="container">
          <div className="clf-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>ClickFunnels FAQs</h2>
            <p className="lead">Eight questions that come up in most ClickFunnels conversations. More on{" "}<Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 14. Final CTA */}
      <section className="section clf-page final-cta-blue clf-cta">
        <div className="container">
          <h2>Find out what your ClickFunnels funnel is costing you</h2>
          <p className="lead">Book a ClickFunnels audit. We will review the funnel steps, offer stack, order form, upsells, email automation, tracking and list health, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row clf-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a ClickFunnels audit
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

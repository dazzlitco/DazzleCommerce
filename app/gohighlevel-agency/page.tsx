import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "GoHighLevel Agency | CRM, Funnels & Automation Growth",
  description: "GoHighLevel agency for CRM, pipelines, funnels, email and SMS automation, calendars and reviews \u2014 setup, migration, marketing and honest advice on fit and usage costs.",
  alternates: { canonical: "https://dazzlecommerce.com/gohighlevel-agency/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/gohighlevel-agency/",
    siteName: "Dazzle Commerce",
    title: "GoHighLevel Agency | CRM, Funnels & Automation Growth",
    description: "GoHighLevel agency for CRM, pipelines, funnels, email and SMS automation, calendars and reviews \u2014 setup, migration, marketing and honest advice on fit and usage costs.",
  },
  twitter: {
    card: "summary_large_image",
    title: "GoHighLevel Agency | CRM, Funnels & Automation Growth",
    description: "GoHighLevel agency for CRM, pipelines, funnels, email and SMS automation, calendars and reviews \u2014 setup, migration, marketing and honest advice on fit and usage costs.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "How much does GoHighLevel cost?",
    "a": "GoHighLevel is sold as a subscription with tiers that differ by sub-accounts, white-label and SaaS features, and on top of that you pay usage-based costs for things like SMS, email sending, phone numbers and calls, and AI features. The honest total depends on lead volume and how much messaging you send. We forecast both parts before you commit, and tell you plainly if a lighter CRM would serve you better."
  },
  {
    "q": "Is GoHighLevel an eCommerce platform?",
    "a": "It can take payments, sell through funnels and payment links, and run courses and memberships, but it is a CRM and marketing system first. It is not built for large catalogues, faceted browsing, inventory depth or merchandising. Many businesses pair it with a storefront for products and use GoHighLevel for leads, follow-up and retention."
  },
  {
    "q": "GoHighLevel or ClickFunnels or a separate CRM?",
    "a": "Usually the decision turns on where the journey breaks. GoHighLevel suits lead-driven businesses and agencies that want CRM, funnels, email, SMS, calendars and reviews in one system. ClickFunnels leans into funnel steps for a defined offer. A separate CRM plus specialist tools can win on depth at the cost of more integrations. We recommend based on your process and team."
  },
  {
    "q": "What is a snapshot, and why does it matter?",
    "a": "A snapshot is a packaged account setup — pipelines, workflows, funnels, calendars and settings — that can be loaded into a sub-account, which is how agencies roll out a proven build to clients. It matters because imported snapshots are also how duplicate workflows, stale tags and mystery automations accumulate. We build clean, versioned snapshots and audit inherited ones before trusting them."
  },
  {
    "q": "Will email and SMS from GoHighLevel reach people?",
    "a": "Only if deliverability is treated as a discipline: authenticated sending domains, consented lists, hygiene, sensible volume and relevant messages. The platform provides the tools; sender reputation is earned by behaviour. We set up the technical side properly and flag the compliance duties that remain yours, including consent and opt-out handling."
  },
  {
    "q": "Can you take over a GoHighLevel account another team built?",
    "a": "Yes. Onboarding starts with a documented audit: account and sub-account structure, pipelines, workflows, funnels, calendars, phone and messaging setup, deliverability, data quality and tracking. You keep that document whether or not we continue together."
  },
  {
    "q": "Can you migrate us to or from GoHighLevel?",
    "a": "Both directions. Contacts, pipelines and content move as a project with consent and deliverability care; automations are rebuilt and tested rather than copied blindly; phone numbers, sending domains and stored payment methods each have their own transfer realities. We scope those honestly before anything moves."
  },
  {
    "q": "Who owns the account, the data and the audience?",
    "a": "You do — the GoHighLevel account, contacts, pipelines, funnels, numbers, domains and ad accounts, subject to your subscription and usage balances. We work under our own logins. If we part ways, our access is removed and everything stays with you, documented."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-address-book",
    "value": "CRM",
    "label": "Contacts and pipelines"
  },
  {
    "icon": "fa-solid fa-diagram-project",
    "value": "Workflows",
    "label": "Email and SMS automation"
  },
  {
    "icon": "fa-solid fa-calendar-check",
    "value": "Calendars",
    "label": "Booking and reminders"
  },
  {
    "icon": "fa-solid fa-star",
    "value": "Reviews",
    "label": "Reputation built in"
  }
];

const heroChecks = [
  "Plan tier plus usage-based messaging, phone and AI costs scoped honestly against the value of the leads handled",
  "Funnels, pipelines, calendars and workflows designed as one lead journey, not four separate setups",
  "Reporting by source, pipeline stage and campaign, so decisions rest on booked revenue rather than lead counts"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-sack-dollar",
    "title": "Usage costs nobody forecast",
    "body": "Subscription understood, but SMS, email, phone and AI usage quietly adding a second bill nobody budgeted for."
  },
  {
    "icon": "fa-solid fa-store-slash",
    "title": "CRM asked to be a store",
    "body": "A product catalogue forced into funnels and payment links, with no real browsing, inventory or merchandising."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Snapshot sprawl",
    "body": "Imported snapshots stacking duplicate workflows, tags and pipelines until nobody knows what fires or why."
  },
  {
    "icon": "fa-solid fa-address-book",
    "title": "Dirty contact data",
    "body": "Duplicates, dead numbers and unsegmented lists making every campaign less deliverable than the last."
  },
  {
    "icon": "fa-solid fa-envelope-open-text",
    "title": "Deliverability damage",
    "body": "Bulk email and SMS sent without consent discipline, warming or hygiene, so messages land in spam or get filtered."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Bookings that no-show",
    "body": "Appointments taken without reminders, confirmations or reschedule paths, wasting the calendar they were meant to fill."
  },
  {
    "icon": "fa-solid fa-filter",
    "title": "Pipeline theatre",
    "body": "Stages that look busy in reports while opportunities sit untouched, with no tasks, owners or ageing rules."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Invisible to search",
    "body": "Funnel pages with nothing indexable around them, so every lead depends on paid traffic or referrals."
  },
  {
    "icon": "fa-solid fa-phone-slash",
    "title": "Missed calls, missed leads",
    "body": "Calls and messages arriving outside hours with no missed-call text-back or routing to whoever is actually available."
  },
  {
    "icon": "fa-solid fa-rotate-right",
    "title": "Customers never reactivated",
    "body": "Past buyers and lapsed leads sitting in the CRM while budget chases strangers at full price."
  },
  {
    "icon": "fa-solid fa-plug-circle-xmark",
    "title": "Integrations half-wired",
    "body": "Ad platforms, payment tools and calendars connected once, then drifting until leads stop arriving and nobody notices."
  },
  {
    "icon": "fa-solid fa-chart-column",
    "title": "Numbers that disagree",
    "body": "GoHighLevel, the ad platforms and the bank each telling a different story about the same campaign."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "GoHighLevel Management",
    "href": "/ecommerce-management/",
    "body": "Day-to-day pipeline, campaign, calendar and workflow management on a documented weekly rhythm."
  },
  {
    "num": "02",
    "icon": "fa-solid fa-bullhorn",
    "title": "GoHighLevel Marketing",
    "href": "/ecommerce-marketing/",
    "body": "Integrated acquisition across search, paid, social, email and SMS, planned around booked revenue."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "GoHighLevel SEO",
    "href": "/ecommerce-seo/",
    "body": "Search strategy for the site and content around your funnels, where funnel pages themselves give you little to rank."
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "GoHighLevel PPC & Paid Advertising",
    "href": "/ecommerce-ppc/",
    "body": "Google and Meta lead campaigns judged on qualified appointments and sales, not on raw lead counts."
  },
  {
    "num": "05",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "GoHighLevel CRO",
    "href": "/conversion-rate-optimization/",
    "body": "Funnel, form, calendar and follow-up optimization, tested rather than assumed."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-envelope-open-text",
    "title": "GoHighLevel Email, SMS & Retention",
    "href": "/email-retention-marketing/",
    "body": "Nurture, reminder, reactivation and review flows that respect consent and deliverability."
  },
  {
    "num": "07",
    "icon": "fa-solid fa-code",
    "title": "GoHighLevel Builds & Integrations",
    "href": "/ecommerce-development/",
    "body": "Account architecture, workflow builds, funnel pages, snapshots and the integrations around them."
  },
  {
    "num": "08",
    "icon": "fa-solid fa-camera",
    "title": "GoHighLevel Creative & Content",
    "href": "/ecommerce-creative-content/",
    "body": "Funnel copy support, ad creative, video and campaign content that match the offer being sold."
  }
];

type OpsCard = { icon: string; title: string; img: string; alt: string; items: string[] };

const opsCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-filter",
    "title": "Pipelines & Opportunities",
    "img": "/images/ecommerce-marketing-hero.webp",
    "alt": "Team reviewing sticky-note plans on a wall in an office",
    "items": [
      "Pipeline stages, owners and ageing rules kept honest",
      "Lead routing, tasks and follow-up SLAs monitored",
      "Stale opportunities chased, closed or recycled on schedule",
      "Source and campaign tagging kept consistent"
    ]
  },
  {
    "icon": "fa-solid fa-sliders",
    "title": "Campaigns & Workflows",
    "img": "/images/ret-email.webp",
    "alt": "Hand holding a phone showing an email inbox beside a coffee cup",
    "items": [
      "Email and SMS workflows, triggers and stop conditions checked",
      "List hygiene, consent records and deliverability monitored",
      "Review requests and reactivation campaigns on a rhythm"
    ]
  },
  {
    "icon": "fa-solid fa-calendar-check",
    "title": "Calendars & Conversations",
    "img": "/images/b2b-conversion.webp",
    "alt": "Business people discussing documents around a meeting table",
    "items": [
      "Booking pages, reminders and no-show follow-up tested",
      "Missed-call text-back and conversation routing checked",
      "Payments, invoices and receipts reconciled weekly"
    ]
  },
  {
    "icon": "fa-solid fa-chart-column",
    "title": "Reporting",
    "img": "/images/our-technology-stack-analytics.webp",
    "alt": "Analyst reviewing charts on monitors and a tablet",
    "items": [
      "Leads, appointments and revenue by source and campaign",
      "Stage conversion, response time and no-show rates",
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
    "img": "/images/ecommerce-creative-content-social-graphics.webp",
    "alt": "Laptop showing a payments page on a bed beside a bank card",
    "body": "Qualified leads arriving from search, ads and content into funnels and forms built for them — because a CRM organises demand, it does not create it from nothing."
  },
  {
    "labels": [
      "CRO",
      "Funnels",
      "Booking"
    ],
    "title": "Conversion",
    "img": "/images/ecommerce-web-design-funnel-analysis.webp",
    "alt": "Laptop showing funnel charts on a tidy office desk",
    "body": "More of those leads booking and buying, from research-led work on the offer, form friction, calendar experience and speed of first follow-up."
  },
  {
    "labels": [
      "Email",
      "SMS",
      "Reviews"
    ],
    "title": "Repeat Revenue",
    "img": "/images/ecommerce-creative-content-email-graphics.webp",
    "alt": "Laptop with a blank screen in front of a wall of sticky notes",
    "body": "Repeat business and referrals won through nurture, reactivation and review flows, without paying for the click again."
  }
];

const buildItemsA = [
  "GoHighLevel setup and migration support — account structure, sub-accounts and launch planning",
  "Pipeline, opportunity and lead-routing design matched to your sales process",
  "Funnel, website and booking-page builds with mobile and speed budgets",
  "Workflow builds — nurture, reminders, no-show, reactivation and review sequences",
  "Calendar, phone and conversation configuration with routing rules"
];

const buildItemsB = [
  "Snapshot design and clean-up for agencies rolling out to multiple clients",
  "White-label and SaaS-mode configuration where the model genuinely fits",
  "Ad platform, payment, analytics and external CRM integrations with server-side events",
  "Deliverability setup — domains, authentication, consent and list hygiene",
  "Migration planning to or from GoHighLevel, including contacts, pipelines and automation realities"
];

const journeyLabels = [
  "Lead",
  "Pipeline",
  "Nurture",
  "Booking",
  "Payment",
  "Review"
];

const conversionCards: { title: string; items: string[] }[] = [
  {
    "title": "Capture",
    "items": [
      "Offer and form matched to the traffic source",
      "Form fields kept to what follow-up actually needs",
      "Speed-to-lead routing and instant acknowledgement"
    ]
  },
  {
    "title": "Nurture",
    "items": [
      "Email and SMS sequence order and timing",
      "Segmentation by intent, source and stage",
      "Stop conditions when a lead books or buys"
    ]
  },
  {
    "title": "Booking",
    "items": [
      "Calendar experience and availability clarity",
      "Reminders, confirmations and reschedule paths",
      "No-show follow-up that recovers the appointment"
    ]
  },
  {
    "title": "Close & Test",
    "items": [
      "Pipeline discipline, tasks and ageing rules",
      "A/B testing with a stated hypothesis and a stop rule",
      "Review and referral requests after delivery"
    ]
  }
];

type StackCard = { icon: string; title: string; items: string[] };

const stackCards: StackCard[] = [
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Marketing",
    "items": [
      "Ad platforms and lead sources",
      "Email and SMS sending services",
      "Review and reputation tools"
    ]
  },
  {
    "icon": "fa-solid fa-chart-simple",
    "title": "Analytics",
    "items": [
      "Tracking and server-side events",
      "Reporting and dashboards",
      "Call tracking and attribution"
    ]
  },
  {
    "icon": "fa-solid fa-calendar-check",
    "title": "Operations",
    "items": [
      "Calendars and scheduling",
      "Payments, invoicing and proposals",
      "Forms, surveys and documents"
    ]
  },
  {
    "icon": "fa-solid fa-headset",
    "title": "Customer Experience",
    "items": [
      "Unified inbox and chat",
      "Helpdesk and support routes",
      "Community and course tools"
    ]
  },
  {
    "icon": "fa-solid fa-database",
    "title": "Business Systems",
    "items": [
      "External CRM and ERP",
      "Accounting and reconciliation",
      "Zapier, Make and API connections"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Account structure, pipelines, workflows, funnels, calendars, deliverability, data quality, tracking and reporting. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Identify Growth Opportunities",
    "body": "Everything the audit found, sized by likely revenue impact and effort per pipeline, so sequencing is argued on evidence."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan with a detailed first ninety days, named owners, a measurement framework and the numbers we expect to move."
  },
  {
    "num": "04",
    "title": "Implement",
    "body": "Weekly delivery against a shared board, with workflow changes tested on internal contacts before they touch real leads."
  },
  {
    "num": "05",
    "title": "Measure & Optimize",
    "body": "Monthly reporting on leads, appointments, stage conversion, revenue and response time, plus what we learned and what changes."
  },
  {
    "num": "06",
    "title": "Scale",
    "body": "Budget into what proved out, cut what did not, and add locations, sub-accounts or channels once follow-up can carry them."
  }
];

const fitRows: { goal: string; fit: string }[] = [
  {
    "goal": "Launch on GoHighLevel",
    "fit": "Setup support — account architecture, pipelines, funnels, calendars, workflows and launch checklist."
  },
  {
    "goal": "Fix lead follow-up",
    "fit": "Speed-to-lead routing, nurture sequences, tasks and ageing rules so no lead sits untouched."
  },
  {
    "goal": "Fill the calendar",
    "fit": "Booking-page CRO, reminders and no-show recovery, fed by campaigns judged on appointments."
  },
  {
    "goal": "Generate leads quickly",
    "fit": "PPC and paid social — funnel and tracking hygiene first, then campaigns judged on qualified bookings."
  },
  {
    "goal": "Improve conversion rate",
    "fit": "GoHighLevel CRO — research and testing across funnel, form, calendar and follow-up."
  },
  {
    "goal": "Reactivate past customers",
    "fit": "Email and SMS reactivation, review requests and next-offer flows with consent discipline."
  },
  {
    "goal": "Clean up snapshots and data",
    "fit": "Account clean-up — duplicate workflows removed, tags rationalised, contacts deduped and hygiene restored."
  },
  {
    "goal": "Scale an agency offer",
    "fit": "Snapshot and white-label architecture — one clean build rolled out to clients without the sprawl."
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
  "We are not a web shop that also does CRMs. Every client sells online, so the pattern library is specific to commerce and lead-driven sales.",
  "On GoHighLevel these three are inseparable. Here they sit in one team, so the workflow fix and the campaign change happen in the same week.",
  "If GoHighLevel is the wrong fit — a large product catalogue, inventory-led retail, deep merchandising — we will say so and recommend the fuller storefront instead.",
  "We report booked and collected revenue after ad spend and usage costs, by source — not just lead counts. Less flattering, more useful.",
  "One agreed measurement setup, so analytics, GoHighLevel and the ad platforms are reconciled before anyone argues about performance.",
  "Specialists per discipline rather than generalists spread thin, coordinated by one account lead who owns the number.",
  "Workflows tested on internal contacts, snapshots versioned, changes documented. No automation pushed live to the whole list untested.",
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
    "name": "Meridian Advisory",
    "sub": "GoHighLevel — B2B pipeline and booking system",
    "img": "/images/b2b-acquisition.webp",
    "alt": "Business people in suits meeting around a table with laptops",
    "challenge": "Leads arriving from ads and referrals into spreadsheets, with follow-up depending on who remembered, and no view of stage conversion.",
    "services": "CRM build, workflows and PPC reporting.",
    "strategy": "One pipeline with owners and ageing rules, instant lead acknowledgement, and nurture that stops the moment a call is booked.",
    "execution": "Account architecture, lead routing, reminder sequences and source tagging reconciled with ad platforms.",
    "result": "Response time fell sharply and booked calls became attributable to source for the first time.",
    "metrics": [
      {
        "value": "Faster",
        "label": "Lead response"
      },
      {
        "value": "Tracked",
        "label": "Booked calls"
      },
      {
        "value": "Cleaner",
        "label": "Pipeline data"
      }
    ]
  },
  {
    "name": "Harbour Home Services",
    "sub": "GoHighLevel — local leads, calendars and reviews",
    "img": "/images/aus-ind-home.webp",
    "alt": "Bright living room with a grey sofa and floor-to-ceiling windows",
    "challenge": "Missed calls after hours, appointments booked without reminders, and happy customers never asked for a review.",
    "services": "Calendar setup, SMS automation and reputation flows.",
    "strategy": "Missed-call text-back, reminder and reschedule paths, and a review request timed after job completion.",
    "execution": "Phone and calendar configuration, no-show recovery workflow and review automation with consent checks.",
    "result": "Fewer missed opportunities, steadier attendance and a growing base of public reviews.",
    "metrics": [
      {
        "value": "Recovered",
        "label": "Missed calls"
      },
      {
        "value": "Steadier",
        "label": "Appointment attendance"
      },
      {
        "value": "Growing",
        "label": "Public reviews"
      }
    ]
  },
  {
    "name": "Atlas Coaching Group",
    "sub": "GoHighLevel — snapshot clean-up and reactivation",
    "img": "/images/ret-hero.webp",
    "alt": "Seller packing cardboard orders at a desk with a laptop",
    "challenge": "Years of imported snapshots leaving duplicate workflows and tags, a list mailed without hygiene, and past clients never reactivated.",
    "services": "Account clean-up, deliverability and retention.",
    "strategy": "Audit and remove duplicate automation, restore sender hygiene, then run a consented reactivation sequence to past clients.",
    "execution": "Workflow inventory, tag rationalisation, domain authentication checks and segmented reactivation campaign.",
    "result": "Deliverability recovered, the account became maintainable again and reactivation produced bookings without new ad spend.",
    "metrics": [
      {
        "value": "Cleaned",
        "label": "Workflow sprawl"
      },
      {
        "value": "Recovered",
        "label": "Deliverability"
      },
      {
        "value": "Booked",
        "label": "Reactivated clients"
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
    <div className="ghl-card-head">
      <span className="ghl-tile ghl-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

export default function GoHighLevelAgencyPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero ghl-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">GoHighLevel Agency</Pill>
              <h1>A GoHighLevel Agency for Pipelines That Actually Move</h1>
              <p className="lead">CRM, funnel, automation and marketing support for GoHighLevel — the platform now branded HighLevel — built around what it does best: capturing leads, nurturing them by email and SMS, booking appointments and moving opportunities through a pipeline, all in one system your team can actually run.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row ghl-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a GoHighLevel audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="ghl-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/tlm-dashboard.webp"
                  alt="Laptop showing a dark analytics dashboard with world map and charts"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="ghl-hero-stats">
                {heroStats.map((s) => (
                  <div className="ghl-hero-stat" key={s.label}>
                    <span className="ghl-hero-stat-icon">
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
      <section className="section ghl-page">
        <div className="container">
          <div className="ghl-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>GoHighLevel challenges we solve</h2>
            <p className="lead">GoHighLevel is a CRM and agency operating system, not a full eCommerce storefront. That breadth is its strength for lead-driven businesses, and its risk when every feature gets switched on without an owner. Most of what goes wrong is process and data hygiene, not the software.</p>
          </div>
          <div className="ghl-prob-grid">
            {problems.map((p) => (
              <article className="ghl-prob-card" key={p.title}>
                <span className="ghl-tile ghl-tile-orange ghl-tile-lg">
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
      <section className="section section-soft ghl-page">
        <div className="container">
          <div className="ghl-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our GoHighLevel services</h2>
            <p className="lead">Eight services across the whole system. Each links to the specialist page where the method lives — this page is about how they behave on GoHighLevel specifically.</p>
          </div>
          <div className="ghl-services-grid">
            {services.map((s) => (
              <article className="ghl-service-card" key={s.num}>
                <p className="ghl-service-num">{s.num}</p>
                <CardHead icon={s.icon} title={s.title} href={s.href} />
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="ghl-closing">Not sure where the money is leaking? A{" "}<Link href="/contact/">GoHighLevel audit</Link> covers all eight plus account architecture. Package detail is on the <Link href="/pricing/">pricing page</Link>.</p>
        </div>
      </section>

      {/* 4. Operations — Store Management */}
      <section className="section section-soft ghl-page">
        <div className="container">
          <div className="ghl-head">
            <Pill icon="fa-solid fa-compass" center>
              Operations
            </Pill>
            <h2>GoHighLevel CRM and pipeline management</h2>
            <p className="lead">Everything that has to happen every week around your pipelines, campaigns and calendars, whether or not anyone has time for it. Documented, scheduled and visible to you on a shared board.</p>
          </div>
          <div className="ghl-ops-grid">
            {opsCards.map((c) => (
              <article className="ghl-ops-card" key={c.title}>
                <Image
                  className="ghl-card-img"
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
          <p className="ghl-closing">Same operating model as our{" "}<Link href="/ecommerce-management/">eCommerce management</Link> service, tuned to the way GoHighLevel pipelines, workflows and calendars actually behave.</p>
        </div>
      </section>

      {/* 5. Growth Model */}
      <section className="section ghl-page">
        <div className="container">
          <div className="ghl-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center>
              Growth Model
            </Pill>
            <h2>GoHighLevel marketing &amp; growth</h2>
            <p className="lead">Three lanes, three outcomes. On GoHighLevel the lanes connect unusually tightly — the same system that captures the lead can nurture it, book it and ask for the review afterwards.</p>
          </div>
          <div className="ghl-lanes-grid">
            {lanes.map((lane) => (
              <article className="ghl-lane-card" key={lane.title}>
                <Image
                  className="ghl-lane-img"
                  src={lane.img}
                  alt={lane.alt}
                  width={960}
                  height={640}
                />
                <div className="ghl-lane-labels">
                  {lane.labels.map((label, i) => (
                    <span key={label} className="ghl-lane-label-item">
                      <h4 className="ghl-lane-chip">{label}</h4>
                      {i < lane.labels.length - 1 ? (
                        <i
                          className="fa-solid fa-arrow-right ghl-lane-arrow"
                          aria-hidden="true"
                        />
                      ) : null}
                    </span>
                  ))}
                </div>
                <i className="fa-solid fa-arrow-down ghl-lane-down" aria-hidden="true" />
                <h3>{lane.title}</h3>
                <p>{lane.body}</p>
              </article>
            ))}
          </div>
          <p className="ghl-closing">Detail on each lane lives on{" "}<Link href="/ecommerce-marketing/">eCommerce marketing</Link>,{" "}<Link href="/conversion-rate-optimization/">CRO</Link> and{" "}<Link href="/email-retention-marketing/">email &amp; retention</Link>.</p>
        </div>
      </section>

      {/* 6. Build — Development */}
      <section className="section section-soft ghl-page">
        <div className="container">
          <div className="ghl-head">
            <Pill icon="fa-solid fa-code" center>
              Build
            </Pill>
            <h2>GoHighLevel builds &amp; technology</h2>
            <p className="lead">GoHighLevel is hosted software, so the work is account architecture, workflow building, integrations and testing rather than maintaining a codebase — planned around the sales process the business has to run every day.</p>
          </div>
          <Image
            className="ghl-build-img"
            src="/images/ecommerce-development-hero.webp"
            alt="Laptop showing code on screen in a dim workspace"
            width={1920}
            height={960}
          />
          <p className="ghl-build-intro">Ten areas we work in on GoHighLevel. Account architecture, pipeline design and workflow logic are where most engagements start, because they are where follow-up quietly breaks down.</p>
          <div className="ghl-build-grid">
            <CheckList items={buildItemsA} />
            <CheckList items={buildItemsB} />
          </div>
          <p className="ghl-closing">The full engineering process, stack and QA approach sits on our{" "}<Link href="/ecommerce-development/">eCommerce development &amp; technology</Link>{" "}page.</p>
        </div>
      </section>

      {/* 7. Conversion — CRO & Customer Experience */}
      <section className="section ghl-page ghl-navy">
        <div className="container">
          <div className="ghl-head">
            <Pill icon="fa-solid fa-user-group" center tone="dark">
              Conversion
            </Pill>
            <h2>GoHighLevel CRO &amp; customer experience</h2>
            <p className="lead">Every step leaks, and in a CRM the leaks are quiet: leads nobody follows up, pipeline stages nobody updates, automations firing on stale data, appointments booked and never reminded.</p>
          </div>
          <div className="ghl-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="ghl-journey-item">
                <h4 className="ghl-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i
                    className="fa-solid fa-arrow-right ghl-journey-arrow"
                    aria-hidden="true"
                  />
                ) : null}
              </span>
            ))}
          </div>
          <div className="ghl-conv-grid">
            {conversionCards.map((c) => (
              <article className="ghl-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list ghl-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="ghl-closing ghl-closing-navy">GoHighLevel workflows are configurable enough to help or to hurt. We change them against evidence, using the method on the{" "}<Link href="/conversion-rate-optimization/">CRO page</Link>.</p>
        </div>
      </section>

      {/* 8. Stack — Apps & Integrations */}
      <section className="section ghl-page">
        <div className="container">
          <div className="ghl-head">
            <Pill icon="fa-solid fa-screwdriver-wrench" center>
              Stack
            </Pill>
            <h2>GoHighLevel apps &amp; integrations</h2>
            <p className="lead">We are vendor-neutral. The right stack is the smallest one that captures, nurtures, books and reconciles — GoHighLevel can replace several tools, but only the ones you genuinely stop paying for.</p>
          </div>
          <div className="ghl-stack-grid">
            {stackCards.map((c) => (
              <article className="ghl-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="ghl-closing">Every engagement starts with an account and integration audit: sub-accounts, snapshots, workflows, numbers, domains and what actually fires. Consolidation usually removes duplicate tools and workflows with no loss of function.</p>
        </div>
      </section>

      {/* 9. How It Works — Process */}
      <section className="section section-soft ghl-page">
        <div className="container">
          <div className="ghl-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our GoHighLevel growth process</h2>
            <p className="lead">Six steps. On GoHighLevel the audit has to cover data quality, deliverability and workflow logic as well as marketing, because an automation built on bad data scales the mistake.</p>
          </div>
          <div className="ghl-steps-grid">
            {steps.map((s) => (
              <article className="ghl-step-card" key={s.num}>
                <p className="ghl-step-num">{s.num}</p>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="ghl-closing">The audit covers lead flow, pipeline, automation, deliverability and reporting together. On GoHighLevel the constraint is as often follow-up discipline as it is lead volume.</p>
        </div>
      </section>

      {/* 10. Fit — Services by Business Goal */}
      <section className="section ghl-page">
        <div className="container">
          <div className="ghl-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Fit
            </Pill>
            <h2>GoHighLevel services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most businesses need two of these, not all eight.</p>
          </div>
          <div className="ghl-compare-head">
            <h4>Your goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div
              className={`ghl-compare-row${i % 2 === 1 ? " ghl-compare-row-alt" : ""}`}
              key={r.goal}
            >
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 11. Why Us */}
      <section className="section section-soft ghl-page">
        <div className="container">
          <div className="ghl-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us as your GoHighLevel agency</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="ghl-why-grid">
            {whyUs.map((w, i) => (
              <article className="ghl-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{whyUsBodies[i]}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 12. Proof — Results / Case Studies */}
      <section className="section ghl-page">
        <div className="container">
          <div className="ghl-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>GoHighLevel results &amp; case studies</h2>
            <p className="lead">Three GoHighLevel engagements with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="ghl-case-grid">
            {cases.map((c) => (
              <article className="ghl-case-card" key={c.name}>
                <Image
                  className="ghl-case-img"
                  src={c.img}
                  alt={c.alt}
                  width={960}
                  height={640}
                />
                <h3>{c.name}</h3>
                <p className="ghl-case-sub">{c.sub}</p>
                <div>
                  <p className="ghl-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="ghl-case-label">SERVICES USED</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="ghl-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="ghl-case-label">EXECUTION</p>
                  <p>{c.execution}</p>
                </div>
                <div>
                  <p className="ghl-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="ghl-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="ghl-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row ghl-case-btns">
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
      <section className="section ghl-page">
        <div className="container">
          <div className="ghl-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>GoHighLevel FAQs</h2>
            <p className="lead">Eight questions that come up in most GoHighLevel conversations. More on{" "}<Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 14. Final CTA */}
      <section className="section ghl-page final-cta-blue ghl-cta">
        <div className="container">
          <h2>Find out what your GoHighLevel account is costing you</h2>
          <p className="lead">Book a GoHighLevel audit. We will review the account structure, pipelines, workflows, funnels, calendars, deliverability, tracking and reporting, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row ghl-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a GoHighLevel audit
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

import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";
import { ORGANIZATION_ID, serializeJsonLd } from "@/components/structuredData";

const PAGE_URL = "https://dazzlecommerce.com/amazon-virtual-assistant/";

export const metadata: Metadata = {
  title: "Amazon Virtual Assistant Services | Dazzle Commerce",
  description: "Amazon virtual assistant services for sellers: Seller Central operations, listings, cases, inventory support and reporting, run by a managed team.",
  alternates: { canonical: PAGE_URL },
  openGraph: {
    images: ogDefaultImages,
    type: "website",
    locale: "en_US",
    url: PAGE_URL,
    siteName: "Dazzle Commerce",
    title: "Amazon Virtual Assistant Services | Dazzle Commerce",
    description: "Amazon virtual assistant services for sellers: Seller Central operations, listings, cases, inventory support and reporting, run by a managed team.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Amazon Virtual Assistant Services | Dazzle Commerce",
    description: "Amazon virtual assistant services for sellers: Seller Central operations, listings, cases, inventory support and reporting, run by a managed team.",
  },
};

const heroFocus = [
  {
    "value": "Daily",
    "label": "Account health and messages checked",
    "icon": "fa-solid fa-calendar-check"
  },
  {
    "value": "Cases",
    "label": "Seller Support chased to resolution",
    "icon": "fa-solid fa-ticket"
  },
  {
    "value": "FBA",
    "label": "Shipments and inventory support",
    "icon": "fa-solid fa-boxes-stacked"
  },
  {
    "value": "Managed",
    "label": "Supervised team, not a lone freelancer",
    "icon": "fa-solid fa-people-group"
  }
];
const heroChecks = [
  "Daily account health, listings, cases and messages handled to a written checklist, not memory",
  "An Amazon FBA virtual assistant workflow with agency supervision, cover for absence and escalation rules",
  "You approve the decisions that matter; we do the repetitive work that quietly eats a founder's week"
];
const intro = [
  "Search for an Amazon virtual assistant and you will find three different things: job listings, people asking about Alexa, and sellers who simply want the account run without hiring in-house. This page is for the third group. An Amazon FBA virtual assistant, in our model, is a trained operations specialist working inside Dazzle Commerce, following documented procedures for your account, supervised by people who also run listings, advertising and marketplace strategy.",
  "That structure matters because the daily work is connected. A suppressed listing is a copy problem, a stranded inventory alert is a catalog problem, and a spike in returns is often a listing-expectations problem. A lone assistant can open cases about all three. A managed team can recognise what the case is actually telling you, fix the cause, and escalate the decision to you only when it genuinely needs an owner."
];
const problems = [
  {
    "title": "Account health checked when something breaks",
    "body": "Policy warnings, performance notifications and suppressed listings sit unread until sales dip. By then the fix is slower and the appeal is harder than it needed to be.",
    "icon": "fa-solid fa-heart-pulse"
  },
  {
    "title": "Seller Support cases that go in circles",
    "body": "Template replies, reopened cases and evidence nobody attached. Cases need persistence, the right documents and a record of what was already tried.",
    "icon": "fa-solid fa-ticket"
  },
  {
    "title": "Listings drifting out of shape",
    "body": "Titles overwritten by other contributors, images dropped, attributes changed, variations split. Catalogs decay quietly unless someone is watching them on purpose.",
    "icon": "fa-solid fa-list-check"
  },
  {
    "title": "FBA shipments nobody reconciles",
    "body": "Units received short, damaged inventory, reimbursement windows closing. The money is usually recoverable, but only for sellers who keep the paperwork and the deadlines.",
    "icon": "fa-solid fa-boxes-stacked"
  },
  {
    "title": "Messages and feedback answered late",
    "body": "Buyer messages, review themes and return reasons are free product research with a response clock attached. Late answers cost both the customer and the insight.",
    "icon": "fa-solid fa-envelope-open-text"
  },
  {
    "title": "Reporting assembled by hand, monthly, badly",
    "body": "Screenshots from three dashboards the night before a meeting. Decisions get made on whichever number was easiest to export.",
    "icon": "fa-solid fa-table"
  }
];
const included = [
  {
    "title": "Account health and compliance checks",
    "body": "Performance notifications, policy warnings, suppressed and stranded listings reviewed on a set cadence, with actions logged and anything serious escalated the same day.",
    "img": "/images/ecommerce-growth-assessment-checklist.webp",
    "alt": "Daily Amazon account health checklist being reviewed"
  },
  {
    "title": "Listing maintenance and uploads",
    "body": "New listings, flat-file updates, variation fixes, image and attribute corrections, verified on the detail page after upload rather than assumed live.",
    "img": "/images/ecommerce-creative-content-product-descriptions.webp",
    "alt": "Amazon listing content being updated and checked"
  },
  {
    "title": "Seller Support case management",
    "body": "Cases opened with the right evidence, chased through template replies, and documented so the history of an issue never lives in one person's inbox.",
    "img": "/images/book-a-strategy-call-preparation.webp",
    "alt": "Support case evidence and documents prepared in order"
  },
  {
    "title": "FBA inventory and shipment support",
    "body": "Shipment plans, labelling coordination, receiving discrepancies, stranded inventory and reimbursement claims tracked against deadlines.",
    "img": "/images/usa-region-fulfilment.webp",
    "alt": "Fulfilment centre shelves with parcels ready for dispatch"
  },
  {
    "title": "Buyer messages and feedback",
    "body": "Messages answered in your tone within Amazon's rules, review and return themes summarised so product and listing problems surface early.",
    "img": "/images/about-team-4.webp",
    "alt": "Operations team member answering customer messages"
  },
  {
    "title": "Promotions and pricing admin",
    "body": "Coupons, deals and price changes set up to your approved rules, checked once live, and taken down on schedule instead of running on by accident.",
    "img": "/images/ecommerce-creative-content-promotional-banners.webp",
    "alt": "Promotional creative prepared for a marketplace deal"
  },
  {
    "title": "Research and data tasks",
    "body": "Competitor tracking, keyword and review research, catalog audits and the spreadsheet work that supports listing and advertising decisions.",
    "img": "/images/ecommerce-growth-assessment-analyst.webp",
    "alt": "Analyst researching marketplace competitors and catalog data"
  },
  {
    "title": "Reporting you can act on",
    "body": "A regular summary of sales, traffic, account health, open cases and what we did about each, written in plain language with the exceptions first.",
    "img": "/images/ecommerce-growth-assessment-report.webp",
    "alt": "Amazon account report reviewed on screen"
  }
];
const processSteps = [
  {
    "num": "01",
    "title": "Workload audit",
    "body": "We list what actually happens in your account each week, what should happen and does not, and which decisions must stay with you. Scope comes from that list, not a package."
  },
  {
    "num": "02",
    "title": "Secure access and permissions",
    "body": "Access through Seller Central user permissions at the lowest level the work needs. You keep ownership, banking and tax settings; we never need your password."
  },
  {
    "num": "03",
    "title": "Checklists and approval limits",
    "body": "Written procedures for daily checks, message tone, case escalation and spending or pricing limits. If it is not in the procedure, it gets asked, not improvised."
  },
  {
    "num": "04",
    "title": "Shadow, then hand over",
    "body": "We run the desk alongside you first, so you see the standard before you stop checking. Handover happens task by task, not in one nervous leap."
  },
  {
    "num": "05",
    "title": "Daily operations",
    "body": "Checks, cases, listings, shipments and messages handled on cadence, with a log you can read whenever you want to know what happened and why."
  },
  {
    "num": "06",
    "title": "Review and improve",
    "body": "Recurring issues become fixes: a listing rewritten, a procedure tightened, a report changed. The goal is a quieter account, not a busier assistant."
  }
];
const whyUs = [
  {
    "title": "Supervision built in",
    "body": "Work is checked by people who run Amazon accounts for a living. You are not quality-controlling a stranger's output at midnight.",
    "icon": "fa-solid fa-user-check"
  },
  {
    "title": "Cover for absence",
    "body": "Holidays and illness do not pause your account health checks, because the procedures belong to the team rather than one person's memory.",
    "icon": "fa-solid fa-people-group"
  },
  {
    "title": "Escalation with judgement",
    "body": "Routine work happens without bothering you; account-risk issues reach you fast, with the evidence and a recommended action attached.",
    "icon": "fa-solid fa-bell"
  },
  {
    "title": "Connected to growth work",
    "body": "The desk talks to our listing, SEO and PPC specialists, so operational signals turn into improvements instead of closed cases.",
    "icon": "fa-solid fa-diagram-project"
  },
  {
    "title": "Documented everything",
    "body": "Checklists, logs and case histories you own. If you ever bring operations in-house, you inherit a system, not a mystery.",
    "icon": "fa-solid fa-file-lines"
  },
  {
    "title": "No recruitment burden",
    "body": "No job posts, interviews, training plans or payroll questions. You buy an outcome and a cadence, and we staff it.",
    "icon": "fa-solid fa-briefcase"
  }
];
const scenarios = [
  {
    "title": "The founder doing everything",
    "meta": "Private label · Small catalog, growing fast",
    "img": "/images/book-a-strategy-call-hero.webp",
    "alt": "Founder on a call planning Amazon operations support",
    "problem": "Product development, suppliers and advertising all compete with daily Seller Central admin. Cases wait, listings drift, and account health gets checked when sales look odd.",
    "strategy": "Start with the daily desk: health checks, messages, cases and listing maintenance to written checklists, plus a weekly summary. The founder keeps pricing and product decisions.",
    "watch": [
      "Open cases and their age",
      "Suppressed or stranded listings",
      "Message response times"
    ]
  },
  {
    "title": "FBA operations outgrowing spreadsheets",
    "meta": "Consumer goods · Regular inbound shipments",
    "img": "/images/ecommerce-growth-assessment-stock-check.webp",
    "alt": "Inventory being checked against shipment records",
    "problem": "Shipments arrive short, reimbursements are claimed when someone remembers, and stranded inventory accumulates across variations nobody has reviewed in months.",
    "strategy": "An FBA-focused desk: shipment tracking, receiving reconciliation, reimbursement deadlines and stranded inventory cleanup, reported against the claims actually filed.",
    "watch": [
      "Shipment discrepancies unresolved",
      "Reimbursement claims filed on time",
      "Stranded and aged inventory"
    ]
  },
  {
    "title": "A brand team that needs hands, not strategy",
    "meta": "Established brand · In-house marketing",
    "img": "/images/about-team-2.webp",
    "alt": "Brand and agency team working through an account plan",
    "problem": "Marketing knows exactly what it wants; nobody has time for flat files, deal setup, catalog corrections and the case-chasing that follows every change.",
    "strategy": "Execution support under the brand's direction, with approval limits agreed up front and a shared log, so in-house strategy stops queueing behind admin.",
    "watch": [
      "Tasks completed against the queue",
      "Listing changes verified live",
      "Deals and coupons run to schedule"
    ]
  }
];
const engagement = [
  {
    "title": "Daily desk",
    "icon": "fa-solid fa-calendar-check",
    "items": [
      "Account health and messages",
      "Cases and listing fixes",
      "Suppressed and stranded checks",
      "Regular plain-language summary"
    ]
  },
  {
    "title": "FBA operations",
    "icon": "fa-solid fa-boxes-stacked",
    "items": [
      "Shipment and receiving tracking",
      "Reimbursement claims",
      "Inventory alerts and cleanup",
      "Supplier and prep coordination"
    ]
  },
  {
    "title": "Catalog support",
    "icon": "fa-solid fa-table",
    "items": [
      "Flat files and bulk updates",
      "Variation and attribute fixes",
      "New listing uploads",
      "Competitor and keyword research"
    ]
  },
  {
    "title": "Inside full management",
    "icon": "fa-solid fa-store",
    "items": [
      "Operations, listings and PPC together",
      "One accountable team",
      "Shared reporting",
      "Scoped in the wider engagement"
    ]
  }
];
const relatedLinks = [
  {
    "href": "/amazon-agency/",
    "label": "Amazon agency"
  },
  {
    "href": "/amazon-listing-optimization/",
    "label": "Amazon listing optimization"
  },
  {
    "href": "/amazon-seo-services/",
    "label": "Amazon SEO services"
  },
  {
    "href": "/amazon-ppc-agency/",
    "label": "Amazon PPC agency"
  },
  {
    "href": "/marketplace-management-marketing/",
    "label": "Marketplace management"
  },
  {
    "href": "/ecommerce-virtual-assistant/",
    "label": "eCommerce virtual assistant"
  }
];
const faqs: Faq[] = [
  {
    "q": "Is this a job listing, or something to do with Alexa?",
    "a": "Neither. This is a service for Amazon sellers who want Seller Central operations handled for them. We are not recruiting through this page, and an Amazon virtual assistant here means a trained human operations specialist, not a voice assistant or a piece of software you install."
  },
  {
    "q": "What tasks can an Amazon FBA virtual assistant take over?",
    "a": "Account health checks, listing uploads and corrections, Seller Support cases, FBA shipment and inventory admin, reimbursement claims, buyer messages, promotions setup, research and reporting. The boundary is judgement: routine work runs to procedure, while pricing strategy, product decisions and anything account-critical stay approved by you."
  },
  {
    "q": "How do you access our Seller Central account safely?",
    "a": "Through Seller Central's own user permissions, at the lowest level the agreed work requires. We never need your password, and ownership, banking and tax settings stay with you. Permissions can be changed or removed by you at any time, which is exactly how it should be."
  },
  {
    "q": "Why not hire a freelancer directly for less?",
    "a": "Sometimes you should, particularly if you enjoy managing people and the workload is simple. What a managed team removes is recruitment, training, supervision, absence cover and the risk that account knowledge leaves with one person. Compare the full cost of your time, not just the hourly rate on a freelance platform."
  },
  {
    "q": "Will the assistant also run our PPC and listings strategy?",
    "a": "Operations support and specialist strategy are different skills, and we do not pretend one person is both. The desk handles execution and flags what it sees; listing optimization, Amazon SEO and PPC are run by the specialists on those pages, in the same team and the same reporting."
  },
  {
    "q": "How quickly can support start?",
    "a": "After the workload audit, access setup and checklists are agreed. We deliberately shadow before taking tasks over, because an assistant who starts changing listings on day one without procedures is how accounts get hurt. The audit will give you a realistic sequence for your account."
  },
  {
    "q": "What if our workload changes by season?",
    "a": "That is normal on Amazon. Deal events, launches and the run-up to peak need more hands than a quiet month, so scope is reviewed against the actual queue rather than locked to a guess made at signing. Tell us what is coming and the desk flexes around it."
  },
  {
    "q": "How are virtual assistant services priced?",
    "a": "By scope, cadence and responsibility: a daily health-and-cases desk is a different engagement from full FBA operations across several marketplaces. We quote after the workload audit and explain what is included line by line, rather than advertising an hourly rate that hides supervision and cover."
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
      name: "Amazon virtual assistant services",
      serviceType: "Amazon FBA virtual assistant and Seller Central operations support",
      url: PAGE_URL,
      description: "Amazon virtual assistant services for sellers: Seller Central operations, listings, cases, inventory support and reporting, run by a managed team.",
      provider: { "@id": ORGANIZATION_ID },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${PAGE_URL}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://dazzlecommerce.com/" },
        { "@type": "ListItem", position: 2, name: "Services", item: "https://dazzlecommerce.com/services/" },
        { "@type": "ListItem", position: 3, name: "Amazon virtual assistant services", item: PAGE_URL },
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

export default function AmazonVirtualAssistantPage() {
  return (
    <div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }} />

      {/* 1. Hero */}
      <section className="hero amzva-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-headset">Amazon Virtual Assistant</Pill>
              <h1>An Amazon Virtual Assistant Team That Runs Seller Central Properly</h1>
              <p className="lead">This is a done-for-you service for Amazon sellers, not a job board and nothing to do with Alexa. You get trained Amazon virtual assistant support inside a managed agency team: the daily Seller Central work handled, documented and supervised, so your account stops depending on whoever remembers to check it.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (<li key={c}>{c}</li>))}
              </ul>
              <div className="btn-row amzva-hero-btns">
                <Link className="btn" href="/book-a-strategy-call/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a strategy call
                </Link>
                <Link className="btn btn-outline" href="/amazon-agency/">
                  Our Amazon agency <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="amzva-hero-imgcol">
              <div className="hero-img">
                <Image src="/images/book-a-strategy-call-consultant.webp" alt="Amazon operations specialist working through Seller Central tasks on a laptop" width={1920} height={1280} priority />
              </div>
              <div className="amzva-hero-stats">
                {heroFocus.map((s) => (
                  <div className="amzva-hero-stat" key={s.label}>
                    <span className="amzva-hero-stat-icon"><i className={s.icon} aria-hidden="true" /></span>
                    <div><strong>{s.value}</strong><span>{s.label}</span></div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Intro and the problem */}
      <section className="section amzva-page">
        <div className="container">
          <Pill icon="fa-solid fa-triangle-exclamation" center>The Problem</Pill>
          <h2>Seller Central is a part-time job nobody applied for</h2>
          <p className="lead">The work is rarely hard. It is relentless, easy to postpone, and expensive exactly when it is ignored: a suppressed listing, an unanswered case, a shipment that never got reconciled.</p>
          <div className="amzva-prose">{intro.map((t) => (<p key={t.slice(0, 40)}>{t}</p>))}</div>
          <div className="amzva-grid">
            {problems.map((x) => (
              <article className="amzva-card amzva-iconbox-card" key={x.title}>
                <span className="amzva-icon-tile amzva-tile-orange"><i className={x.icon} aria-hidden="true" /></span>
                <h3>{x.title}</h3><p>{x.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. What is included */}
      <section className="section section-soft amzva-page">
        <div className="container">
          <Pill icon="fa-solid fa-layer-group" center>What We Do</Pill>
          <h2>What our Amazon virtual assistant services cover</h2>
          <p className="lead">Eight areas of day-to-day account operations. Take the whole desk or start with the tasks currently landing on you at the worst possible moment.</p>
          <div className="amzva-incl-grid">
            {included.map((x) => (
              <article className="amzva-card amzva-incl-card" key={x.title}>
                <Image src={x.img} alt={x.alt} width={1920} height={1280} />
                <div className="amzva-incl-body"><h3>{x.title}</h3><p>{x.body}</p></div>
              </article>
            ))}
          </div>
          <p className="amzva-related">
            Operations support usually sits alongside:{" "}
            {relatedLinks.map((l, i) => (
              <span key={l.href}>{i > 0 ? " · " : ""}<Link href={l.href}>{l.label}</Link></span>
            ))}
          </p>
        </div>
      </section>

      {/* 4. Process */}
      <section className="section amzva-page">
        <div className="container">
          <Pill icon="fa-solid fa-diagram-project" center>The Process</Pill>
          <h2>How we take over the daily work safely</h2>
          <p className="lead">Access, checklists and approval limits come before anyone touches your account. A virtual assistant without guardrails is a risk, not a saving.</p>
          <div className="amzva-process-grid">
            {processSteps.map((s) => (
              <article className="amzva-card amzva-step-card" key={s.num}>
                <span className="amzva-step-num">{s.num}</span><h3>{s.title}</h3><p>{s.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Why us */}
      <section className="section section-soft amzva-page">
        <div className="container">
          <Pill icon="fa-solid fa-award" center>Why Us</Pill>
          <h2>A managed team, not a marketplace freelancer</h2>
          <p className="lead">Hiring one person from a freelance platform means you become their trainer, manager and cover plan. Our virtual assistant services are built so you are none of those things.</p>
          <div className="amzva-why-grid">
            {whyUs.map((x) => (
              <article className="amzva-card amzva-iconbox-card" key={x.title}>
                <span className="amzva-icon-tile amzva-tile-blue"><i className={x.icon} aria-hidden="true" /></span>
                <h3>{x.title}</h3><p>{x.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Illustrative scenarios — no invented clients or statistics */}
      <section className="section amzva-page">
        <div className="container">
          <Pill icon="fa-solid fa-chart-line" center>How It Plays Out</Pill>
          <h2>Three accounts, three different desks</h2>
          <p className="lead">Illustrative scenarios showing how the workload changes with the seller. We would rather show you the operating pattern than invent hours saved.</p>
          <div className="amzva-proof-grid">
            {scenarios.map((c) => (
              <article className="amzva-card amzva-case-card" key={c.title}>
                <Image className="amzva-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h6 className="amzva-case-label">ILLUSTRATIVE SCENARIO</h6>
                <h3>{c.title}</h3>
                <p className="amzva-case-sector">{c.meta}</p>
                <h6 className="amzva-case-label">SITUATION</h6>
                <p className="amzva-case-problem">{c.problem}</p>
                <h6 className="amzva-case-label">WHAT WE WOULD DO</h6>
                <p className="amzva-case-strategy">{c.strategy}</p>
                <h6 className="amzva-case-label">WHAT WE WOULD WATCH</h6>
                <ul className="check-list check-list-blue amzva-watch">
                  {c.watch.map((w) => (<li key={w}>{w}</li>))}
                </ul>
              </article>
            ))}
          </div>
          <p className="amzva-proof-disclaimer">These are illustrative scenarios, not client case studies, and we do not publish invented hours-saved or revenue figures. What we will do is audit your actual workload and tell you which parts are worth handing over and which should stay with you.</p>
        </div>
      </section>

      {/* 7. Engagement guidance */}
      <section className="section section-soft amzva-page">
        <div className="container">
          <Pill icon="fa-solid fa-list-check" center>Engagement</Pill>
          <h2>How support is usually structured</h2>
          <p className="lead">By workload and responsibility rather than a mysterious bundle of hours. Scope can grow from daily checks to full operations as trust and catalog size grow.</p>
          <div className="amzva-scope-grid">
            {engagement.map((g) => (
              <article className="amzva-card amzva-scope-card" key={g.title}>
                <div className="amzva-scope-head">
                  <span className="amzva-icon-tile amzva-tile-blue amzva-icon-tile-sm"><i className={g.icon} aria-hidden="true" /></span>
                  <h3>{g.title}</h3>
                </div>
                <ul className="check-list check-list-blue">{g.items.map((i) => (<li key={i}>{i}</li>))}</ul>
              </article>
            ))}
          </div>
          <p className="amzva-note">Scope and cadence are agreed after the workload audit; we do not sell anonymous blocks of hours. Dazzle Commerce is an independent agency, not affiliated with Amazon, and this is a service for sellers rather than employment or an Alexa product.</p>
        </div>
      </section>

      {/* 8. FAQs */}
      <section className="section amzva-page">
        <div className="container">
          <Pill icon="fa-solid fa-circle-question" center>FAQs</Pill>
          <h2>Amazon virtual assistant FAQs</h2>
          <p className="lead">Eight questions sellers ask, including the two about what this page is not. More on <Link href="/faqs/">our full FAQ page</Link>, or <Link href="/contact/">contact us</Link> directly.</p>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 9. Final CTA */}
      <section className="section final-cta final-cta-blue amzva-page amzva-cta">
        <div className="container">
          <h2>Hand over the desk, keep the decisions</h2>
          <p className="lead">Book a strategy call and we will map your weekly Seller Central workload, mark what should be delegated, and show you the checklists and approval limits we would run it under.</p>
          <div className="btn-row amzva-cta-btns">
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

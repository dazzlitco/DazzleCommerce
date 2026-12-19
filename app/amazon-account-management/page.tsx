import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";
import { ORGANIZATION_ID, serializeJsonLd } from "@/components/structuredData";

export const metadata: Metadata = {
  title: "Amazon Account Management Services | Dazzle Commerce",
  description: "Amazon account management services covering catalog, inventory, account health, advertising and reporting \u2014 one team accountable for Seller Central.",
  alternates: { canonical: "https://dazzlecommerce.com/amazon-account-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "website",
    locale: "en_US",
    url: "https://dazzlecommerce.com/amazon-account-management/",
    siteName: "Dazzle Commerce",
    title: "Amazon Account Management Services | Dazzle Commerce",
    description: "Amazon account management services covering catalog, inventory, account health, advertising and reporting \u2014 one team accountable for Seller Central.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Amazon Account Management Services | Dazzle Commerce",
    description: "Amazon account management services covering catalog, inventory, account health, advertising and reporting \u2014 one team accountable for Seller Central.",
  },
};

const heroChecks = [
  "Catalog, inventory, health, ads and reporting under one accountable team",
  "Cases and compliance flags worked daily, not discovered monthly",
  "You keep ownership of the account, data and every asset we build"
];

const problems = [
  {
    "title": "Warnings nobody opened",
    "body": "Performance notifications, policy alerts and document requests sitting unread until a listing — or the account — is restricted. Amazon deadlines are unforgiving and rarely announced twice.",
    "icon": "fa-solid fa-bell"
  },
  {
    "title": "A catalog nobody owns",
    "body": "Duplicate ASINs, broken variations, wrong browse nodes, suppressed listings and attributes edited by three people and one feed. Search and conversion pay for the mess daily.",
    "icon": "fa-solid fa-boxes-stacked"
  },
  {
    "title": "Inventory by gut feel",
    "body": "Stockouts on heroes during promotions, aged inventory fees on the long tail, and shipments planned around hope rather than lead times, limits and velocity.",
    "icon": "fa-solid fa-warehouse"
  },
  {
    "title": "Cases closed without answers",
    "body": "Seller Support cases opened vaguely, answered with templates and abandoned. Reimbursements, detail-page corrections and fee disputes quietly leak margin all year.",
    "icon": "fa-solid fa-headset"
  },
  {
    "title": "Hijackers and detail-page drift",
    "body": "Unauthorised sellers, changed titles, swapped images and merged listings noticed late because nobody checks the detail pages customers actually see.",
    "icon": "fa-solid fa-shield-halved"
  },
  {
    "title": "Reporting that arrives too late",
    "body": "A monthly sales number with no margin, fee, stock or advertising context, so problems are discussed a month after they were cheap to fix.",
    "icon": "fa-solid fa-clock"
  }
];

const services = [
  {
    "title": "Catalog & Listing Operations",
    "body": "Variation structures, browse nodes, attributes, suppressed and stranded listings, flat-file corrections and detail-page control. We keep a master catalog record so changes are deliberate and reversible, not archaeology.",
    "icon": "fa-solid fa-folder-tree",
    "img": "/images/mpg-listing.webp",
    "alt": "Amazon catalog and listing data being corrected",
    "imgW": 1536,
    "imgH": 1024
  },
  {
    "title": "Account Health & Compliance",
    "body": "Daily monitoring of health metrics, policy warnings and document requests, with appeals and plans of action drafted from evidence. We prepare you for verification requests before they become emergencies.",
    "icon": "fa-solid fa-heart-pulse",
    "img": "/images/ecommerce-audit-marketplace.webp",
    "alt": "Marketplace account health review on a laptop",
    "imgW": 1920,
    "imgH": 1280
  },
  {
    "title": "Inventory & FBA Coordination",
    "body": "Replenishment planning against velocity, lead times and storage limits, shipment creation, stranded and aged stock actions, and fee-aware decisions about what belongs in FBA at all.",
    "icon": "fa-solid fa-warehouse",
    "img": "/images/tli-fba.webp",
    "alt": "Fulfilment centre shelves illustrating Amazon inventory management",
    "imgW": 1920,
    "imgH": 1280
  },
  {
    "title": "Promotions & Pricing Support",
    "body": "Coupons, deals and price changes planned with stock and advertising rather than against them, with eligibility checked early and margins modelled before a discount is promised.",
    "icon": "fa-solid fa-tag",
    "img": "/images/ecommerce-creative-content-promotional-banners.webp",
    "alt": "Promotional creative prepared for an Amazon deal",
    "imgW": 1920,
    "imgH": 1280
  },
  {
    "title": "Advertising & Growth Coordination",
    "body": "Your media, listings and promotions run to one plan, whether our advertising team manages the spend or yours does. Stockouts stop campaigns; launches get runway; nobody optimises in a silo.",
    "icon": "fa-solid fa-bullhorn",
    "img": "/images/tli-ppc.webp",
    "alt": "Amazon advertising data coordinated with account management",
    "imgW": 1920,
    "imgH": 1280
  },
  {
    "title": "Reporting & Case Management",
    "body": "Weekly operating notes and a monthly report covering sales, margin, fees, stock, health and open cases — including reimbursements pursued and the ones Amazon refused, with reasons.",
    "icon": "fa-solid fa-chart-column",
    "img": "/images/mpg-measure.webp",
    "alt": "Amazon account performance charts in a monthly report",
    "imgW": 1536,
    "imgH": 1024
  }
];

const processSteps = [
  {
    "num": "01",
    "title": "Account Audit",
    "body": "Health, catalog, inventory, fees, cases and advertising reviewed read-only first. You get the risk list and the opportunity list, separated honestly."
  },
  {
    "num": "02",
    "title": "Access & Guardrails",
    "body": "Named users, permissions and approval rules agreed: what we change freely, what needs your sign-off, and what never changes without a call."
  },
  {
    "num": "03",
    "title": "Stabilise",
    "body": "Warnings answered, suppressions cleared, stranded stock actioned and urgent cases opened properly. Growth work waits until the floor is solid."
  },
  {
    "num": "04",
    "title": "Document the Catalog",
    "body": "A master record of ASINs, variations, costs and content, so the account no longer depends on one person's memory or an old spreadsheet."
  },
  {
    "num": "05",
    "title": "Operating Rhythm",
    "body": "Daily health checks, weekly inventory and case reviews, monthly planning. You know what happens when, and who owns it."
  },
  {
    "num": "06",
    "title": "Grow Deliberately",
    "body": "Listings, advertising, launches and new marketplaces sequenced against stock and cash, reported against the baseline we started from."
  }
];

const scopeGroups = [
  {
    "title": "Catalog",
    "icon": "fa-solid fa-box-open",
    "items": [
      "Suppressions and stranded listings",
      "Variations and browse nodes",
      "Flat files and attributes",
      "Detail-page monitoring"
    ]
  },
  {
    "title": "Health",
    "icon": "fa-solid fa-heart-pulse",
    "items": [
      "Policy warnings and appeals",
      "Performance metrics",
      "Document requests",
      "Brand protection cases"
    ]
  },
  {
    "title": "Inventory",
    "icon": "fa-solid fa-warehouse",
    "items": [
      "Replenishment planning",
      "Shipment coordination",
      "Aged and excess stock",
      "Storage limit planning"
    ]
  },
  {
    "title": "Commercial",
    "icon": "fa-solid fa-coins",
    "items": [
      "Fees and reimbursements",
      "Promotions calendar",
      "Margin by ASIN",
      "Monthly reporting"
    ]
  }
];

const whyUs = [
  {
    "title": "Operators, not account managers",
    "body": "The people on your account work in Seller Central daily. You are not paying for a relationship layer that forwards your questions to someone else.",
    "icon": "fa-solid fa-screwdriver-wrench"
  },
  {
    "title": "Specialists in the same team",
    "body": "Advertising, listings, FBA and creative sit alongside operations, so a stock problem and a media problem are solved in one conversation.",
    "icon": "fa-solid fa-people-group"
  },
  {
    "title": "Documented, not tribal",
    "body": "Processes, catalog records and case histories are written down and yours. If we ever part ways, the account does not leave with us.",
    "icon": "fa-solid fa-book"
  },
  {
    "title": "No policy shortcuts",
    "body": "No fake reviews, no manipulated rankings, no borrowed documents. Anything that risks the account is refused, however it is dressed up.",
    "icon": "fa-solid fa-shield-halved"
  },
  {
    "title": "Margin in the report",
    "body": "Sales without fees, fulfilment and advertising is vanity. We report what the account actually made, by ASIN where the data allows.",
    "icon": "fa-solid fa-chart-line"
  },
  {
    "title": "Escalation judgement",
    "body": "Knowing when a case needs a better-evidenced reopen, a different route or simply patience saves weeks of template replies.",
    "icon": "fa-solid fa-headset"
  }
];

const scenarios = [
  {
    "label": "KITCHEN · FOUNDER-LED",
    "title": "The founder is Seller Support",
    "situation": "A growing kitchen brand where the founder still opens every case, checks stock at midnight and approves every listing edit, while product development waits.",
    "approach": "Take defined ownership with approval guardrails, document the catalog, set the weekly rhythm, and return the founder time to the work only they can do — with a report that proves nothing is drifting.",
    "img": "/images/case-kitchenary.webp",
    "alt": "Kitchen range illustrating founder-led Amazon account management",
    "imgW": 1920,
    "imgH": 1280
  },
  {
    "label": "APPLIANCES · HEALTH RISK",
    "title": "Warnings behind a growth story",
    "situation": "Strong sales masking late-shipment metrics, a policy warning and suppressed hero listings, discovered during a routine review rather than by the team.",
    "approach": "Stabilise first: answer warnings with evidence, fix the operational causes, clear suppressions, then rebuild the monitoring so the next warning is seen the day it lands.",
    "img": "/images/case-vac-vacuums.webp",
    "alt": "Appliances illustrating Amazon account health recovery",
    "imgW": 1920,
    "imgH": 1280
  },
  {
    "label": "BEAUTY · MULTI-MARKETPLACE",
    "title": "Three marketplaces, three messes",
    "situation": "A beauty brand expanded marketplace by marketplace, each with different variations, content and stock logic, and no single view of margin or health.",
    "approach": "Standardise the master catalog, localise deliberately rather than accidentally, and report all marketplaces in one picture with local decisions still made locally.",
    "img": "/images/case-studies-sabaa-beauty.webp",
    "alt": "Beauty products illustrating multi-marketplace account management",
    "imgW": 1920,
    "imgH": 1280
  }
];

const engagements = [
  {
    "title": "Account Audit & Rescue Plan",
    "body": "A fixed-scope review of health, catalog, inventory and fees, with a prioritised plan — useful even if your own team implements it.",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "items": [
      "Full Seller Central review",
      "Risk and opportunity list",
      "Walkthrough call"
    ]
  },
  {
    "title": "Full Account Management",
    "body": "Operations, health, inventory, cases and reporting owned by our team, with growth work coordinated alongside.",
    "icon": "fa-solid fa-arrows-rotate",
    "items": [
      "Named operating team",
      "Weekly and monthly rhythm",
      "Documented processes"
    ]
  },
  {
    "title": "Management Plus Growth",
    "body": "Account management with advertising, listings and launches in the same engagement and one accountable roadmap.",
    "icon": "fa-solid fa-layer-group",
    "items": [
      "Media and stock in one plan",
      "Launch management",
      "Marketplace expansion"
    ]
  }
];

const faqs = [
  {
    "q": "What do Amazon account management services include?",
    "a": "Catalog and listing operations, account health and compliance, inventory and FBA coordination, promotions, case and reimbursement management, advertising coordination and reporting. Scope is agreed explicitly, because accounts differ: some need rescue, others need a steady operating rhythm and growth."
  },
  {
    "q": "Do you need full access to our Seller Central?",
    "a": "We need the permissions the scope requires, through named user accounts you control and can revoke. Sensitive settings such as banking and tax information stay with you. Approval guardrails are agreed up front, in writing."
  },
  {
    "q": "Can you get a suspended account reinstated?",
    "a": "We can prepare evidence-based appeals and plans of action, and we will tell you honestly how the case looks. Nobody outside Amazon can guarantee reinstatement, and anyone who does should worry you. Prevention, which is most of this service, is far more reliable."
  },
  {
    "q": "How is this different from an Amazon virtual assistant?",
    "a": "A virtual assistant executes tasks you define and supervise. Account management owns outcomes: noticing the warning, deciding the response, planning the stock and reporting the result. Some sellers need hands; others need the whole job off their desk."
  },
  {
    "q": "Do you manage Vendor Central as well?",
    "a": "Our core is Seller Central and hybrid accounts where the seller side needs operating discipline. If you are purely first-party, tell us on the call and we will be candid about where we add value and where we do not."
  },
  {
    "q": "How often will we hear from you?",
    "a": "Daily checks happen without noise; you get weekly operating notes, immediate escalation on anything risky, and a monthly report and planning call. You should never learn about a warning from Amazon before you hear it from us."
  },
  {
    "q": "What does account management cost?",
    "a": "It depends on ASIN count, marketplaces, case load and whether growth work is included. We quote a monthly scope after an account review, with no percentage-of-sales surprises unless you specifically prefer that shape."
  },
  {
    "q": "Can you work with our in-house team?",
    "a": "Yes, and often do. We might own health, catalog and cases while your team keeps product and brand, with clear boundaries so nothing is done twice or assumed to be someone else's job."
  }
];

/** Service + breadcrumb + FAQ structured data. No prices, ratings, partner status or review counts are claimed. */
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      "@id": "https://dazzlecommerce.com/amazon-account-management/#service",
      name: "Amazon Account Management Services",
      serviceType: "Amazon seller account management",
      url: "https://dazzlecommerce.com/amazon-account-management/",
      description: "Amazon account management services covering catalog, inventory, account health, advertising and reporting \u2014 one team accountable for Seller Central.",
      provider: { "@id": ORGANIZATION_ID },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://dazzlecommerce.com/" },
        { "@type": "ListItem", position: 2, name: "Services", item: "https://dazzlecommerce.com/services/" },
        { "@type": "ListItem", position: 3, name: "Amazon Account Management Services", item: "https://dazzlecommerce.com/amazon-account-management/" },
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ],
};

export default function AmazonAccountManagementPage() {
  return (
    <div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }} />

      {/* 1. Hero */}
      <section className="hero amacm-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-user-gear">Amazon Account Management</Pill>
              <h1>Amazon Account Management Services, End to End</h1>
              <p className="lead">A seller account management team that runs the unglamorous parts of Seller Central — catalog, cases, inventory, compliance flags — with the same seriousness as growth, so nothing small becomes a suspension.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (<li key={c}>{c}</li>))}
              </ul>
              <div className="btn-row amacm-hero-btns">
                <Link className="btn" href="/book-a-strategy-call/"><i className="fa-solid fa-calendar-days" aria-hidden="true" /> Get an account review</Link>
                <Link className="btn btn-outline" href="/amazon-agency/">Our Amazon agency <i className="fa-solid fa-arrow-right" aria-hidden="true" /></Link>
              </div>
            </div>
            <div className="hero-img">
              <Image src="/images/marketplace-management-marketing-hero.webp" alt="Amazon account management team reviewing Seller Central on laptops" width={1920} height={1280} priority />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Intro */}
      <section className="section amacm-page">
        <div className="container">
          <div className="amacm-intro-grid">
            <div>
              <Pill icon="fa-solid fa-compass">One Accountable Team</Pill>
              <h2 className="amacm-intro-h2">Seller Central run properly, not heroically</h2>
              <p className="amacm-intro-p">Amazon accounts rarely fail because of one dramatic mistake. They fray: a suppressed listing here, a stranded shipment there, a policy warning nobody opened, variations that split reviews, a hijacked detail page noticed by a customer first. Our Amazon account management services exist to catch that fraying early, while also doing the growth work it otherwise interrupts.</p>
              <p className="amacm-intro-p">As your Amazon account management agency we take defined ownership of catalog, inventory planning, account health, promotions, advertising coordination and reporting. Specialist depth comes from the same building — <Link href="/amazon-advertising-agency/">Amazon advertising</Link>, <Link href="/amazon-listing-optimization/">listing optimisation</Link> and <Link href="/amazon-fba-consulting/">FBA consulting</Link> — rather than from suppliers you have to coordinate yourself.</p>
              <p className="amacm-intro-p">What we will not do is promise reinstatements, insider contacts or shortcuts around Amazon policy. Seller account management done honestly is mostly discipline: documented processes, clean data, fast case work and decisions made before deadlines. It is less exciting than a growth hack and considerably more durable.</p>
            </div>
            <div className="hero-img">
              <Image src="/images/mpg-ops.webp" alt="Marketplace operations dashboard used in Amazon seller account management" width={1536} height={1024} />
            </div>
          </div>
        </div>
      </section>

      {/* 3. Problems */}
      <section className="section section-soft amacm-page">
        <div className="container">
          <Pill icon="fa-solid fa-triangle-exclamation" center>The Problem</Pill>
          <h2>How Amazon accounts quietly come undone</h2>
          <p className="lead">Six patterns we find in account reviews, usually several at once and each making the others harder to see.</p>
          <div className="amacm-grid">
            {problems.map((it) => (
              <article className="amacm-card amacm-iconbox-card" key={it.title}>
                <span className="amacm-icon-tile amacm-tile-orange"><i className={it.icon} aria-hidden="true" /></span>
                <h3>{it.title}</h3><p>{it.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Services */}
      <section className="section amacm-page">
        <div className="container">
          <Pill icon="fa-solid fa-layer-group" center>What We Do</Pill>
          <h2>What account management covers</h2>
          <p className="lead">The full operating picture, scoped to what your account actually needs rather than a fixed bundle.</p>
          <div className="amacm-serv-grid">
            {services.map((it) => (
              <article className="amacm-card amacm-serv-card" key={it.title}>
                <Image className="amacm-serv-img" src={it.img} alt={it.alt} width={it.imgW} height={it.imgH} />
                <div className="amacm-serv-head">
                  <span className="amacm-icon-tile amacm-tile-blue amacm-icon-tile-sm"><i className={it.icon} aria-hidden="true" /></span>
                  <h3>{it.title}</h3>
                </div>
                <p>{it.body}</p>
              </article>
            ))}
          </div>
          <p className="amacm-serv-close">Need hands rather than management? An <Link href="/amazon-virtual-assistant/">Amazon virtual assistant</Link> suits defined task lists. This service is for sellers who want outcomes owned, including <Link href="/amazon-brand-registry/">Brand Registry</Link> protection where eligible.</p>
        </div>
      </section>

      {/* 5. Process */}
      <section className="section section-soft amacm-page">
        <div className="container">
          <Pill icon="fa-solid fa-diagram-project" center>The Process</Pill>
          <h2>How we take over an account safely</h2>
          <p className="lead">No big-bang changes in week one. We stabilise, document, then improve.</p>
          <div className="amacm-process-grid">
            {processSteps.map((it) => (
              <article className="amacm-card amacm-step-card" key={it.num}>
                <span className="amacm-step-num">{it.num}</span>
                <h3>{it.title}</h3><p>{it.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Scope */}
      <section className="section amacm-page">
        <div className="container">
          <Pill icon="fa-solid fa-list-check" center>Scope</Pill>
          <h2>The weekly operating checklist</h2>
          <p className="lead">Concrete Seller Central work with owners and cadences, not vague management.</p>
          <div className="amacm-scope-grid">
            {scopeGroups.map((g) => (
              <article className="amacm-card amacm-scope-card" key={g.title}>
                <div className="amacm-scope-head">
                  <span className="amacm-icon-tile amacm-tile-blue amacm-icon-tile-sm"><i className={g.icon} aria-hidden="true" /></span>
                  <h3>{g.title}</h3>
                </div>
                <ul className="check-list check-list-blue">{g.items.map((i) => (<li key={i}>{i}</li>))}</ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Why us */}
      <section className="section section-soft amacm-page">
        <div className="container">
          <Pill icon="fa-solid fa-award" center>Why Us</Pill>
          <h2>Why hand Seller Central to a specialist team</h2>
          <p className="lead">Because the cost of account neglect is asymmetric: small savings, occasional catastrophes.</p>
          <div className="amacm-why-grid">
            {whyUs.map((it) => (
              <article className="amacm-card amacm-iconbox-card" key={it.title}>
                <span className="amacm-icon-tile amacm-tile-blue"><i className={it.icon} aria-hidden="true" /></span>
                <h3>{it.title}</h3><p>{it.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Illustrative scenarios */}
      <section className="section amacm-page">
        <div className="container">
          <Pill icon="fa-solid fa-chart-line" center>Illustrative Scenarios</Pill>
          <h2>Accounts we are typically asked to fix</h2>
          <p className="lead">Three familiar situations and our approach to each, without invented numbers.</p>
          <div className="amacm-proof-grid">
            {scenarios.map((c) => (
              <article className="amacm-card amacm-case-card" key={c.title}>
                <Image className="amacm-case-img" src={c.img} alt={c.alt} width={c.imgW} height={c.imgH} />
                <h6 className="amacm-case-label">{c.label}</h6>
                <h3>{c.title}</h3>
                <h6 className="amacm-case-label">THE SITUATION</h6>
                <p className="amacm-case-problem">{c.situation}</p>
                <h6 className="amacm-case-label">HOW WE WOULD APPROACH IT</h6>
                <p className="amacm-case-strategy">{c.approach}</p>
              </article>
            ))}
          </div>
          <p className="amacm-proof-disclaimer">These are illustrative scenarios based on patterns we see often, not named client results, and no outcome is promised. For published work see <Link href="/case-studies/">our case studies</Link>, and for the wider practice our <Link href="/marketplace-management-marketing/">marketplace management</Link> page.</p>
        </div>
      </section>

      {/* 9. Engagement */}
      <section className="section section-soft amacm-page">
        <div className="container">
          <Pill icon="fa-solid fa-handshake" center>Engagement</Pill>
          <h2>Ways to work with us</h2>
          <p className="lead">Scoped to catalog size, marketplaces and how much growth work sits alongside operations.</p>
          <div className="amacm-grid">
            {engagements.map((e) => (
              <article className="amacm-card amacm-iconbox-card" key={e.title}>
                <span className="amacm-icon-tile amacm-tile-blue"><i className={e.icon} aria-hidden="true" /></span>
                <h3>{e.title}</h3><p>{e.body}</p>
                <ul className="check-list check-list-blue">{e.items.map((i) => (<li key={i}>{i}</li>))}</ul>
              </article>
            ))}
          </div>
          <p className="amacm-serv-close">Fees depend on catalog, marketplaces and case load, so we quote after the audit rather than publishing a number that fits nobody. <Link href="/contact/">Tell us about the account</Link> and we will scope it plainly.</p>
        </div>
      </section>

      {/* 10. FAQs */}
      <section className="section amacm-page">
        <div className="container">
          <Pill icon="fa-solid fa-circle-question" center>FAQs</Pill>
          <h2>Amazon account management FAQs</h2>
          <p className="lead">Eight questions sellers ask before handing over the keys.</p>
          <FaqAccordion faqs={faqs} rotateIcon />
          <p className="amacm-faq-guide">Comparing shapes of help? See our <Link href="/amazon-virtual-assistant/">Amazon virtual assistant</Link> and <Link href="/amazon-agency/">Amazon agency</Link> pages, or <Link href="/faqs/">the full FAQ page</Link>.</p>
        </div>
      </section>

      {/* 11. Final CTA — inner .container carries the gradient (globals .final-cta-blue .container) */}
      <section className="section final-cta final-cta-blue amacm-page amacm-cta">
        <div className="container">
          <h2>Find out what your account is quietly leaking</h2>
          <p className="lead">Book a strategy call and we will review health, catalog, inventory and cases — then tell you what is urgent, what is merely untidy, and what management should actually cover.</p>
          <div className="btn-row amacm-cta-btns">
            <Link className="btn btn-light" href="/book-a-strategy-call/"><i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a strategy call</Link>
            <Link className="btn" href="/contact/" style={{ background: "transparent", borderColor: "#fff" }}>Contact us <i className="fa-solid fa-arrow-right" aria-hidden="true" /></Link>
          </div>
        </div>
      </section>
    </div>
  );
}

import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Podia Agency | Course, Download & Community Growth",
  description: "Podia agency for creators: storefront, course and community setup, SEO, PPC, CRO and email retention, with honest advice on plans, transaction fees and platform fit.",
  alternates: { canonical: "https://dazzlecommerce.com/podia-agency/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/podia-agency/",
    siteName: "Dazzle Commerce",
    title: "Podia Agency | Course, Download & Community Growth",
    description: "Podia agency for creators: storefront, course and community setup, SEO, PPC, CRO and email retention, with honest advice on plans, transaction fees and platform fit.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Podia Agency | Course, Download & Community Growth",
    description: "Podia agency for creators: storefront, course and community setup, SEO, PPC, CRO and email retention, with honest advice on plans, transaction fees and platform fit.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "How much does Podia cost?",
    "a": "Podia has tiered plans, and depending on the tier there may be transaction fees on sales as well as payment processing costs. The cheapest plan is not always the cheapest total — at higher volume, fees can outweigh the saving, while higher tiers bundle more of the business into one subscription. We model total cost at your expected volume and tell you plainly which tier, or which platform, serves you better."
  },
  {
    "q": "Is Podia right for selling physical products or a general store?",
    "a": "Generally no, and we will say so up front. Podia is built for digital offers — courses, downloads, webinars, coaching and community. Physical merchandise, complex inventory and a broad retail catalog belong on a proper storefront platform, possibly alongside Podia for the digital side. Forcing retail into Podia creates workarounds you will pay for later."
  },
  {
    "q": "Podia or Kajabi or Teachable?",
    "a": "Usually the decision turns on simplicity versus depth. Podia is the calm all-rounder for courses, downloads, email and community. Kajabi bundles more — funnels, advanced marketing, a fuller website — at a premium price. Teachable is the focused course platform with a trusted checkout. We recommend based on your offers, list size and team, not on which generates more billable setup work."
  },
  {
    "q": "Does Podia handle payments and taxes?",
    "a": "Podia connects to major payment processors, and tax handling depends on your setup, products and where your customers are. Exact terms vary, so we review the current options with your accountant before launch rather than assuming the default is right for you."
  },
  {
    "q": "How long does a Podia setup take?",
    "a": "Days to weeks depending on scope — storefront design, products, pages, email sequences, payment configuration and migrating existing customers or content. Timelines compress when the offers already exist and expand when positioning has to be worked out first. We scope in phases so selling starts on a solid core."
  },
  {
    "q": "Can you take over a Podia storefront someone else built?",
    "a": "Yes. Onboarding starts with a documented audit: products, pages, plan and fee position, email automation, community health and tracking. You keep that document whether or not we continue together, and it tells us both what we actually inherited."
  },
  {
    "q": "Can you migrate us to or from Podia?",
    "a": "Both directions. Migrations are scoped as projects with content and customer data checks, URL mapping and redirects, email list hygiene, payment plan implications and a communication plan for existing customers. Some things, such as stored payment details, never migrate between platforms, and we flag those limits before anything moves."
  },
  {
    "q": "Who owns the storefront, the customers and the data?",
    "a": "You do — the Podia account, the domain, the customer list, the ad accounts and the content, subject to Podia's terms. We work under our own logins. If we part ways, our access is removed and everything stays with you, documented."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-graduation-cap",
    "value": "Courses",
    "label": "Downloads & webinars"
  },
  {
    "icon": "fa-solid fa-users",
    "value": "Community",
    "label": "Coaching built in"
  },
  {
    "icon": "fa-solid fa-envelope",
    "value": "Email",
    "label": "Sequences & broadcasts"
  },
  {
    "icon": "fa-solid fa-store",
    "value": "Storefront",
    "label": "One calm checkout"
  }
];

const heroChecks = [
  "Plan and fee costs scoped honestly — Podia's tiers and any transaction fees weighed against your sales volume",
  "Storefront, products and email built as one system, not downloads uploaded and left to sell themselves",
  "Reporting by product, cohort and traffic source, so pricing decisions rest on numbers rather than enthusiasm"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-sack-dollar",
    "title": "Fees on the wrong plan",
    "body": "An entry plan kept long after sales volume made its transaction fees more expensive than upgrading."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Products, not offers",
    "body": "Courses and downloads listed with no clear outcome, pricing logic or reason to buy now rather than someday."
  },
  {
    "icon": "fa-solid fa-pen-ruler",
    "title": "Thin product pages",
    "body": "Pages that describe the files instead of the result, leaving buyers to guess who it is for and why it is worth it."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Invisible in search",
    "body": "Storefront and blog pages with no keyword strategy, so discovery depends entirely on social media."
  },
  {
    "icon": "fa-solid fa-envelope-open-text",
    "title": "Email underused",
    "body": "Broadcasts sent when there is something to sell, with welcome and nurture sequences never built."
  },
  {
    "icon": "fa-solid fa-users",
    "title": "Community gone quiet",
    "body": "A community launched with good intentions and no rhythm, so members drift and renewals suffer."
  },
  {
    "icon": "fa-solid fa-video",
    "title": "Webinars without a path",
    "body": "Live sessions run as one-offs, with no replay funnel or follow-up turning attendees into buyers."
  },
  {
    "icon": "fa-solid fa-cart-arrow-down",
    "title": "Checkout hesitation",
    "body": "Pricing, guarantees and what is included presented unclearly, losing buyers at the final step."
  },
  {
    "icon": "fa-solid fa-rotate-right",
    "title": "Launches, then silence",
    "body": "Revenue spikes when you promote and flatlines between, with no evergreen path or backend offer."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Vanity metrics",
    "body": "Subscriber counts reported proudly while revenue per subscriber, refunds and completion go unmeasured."
  },
  {
    "icon": "fa-solid fa-globe",
    "title": "Still on a Podia subdomain",
    "body": "Trading on a free subdomain with no custom domain, weakening trust and every link that points at the storefront."
  },
  {
    "icon": "fa-solid fa-users-slash",
    "title": "Split vendors",
    "body": "A designer, a copywriter and an ads freelancer each owning a slice and nobody owning sales end to end."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Podia Management",
    "href": "/ecommerce-management/",
    "body": "Day-to-day storefront, product, community and campaign management on a documented weekly rhythm."
  },
  {
    "num": "02",
    "icon": "fa-solid fa-bullhorn",
    "title": "Podia Marketing",
    "href": "/ecommerce-marketing/",
    "body": "Integrated acquisition across search, paid, social, email and content, planned per product and launch."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Podia SEO",
    "href": "/ecommerce-seo/",
    "body": "Technical, product-page and content optimization so discovery does not depend on social media alone."
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Podia PPC & Paid Advertising",
    "href": "/ecommerce-ppc/",
    "body": "Google, Meta and YouTube advertising into pages that are measured before budget scales."
  },
  {
    "num": "05",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Podia CRO",
    "href": "/conversion-rate-optimization/",
    "body": "Product page, pricing and checkout optimization, tested rather than assumed."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-envelope-open-text",
    "title": "Podia Email & Retention",
    "href": "/email-retention-marketing/",
    "body": "Welcome, nurture, launch and win-back sequences that make the second purchase cheaper than the first."
  },
  {
    "num": "07",
    "icon": "fa-solid fa-code",
    "title": "Podia Development",
    "href": "/ecommerce-development/",
    "body": "Storefront setup, page building and integrations within what Podia allows — and honest workarounds where it does not."
  },
  {
    "num": "08",
    "icon": "fa-solid fa-camera",
    "title": "Podia Creative & Content",
    "href": "/ecommerce-creative-content/",
    "body": "Course, download and campaign content that sells the outcome, not the file list."
  }
];

type OpsCard = { icon: string; title: string; img: string; alt: string; items: string[] };

const opsCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-box-open",
    "title": "Products & Courses",
    "img": "/images/ecommerce-creative-content-short-form-videos.webp",
    "alt": "A phone on a tripod filming waves on a beach",
    "items": [
      "Courses, downloads and webinars kept current",
      "Product pages, pricing and bundles checked before campaigns",
      "Coaching and community access rules maintained",
      "Buyer experience and completion friction reviewed"
    ]
  },
  {
    "icon": "fa-solid fa-sliders",
    "title": "Storefront & Pages",
    "img": "/images/ecommerce-web-design-design-system.webp",
    "alt": "Laptop and phone showing a design system with colour and component styles",
    "items": [
      "Storefront pages, navigation and blog kept current",
      "Landing pages and opt-ins monitored",
      "Coupons, payment plans and launch windows managed"
    ]
  },
  {
    "icon": "fa-solid fa-users",
    "title": "Community & Support",
    "img": "/images/about-why-choose.webp",
    "alt": "eCommerce specialists reviewing store performance data with a client",
    "items": [
      "Community prompts, events and moderation rhythm",
      "Customer questions and support themes tracked",
      "Renewals, failed payments and churn signals reviewed"
    ]
  },
  {
    "icon": "fa-solid fa-chart-column",
    "title": "Reporting",
    "img": "/images/our-technology-stack-data-viz.webp",
    "alt": "Screen showing eCommerce performance data visualisation",
    "items": [
      "Revenue by product, cohort and source with period comparison",
      "Conversion rate, refund rate and repeat rate",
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
    "img": "/images/fsh-acquisition.webp",
    "alt": "Creator filming a fashion video on a camera",
    "body": "Qualified sessions from search, social, podcast and paid media, landing on product pages written for the problem your buyer is trying to solve."
  },
  {
    "labels": [
      "CRO",
      "UX",
      "Product pages"
    ],
    "title": "Conversion",
    "img": "/images/conversion-rate-optimization-hero.webp",
    "alt": "Online checkout screen showing payment details and cart",
    "body": "More of that traffic buying, from research-led work on product pages, pricing presentation and a checkout that answers objections early."
  },
  {
    "labels": [
      "Email",
      "Community",
      "Retention"
    ],
    "title": "Repeat Revenue",
    "img": "/images/tlv-hero.webp",
    "alt": "Returning customer shopping online at home, the repeat purchase a retention curve is built from",
    "body": "Renewals, bundles and second products won from customers you already have, without paying for the click again — which is what makes the plan maths work."
  }
];

const buildItemsA = [
  "Podia setup — plan choice, custom domain and phased launch planning",
  "Storefront and landing page building within the design system",
  "Course, download, webinar and coaching product configuration",
  "Migrations from other creator platforms, with customer and content checks",
  "Offer and pricing architecture — bundles, payment plans and upsells"
];

const buildItemsB = [
  "Email sequences, broadcasts and automations built as one system",
  "Payment setup and tax configuration reviewed with your accountant",
  "Community structure, plans and moderation rhythm",
  "Tracking, attribution and launch measurement",
  "Honest advice on when Podia is too simple and a fuller platform fits better"
];

const journeyLabels = [
  "Content",
  "Opt-in",
  "Product page",
  "Checkout",
  "Course",
  "Community"
];

const conversionCards: { title: string; items: string[] }[] = [
  {
    "title": "Discovery",
    "items": [
      "Content and search pages matched to buyer intent",
      "Opt-in offers worth an email address",
      "Product page message matched to the traffic source"
    ]
  },
  {
    "title": "Offer",
    "items": [
      "Product page structure and outcome-led copy",
      "Pricing, payment plans and guarantee presentation",
      "Proof — testimonials, results and contents clarity"
    ]
  },
  {
    "title": "Mobile & Checkout",
    "items": [
      "Mobile UX for social and podcast traffic",
      "Checkout fields and payment options kept simple",
      "Bundles and upsells that do not interrupt the flow"
    ]
  },
  {
    "title": "Follow-up & Testing",
    "items": [
      "Abandoned checkout and nurture sequences",
      "A/B testing with a stated hypothesis and a stop rule",
      "Launch debriefs documented so the next one starts smarter"
    ]
  }
];

type StackCard = { icon: string; title: string; items: string[] };

const stackCards: StackCard[] = [
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Marketing",
    "items": [
      "Email sequences and broadcasts",
      "Webinars and live events",
      "Affiliates and referrals"
    ]
  },
  {
    "icon": "fa-solid fa-chart-simple",
    "title": "Analytics",
    "items": [
      "Tracking and conversion events",
      "Reporting and dashboards",
      "Attribution and post-purchase surveys"
    ]
  },
  {
    "icon": "fa-solid fa-truck-fast",
    "title": "Operations",
    "items": [
      "Payments and failed-payment recovery",
      "Tax and accounting connections",
      "Customer support and helpdesk"
    ]
  },
  {
    "icon": "fa-solid fa-headset",
    "title": "Customer Experience",
    "items": [
      "Community and coaching tools",
      "Certificates and assessments",
      "Video hosting and captions"
    ]
  },
  {
    "icon": "fa-solid fa-database",
    "title": "Business Systems",
    "items": [
      "CRM and contact management",
      "Automation and integrations",
      "Accounting and reconciliation"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Storefront, products, pages, email, SEO, paid media, CRO and retention, plus plan and fee costs. You keep the document either way."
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
    "body": "Weekly delivery against a shared board, with launch calendars agreed in advance so campaigns never collide with delivery."
  },
  {
    "num": "05",
    "title": "Measure & Optimize",
    "body": "Monthly reporting on revenue by product, page conversion, refund rate and repeat rate, plus what we learned and what changes."
  },
  {
    "num": "06",
    "title": "Scale",
    "body": "Budget into what proved out, cut what did not, and add products, cohorts or channels once the operation can carry them."
  }
];

const fitRows: { goal: string; fit: string }[] = [
  {
    "goal": "Launch on Podia",
    "fit": "Setup support — plan and domain choice, storefront, first product and page, launch checklist and monitoring."
  },
  {
    "goal": "Sell a new course or download",
    "fit": "Offer and page build — pricing, email sequence and launch plan configured from day one."
  },
  {
    "goal": "Grow organic sales",
    "fit": "Podia SEO — technical foundation, product-page and content optimization in every topic you teach."
  },
  {
    "goal": "Generate sales quickly",
    "fit": "PPC & paid social — page measurement first, then Google, Meta and YouTube structured for margin."
  },
  {
    "goal": "Improve conversion rate",
    "fit": "Podia CRO — research, prioritised hypotheses and testing across product page, pricing and checkout."
  },
  {
    "goal": "Increase repeat purchases",
    "fit": "Email & retention — lifecycle flows, community rhythm and backend offers for existing customers."
  },
  {
    "goal": "Fix fees and follow-up",
    "fit": "Plan and systems clean-up — fee audit, email automation and sequences rebuilt properly."
  },
  {
    "goal": "Scale an established operation",
    "fit": "Integrated growth strategy — every product, funnel and channel running on one plan, one forecast and one owner."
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
  "We are not a web shop that also does downloads. Every client sells online, so the pattern library is specific to commerce and creator revenue.",
  "On Podia these three are inseparable. Here they sit in one team, so the page fix and the campaign change happen in the same week.",
  "If Podia is the wrong fit for your offers or ambitions, we will say so and recommend the fuller platform instead of selling the bigger programme.",
  "We report contribution after ad spend, refunds, fees and platform costs — not just launch revenue. Less flattering, more useful.",
  "One agreed measurement setup, so analytics, Podia and the ad platforms are reconciled before anyone argues about performance.",
  "Specialists per discipline rather than generalists spread thin, coordinated by one account lead who owns the number.",
  "Changes are checked against live launches and community events. No sequences edited mid-launch on a Friday afternoon.",
  "You own the storefront, the customers and the data. Reporting shows what we did, what it cost and what moved — including failures."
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
    "name": "Clay & Kiln Studio",
    "sub": "Podia — pottery courses and downloads",
    "img": "/images/etsy-hero.webp",
    "alt": "Hands shaping clay on a pottery wheel in a maker workshop",
    "challenge": "A pottery teacher selling workshop places in person and a handful of downloads online, with product pages that described files rather than skills.",
    "services": "Podia management, product page CRO and email & retention.",
    "strategy": "Rebuild products as clear offers with outcomes, add a beginner bundle, and build email follow-up from free tutorials.",
    "execution": "Storefront rebuild, product page rewrite, bundle pricing, welcome sequence and community rhythm.",
    "result": "Downloads and courses selling between workshops, with the community keeping students practising and renewing.",
    "metrics": [
      {
        "value": "Bundles",
        "label": "Beginner path live"
      },
      {
        "value": "Email",
        "label": "Sequences working"
      },
      {
        "value": "Community",
        "label": "Weekly rhythm"
      }
    ]
  },
  {
    "name": "Aurelia Movement",
    "sub": "Podia — coaching and community",
    "img": "/images/ecommerce-creative-content-aurelia-studio.webp",
    "alt": "Model in striped trousers and a white top against a teal wall",
    "challenge": "A movement coach with a loyal social following, a free subdomain, and coaching sold through direct messages.",
    "services": "Setup, funnels and paid social testing.",
    "strategy": "Custom domain, a proper coaching offer with application-free checkout, and an evergreen path from free content.",
    "execution": "Storefront design, offer and pricing build, opt-in and nurture sequence, measured paid test with a stop rule.",
    "result": "Coaching places filling from the email list rather than the inbox, with paid spend scaled only where it proved out.",
    "metrics": [
      {
        "value": "Domain",
        "label": "Custom, owned"
      },
      {
        "value": "Coaching",
        "label": "Sold properly"
      },
      {
        "value": "Paid",
        "label": "Tested, not guessed"
      }
    ]
  },
  {
    "name": "Bench & Burr",
    "sub": "Podia — jewellery downloads, plan clean-up",
    "img": "/images/jwl-merchandising.webp",
    "alt": "A jeweller working on a piece at a workbench",
    "challenge": "Steady download sales on an entry plan whose transaction fees had quietly become the largest platform cost, plus duplicate email tools.",
    "services": "Plan audit, integrations and management.",
    "strategy": "Model total platform cost at current and expected volume, right-size the plan, and consolidate email into Podia.",
    "execution": "Fee audit, plan change, email migration, automation rebuild and a documented weekly operating rhythm.",
    "result": "Lower total platform cost at higher sales volume, with a simpler stack for a one-person business.",
    "metrics": [
      {
        "value": "Fees",
        "label": "Audited honestly"
      },
      {
        "value": "Plan",
        "label": "Right-sized"
      },
      {
        "value": "Stack",
        "label": "Consolidated"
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
    <div className="pod-card-head">
      <span className="pod-tile pod-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

export default function PodiaAgencyPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero pod-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Podia Agency</Pill>
              <h1>A Podia Agency for Creators Who Want Simple, Done Properly</h1>
              <p className="lead">Setup, management, marketing and creative for Podia — courses, digital downloads, webinars, coaching and community from one calm storefront. We build the offers, pages and email follow-up around your work, and we are honest about where Podia's simplicity helps and where it limits you.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row pod-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Podia audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="pod-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/portfolio-hero.webp"
                  alt="Desk at night with a laptop and lamp overlooking city lights"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="pod-hero-stats">
                {heroStats.map((s) => (
                  <div className="pod-hero-stat" key={s.label}>
                    <span className="pod-hero-stat-icon">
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
      <section className="section pod-page">
        <div className="container">
          <div className="pod-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Podia challenges we solve</h2>
            <p className="lead">Podia's appeal is that it stays out of your way — courses, downloads, community and email without a dozen subscriptions. Most of what goes wrong is that simplicity being mistaken for a strategy: products listed, pages thin, follow-up missing.</p>
          </div>
          <div className="pod-prob-grid">
            {problems.map((p) => (
              <article className="pod-prob-card" key={p.title}>
                <span className="pod-tile pod-tile-orange pod-tile-lg">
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
      <section className="section section-soft pod-page">
        <div className="container">
          <div className="pod-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Podia services</h2>
            <p className="lead">Eight services across the whole operation. Each links to the specialist page where the method lives — this page is about how they behave on Podia specifically.</p>
          </div>
          <div className="pod-services-grid">
            {services.map((s) => (
              <article className="pod-service-card" key={s.num}>
                <p className="pod-service-num">{s.num}</p>
                <CardHead icon={s.icon} title={s.title} href={s.href} />
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="pod-closing">
            Not sure where the money is leaking? A{" "}
            <Link href="/contact/">Podia audit</Link> covers all eight plus your products, storefront and plan costs.
            Package detail is on the <Link href="/pricing/">pricing page</Link>.
          </p>
        </div>
      </section>

      {/* 4. Operations — Store Management */}
      <section className="section section-soft pod-page">
        <div className="container">
          <div className="pod-head">
            <Pill icon="fa-solid fa-compass" center>
              Operations
            </Pill>
            <h2>Podia storefront management</h2>
            <p className="lead">Everything that has to happen every week, across products, community and campaigns, whether or not anyone has time for it. Documented, scheduled and visible to you on a shared board.</p>
          </div>
          <div className="pod-ops-grid">
            {opsCards.map((c) => (
              <article className="pod-ops-card" key={c.title}>
                <Image
                  className="pod-card-img"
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
          <p className="pod-closing">
            Same operating model as our{" "}
            <Link href="/ecommerce-management/">eCommerce management</Link> service, tuned to the way Podia products, community, email and checkout actually behave.
          </p>
        </div>
      </section>

      {/* 5. Growth Model */}
      <section className="section pod-page">
        <div className="container">
          <div className="pod-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center>
              Growth Model
            </Pill>
            <h2>Podia marketing &amp; growth</h2>
            <p className="lead">Three lanes, three outcomes. On Podia the first lane has a head start many creators waste: email and community already live beside the checkout, so follow-up does not need another platform.</p>
          </div>
          <div className="pod-lanes-grid">
            {lanes.map((lane) => (
              <article className="pod-lane-card" key={lane.title}>
                <Image
                  className="pod-lane-img"
                  src={lane.img}
                  alt={lane.alt}
                  width={960}
                  height={640}
                />
                <div className="pod-lane-labels">
                  {lane.labels.map((label, i) => (
                    <span key={label} className="pod-lane-label-item">
                      <h4 className="pod-lane-chip">{label}</h4>
                      {i < lane.labels.length - 1 ? (
                        <i
                          className="fa-solid fa-arrow-right pod-lane-arrow"
                          aria-hidden="true"
                        />
                      ) : null}
                    </span>
                  ))}
                </div>
                <i className="fa-solid fa-arrow-down pod-lane-down" aria-hidden="true" />
                <h3>{lane.title}</h3>
                <p>{lane.body}</p>
              </article>
            ))}
          </div>
          <p className="pod-closing">
            Detail on each lane lives on{" "}
            <Link href="/ecommerce-marketing/">eCommerce marketing</Link>,{" "}
            <Link href="/conversion-rate-optimization/">CRO</Link> and{" "}
            <Link href="/email-retention-marketing/">email &amp; retention</Link>.
          </p>
        </div>
      </section>

      {/* 6. Build — Development */}
      <section className="section section-soft pod-page">
        <div className="container">
          <div className="pod-head">
            <Pill icon="fa-solid fa-code" center>
              Build
            </Pill>
            <h2>Podia setup &amp; technology</h2>
            <p className="lead">Podia is a hosted creator platform, so the work is offer architecture, storefront and page building, email automation and integrations — planned around the business, not around features.</p>
          </div>
          <Image
            className="pod-build-img"
            src="/images/ecommerce-development-hero.webp"
            alt="Developer editing code on a laptop screen"
            width={1920}
            height={960}
          />
          <p className="pod-build-intro">Ten areas we work in on Podia. Offer structure and email automation are where most engagements start, because they are usually where revenue quietly leaks.</p>
          <div className="pod-build-grid">
            <CheckList items={buildItemsA} />
            <CheckList items={buildItemsB} />
          </div>
          <p className="pod-closing">
            The full engineering process, stack and QA approach sits on our{" "}
            <Link href="/ecommerce-development/">eCommerce development &amp; technology</Link>{" "}
            page.
          </p>
        </div>
      </section>

      {/* 7. Conversion — CRO & Customer Experience */}
      <section className="section pod-page pod-navy">
        <div className="container">
          <div className="pod-head">
            <Pill icon="fa-solid fa-user-group" center tone="dark">
              Conversion
            </Pill>
            <h2>Podia CRO &amp; customer experience</h2>
            <p className="lead">Every step leaks, and for a creator business it leaks in the gap between free content and a paid product. We measure which step leaks most before changing anything.</p>
          </div>
          <div className="pod-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="pod-journey-item">
                <h4 className="pod-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i
                    className="fa-solid fa-arrow-right pod-journey-arrow"
                    aria-hidden="true"
                  />
                ) : null}
              </span>
            ))}
          </div>
          <div className="pod-conv-grid">
            {conversionCards.map((c) => (
              <article className="pod-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list pod-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="pod-closing pod-closing-navy">
            Podia product pages and checkout are configurable enough to help or to hurt. We change them against evidence, using the method on the{" "}
            <Link href="/conversion-rate-optimization/">CRO page</Link>.
          </p>
        </div>
      </section>

      {/* 8. Stack — Apps & Integrations */}
      <section className="section pod-page">
        <div className="container">
          <div className="pod-head">
            <Pill icon="fa-solid fa-screwdriver-wrench" center>
              Stack
            </Pill>
            <h2>Podia integrations &amp; tools</h2>
            <p className="lead">We are vendor-neutral. The right stack is the smallest one that does the job — Podia already replaces several tools, and every extra subscription has to earn its place.</p>
          </div>
          <div className="pod-stack-grid">
            {stackCards.map((c) => (
              <article className="pod-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="pod-closing">Every engagement starts with a tools and subscriptions audit. Across recent Podia businesses we have taken on, consolidation typically removes duplicate email, landing page and hosting tools with no loss of function.</p>
        </div>
      </section>

      {/* 9. How It Works — Process */}
      <section className="section section-soft pod-page">
        <div className="container">
          <div className="pod-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Podia growth process</h2>
            <p className="lead">Six steps. On Podia the audit has to cover offers, pages and email as well as traffic, because a weak sequence can cap a whole launch's conversion rate.</p>
          </div>
          <div className="pod-steps-grid">
            {steps.map((s) => (
              <article className="pod-step-card" key={s.num}>
                <p className="pod-step-num">{s.num}</p>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="pod-closing">The audit covers offers, pages, email, SEO, paid media and retention together. On Podia the constraint is as often follow-up as it is traffic.</p>
        </div>
      </section>

      {/* 10. Fit — Services by Business Goal */}
      <section className="section pod-page">
        <div className="container">
          <div className="pod-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Fit
            </Pill>
            <h2>Podia services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most creators need two of these, not all eight.</p>
          </div>
          <div className="pod-compare-head">
            <h4>Your goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div
              className={`pod-compare-row${i % 2 === 1 ? " pod-compare-row-alt" : ""}`}
              key={r.goal}
            >
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 11. Why Us */}
      <section className="section section-soft pod-page">
        <div className="container">
          <div className="pod-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us as your Podia agency</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="pod-why-grid">
            {whyUs.map((w, i) => (
              <article className="pod-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{whyUsBodies[i]}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 12. Proof — Results / Case Studies */}
      <section className="section pod-page">
        <div className="container">
          <div className="pod-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Podia results &amp; case studies</h2>
            <p className="lead">Three Podia engagements with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="pod-case-grid">
            {cases.map((c) => (
              <article className="pod-case-card" key={c.name}>
                <Image
                  className="pod-case-img"
                  src={c.img}
                  alt={c.alt}
                  width={960}
                  height={640}
                />
                <h3>{c.name}</h3>
                <p className="pod-case-sub">{c.sub}</p>
                <div>
                  <p className="pod-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="pod-case-label">SERVICES USED</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="pod-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="pod-case-label">EXECUTION</p>
                  <p>{c.execution}</p>
                </div>
                <div>
                  <p className="pod-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="pod-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="pod-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row pod-case-btns">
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
      <section className="section pod-page">
        <div className="container">
          <div className="pod-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Podia FAQs</h2>
            <p className="lead">
              Eight questions that come up in most Podia conversations. More on{" "}
              <Link href="/faqs/">our full FAQ page</Link>.
            </p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 14. Final CTA */}
      <section className="section pod-page final-cta-blue pod-cta">
        <div className="container">
          <h2>Find out what your Podia storefront is costing you</h2>
          <p className="lead">Book a Podia audit. We will review your products, storefront, email, community, plan and fee position, SEO, paid media, conversion and retention, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row pod-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Podia audit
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

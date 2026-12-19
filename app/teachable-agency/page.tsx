import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Teachable Agency | Online Course Setup, SEO & Growth",
  description: "Teachable agency for course creators and educators: school setup, sales pages, SEO, PPC, CRO and email retention, with honest advice on plans, transaction fees and fit.",
  alternates: { canonical: "https://dazzlecommerce.com/teachable-agency/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/teachable-agency/",
    siteName: "Dazzle Commerce",
    title: "Teachable Agency | Online Course Setup, SEO & Growth",
    description: "Teachable agency for course creators and educators: school setup, sales pages, SEO, PPC, CRO and email retention, with honest advice on plans, transaction fees and fit.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Teachable Agency | Online Course Setup, SEO & Growth",
    description: "Teachable agency for course creators and educators: school setup, sales pages, SEO, PPC, CRO and email retention, with honest advice on plans, transaction fees and fit.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "How much does Teachable cost?",
    "a": "Teachable has tiered plans, and depending on the tier there may be transaction fees on sales as well as payment processing costs. The cheapest plan is not always the cheapest total — at higher volume, fees can outweigh the saving. There is no honest headline number for your case. We model total cost at your expected volume and tell you plainly which tier, or which platform, serves you better."
  },
  {
    "q": "Is Teachable right for selling physical products or a general store?",
    "a": "Generally no, and we will say so up front. Teachable is built for courses, coaching and digital downloads. Physical merchandise, complex inventory and a broad retail catalog belong on a proper storefront platform, possibly alongside Teachable for the teaching side. Forcing retail into a school creates workarounds you will pay for later."
  },
  {
    "q": "Teachable or Kajabi or Podia?",
    "a": "Usually the decision turns on how much you want in one place. Teachable is a focused course platform with a trusted checkout. Kajabi bundles website, email, funnels and community at a premium price. Podia is a leaner all-rounder for courses, downloads and community. We recommend based on your offers, list size and team — not on which generates more billable setup work."
  },
  {
    "q": "Does Teachable handle payments and taxes?",
    "a": "Teachable offers built-in payment options as well as connections to external processors, and tax handling depends on the payment method and your situation. Exact terms vary, so we review the current options with your accountant before launch rather than assuming the default is right for you."
  },
  {
    "q": "How long does a Teachable setup take?",
    "a": "Days to weeks depending on scope — school design, course structure, sales pages, checkout, email integration and migrating existing students or content. Timelines compress when the curriculum already exists and expand when positioning has to be worked out first. We scope in phases so enrolment starts on a solid core."
  },
  {
    "q": "Can you take over a Teachable school someone else built?",
    "a": "Yes. Onboarding starts with a documented audit: courses, sales pages, plan and fee position, email integration, affiliates and tracking. You keep that document whether or not we continue together, and it tells us both what we actually inherited."
  },
  {
    "q": "Can you migrate us to or from Teachable?",
    "a": "Both directions. Migrations are scoped as projects with content and student data checks, URL mapping and redirects, email list hygiene, payment plan implications and a communication plan for existing students. Some things, such as stored payment details, never migrate between platforms, and we flag those limits before anything moves."
  },
  {
    "q": "Who owns the school, the students and the data?",
    "a": "You do — the Teachable account, the domain, the student list, the ad accounts and the content, subject to Teachable's terms. We work under our own logins. If we part ways, our access is removed and everything stays with you, documented."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-graduation-cap",
    "value": "Courses",
    "label": "Coaching & downloads"
  },
  {
    "icon": "fa-solid fa-list-check",
    "value": "Curriculum",
    "label": "Quizzes & certificates"
  },
  {
    "icon": "fa-solid fa-credit-card",
    "value": "Checkout",
    "label": "Payments built in"
  },
  {
    "icon": "fa-solid fa-users",
    "value": "Students",
    "label": "Affiliates & bundles"
  }
];

const heroChecks = [
  "Plan and fee costs scoped honestly — Teachable's tiers and any transaction fees weighed against your sales volume",
  "Curriculum, sales pages and checkout built as one student journey, not lessons uploaded and left to sell themselves",
  "Reporting by course, cohort and traffic source, so pricing and launch decisions rest on numbers"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-sack-dollar",
    "title": "Fees on the wrong plan",
    "body": "An entry plan kept long after sales volume made its transaction fees more expensive than upgrading."
  },
  {
    "icon": "fa-solid fa-graduation-cap",
    "title": "A curriculum, not an offer",
    "body": "Lessons organised for the teacher rather than the outcome, with no clear promise, pricing logic or reason to enrol now."
  },
  {
    "icon": "fa-solid fa-pen-ruler",
    "title": "Sales pages that list lessons",
    "body": "Pages that recite the syllabus instead of answering who it is for, what changes, and why it is worth the price."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Invisible in search",
    "body": "Course pages with thin copy and no content strategy, so discovery depends entirely on social media and launches."
  },
  {
    "icon": "fa-solid fa-envelope-open-text",
    "title": "No follow-up system",
    "body": "Student emails limited to receipts, with nurture, completion and win-back sequences living nowhere at all."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Completion nobody measures",
    "body": "Enrolments celebrated while completion rates, refunds and student outcomes go unexamined."
  },
  {
    "icon": "fa-solid fa-cart-arrow-down",
    "title": "Checkout hesitation",
    "body": "Pricing, guarantees and payment options presented unclearly, losing students at the final step."
  },
  {
    "icon": "fa-solid fa-rotate-right",
    "title": "Launches, then silence",
    "body": "Revenue spikes when you promote and flatlines between, with no evergreen path or backend offer."
  },
  {
    "icon": "fa-solid fa-users",
    "title": "Affiliates unmanaged",
    "body": "An affiliate programme switched on with no assets, no communication and no quality control."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "A store forced into a school",
    "body": "Physical products and complex bundles squeezed into a course platform that was never built for retail."
  },
  {
    "icon": "fa-solid fa-globe",
    "title": "Still on a Teachable subdomain",
    "body": "Trading on a free subdomain with no custom domain, weakening trust and every link that points at the school."
  },
  {
    "icon": "fa-solid fa-users-slash",
    "title": "Split vendors",
    "body": "A designer, a copywriter and an ads freelancer each owning a slice and nobody owning enrolment end to end."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Teachable Management",
    "href": "/ecommerce-management/",
    "body": "Day-to-day school, course, student and campaign management on a documented weekly rhythm."
  },
  {
    "num": "02",
    "icon": "fa-solid fa-bullhorn",
    "title": "Teachable Marketing",
    "href": "/ecommerce-marketing/",
    "body": "Integrated acquisition across search, paid, social, email and content, planned per course and cohort."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Teachable SEO",
    "href": "/ecommerce-seo/",
    "body": "Technical, course-page and content optimization so discovery does not depend on launches alone."
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Teachable PPC & Paid Advertising",
    "href": "/ecommerce-ppc/",
    "body": "Google, Meta and YouTube advertising into sales pages that are measured before budget scales."
  },
  {
    "num": "05",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Teachable CRO",
    "href": "/conversion-rate-optimization/",
    "body": "Sales page, pricing and checkout optimization, tested rather than assumed."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-envelope-open-text",
    "title": "Teachable Email & Retention",
    "href": "/email-retention-marketing/",
    "body": "Welcome, nurture, completion and win-back email that makes the second course cheaper to sell than the first."
  },
  {
    "num": "07",
    "icon": "fa-solid fa-code",
    "title": "Teachable Development",
    "href": "/ecommerce-development/",
    "body": "School setup, theme customization and integrations within what Teachable allows — and honest workarounds where it does not."
  },
  {
    "num": "08",
    "icon": "fa-solid fa-camera",
    "title": "Teachable Creative & Content",
    "href": "/ecommerce-creative-content/",
    "body": "Course, sales-page and campaign content that sells the outcome, not the lesson list."
  }
];

type OpsCard = { icon: string; title: string; img: string; alt: string; items: string[] };

const opsCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-graduation-cap",
    "title": "Courses & Curriculum",
    "img": "/images/ecommerce-creative-content-ad-banners.webp",
    "alt": "A hand holding a stylus over an open illustrated book beside a drawing tablet",
    "items": [
      "Lessons, quizzes and downloads kept current",
      "Course structure and drip schedules reviewed",
      "Certificates and completion rules maintained",
      "Student experience and drop-off points checked"
    ]
  },
  {
    "icon": "fa-solid fa-sliders",
    "title": "School & Sales Pages",
    "img": "/images/ecommerce-web-design-product-template.webp",
    "alt": "Laptop showing a canvas backpack product page beside a notebook",
    "items": [
      "Sales pages, pricing and bundles monitored",
      "School homepage and navigation kept current",
      "Coupons, payment plans and enrolment windows managed"
    ]
  },
  {
    "icon": "fa-solid fa-users",
    "title": "Students & Affiliates",
    "img": "/images/ecommerce-creative-content-cadence-audio.webp",
    "alt": "White wired earbuds with coiled cable on a plain background",
    "items": [
      "Student questions and support themes tracked",
      "Affiliate assets, payouts and quality reviewed",
      "Refunds, failed payments and churn signals checked"
    ]
  },
  {
    "icon": "fa-solid fa-chart-column",
    "title": "Reporting",
    "img": "/images/ecommerce-audit-seo.webp",
    "alt": "Laptop showing search results for a gardening guide on a wooden desk",
    "items": [
      "Revenue by course, cohort and source with period comparison",
      "Conversion rate, refund rate and completion rate",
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
    "img": "/images/artcat-hero.webp",
    "alt": "Laptop showing a search engine results page used to research category page demand",
    "body": "Qualified sessions from search, social, podcast and paid media, landing on sales pages written for the problem your student is trying to solve."
  },
  {
    "labels": [
      "CRO",
      "Sales pages",
      "Checkout"
    ],
    "title": "Conversion",
    "img": "/images/ecommerce-web-design-basket-checkout.webp",
    "alt": "Laptop and phone showing an ecommerce checkout beside a cup of coffee",
    "body": "More of that traffic enrolling, from research-led work on sales page structure, pricing presentation and a checkout that answers objections early."
  },
  {
    "labels": [
      "Email",
      "Completion",
      "Retention"
    ],
    "title": "Repeat Revenue",
    "img": "/images/ret-email.webp",
    "alt": "Hand holding a phone showing an email inbox beside a coffee cup",
    "body": "Second courses, bundles and coaching won from students you already have, without paying for the click again — which is what makes the fee maths work."
  }
];

const buildItemsA = [
  "Teachable setup — plan choice, custom domain and phased launch planning",
  "School design and sales page building within the theme system",
  "Course, coaching and digital download product configuration",
  "Migrations from other course platforms, with student and content checks",
  "Offer and pricing architecture — bundles, payment plans and coupons"
];

const buildItemsB = [
  "Checkout, payment and tax configuration reviewed with your accountant",
  "Email platform integration and sequence building",
  "Affiliate programme setup with assets and quality rules",
  "Tracking, attribution and launch measurement",
  "Honest advice on when Teachable is too narrow and an all-in-one platform fits better"
];

const journeyLabels = [
  "Content",
  "Sales page",
  "Checkout",
  "Enrolment",
  "Lessons",
  "Completion"
];

const conversionCards: { title: string; items: string[] }[] = [
  {
    "title": "Discovery",
    "items": [
      "Content and search pages matched to student intent",
      "Lead magnets worth an email address",
      "Sales page message matched to the traffic source"
    ]
  },
  {
    "title": "Offer",
    "items": [
      "Sales page structure and outcome-led copy",
      "Pricing, payment plans and guarantee presentation",
      "Proof — testimonials, results and curriculum clarity"
    ]
  },
  {
    "title": "Mobile & Checkout",
    "items": [
      "Mobile UX for social and podcast traffic",
      "Checkout fields and payment options kept simple",
      "Bundles and order bumps that do not interrupt the flow"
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
      "Email platform and sequences",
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
      "Student support and helpdesk"
    ]
  },
  {
    "icon": "fa-solid fa-headset",
    "title": "Customer Experience",
    "items": [
      "Community tools where needed",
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
    "body": "School, courses, sales pages, email, SEO, paid media, CRO and retention, plus plan and fee costs. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Identify Growth Opportunities",
    "body": "Everything the audit found, sized by likely revenue impact and effort per course, so sequencing is argued on evidence."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan with a detailed first ninety days, named owners, a measurement framework and the numbers we expect to move."
  },
  {
    "num": "04",
    "title": "Implement",
    "body": "Weekly delivery against a shared board, with launch calendars agreed in advance so campaigns never collide with teaching."
  },
  {
    "num": "05",
    "title": "Measure & Optimize",
    "body": "Monthly reporting on revenue by course, sales page conversion, refund and completion rates, plus what we learned."
  },
  {
    "num": "06",
    "title": "Scale",
    "body": "Budget into what proved out, cut what did not, and add courses, cohorts or channels once the operation can carry them."
  }
];

const fitRows: { goal: string; fit: string }[] = [
  {
    "goal": "Launch on Teachable",
    "fit": "Setup support — plan and domain choice, school, first course and sales page, launch checklist and monitoring."
  },
  {
    "goal": "Sell a new course or cohort",
    "fit": "Offer and sales page build — pricing, email sequence and launch plan configured from day one."
  },
  {
    "goal": "Grow organic enrolments",
    "fit": "Teachable SEO — technical foundation, course-page and content optimization in every topic you teach."
  },
  {
    "goal": "Generate enrolments quickly",
    "fit": "PPC & paid social — sales page measurement first, then Google, Meta and YouTube structured for margin."
  },
  {
    "goal": "Improve conversion rate",
    "fit": "Teachable CRO — research, prioritised hypotheses and testing across sales page, pricing and checkout."
  },
  {
    "goal": "Increase repeat purchases",
    "fit": "Email & retention — lifecycle flows, completion nudges and backend offers for existing students."
  },
  {
    "goal": "Fix fees and follow-up",
    "fit": "Plan and systems clean-up — fee audit, email integration and sequences rebuilt properly."
  },
  {
    "goal": "Scale an established school",
    "fit": "Integrated growth strategy — every course, funnel and channel running on one plan, one forecast and one owner."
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
  "We are not a web shop that also does courses. Every client sells online, so the pattern library is specific to commerce and creator revenue.",
  "On Teachable these three are inseparable. Here they sit in one team, so the sales page fix and the campaign change happen in the same week.",
  "If Teachable is the wrong fit for your offers or budget, we will say so and recommend the fuller platform instead of selling the bigger programme.",
  "We report contribution after ad spend, refunds, fees and platform costs — not just launch revenue. Less flattering, more useful.",
  "One agreed measurement setup, so analytics, Teachable and the ad platforms are reconciled before anyone argues about performance.",
  "Specialists per discipline rather than generalists spread thin, coordinated by one account lead who owns the number.",
  "Changes are checked against live enrolment windows and launch calendars. No sales pages edited mid-launch on a Friday afternoon.",
  "You own the school, the students and the data. Reporting shows what we did, what it cost and what moved — including failures."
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
    "name": "Meridian Skills",
    "sub": "Teachable — professional training",
    "img": "/images/about-story.webp",
    "alt": "The Dazzle Commerce team working through an eCommerce growth plan together",
    "challenge": "A respected training provider whose Teachable school listed lessons like a syllabus, with enrolment dependent on employer referrals.",
    "services": "Teachable management, SEO and sales page CRO.",
    "strategy": "Rebuild course pages around outcomes and job roles, then build search content for the questions buyers actually ask.",
    "execution": "Sales page rewrite, curriculum restructure, content programme and checkout clarity work.",
    "result": "Direct enrolments from search alongside referrals, with sales pages that finally explain the value before the price.",
    "metrics": [
      {
        "value": "Search",
        "label": "Enrolments growing"
      },
      {
        "value": "Pages",
        "label": "Outcome-led"
      },
      {
        "value": "Direct",
        "label": "Beyond referrals"
      }
    ]
  },
  {
    "name": "Atelier Drawing School",
    "sub": "Teachable — creative courses",
    "img": "/images/ecommerce-creative-content-marketplace-listing-images.webp",
    "alt": "A woman drawing on a tablet at a desk lined with bookshelves",
    "challenge": "A talented teacher with a loyal social following, a free subdomain, and courses that sold only when she promoted them personally.",
    "services": "Setup, email & retention and creative & content.",
    "strategy": "Custom domain, an evergreen sales path from free tutorials, and email sequences that sell between launches.",
    "execution": "School redesign, lead magnet and sequence build, bundle pricing and affiliate assets for partner teachers.",
    "result": "Steady enrolments between launches, with the email list doing work social media used to do alone.",
    "metrics": [
      {
        "value": "Domain",
        "label": "Custom, owned"
      },
      {
        "value": "Evergreen",
        "label": "Sales path live"
      },
      {
        "value": "Email",
        "label": "Sequences working"
      }
    ]
  },
  {
    "name": "Cadence Audio Academy",
    "sub": "Teachable — plan and fees clean-up",
    "img": "/images/can-acq-creative.webp",
    "alt": "A creative professional sketching ideas beside a laptop",
    "challenge": "Growing course sales on an entry plan whose transaction fees had quietly become the school's largest platform cost.",
    "services": "Plan audit, integrations and management.",
    "strategy": "Model total platform cost at current and expected volume, right-size the plan, and connect email properly.",
    "execution": "Fee audit, plan change, email integration, automation rebuild and a documented weekly operating rhythm.",
    "result": "Lower total platform cost at higher sales volume, with follow-up sequences finally in place.",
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
        "value": "Students",
        "label": "No disruption"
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
    <div className="tch-card-head">
      <span className="tch-tile tch-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

export default function TeachableAgencyPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero tch-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Teachable Agency</Pill>
              <h1>A Teachable Agency for Educators Who Want Courses That Sell Themselves</h1>
              <p className="lead">Setup, management, marketing and creative for Teachable — online courses, coaching and digital downloads with a checkout students trust. We build the school, sales pages and follow-up around your teaching, and we are honest about where Teachable ends and a fuller platform begins.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row tch-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Teachable audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="tch-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/wix-hero.webp"
                  alt="Wooden desk with a monitor and keyboard in a design workspace"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="tch-hero-stats">
                {heroStats.map((s) => (
                  <div className="tch-hero-stat" key={s.label}>
                    <span className="tch-hero-stat-icon">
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
      <section className="section tch-page">
        <div className="container">
          <div className="tch-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Teachable challenges we solve</h2>
            <p className="lead">Teachable does one job well: hosting and selling courses. Most of what goes wrong is everything around that job — positioning, sales pages, discovery and follow-up — being left to the platform to solve by itself.</p>
          </div>
          <div className="tch-prob-grid">
            {problems.map((p) => (
              <article className="tch-prob-card" key={p.title}>
                <span className="tch-tile tch-tile-orange tch-tile-lg">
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
      <section className="section section-soft tch-page">
        <div className="container">
          <div className="tch-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Teachable services</h2>
            <p className="lead">Eight services across the whole operation. Each links to the specialist page where the method lives — this page is about how they behave on Teachable specifically.</p>
          </div>
          <div className="tch-services-grid">
            {services.map((s) => (
              <article className="tch-service-card" key={s.num}>
                <p className="tch-service-num">{s.num}</p>
                <CardHead icon={s.icon} title={s.title} href={s.href} />
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="tch-closing">
            Not sure where the money is leaking? A{" "}
            <Link href="/contact/">Teachable audit</Link> covers all eight plus your curriculum, sales pages and plan costs.
            Package detail is on the <Link href="/pricing/">pricing page</Link>.
          </p>
        </div>
      </section>

      {/* 4. Operations — Store Management */}
      <section className="section section-soft tch-page">
        <div className="container">
          <div className="tch-head">
            <Pill icon="fa-solid fa-compass" center>
              Operations
            </Pill>
            <h2>Teachable school management</h2>
            <p className="lead">Everything that has to happen every week, across courses, students and campaigns, whether or not anyone has time for it. Documented, scheduled and visible to you on a shared board.</p>
          </div>
          <div className="tch-ops-grid">
            {opsCards.map((c) => (
              <article className="tch-ops-card" key={c.title}>
                <Image
                  className="tch-card-img"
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
          <p className="tch-closing">
            Same operating model as our{" "}
            <Link href="/ecommerce-management/">eCommerce management</Link> service, tuned to the way Teachable courses, checkout, students and affiliates actually behave.
          </p>
        </div>
      </section>

      {/* 5. Growth Model */}
      <section className="section tch-page">
        <div className="container">
          <div className="tch-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center>
              Growth Model
            </Pill>
            <h2>Teachable marketing &amp; growth</h2>
            <p className="lead">Three lanes, three outcomes. On Teachable the first lane needs deliberate building — the platform hosts your school, but discovery, email and community largely live elsewhere, so we connect them properly.</p>
          </div>
          <div className="tch-lanes-grid">
            {lanes.map((lane) => (
              <article className="tch-lane-card" key={lane.title}>
                <Image
                  className="tch-lane-img"
                  src={lane.img}
                  alt={lane.alt}
                  width={960}
                  height={640}
                />
                <div className="tch-lane-labels">
                  {lane.labels.map((label, i) => (
                    <span key={label} className="tch-lane-label-item">
                      <h4 className="tch-lane-chip">{label}</h4>
                      {i < lane.labels.length - 1 ? (
                        <i
                          className="fa-solid fa-arrow-right tch-lane-arrow"
                          aria-hidden="true"
                        />
                      ) : null}
                    </span>
                  ))}
                </div>
                <i className="fa-solid fa-arrow-down tch-lane-down" aria-hidden="true" />
                <h3>{lane.title}</h3>
                <p>{lane.body}</p>
              </article>
            ))}
          </div>
          <p className="tch-closing">
            Detail on each lane lives on{" "}
            <Link href="/ecommerce-marketing/">eCommerce marketing</Link>,{" "}
            <Link href="/conversion-rate-optimization/">CRO</Link> and{" "}
            <Link href="/email-retention-marketing/">email &amp; retention</Link>.
          </p>
        </div>
      </section>

      {/* 6. Build — Development */}
      <section className="section section-soft tch-page">
        <div className="container">
          <div className="tch-head">
            <Pill icon="fa-solid fa-code" center>
              Build
            </Pill>
            <h2>Teachable setup &amp; technology</h2>
            <p className="lead">Teachable is a hosted course platform, so the work is school architecture, sales page building, checkout configuration and connecting email and analytics — planned around the teaching, not around features.</p>
          </div>
          <Image
            className="tch-build-img"
            src="/images/squarespace-hero.webp"
            alt="Two monitors on a wooden desk in a design studio"
            width={1920}
            height={960}
          />
          <p className="tch-build-intro">Ten areas we work in on Teachable. Offer structure and sales pages are where most engagements start, because they are usually where enrolment quietly leaks.</p>
          <div className="tch-build-grid">
            <CheckList items={buildItemsA} />
            <CheckList items={buildItemsB} />
          </div>
          <p className="tch-closing">
            The full engineering process, stack and QA approach sits on our{" "}
            <Link href="/ecommerce-development/">eCommerce development &amp; technology</Link>{" "}
            page.
          </p>
        </div>
      </section>

      {/* 7. Conversion — CRO & Customer Experience */}
      <section className="section tch-page tch-navy">
        <div className="container">
          <div className="tch-head">
            <Pill icon="fa-solid fa-user-group" center tone="dark">
              Conversion
            </Pill>
            <h2>Teachable CRO &amp; customer experience</h2>
            <p className="lead">Every step leaks, and for an educator it leaks in the gap between free content and a paid enrolment. We measure which step leaks most before changing anything.</p>
          </div>
          <div className="tch-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="tch-journey-item">
                <h4 className="tch-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i
                    className="fa-solid fa-arrow-right tch-journey-arrow"
                    aria-hidden="true"
                  />
                ) : null}
              </span>
            ))}
          </div>
          <div className="tch-conv-grid">
            {conversionCards.map((c) => (
              <article className="tch-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list tch-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="tch-closing tch-closing-navy">
            Teachable sales pages and checkout are configurable enough to help or to hurt. We change them against evidence, using the method on the{" "}
            <Link href="/conversion-rate-optimization/">CRO page</Link>.
          </p>
        </div>
      </section>

      {/* 8. Stack — Apps & Integrations */}
      <section className="section tch-page">
        <div className="container">
          <div className="tch-head">
            <Pill icon="fa-solid fa-screwdriver-wrench" center>
              Stack
            </Pill>
            <h2>Teachable integrations &amp; tools</h2>
            <p className="lead">We are vendor-neutral. The right stack is the smallest one that does the job — Teachable covers the school, and every tool around it has to earn its subscription.</p>
          </div>
          <div className="tch-stack-grid">
            {stackCards.map((c) => (
              <article className="tch-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="tch-closing">Every engagement starts with a tools and subscriptions audit. Across recent Teachable schools we have taken on, consolidation typically removes duplicate email, landing page and hosting tools with no loss of function.</p>
        </div>
      </section>

      {/* 9. How It Works — Process */}
      <section className="section section-soft tch-page">
        <div className="container">
          <div className="tch-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Teachable growth process</h2>
            <p className="lead">Six steps. On Teachable the audit has to cover offers, sales pages and email as well as traffic, because a weak follow-up sequence can cap a whole launch's conversion rate.</p>
          </div>
          <div className="tch-steps-grid">
            {steps.map((s) => (
              <article className="tch-step-card" key={s.num}>
                <p className="tch-step-num">{s.num}</p>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="tch-closing">The audit covers offers, sales pages, email, SEO, paid media and retention together. On Teachable the constraint is as often follow-up as it is traffic.</p>
        </div>
      </section>

      {/* 10. Fit — Services by Business Goal */}
      <section className="section tch-page">
        <div className="container">
          <div className="tch-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Fit
            </Pill>
            <h2>Teachable services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most educators need two of these, not all eight.</p>
          </div>
          <div className="tch-compare-head">
            <h4>Your goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div
              className={`tch-compare-row${i % 2 === 1 ? " tch-compare-row-alt" : ""}`}
              key={r.goal}
            >
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 11. Why Us */}
      <section className="section section-soft tch-page">
        <div className="container">
          <div className="tch-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us as your Teachable agency</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="tch-why-grid">
            {whyUs.map((w, i) => (
              <article className="tch-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{whyUsBodies[i]}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 12. Proof — Results / Case Studies */}
      <section className="section tch-page">
        <div className="container">
          <div className="tch-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Teachable results &amp; case studies</h2>
            <p className="lead">Three Teachable engagements with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="tch-case-grid">
            {cases.map((c) => (
              <article className="tch-case-card" key={c.name}>
                <Image
                  className="tch-case-img"
                  src={c.img}
                  alt={c.alt}
                  width={960}
                  height={640}
                />
                <h3>{c.name}</h3>
                <p className="tch-case-sub">{c.sub}</p>
                <div>
                  <p className="tch-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="tch-case-label">SERVICES USED</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="tch-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="tch-case-label">EXECUTION</p>
                  <p>{c.execution}</p>
                </div>
                <div>
                  <p className="tch-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="tch-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="tch-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row tch-case-btns">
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
      <section className="section tch-page">
        <div className="container">
          <div className="tch-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Teachable FAQs</h2>
            <p className="lead">
              Eight questions that come up in most Teachable conversations. More on{" "}
              <Link href="/faqs/">our full FAQ page</Link>.
            </p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 14. Final CTA */}
      <section className="section tch-page final-cta-blue tch-cta">
        <div className="container">
          <h2>Find out what your Teachable school is costing you</h2>
          <p className="lead">Book a Teachable audit. We will review your courses, sales pages, checkout, email, plan and fee position, SEO, paid media, conversion and retention, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row tch-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Teachable audit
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

import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Kajabi Agency | Course, Coaching & Funnel Growth",
  description: "Kajabi agency for course creators and coaches: site and funnel setup, SEO, PPC, CRO, email and community growth, with honest advice on plans, fees and platform fit.",
  alternates: { canonical: "https://dazzlecommerce.com/kajabi-agency/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/kajabi-agency/",
    siteName: "Dazzle Commerce",
    title: "Kajabi Agency | Course, Coaching & Funnel Growth",
    description: "Kajabi agency for course creators and coaches: site and funnel setup, SEO, PPC, CRO, email and community growth, with honest advice on plans, fees and platform fit.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Kajabi Agency | Course, Coaching & Funnel Growth",
    description: "Kajabi agency for course creators and coaches: site and funnel setup, SEO, PPC, CRO, email and community growth, with honest advice on plans, fees and platform fit.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "How much does Kajabi cost?",
    "a": "Kajabi is a premium all-in-one platform, with tiered plans that differ by products, contacts and features, plus payment processing costs on sales. Whether it is expensive depends on what it replaces — website, email, funnels, community and course hosting in one subscription. There is no honest headline number for your case. We scope the total cost against revenue and tell you plainly if a simpler platform would serve you better."
  },
  {
    "q": "Is Kajabi right for selling physical products?",
    "a": "Generally no, and we will say so up front. Kajabi is built for digital offers — courses, coaching, community, podcasts and downloads. Physical merchandise, complex inventory and fulfilment belong on a proper storefront platform, possibly alongside Kajabi for the digital side. Forcing physical retail into Kajabi creates workarounds you will pay for later."
  },
  {
    "q": "Kajabi or Teachable or Podia?",
    "a": "Usually the decision turns on how much you want in one place. Kajabi bundles website, email, funnels and community at a premium price. Teachable and Podia are leaner course platforms that cost less and do less, which suits simpler offers. We recommend based on your offers, list size and team — not on which generates more billable setup work."
  },
  {
    "q": "Does Kajabi charge transaction fees?",
    "a": "Kajabi's model is primarily subscription-based, and payment processing charges still apply on sales through its payment options. Exact terms vary by plan and payment method, so we check the current terms against your expected volume before you commit, rather than quoting a number that may have changed."
  },
  {
    "q": "How long does a Kajabi setup take?",
    "a": "Weeks depending on scope — site, first offer, funnel, email sequences, payment and tax configuration, and migrating existing students or content. Timelines compress when the offer is already clear and expand when positioning has to be worked out first. We scope in phases so selling starts on a solid core."
  },
  {
    "q": "Can you take over a Kajabi site someone else built?",
    "a": "Yes. Onboarding starts with a documented audit: offers, pipelines, automations, email deliverability, plan limits, integrations and tracking. You keep that document whether or not we continue together, and it tells us both what we actually inherited."
  },
  {
    "q": "Can you migrate us to or from Kajabi?",
    "a": "Both directions. Migrations are scoped as projects with content and student data checks, URL mapping and redirects, email list hygiene, payment plan implications and a communication plan for existing students. Some things, such as stored payment details, never migrate between platforms, and we flag those limits before anything moves."
  },
  {
    "q": "Who owns the site, the students and the data?",
    "a": "You do — the Kajabi account, the domain, the student list, the ad accounts and the content, subject to Kajabi's terms. We work under our own logins. If we part ways, our access is removed and everything stays with you, documented."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-graduation-cap",
    "value": "Courses",
    "label": "Coaching & community"
  },
  {
    "icon": "fa-solid fa-filter",
    "value": "Pipelines",
    "label": "Funnels built in"
  },
  {
    "icon": "fa-solid fa-envelope",
    "value": "Email",
    "label": "Sequences & broadcasts"
  },
  {
    "icon": "fa-solid fa-credit-card",
    "value": "Payments",
    "label": "Checkout built in"
  }
];

const heroChecks = [
  "Plan costs scoped honestly — Kajabi's tiers, product and contact limits weighed against the business you actually run",
  "Offers, pipelines and email sequences built as one system, not a course uploaded and left to sell itself",
  "Reporting by offer, funnel and cohort, so launch decisions rest on numbers rather than enthusiasm"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-sack-dollar",
    "title": "Premium plan, basic use",
    "body": "A higher Kajabi tier paid for monthly while the business uses a fraction of its products, contacts or features."
  },
  {
    "icon": "fa-solid fa-graduation-cap",
    "title": "A course, not an offer",
    "body": "Lessons uploaded with no clear outcome, pricing logic or reason to buy now, then surprise when sales are quiet."
  },
  {
    "icon": "fa-solid fa-filter",
    "title": "Funnels that leak",
    "body": "Landing pages, opt-ins and checkout connected loosely, with no measurement of where prospects actually drop out."
  },
  {
    "icon": "fa-solid fa-envelope-open-text",
    "title": "Email as an afterthought",
    "body": "Broadcasts sent when there is something to sell, no welcome or nurture sequences, and deliverability left to chance."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Invisible in search",
    "body": "Course and blog pages with thin copy and no keyword strategy, so discovery depends entirely on social media."
  },
  {
    "icon": "fa-solid fa-users",
    "title": "Community gone quiet",
    "body": "A community launched with the course and never facilitated, so members drift and renewals suffer."
  },
  {
    "icon": "fa-solid fa-video",
    "title": "Content without a system",
    "body": "Videos, podcasts and live sessions produced reactively, with no path from free content to a paid offer."
  },
  {
    "icon": "fa-solid fa-cart-arrow-down",
    "title": "Checkout friction",
    "body": "Pricing pages that bury the guarantee, payment options and what is included, losing buyers at the last step."
  },
  {
    "icon": "fa-solid fa-rotate-right",
    "title": "Launches, then silence",
    "body": "Revenue spikes at launch and flatlines between, with no evergreen funnel or backend offer to carry the months."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Physical products forced in",
    "body": "Merchandise and physical goods squeezed into a platform built for digital offers, where fulfilment tools are limited."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Vanity metrics",
    "body": "Student counts and page views reported proudly while revenue per subscriber and completion rates go unmeasured."
  },
  {
    "icon": "fa-solid fa-users-slash",
    "title": "Split vendors",
    "body": "A designer, a copywriter and an ads freelancer each owning a slice and nobody owning the funnel end to end."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Kajabi Management",
    "href": "/ecommerce-management/",
    "body": "Day-to-day site, course, community and campaign management on a documented weekly rhythm."
  },
  {
    "num": "02",
    "icon": "fa-solid fa-bullhorn",
    "title": "Kajabi Marketing",
    "href": "/ecommerce-marketing/",
    "body": "Integrated acquisition across search, paid, social, email and content, planned per offer and launch."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Kajabi SEO",
    "href": "/ecommerce-seo/",
    "body": "Technical, course-page and content optimization so discovery does not depend on social media alone."
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Kajabi PPC & Paid Advertising",
    "href": "/ecommerce-ppc/",
    "body": "Google, Meta and YouTube advertising into funnels that are measured before budget scales."
  },
  {
    "num": "05",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Kajabi CRO",
    "href": "/conversion-rate-optimization/",
    "body": "Landing page, pricing page and checkout optimization, tested rather than assumed."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-envelope-open-text",
    "title": "Kajabi Email & Retention",
    "href": "/email-retention-marketing/",
    "body": "Welcome, nurture, launch and win-back sequences that make the second purchase cheaper than the first."
  },
  {
    "num": "07",
    "icon": "fa-solid fa-code",
    "title": "Kajabi Development",
    "href": "/ecommerce-development/",
    "body": "Site and funnel building, integrations and automation within what Kajabi allows — and honest workarounds where it does not."
  },
  {
    "num": "08",
    "icon": "fa-solid fa-camera",
    "title": "Kajabi Creative & Content",
    "href": "/ecommerce-creative-content/",
    "body": "Course, campaign and sales-page content that sells the outcome, not the lesson list."
  }
];

type OpsCard = { icon: string; title: string; img: string; alt: string; items: string[] };

const opsCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-graduation-cap",
    "title": "Courses & Offers",
    "img": "/images/ecommerce-creative-content-category-content.webp",
    "alt": "Reviewing figures on a computer screen",
    "items": [
      "Course structure, lessons and downloads kept current",
      "Offers, pricing and payment plans checked before campaigns",
      "Coaching and community access rules maintained",
      "Student experience and completion friction reviewed"
    ]
  },
  {
    "icon": "fa-solid fa-sliders",
    "title": "Site & Funnels",
    "img": "/images/ecommerce-web-design-landing-page-kit.webp",
    "alt": "Monitor showing a product landing page with a reusable bottle hero",
    "items": [
      "Landing pages, pipelines and opt-ins monitored",
      "Website pages, navigation and blog kept current",
      "Automations and tags audited so sequences fire correctly"
    ]
  },
  {
    "icon": "fa-solid fa-users",
    "title": "Community & Support",
    "img": "/images/sft-community.webp",
    "alt": "A group class training with dumbbells together",
    "items": [
      "Community prompts, events and moderation rhythm",
      "Student questions and support themes tracked",
      "Renewals, failed payments and churn signals reviewed"
    ]
  },
  {
    "icon": "fa-solid fa-chart-column",
    "title": "Reporting",
    "img": "/images/our-technology-stack-analytics.webp",
    "alt": "Analytics workspace showing eCommerce performance charts",
    "items": [
      "Revenue by offer, funnel and cohort with period comparison",
      "Conversion rate, average order value and refund rate",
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
    "img": "/images/ecommerce-seo-hero.webp",
    "alt": "Search analytics charts on a laptop screen",
    "body": "Qualified sessions from search, social, podcast and paid media, landing on pages written for the problem your buyer is trying to solve."
  },
  {
    "labels": [
      "CRO",
      "Funnels",
      "Sales pages"
    ],
    "title": "Conversion",
    "img": "/images/conversion-rate-optimization-hero.webp",
    "alt": "Online checkout screen showing payment details and cart",
    "body": "More of that traffic buying, from research-led work on opt-ins, sales pages, pricing presentation and a checkout that answers objections early."
  },
  {
    "labels": [
      "Email",
      "Community",
      "Retention"
    ],
    "title": "Repeat Revenue",
    "img": "/images/email-retention-marketing-hero.webp",
    "alt": "Phone showing unread email notifications",
    "body": "Renewals, upgrades and second offers won from students you already have, without paying for the click again — which is what makes the plan maths work."
  }
];

const buildItemsA = [
  "Kajabi setup — plan choice, custom domain and phased launch planning",
  "Website and landing page building within the theme system",
  "Course, coaching, community and podcast product configuration",
  "Migrations from other course platforms, with student and content checks",
  "Offer and pricing architecture — bundles, payment plans and upsells"
];

const buildItemsB = [
  "Pipelines, opt-ins and email sequences built as one system",
  "Payment setup and tax configuration reviewed with your accountant",
  "Integrations with webinar, analytics and CRM tools where supported",
  "Tracking, attribution and launch measurement",
  "Honest advice on when Kajabi is overkill and a simpler course platform fits better"
];

const journeyLabels = [
  "Content",
  "Opt-in",
  "Sales page",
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
      "Landing page message matched to the traffic source"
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
      "Order bumps and upsells that do not interrupt the flow"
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
      "Email and broadcast tools",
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
      "Community and coaching tools",
      "Certificates and assessments",
      "Podcast and content hosting"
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
    "body": "Site, offers, funnels, email, SEO, paid media, CRO and retention, plus plan limits and tool costs. You keep the document either way."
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
    "body": "Weekly delivery against a shared board, with launch calendars agreed in advance so campaigns never collide with delivery."
  },
  {
    "num": "05",
    "title": "Measure & Optimize",
    "body": "Monthly reporting on revenue by offer, funnel conversion, refund rate and repeat rate, plus what we learned and what changes."
  },
  {
    "num": "06",
    "title": "Scale",
    "body": "Budget into what proved out, cut what did not, and add offers, cohorts or channels once the operation can carry them."
  }
];

const fitRows: { goal: string; fit: string }[] = [
  {
    "goal": "Launch on Kajabi",
    "fit": "Setup support — plan and domain choice, site, first offer and funnel, launch checklist and post-launch monitoring."
  },
  {
    "goal": "Sell a new course or cohort",
    "fit": "Offer and funnel build — sales page, pricing, email sequence and launch plan configured from day one."
  },
  {
    "goal": "Grow organic sales",
    "fit": "Kajabi SEO — technical foundation, course-page and content optimization in every topic you teach."
  },
  {
    "goal": "Generate sales quickly",
    "fit": "PPC & paid social — funnel measurement first, then Google, Meta and YouTube structured for margin."
  },
  {
    "goal": "Improve conversion rate",
    "fit": "Kajabi CRO — research, prioritised hypotheses and testing across opt-in, sales page and checkout."
  },
  {
    "goal": "Increase repeat purchases",
    "fit": "Email & retention — lifecycle flows, community rhythm and backend offers for existing students."
  },
  {
    "goal": "Fix funnels and email",
    "fit": "Technical clean-up — pipeline, automation and deliverability audit, rebuilt properly."
  },
  {
    "goal": "Scale an established operation",
    "fit": "Integrated growth strategy — every offer, funnel and channel running on one plan, one forecast and one owner."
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
  "On Kajabi these three are inseparable. Here they sit in one team, so the funnel fix and the campaign change happen in the same week.",
  "If Kajabi is the wrong fit for your offers or budget, we will say so and recommend the simpler platform instead of selling the bigger programme.",
  "We report contribution after ad spend, refunds and platform costs — not just launch revenue. Less flattering, more useful.",
  "One agreed measurement setup, so analytics, Kajabi and the ad platforms are reconciled before anyone argues about performance.",
  "Specialists per discipline rather than generalists spread thin, coordinated by one account lead who owns the number.",
  "Changes are checked against live funnels and launch calendars. No sequences edited mid-launch on a Friday afternoon.",
  "You own the site, the students and the data. Reporting shows what we did, what it cost and what moved — including failures."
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
    "name": "Northline Fitness",
    "sub": "Kajabi — coaching and community",
    "img": "/images/sft-hero.webp",
    "alt": "A group training together in a gym",
    "challenge": "A strong in-person coaching business with a course uploaded to Kajabi, no funnel, and email sent only when a new cohort opened.",
    "services": "Kajabi management, email & retention and CRO.",
    "strategy": "Turn the course into a clear offer with a cohort rhythm, build a welcome and nurture sequence, and facilitate the community weekly.",
    "execution": "Offer rebuild, sales page rewrite, pipeline and sequence build, community calendar and launch debrief process.",
    "result": "Cohorts filled from the existing list rather than paid ads, with renewals becoming a predictable revenue line.",
    "metrics": [
      {
        "value": "Cohorts",
        "label": "Filled from list"
      },
      {
        "value": "Email",
        "label": "Sequences live"
      },
      {
        "value": "Weekly",
        "label": "Community rhythm"
      }
    ]
  },
  {
    "name": "Studio Aurelia",
    "sub": "Kajabi — creative courses",
    "img": "/images/tiktok-case-aurelia.webp",
    "alt": "A studio set prepared for filming",
    "challenge": "A large social following and a course that sold only during occasional launches, with no evergreen path for new followers.",
    "services": "Funnels, paid social and creative & content.",
    "strategy": "Build an evergreen opt-in and sales funnel matched to the content that already performed, then test paid traffic into it.",
    "execution": "Lead magnet, landing pages, checkout clarity work and a measured paid social test with a stop rule.",
    "result": "Sales between launches for the first time, with paid spend scaled only where the funnel proved it could carry it.",
    "metrics": [
      {
        "value": "Evergreen",
        "label": "Funnel live"
      },
      {
        "value": "Paid",
        "label": "Tested, not guessed"
      },
      {
        "value": "Content",
        "label": "Matched to offer"
      }
    ]
  },
  {
    "name": "Form & Function",
    "sub": "Kajabi — plan and tools clean-up",
    "img": "/images/portfolio-fitness-gear.webp",
    "alt": "Hands gripping dumbbells in a gym",
    "challenge": "A premium Kajabi plan plus separate email, webinar and hosting subscriptions doing jobs Kajabi already covered.",
    "services": "Setup, integrations and management.",
    "strategy": "Audit every subscription against actual use, consolidate into Kajabi where it genuinely replaced a tool, and right-size the plan.",
    "execution": "Tools audit, email migration, automation rebuild and a documented weekly operating rhythm.",
    "result": "A simpler stack and lower monthly overhead, with no loss of function for students or the team.",
    "metrics": [
      {
        "value": "Stack",
        "label": "Consolidated"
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
    <div className="kaj-card-head">
      <span className="kaj-tile kaj-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

export default function KajabiAgencyPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero kaj-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Kajabi Agency</Pill>
              <h1>A Kajabi Agency for Creators Selling Knowledge, Not Just Courses</h1>
              <p className="lead">Setup, management, marketing and creative for Kajabi — courses, coaching, community, podcasts and email under one roof. We build the offers, funnels and follow-up that turn an audience into recurring revenue, and we are honest about when Kajabi's all-in-one premium is worth paying.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row kaj-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Kajabi audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="kaj-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/tiktok-hero.webp"
                  alt="Smartphone mounted on a tripod for filming content"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="kaj-hero-stats">
                {heroStats.map((s) => (
                  <div className="kaj-hero-stat" key={s.label}>
                    <span className="kaj-hero-stat-icon">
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
      <section className="section kaj-page">
        <div className="container">
          <div className="kaj-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Kajabi challenges we solve</h2>
            <p className="lead">Kajabi gives you almost everything in one platform — website, courses, email, funnels, community, payments — which also means a weak offer or a broken sequence hides behind a tidy dashboard. Most of what goes wrong is positioning and follow-up, not technology.</p>
          </div>
          <div className="kaj-prob-grid">
            {problems.map((p) => (
              <article className="kaj-prob-card" key={p.title}>
                <span className="kaj-tile kaj-tile-orange kaj-tile-lg">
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
      <section className="section section-soft kaj-page">
        <div className="container">
          <div className="kaj-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Kajabi services</h2>
            <p className="lead">Eight services across the whole operation. Each links to the specialist page where the method lives — this page is about how they behave on Kajabi specifically.</p>
          </div>
          <div className="kaj-services-grid">
            {services.map((s) => (
              <article className="kaj-service-card" key={s.num}>
                <p className="kaj-service-num">{s.num}</p>
                <CardHead icon={s.icon} title={s.title} href={s.href} />
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="kaj-closing">
            Not sure where the money is leaking? A{" "}
            <Link href="/contact/">Kajabi audit</Link> covers all eight plus your offers, pipelines and plan costs.
            Package detail is on the <Link href="/pricing/">pricing page</Link>.
          </p>
        </div>
      </section>

      {/* 4. Operations — Store Management */}
      <section className="section section-soft kaj-page">
        <div className="container">
          <div className="kaj-head">
            <Pill icon="fa-solid fa-compass" center>
              Operations
            </Pill>
            <h2>Kajabi business management</h2>
            <p className="lead">Everything that has to happen every week, across offers, community and campaigns, whether or not anyone has time for it. Documented, scheduled and visible to you on a shared board.</p>
          </div>
          <div className="kaj-ops-grid">
            {opsCards.map((c) => (
              <article className="kaj-ops-card" key={c.title}>
                <Image
                  className="kaj-card-img"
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
          <p className="kaj-closing">
            Same operating model as our{" "}
            <Link href="/ecommerce-management/">eCommerce management</Link> service, tuned to the way Kajabi products, pipelines, email and community actually behave.
          </p>
        </div>
      </section>

      {/* 5. Growth Model */}
      <section className="section kaj-page">
        <div className="container">
          <div className="kaj-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center>
              Growth Model
            </Pill>
            <h2>Kajabi marketing &amp; growth</h2>
            <p className="lead">Three lanes, three outcomes. On Kajabi the first lane has a head start many creators waste: email, community and content already live beside the checkout, so follow-up does not need another platform.</p>
          </div>
          <div className="kaj-lanes-grid">
            {lanes.map((lane) => (
              <article className="kaj-lane-card" key={lane.title}>
                <Image
                  className="kaj-lane-img"
                  src={lane.img}
                  alt={lane.alt}
                  width={960}
                  height={640}
                />
                <div className="kaj-lane-labels">
                  {lane.labels.map((label, i) => (
                    <span key={label} className="kaj-lane-label-item">
                      <h4 className="kaj-lane-chip">{label}</h4>
                      {i < lane.labels.length - 1 ? (
                        <i
                          className="fa-solid fa-arrow-right kaj-lane-arrow"
                          aria-hidden="true"
                        />
                      ) : null}
                    </span>
                  ))}
                </div>
                <i className="fa-solid fa-arrow-down kaj-lane-down" aria-hidden="true" />
                <h3>{lane.title}</h3>
                <p>{lane.body}</p>
              </article>
            ))}
          </div>
          <p className="kaj-closing">
            Detail on each lane lives on{" "}
            <Link href="/ecommerce-marketing/">eCommerce marketing</Link>,{" "}
            <Link href="/conversion-rate-optimization/">CRO</Link> and{" "}
            <Link href="/email-retention-marketing/">email &amp; retention</Link>.
          </p>
        </div>
      </section>

      {/* 6. Build — Development */}
      <section className="section section-soft kaj-page">
        <div className="container">
          <div className="kaj-head">
            <Pill icon="fa-solid fa-code" center>
              Build
            </Pill>
            <h2>Kajabi setup &amp; technology</h2>
            <p className="lead">Kajabi is a hosted all-in-one platform, so the work is offer architecture, site and funnel building, email automation and integrations — planned around the business, not around features.</p>
          </div>
          <Image
            className="kaj-build-img"
            src="/images/ecommerce-creative-content-hero.webp"
            alt="Photographer setting up studio lighting for product photography"
            width={1920}
            height={960}
          />
          <p className="kaj-build-intro">Ten areas we work in on Kajabi. Offer structure and email automation are where most engagements start, because they are usually where revenue quietly leaks.</p>
          <div className="kaj-build-grid">
            <CheckList items={buildItemsA} />
            <CheckList items={buildItemsB} />
          </div>
          <p className="kaj-closing">
            The full engineering process, stack and QA approach sits on our{" "}
            <Link href="/ecommerce-development/">eCommerce development &amp; technology</Link>{" "}
            page.
          </p>
        </div>
      </section>

      {/* 7. Conversion — CRO & Customer Experience */}
      <section className="section kaj-page kaj-navy">
        <div className="container">
          <div className="kaj-head">
            <Pill icon="fa-solid fa-user-group" center tone="dark">
              Conversion
            </Pill>
            <h2>Kajabi CRO &amp; customer experience</h2>
            <p className="lead">Every step leaks, and for a creator business it leaks in the gap between free content and a paid offer. We measure which step leaks most before changing anything.</p>
          </div>
          <div className="kaj-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="kaj-journey-item">
                <h4 className="kaj-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i
                    className="fa-solid fa-arrow-right kaj-journey-arrow"
                    aria-hidden="true"
                  />
                ) : null}
              </span>
            ))}
          </div>
          <div className="kaj-conv-grid">
            {conversionCards.map((c) => (
              <article className="kaj-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list kaj-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="kaj-closing kaj-closing-navy">
            Kajabi pipelines and checkout are configurable enough to help or to hurt. We change them against evidence, using the method on the{" "}
            <Link href="/conversion-rate-optimization/">CRO page</Link>.
          </p>
        </div>
      </section>

      {/* 8. Stack — Apps & Integrations */}
      <section className="section kaj-page">
        <div className="container">
          <div className="kaj-head">
            <Pill icon="fa-solid fa-screwdriver-wrench" center>
              Stack
            </Pill>
            <h2>Kajabi integrations &amp; tools</h2>
            <p className="lead">We are vendor-neutral. The right stack is the smallest one that does the job — Kajabi already replaces several tools, and every extra subscription has to earn its place.</p>
          </div>
          <div className="kaj-stack-grid">
            {stackCards.map((c) => (
              <article className="kaj-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="kaj-closing">Every engagement starts with a tools and subscriptions audit. Across recent Kajabi businesses we have taken on, consolidation typically removes duplicate email, funnel and hosting tools with no loss of function.</p>
        </div>
      </section>

      {/* 9. How It Works — Process */}
      <section className="section section-soft kaj-page">
        <div className="container">
          <div className="kaj-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Kajabi growth process</h2>
            <p className="lead">Six steps. On Kajabi the audit has to cover offers, funnels and email as well as traffic, because a weak sequence can cap a whole launch's conversion rate.</p>
          </div>
          <div className="kaj-steps-grid">
            {steps.map((s) => (
              <article className="kaj-step-card" key={s.num}>
                <p className="kaj-step-num">{s.num}</p>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="kaj-closing">The audit covers offers, funnels, email, SEO, paid media and retention together. On Kajabi the constraint is as often follow-up as it is traffic.</p>
        </div>
      </section>

      {/* 10. Fit — Services by Business Goal */}
      <section className="section kaj-page">
        <div className="container">
          <div className="kaj-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Fit
            </Pill>
            <h2>Kajabi services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most creators need two of these, not all eight.</p>
          </div>
          <div className="kaj-compare-head">
            <h4>Your goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div
              className={`kaj-compare-row${i % 2 === 1 ? " kaj-compare-row-alt" : ""}`}
              key={r.goal}
            >
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 11. Why Us */}
      <section className="section section-soft kaj-page">
        <div className="container">
          <div className="kaj-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us as your Kajabi agency</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="kaj-why-grid">
            {whyUs.map((w, i) => (
              <article className="kaj-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{whyUsBodies[i]}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 12. Proof — Results / Case Studies */}
      <section className="section kaj-page">
        <div className="container">
          <div className="kaj-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Kajabi results &amp; case studies</h2>
            <p className="lead">Three Kajabi engagements with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="kaj-case-grid">
            {cases.map((c) => (
              <article className="kaj-case-card" key={c.name}>
                <Image
                  className="kaj-case-img"
                  src={c.img}
                  alt={c.alt}
                  width={960}
                  height={640}
                />
                <h3>{c.name}</h3>
                <p className="kaj-case-sub">{c.sub}</p>
                <div>
                  <p className="kaj-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="kaj-case-label">SERVICES USED</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="kaj-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="kaj-case-label">EXECUTION</p>
                  <p>{c.execution}</p>
                </div>
                <div>
                  <p className="kaj-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="kaj-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="kaj-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row kaj-case-btns">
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
      <section className="section kaj-page">
        <div className="container">
          <div className="kaj-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Kajabi FAQs</h2>
            <p className="lead">
              Eight questions that come up in most Kajabi conversations. More on{" "}
              <Link href="/faqs/">our full FAQ page</Link>.
            </p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 14. Final CTA */}
      <section className="section kaj-page final-cta-blue kaj-cta">
        <div className="container">
          <h2>Find out what your Kajabi business is costing you</h2>
          <p className="lead">Book a Kajabi audit. We will review your offers, site, funnels, email, community, plan costs, SEO, paid media, conversion and retention, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row kaj-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Kajabi audit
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

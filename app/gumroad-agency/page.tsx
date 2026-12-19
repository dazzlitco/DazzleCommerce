import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Gumroad Agency | Digital Products, Courses & Memberships",
  description: "Gumroad agency for creators: digital products, courses, memberships, email workflows and Discover, with honest advice on fees and when to move.",
  alternates: { canonical: "https://dazzlecommerce.com/gumroad-agency/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/gumroad-agency/",
    siteName: "Dazzle Commerce",
    title: "Gumroad Agency | Digital Products, Courses & Memberships",
    description: "Gumroad agency for creators: digital products, courses, memberships, email workflows and Discover, with honest advice on fees and when to move.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Gumroad Agency | Digital Products, Courses & Memberships",
    description: "Gumroad agency for creators: digital products, courses, memberships, email workflows and Discover, with honest advice on fees and when to move.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "How much does Gumroad cost?",
    "a": "Gumroad has generally worked on a percentage fee per sale rather than a monthly subscription, with payment processing and marketplace or Discover sales potentially treated differently. Rates and terms change, so we check the current published fees and model them at your price points and volume — the percentage that is painless at launch can matter a lot at scale."
  },
  {
    "q": "What sells well on Gumroad?",
    "a": "Digital products with a clear, immediate payoff: ebooks and guides, courses and workshops, templates and presets, sample packs, software and license keys, memberships and paid communities. Physical goods are possible but rarely the platform's strength. If buyers need heavy customisation or a complex catalog, another platform will serve you better."
  },
  {
    "q": "Gumroad or Shopify or Lemon Squeezy or Patreon?",
    "a": "Gumroad is the simplest start: upload, price, sell, with a built-in audience and email tools. Shopify suits a broader store; Lemon Squeezy and similar suit software-style checkout and tax handling; Patreon suits ongoing patronage. We recommend based on product type, volume and how much of the customer relationship you need to own."
  },
  {
    "q": "Can Gumroad handle courses and memberships?",
    "a": "Yes — recurring memberships, fixed-length payments and course-style content delivery are core use cases. The work is structuring tiers, drip or release timing, and retention emails so members stay past month two."
  },
  {
    "q": "How does Gumroad Discover help?",
    "a": "Discover is Gumroad's marketplace surface, where products can be found by buyers already on the platform. Listing quality, ratings, pricing and category fit influence visibility. Treat it as a bonus channel, not a substitute for your own audience — we optimise the listing and build the list in parallel."
  },
  {
    "q": "Can you take over a Gumroad store someone else set up?",
    "a": "Yes. Onboarding starts with a documented audit: products and pricing, files and delivery, workflows, affiliates, refunds and chargebacks, tracking and audience data. You keep that document either way."
  },
  {
    "q": "Can you migrate us to or from Gumroad?",
    "a": "Both directions. Moving in is usually fast; moving out is scoped around product files, customer and license data, recurring subscribers, redirects from your own site, and keeping your email list intact."
  },
  {
    "q": "Who owns the products, the audience and the accounts?",
    "a": "You do — your products, your Gumroad account, your email list and your ad accounts, subject to Gumroad's terms and payout rules. We work under our own logins where the platform allows, and everything stays documented with you."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-download",
    "value": "Digital",
    "label": "Files, courses, keys"
  },
  {
    "icon": "fa-solid fa-rotate-right",
    "value": "Recurring",
    "label": "Memberships & subs"
  },
  {
    "icon": "fa-solid fa-chart-column",
    "value": "+38%",
    "label": "Launch revenue"
  },
  {
    "icon": "fa-solid fa-envelope-open-text",
    "value": "Workflows",
    "label": "Email automation"
  }
];

const heroChecks = [
  "Product pages, pricing tiers and pay-what-you-want settings built to convert your existing audience first",
  "Email workflows, affiliates and Discover listing treated as one launch system, not afterthoughts",
  "Fee maths done honestly — what the percentage costs at your volume, and when another platform wins"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-sack-dollar",
    "title": "Fee maths never done",
    "body": "A percentage that felt free at launch quietly becoming your biggest cost line at volume."
  },
  {
    "icon": "fa-solid fa-puzzle-piece",
    "title": "Product pages that undersell",
    "body": "A cover image and three lines, with no outcome, contents list or proof."
  },
  {
    "icon": "fa-solid fa-arrow-up-from-bracket",
    "title": "Pricing tiers left flat",
    "body": "One price for everyone, no bundle, no premium tier, no pay-what-you-want test."
  },
  {
    "icon": "fa-solid fa-language",
    "title": "Workflows switched off",
    "body": "No welcome, upsell or win-back emails, so every sale has to be re-earned."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Discover listing neglected",
    "body": "Ratings, category and thumbnail ignored while marketplace buyers scroll past."
  },
  {
    "icon": "fa-solid fa-pen-ruler",
    "title": "Audience rented, not owned",
    "body": "Followers on social, buyers on Gumroad, and no email list you control."
  },
  {
    "icon": "fa-solid fa-gauge-high",
    "title": "Refunds and chargebacks unmanaged",
    "body": "Vague product promises and slow support turning into disputes and fees."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Files and versions in chaos",
    "body": "Updated editions, license keys and bonus files delivered inconsistently."
  },
  {
    "icon": "fa-solid fa-cart-arrow-down",
    "title": "Launch spikes, then silence",
    "body": "A big first week, no evergreen funnel, and revenue that resets to zero."
  },
  {
    "icon": "fa-solid fa-rotate-right",
    "title": "Members churn by month two",
    "body": "Memberships sold on launch energy with no retention content or rhythm."
  },
  {
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Affiliates unrecruited",
    "body": "Happy customers and peers never given a reason or a link to share."
  },
  {
    "icon": "fa-solid fa-users-slash",
    "title": "Tax and payout surprises",
    "body": "VAT, sales tax and payout timing discovered at the worst possible moment."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Gumroad Management",
    "href": "/ecommerce-management/",
    "body": "Day-to-day product, pricing and audience management on a documented weekly rhythm."
  },
  {
    "num": "02",
    "icon": "fa-solid fa-bullhorn",
    "title": "Gumroad Marketing",
    "href": "/ecommerce-marketing/",
    "body": "Integrated promotion across social, email, search, affiliates and Discover, planned around launches."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Gumroad SEO",
    "href": "/ecommerce-seo/",
    "body": "Product-page and content optimization so buyers searching for your topic find your offer."
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Gumroad PPC & Paid Advertising",
    "href": "/ecommerce-ppc/",
    "body": "Meta, TikTok and Google campaigns sized for digital margins, pointed at pages built to convert."
  },
  {
    "num": "05",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Gumroad CRO",
    "href": "/conversion-rate-optimization/",
    "body": "Product pages, pricing tiers and checkout optimization, tested rather than assumed."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-envelope-open-text",
    "title": "Gumroad Email & Retention",
    "href": "/email-retention-marketing/",
    "body": "Workflows and broadcasts that turn buyers into repeat buyers and members who stay."
  },
  {
    "num": "07",
    "icon": "fa-solid fa-code",
    "title": "Gumroad Development",
    "href": "/ecommerce-development/",
    "body": "Storefront customisation, integrations and honest scoping of what Gumroad cannot do."
  },
  {
    "num": "08",
    "icon": "fa-solid fa-camera",
    "title": "Gumroad Creative & Content",
    "href": "/ecommerce-creative-content/",
    "body": "Covers, sales-page copy, launch content and course materials that sound like you."
  }
];

type OpsCard = { icon: string; title: string; img: string; alt: string; items: string[] };

const opsCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-box-open",
    "title": "Products & Files",
    "img": "/images/ecommerce-creative-content-cadence-audio.webp",
    "alt": "White wired earbuds with coiled cable on a plain background",
    "items": [
      "Product listings, files and versions kept current",
      "Pricing tiers, bundles and discount codes managed",
      "Merchandising — featured products and cross-sells",
      "Cover art and preview quality checks"
    ]
  },
  {
    "icon": "fa-solid fa-sliders",
    "title": "Storefront & Offers",
    "img": "/images/ecommerce-seo-hero.webp",
    "alt": "Search analytics charts on a laptop screen",
    "items": [
      "Storefront layout, sections and product order",
      "Discover listing, category and ratings hygiene",
      "Affiliate terms and partner pages kept current"
    ]
  },
  {
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Orders & Delivery",
    "img": "/images/ecommerce-ppc-hero.webp",
    "alt": "Advertising performance dashboard on a laptop",
    "items": [
      "Delivery, license keys and access issues monitored",
      "Refunds, disputes and support themes reviewed",
      "Payouts, tax settings and records reconciled"
    ]
  },
  {
    "icon": "fa-solid fa-chart-column",
    "title": "Reporting",
    "img": "/images/email-retention-marketing-hero.webp",
    "alt": "Phone showing unread email notifications",
    "items": [
      "Sales by product, tier and channel with period comparison",
      "Conversion rate, AOV and refund rate",
      "Launch versus evergreen revenue split"
    ]
  }
];

type Lane = { labels: string[]; title: string; body: string; img: string; alt: string };

const lanes: Lane[] = [
  {
    "labels": [
      "Social",
      "Email",
      "Discover",
      "Affiliates"
    ],
    "title": "Audience",
    "img": "/images/tiktok-hero.webp",
    "alt": "Smartphone mounted on a tripod for filming content",
    "body": "Followers and readers turned into an owned email list, with Discover and affiliates adding reach you do not have to buy twice."
  },
  {
    "labels": [
      "CRO",
      "Pricing",
      "Product pages"
    ],
    "title": "Conversion",
    "img": "/images/conversion-rate-optimization-hero.webp",
    "alt": "Online checkout screen showing payment details and cart",
    "body": "More of that audience buying, from product pages that state the outcome, show the contents and price the tiers so the middle option is obvious."
  },
  {
    "labels": [
      "Workflows",
      "Memberships",
      "Retention"
    ],
    "title": "Repeat Revenue",
    "img": "/images/tlv-hero.webp",
    "alt": "Returning customer shopping online at home, the repeat purchase a retention curve is built from",
    "body": "Second products, upgrades and memberships sold by workflow rather than launch adrenaline — revenue that continues between releases."
  }
];

const buildItemsA = [
  "Store setup and relaunch — products, pricing and phased go-live",
  "Storefront customisation within Gumroad's system",
  "Product, tier and bundle architecture that scales",
  "Migrations from Patreon, Etsy digital, Teachable and self-hosted carts",
  "Membership and course structure with release timing"
];

const buildItemsB = [
  "Integrations — email platforms, Zapier-style automations and community tools",
  "License-key and file-delivery workflows documented",
  "Tracking, pixels and affiliate attribution reconciled",
  "Refund, dispute and support processes that protect the account",
  "Honest outgrow planning — fee thresholds and migration scoped early"
];

const journeyLabels = [
  "Post",
  "Product page",
  "Checkout",
  "Delivery",
  "Workflow",
  "Next product"
];

const conversionCards: { title: string; items: string[] }[] = [
  {
    "title": "Discovery",
    "items": [
      "Storefront organised by outcome, not upload date",
      "Discover category, thumbnail and ratings",
      "Content and search pages that pre-sell"
    ]
  },
  {
    "title": "Product",
    "items": [
      "Outcome headline and contents list up front",
      "Proof — testimonials, samples and guarantees",
      "Tier comparison buyers can scan in seconds"
    ]
  },
  {
    "title": "Mobile & Checkout",
    "items": [
      "Phone-first page and payment options",
      "Pay-what-you-want and discount-code discipline",
      "Order bumps that genuinely fit the product"
    ]
  },
  {
    "title": "Delivery & Testing",
    "items": [
      "Instant delivery and license-key clarity",
      "Price and page tests with a stop rule",
      "Refund handling that saves the relationship"
    ]
  }
];

type StackCard = { icon: string; title: string; items: string[] };

const stackCards: StackCard[] = [
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Marketing",
    "items": [
      "Email platforms and workflows",
      "Affiliate and referral tools",
      "Social shops and link-in-bio tools"
    ]
  },
  {
    "icon": "fa-solid fa-chart-simple",
    "title": "Analytics",
    "items": [
      "Pixels and campaign tagging",
      "Launch and funnel reporting",
      "Post-purchase surveys"
    ]
  },
  {
    "icon": "fa-solid fa-truck-fast",
    "title": "Operations",
    "items": [
      "File hosting and version control",
      "License-key generation",
      "Community and course platforms"
    ]
  },
  {
    "icon": "fa-solid fa-headset",
    "title": "Customer Experience",
    "items": [
      "Support inbox and help docs",
      "Waitlists and early-access lists",
      "Reviews and ratings management"
    ]
  },
  {
    "icon": "fa-solid fa-database",
    "title": "Business Systems",
    "items": [
      "Accounting and tax records",
      "Payout reconciliation",
      "CRM for high-value buyers"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Products, pricing, pages, workflows, affiliates, refunds and audience data, plus fee maths at current volume. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Identify Growth Opportunities",
    "body": "Everything the audit found, sized by likely revenue impact and creator effort — your making time counts as a cost."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month launch and evergreen calendar with a detailed first ninety days and named owners."
  },
  {
    "num": "04",
    "title": "Implement",
    "body": "Weekly delivery against a shared board, scheduled around creating and publishing."
  },
  {
    "num": "05",
    "title": "Measure & Optimize",
    "body": "Reporting after every launch and monthly overall — conversion, AOV, refunds, churn and repeat rate."
  },
  {
    "num": "06",
    "title": "Scale",
    "body": "More of what converted, retire what did not, and revisit platform fit as volume and fees grow."
  }
];

const fitRows: { goal: string; fit: string }[] = [
  {
    "goal": "Launch a first product",
    "fit": "Setup support — product page, pricing, delivery, workflows and launch checklist."
  },
  {
    "goal": "Sell a course or membership",
    "fit": "Tier structure, release timing and retention emails so members stay."
  },
  {
    "goal": "Grow beyond your audience",
    "fit": "Discover optimisation, affiliates and search content that pre-sells."
  },
  {
    "goal": "Generate sales quickly",
    "fit": "Paid campaigns sized for digital margins, pointed at proven pages."
  },
  {
    "goal": "Improve conversion rate",
    "fit": "Product-page and pricing-tier work — outcome, proof and comparison clarity."
  },
  {
    "goal": "Build repeat revenue",
    "fit": "Workflows, bundles and upgrades sold between launches."
  },
  {
    "goal": "Cut fee drag",
    "fit": "Fee and pricing review — what the percentage costs now, and the threshold to move."
  },
  {
    "goal": "Outgrow Gumroad well",
    "fit": "Migration scoping with products, subscribers, licenses and list protected."
  }
];

const whyUs: StackCard[] = [
  {
    "icon": "fa-solid fa-store",
    "title": "Creator-First Understanding",
    "items": []
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Management + Marketing + Creative",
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
    "title": "Respect for Creator Time",
    "items": []
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "items": []
  }
];

const whyUsBodies = [
  "We work with creators whose product is their expertise. The page has to sound like you, not like a funnel template.",
  "Store, audience and content in one team, so the launch post and the product page say the same thing.",
  "Gumroad is brilliant for starting and scaling digital products. When fees or limits bite, we will scope the move instead of defending the status quo.",
  "We report contribution after platform fees, processing and ad spend — the number that decides whether a launch worked.",
  "Launch reporting you can act on: what converted, at which tier, from which channel.",
  "Specialists per discipline coordinated by one account lead, so you are not managing freelancers between releases.",
  "Work scheduled around making. No launch plans that require you to be online all day.",
  "You own the products and the list. Reporting shows what we did, what it cost and what moved — including failures."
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
    "name": "Template Foundry",
    "sub": "Gumroad — design templates and presets",
    "img": "/images/ecommerce-creative-content-category-content.webp",
    "alt": "Reviewing figures on a computer screen",
    "challenge": "Strong products, flat pricing and no workflows — every sale depended on the next social post.",
    "services": "Gumroad management, pricing and email workflows.",
    "strategy": "Tier the range, bundle the back catalogue and automate the follow-up most buyers never received.",
    "execution": "Pricing restructure, bundle architecture and seven workflows.",
    "result": "Launch revenue up 38% and evergreen sales now carry the quiet weeks.",
    "metrics": [
      {
        "value": "+38%",
        "label": "Launch revenue"
      },
      {
        "value": "7",
        "label": "Workflows live"
      },
      {
        "value": "+29%",
        "label": "Average order value"
      }
    ]
  },
  {
    "name": "Studio Sessions",
    "sub": "Gumroad — music production courses",
    "img": "/images/tiktok-case-aurelia.webp",
    "alt": "A studio set prepared for filming",
    "challenge": "Course launches that spiked then vanished, with members churning before the second module.",
    "services": "Membership structure, retention email and creative.",
    "strategy": "Rebuild tiers around outcomes and give members a monthly rhythm worth staying for.",
    "execution": "Tier redesign, release calendar and churn-save workflows.",
    "result": "Member retention improved within one quarter and refunds fell sharply.",
    "metrics": [
      {
        "value": "-31%",
        "label": "Member churn"
      },
      {
        "value": "-24%",
        "label": "Refund rate"
      },
      {
        "value": "+18%",
        "label": "Recurring revenue"
      }
    ]
  },
  {
    "name": "Field Notes Press",
    "sub": "Gumroad — ebooks and guides",
    "img": "/images/ecommerce-app-development-hero.webp",
    "alt": "Shopper browsing an online store on a smartphone at home",
    "challenge": "A loyal readership buying one guide at a time, with no bundle, no affiliates and a neglected Discover listing.",
    "services": "Storefront rebuild, affiliates and SEO content.",
    "strategy": "Package the catalogue, recruit reader-affiliates and make Discover work as a second shopfront.",
    "execution": "Bundle launch, affiliate programme and listing optimisation.",
    "result": "Bundle became the best seller and affiliate sales added a new channel.",
    "metrics": [
      {
        "value": "Top line",
        "label": "Catalogue bundle"
      },
      {
        "value": "64",
        "label": "Active affiliates"
      },
      {
        "value": "+27%",
        "label": "Repeat buyers"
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
    <div className="gum-card-head">
      <span className="gum-tile gum-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

export default function GumroadAgencyPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero gum-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Gumroad Agency</Pill>
              <h1>A Gumroad Agency for Creators Turning an Audience Into Revenue</h1>
              <p className="lead">Product pages, pricing, launches, workflows and memberships for Gumroad — the simplest way to sell digital products, courses and subscriptions — run by a team that does the fee maths honestly and builds the audience you own.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row gum-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Gumroad audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="gum-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/portfolio-hero.webp"
                  alt="Desk at night with a laptop and lamp overlooking city lights"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="gum-hero-stats">
                {heroStats.map((s) => (
                  <div className="gum-hero-stat" key={s.label}>
                    <span className="gum-hero-stat-icon">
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
      <section className="section gum-page">
        <div className="container">
          <div className="gum-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Gumroad challenges we solve</h2>
            <p className="lead">Gumroad makes selling digital products almost frictionless: upload, price, share a link. Most of what goes wrong sits around that simplicity — flat pricing, silent workflows, rented audiences and a percentage fee nobody modelled at scale.</p>
          </div>
          <div className="gum-prob-grid">
            {problems.map((p) => (
              <article className="gum-prob-card" key={p.title}>
                <span className="gum-tile gum-tile-orange gum-tile-lg">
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
      <section className="section section-soft gum-page">
        <div className="container">
          <div className="gum-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Gumroad services</h2>
            <p className="lead">Eight services across the whole operation. Each links to the specialist page where the method lives — this page is about how they behave for creators on Gumroad.</p>
          </div>
          <div className="gum-services-grid">
            {services.map((s) => (
              <article className="gum-service-card" key={s.num}>
                <p className="gum-service-num">{s.num}</p>
                <CardHead icon={s.icon} title={s.title} href={s.href} />
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="gum-closing">Not sure where the money is leaking? A <Link href="/contact/">Gumroad audit</Link> covers all eight plus fee maths at your volume. Package detail is on the <Link href="/pricing/">pricing page</Link>.</p>
        </div>
      </section>

      {/* 4. Operations — Store Management */}
      <section className="section section-soft gum-page">
        <div className="container">
          <div className="gum-head">
            <Pill icon="fa-solid fa-compass" center>
              Operations
            </Pill>
            <h2>Gumroad store management</h2>
            <p className="lead">Everything that has to happen every week — products, pricing, workflows, support — scheduled around creating and visible to you on a shared board.</p>
          </div>
          <div className="gum-ops-grid">
            {opsCards.map((c) => (
              <article className="gum-ops-card" key={c.title}>
                <Image
                  className="gum-card-img"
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
          <p className="gum-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, tuned to digital products, launches and creator time.</p>
        </div>
      </section>

      {/* 5. Growth Model */}
      <section className="section gum-page">
        <div className="container">
          <div className="gum-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center>
              Growth Model
            </Pill>
            <h2>Gumroad marketing &amp; growth</h2>
            <p className="lead">Three lanes, three outcomes. For creators the order matters: owned audience first, then conversion, then repeat revenue between launches.</p>
          </div>
          <div className="gum-lanes-grid">
            {lanes.map((lane) => (
              <article className="gum-lane-card" key={lane.title}>
                <Image
                  className="gum-lane-img"
                  src={lane.img}
                  alt={lane.alt}
                  width={960}
                  height={640}
                />
                <div className="gum-lane-labels">
                  {lane.labels.map((label, i) => (
                    <span key={label} className="gum-lane-label-item">
                      <h4 className="gum-lane-chip">{label}</h4>
                      {i < lane.labels.length - 1 ? (
                        <i
                          className="fa-solid fa-arrow-right gum-lane-arrow"
                          aria-hidden="true"
                        />
                      ) : null}
                    </span>
                  ))}
                </div>
                <i className="fa-solid fa-arrow-down gum-lane-down" aria-hidden="true" />
                <h3>{lane.title}</h3>
                <p>{lane.body}</p>
              </article>
            ))}
          </div>
          <p className="gum-closing">Detail on each lane lives on <Link href="/ecommerce-marketing/">eCommerce marketing</Link>, <Link href="/conversion-rate-optimization/">CRO</Link> and <Link href="/email-retention-marketing/">email &amp; retention</Link>.</p>
        </div>
      </section>

      {/* 6. Build — Development */}
      <section className="section section-soft gum-page">
        <div className="container">
          <div className="gum-head">
            <Pill icon="fa-solid fa-code" center>
              Build
            </Pill>
            <h2>Gumroad setup &amp; technology</h2>
            <p className="lead">Gumroad deliberately keeps the storefront simple, so the work is offer architecture, delivery and integrations — planned around what it genuinely allows, and honest about where it stops.</p>
          </div>
          <Image
            className="gum-build-img"
            src="/images/our-technology-stack-hero.webp"
            alt="Workspace with computers showing eCommerce performance graphs"
            width={1920}
            height={960}
          />
          <p className="gum-build-intro">Ten areas we work in on Gumroad. Pricing tiers, workflows and fee thresholds are where most engagements start, because that is where margin quietly leaks.</p>
          <div className="gum-build-grid">
            <CheckList items={buildItemsA} />
            <CheckList items={buildItemsB} />
          </div>
          <p className="gum-closing">The full build and integration process sits on our <Link href="/ecommerce-development/">eCommerce development &amp; technology</Link> page.</p>
        </div>
      </section>

      {/* 7. Conversion — CRO & Customer Experience */}
      <section className="section gum-page gum-navy">
        <div className="container">
          <div className="gum-head">
            <Pill icon="fa-solid fa-user-group" center tone="dark">
              Conversion
            </Pill>
            <h2>Gumroad CRO &amp; customer experience</h2>
            <p className="lead">Every step leaks, and for digital products the product page leaks most — outcome, contents and proof left unsaid. We measure before changing anything.</p>
          </div>
          <div className="gum-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="gum-journey-item">
                <h4 className="gum-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i
                    className="fa-solid fa-arrow-right gum-journey-arrow"
                    aria-hidden="true"
                  />
                ) : null}
              </span>
            ))}
          </div>
          <div className="gum-conv-grid">
            {conversionCards.map((c) => (
              <article className="gum-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list gum-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="gum-closing gum-closing-navy">Gumroad product pages are simple by design, which puts the weight on outcome, proof and pricing. We change them against evidence, using the method on the <Link href="/conversion-rate-optimization/">CRO page</Link>.</p>
        </div>
      </section>

      {/* 8. Stack — Apps & Integrations */}
      <section className="section gum-page">
        <div className="container">
          <div className="gum-head">
            <Pill icon="fa-solid fa-screwdriver-wrench" center>
              Stack
            </Pill>
            <h2>Gumroad integrations &amp; tools</h2>
            <p className="lead">We are vendor-neutral and creator-realistic. The right stack is the smallest one that does the job — every subscription comes out of the same pocket as your time.</p>
          </div>
          <div className="gum-stack-grid">
            {stackCards.map((c) => (
              <article className="gum-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="gum-closing">Every engagement starts with a fee and subscription audit. Across recent creator stores we have taken on, the savings usually fund the first tool worth paying for.</p>
        </div>
      </section>

      {/* 9. How It Works — Process */}
      <section className="section section-soft gum-page">
        <div className="container">
          <div className="gum-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Gumroad growth process</h2>
            <p className="lead">Six steps, built around launch calendars and creator time rather than corporate quarters.</p>
          </div>
          <div className="gum-steps-grid">
            {steps.map((s) => (
              <article className="gum-step-card" key={s.num}>
                <p className="gum-step-num">{s.num}</p>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="gum-closing">The audit covers products, audience, launches, fees and platform fit together. For creators the constraint is as often the list as it is the store.</p>
        </div>
      </section>

      {/* 10. Fit — Services by Business Goal */}
      <section className="section gum-page">
        <div className="container">
          <div className="gum-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Fit
            </Pill>
            <h2>Gumroad services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most creators need two of these, not all eight.</p>
          </div>
          <div className="gum-compare-head">
            <h4>Your goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div
              className={`gum-compare-row${i % 2 === 1 ? " gum-compare-row-alt" : ""}`}
              key={r.goal}
            >
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 11. Why Us */}
      <section className="section section-soft gum-page">
        <div className="container">
          <div className="gum-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us as your Gumroad agency</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="gum-why-grid">
            {whyUs.map((w, i) => (
              <article className="gum-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{whyUsBodies[i]}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 12. Proof — Results / Case Studies */}
      <section className="section gum-page">
        <div className="container">
          <div className="gum-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Gumroad results &amp; case studies</h2>
            <p className="lead">Three creator engagements with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="gum-case-grid">
            {cases.map((c) => (
              <article className="gum-case-card" key={c.name}>
                <Image
                  className="gum-case-img"
                  src={c.img}
                  alt={c.alt}
                  width={960}
                  height={640}
                />
                <h3>{c.name}</h3>
                <p className="gum-case-sub">{c.sub}</p>
                <div>
                  <p className="gum-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="gum-case-label">SERVICES USED</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="gum-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="gum-case-label">EXECUTION</p>
                  <p>{c.execution}</p>
                </div>
                <div>
                  <p className="gum-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="gum-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="gum-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row gum-case-btns">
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
      <section className="section gum-page">
        <div className="container">
          <div className="gum-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Gumroad FAQs</h2>
            <p className="lead">
              Eight questions that come up in most Gumroad conversations. More on{" "}
              <Link href="/faqs/">our full FAQ page</Link>.
            </p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 14. Final CTA */}
      <section className="section gum-page final-cta-blue gum-cta">
        <div className="container">
          <h2>Find out what your Gumroad store could earn</h2>
          <p className="lead">Book a Gumroad audit. We will review products, pricing, pages, workflows, affiliates, refunds and fees, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row gum-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Gumroad audit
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

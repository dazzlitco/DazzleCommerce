import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Duda Agency | Duda Website & eCommerce Management, SEO & Growth",
  description: "Duda agency for website and online-store growth: management, SEO, PPC, CRO, development and retention, with honest advice on plans, stores and fit.",
  alternates: { canonical: "https://dazzlecommerce.com/duda-agency/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/duda-agency/",
    siteName: "Dazzle Commerce",
    title: "Duda Agency | Duda Website & eCommerce Management, SEO & Growth",
    description: "Duda agency for website and online-store growth: management, SEO, PPC, CRO, development and retention, with honest advice on plans, stores and fit.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Duda Agency | Duda Website & eCommerce Management, SEO & Growth",
    description: "Duda agency for website and online-store growth: management, SEO, PPC, CRO, development and retention, with honest advice on plans, stores and fit.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "How much does Duda cost?",
    "a": "Duda is sold as tiered plans for sites, with eCommerce and client-management features varying by tier — check current plan terms before budgeting, because store limits and features matter more than the headline. On top of the plan sit design, development, integrations and ongoing marketing. We scope the total against the revenue the site has to carry, and tell you plainly if a different platform would serve you better."
  },
  {
    "q": "Duda or Wix or Squarespace or WordPress?",
    "a": "Duda is built for professionals and agencies managing client sites, with white-label and client-management tools the others treat as afterthoughts. Wix and Squarespace suit simpler self-built sites; WordPress suits teams who want full control and will maintain it. For a serious store, all four should be compared against dedicated commerce platforms too. We recommend based on your model, not habit."
  },
  {
    "q": "Can Duda run a serious online store?",
    "a": "For small to mid-sized catalogs, yes — products, payments, shipping, discounts and feeds are all there. The honest caveat is depth: complex B2B pricing, huge catalogs, subscriptions with intricate rules or multi-warehouse operations will outgrow a builder, and we will tell you before you build on it, not after."
  },
  {
    "q": "How long does a Duda implementation take?",
    "a": "Weeks for most sites, longer when a store, bookings, multiple locations or custom widgets are involved — structure, design, catalog and payment configuration, integrations, testing and training. Timelines compress when content is ready. We phase delivery so trading starts on a solid core."
  },
  {
    "q": "Can you take over a Duda site another agency built?",
    "a": "Yes. Onboarding starts with a documented audit: plan fit, page and store structure, widget inventory, integrations, performance, and tracking reconciliation. You keep that document whether or not we continue together, and it tells us both what we actually inherited."
  },
  {
    "q": "Do we need custom widgets or code?",
    "a": "Usually less than you think. Duda's standard sections and store handle most sites well. Custom widgets earn their cost when a booking flow, configurator or integration genuinely cannot be done natively — we assess that against your roadmap rather than selling development as a default."
  },
  {
    "q": "Can you migrate us to or from Duda?",
    "a": "Both directions. Migrations are scoped as projects with URL mapping and redirects, catalog and content checks, customer and order history where applicable, integrations re-pointed, and a rankings-protection plan agreed before anything moves."
  },
  {
    "q": "Who owns the site, the store and the data?",
    "a": "You do — the site, the store, the data, the domain, the ad accounts and the email platform, subject to your Duda plan contract. We work under our own logins. If we part ways, our access is removed and everything stays with you, documented."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-window-maximize",
    "value": "Sites",
    "label": "Builder + store in one"
  },
  {
    "icon": "fa-solid fa-users",
    "value": "WL",
    "label": "White-label ready"
  },
  {
    "icon": "fa-solid fa-chart-column",
    "value": "+33%",
    "label": "Organic revenue"
  },
  {
    "icon": "fa-solid fa-gauge-high",
    "value": "1.8s",
    "label": "Mobile LCP"
  }
];

const heroChecks = [
  "Plan and store tier scoped honestly — site, eCommerce and client-management features weighed against what you actually sell",
  "Pages, store catalog, bookings and content configured as one operation, not a pile of widgets nobody documented",
  "Reporting by page, product and margin, so design decisions rest on revenue rather than taste"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-sack-dollar",
    "title": "Plan cost, unclear return",
    "body": "A higher tier signed before anyone checked whether the features it unlocks are the ones you need."
  },
  {
    "icon": "fa-solid fa-puzzle-piece",
    "title": "Widget sprawl",
    "body": "Apps and widgets for every request, half overlapping, slowing the site and confusing visitors."
  },
  {
    "icon": "fa-solid fa-arrow-up-from-bracket",
    "title": "Template, untouched since launch",
    "body": "A good-looking site whose pages, offers and store were never updated after day one."
  },
  {
    "icon": "fa-solid fa-language",
    "title": "Store as an afterthought",
    "body": "Products added to a brochure site with no category structure, feeds or checkout discipline."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Local SEO ignored",
    "body": "A business that lives on local demand with no location pages, reviews engine or map presence to match."
  },
  {
    "icon": "fa-solid fa-pen-ruler",
    "title": "Content nobody can find",
    "body": "Service and guide pages written for the owner, not for the searches customers actually make."
  },
  {
    "icon": "fa-solid fa-gauge-high",
    "title": "Slow mobile site",
    "body": "Heavy images, autoplay media and widget overhead turning a capable builder into a slow shop window."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "SEO lost in migration",
    "body": "URL structure, canonicals and redirects mishandled moving from WordPress, Wix or Squarespace."
  },
  {
    "icon": "fa-solid fa-cart-arrow-down",
    "title": "Checkout friction",
    "body": "Payment, shipping and account flows that ignore how your customers actually buy."
  },
  {
    "icon": "fa-solid fa-rotate-right",
    "title": "One-and-done customers",
    "body": "Strong acquisition, weak repeat. No lifecycle automation by segment or purchase."
  },
  {
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Stock that disagrees",
    "body": "Store inventory, bookings and the back office drifting apart, so overselling and double-bookings follow."
  },
  {
    "icon": "fa-solid fa-users-slash",
    "title": "Split vendors",
    "body": "A designer, a marketing freelancer and an internal team each owning a slice and nobody owning the outcome."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Duda Management",
    "href": "/ecommerce-management/",
    "body": "Day-to-day site, store, catalog and content management on a documented weekly rhythm."
  },
  {
    "num": "02",
    "icon": "fa-solid fa-bullhorn",
    "title": "Duda Marketing",
    "href": "/ecommerce-marketing/",
    "body": "Integrated acquisition and growth across search, paid, social, email and content, planned per location and market."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Duda SEO",
    "href": "/ecommerce-seo/",
    "body": "Technical, local, category and product optimization for Duda sites and stores."
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Duda PPC & Paid Advertising",
    "href": "/ecommerce-ppc/",
    "body": "Google Search, Shopping, Performance Max and Meta, running off product feeds that are actually maintained."
  },
  {
    "num": "05",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Duda CRO",
    "href": "/conversion-rate-optimization/",
    "body": "Landing pages, product pages, cart and checkout optimization, tested rather than assumed."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-envelope-open-text",
    "title": "Duda Email & Retention",
    "href": "/email-retention-marketing/",
    "body": "Lifecycle marketing and automation by segment, so the second order or booking is cheaper than the first."
  },
  {
    "num": "07",
    "icon": "fa-solid fa-code",
    "title": "Duda Development",
    "href": "/ecommerce-development/",
    "body": "Custom widgets, API integrations and the performance work a builder site still demands."
  },
  {
    "num": "08",
    "icon": "fa-solid fa-camera",
    "title": "Duda Creative & Content",
    "href": "/ecommerce-creative-content/",
    "body": "Product, campaign and page content written to rank and convert, not just to fill the template."
  }
];

type OpsCard = { icon: string; title: string; img: string; alt: string; items: string[] };

const opsCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-box-open",
    "title": "Products & Catalog",
    "img": "/images/jwl-merchandising.webp",
    "alt": "A jeweller working on a piece at a workbench",
    "items": [
      "Product, variant and pricing updates across the store",
      "Categories, collections and attributes kept to a defined taxonomy",
      "Merchandising — cross-sells, bundles and featured ranges",
      "Media management and image quality checks"
    ]
  },
  {
    "icon": "fa-solid fa-sliders",
    "title": "Site Operations",
    "img": "/images/bty-conversion.webp",
    "alt": "Three skincare products arranged on a white table",
    "items": [
      "Pages, navigation, forms and bookings kept current",
      "Promotions, shipping and tax configuration per market",
      "Content, location pages and landing pages in each language"
    ]
  },
  {
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Orders & Fulfilment",
    "img": "/images/ecommerce-web-design-category-template.webp",
    "alt": "Laptop showing a candle and home fragrance category page grid",
    "items": [
      "Order, booking and payment status monitored",
      "Carrier, pickup and delivery-promise configuration",
      "Returns, cancellations and exception handling reviewed daily"
    ]
  },
  {
    "icon": "fa-solid fa-chart-column",
    "title": "Reporting",
    "img": "/images/ret-email.webp",
    "alt": "Close-up of a smartphone showing an email inbox, where lifecycle marketing actually lands",
    "items": [
      "Sales by product, page, location and market with period comparison",
      "Site performance — conversion rate, AOV, sessions and repeat rate",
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
    "img": "/images/ecommerce-creative-content-hero.webp",
    "alt": "Photographer setting up studio lighting for product photography",
    "body": "Qualified sessions in each market and location you serve, with service, category and guide content written for that audience rather than copied from a template."
  },
  {
    "labels": [
      "CRO",
      "UX",
      "Product pages"
    ],
    "title": "Conversion",
    "img": "/images/ecommerce-app-development-hero.webp",
    "alt": "Shopper browsing an online store on a smartphone at home",
    "body": "More of that traffic buying or booking, from research-led work on landing pages, product pages, search and a checkout that shows payment and delivery options early."
  },
  {
    "labels": [
      "Email",
      "SMS",
      "Retention"
    ],
    "title": "Repeat Revenue",
    "img": "/images/fsh-insight-retention.webp",
    "alt": "A hand holding a phone showing a fashion shopping app",
    "body": "Second and third orders won by segment, without paying for the click again — which is what makes the builder maths work."
  }
];

const buildItemsA = [
  "Duda implementation — plan choice, site structure and phased launch planning",
  "Custom design and widget development with performance budgets",
  "eCommerce store setup — catalog, payments, shipping and tax configuration",
  "Multi-location, multi-language and white-label client-site configuration",
  "Migrations from WordPress, Wix, Squarespace and custom sites"
];

const buildItemsB = [
  "Bookings, memberships and gated-content configuration where the model needs it",
  "Custom widgets and API integrations where the standard builder cannot do the job",
  "CRM, email, POS and accounting integrations that actually reconcile",
  "Performance optimization against Core Web Vitals and real device data",
  "Site audits, monitoring and incident response"
];

const journeyLabels = ["Homepage", "Category", "Product", "Cart", "Checkout", "Purchase"];

const conversionCards: { title: string; items: string[] }[] = [
  {
    "title": "Discovery",
    "items": [
      "Navigation and service or category structure per location",
      "Site search and filtering that stays fast",
      "Landing page layout, content and proof order"
    ]
  },
  {
    "title": "Product",
    "items": [
      "Product page structure and content order",
      "Variant, stock and delivery messaging",
      "Trust elements — reviews, guarantees, returns promise"
    ]
  },
  {
    "title": "Mobile & Cart",
    "items": [
      "Mobile UX, tap targets and sticky calls to action",
      "Cart behaviour across products, bookings and bundles",
      "Cross-sells that do not interrupt the flow"
    ]
  },
  {
    "title": "Checkout & Testing",
    "items": [
      "Checkout fields, payment options and delivery clarity per market",
      "A/B testing with a stated hypothesis and a stop rule",
      "Rollout, monitoring and documentation"
    ]
  }
];

type StackCard = { icon: string; title: string; items: string[] };

const stackCards: StackCard[] = [
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Marketing",
    "items": [
      "Email & SMS platforms",
      "Reviews and UGC",
      "Loyalty, referrals and affiliates"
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
    "icon": "fa-solid fa-truck-fast",
    "title": "Operations",
    "items": [
      "Inventory and order management",
      "Carriers, rates and labels",
      "Fulfilment and 3PL connections"
    ]
  },
  {
    "icon": "fa-solid fa-headset",
    "title": "Customer Experience",
    "items": [
      "Site search and personalization",
      "Recommendations and merchandising",
      "Support, helpdesk and returns"
    ]
  },
  {
    "icon": "fa-solid fa-database",
    "title": "Business Systems",
    "items": [
      "CRM and bookings",
      "POS and accounting",
      "Client reporting and white-label tools"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Site, store, SEO, paid media, CRO and retention, plus widget inventory and integrations. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Identify Growth Opportunities",
    "body": "Everything the audit found, sized by likely revenue impact and effort per location and market, so sequencing is argued on evidence."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan with a detailed first ninety days, named owners, a measurement framework and the numbers we expect to move."
  },
  {
    "num": "04",
    "title": "Implement",
    "body": "Weekly delivery against a shared board, with site changes tested before they touch the live pages."
  },
  {
    "num": "05",
    "title": "Measure & Optimize",
    "body": "Monthly reporting on revenue, conversion rate, AOV and repeat rate by location, plus what we learned and what changes."
  },
  {
    "num": "06",
    "title": "Scale",
    "body": "Budget into what proved out, cut what did not, and add locations, languages or product lines once the operation can carry them."
  }
];

const fitRows: { goal: string; fit: string }[] = [
  {
    "goal": "Launch on Duda",
    "fit": "Implementation support — plan choice, site and store setup, launch checklist and post-launch monitoring."
  },
  {
    "goal": "Add a store to your site",
    "fit": "eCommerce build-out — catalog, payments, shipping, feeds and checkout configured to sell from day one."
  },
  {
    "goal": "Grow organic and local sales",
    "fit": "Duda SEO — technical foundation, location pages, category and product optimization in every market."
  },
  {
    "goal": "Generate sales quickly",
    "fit": "PPC & Shopping — feed hygiene first, then Search, Shopping and Performance Max structured for margin."
  },
  {
    "goal": "Improve conversion rate",
    "fit": "Duda CRO — research, prioritised hypotheses and testing across landing, product, cart and checkout."
  },
  {
    "goal": "Increase repeat purchases",
    "fit": "Email & retention — lifecycle flows and segmentation by customer type."
  },
  {
    "goal": "Fix speed and widgets",
    "fit": "Technical clean-up — widget consolidation, media optimization and performance work on staging first."
  },
  {
    "goal": "Scale an established operation",
    "fit": "Integrated growth strategy — every lane and location running on one plan, one forecast and one owner."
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
  "We are not a web shop that also does stores. Every client sells products or services online, so the pattern library is specific to commerce.",
  "On Duda these three are inseparable. Here they sit in one team, so the page fix and the campaign change happen in the same week.",
  "If Duda is the wrong fit for your catalog or complexity, we will say so and recommend the stronger commerce platform instead of stretching a builder.",
  "We report contribution after ad spend and COGS, by location — not just ROAS. Less flattering, more useful.",
  "One agreed measurement setup, so analytics, Duda and the ad platforms are reconciled before anyone argues about performance.",
  "Specialists per discipline rather than generalists spread thin, coordinated by one account lead who owns the number.",
  "Tested releases and documented changes. No redesigns pushed live on a Friday afternoon.",
  "You own the site, the store and the data. Reporting shows what we did, what it cost and what moved — including failures."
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
    "name": "Studio Lumen Interiors",
    "sub": "Duda — design studio with store",
    "img": "/images/cs-lumen-hero.webp",
    "alt": "Fashion studio with a clothing rack and styled garments",
    "challenge": "A beautiful portfolio site with a store nobody found, because product pages had no category structure or search content.",
    "services": "Duda management, SEO and development.",
    "strategy": "Rebuild the store around how clients search, then connect portfolio content to product pages.",
    "execution": "Category and product-page rebuild, feed setup, internal-linking programme and performance budget.",
    "result": "Organic store revenue up 33% in six months, with enquiries rising alongside.",
    "metrics": [
      {
        "value": "+33%",
        "label": "Organic revenue"
      },
      {
        "value": "1.8s",
        "label": "Mobile LCP"
      },
      {
        "value": "+24%",
        "label": "Enquiries"
      }
    ]
  },
  {
    "name": "Sabaa Beauty Bar",
    "sub": "Duda — salons, bookings and retail",
    "img": "/images/cs-sabaa-hero.webp",
    "alt": "Luxury skincare products arranged for a beauty campaign",
    "challenge": "Three locations, three booking habits, and retail products sold only at the till because the online store was never finished.",
    "services": "Bookings configuration, eCommerce setup and retention.",
    "strategy": "Unify bookings and retail in one operation, then build lifecycle flows by location and treatment.",
    "execution": "Booking and store configuration, location-page rebuild, nine lifecycle flows and a reviews engine.",
    "result": "Online retail became a real channel and repeat bookings rose within two quarters.",
    "metrics": [
      {
        "value": "+29%",
        "label": "Repeat bookings"
      },
      {
        "value": "3",
        "label": "Locations unified"
      },
      {
        "value": "Store",
        "label": "Live online"
      }
    ]
  },
  {
    "name": "Ferro Fitness Clubs",
    "sub": "Duda — gyms, memberships and shop",
    "img": "/images/fur-acquisition.webp",
    "alt": "A furnished living room with artwork on the wall",
    "challenge": "Membership pages that converted on desktop and collapsed on mobile, under widget and media weight nobody had measured.",
    "services": "Development, CRO and email & retention.",
    "strategy": "Cut widget sprawl, rebuild the mobile joining flow, then fix the retention programme the speed work exposed.",
    "execution": "Widget audit and removal, mobile flow rebuild, performance budget and lifecycle flows by member segment.",
    "result": "Mobile load time nearly halved and join conversion rose within one quarter.",
    "metrics": [
      {
        "value": "-47%",
        "label": "Mobile load time"
      },
      {
        "value": "+22%",
        "label": "Join conversion"
      },
      {
        "value": "+18%",
        "label": "Repeat rate"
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
    <div className="dud-card-head">
      <span className="dud-tile dud-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

export default function DudaAgencyPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero dud-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Duda Agency</Pill>
              <h1>A Duda Agency for Sites That Need to Sell, Not Just Exist</h1>
              <p className="lead">Management, marketing, development and creative for Duda — the website builder built for agencies and professionals, with eCommerce, client management and white-label tools — run by a team that owns the trading as well as the site.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row dud-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Duda audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="dud-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/squarespace-hero.webp"
                  alt="Two monitors on a wooden desk in a design studio"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="dud-hero-stats">
                {heroStats.map((s) => (
                  <div className="dud-hero-stat" key={s.label}>
                    <span className="dud-hero-stat-icon">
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
      <section className="section dud-page">
        <div className="container">
          <div className="dud-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Duda challenges we solve</h2>
            <p className="lead">Duda gives you a fast route to a professional site with a store, bookings and client tools attached — which also means template choices have operational consequences. Most of what goes wrong is widget sprawl and a store nobody finished configuring.</p>
          </div>
          <div className="dud-prob-grid">
            {problems.map((p) => (
              <article className="dud-prob-card" key={p.title}>
                <span className="dud-tile dud-tile-orange dud-tile-lg">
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
      <section className="section section-soft dud-page">
        <div className="container">
          <div className="dud-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Duda services</h2>
            <p className="lead">Eight services across the whole operation. Each links to the specialist page where the method lives — this page is about how they behave on Duda specifically.</p>
          </div>
          <div className="dud-services-grid">
            {services.map((s) => (
              <article className="dud-service-card" key={s.num}>
                <p className="dud-service-num">{s.num}</p>
                <CardHead icon={s.icon} title={s.title} href={s.href} />
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="dud-closing">
            Not sure where the money is leaking? A{" "}
            <Link href="/contact/">Duda audit</Link> covers all eight plus the widget inventory and store configuration.
            Package detail is on the <Link href="/pricing/">pricing page</Link>.
          </p>
        </div>
      </section>

      {/* 4. Operations — Store Management */}
      <section className="section section-soft dud-page">
        <div className="container">
          <div className="dud-head">
            <Pill icon="fa-solid fa-compass" center>
              Operations
            </Pill>
            <h2>Duda store management</h2>
            <p className="lead">Everything that has to happen every week, in every location and market, whether or not anyone has time for it. Documented, scheduled and visible to you on a shared board.</p>
          </div>
          <div className="dud-ops-grid">
            {opsCards.map((c) => (
              <article className="dud-ops-card" key={c.title}>
                <Image
                  className="dud-card-img"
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
          <p className="dud-closing">
            Same operating model as our{" "}
            <Link href="/ecommerce-management/">eCommerce management</Link> service, tuned to the way Duda sites, stores and bookings actually behave.
          </p>
        </div>
      </section>

      {/* 5. Growth Model */}
      <section className="section dud-page">
        <div className="container">
          <div className="dud-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center>
              Growth Model
            </Pill>
            <h2>Duda marketing &amp; growth</h2>
            <p className="lead">Three lanes, three outcomes. On Duda the first lane has a head start many businesses waste: local and service searches that reward properly built location and guide pages.</p>
          </div>
          <div className="dud-lanes-grid">
            {lanes.map((lane) => (
              <article className="dud-lane-card" key={lane.title}>
                <Image
                  className="dud-lane-img"
                  src={lane.img}
                  alt={lane.alt}
                  width={960}
                  height={640}
                />
                <div className="dud-lane-labels">
                  {lane.labels.map((label, i) => (
                    <span key={label} className="dud-lane-label-item">
                      <h4 className="dud-lane-chip">{label}</h4>
                      {i < lane.labels.length - 1 ? (
                        <i
                          className="fa-solid fa-arrow-right dud-lane-arrow"
                          aria-hidden="true"
                        />
                      ) : null}
                    </span>
                  ))}
                </div>
                <i className="fa-solid fa-arrow-down dud-lane-down" aria-hidden="true" />
                <h3>{lane.title}</h3>
                <p>{lane.body}</p>
              </article>
            ))}
          </div>
          <p className="dud-closing">
            Detail on each lane lives on{" "}
            <Link href="/ecommerce-marketing/">eCommerce marketing</Link>,{" "}
            <Link href="/conversion-rate-optimization/">CRO</Link> and{" "}
            <Link href="/email-retention-marketing/">email &amp; retention</Link>.
          </p>
        </div>
      </section>

      {/* 6. Build — Development */}
      <section className="section section-soft dud-page">
        <div className="container">
          <div className="dud-head">
            <Pill icon="fa-solid fa-code" center>
              Build
            </Pill>
            <h2>Duda development &amp; technology</h2>
            <p className="lead">Duda is a builder at its core, so the work is structure, design, store configuration, widgets and integrations — planned around the operation the business has to run commercially.</p>
          </div>
          <Image
            className="dud-build-img"
            src="/images/wix-hero.webp"
            alt="Wooden desk with a monitor and keyboard in a design workspace"
            width={1920}
            height={960}
          />
          <p className="dud-build-intro">Ten areas we work in on Duda. The widget inventory and store configuration are where most engagements start, because they are usually where cost and friction quietly accumulate.</p>
          <div className="dud-build-grid">
            <CheckList items={buildItemsA} />
            <CheckList items={buildItemsB} />
          </div>
          <p className="dud-closing">
            The full engineering process, stack and QA approach sits on our{" "}
            <Link href="/ecommerce-development/">eCommerce development &amp; technology</Link>{" "}
            page.
          </p>
        </div>
      </section>

      {/* 7. Conversion — CRO & Customer Experience */}
      <section className="section dud-page dud-navy">
        <div className="container">
          <div className="dud-head">
            <Pill icon="fa-solid fa-user-group" center tone="dark">
              Conversion
            </Pill>
            <h2>Duda CRO &amp; customer experience</h2>
            <p className="lead">Every step leaks, and builder sites leak in their own places — mobile weight, widget friction, unfinished checkout setup. We measure which step leaks most before changing anything.</p>
          </div>
          <div className="dud-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="dud-journey-item">
                <h4 className="dud-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i
                    className="fa-solid fa-arrow-right dud-journey-arrow"
                    aria-hidden="true"
                  />
                ) : null}
              </span>
            ))}
          </div>
          <div className="dud-conv-grid">
            {conversionCards.map((c) => (
              <article className="dud-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list dud-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="dud-closing dud-closing-navy">
            Duda page and checkout configuration are flexible enough to help or to hurt. We change them against evidence, using the method on the{" "}
            <Link href="/conversion-rate-optimization/">CRO page</Link>.
          </p>
        </div>
      </section>

      {/* 8. Stack — Apps & Integrations */}
      <section className="section dud-page">
        <div className="container">
          <div className="dud-head">
            <Pill icon="fa-solid fa-screwdriver-wrench" center>
              Stack
            </Pill>
            <h2>Duda apps &amp; integrations</h2>
            <p className="lead">We are vendor-neutral. The right stack is the smallest one that does the job — every widget and app is a contract to renew and weight on the page.</p>
          </div>
          <div className="dud-stack-grid">
            {stackCards.map((c) => (
              <article className="dud-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="dud-closing">Every engagement starts with a widget and integration audit. Across recent Duda sites we have taken on, consolidation typically removes duplicate tools and page weight with no loss of function.</p>
        </div>
      </section>

      {/* 9. How It Works — Process */}
      <section className="section section-soft dud-page">
        <div className="container">
          <div className="dud-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Duda growth process</h2>
            <p className="lead">Six steps. On Duda the audit has to cover plan fit, widgets and store configuration as well as marketing, because a slow template can cap a whole location's conversion rate.</p>
          </div>
          <div className="dud-steps-grid">
            {steps.map((s) => (
              <article className="dud-step-card" key={s.num}>
                <p className="dud-step-num">{s.num}</p>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="dud-closing">The audit covers site, store, SEO, paid media, CRO, retention and technology together. On Duda the constraint is as often template weight as it is traffic.</p>
        </div>
      </section>

      {/* 10. Fit — Services by Business Goal */}
      <section className="section dud-page">
        <div className="container">
          <div className="dud-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Fit
            </Pill>
            <h2>Duda services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most businesses need two of these, not all eight.</p>
          </div>
          <div className="dud-compare-head">
            <h4>Your goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div
              className={`dud-compare-row${i % 2 === 1 ? " dud-compare-row-alt" : ""}`}
              key={r.goal}
            >
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 11. Why Us */}
      <section className="section section-soft dud-page">
        <div className="container">
          <div className="dud-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us as your Duda agency</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="dud-why-grid">
            {whyUs.map((w, i) => (
              <article className="dud-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{whyUsBodies[i]}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 12. Proof — Results / Case Studies */}
      <section className="section dud-page">
        <div className="container">
          <div className="dud-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Duda results &amp; case studies</h2>
            <p className="lead">Three Duda engagements with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="dud-case-grid">
            {cases.map((c) => (
              <article className="dud-case-card" key={c.name}>
                <Image
                  className="dud-case-img"
                  src={c.img}
                  alt={c.alt}
                  width={960}
                  height={640}
                />
                <h3>{c.name}</h3>
                <p className="dud-case-sub">{c.sub}</p>
                <div>
                  <p className="dud-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="dud-case-label">SERVICES USED</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="dud-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="dud-case-label">EXECUTION</p>
                  <p>{c.execution}</p>
                </div>
                <div>
                  <p className="dud-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="dud-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="dud-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row dud-case-btns">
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
      <section className="section dud-page">
        <div className="container">
          <div className="dud-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Duda FAQs</h2>
            <p className="lead">
              Eight questions that come up in most Duda conversations. More on{" "}
              <Link href="/faqs/">our full FAQ page</Link>.
            </p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 14. Final CTA */}
      <section className="section dud-page final-cta-blue dud-cta">
        <div className="container">
          <h2>Find out what your Duda site is costing you</h2>
          <p className="lead">Book a Duda audit. We will review the site, store setup, widgets, integrations, SEO, paid media, conversion and retention, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row dud-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Duda audit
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

import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Square Online Agency | Square Store Setup, SEO & Growth",
  description: "Square Online agency for retailers, restaurants and service businesses: store setup, item library and POS sync, SEO, PPC, CRO and retention, with honest advice on plans and processing fees.",
  alternates: { canonical: "https://dazzlecommerce.com/square-online-agency/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/square-online-agency/",
    siteName: "Dazzle Commerce",
    title: "Square Online Agency | Square Store Setup, SEO & Growth",
    description: "Square Online agency for retailers, restaurants and service businesses: store setup, item library and POS sync, SEO, PPC, CRO and retention, with honest advice on plans and processing fees.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Square Online Agency | Square Store Setup, SEO & Growth",
    description: "Square Online agency for retailers, restaurants and service businesses: store setup, item library and POS sync, SEO, PPC, CRO and retention, with honest advice on plans and processing fees.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "How much does Square Online cost?",
    "a": "There is a free plan and paid plans with more features, a custom domain and lower friction — but the subscription is only part of the bill. Square charges card processing on transactions, including online orders, and that usually matters more than the plan price. There is no honest headline number for your case. We scope the total cost against the revenue the store has to carry, and tell you plainly if a different platform would serve you better."
  },
  {
    "q": "Is Square Online right for a business with no physical location?",
    "a": "It can work, but be honest about the fit. Square Online's strength is the shared item library, inventory and payments with Square point of sale. If you are purely online with a large catalog, complex merchandising or international ambitions, a dedicated storefront platform usually gives you more control. We will tell you when Square is the simpler right answer and when it is not."
  },
  {
    "q": "Square Online or Shopify?",
    "a": "Usually the decision turns on where you sell. If in-person sales matter and you already run Square at the till, Square Online keeps one catalog, one stock count and one payments account. Shopify is the stronger pure online storefront, with a deeper app ecosystem and more design control, in exchange for running payments and POS as separate pieces. We recommend based on your sales mix, not on which generates more billable work."
  },
  {
    "q": "Can we use our own payment processor?",
    "a": "No — Square Online orders are processed through Square, and that is a real constraint to weigh. The upside is one account, one payout and no separate gateway to manage. The downside is processing pricing you cannot shop around. We model that cost into the decision before you commit, not after."
  },
  {
    "q": "How long does a Square Online setup take?",
    "a": "Days to weeks depending on catalog size and fulfilment complexity. A small retail catalog with pickup can launch quickly; restaurants with modifiers, prep times and delivery areas, or multi-location businesses, take longer to configure honestly. We scope in phases so trading starts on a solid core rather than waiting for everything at once."
  },
  {
    "q": "Can you take over a Square store someone else set up?",
    "a": "Yes. Onboarding starts with a documented audit: item library, taxes, fulfilment settings, plan costs, tracking and the gap between what the till and the website believe. You keep that document whether or not we continue together."
  },
  {
    "q": "Can you migrate us to or from Square Online?",
    "a": "Both directions. Migrations are scoped as projects with URL mapping and redirects, catalog and customer data checks, fulfilment rebuilt rather than copied blindly, and a rankings-protection plan agreed before anything moves. Some data, such as payment details, never migrates between platforms, and we flag those limits up front."
  },
  {
    "q": "Who owns the store, the data and the accounts?",
    "a": "You do — the Square account, the domain, the customer directory, the ad accounts and the email platform, subject to Square's terms. We work under our own logins. If we part ways, our access is removed and everything stays with you, documented."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-cash-register",
    "value": "POS + Web",
    "label": "One item library"
  },
  {
    "icon": "fa-solid fa-bag-shopping",
    "value": "Pickup",
    "label": "Delivery & shipping too"
  },
  {
    "icon": "fa-solid fa-credit-card",
    "value": "Square",
    "label": "Payments built in"
  },
  {
    "icon": "fa-solid fa-store",
    "value": "Local",
    "label": "Retail, food & services"
  }
];

const heroChecks = [
  "Plan and processing costs scoped honestly — free and paid Square Online plans weighed against the features you will actually use",
  "Item library, inventory, taxes and fulfilment configured once, so the shop floor and the website stop disagreeing",
  "Reporting that separates in-person, pickup, delivery and shipped revenue, so you can see what the online store really earns"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-copy",
    "title": "Two catalogs, one business",
    "body": "Items created separately online and at the till, so prices, photos and stock levels drift apart within weeks."
  },
  {
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Stock that disagrees",
    "body": "Online orders taken for items sold in store an hour earlier, because inventory sync and low-stock rules were never configured."
  },
  {
    "icon": "fa-solid fa-truck-fast",
    "title": "Fulfilment promises nobody set",
    "body": "Pickup windows, delivery areas and shipping rates left on defaults that do not match how the business actually operates."
  },
  {
    "icon": "fa-solid fa-sack-dollar",
    "title": "Fees discovered later",
    "body": "A free plan chosen without pricing in card processing on every online order, or a paid plan bought for features nobody uses."
  },
  {
    "icon": "fa-solid fa-globe",
    "title": "Still on a Square subdomain",
    "body": "Trading on a free subdomain with no custom domain, weakening trust, branding and every local search listing that points at it."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Invisible locally",
    "body": "No local SEO, no Google Business Profile alignment, and category pages with no copy — so nearby customers never find the store."
  },
  {
    "icon": "fa-solid fa-pen-ruler",
    "title": "A template, untouched",
    "body": "Default theme sections, stock imagery and thin product descriptions that give shoppers no reason to buy from you rather than a marketplace."
  },
  {
    "icon": "fa-solid fa-cart-arrow-down",
    "title": "Checkout surprises",
    "body": "Taxes, delivery fees and pickup instructions appearing late, or not at all, so carts are abandoned at the last step."
  },
  {
    "icon": "fa-solid fa-utensils",
    "title": "Menus that fight the kitchen",
    "body": "Modifiers, prep times and ordering hours set up for retail logic, leaving restaurant and café teams firefighting online orders."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Services sold like products",
    "body": "Appointments, classes and bookings forced into a product catalog instead of using Square's booking tools properly."
  },
  {
    "icon": "fa-solid fa-rotate-right",
    "title": "One-and-done customers",
    "body": "No loyalty, gift cards or email follow-up, even though Square already holds the customer directory from in-person sales."
  },
  {
    "icon": "fa-solid fa-users-slash",
    "title": "Nobody owns online",
    "body": "Shop staff own the till, a freelancer built the website, and nobody is accountable for online revenue."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Square Online Management",
    "href": "/ecommerce-management/",
    "body": "Day-to-day store, item library, pricing and fulfilment management on a documented weekly rhythm."
  },
  {
    "num": "02",
    "icon": "fa-solid fa-bullhorn",
    "title": "Square Online Marketing",
    "href": "/ecommerce-marketing/",
    "body": "Integrated acquisition across local search, paid, social, email and content, planned around how nearby customers buy."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Square Online SEO",
    "href": "/ecommerce-seo/",
    "body": "Technical, category and product optimization, plus the local search signals that matter most for a physical business."
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Square Online PPC & Paid Advertising",
    "href": "/ecommerce-ppc/",
    "body": "Google Search, Shopping and Meta advertising, structured around pickup radius, delivery areas and margin after processing fees."
  },
  {
    "num": "05",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Square Online CRO",
    "href": "/conversion-rate-optimization/",
    "body": "Product pages, ordering flow and checkout optimization, tested rather than assumed."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-envelope-open-text",
    "title": "Square Online Email & Retention",
    "href": "/email-retention-marketing/",
    "body": "Loyalty, gift cards and lifecycle email built on the customer directory Square already collects at the till."
  },
  {
    "num": "07",
    "icon": "fa-solid fa-code",
    "title": "Square Online Development",
    "href": "/ecommerce-development/",
    "body": "Store setup, theme customization, integrations and the configuration work a hosted platform still demands."
  },
  {
    "num": "08",
    "icon": "fa-solid fa-camera",
    "title": "Square Online Creative & Content",
    "href": "/ecommerce-creative-content/",
    "body": "Product photography direction, menu and category copy, and campaign content that sounds like your business."
  }
];

type OpsCard = { icon: string; title: string; img: string; alt: string; items: string[] };

const opsCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-box-open",
    "title": "Items & Catalog",
    "img": "/images/fsh-merchandising.webp",
    "alt": "Flat lay of apparel and accessories styled for a product shoot",
    "items": [
      "Item, variation and modifier updates shared across POS and online",
      "Categories, photos and descriptions kept to a defined standard",
      "Pricing, taxes and discounts checked before they go live",
      "Sold-out and low-stock behaviour reviewed so online never oversells"
    ]
  },
  {
    "icon": "fa-solid fa-sliders",
    "title": "Store Operations",
    "img": "/images/ecommerce-web-design-category-template.webp",
    "alt": "Laptop showing a candle and home fragrance category page grid",
    "items": [
      "Pickup, delivery and shipping settings per location",
      "Ordering hours, prep times and holiday schedules maintained",
      "Homepage, category pages and navigation kept current"
    ]
  },
  {
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Orders & Fulfilment",
    "img": "/images/ret-unbox.webp",
    "alt": "Hands opening a cardboard delivery box lined with tissue paper",
    "items": [
      "Online orders, payment status and fulfilment states monitored",
      "Delivery areas, rates and pickup instructions kept accurate",
      "Refunds, cancellations and exceptions reviewed daily"
    ]
  },
  {
    "icon": "fa-solid fa-chart-column",
    "title": "Reporting",
    "img": "/images/ret-report.webp",
    "alt": "Laptop showing analytics charts and bar graphs on a desk",
    "items": [
      "Revenue split by in-person, pickup, delivery and shipping",
      "Conversion rate, average order value and repeat rate",
      "Growth opportunities sized by likely impact and effort"
    ]
  }
];

type Lane = { labels: string[]; title: string; body: string; img: string; alt: string };

const lanes: Lane[] = [
  {
    "labels": [
      "Local SEO",
      "Google Ads",
      "Meta Ads",
      "Content"
    ],
    "title": "Traffic",
    "img": "/images/ecommerce-creative-content-buying-guides.webp",
    "alt": "Desktop monitor showing mobile content layouts in a bright office",
    "body": "Qualified local sessions from search, maps, social and paid media, landing on category and product pages written for the neighbourhood you actually serve."
  },
  {
    "labels": [
      "CRO",
      "UX",
      "Product pages"
    ],
    "title": "Conversion",
    "img": "/images/ecommerce-web-design-basket-checkout.webp",
    "alt": "Laptop and phone showing an ecommerce checkout beside a cup of coffee",
    "body": "More of that traffic ordering, from research-led work on product pages, fulfilment choices shown early, and a checkout with no late surprises."
  },
  {
    "labels": [
      "Email",
      "Loyalty",
      "Gift cards"
    ],
    "title": "Repeat Revenue",
    "img": "/images/email-retention-marketing-hero.webp",
    "alt": "Phone showing unread email notifications",
    "body": "Second and third orders won from the customer directory you already own, without paying for the click again — which is what makes the processing-fee maths work."
  }
];

const buildItemsA = [
  "Square Online setup — plan choice, custom domain and phased launch planning",
  "Theme customization and page building within what the platform allows",
  "Item library clean-up — variations, modifiers, taxes and categories",
  "Migrations from other website builders and online stores, with redirects",
  "Multi-location configuration where the business trades from more than one site"
];

const buildItemsB = [
  "Pickup, local delivery and shipping configuration per location",
  "Square Appointments, gift cards, loyalty and marketing setup",
  "Integrations with accounting, inventory and delivery tools where supported",
  "Analytics, tracking and search console configuration",
  "Honest advice on when Square Online is the wrong tool and a fuller storefront platform fits better"
];

const journeyLabels = [
  "Homepage",
  "Category",
  "Product",
  "Cart",
  "Checkout",
  "Pickup"
];

const conversionCards: { title: string; items: string[] }[] = [
  {
    "title": "Discovery",
    "items": [
      "Navigation and category structure that mirrors the shop",
      "Search and filtering that stays fast on a small catalog",
      "Local landing pages for the areas you serve"
    ]
  },
  {
    "title": "Product",
    "items": [
      "Product page structure, photos and description order",
      "Variation, stock and fulfilment messaging",
      "Trust elements — reviews, pickup promise, returns policy"
    ]
  },
  {
    "title": "Mobile & Cart",
    "items": [
      "Mobile UX and tap targets for one-handed ordering",
      "Cart behaviour across pickup, delivery and shipping",
      "Add-ons and bundles that do not interrupt the flow"
    ]
  },
  {
    "title": "Checkout & Testing",
    "items": [
      "Taxes, fees and fulfilment choices shown before checkout",
      "A/B testing with a stated hypothesis and a stop rule",
      "Rollout, monitoring and documentation of what changed"
    ]
  }
];

type StackCard = { icon: string; title: string; items: string[] };

const stackCards: StackCard[] = [
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Marketing",
    "items": [
      "Square Marketing and email tools",
      "Loyalty, gift cards and referrals",
      "Reviews and local listings"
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
      "Inventory and stock alerts",
      "Delivery partners and shipping labels",
      "Accounting and reconciliation"
    ]
  },
  {
    "icon": "fa-solid fa-headset",
    "title": "Customer Experience",
    "items": [
      "Appointments and bookings",
      "Customer directory and messaging",
      "Support and returns handling"
    ]
  },
  {
    "icon": "fa-solid fa-database",
    "title": "Business Systems",
    "items": [
      "Point of sale and hardware",
      "Payroll and team permissions",
      "Multi-location reporting"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Store, item library, fulfilment, SEO, paid media, CRO and retention, plus plan and processing costs. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Identify Growth Opportunities",
    "body": "Everything the audit found, sized by likely revenue impact and effort, so sequencing is argued on evidence."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan with a detailed first ninety days, named owners, a measurement framework and the numbers we expect to move."
  },
  {
    "num": "04",
    "title": "Implement",
    "body": "Weekly delivery against a shared board, with changes checked against live trading hours so the shop floor is never surprised."
  },
  {
    "num": "05",
    "title": "Measure & Optimize",
    "body": "Monthly reporting on revenue by fulfilment type, conversion rate, average order value and repeat rate, plus what we learned."
  },
  {
    "num": "06",
    "title": "Scale",
    "body": "Budget into what proved out, cut what did not, and add locations, services or channels once the operation can carry them."
  }
];

const fitRows: { goal: string; fit: string }[] = [
  {
    "goal": "Launch on Square Online",
    "fit": "Setup support — plan and domain choice, item library, fulfilment configuration, launch checklist and post-launch monitoring."
  },
  {
    "goal": "Sell beyond the shop floor",
    "fit": "Pickup, delivery and shipping expansion — areas, rates, ordering hours and local SEO configured from day one."
  },
  {
    "goal": "Grow local organic sales",
    "fit": "Square Online SEO — technical foundation, category and product optimization, and local search alignment."
  },
  {
    "goal": "Generate orders quickly",
    "fit": "PPC & Shopping — product data hygiene first, then Search, Shopping and Meta structured for margin and radius."
  },
  {
    "goal": "Improve conversion rate",
    "fit": "Square Online CRO — research, prioritised hypotheses and testing across category, product, cart and checkout."
  },
  {
    "goal": "Increase repeat purchases",
    "fit": "Email, loyalty and gift cards — lifecycle flows built on your existing customer directory."
  },
  {
    "goal": "Fix stock and fulfilment",
    "fit": "Operational clean-up — item library consolidation, inventory rules and fulfilment settings rebuilt properly."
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
  "We are not a web shop that also does stores. Every client sells products online, so the pattern library is specific to commerce.",
  "On Square Online these three are inseparable. Here they sit in one team, so the fulfilment fix and the campaign change happen in the same week.",
  "If Square Online is the wrong fit for your catalog or ambitions, we will say so and recommend the fuller platform instead of selling the bigger programme.",
  "We report contribution after ad spend, product cost and processing fees — not just ROAS. Less flattering, more useful.",
  "One agreed measurement setup, so analytics, Square and the ad platforms are reconciled before anyone argues about performance.",
  "Specialists per discipline rather than generalists spread thin, coordinated by one account lead who owns the number.",
  "Changes are staged, checked and documented. No fulfilment settings altered live in the middle of a lunch rush.",
  "You own the store, the domain and the data. Reporting shows what we did, what it cost and what moved — including failures."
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
    "name": "Verdano Pantry",
    "sub": "Square Online — grocery and pantry retail",
    "img": "/images/case-studies-verdano-foods.webp",
    "alt": "Shelves of jars and pouches of pantry foods in a shop",
    "challenge": "A busy neighbourhood grocer whose online items were created separately from the till, so stock and prices disagreed daily and staff had stopped trusting online orders.",
    "services": "Square Online management, setup and local SEO.",
    "strategy": "Rebuild one shared item library, set honest pickup windows, and treat local search as the main acquisition channel.",
    "execution": "Catalog consolidation, inventory rules, fulfilment rebuild, category copy and Google Business Profile alignment.",
    "result": "Online orders became routine for staff rather than a disruption, with pickup revenue growing steadily month on month.",
    "metrics": [
      {
        "value": "1",
        "label": "Shared catalog"
      },
      {
        "value": "Pickup",
        "label": "Fulfilment rebuilt"
      },
      {
        "value": "Local",
        "label": "Search aligned"
      }
    ]
  },
  {
    "name": "Atelier Row",
    "sub": "Square Online — fashion boutique",
    "img": "/images/fsh-hero.webp",
    "alt": "Rails of colourful garments in a fashion boutique",
    "challenge": "A boutique trading on a free subdomain with template pages and thin descriptions, while most discovery happened on social media with nowhere good to land.",
    "services": "Setup, CRO and creative & content.",
    "strategy": "Custom domain, proper category and product pages, and social campaigns pointed at shoppable collections instead of the homepage.",
    "execution": "Theme customization, product photography direction, description rewrite and checkout clarity work.",
    "result": "A storefront that finally matched the shop, with social traffic converting instead of bouncing.",
    "metrics": [
      {
        "value": "Domain",
        "label": "Custom, owned"
      },
      {
        "value": "Social",
        "label": "Traffic landing well"
      },
      {
        "value": "Mobile",
        "label": "Ordering fixed"
      }
    ]
  },
  {
    "name": "Kitchenary Home",
    "sub": "Square Online — cookware, classes and retail",
    "img": "/images/case-kitchenary.webp",
    "alt": "Red enamel pots on a gas hob in a bright kitchen",
    "challenge": "Cooking classes sold as products, gift cards handled on paper, and no follow-up to the customers already in the Square directory.",
    "services": "Appointments setup, email & retention and management.",
    "strategy": "Use Square's booking and gift card tools as intended, then build lifecycle email around classes and seasonal retail.",
    "execution": "Booking configuration, gift card launch, loyalty setup and a documented weekly operating rhythm.",
    "result": "Classes, gift cards and retail now run from one system, with repeat customers hearing from the business regularly.",
    "metrics": [
      {
        "value": "Classes",
        "label": "Booked properly"
      },
      {
        "value": "Gift cards",
        "label": "Digital at last"
      },
      {
        "value": "Weekly",
        "label": "Operating rhythm"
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
    <div className="sqo-card-head">
      <span className="sqo-tile sqo-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

export default function SquareOnlineAgencyPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero sqo-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Square Online Agency</Pill>
              <h1>A Square Online Agency for Businesses That Sell In Person and Online</h1>
              <p className="lead">Setup, management, marketing and creative for Square Online — the storefront that shares one item library, one inventory and one payments account with your Square point of sale. We run the online side properly, so pickup, delivery and shipping orders stop being an afterthought bolted onto the till.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row sqo-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Square Online audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="sqo-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/case-nutriblend.webp"
                  alt="Customer paying by card at a shop counter with shelves behind"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="sqo-hero-stats">
                {heroStats.map((s) => (
                  <div className="sqo-hero-stat" key={s.label}>
                    <span className="sqo-hero-stat-icon">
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
      <section className="section sqo-page">
        <div className="container">
          <div className="sqo-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Square Online challenges we solve</h2>
            <p className="lead">Square Online is at its best when the physical and online business are genuinely one operation. Most of what goes wrong is the online store being set up as a separate shop — duplicated items, stale stock, fulfilment promises nobody checked — rather than the platform itself.</p>
          </div>
          <div className="sqo-prob-grid">
            {problems.map((p) => (
              <article className="sqo-prob-card" key={p.title}>
                <span className="sqo-tile sqo-tile-orange sqo-tile-lg">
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
      <section className="section section-soft sqo-page">
        <div className="container">
          <div className="sqo-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Square Online services</h2>
            <p className="lead">Eight services across the whole operation. Each links to the specialist page where the method lives — this page is about how they behave on Square Online specifically.</p>
          </div>
          <div className="sqo-services-grid">
            {services.map((s) => (
              <article className="sqo-service-card" key={s.num}>
                <p className="sqo-service-num">{s.num}</p>
                <CardHead icon={s.icon} title={s.title} href={s.href} />
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="sqo-closing">
            Not sure where the money is leaking? A{" "}
            <Link href="/contact/">Square Online audit</Link> covers all eight plus your item library, fulfilment settings and plan costs.
            Package detail is on the <Link href="/pricing/">pricing page</Link>.
          </p>
        </div>
      </section>

      {/* 4. Operations — Store Management */}
      <section className="section section-soft sqo-page">
        <div className="container">
          <div className="sqo-head">
            <Pill icon="fa-solid fa-compass" center>
              Operations
            </Pill>
            <h2>Square Online store management</h2>
            <p className="lead">Everything that has to happen every week, in store and online, whether or not anyone has time for it. Documented, scheduled and visible to you on a shared board.</p>
          </div>
          <div className="sqo-ops-grid">
            {opsCards.map((c) => (
              <article className="sqo-ops-card" key={c.title}>
                <Image
                  className="sqo-card-img"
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
          <p className="sqo-closing">
            Same operating model as our{" "}
            <Link href="/ecommerce-management/">eCommerce management</Link> service, tuned to the way a Square item library, point of sale and online store actually behave together.
          </p>
        </div>
      </section>

      {/* 5. Growth Model */}
      <section className="section sqo-page">
        <div className="container">
          <div className="sqo-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center>
              Growth Model
            </Pill>
            <h2>Square Online marketing &amp; growth</h2>
            <p className="lead">Three lanes, three outcomes. On Square Online the first lane has a head start many businesses waste: an existing local customer base, a customer directory and a physical location that search engines can rank.</p>
          </div>
          <div className="sqo-lanes-grid">
            {lanes.map((lane) => (
              <article className="sqo-lane-card" key={lane.title}>
                <Image
                  className="sqo-lane-img"
                  src={lane.img}
                  alt={lane.alt}
                  width={960}
                  height={640}
                />
                <div className="sqo-lane-labels">
                  {lane.labels.map((label, i) => (
                    <span key={label} className="sqo-lane-label-item">
                      <h4 className="sqo-lane-chip">{label}</h4>
                      {i < lane.labels.length - 1 ? (
                        <i
                          className="fa-solid fa-arrow-right sqo-lane-arrow"
                          aria-hidden="true"
                        />
                      ) : null}
                    </span>
                  ))}
                </div>
                <i className="fa-solid fa-arrow-down sqo-lane-down" aria-hidden="true" />
                <h3>{lane.title}</h3>
                <p>{lane.body}</p>
              </article>
            ))}
          </div>
          <p className="sqo-closing">
            Detail on each lane lives on{" "}
            <Link href="/ecommerce-marketing/">eCommerce marketing</Link>,{" "}
            <Link href="/conversion-rate-optimization/">CRO</Link> and{" "}
            <Link href="/email-retention-marketing/">email &amp; retention</Link>.
          </p>
        </div>
      </section>

      {/* 6. Build — Development */}
      <section className="section section-soft sqo-page">
        <div className="container">
          <div className="sqo-head">
            <Pill icon="fa-solid fa-code" center>
              Build
            </Pill>
            <h2>Square Online setup &amp; technology</h2>
            <p className="lead">Square Online is a hosted platform, so the work is configuration, design within the theme system, and connecting the rest of Square — payments, POS, appointments, marketing and loyalty — into one operation.</p>
          </div>
          <Image
            className="sqo-build-img"
            src="/images/ecommerce-development-kitchenary-desktop.webp"
            alt="Laptop showing a cookware storefront on a kitchen counter with copper pans"
            width={1920}
            height={960}
          />
          <p className="sqo-build-intro">Ten areas we work in on Square Online. The item library and fulfilment settings are where most engagements start, because they are usually where cost and customer frustration quietly accumulate.</p>
          <div className="sqo-build-grid">
            <CheckList items={buildItemsA} />
            <CheckList items={buildItemsB} />
          </div>
          <p className="sqo-closing">
            The full engineering process, stack and QA approach sits on our{" "}
            <Link href="/ecommerce-development/">eCommerce development &amp; technology</Link>{" "}
            page.
          </p>
        </div>
      </section>

      {/* 7. Conversion — CRO & Customer Experience */}
      <section className="section sqo-page sqo-navy">
        <div className="container">
          <div className="sqo-head">
            <Pill icon="fa-solid fa-user-group" center tone="dark">
              Conversion
            </Pill>
            <h2>Square Online CRO &amp; customer experience</h2>
            <p className="lead">Every step leaks, and for a local business it leaks against the shop down the road as much as against the internet. We measure which step leaks most before changing anything.</p>
          </div>
          <div className="sqo-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="sqo-journey-item">
                <h4 className="sqo-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i
                    className="fa-solid fa-arrow-right sqo-journey-arrow"
                    aria-hidden="true"
                  />
                ) : null}
              </span>
            ))}
          </div>
          <div className="sqo-conv-grid">
            {conversionCards.map((c) => (
              <article className="sqo-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list sqo-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="sqo-closing sqo-closing-navy">
            Square checkout and fulfilment settings are configurable enough to help or to hurt. We change them against evidence, using the method on the{" "}
            <Link href="/conversion-rate-optimization/">CRO page</Link>.
          </p>
        </div>
      </section>

      {/* 8. Stack — Apps & Integrations */}
      <section className="section sqo-page">
        <div className="container">
          <div className="sqo-head">
            <Pill icon="fa-solid fa-screwdriver-wrench" center>
              Stack
            </Pill>
            <h2>Square apps &amp; integrations</h2>
            <p className="lead">We are vendor-neutral. The right stack is the smallest one that does the job — every add-on is a subscription to renew and a setting to maintain.</p>
          </div>
          <div className="sqo-stack-grid">
            {stackCards.map((c) => (
              <article className="sqo-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="sqo-closing">Every engagement starts with a settings and integrations audit. Across recent Square businesses we have taken on, consolidation typically removes duplicate tools and manual workarounds with no loss of function.</p>
        </div>
      </section>

      {/* 9. How It Works — Process */}
      <section className="section section-soft sqo-page">
        <div className="container">
          <div className="sqo-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Square Online growth process</h2>
            <p className="lead">Six steps. On Square Online the audit has to cover the item library, fulfilment and plan costs as well as marketing, because a wrong delivery setting can cap a whole channel's conversion rate.</p>
          </div>
          <div className="sqo-steps-grid">
            {steps.map((s) => (
              <article className="sqo-step-card" key={s.num}>
                <p className="sqo-step-num">{s.num}</p>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="sqo-closing">The audit covers store, SEO, paid media, CRO, retention and configuration together. On Square Online the constraint is as often fulfilment settings as it is traffic.</p>
        </div>
      </section>

      {/* 10. Fit — Services by Business Goal */}
      <section className="section sqo-page">
        <div className="container">
          <div className="sqo-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Fit
            </Pill>
            <h2>Square Online services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most businesses need two of these, not all eight.</p>
          </div>
          <div className="sqo-compare-head">
            <h4>Your goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div
              className={`sqo-compare-row${i % 2 === 1 ? " sqo-compare-row-alt" : ""}`}
              key={r.goal}
            >
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 11. Why Us */}
      <section className="section section-soft sqo-page">
        <div className="container">
          <div className="sqo-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us as your Square Online agency</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="sqo-why-grid">
            {whyUs.map((w, i) => (
              <article className="sqo-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{whyUsBodies[i]}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 12. Proof — Results / Case Studies */}
      <section className="section sqo-page">
        <div className="container">
          <div className="sqo-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Square Online results &amp; case studies</h2>
            <p className="lead">Three Square Online engagements with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="sqo-case-grid">
            {cases.map((c) => (
              <article className="sqo-case-card" key={c.name}>
                <Image
                  className="sqo-case-img"
                  src={c.img}
                  alt={c.alt}
                  width={960}
                  height={640}
                />
                <h3>{c.name}</h3>
                <p className="sqo-case-sub">{c.sub}</p>
                <div>
                  <p className="sqo-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="sqo-case-label">SERVICES USED</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="sqo-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="sqo-case-label">EXECUTION</p>
                  <p>{c.execution}</p>
                </div>
                <div>
                  <p className="sqo-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="sqo-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="sqo-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row sqo-case-btns">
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
      <section className="section sqo-page">
        <div className="container">
          <div className="sqo-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Square Online FAQs</h2>
            <p className="lead">
              Eight questions that come up in most Square Online conversations. More on{" "}
              <Link href="/faqs/">our full FAQ page</Link>.
            </p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 14. Final CTA */}
      <section className="section sqo-page final-cta-blue sqo-cta">
        <div className="container">
          <h2>Find out what your Square Online store is costing you</h2>
          <p className="lead">Book a Square Online audit. We will review the store, item library, fulfilment settings, plan and processing costs, SEO, paid media, conversion and retention, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row sqo-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Square Online audit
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

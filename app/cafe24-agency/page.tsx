import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Cafe24 Agency | Korean D2C Store Management & Growth",
  description: "Cafe24 agency for Korean and K-brand stores: management, Naver and Google SEO, PPC, CRO, retention and integrations, with honest advice on Korea's SaaS ecosystem.",
  alternates: { canonical: "https://dazzlecommerce.com/cafe24-agency/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article", locale: "en_US", url: "https://dazzlecommerce.com/cafe24-agency/", siteName: "Dazzle Commerce",
    title: "Cafe24 Agency | Korean D2C Store Management & Growth", description: "Cafe24 agency for Korean and K-brand stores: management, Naver and Google SEO, PPC, CRO, retention and integrations, with honest advice on Korea's SaaS ecosystem.",
  },
  twitter: {
    card: "summary_large_image", title: "Cafe24 Agency | Korean D2C Store Management & Growth", description: "Cafe24 agency for Korean and K-brand stores: management, Naver and Google SEO, PPC, CRO, retention and integrations, with honest advice on Korea's SaaS ecosystem.",
  },
  other: { "twitter:label1": "Time to read", "twitter:data1": "Less than a minute" },
};

const faqs: Faq[] = [
  {
    "q": "What is Cafe24, and who is it built for?",
    "a": "Cafe24 is South Korea's best-known hosted eCommerce platform, founded in Seoul and used by a very large share of Korean online brands — fashion, beauty, lifestyle and D2C labels especially. It covers the storefront, payments, orders, marketing tools and channel integrations in one SaaS stack, with global-store options for brands selling outside Korea."
  },
  {
    "q": "How much does Cafe24 cost?",
    "a": "Generally, the core shopping-mall solution has historically been offered with low or no basic storefront fee in Korea, with costs sitting in payment processing, paid apps, design, domains, SMS and messaging, hosting add-ons and higher-touch or enterprise services. Global pricing and terms differ by market and change, so we scope total cost of ownership for your setup rather than quoting a headline figure here."
  },
  {
    "q": "Cafe24 or Shopify for a Korean brand?",
    "a": "If Korea is your home market, Cafe24's local payments, couriers, Naver and Kakao ecosystem, Korean admin and design culture are hard to match. Shopify has the larger global app ecosystem and is often easier for non-Korean teams and international-first brands. Many K-beauty labels run Cafe24 at home and a global store abroad — we will tell you which structure fits your revenue, not our preference."
  },
  {
    "q": "Do we need Korean-language capability to run Cafe24?",
    "a": "Honestly, it helps a great deal. The platform offers other languages and global support, but the deepest documentation, app market, design ecosystem and seller community are Korean. Foreign brands entering Korea should budget for Korean-speaking operations or a partner who covers it, rather than assuming an English admin makes the market English."
  },
  {
    "q": "Which Korean payment and delivery options matter?",
    "a": "Korean shoppers expect local cards, easy-pay wallets such as Naver Pay, Kakao Pay and Toss-style checkout where available, bank transfer options and fast domestic couriers with clear exchange and return rules. The exact mix depends on your business registration and payment contracts, and it is one of the first things we audit."
  },
  {
    "q": "Can Cafe24 sell internationally?",
    "a": "Yes — multilingual, multi-currency global stores, international payment gateways, global couriers and marketplace and social integrations are core to its pitch. The honest caveat is that duties, tax registration, returns, local content and customer care remain your work. We sequence markets by proven demand instead of opening every language at once."
  },
  {
    "q": "What are Cafe24's honest limits?",
    "a": "A Korean-centred app and design ecosystem, template and checkout constraints typical of SaaS, SEO that must serve both Naver and Google, and reporting or B2B needs that may need apps or integrations. For most Korean D2C brands those limits cost far less than a custom stack; for unusual catalogs we flag the ceiling early."
  },
  {
    "q": "Who owns the store, data and accounts?",
    "a": "You do — the store, domain, product and customer data, ad accounts and messaging platforms, subject to your Cafe24 terms. We work under our own logins, document everything, and hand it all back cleanly if we part ways."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-earth-asia",
    "value": "Korea",
    "label": "Seoul-built SaaS"
  },
  {
    "icon": "fa-solid fa-language",
    "value": "KO/EN",
    "label": "Korean & global stores"
  },
  {
    "icon": "fa-solid fa-cloud",
    "value": "SaaS",
    "label": "Hosted storefront"
  },
  {
    "icon": "fa-solid fa-store",
    "value": "D2C",
    "label": "Own-store first"
  }
];

const heroChecks = [
  "Korean-market setup done properly — local payments, couriers, business and mail-order details, and the notices Korean shoppers expect",
  "Naver, Kakao, Coupang and social channels planned alongside the own store, so Cafe24 is the hub rather than an island",
  "Global stores sequenced by demand, with currency, language, duties and delivery promises set per market instead of copied from Seoul"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-credit-card",
    "title": "Global checkout, Korean shoppers",
    "body": "No local easy-pay or familiar card flow, so domestic buyers abandon a store that feels foreign."
  },
  {
    "icon": "fa-solid fa-language",
    "title": "Naver treated as an afterthought",
    "body": "Google-only SEO in a market where Naver search, Shopping and content still shape discovery."
  },
  {
    "icon": "fa-solid fa-truck-fast",
    "title": "Translated K-beauty copy",
    "body": "Ingredient and routine claims machine-translated, losing trust in every language at once."
  },
  {
    "icon": "fa-solid fa-store",
    "title": "Marketplace dependence",
    "body": "Coupang and Naver Smart Store rent you the customer while the own store builds no list."
  },
  {
    "icon": "fa-solid fa-puzzle-piece",
    "title": "App and skin sprawl",
    "body": "Overlapping apps, pop-ups and heavy design skins slowing a mobile-first store."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Business details missing",
    "body": "Registration, mail-order and policy notices incomplete where Korean shoppers look for them."
  },
  {
    "icon": "fa-solid fa-mobile-screen",
    "title": "Mobile store, desktop thinking",
    "body": "Dense banners and slow imagery for shoppers who buy on phones between subway stops."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Invisible product pages",
    "body": "Beautiful lookbooks with no searchable text for Naver or Google to rank."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotions without margin",
    "body": "Coupon, points and free-shipping rules stacked until a busy sale loses money."
  },
  {
    "icon": "fa-solid fa-rotate-right",
    "title": "One-and-done customers",
    "body": "Launch and collaboration spikes, then silence — no Kakao, email or membership rhythm."
  },
  {
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Stock that disagrees",
    "body": "Own store, Smart Store, Coupang and warehouse drifting into oversells and cancellations."
  },
  {
    "icon": "fa-solid fa-users-slash",
    "title": "Split vendors",
    "body": "A design studio, a media buyer and an internal team, with nobody owning the number."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Cafe24 Management",
    "href": "/ecommerce-management/",
    "body": "Day-to-day store, catalog, merchandising and campaign management on a documented weekly rhythm."
  },
  {
    "num": "02",
    "icon": "fa-solid fa-bullhorn",
    "title": "Cafe24 Marketing",
    "href": "/ecommerce-marketing/",
    "body": "Acquisition across Naver, Google, Meta, TikTok, YouTube and Kakao, planned per market."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Cafe24 SEO",
    "href": "/ecommerce-seo/",
    "body": "Technical, category and product optimization for both Naver and Google, in Korean and English."
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "PPC & Paid Advertising",
    "href": "/ecommerce-ppc/",
    "body": "Naver, Google, Meta and TikTok campaigns run off clean feeds and Korean sale calendars."
  },
  {
    "num": "05",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Cafe24 CRO",
    "href": "/conversion-rate-optimization/",
    "body": "Product pages, membership offers, cart and checkout path tested rather than assumed."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-envelope-open-text",
    "title": "Email, Kakao & Retention",
    "href": "/email-retention-marketing/",
    "body": "Lifecycle messaging, membership and points strategy so the second order is cheaper."
  },
  {
    "num": "07",
    "icon": "fa-solid fa-code",
    "title": "Cafe24 Development",
    "href": "/ecommerce-development/",
    "body": "Design skins, apps, API integrations and performance within honest SaaS limits."
  },
  {
    "num": "08",
    "icon": "fa-solid fa-camera",
    "title": "Creative & Content",
    "href": "/ecommerce-creative-content/",
    "body": "Product, routine, campaign and social content made for K-brand shoppers, not translated late."
  }
];

type OpsCard = { icon: string; title: string; img: string; alt: string; items: string[] };

const opsCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-box-open",
    "title": "Products & Catalog",
    "img": "/images/bty-merchandising.webp",
    "alt": "Skincare products and a jade roller laid out as a daily routine",
    "items": [
      "Product, option and price updates in Korean and global stores",
      "Categories, attributes and filters kept to a defined taxonomy",
      "Sets, gifts, routines and sale collections merchandised",
      "Media quality and claim wording checked before publish"
    ]
  },
  {
    "icon": "fa-solid fa-sliders",
    "title": "Store Operations",
    "img": "/images/fsh-merchandising.webp",
    "alt": "Flat lay of apparel and accessories styled for a product shoot",
    "items": [
      "Payments, coupons, points and membership rules configured",
      "Banners, events and navigation updated per campaign",
      "Policy, delivery and return notices kept current"
    ]
  },
  {
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Orders & Fulfilment",
    "img": "/images/ecommerce-web-design-category-template.webp",
    "alt": "A laptop on a plain surface showing an online store",
    "items": [
      "Order, payment and courier status monitored daily",
      "Domestic and global delivery promises by zone",
      "Exchanges, returns and exceptions reviewed weekly"
    ]
  },
  {
    "icon": "fa-solid fa-chart-column",
    "title": "Reporting",
    "img": "/images/ret-unbox.webp",
    "alt": "Hands holding a branded delivery box",
    "items": [
      "Sales by market, channel, category and payment method",
      "Conversion rate, AOV, membership and repeat rate",
      "Growth opportunities sized by impact and effort"
    ]
  }
];

type Lane = { labels: string[]; title: string; body: string; img: string; alt: string };

const lanes: Lane[] = [
  {
    "labels": [
      "Naver",
      "SEO",
      "Social",
      "Content"
    ],
    "title": "Traffic",
    "img": "/images/ecommerce-creative-content-buying-guides.webp",
    "alt": "A large monitor on a wooden studio desk",
    "body": "Qualified sessions from Naver and Google search, social and creators, with category content written in the language shoppers actually search in."
  },
  {
    "labels": [
      "CRO",
      "UX",
      "Product pages"
    ],
    "title": "Conversion",
    "img": "/images/ecommerce-development-luxury-comforts-desktop.webp",
    "alt": "Desktop monitor showing an elegant modern furniture eCommerce storefront",
    "body": "More of that traffic buying, from familiar payments, clear delivery and return promises, and product pages that answer routine and sizing questions early."
  },
  {
    "labels": [
      "Kakao",
      "Email",
      "Membership"
    ],
    "title": "Repeat Revenue",
    "img": "/images/ecommerce-audit-seo.webp",
    "alt": "Laptop showing a search engine results page used to research category page demand",
    "body": "Second and third orders won through membership, points and lifecycle messaging — revenue no marketplace commission touches."
  }
];

const buildItemsA = [
  "New Cafe24 store setup — domain, payments, couriers, policies and launch checklist",
  "Design skin selection and customization with mobile performance budgets",
  "Global stores sequenced by demand, with language and currency done properly",
  "Migrations from Shopify, WooCommerce, custom stores and marketplace-only operations",
  "Enterprise and higher-touch service assessment against real volume"
];

const buildItemsB = [
  "Payment and courier integration — local gateways, easy-pay, labels and tracking",
  "API integrations — ERP, WMS, POS, CRM, Naver, Coupang and social channels",
  "App selection where the platform genuinely needs help",
  "Performance optimization for mobile-first Korean shoppers",
  "Tracking, feeds and analytics monitored through sale peaks"
];

const journeyLabels = ["Homepage", "Category", "Product", "Cart", "Checkout", "Purchase"];

const conversionCards: { title: string; items: string[] }[] = [
  {
    "title": "Discovery",
    "items": [
      "Navigation and categories in local language",
      "Search and filtering fast on mobile",
      "Event and bestseller merchandising"
    ]
  },
  {
    "title": "Product",
    "items": [
      "Price, coupon and points shown up front",
      "Options, stock and delivery messaging",
      "Reviews, routines and trust elements"
    ]
  },
  {
    "title": "Mobile & Cart",
    "items": [
      "Mobile UX and sticky purchase actions",
      "Free-shipping thresholds and set building",
      "Cross-sells that do not interrupt flow"
    ]
  },
  {
    "title": "Checkout & Testing",
    "items": [
      "Local payment options and delivery clarity",
      "A/B testing with a hypothesis and stop rule",
      "Rollout per store, monitored and documented"
    ]
  }
];

type StackCard = { icon: string; title: string; items: string[] };

const stackCards: StackCard[] = [
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Marketing",
    "items": [
      "Kakao, email and SMS",
      "Reviews and UGC",
      "Membership, points and referrals"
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
      "Couriers, labels and tracking",
      "Naver, Coupang and social connections"
    ]
  },
  {
    "icon": "fa-solid fa-headset",
    "title": "Customer Experience",
    "items": [
      "Site search and personalization",
      "Recommendations and merchandising",
      "Support, chat and returns"
    ]
  },
  {
    "icon": "fa-solid fa-database",
    "title": "Business Systems",
    "items": [
      "CRM",
      "ERP and warehouse systems",
      "Accounting and reconciliation"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Store, catalog, Naver and Google visibility, paid media, CRO, retention, payments, apps and channel setup. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Identify Growth Opportunities",
    "body": "Everything found, sized by likely revenue impact and effort per market."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan with a detailed first ninety days, Korean sale dates and named owners."
  },
  {
    "num": "04",
    "title": "Implement",
    "body": "Weekly delivery on a shared board, changes checked before they touch the live store."
  },
  {
    "num": "05",
    "title": "Measure & Optimize",
    "body": "Monthly reporting on revenue, conversion, AOV and repeat rate by market and channel."
  },
  {
    "num": "06",
    "title": "Scale",
    "body": "Budget into what proved out, and open the next global store once operations can carry it."
  }
];

const fitRows: { goal: string; fit: string }[] = [
  {
    "goal": "Launch in Korea",
    "fit": "Store setup — payments, couriers, policies, Korean catalog and launch checklist."
  },
  {
    "goal": "Take a K-brand global",
    "fit": "Global store, local payments, duties-aware pricing and SEO from day one."
  },
  {
    "goal": "Grow organic sales",
    "fit": "Cafe24 SEO for Naver and Google — technical base, category and product content."
  },
  {
    "goal": "Generate sales quickly",
    "fit": "Naver, Meta and TikTok paid media off clean feeds, structured for margin."
  },
  {
    "goal": "Improve conversion rate",
    "fit": "CRO — payments, product pages, membership offers and the checkout path."
  },
  {
    "goal": "Increase repeat purchases",
    "fit": "Kakao, email, points and membership lifecycle by segment."
  },
  {
    "goal": "Escape marketplace dependence",
    "fit": "Own-store traffic, list building and repeat revenue."
  },
  {
    "goal": "Scale an established operation",
    "fit": "Every lane and market on one plan, one forecast and one owner."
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
    "icon": "fa-solid fa-earth-asia",
    "title": "Korean Detail, Not Translation",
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
    "icon": "fa-solid fa-scale-balanced",
    "title": "Honest Platform Advice",
    "items": []
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "items": []
  }
];

const whyUsBodies = [
  "Every client sells products online, so the pattern library is specific to commerce.",
  "On Cafe24 these are inseparable; here they sit in one team, so the payment fix and campaign change land in the same week.",
  "Naver, Kakao, easy-pay, couriers and policy notices — the details a translated store misses are the work.",
  "Contribution after ad spend, fees and COGS, by market — not just ROAS.",
  "Analytics, the store and ad platforms reconciled before anyone argues about performance.",
  "Specialists per discipline, coordinated by one account lead who owns the number.",
  "If Shopify or a custom build fits your markets better, we will say so plainly.",
  "You own the store and data; reporting shows what moved, including failures."
];

type CaseStudy = {
  name: string; sub: string; img: string; alt: string; challenge: string;
  services: string; strategy: string; execution: string; result: string;
  metrics: { value: string; label: string }[];
};

const cases: CaseStudy[] = [
  {
    "name": "Han River Beauty",
    "sub": "Cafe24 — K-beauty, Korea and global",
    "img": "/images/bty-hero.webp",
    "alt": "Shelves stocked with skincare and cosmetics products",
    "challenge": "Strong domestic following, but a global store with translated claims, unfamiliar checkout and no searchable category content.",
    "services": "Cafe24 management, SEO and CRO.",
    "strategy": "Treat the global store as its own market — native routine content, familiar payments and duties-aware delivery promises.",
    "execution": "Catalog rewrite, payment and courier reconfiguration, product-page trust work and lifecycle flows.",
    "result": "Global own-store revenue grew across two launch cycles, with repeat orders moving off marketplaces.",
    "metrics": [
      {
        "value": "KO/EN",
        "label": "Localised stores"
      },
      {
        "value": "D2C",
        "label": "Repeat revenue"
      },
      {
        "value": "SEO",
        "label": "Naver + Google"
      }
    ]
  },
  {
    "name": "Seoul Atelier",
    "sub": "Cafe24 — fashion, Korea",
    "img": "/images/case-studies-lumen-atelier.webp",
    "alt": "Rail of neutral-toned garments in a bright clothing studio",
    "challenge": "Heavy design skin, overlapping pop-up apps and size information buried below long image stacks.",
    "services": "Development, CRO and retention.",
    "strategy": "Simplify the stack, surface sizing and exchange rules early, then build membership repeat between drops.",
    "execution": "App audit, performance work, product-page restructure and Kakao and email flows.",
    "result": "Faster mobile store and a member base that no longer depends on drop weekends.",
    "metrics": [
      {
        "value": "Mobile",
        "label": "Faster store"
      },
      {
        "value": "Apps",
        "label": "Consolidated"
      },
      {
        "value": "Members",
        "label": "Repeat buyers"
      }
    ]
  },
  {
    "name": "Bukchon Living",
    "sub": "Cafe24 — home goods, Korea",
    "img": "/images/fur-hero.webp",
    "alt": "A modern living room furnished around a large window",
    "challenge": "Own store, Smart Store and warehouse stock disagreeing, with oversells every promotion.",
    "services": "Integrations, operations and management.",
    "strategy": "One stock truth, channel rules per marketplace, and promotions modelled before they launch.",
    "execution": "ERP and channel integration, stock buffers, coupon and points redesign.",
    "result": "Promotions that sell through without cancellations eating the margin.",
    "metrics": [
      {
        "value": "Stock",
        "label": "Synced"
      },
      {
        "value": "Channels",
        "label": "One plan"
      },
      {
        "value": "Margin",
        "label": "Modelled"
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
    <div className="caf-card-head">
      <span className="caf-tile caf-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

export default function Cafe24AgencyPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero caf-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Cafe24 Agency</Pill>
              <h1>A Cafe24 Agency for Korean Brands and K-Beauty Stores Selling at Home and Abroad</h1>
              <p className="lead">Management, marketing, development and creative for South Korea&rsquo;s leading hosted storefront — the SaaS platform behind a very large share of Korean fashion, beauty and D2C brands — with the Naver, Kakao, payment and courier detail that decides whether a Korean store, or a K-brand&rsquo;s global store, actually converts.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row caf-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Cafe24 audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="caf-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/international-ecommerce-expansion-marketplace-apac-aisle.webp"
                  alt="Warehouse aisle with tall shelves of marketplace stock"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="caf-hero-stats">
                {heroStats.map((s) => (
                  <div className="caf-hero-stat" key={s.label}>
                    <span className="caf-hero-stat-icon">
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
      <section className="section caf-page">
        <div className="container">
          <div className="caf-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Cafe24 challenges we solve</h2>
            <p className="lead">A hosted platform removes servers and updates, but Korea adds its own work: Naver discovery, easy-pay checkout, fast couriers, membership culture and a design ecosystem that is Korean first. Most problems we inherit are those details left at their defaults.</p>
          </div>
          <div className="caf-prob-grid">
            {problems.map((p) => (
              <article className="caf-prob-card" key={p.title}>
                <span className="caf-tile caf-tile-orange caf-tile-lg">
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
      <section className="section section-soft caf-page">
        <div className="container">
          <div className="caf-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Cafe24 services</h2>
            <p className="lead">Eight services across the whole operation. Each links to the specialist page where the method lives — this page is about how they behave in Korea and in a K-brand&rsquo;s global markets.</p>
          </div>
          <div className="caf-services-grid">
            {services.map((s) => (
              <article className="caf-service-card" key={s.num}>
                <p className="caf-service-num">{s.num}</p>
                <CardHead icon={s.icon} title={s.title} href={s.href} />
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="caf-closing">Not sure where the money is leaking? A <Link href="/contact/">Cafe24 audit</Link> covers all eight plus payments, channels, apps and plan fit. Package detail is on the <Link href="/pricing/">pricing page</Link>.</p>
        </div>
      </section>

      {/* 4. Operations — Store Management */}
      <section className="section section-soft caf-page">
        <div className="container">
          <div className="caf-head">
            <Pill icon="fa-solid fa-compass" center>
              Operations
            </Pill>
            <h2>Cafe24 store management</h2>
            <p className="lead">Everything that has to happen every week, in every store and language, whether or not anyone has time for it. Documented, scheduled and visible on a shared board.</p>
          </div>
          <div className="caf-ops-grid">
            {opsCards.map((c) => (
              <article className="caf-ops-card" key={c.title}>
                <Image
                  className="caf-card-img"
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
          <p className="caf-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, tuned to Cafe24, Korean payments and channel fulfilment.</p>
        </div>
      </section>

      {/* 5. Growth Model */}
      <section className="section caf-page">
        <div className="container">
          <div className="caf-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center>
              Growth Model
            </Pill>
            <h2>Cafe24 marketing &amp; growth</h2>
            <p className="lead">Three lanes, three outcomes. The head start many Korean brands waste is intent already expressed on Naver and social — demand that rewards proper category content, not a lookbook with no text.</p>
          </div>
          <div className="caf-lanes-grid">
            {lanes.map((lane) => (
              <article className="caf-lane-card" key={lane.title}>
                <Image
                  className="caf-lane-img"
                  src={lane.img}
                  alt={lane.alt}
                  width={960}
                  height={640}
                />
                <div className="caf-lane-labels">
                  {lane.labels.map((label, i) => (
                    <span key={label} className="caf-lane-label-item">
                      <h4 className="caf-lane-chip">{label}</h4>
                      {i < lane.labels.length - 1 ? (
                        <i
                          className="fa-solid fa-arrow-right caf-lane-arrow"
                          aria-hidden="true"
                        />
                      ) : null}
                    </span>
                  ))}
                </div>
                <i className="fa-solid fa-arrow-down caf-lane-down" aria-hidden="true" />
                <h3>{lane.title}</h3>
                <p>{lane.body}</p>
              </article>
            ))}
          </div>
          <p className="caf-closing">Detail on each lane lives on <Link href="/ecommerce-marketing/">eCommerce marketing</Link>, <Link href="/conversion-rate-optimization/">CRO</Link> and <Link href="/email-retention-marketing/">email &amp; retention</Link>.</p>
        </div>
      </section>

      {/* 6. Build — Development */}
      <section className="section section-soft caf-page">
        <div className="container">
          <div className="caf-head">
            <Pill icon="fa-solid fa-code" center>
              Build
            </Pill>
            <h2>Cafe24 development &amp; technology</h2>
            <p className="lead">Cafe24 is hosted SaaS, so the work is design skins, apps, integrations and configuration within clear platform limits — planned around the operation, not custom code the checkout will not allow.</p>
          </div>
          <Image
            className="caf-build-img"
            src="/images/ecommerce-development-hero.webp"
            alt="Developer editing code on a laptop screen"
            width={1920}
            height={960}
          />
          <p className="caf-build-intro">Ten areas we work in on Cafe24. Payments, channel integrations and the app stack are where most engagements start, because that is where checkout friction and stock errors quietly accumulate.</p>
          <div className="caf-build-grid">
            <CheckList items={buildItemsA} />
            <CheckList items={buildItemsB} />
          </div>
          <p className="caf-closing">The full engineering process sits on our <Link href="/ecommerce-development/">eCommerce development &amp; technology</Link> page.</p>
        </div>
      </section>

      {/* 7. Conversion — CRO & Customer Experience */}
      <section className="section caf-page caf-navy">
        <div className="container">
          <div className="caf-head">
            <Pill icon="fa-solid fa-user-group" center tone="dark">
              Conversion
            </Pill>
            <h2>Cafe24 CRO &amp; customer experience</h2>
            <p className="lead">Every step leaks, and for different reasons at home and abroad — payments in one market, delivery and duties in another. We measure which step leaks most before changing anything.</p>
          </div>
          <div className="caf-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="caf-journey-item">
                <h4 className="caf-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i
                    className="fa-solid fa-arrow-right caf-journey-arrow"
                    aria-hidden="true"
                  />
                ) : null}
              </span>
            ))}
          </div>
          <div className="caf-conv-grid">
            {conversionCards.map((c) => (
              <article className="caf-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list caf-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="caf-closing caf-closing-navy">Hosted checkout limits customisation, which makes price, coupon, points and delivery messaging before checkout matter more. We change those against evidence, using the method on the <Link href="/conversion-rate-optimization/">CRO page</Link>.</p>
        </div>
      </section>

      {/* 8. Stack — Apps & Integrations */}
      <section className="section caf-page">
        <div className="container">
          <div className="caf-head">
            <Pill icon="fa-solid fa-screwdriver-wrench" center>
              Stack
            </Pill>
            <h2>Cafe24 apps &amp; integrations</h2>
            <p className="lead">We are vendor-neutral. Cafe24&rsquo;s app and design ecosystem is deep but Korean-centred, so each app has to earn its place — and some gaps are better solved with an integration than another subscription.</p>
          </div>
          <div className="caf-stack-grid">
            {stackCards.map((c) => (
              <article className="caf-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="caf-closing">Every engagement starts with an app and integration audit: payments, couriers, ERP, Naver, Coupang, reviews and messaging checked for overlap, cost and failure behaviour during a campaign.</p>
        </div>
      </section>

      {/* 9. How It Works — Process */}
      <section className="section section-soft caf-page">
        <div className="container">
          <div className="caf-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Cafe24 growth process</h2>
            <p className="lead">Six steps. The audit covers payments, channels and policy setup as well as marketing, because a missing easy-pay option can cap a whole store&rsquo;s conversion rate.</p>
          </div>
          <div className="caf-steps-grid">
            {steps.map((s) => (
              <article className="caf-step-card" key={s.num}>
                <p className="caf-step-num">{s.num}</p>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="caf-closing">The audit covers store, SEO, paid media, CRO, retention and technology together. In Korea the constraint is as often payment and channel setup as it is traffic.</p>
        </div>
      </section>

      {/* 10. Fit — Services by Business Goal */}
      <section className="section caf-page">
        <div className="container">
          <div className="caf-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Fit
            </Pill>
            <h2>Cafe24 services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter — one market done properly usually beats five launched thinly.</p>
          </div>
          <div className="caf-compare-head">
            <h4>Your goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div
              className={`caf-compare-row${i % 2 === 1 ? " caf-compare-row-alt" : ""}`}
              key={r.goal}
            >
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 11. Why Us */}
      <section className="section section-soft caf-page">
        <div className="container">
          <div className="caf-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us as your Cafe24 agency</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="caf-why-grid">
            {whyUs.map((w, i) => (
              <article className="caf-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{whyUsBodies[i]}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 12. Proof — Results / Case Studies */}
      <section className="section caf-page">
        <div className="container">
          <div className="caf-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Cafe24 results &amp; case studies</h2>
            <p className="lead">Three Korean-brand engagements with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="caf-case-grid">
            {cases.map((c) => (
              <article className="caf-case-card" key={c.name}>
                <Image
                  className="caf-case-img"
                  src={c.img}
                  alt={c.alt}
                  width={960}
                  height={640}
                />
                <h3>{c.name}</h3>
                <p className="caf-case-sub">{c.sub}</p>
                <div>
                  <p className="caf-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="caf-case-label">SERVICES USED</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="caf-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="caf-case-label">EXECUTION</p>
                  <p>{c.execution}</p>
                </div>
                <div>
                  <p className="caf-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="caf-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="caf-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row caf-case-btns">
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
      <section className="section caf-page">
        <div className="container">
          <div className="caf-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Cafe24 FAQs</h2>
            <p className="lead">Eight questions that come up in most Cafe24 conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 14. Final CTA */}
      <section className="section caf-page final-cta-blue caf-cta">
        <div className="container">
          <h2>Find out what your Cafe24 store is costing you</h2>
          <p className="lead">Book a Cafe24 audit. We will review the store, payments, channels, apps, integrations, SEO, paid media, conversion and retention, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row caf-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Cafe24 audit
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

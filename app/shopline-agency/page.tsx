import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "SHOPLINE Agency | Hong Kong & Southeast Asia Social Commerce",
  description: "SHOPLINE agency for Hong Kong, Taiwan and Southeast Asia: store management, social and live commerce, SEO, PPC, CRO, POS and retention, with honest plan advice.",
  alternates: { canonical: "https://dazzlecommerce.com/shopline-agency/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article", locale: "en_US", url: "https://dazzlecommerce.com/shopline-agency/", siteName: "Dazzle Commerce",
    title: "SHOPLINE Agency | Hong Kong & Southeast Asia Social Commerce", description: "SHOPLINE agency for Hong Kong, Taiwan and Southeast Asia: store management, social and live commerce, SEO, PPC, CRO, POS and retention, with honest plan advice.",
  },
  twitter: {
    card: "summary_large_image", title: "SHOPLINE Agency | Hong Kong & Southeast Asia Social Commerce", description: "SHOPLINE agency for Hong Kong, Taiwan and Southeast Asia: store management, social and live commerce, SEO, PPC, CRO, POS and retention, with honest plan advice.",
  },
  other: { "twitter:label1": "Time to read", "twitter:data1": "Less than a minute" },
};

const faqs: Faq[] = [
  {
    "q": "What is SHOPLINE?",
    "a": "SHOPLINE is an Asia-founded hosted commerce platform — started in Hong Kong in 2013 and now headquartered in Singapore — combining an online store, social and live commerce, POS, CRM and marketing automation. It is especially established in Hong Kong, Taiwan and Southeast Asia, where selling through social channels and chat is normal retail, not a side experiment."
  },
  {
    "q": "How much does SHOPLINE cost?",
    "a": "Generally, subscription plans by tier and market, plus payment processing, apps or add-on modules, POS hardware where relevant, messaging and any theme or integration work. Plan names, included modules and prices vary by country and change over time, so we scope total cost in your market rather than quoting a headline figure here."
  },
  {
    "q": "SHOPLINE or Shopify in Asia?",
    "a": "SHOPLINE's strength is regional depth: social and live commerce, chat selling, local payments and couriers, POS and support in Asian markets. Shopify has the larger global app and partner ecosystem and more storefront flexibility at higher tiers. If your customers buy through livestreams, WhatsApp and a physical shop, regional fit often wins; if Asia is one region of a global stack, we will say so."
  },
  {
    "q": "What does social and live commerce actually involve?",
    "a": "Catalogs connected to Facebook and Instagram, livestream selling with orders captured into the same system, chat and WhatsApp commerce, and promotions built for campaign moments. The platform can connect the channels; the work is presenters, run-of-show, stock discipline, fulfilment after a spike and following up buyers so a livestream becomes a customer list."
  },
  {
    "q": "Which local payment methods should we offer?",
    "a": "It depends on the market — cards and FPS-style transfers in Hong Kong, PayNow in Singapore, e-wallets and online banking across Malaysia and Southeast Asia, convenience-store and cash-based options in Taiwan, and instalments where shoppers expect them. We balance conversion, fees, settlement and fraud rather than switching everything on."
  },
  {
    "q": "Can SHOPLINE run our physical shops too?",
    "a": "Yes, POS and unified inventory are core to its pitch, including member systems across online and offline. The honest caveat is migration work: product data, barcodes, staff habits, returns across channels and accounting need planning before a shop floor depends on it."
  },
  {
    "q": "What are SHOPLINE's honest limits?",
    "a": "A smaller third-party app ecosystem than Shopify, theme and checkout constraints typical of SaaS, features that vary by market and plan, and reporting or B2B needs that may need integrations. For most Asian retail brands those limits cost less than stitching together separate store, POS and social tools."
  },
  {
    "q": "Who owns the store, data and accounts?",
    "a": "You do — store, domain, customer and product data, social and ad accounts, subject to your plan. We work under our own logins and document everything so it stays with you."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-earth-asia",
    "value": "HK/SEA",
    "label": "Asia-first commerce"
  },
  {
    "icon": "fa-solid fa-video",
    "value": "Live",
    "label": "Social commerce"
  },
  {
    "icon": "fa-solid fa-cash-register",
    "value": "POS",
    "label": "Online + offline"
  },
  {
    "icon": "fa-solid fa-cloud",
    "value": "SaaS",
    "label": "Hosted storefront"
  }
];

const heroChecks = [
  "Social and live selling built into the plan — Facebook, Instagram, WhatsApp and livestreams feeding one catalog and stock pool",
  "Local payments, couriers and languages configured per market, from Hong Kong and Taiwan to Singapore, Malaysia and beyond",
  "Online store, POS and marketplaces reconciled, so a shop, a livestream and Shopee never sell the same last unit"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-credit-card",
    "title": "Livestreams with no follow-up",
    "body": "A busy live, a spreadsheet of orders, and no list, retargeting or repeat offer afterwards."
  },
  {
    "icon": "fa-solid fa-language",
    "title": "Chat selling in chaos",
    "body": "WhatsApp and Messenger orders living in personal phones, invisible to stock and reporting."
  },
  {
    "icon": "fa-solid fa-truck-fast",
    "title": "Card-only checkout",
    "body": "No local wallets, transfers or cash-based options where shoppers expect them."
  },
  {
    "icon": "fa-solid fa-store",
    "title": "One store, five markets",
    "body": "Hong Kong pricing and delivery promises stretched across Southeast Asia."
  },
  {
    "icon": "fa-solid fa-puzzle-piece",
    "title": "Marketplace dependence",
    "body": "Shopee and Lazada rent you the customer while the own store builds nothing."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "POS and online disagree",
    "body": "Shop, store and marketplace stock drifting into oversells and refunds."
  },
  {
    "icon": "fa-solid fa-mobile-screen",
    "title": "Campaign spikes, then silence",
    "body": "9.9, 11.11 and 12.12 heroics with no evergreen traffic or retention between them."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Invisible in search",
    "body": "Category pages with no content in English, Chinese or local language to rank."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "App and module sprawl",
    "body": "Overlapping pop-ups, points and discount tools slowing mobile pages."
  },
  {
    "icon": "fa-solid fa-rotate-right",
    "title": "Promotions without margin",
    "body": "Vouchers, free shipping and live-only prices stacked past profitability."
  },
  {
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Mobile store, desktop thinking",
    "body": "Heavy banners for shoppers who live in social apps on phones."
  },
  {
    "icon": "fa-solid fa-users-slash",
    "title": "Split vendors",
    "body": "A social agency, a POS vendor and an internal team, nobody owning the outcome."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "SHOPLINE Management",
    "href": "/ecommerce-management/",
    "body": "Store, catalog, campaigns and channels managed on a documented weekly rhythm."
  },
  {
    "num": "02",
    "icon": "fa-solid fa-bullhorn",
    "title": "Social & Live Commerce",
    "href": "/ecommerce-marketing/",
    "body": "Facebook, Instagram, WhatsApp and livestream selling planned as revenue, not content."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "SHOPLINE SEO",
    "href": "/ecommerce-seo/",
    "body": "Technical, category and product optimization in each market's language."
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "PPC & Paid Advertising",
    "href": "/ecommerce-ppc/",
    "body": "Meta, Google and TikTok campaigns around regional campaign calendars."
  },
  {
    "num": "05",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "SHOPLINE CRO",
    "href": "/conversion-rate-optimization/",
    "body": "Product pages, payment messaging, cart and checkout path tested, not assumed."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-envelope-open-text",
    "title": "CRM & Retention",
    "href": "/email-retention-marketing/",
    "body": "Membership, points, email, SMS and WhatsApp lifecycle by market."
  },
  {
    "num": "07",
    "icon": "fa-solid fa-code",
    "title": "SHOPLINE Development",
    "href": "/ecommerce-development/",
    "body": "Themes, modules, API integrations and performance within SaaS limits."
  },
  {
    "num": "08",
    "icon": "fa-solid fa-camera",
    "title": "Creative & Content",
    "href": "/ecommerce-creative-content/",
    "body": "Live, social, product and campaign content made for Asian shoppers."
  }
];

type OpsCard = { icon: string; title: string; img: string; alt: string; items: string[] };

const opsCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-box-open",
    "title": "Products & Catalog",
    "img": "/images/shopee-tile-live.webp",
    "alt": "A group presenting in front of a camera",
    "items": [
      "Product, variant and price updates per market",
      "Categories and filters kept to a defined taxonomy",
      "Bundles, live sets and campaign collections",
      "Media and claim checks before publish"
    ]
  },
  {
    "icon": "fa-solid fa-sliders",
    "title": "Store & Channels",
    "img": "/images/ecommerce-web-design-category-template.webp",
    "alt": "A laptop on a plain surface showing an online store",
    "items": [
      "Payments, vouchers and member rules configured",
      "Social catalogs and marketplace feeds maintained",
      "Pages and banners in local language"
    ]
  },
  {
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Orders & Fulfilment",
    "img": "/images/ind-cross-parcel.webp",
    "alt": "Hands holding an export parcel with a customs declaration attached",
    "items": [
      "Order, chat and live sales monitored daily",
      "Courier, pickup and shop collection by zone",
      "Returns and exceptions reviewed weekly"
    ]
  },
  {
    "icon": "fa-solid fa-chart-column",
    "title": "Reporting",
    "img": "/images/ret-unbox.webp",
    "alt": "Hands holding a branded delivery box",
    "items": [
      "Sales by market, channel and payment method",
      "Live, social, POS and store performance together",
      "Opportunities sized by impact and effort"
    ]
  }
];

type Lane = { labels: string[]; title: string; body: string; img: string; alt: string };

const lanes: Lane[] = [
  {
    "labels": [
      "Social",
      "Live",
      "SEO",
      "Paid"
    ],
    "title": "Traffic",
    "img": "/images/lazada-tile-live.webp",
    "alt": "A camera capturing a live scene",
    "body": "Qualified sessions from social, livestreams, search and paid media, in the language and app each market actually shops in."
  },
  {
    "labels": [
      "CRO",
      "UX",
      "Chat"
    ],
    "title": "Conversion",
    "img": "/images/ecommerce-development-luxury-comforts-desktop.webp",
    "alt": "Desktop monitor showing an elegant modern furniture eCommerce storefront",
    "body": "More of that traffic buying, from local payments, honest delivery, and chat help that closes rather than delays."
  },
  {
    "labels": [
      "Members",
      "WhatsApp",
      "Email"
    ],
    "title": "Repeat Revenue",
    "img": "/images/ecommerce-audit-seo.webp",
    "alt": "Laptop showing a search engine results page used to research category page demand",
    "body": "Second orders through membership, points and lifecycle messaging — without paying a marketplace or the click again."
  }
];

const buildItemsA = [
  "New SHOPLINE setup — plan, domain, payments, couriers and launch checklist",
  "Theme selection and customization with mobile performance budgets",
  "Market stores for Hong Kong, Taiwan, Singapore, Malaysia and beyond",
  "Migrations from Shopify, WooCommerce, custom stores and marketplace-only operations",
  "POS and unified-inventory rollout planning for physical shops"
];

const buildItemsB = [
  "Payment and courier integration — local gateways, wallets, labels and tracking",
  "Social, live, chat and marketplace channel connections",
  "API integrations — ERP, WMS, CRM and accounting",
  "Performance optimization for mobile-first Asian shoppers",
  "Tracking and feeds monitored through campaign peaks"
];

const journeyLabels = ["Homepage", "Category", "Product", "Cart", "Checkout", "Purchase"];

const conversionCards: { title: string; items: string[] }[] = [
  {
    "title": "Discovery",
    "items": [
      "Navigation in local language",
      "Social catalog and search consistency",
      "Campaign and bestseller merchandising"
    ]
  },
  {
    "title": "Product",
    "items": [
      "Price, voucher and member price up front",
      "Variant, stock and delivery messaging",
      "Reviews, live clips and trust elements"
    ]
  },
  {
    "title": "Mobile & Cart",
    "items": [
      "Mobile UX and sticky purchase actions",
      "Free-shipping thresholds and bundles",
      "Chat help without losing the cart"
    ]
  },
  {
    "title": "Checkout & Testing",
    "items": [
      "Local payments and delivery clarity",
      "A/B testing with a stop rule",
      "Rollout per market, documented"
    ]
  }
];

type StackCard = { icon: string; title: string; items: string[] };

const stackCards: StackCard[] = [
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Marketing",
    "items": [
      "Email, SMS and WhatsApp",
      "Reviews and UGC",
      "Membership, points and referrals"
    ]
  },
  {
    "icon": "fa-solid fa-chart-simple",
    "title": "Analytics",
    "items": [
      "Tracking and server-side events",
      "Channel reporting and dashboards",
      "Attribution across live and store"
    ]
  },
  {
    "icon": "fa-solid fa-truck-fast",
    "title": "Operations",
    "items": [
      "Inventory and order management",
      "Couriers, labels and pickup",
      "Marketplace and POS connections"
    ]
  },
  {
    "icon": "fa-solid fa-headset",
    "title": "Customer Experience",
    "items": [
      "Search and personalization",
      "Recommendations and merchandising",
      "Chat, helpdesk and returns"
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
    "body": "Store, social and live channels, POS, SEO, paid media, CRO, retention, payments and stock. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Identify Growth Opportunities",
    "body": "Findings sized by revenue impact and effort per market and channel."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "Twelve months with a detailed first ninety days and the regional campaign calendar built in."
  },
  {
    "num": "04",
    "title": "Implement",
    "body": "Weekly delivery on a shared board, checked before changes touch the live store."
  },
  {
    "num": "05",
    "title": "Measure & Optimize",
    "body": "Monthly reporting by market, channel and payment method, plus what changes next."
  },
  {
    "num": "06",
    "title": "Scale",
    "body": "Budget into what proved out; open the next market or shop once operations can carry it."
  }
];

const fitRows: { goal: string; fit: string }[] = [
  {
    "goal": "Launch in Hong Kong or SEA",
    "fit": "Store setup — payments, couriers, local catalog and launch checklist."
  },
  {
    "goal": "Sell through live and social",
    "fit": "Channel setup, run-of-show, stock discipline and follow-up flows."
  },
  {
    "goal": "Unify shops and online",
    "fit": "POS, inventory and membership on one system."
  },
  {
    "goal": "Grow organic sales",
    "fit": "SHOPLINE SEO — technical base and local-language category content."
  },
  {
    "goal": "Generate sales quickly",
    "fit": "Meta, TikTok and Google paid media around campaign dates."
  },
  {
    "goal": "Improve conversion rate",
    "fit": "CRO — payments, product pages, chat and checkout path."
  },
  {
    "goal": "Increase repeat purchases",
    "fit": "Membership, WhatsApp and email lifecycle by segment."
  },
  {
    "goal": "Escape marketplace dependence",
    "fit": "Own-store traffic, list building and repeat revenue."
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
    "title": "Asian Detail, Not Translation",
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
  "Every client sells products online; the pattern library is commerce-specific.",
  "Store, social and POS in one team, so fixes land in the same week.",
  "Wallets, chat selling, campaign dates and local language are the work, not a footnote.",
  "Contribution after ads, vouchers, fees and COGS — not just ROAS.",
  "Live, social, POS and store numbers reconciled before decisions.",
  "Specialists per discipline under one account lead.",
  "If Shopify or a custom build fits better, we will say so.",
  "You own store and data; reporting shows failures too."
];

type CaseStudy = {
  name: string; sub: string; img: string; alt: string; challenge: string;
  services: string; strategy: string; execution: string; result: string;
  metrics: { value: string; label: string }[];
};

const cases: CaseStudy[] = [
  {
    "name": "Harbour Beauty Co.",
    "sub": "SHOPLINE — beauty, Hong Kong",
    "img": "/images/bty-hero.webp",
    "alt": "Shelves stocked with skincare and cosmetics products",
    "challenge": "Popular livestreams, but orders in spreadsheets and no member list afterwards.",
    "services": "Social commerce, CRM and management.",
    "strategy": "Connect live selling to one catalog, then turn viewers into members with follow-up flows.",
    "execution": "Channel integration, live run-of-show, points and WhatsApp lifecycle.",
    "result": "Live revenue kept its spike and gained a repeat base between streams.",
    "metrics": [
      {
        "value": "Live",
        "label": "Connected"
      },
      {
        "value": "Members",
        "label": "Growing"
      },
      {
        "value": "CRM",
        "label": "Follow-up"
      }
    ]
  },
  {
    "name": "Straits Living",
    "sub": "SHOPLINE — home goods, Singapore and Malaysia",
    "img": "/images/elc-hero.webp",
    "alt": "A retail display of headphones, audio devices and a speaker",
    "challenge": "One store stretched across two markets with wrong payments and delivery promises.",
    "services": "Market stores, integrations and CRO.",
    "strategy": "Each market its own pricing, wallets, couriers and language.",
    "execution": "Second store, stock integration and local payment setup.",
    "result": "The second market began converting like a local store.",
    "metrics": [
      {
        "value": "2",
        "label": "Market stores"
      },
      {
        "value": "Wallets",
        "label": "Local pay"
      },
      {
        "value": "Stock",
        "label": "Synced"
      }
    ]
  },
  {
    "name": "Atelier Mei",
    "sub": "SHOPLINE — fashion, Taiwan",
    "img": "/images/case-studies-lumen-atelier.webp",
    "alt": "Rail of neutral-toned garments in a bright clothing studio",
    "challenge": "Shop and online stock disagreeing every campaign, refunds following.",
    "services": "POS rollout, operations and retention.",
    "strategy": "One stock truth across shop floor, store and social.",
    "execution": "POS migration, barcode cleanup, campaign stock buffers and member flows.",
    "result": "Campaigns that sell through without oversell refunds.",
    "metrics": [
      {
        "value": "POS",
        "label": "Unified"
      },
      {
        "value": "Stock",
        "label": "One truth"
      },
      {
        "value": "Members",
        "label": "Online + shop"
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
    <div className="shl-card-head">
      <span className="shl-tile shl-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

export default function ShoplineAgencyPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero shl-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">SHOPLINE Agency</Pill>
              <h1>A SHOPLINE Agency for Brands Selling Across Hong Kong and Southeast Asia</h1>
              <p className="lead">Management, social and live commerce, development and creative for the Asia-founded hosted platform — born in Hong Kong, strong across Taiwan and Southeast Asia — where the store, livestream, chat, POS and marketplace have to behave as one business.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row shl-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a SHOPLINE audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="shl-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/shopee-hero.webp"
                  alt="Busy Southeast Asian night market lined with stalls"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="shl-hero-stats">
                {heroStats.map((s) => (
                  <div className="shl-hero-stat" key={s.label}>
                    <span className="shl-hero-stat-icon">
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
      <section className="section shl-page">
        <div className="container">
          <div className="shl-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>SHOPLINE challenges we solve</h2>
            <p className="lead">Hosted SaaS removes servers, but Asia adds its own work: live selling, WhatsApp orders, local wallets, campaign calendars and shops that share stock with the store. Most problems we inherit are channels connected in name only.</p>
          </div>
          <div className="shl-prob-grid">
            {problems.map((p) => (
              <article className="shl-prob-card" key={p.title}>
                <span className="shl-tile shl-tile-orange shl-tile-lg">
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
      <section className="section section-soft shl-page">
        <div className="container">
          <div className="shl-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our SHOPLINE services</h2>
            <p className="lead">Eight services across the whole operation. Each links to the specialist page where the method lives — this page is about how they behave in Hong Kong, Taiwan and Southeast Asia.</p>
          </div>
          <div className="shl-services-grid">
            {services.map((s) => (
              <article className="shl-service-card" key={s.num}>
                <p className="shl-service-num">{s.num}</p>
                <CardHead icon={s.icon} title={s.title} href={s.href} />
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="shl-closing">Not sure where the money is leaking? A <Link href="/contact/">SHOPLINE audit</Link> covers all eight plus channels, POS and payments. Package detail is on the <Link href="/pricing/">pricing page</Link>.</p>
        </div>
      </section>

      {/* 4. Operations — Store Management */}
      <section className="section section-soft shl-page">
        <div className="container">
          <div className="shl-head">
            <Pill icon="fa-solid fa-compass" center>
              Operations
            </Pill>
            <h2>SHOPLINE store &amp; channel management</h2>
            <p className="lead">Everything that has to happen every week, in every market and channel, whether or not anyone has time for it. Documented, scheduled and visible on a shared board.</p>
          </div>
          <div className="shl-ops-grid">
            {opsCards.map((c) => (
              <article className="shl-ops-card" key={c.title}>
                <Image
                  className="shl-card-img"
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
          <p className="shl-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, tuned to SHOPLINE, social selling and unified stock.</p>
        </div>
      </section>

      {/* 5. Growth Model */}
      <section className="section shl-page">
        <div className="container">
          <div className="shl-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center>
              Growth Model
            </Pill>
            <h2>SHOPLINE marketing &amp; growth</h2>
            <p className="lead">Three lanes, three outcomes. The head start many brands waste is attention already earned in social and live — audiences that reward a store ready to catch them.</p>
          </div>
          <div className="shl-lanes-grid">
            {lanes.map((lane) => (
              <article className="shl-lane-card" key={lane.title}>
                <Image
                  className="shl-lane-img"
                  src={lane.img}
                  alt={lane.alt}
                  width={960}
                  height={640}
                />
                <div className="shl-lane-labels">
                  {lane.labels.map((label, i) => (
                    <span key={label} className="shl-lane-label-item">
                      <h4 className="shl-lane-chip">{label}</h4>
                      {i < lane.labels.length - 1 ? (
                        <i
                          className="fa-solid fa-arrow-right shl-lane-arrow"
                          aria-hidden="true"
                        />
                      ) : null}
                    </span>
                  ))}
                </div>
                <i className="fa-solid fa-arrow-down shl-lane-down" aria-hidden="true" />
                <h3>{lane.title}</h3>
                <p>{lane.body}</p>
              </article>
            ))}
          </div>
          <p className="shl-closing">Detail on each lane lives on <Link href="/ecommerce-marketing/">eCommerce marketing</Link>, <Link href="/conversion-rate-optimization/">CRO</Link> and <Link href="/email-retention-marketing/">email &amp; retention</Link>.</p>
        </div>
      </section>

      {/* 6. Build — Development */}
      <section className="section section-soft shl-page">
        <div className="container">
          <div className="shl-head">
            <Pill icon="fa-solid fa-code" center>
              Build
            </Pill>
            <h2>SHOPLINE development &amp; technology</h2>
            <p className="lead">SHOPLINE is hosted SaaS, so the work is themes, modules, integrations and configuration within clear limits — planned around shops and channels, not custom code for its own sake.</p>
          </div>
          <Image
            className="shl-build-img"
            src="/images/ecommerce-development-hero.webp"
            alt="Developer editing code on a laptop screen"
            width={1920}
            height={960}
          />
          <p className="shl-build-intro">Ten areas we work in on SHOPLINE. Channels, payments and stock are where most engagements start, because that is where live spikes and shop floors quietly break a store.</p>
          <div className="shl-build-grid">
            <CheckList items={buildItemsA} />
            <CheckList items={buildItemsB} />
          </div>
          <p className="shl-closing">The full engineering process sits on our <Link href="/ecommerce-development/">eCommerce development &amp; technology</Link> page.</p>
        </div>
      </section>

      {/* 7. Conversion — CRO & Customer Experience */}
      <section className="section shl-page shl-navy">
        <div className="container">
          <div className="shl-head">
            <Pill icon="fa-solid fa-user-group" center tone="dark">
              Conversion
            </Pill>
            <h2>SHOPLINE CRO &amp; customer experience</h2>
            <p className="lead">Every step leaks, differently in each market — payments in one, delivery in another, chat delay in a third. We measure which leaks most before changing anything.</p>
          </div>
          <div className="shl-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="shl-journey-item">
                <h4 className="shl-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i
                    className="fa-solid fa-arrow-right shl-journey-arrow"
                    aria-hidden="true"
                  />
                ) : null}
              </span>
            ))}
          </div>
          <div className="shl-conv-grid">
            {conversionCards.map((c) => (
              <article className="shl-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list shl-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="shl-closing shl-closing-navy">Hosted checkout limits customisation, which makes price, voucher, member and delivery messaging before checkout matter more. We change those against evidence, using the method on the <Link href="/conversion-rate-optimization/">CRO page</Link>.</p>
        </div>
      </section>

      {/* 8. Stack — Apps & Integrations */}
      <section className="section shl-page">
        <div className="container">
          <div className="shl-head">
            <Pill icon="fa-solid fa-screwdriver-wrench" center>
              Stack
            </Pill>
            <h2>SHOPLINE apps &amp; integrations</h2>
            <p className="lead">We are vendor-neutral. SHOPLINE bundles much natively, so each add-on has to earn its place — and some gaps are better solved with an integration than another subscription.</p>
          </div>
          <div className="shl-stack-grid">
            {stackCards.map((c) => (
              <article className="shl-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="shl-closing">Every engagement starts with a module and integration audit: payments, couriers, POS, marketplaces, chat and CRM checked for overlap, cost and campaign-day failure behaviour.</p>
        </div>
      </section>

      {/* 9. How It Works — Process */}
      <section className="section section-soft shl-page">
        <div className="container">
          <div className="shl-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our SHOPLINE growth process</h2>
            <p className="lead">Six steps. The audit covers channels, POS and stock as well as marketing, because a disconnected livestream can cap a whole brand&rsquo;s repeat revenue.</p>
          </div>
          <div className="shl-steps-grid">
            {steps.map((s) => (
              <article className="shl-step-card" key={s.num}>
                <p className="shl-step-num">{s.num}</p>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="shl-closing">The audit covers store, channels, SEO, paid media, CRO, retention and technology together. In Asia the constraint is as often stock and follow-up as it is traffic.</p>
        </div>
      </section>

      {/* 10. Fit — Services by Business Goal */}
      <section className="section shl-page">
        <div className="container">
          <div className="shl-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Fit
            </Pill>
            <h2>SHOPLINE services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter — one market and channel done properly beats five launched thinly.</p>
          </div>
          <div className="shl-compare-head">
            <h4>Your goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div
              className={`shl-compare-row${i % 2 === 1 ? " shl-compare-row-alt" : ""}`}
              key={r.goal}
            >
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 11. Why Us */}
      <section className="section section-soft shl-page">
        <div className="container">
          <div className="shl-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us as your SHOPLINE agency</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="shl-why-grid">
            {whyUs.map((w, i) => (
              <article className="shl-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{whyUsBodies[i]}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 12. Proof — Results / Case Studies */}
      <section className="section shl-page">
        <div className="container">
          <div className="shl-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>SHOPLINE results &amp; case studies</h2>
            <p className="lead">Three Asian retail engagements with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="shl-case-grid">
            {cases.map((c) => (
              <article className="shl-case-card" key={c.name}>
                <Image
                  className="shl-case-img"
                  src={c.img}
                  alt={c.alt}
                  width={960}
                  height={640}
                />
                <h3>{c.name}</h3>
                <p className="shl-case-sub">{c.sub}</p>
                <div>
                  <p className="shl-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="shl-case-label">SERVICES USED</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="shl-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="shl-case-label">EXECUTION</p>
                  <p>{c.execution}</p>
                </div>
                <div>
                  <p className="shl-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="shl-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="shl-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row shl-case-btns">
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
      <section className="section shl-page">
        <div className="container">
          <div className="shl-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>SHOPLINE FAQs</h2>
            <p className="lead">Eight questions that come up in most SHOPLINE conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 14. Final CTA */}
      <section className="section shl-page final-cta-blue shl-cta">
        <div className="container">
          <h2>Find out what your SHOPLINE store is costing you</h2>
          <p className="lead">Book a SHOPLINE audit. We will review store, social and live channels, POS, payments, apps, SEO, paid media, conversion and retention, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row shl-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a SHOPLINE audit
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

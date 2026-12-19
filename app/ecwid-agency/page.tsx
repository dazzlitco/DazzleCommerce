import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Ecwid Agency | Management & Growth | Dazzle Commerce",
  description: "Ecwid agency for store management, marketing, SEO, PPC, CRO, retention and multichannel selling. One team running your Ecwid by Lightspeed store end to end.",
  alternates: { canonical: "https://dazzlecommerce.com/ecwid-agency/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/ecwid-agency/",
    siteName: "Dazzle Commerce",
    title: "Ecwid Agency | Management & Growth | Dazzle Commerce",
    description: "Ecwid agency for store management, marketing, SEO, PPC, CRO, retention and multichannel selling. One team running your Ecwid by Lightspeed store end to end.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ecwid Agency | Management & Growth | Dazzle Commerce",
    description: "Ecwid agency for store management, marketing, SEO, PPC, CRO, retention and multichannel selling. One team running your Ecwid by Lightspeed store end to end.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "How does Ecwid pricing work?",
    "a": "Ecwid is a hosted subscription service: paid plans scale mainly by how many products you sell and which features you need, from a small entry tier for a handful of products up to unlimited catalogs. Ecwid charges no setup or transaction fees of its own on any plan — you still pay your payment provider's processing rate on each order. We will map your catalog and channel plans to the right tier so you are not paying for headroom you do not use, or hitting a product cap mid-campaign."
  },
  {
    "q": "Do we need a website already to use Ecwid?",
    "a": "No. Ecwid can be embedded into an existing site — WordPress, Wix, Squarespace or plain HTML — or run standalone on its Instant Site builder with its own domain. Many merchants start embedded to keep the content and rankings they already have, then expand channels from the same catalog. We will recommend based on what your current site is worth to you."
  },
  {
    "q": "Can Ecwid sell on social media and marketplaces too?",
    "a": "Yes, on the plans that include those channels. The same catalog can feed Facebook and Instagram shops and major marketplaces, with orders managed in one place. The work is in feed quality, channel-specific merchandising and margin discipline, which is where we come in."
  },
  {
    "q": "We outgrew our plan's product limit. Now what?",
    "a": "That is a good problem, and a common one. First we audit the catalog — dead products and duplicates often free up surprising headroom. Then we cost the next tier against the revenue the extra products and features unlock. If you have genuinely outgrown Ecwid itself, we will plan a migration rather than pretend otherwise."
  },
  {
    "q": "Can you make an embedded Ecwid store look like part of our site?",
    "a": "Yes. The storefront can be styled to match your brand, and the surrounding pages — category content, buying guides, landing pages — are where conversion is usually won. Most embedded stores look bolted-on because nobody designed the join. We design the join."
  },
  {
    "q": "Does Ecwid work for in-person selling as well?",
    "a": "It can, through Lightspeed point-of-sale integration on higher plans, keeping online and in-store inventory in sync. If you sell at markets, events or a physical shop, we will set up the catalog so one stock count serves every channel."
  },
  {
    "q": "Can you migrate us to or from Ecwid?",
    "a": "Both directions. Migrations are scoped as projects: product and customer data, URL mapping and redirects where your site structure allows, channel reconnection, and a rankings-protection plan agreed before anything moves."
  },
  {
    "q": "Who owns the store and the accounts?",
    "a": "You do, always — the Ecwid account, the domain, the ad accounts and the email platform. We work under our own logins. If we part ways, our access is removed and everything stays with you, documented."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-mobile-screen",
    "value": "+46%",
    "label": "Mobile conversion"
  },
  {
    "icon": "fa-solid fa-share-nodes",
    "value": "4",
    "label": "Channels, one catalog"
  },
  {
    "icon": "fa-solid fa-chart-column",
    "value": "+37%",
    "label": "Organic revenue"
  },
  {
    "icon": "fa-solid fa-rotate-right",
    "value": "+28%",
    "label": "Repeat rate"
  }
];

const heroChecks = [
  "Store embedded cleanly in your existing site, or an Instant Site built to look like a flagship",
  "Catalog, channels and plan limits managed deliberately, so growth does not hit a ceiling by surprise",
  "Reporting on revenue, contribution margin and repeat rate across every channel you sell on"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-puzzle-piece",
    "title": "A store that looks bolted on",
    "body": "The cart works, but it visibly belongs to a different website — different fonts, different spacing, different trust level."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Catalog at the plan ceiling",
    "body": "Product limits reached mid-season, dead listings eating the allowance, and an upgrade decision nobody has costed."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Invisible to search",
    "body": "Product pages with no supporting content, thin descriptions and no category strategy, so Google sends buyers elsewhere."
  },
  {
    "icon": "fa-solid fa-mobile-screen",
    "title": "Mobile afterthought",
    "body": "Most traffic arrives on phones, but the store was only ever checked on a desktop monitor in the office."
  },
  {
    "icon": "fa-solid fa-share-nodes",
    "title": "Channels half-connected",
    "body": "A Facebook shop with stale prices, a marketplace feed nobody maintains, and orders reconciled by hand."
  },
  {
    "icon": "fa-solid fa-cart-arrow-down",
    "title": "Checkout drop-off",
    "body": "Shipping costs and delivery times revealed too late, and payment options that ignore how your customers actually pay."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Product imagery that undersells",
    "body": "Supplier photos and phone snapshots competing against brands that treat imagery as a sales tool."
  },
  {
    "icon": "fa-solid fa-envelope-open-text",
    "title": "No retention engine",
    "body": "Abandoned-cart and post-purchase emails never switched on, so every order has to be won from scratch."
  },
  {
    "icon": "fa-solid fa-chart-column",
    "title": "Reporting by gut feel",
    "body": "Sales visible in the dashboard, but no view of margin, channel contribution or repeat rate to decide anything with."
  },
  {
    "icon": "fa-solid fa-tag",
    "title": "Promotions without a plan",
    "body": "Discount codes handed out reactively, training customers to wait and quietly eroding margin."
  },
  {
    "icon": "fa-solid fa-truck-fast",
    "title": "Shipping set up once, wrongly",
    "body": "Flat rates that lose money on heavy orders and scare off small ones, untouched since launch day."
  },
  {
    "icon": "fa-solid fa-users-slash",
    "title": "Nobody owns growth",
    "body": "A web designer for the site, nobody for the store, and marketing done in the gaps between other jobs."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Ecwid Management",
    "href": "/ecommerce-management/",
    "body": "Day-to-day store, catalog, merchandising and channel management on a documented weekly rhythm."
  },
  {
    "num": "02",
    "icon": "fa-solid fa-bullhorn",
    "title": "Ecwid Marketing",
    "href": "/ecommerce-marketing/",
    "body": "Integrated acquisition and growth across search, paid, social, email and content."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Ecwid SEO",
    "href": "/ecommerce-seo/",
    "body": "Technical, category and product optimization, plus the supporting content an embedded store needs to rank."
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Ecwid PPC & Paid Advertising",
    "href": "/ecommerce-ppc/",
    "body": "Google Search, Shopping, Performance Max and Meta, running off a product feed that is actually maintained."
  },
  {
    "num": "05",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Ecwid CRO",
    "href": "/conversion-rate-optimization/",
    "body": "Product pages, storefront design, cart and checkout optimization, tested rather than assumed."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-envelope-open-text",
    "title": "Ecwid Email & Retention",
    "href": "/email-retention-marketing/",
    "body": "Lifecycle marketing and automation — abandoned cart, post-purchase and win-back — switched on and tuned."
  },
  {
    "num": "07",
    "icon": "fa-solid fa-code",
    "title": "Ecwid Development",
    "href": "/ecommerce-development/",
    "body": "Storefront styling, Instant Site builds, app integrations and channel connections done properly."
  },
  {
    "num": "08",
    "icon": "fa-solid fa-camera",
    "title": "Ecwid Creative & Content",
    "href": "/ecommerce-creative-content/",
    "body": "Product, campaign and social creative that makes a small catalog look like a considered brand."
  }
];

type OpsCard = { icon: string; title: string; img: string; alt: string; items: string[] };

const opsCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-box-open",
    "title": "Products & Catalog",
    "img": "/images/ecommerce-app-development-browse-and-buy.webp",
    "alt": "Hand holding a phone showing a red dress product page",
    "items": [
      "Product updates, launches and end-of-life handling within plan limits",
      "Categories kept to a defined structure rather than growing wild",
      "Merchandising — featured products, bundles and related items",
      "Options and variations standardised so feeds and channels behave"
    ]
  },
  {
    "icon": "fa-solid fa-sliders",
    "title": "Store Operations",
    "img": "/images/bty-socialproof.webp",
    "alt": "Woman applying makeup in front of a ring light",
    "items": [
      "Store administration, tax, shipping zones and payment settings",
      "Coupons, promotions and campaign landing pages",
      "Content updates — pages, banners and navigation around the store"
    ]
  },
  {
    "icon": "fa-solid fa-shield-halved",
    "title": "Maintenance & Optimization",
    "img": "/images/ecommerce-web-design-product-template.webp",
    "alt": "Laptop showing an online store product page beside a notebook",
    "items": [
      "Plan and feature reviews so limits never surprise a campaign",
      "App and channel connection health checks",
      "Storefront speed, image and mobile experience monitoring"
    ]
  },
  {
    "icon": "fa-solid fa-chart-column",
    "title": "Reporting",
    "img": "/images/ecommerce-creative-content-harvest-table.webp",
    "alt": "Cardboard gift boxes with folded tissue paper on a table",
    "items": [
      "Sales by channel, category and product with period comparison",
      "Store performance — conversion rate, AOV, sessions and repeat rate",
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
    "img": "/images/ecommerce-creative-content-social-graphics.webp",
    "alt": "Laptop showing a payments page with card logos on a bed",
    "body": "Qualified sessions from commercial and research intent, with category content and guides built around the store rather than hoping product pages rank alone."
  },
  {
    "labels": [
      "CRO",
      "UX",
      "Product pages"
    ],
    "title": "Conversion",
    "img": "/images/ret-email.webp",
    "alt": "Hand holding a phone showing an email inbox beside a coffee cup",
    "body": "More of that traffic buying, from research-led work on product pages, storefront design, shipping clarity and a checkout matched to how customers pay."
  },
  {
    "labels": [
      "Email",
      "SMS",
      "Retention"
    ],
    "title": "Repeat Revenue",
    "img": "/images/ecommerce-app-development-one-tap-reorder.webp",
    "alt": "Hands holding a phone showing a shopping app inside a store",
    "body": "Second and third orders won without paying for the click again, using the automation Ecwid includes but most stores never switch on."
  }
];

const buildItemsA = [
  "Ecwid store setup — embedded in your existing site or standalone Instant Site",
  "Storefront styling and design that matches your brand properly",
  "Catalog build — products, options, categories and shipping rules",
  "Migrations to and from Shopify, WooCommerce, Wix and custom carts",
  "Custom landing pages and content hubs around the store"
];

const buildItemsB = [
  "App Market selection and integration, without stacking duplicates",
  "Channel connections — social shops, marketplaces and point of sale",
  "Payment, tax and shipping configuration per market",
  "Performance and mobile experience optimization",
  "Plan reviews, analytics setup and tracking reconciliation"
];

const journeyLabels = ["Homepage", "Category", "Product", "Cart", "Checkout", "Purchase"];

const conversionCards: { title: string; items: string[] }[] = [
  {
    "title": "Discovery",
    "items": [
      "Navigation between site content and store",
      "Product discovery, search and category structure",
      "Category page layout, content and sort logic"
    ]
  },
  {
    "title": "Product",
    "items": [
      "Product page structure and content order",
      "Imagery, variation selection and stock messaging",
      "Trust elements — reviews, guarantees, delivery promise"
    ]
  },
  {
    "title": "Mobile & Cart",
    "items": [
      "Mobile UX, tap targets and sticky add-to-cart",
      "Cart behaviour and the continue-shopping path",
      "Bundles and related products that do not interrupt the flow"
    ]
  },
  {
    "title": "Checkout & Testing",
    "items": [
      "Shipping and delivery clarity before checkout",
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
      "Inventory and purchasing",
      "Shipping, rates and labels",
      "Fulfillment and 3PL connections"
    ]
  },
  {
    "icon": "fa-solid fa-headset",
    "title": "Customer Experience",
    "items": [
      "Site search and filtering",
      "Personalization and recommendations",
      "Support, helpdesk and returns"
    ]
  },
  {
    "icon": "fa-solid fa-database",
    "title": "Business Systems",
    "items": [
      "CRM",
      "Point of sale",
      "Accounting and reconciliation"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Store, catalog, SEO, paid media, CRO and retention, plus plan fit, apps, channels and tracking. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Identify Growth Opportunities",
    "body": "Everything the audit found, sized by likely revenue impact and effort, so sequencing is argued on evidence rather than preference."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan with a detailed first ninety days, named owners, a measurement framework and the numbers we expect to move."
  },
  {
    "num": "04",
    "title": "Implement",
    "body": "Weekly delivery against a shared board, with changes staged and checked before they reach customers."
  },
  {
    "num": "05",
    "title": "Measure & Optimize",
    "body": "Monthly reporting on revenue, conversion rate, AOV, repeat rate and channel contribution, plus what we learned and what changes."
  },
  {
    "num": "06",
    "title": "Scale",
    "body": "Budget and effort into what proved out, cut what did not, and add channels or markets once the catalog can carry them."
  }
];

const fitRows: { goal: string; fit: string }[] = [
  {
    "goal": "Add a store to our website",
    "fit": "Design & development — Ecwid setup, storefront styling, catalog build and launch checklist."
  },
  {
    "goal": "Grow organic sales",
    "fit": "Ecwid SEO — technical foundation, category and product optimization, and content that earns non-brand traffic."
  },
  {
    "goal": "Generate sales quickly",
    "fit": "PPC & Shopping — feed hygiene first, then Search, Shopping and Performance Max structured for margin."
  },
  {
    "goal": "Sell on social and marketplaces",
    "fit": "Channel expansion — social shops and marketplace feeds merchandised from the same catalog."
  },
  {
    "goal": "Improve conversion rate",
    "fit": "Ecwid CRO — research, prioritised hypotheses and testing across product pages, cart and checkout."
  },
  {
    "goal": "Increase repeat purchases",
    "fit": "Email & retention — lifecycle flows, segmentation, post-purchase and win-back programmes."
  },
  {
    "goal": "Manage day-to-day operations",
    "fit": "Ecwid management — catalog, promotions, content, channels, plan reviews and reporting."
  },
  {
    "goal": "Scale an established store",
    "fit": "Integrated growth strategy — every lane and channel running on one plan, one forecast and one owner."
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
    "title": "We Own the Plan-Fit Question",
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
  "On Ecwid the website, the store and the channels are one system. Here they sit in one team, so changes land together.",
  "Plan tier, product limits, apps and channel connections are reviewed inside the engagement, not left to surprise you.",
  "We report contribution after ad spend and COGS, by channel — not just ROAS. Less flattering, more useful.",
  "One agreed measurement setup, so analytics, Ecwid and the ad platforms are reconciled before anyone argues about performance.",
  "Specialists per discipline rather than generalists spread thin, coordinated by one account lead who owns the number.",
  "Staged changes, checked tracking and documented configuration. No experiments run live on your best customers.",
  "You own the store and every account. Reporting shows what we did, what it cost and what moved — including failures."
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
    "name": "Glow Theory",
    "sub": "Ecwid — skincare, embedded in WordPress, UK",
    "img": "/images/case-studies-sabaa-beauty.webp",
    "alt": "Skincare oil bottles and a cream jar among dried leaves",
    "challenge": "A well-read beauty blog with an Ecwid store that looked like it belonged to someone else. Traffic was strong; store conversion was half the site average.",
    "services": "Storefront design, CRO and SEO.",
    "strategy": "Design the join between content and cart, then give product pages the supporting content search engines and shoppers both want.",
    "execution": "Storefront restyled to the brand, category content hubs built around routines, product template rebuilt with reviews and delivery clarity.",
    "result": "Mobile conversion up 46%, organic revenue up 37% in seven months, and the store finally looks like part of the brand.",
    "metrics": [
      {
        "value": "+46%",
        "label": "Mobile conversion"
      },
      {
        "value": "+37%",
        "label": "Organic revenue"
      },
      {
        "value": "+15%",
        "label": "AOV"
      }
    ]
  },
  {
    "name": "BlendBar",
    "sub": "Ecwid — supplements, online + retail counter, US",
    "img": "/images/case-nutriblend.webp",
    "alt": "Customer paying by card at a shop counter with shelves behind",
    "challenge": "Online and in-store stock counted separately, a catalog squeezed against its plan limit, and no abandoned-cart or post-purchase automation at all.",
    "services": "Ecwid management, channel setup and email & retention.",
    "strategy": "One catalog and one stock count for every channel, then switch on the retention engine the plan already included.",
    "execution": "Catalog audit freeing plan headroom, point-of-sale sync, social shop reconnection and eight lifecycle flows.",
    "result": "Repeat purchase rate up 28%, stock discrepancies near zero, and the plan upgrade deferred by a year at no cost to growth.",
    "metrics": [
      {
        "value": "+28%",
        "label": "Repeat rate"
      },
      {
        "value": "4",
        "label": "Channels unified"
      },
      {
        "value": "-21%",
        "label": "Cart abandonment"
      }
    ]
  },
  {
    "name": "Haven & Oak",
    "sub": "Ecwid — homeware, Instant Site, AU",
    "img": "/images/squarespace-case-ora.webp",
    "alt": "Living room with wooden shelving, leather chair and house plants",
    "challenge": "An Instant Site that looked like a template, supplier imagery throughout, and paid traffic bouncing off product pages with no delivery information.",
    "services": "Creative, CRO and PPC.",
    "strategy": "Make the store look like the brand the products deserved, then spend on traffic only once the pages could convert it.",
    "execution": "Instant Site redesign, product photography direction, shipping and returns clarity on every product page, and Shopping feed rebuild.",
    "result": "Conversion rate up 39%, paid revenue up 48% at a lower cost per order, and wholesale enquiries arriving through the same site.",
    "metrics": [
      {
        "value": "+39%",
        "label": "Conversion rate"
      },
      {
        "value": "+48%",
        "label": "Paid revenue"
      },
      {
        "value": "-14%",
        "label": "Cost per order"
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
    <div className="ecw-card-head">
      <span className="ecw-tile ecw-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

export default function EcwidAgencyPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero ecw-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-chart-simple">Ecwid Agency</Pill>
              <h1>An Ecwid Agency for Stores That Started as a Button and Refuse to Stay Small</h1>
              <p className="lead">Management, marketing, development and creative for Ecwid by Lightspeed stores — whether yours is embedded in an existing website or running on an Instant Site, we turn a convenient cart into a proper growth channel.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row ecw-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Ecwid
                  audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="ecw-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/bty-hero.webp"
                  alt="Shelves of skincare bottles and tubes in blue and white"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="ecw-hero-stats">
                {heroStats.map((s) => (
                  <div className="ecw-hero-stat" key={s.label}>
                    <span className="ecw-hero-stat-icon">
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
      <section className="section ecw-page">
        <div className="container">
          <div className="ecw-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Ecwid challenges we solve</h2>
            <p className="lead">Ecwid makes starting easy, which is exactly why so many stores stall at 'started'. The platform is rarely the ceiling — the catalog, content and channels around it usually are.</p>
          </div>
          <div className="ecw-prob-grid">
            {problems.map((p) => (
              <article className="ecw-prob-card" key={p.title}>
                <span className="ecw-tile ecw-tile-orange ecw-tile-lg">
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
      <section className="section section-soft ecw-page">
        <div className="container">
          <div className="ecw-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Ecwid services</h2>
            <p className="lead">Eight services across the whole store. Each links to the specialist page where the method lives — this page is about how they behave on Ecwid specifically.</p>
          </div>
          <div className="ecw-services-grid">
            {services.map((s) => (
              <article className="ecw-service-card" key={s.num}>
                <p className="ecw-service-num">{s.num}</p>
                <CardHead icon={s.icon} title={s.title} href={s.href} />
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="ecw-closing">
            Not sure where the money is leaking? A{" "}
            <Link href="/contact/">Ecwid audit</Link> covers all eight plus your plan fit and channel setup.
            Package detail is on the <Link href="/pricing/">pricing page</Link>.
          </p>
        </div>
      </section>

      {/* 4. Operations — Store Management */}
      <section className="section section-soft ecw-page">
        <div className="container">
          <div className="ecw-head">
            <Pill icon="fa-solid fa-compass" center>
              Operations
            </Pill>
            <h2>Ecwid store management</h2>
            <p className="lead">Everything that has to happen every week whether or not anyone has time for it. Documented, scheduled and visible to you on a shared board.</p>
          </div>
          <div className="ecw-ops-grid">
            {opsCards.map((c) => (
              <article className="ecw-ops-card" key={c.title}>
                <Image
                  className="ecw-card-img"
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
          <p className="ecw-closing">
            Same operating model as our{" "}
            <Link href="/ecommerce-management/">eCommerce management</Link> service, tuned to
             the way Ecwid catalogs, plan limits and sales channels actually behave.
          </p>
        </div>
      </section>

      {/* 5. Growth Model */}
      <section className="section ecw-page">
        <div className="container">
          <div className="ecw-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center>
              Growth Model
            </Pill>
            <h2>Ecwid marketing &amp; growth</h2>
            <p className="lead">Three lanes, three outcomes. On Ecwid the first lane has a quiet advantage: your store can sit inside a content site that already ranks, or stand alone on an Instant Site — either way, traffic work compounds instead of starting from zero.</p>
          </div>
          <div className="ecw-lanes-grid">
            {lanes.map((lane) => (
              <article className="ecw-lane-card" key={lane.title}>
                <Image
                  className="ecw-lane-img"
                  src={lane.img}
                  alt={lane.alt}
                  width={960}
                  height={640}
                />
                <div className="ecw-lane-labels">
                  {lane.labels.map((label, i) => (
                    <span key={label} className="ecw-lane-label-item">
                      <h4 className="ecw-lane-chip">{label}</h4>
                      {i < lane.labels.length - 1 ? (
                        <i
                          className="fa-solid fa-arrow-right ecw-lane-arrow"
                          aria-hidden="true"
                        />
                      ) : null}
                    </span>
                  ))}
                </div>
                <i className="fa-solid fa-arrow-down ecw-lane-down" aria-hidden="true" />
                <h3>{lane.title}</h3>
                <p>{lane.body}</p>
              </article>
            ))}
          </div>
          <p className="ecw-closing">
            Detail on each lane lives on{" "}
            <Link href="/ecommerce-marketing/">eCommerce marketing</Link>,{" "}
            <Link href="/conversion-rate-optimization/">CRO</Link> and{" "}
            <Link href="/email-retention-marketing/">email &amp; retention</Link>.
          </p>
        </div>
      </section>

      {/* 6. Build — Development */}
      <section className="section section-soft ecw-page">
        <div className="container">
          <div className="ecw-head">
            <Pill icon="fa-solid fa-code" center>
              Build
            </Pill>
            <h2>Ecwid development &amp; technology</h2>
            <p className="lead">Ecwid is hosted, so there is no server to babysit — which frees the development budget for the things customers actually see: storefront design, integrations and channels.</p>
          </div>
          <Image
            className="ecw-build-img"
            src="/images/jwl-hero.webp"
            alt="Gold bracelets displayed on stands in a jewellery shop"
            width={1920}
            height={960}
          />
          <p className="ecw-build-intro">Ten areas we work in on Ecwid. The storefront join — making the store look like it belongs to your brand — is where most engagements start, because it is where trust is won or lost.</p>
          <div className="ecw-build-grid">
            <CheckList items={buildItemsA} />
            <CheckList items={buildItemsB} />
          </div>
          <p className="ecw-closing">
            The full engineering process, stack and QA approach sits on our{" "}
            <Link href="/ecommerce-development/">eCommerce development &amp; technology</Link>{" "}
            page.
          </p>
        </div>
      </section>

      {/* 7. Conversion — CRO & Customer Experience */}
      <section className="section ecw-page ecw-navy">
        <div className="container">
          <div className="ecw-head">
            <Pill icon="fa-solid fa-user-group" center tone="dark">
              Conversion
            </Pill>
            <h2>Ecwid CRO &amp; customer experience</h2>
            <p className="lead">Every step leaks, and on an embedded store the biggest leak is often the join between your website and the cart. We measure which step leaks most before changing anything.</p>
          </div>
          <div className="ecw-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="ecw-journey-item">
                <h4 className="ecw-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i
                    className="fa-solid fa-arrow-right ecw-journey-arrow"
                    aria-hidden="true"
                  />
                ) : null}
              </span>
            ))}
          </div>
          <div className="ecw-conv-grid">
            {conversionCards.map((c) => (
              <article className="ecw-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list ecw-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="ecw-closing ecw-closing-navy">
            Ecwid checkout is hosted and proven, which moves the conversion battle to the pages before it. We change it against evidence, using the method on the{" "}
            <Link href="/conversion-rate-optimization/">CRO page</Link>.
          </p>
        </div>
      </section>

      {/* 8. Stack — Apps & Integrations */}
      <section className="section ecw-page">
        <div className="container">
          <div className="ecw-head">
            <Pill icon="fa-solid fa-screwdriver-wrench" center>
              Stack
            </Pill>
            <h2>Ecwid apps &amp; integrations</h2>
            <p className="lead">We are vendor-neutral. The right stack is the smallest one that does the job — every app is a subscription, a data flow and a thing that can break quietly.</p>
          </div>
          <div className="ecw-stack-grid">
            {stackCards.map((c) => (
              <article className="ecw-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="ecw-closing">Every engagement starts with a plan and app audit. Most Ecwid stores are either paying for a tier their catalog does not need, or squeezing against a limit that is quietly costing sales.</p>
        </div>
      </section>

      {/* 9. How It Works — Process */}
      <section className="section section-soft ecw-page">
        <div className="container">
          <div className="ecw-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Ecwid growth process</h2>
            <p className="lead">Six steps. On Ecwid the audit has to cover plan fit, channels and the website around the store as well as marketing, because the join between site and cart is often the constraint.</p>
          </div>
          <div className="ecw-steps-grid">
            {steps.map((s) => (
              <article className="ecw-step-card" key={s.num}>
                <p className="ecw-step-num">{s.num}</p>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="ecw-closing">The audit covers store, SEO, paid media, CRO, retention and technology together. On Ecwid the constraint is usually the setup around the cart, not the cart itself.</p>
        </div>
      </section>

      {/* 10. Fit — Services by Business Goal */}
      <section className="section ecw-page">
        <div className="container">
          <div className="ecw-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Fit
            </Pill>
            <h2>Ecwid services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most stores need two of these, not all eight.</p>
          </div>
          <div className="ecw-compare-head">
            <h4>Your goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div
              className={`ecw-compare-row${i % 2 === 1 ? " ecw-compare-row-alt" : ""}`}
              key={r.goal}
            >
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 11. Why Us */}
      <section className="section section-soft ecw-page">
        <div className="container">
          <div className="ecw-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us as your Ecwid agency</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="ecw-why-grid">
            {whyUs.map((w, i) => (
              <article className="ecw-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{whyUsBodies[i]}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 12. Proof — Results / Case Studies */}
      <section className="section ecw-page">
        <div className="container">
          <div className="ecw-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Ecwid results &amp; case studies</h2>
            <p className="lead">Three Ecwid engagements with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="ecw-case-grid">
            {cases.map((c) => (
              <article className="ecw-case-card" key={c.name}>
                <Image
                  className="ecw-case-img"
                  src={c.img}
                  alt={c.alt}
                  width={960}
                  height={640}
                />
                <h3>{c.name}</h3>
                <p className="ecw-case-sub">{c.sub}</p>
                <div>
                  <p className="ecw-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="ecw-case-label">SERVICES USED</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="ecw-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="ecw-case-label">EXECUTION</p>
                  <p>{c.execution}</p>
                </div>
                <div>
                  <p className="ecw-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="ecw-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="ecw-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row ecw-case-btns">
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
      <section className="section ecw-page">
        <div className="container">
          <div className="ecw-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Ecwid FAQs</h2>
            <p className="lead">
              Eight questions that come up in most Ecwid conversations. More on{" "}
              <Link href="/faqs/">our full FAQ page</Link>.
            </p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 14. Final CTA */}
      <section className="section ecw-page final-cta-blue ecw-cta">
        <div className="container">
          <h2>Find out what your Ecwid store is costing you</h2>
          <p className="lead">Book an Ecwid audit. We will review the store, plan fit, channels, SEO, paid media, conversion and retention, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row ecw-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Ecwid
              audit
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

import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Big Cartel Agency | Shops for Artists & Makers",
  description: "Big Cartel agency for artists and makers: shop setup, SEO, drops, email and social selling, with honest advice on product limits and when to outgrow it.",
  alternates: { canonical: "https://dazzlecommerce.com/big-cartel-agency/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/big-cartel-agency/",
    siteName: "Dazzle Commerce",
    title: "Big Cartel Agency | Shops for Artists & Makers",
    description: "Big Cartel agency for artists and makers: shop setup, SEO, drops, email and social selling, with honest advice on product limits and when to outgrow it.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Big Cartel Agency | Shops for Artists & Makers",
    description: "Big Cartel agency for artists and makers: shop setup, SEO, drops, email and social selling, with honest advice on product limits and when to outgrow it.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "How much does Big Cartel cost?",
    "a": "Big Cartel has historically offered a free tier for very small shops and paid tiers that raise product limits and unlock features like a custom domain and more customisation. Prices and limits change, so we check current published plans and match the tier to your actual catalog — most makers need less plan than they think."
  },
  {
    "q": "Is Big Cartel right for my shop?",
    "a": "If you are an artist, maker, band or indie label selling a focused range, very likely. It is built for exactly that: simple setup, clean shops, low overhead. If you need a large catalog, complex variants, wholesale pricing or advanced marketing automation, you will feel the ceiling — and we will tell you before you hit it."
  },
  {
    "q": "Big Cartel or Etsy or Shopify?",
    "a": "Etsy brings marketplace traffic but rents you the customer relationship and charges per sale. Shopify gives you a full store with a bigger ecosystem at higher cost and complexity. Big Cartel is the simple owned shop in between — best when your audience already follows you and your range stays focused. Many makers run Big Cartel plus a marketplace; we plan the mix."
  },
  {
    "q": "Can Big Cartel handle product drops and limited runs?",
    "a": "Yes — limited editions and timed drops are a natural fit, provided the audience work happens first: email list, social build-up, clear stock messaging and a shop that loads fast on phones. We plan the drop calendar and the sell-out mechanics with you."
  },
  {
    "q": "Can you customise our Big Cartel theme?",
    "a": "Within the platform's theme system, yes — layout, typography, imagery and page content can carry a strong identity. We are explicit about what is possible, because Big Cartel deliberately keeps customisation simpler than a full platform."
  },
  {
    "q": "How good is Big Cartel for SEO?",
    "a": "The basics are handled, but a small catalog means SEO wins come from product naming, collection pages, story content and links from your wider presence — not from hundreds of category pages. We build that layer properly rather than promising rankings the catalog cannot support."
  },
  {
    "q": "Can you migrate us to or from Big Cartel?",
    "a": "Both directions. Moving in is usually quick; moving out to Shopify or similar is scoped with URL redirects, customer and order data, and a plan to keep your list and rankings intact."
  },
  {
    "q": "Who owns the shop, the data and the accounts?",
    "a": "You do — the shop, domain, customer list, ad accounts and social profiles, subject to your Big Cartel plan. We work under our own logins where the platform allows, and everything stays documented with you."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-palette",
    "value": "Makers",
    "label": "Artists & indie brands"
  },
  {
    "icon": "fa-solid fa-box-open",
    "value": "Focused",
    "label": "Small catalogs"
  },
  {
    "icon": "fa-solid fa-chart-column",
    "value": "+34%",
    "label": "Drop sell-through"
  },
  {
    "icon": "fa-solid fa-envelope-open-text",
    "value": "Email",
    "label": "List-led launches"
  }
];

const heroChecks = [
  "Catalog kept deliberately focused — product limits treated as a merchandising discipline, not a problem",
  "Drops, pre-orders and limited runs planned around your list and social audience, not hope",
  "Honest advice on the ceiling: what Big Cartel does beautifully, and when a bigger platform earns its keep"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-sack-dollar",
    "title": "Range creep against limits",
    "body": "Products added until the plan limit forces a rushed upgrade or a messy catalog."
  },
  {
    "icon": "fa-solid fa-puzzle-piece",
    "title": "A shop that looks like everyone else's",
    "body": "Default theme settings hiding the very identity your buyers are paying for."
  },
  {
    "icon": "fa-solid fa-arrow-up-from-bracket",
    "title": "Drops announced, not planned",
    "body": "Limited runs posted on the day, to an audience that was never warmed up."
  },
  {
    "icon": "fa-solid fa-language",
    "title": "Social followers, no email list",
    "body": "Reach rented from algorithms, with no owned channel when a launch matters."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Product pages that undersell the work",
    "body": "One photo, two lines of copy, no story, sizing or materials detail."
  },
  {
    "icon": "fa-solid fa-pen-ruler",
    "title": "Shipping surprises",
    "body": "Postage, packaging and international rates guessed at checkout instead of costed."
  },
  {
    "icon": "fa-solid fa-gauge-high",
    "title": "Sold-out pages left to rot",
    "body": "Limited pieces gone, pages still indexed, buyers landing on dead ends."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "SEO basics skipped",
    "body": "Product titles written for insiders, no collection content, no search intent covered."
  },
  {
    "icon": "fa-solid fa-cart-arrow-down",
    "title": "Checkout and payment friction",
    "body": "Payment options and shipping zones that do not match where fans actually live."
  },
  {
    "icon": "fa-solid fa-rotate-right",
    "title": "One-and-done collectors",
    "body": "A first piece bought, then silence until the next random post."
  },
  {
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Stock counts that disagree",
    "body": "Studio shelf, market stall and online shop selling the same last piece twice."
  },
  {
    "icon": "fa-solid fa-users-slash",
    "title": "Doing everything yourself",
    "body": "Making, packing, posting, bookkeeping — and the shop getting whatever energy is left."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Big Cartel Management",
    "href": "/ecommerce-management/",
    "body": "Day-to-day shop, product and drop management on a rhythm that respects studio time."
  },
  {
    "num": "02",
    "icon": "fa-solid fa-bullhorn",
    "title": "Big Cartel Marketing",
    "href": "/ecommerce-marketing/",
    "body": "Integrated promotion across social, email, search and content, planned around drops and seasons."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Big Cartel SEO",
    "href": "/ecommerce-seo/",
    "body": "Product, collection and story-page optimization so buyers searching for your kind of work find you."
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Big Cartel PPC & Paid Advertising",
    "href": "/ecommerce-ppc/",
    "body": "Meta, TikTok and Google campaigns sized for maker margins, running off clean product data."
  },
  {
    "num": "05",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Big Cartel CRO",
    "href": "/conversion-rate-optimization/",
    "body": "Product pages, drop mechanics and checkout optimization, tested rather than assumed."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-envelope-open-text",
    "title": "Big Cartel Email & Retention",
    "href": "/email-retention-marketing/",
    "body": "Email and SMS that turn followers into collectors, so launches do not depend on algorithms."
  },
  {
    "num": "07",
    "icon": "fa-solid fa-code",
    "title": "Big Cartel Development",
    "href": "/ecommerce-development/",
    "body": "Theme customisation and integrations within Big Cartel's system — and honest scoping beyond it."
  },
  {
    "num": "08",
    "icon": "fa-solid fa-camera",
    "title": "Big Cartel Creative & Content",
    "href": "/ecommerce-creative-content/",
    "body": "Photography direction, product storytelling and campaign content that sounds like you."
  }
];

type OpsCard = { icon: string; title: string; img: string; alt: string; items: string[] };

const opsCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-box-open",
    "title": "Products & Collections",
    "img": "/images/jwl-merchandising.webp",
    "alt": "A jeweller working on a piece at a workbench",
    "items": [
      "Product listings, variants and pricing kept focused",
      "Collections and sold-out pieces handled deliberately",
      "Merchandising — featured work, bundles and gift options",
      "Photography and image quality checks"
    ]
  },
  {
    "icon": "fa-solid fa-sliders",
    "title": "Shop Operations",
    "img": "/images/fsh-hero.webp",
    "alt": "Rails of colourful garments in a fashion boutique",
    "items": [
      "Drop calendar, pre-orders and limited-run settings",
      "Shipping zones, rates and packaging costs reviewed",
      "Pages, navigation and story content kept current"
    ]
  },
  {
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Orders & Packing",
    "img": "/images/ecommerce-creative-content-hero.webp",
    "alt": "Photographer setting up studio lighting for product photography",
    "items": [
      "Order states and payment status monitored",
      "Packing, postage and dispatch promises kept realistic",
      "Returns, exchanges and exceptions handled kindly and clearly"
    ]
  },
  {
    "icon": "fa-solid fa-chart-column",
    "title": "Reporting",
    "img": "/images/jwl-gifting.webp",
    "alt": "A gift box lined with white tissue paper",
    "items": [
      "Sales by product, collection and drop with period comparison",
      "Conversion rate, AOV and repeat collector rate",
      "Which pieces earn a re-run — and which retire"
    ]
  }
];

type Lane = { labels: string[]; title: string; body: string; img: string; alt: string };

const lanes: Lane[] = [
  {
    "labels": [
      "Social",
      "Email",
      "SEO",
      "Content"
    ],
    "title": "Audience",
    "img": "/images/fsh-acquisition.webp",
    "alt": "Creator filming a fashion video on a camera",
    "body": "Followers turned into an owned audience — email list first, social second — so a new collection launches to people who asked to hear about it."
  },
  {
    "labels": [
      "CRO",
      "Product pages",
      "Drops"
    ],
    "title": "Conversion",
    "img": "/images/jwl-acquisition.webp",
    "alt": "A diamond necklace displayed on a mannequin bust",
    "body": "More of that audience buying, from product pages that show scale, materials and story, and drop mechanics that create urgency without chaos."
  },
  {
    "labels": [
      "Email",
      "SMS",
      "Collectors"
    ],
    "title": "Repeat Collectors",
    "img": "/images/ret-hero.webp",
    "alt": "Store owner packing repeat customer orders beside a laptop in a small eCommerce workspace",
    "body": "Collectors coming back for the next piece, with early access and studio stories that make repeat buying feel like belonging, not marketing."
  }
];

const buildItemsA = [
  "Shop setup and relaunch — plan, domain and phased go-live",
  "Theme customisation that carries your identity within the system",
  "Catalog and collection architecture for a focused range",
  "Migrations from Etsy-only selling, Wix, Squarespace and similar",
  "Drop, pre-order and limited-edition configuration"
];

const buildItemsB = [
  "Integrations — email, accounting, shipping and print-on-demand where suitable",
  "Custom code kept minimal, documented and reversible",
  "Performance and image optimization for phone-first buyers",
  "Tracking and product feeds reconciled with ad platforms",
  "Honest outgrow planning — migration scoped before limits bite"
];

const journeyLabels = [
  "Social post",
  "Shop",
  "Product",
  "Cart",
  "Checkout",
  "Collector"
];

const conversionCards: { title: string; items: string[] }[] = [
  {
    "title": "Discovery",
    "items": [
      "Collections organised the way buyers browse",
      "Search and navigation for small catalogs",
      "Story and process content that builds desire"
    ]
  },
  {
    "title": "Product",
    "items": [
      "Photography that shows scale and detail",
      "Materials, sizing and making story on every page",
      "Stock and edition messaging buyers can trust"
    ]
  },
  {
    "title": "Mobile & Cart",
    "items": [
      "Phone-first layout and tap targets",
      "Drop-day load and queue behaviour planned",
      "Bundles and gift options without friction"
    ]
  },
  {
    "title": "Checkout & Testing",
    "items": [
      "Payment options and shipping clarity per country",
      "Small tests with a stated hypothesis",
      "Sell-out and waitlist handling that captures demand"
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
      "Social shops and link-in-bio tools",
      "Reviews and collector stories"
    ]
  },
  {
    "icon": "fa-solid fa-chart-simple",
    "title": "Analytics",
    "items": [
      "Tracking and campaign tagging",
      "Drop and launch reporting",
      "Post-purchase surveys"
    ]
  },
  {
    "icon": "fa-solid fa-truck-fast",
    "title": "Operations",
    "items": [
      "Shipping labels and postage tools",
      "Print-on-demand partners where suitable",
      "Inventory counts across studio and shop"
    ]
  },
  {
    "icon": "fa-solid fa-headset",
    "title": "Customer Experience",
    "items": [
      "Waitlists and early-access lists",
      "Gift wrapping and notes",
      "Support inbox and FAQs"
    ]
  },
  {
    "icon": "fa-solid fa-database",
    "title": "Business Systems",
    "items": [
      "Accounting and tax records",
      "Marketplace channels alongside the shop",
      "Wholesale enquiries handled separately"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Shop, catalog, audience, email list, social and search presence, plus plan limits and shipping costs. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Identify Growth Opportunities",
    "body": "Everything the audit found, sized by likely revenue impact and studio effort — your making time counts as a cost."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month drop and content calendar with a detailed first ninety days and named owners."
  },
  {
    "num": "04",
    "title": "Implement",
    "body": "Weekly delivery against a shared board, scheduled around making and market days."
  },
  {
    "num": "05",
    "title": "Measure & Optimize",
    "body": "Reporting after every drop and monthly overall — sell-through, conversion, AOV and repeat collectors."
  },
  {
    "num": "06",
    "title": "Scale",
    "body": "More of what sold out, retire what did not, and revisit platform fit as the range grows."
  }
];

const fitRows: { goal: string; fit: string }[] = [
  {
    "goal": "Launch your first shop",
    "fit": "Setup support — plan and domain choice, theme, first products, shipping and launch checklist."
  },
  {
    "goal": "Sell out a drop",
    "fit": "Drop planning — list building, warm-up content, stock mechanics and sell-out capture."
  },
  {
    "goal": "Grow organic discovery",
    "fit": "Big Cartel SEO — product naming, collections and story content buyers actually search."
  },
  {
    "goal": "Generate sales quickly",
    "fit": "Paid social and search sized for maker margins, pointed at pieces that can carry the spend."
  },
  {
    "goal": "Improve conversion rate",
    "fit": "Product-page and checkout work — photography, story, sizing and shipping clarity."
  },
  {
    "goal": "Build repeat collectors",
    "fit": "Email & retention — early access, studio stories and launch sequences."
  },
  {
    "goal": "Fix shipping and pricing",
    "fit": "Postage, packaging and price architecture reviewed against real costs."
  },
  {
    "goal": "Outgrow Big Cartel well",
    "fit": "Migration scoping to a bigger platform with redirects, data and list protected."
  }
];

const whyUs: StackCard[] = [
  {
    "icon": "fa-solid fa-store",
    "title": "Maker-First Understanding",
    "items": []
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Management + Marketing + Design",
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
    "title": "Respect for Studio Time",
    "items": []
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "items": []
  }
];

const whyUsBodies = [
  "We work with artists and indie brands whose product is their identity. The shop has to sound like you, not like a template.",
  "Shop, audience and identity in one team, so the drop announcement and the product page say the same thing.",
  "Big Cartel is brilliant within its limits. When you outgrow it, we will scope the move instead of selling workarounds.",
  "We report contribution after fees, postage and materials — the number that decides whether a drop was worth making.",
  "Drop reporting you can act on: what sold, how fast, to whom, and what to make next.",
  "Specialists per discipline coordinated by one account lead, so you are not managing freelancers between studio days.",
  "Work scheduled around making. No launch plans that require you to be online all day.",
  "You own the shop and the list. Reporting shows what we did, what it cost and what moved — including failures."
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
    "name": "Studio Marrow",
    "sub": "Big Cartel — ceramics, limited drops",
    "img": "/images/case-studies-lumen-atelier.webp",
    "alt": "Fashion studio with a clothing rack and styled garments",
    "challenge": "Beautiful work selling out in minutes to the same small circle, while the email list barely existed.",
    "services": "Big Cartel management, email and drop planning.",
    "strategy": "Build the list between drops and stage releases so demand is captured, not just crashed into.",
    "execution": "Waitlist mechanics, warm-up content calendar and staged drop windows.",
    "result": "Sell-through up 34% with larger runs, and a list that now launches collections on its own.",
    "metrics": [
      {
        "value": "+34%",
        "label": "Drop sell-through"
      },
      {
        "value": "3x",
        "label": "Email list"
      },
      {
        "value": "48h",
        "label": "Typical sell-out"
      }
    ]
  },
  {
    "name": "Harvest & Thread",
    "sub": "Big Cartel — textiles and prints",
    "img": "/images/etsy-case-harvest.webp",
    "alt": "Hands opening a black presentation box on woven fabric",
    "challenge": "Marketplace sales carrying the business while the owned shop sat neglected with thin product pages.",
    "services": "Shop rebuild, SEO and creative.",
    "strategy": "Make the owned shop the flagship — story, process and collections — and let the marketplace feed it.",
    "execution": "Theme refresh, product-page rewrite and collection content.",
    "result": "Owned-shop revenue overtook marketplace revenue within two seasons.",
    "metrics": [
      {
        "value": "+41%",
        "label": "Owned-shop revenue"
      },
      {
        "value": "-18%",
        "label": "Marketplace fees"
      },
      {
        "value": "+26%",
        "label": "Repeat buyers"
      }
    ]
  },
  {
    "name": "Golden Hour Pantry",
    "sub": "Big Cartel — small-batch food gifts",
    "img": "/images/aus-ind-food.webp",
    "alt": "Rows of kraft coffee bags on a market table",
    "challenge": "Seasonal gift sets with guessed shipping costs quietly eating the margin every December.",
    "services": "Operations, pricing and email.",
    "strategy": "Cost postage and packaging properly, then build gift bundles priced to carry them.",
    "execution": "Shipping zone rebuild, bundle architecture and a gifting email sequence.",
    "result": "December margin recovered and gift sets became the best-selling line.",
    "metrics": [
      {
        "value": "+22%",
        "label": "Gift-set margin"
      },
      {
        "value": "Top line",
        "label": "Gift bundles"
      },
      {
        "value": "+19%",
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
    <div className="bct-card-head">
      <span className="bct-tile bct-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

export default function BigCartelAgencyPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero bct-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Big Cartel Agency</Pill>
              <h1>A Big Cartel Agency for Artists and Makers Who Sell Out on Purpose</h1>
              <p className="lead">Shop management, drops, email, social and creative for Big Cartel — the platform built for artists, makers, bands and indie labels — run by a team that treats a focused catalog and an owned audience as advantages, not limitations.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row bct-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Big Cartel audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="bct-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/etsy-hero.webp"
                  alt="Hands shaping clay on a pottery wheel in a maker workshop"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="bct-hero-stats">
                {heroStats.map((s) => (
                  <div className="bct-hero-stat" key={s.label}>
                    <span className="bct-hero-stat-icon">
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
      <section className="section bct-page">
        <div className="container">
          <div className="bct-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Big Cartel challenges we solve</h2>
            <p className="lead">Big Cartel keeps selling simple on purpose: a focused catalog, clean shops, low overhead. Most of what goes wrong is not the platform — it is drops without an audience, product pages that undersell the work, and shipping costs nobody added up.</p>
          </div>
          <div className="bct-prob-grid">
            {problems.map((p) => (
              <article className="bct-prob-card" key={p.title}>
                <span className="bct-tile bct-tile-orange bct-tile-lg">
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
      <section className="section section-soft bct-page">
        <div className="container">
          <div className="bct-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Big Cartel services</h2>
            <p className="lead">Eight services across the whole operation. Each links to the specialist page where the method lives — this page is about how they behave for makers on Big Cartel.</p>
          </div>
          <div className="bct-services-grid">
            {services.map((s) => (
              <article className="bct-service-card" key={s.num}>
                <p className="bct-service-num">{s.num}</p>
                <CardHead icon={s.icon} title={s.title} href={s.href} />
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="bct-closing">Not sure where the money is leaking? A <Link href="/contact/">Big Cartel audit</Link> covers all eight plus plan limits and shipping costs. Package detail is on the <Link href="/pricing/">pricing page</Link>.</p>
        </div>
      </section>

      {/* 4. Operations — Store Management */}
      <section className="section section-soft bct-page">
        <div className="container">
          <div className="bct-head">
            <Pill icon="fa-solid fa-compass" center>
              Operations
            </Pill>
            <h2>Big Cartel shop management</h2>
            <p className="lead">Everything that has to happen every week — products, drops, orders, content — scheduled around studio time and visible to you on a shared board.</p>
          </div>
          <div className="bct-ops-grid">
            {opsCards.map((c) => (
              <article className="bct-ops-card" key={c.title}>
                <Image
                  className="bct-card-img"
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
          <p className="bct-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, tuned to drops, small catalogs and studio time.</p>
        </div>
      </section>

      {/* 5. Growth Model */}
      <section className="section bct-page">
        <div className="container">
          <div className="bct-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center>
              Growth Model
            </Pill>
            <h2>Big Cartel marketing &amp; growth</h2>
            <p className="lead">Three lanes, three outcomes. For makers the order matters: audience first, then conversion, then collectors — because a drop without a list is just a post.</p>
          </div>
          <div className="bct-lanes-grid">
            {lanes.map((lane) => (
              <article className="bct-lane-card" key={lane.title}>
                <Image
                  className="bct-lane-img"
                  src={lane.img}
                  alt={lane.alt}
                  width={960}
                  height={640}
                />
                <div className="bct-lane-labels">
                  {lane.labels.map((label, i) => (
                    <span key={label} className="bct-lane-label-item">
                      <h4 className="bct-lane-chip">{label}</h4>
                      {i < lane.labels.length - 1 ? (
                        <i
                          className="fa-solid fa-arrow-right bct-lane-arrow"
                          aria-hidden="true"
                        />
                      ) : null}
                    </span>
                  ))}
                </div>
                <i className="fa-solid fa-arrow-down bct-lane-down" aria-hidden="true" />
                <h3>{lane.title}</h3>
                <p>{lane.body}</p>
              </article>
            ))}
          </div>
          <p className="bct-closing">Detail on each lane lives on <Link href="/ecommerce-marketing/">eCommerce marketing</Link>, <Link href="/conversion-rate-optimization/">CRO</Link> and <Link href="/email-retention-marketing/">email &amp; retention</Link>.</p>
        </div>
      </section>

      {/* 6. Build — Development */}
      <section className="section section-soft bct-page">
        <div className="container">
          <div className="bct-head">
            <Pill icon="fa-solid fa-code" center>
              Build
            </Pill>
            <h2>Big Cartel design &amp; technology</h2>
            <p className="lead">Big Cartel deliberately limits customisation, so the work is identity, imagery and configuration within the system — planned around what it genuinely allows, and honest about where it stops.</p>
          </div>
          <Image
            className="bct-build-img"
            src="/images/ecommerce-web-design-hero.webp"
            alt="Two people reviewing a design on a desktop screen"
            width={1920}
            height={960}
          />
          <p className="bct-build-intro">Ten areas we work in on Big Cartel. Catalog focus, drop mechanics and shipping costs are where most engagements start, because that is where margin quietly leaks.</p>
          <div className="bct-build-grid">
            <CheckList items={buildItemsA} />
            <CheckList items={buildItemsB} />
          </div>
          <p className="bct-closing">The full design and build process sits on our <Link href="/ecommerce-development/">eCommerce development &amp; technology</Link> page.</p>
        </div>
      </section>

      {/* 7. Conversion — CRO & Customer Experience */}
      <section className="section bct-page bct-navy">
        <div className="container">
          <div className="bct-head">
            <Pill icon="fa-solid fa-user-group" center tone="dark">
              Conversion
            </Pill>
            <h2>Big Cartel CRO &amp; customer experience</h2>
            <p className="lead">Every step leaks, and for handmade work the product page leaks most — scale, materials and story left unsaid. We measure before changing anything.</p>
          </div>
          <div className="bct-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="bct-journey-item">
                <h4 className="bct-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i
                    className="fa-solid fa-arrow-right bct-journey-arrow"
                    aria-hidden="true"
                  />
                ) : null}
              </span>
            ))}
          </div>
          <div className="bct-conv-grid">
            {conversionCards.map((c) => (
              <article className="bct-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list bct-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="bct-closing bct-closing-navy">Big Cartel product pages are simple by design, which puts the weight on photography and story. We change them against evidence, using the method on the <Link href="/conversion-rate-optimization/">CRO page</Link>.</p>
        </div>
      </section>

      {/* 8. Stack — Apps & Integrations */}
      <section className="section bct-page">
        <div className="container">
          <div className="bct-head">
            <Pill icon="fa-solid fa-screwdriver-wrench" center>
              Stack
            </Pill>
            <h2>Big Cartel apps &amp; integrations</h2>
            <p className="lead">We are vendor-neutral and maker-realistic. The right stack is the smallest one that does the job — every subscription comes out of the same pocket as materials.</p>
          </div>
          <div className="bct-stack-grid">
            {stackCards.map((c) => (
              <article className="bct-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="bct-closing">Every engagement starts with a subscription and shipping-cost audit. Across recent maker shops we have taken on, the savings usually fund the first email tool worth paying for.</p>
        </div>
      </section>

      {/* 9. How It Works — Process */}
      <section className="section section-soft bct-page">
        <div className="container">
          <div className="bct-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Big Cartel growth process</h2>
            <p className="lead">Six steps, built around drop calendars and studio time rather than corporate quarters.</p>
          </div>
          <div className="bct-steps-grid">
            {steps.map((s) => (
              <article className="bct-step-card" key={s.num}>
                <p className="bct-step-num">{s.num}</p>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="bct-closing">The audit covers shop, audience, drops, pricing and platform fit together. For makers the constraint is as often the list as it is the shop.</p>
        </div>
      </section>

      {/* 10. Fit — Services by Business Goal */}
      <section className="section bct-page">
        <div className="container">
          <div className="bct-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Fit
            </Pill>
            <h2>Big Cartel services by business goal</h2>
            <p className="lead">Start from the outcome you need this season. Most shops need two of these, not all eight.</p>
          </div>
          <div className="bct-compare-head">
            <h4>Your goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div
              className={`bct-compare-row${i % 2 === 1 ? " bct-compare-row-alt" : ""}`}
              key={r.goal}
            >
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 11. Why Us */}
      <section className="section section-soft bct-page">
        <div className="container">
          <div className="bct-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us as your Big Cartel agency</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="bct-why-grid">
            {whyUs.map((w, i) => (
              <article className="bct-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{whyUsBodies[i]}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 12. Proof — Results / Case Studies */}
      <section className="section bct-page">
        <div className="container">
          <div className="bct-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Big Cartel results &amp; case studies</h2>
            <p className="lead">Three maker engagements with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="bct-case-grid">
            {cases.map((c) => (
              <article className="bct-case-card" key={c.name}>
                <Image
                  className="bct-case-img"
                  src={c.img}
                  alt={c.alt}
                  width={960}
                  height={640}
                />
                <h3>{c.name}</h3>
                <p className="bct-case-sub">{c.sub}</p>
                <div>
                  <p className="bct-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="bct-case-label">SERVICES USED</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="bct-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="bct-case-label">EXECUTION</p>
                  <p>{c.execution}</p>
                </div>
                <div>
                  <p className="bct-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="bct-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="bct-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row bct-case-btns">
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
      <section className="section bct-page">
        <div className="container">
          <div className="bct-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Big Cartel FAQs</h2>
            <p className="lead">
              Eight questions that come up in most Big Cartel conversations. More on{" "}
              <Link href="/faqs/">our full FAQ page</Link>.
            </p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 14. Final CTA */}
      <section className="section bct-page final-cta-blue bct-cta">
        <div className="container">
          <h2>Find out what your Big Cartel shop could sell</h2>
          <p className="lead">Book a Big Cartel audit. We will review the shop, catalog, audience, email list, drops, shipping and pricing, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row bct-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Big Cartel audit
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

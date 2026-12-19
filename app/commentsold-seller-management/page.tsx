import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "CommentSold Seller Management | Live & Social Commerce for Boutiques",
  description: "CommentSold management for boutiques: Facebook and Instagram live selling, comment-to-cart, branded app and webstore, inventory and fulfilment discipline — selling software, not built-in traffic.",
  alternates: { canonical: "https://dazzlecommerce.com/commentsold-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/commentsold-seller-management/",
    siteName: "Dazzle Commerce",
    title: "CommentSold Seller Management | Live & Social Commerce for Boutiques",
    description: "CommentSold management for boutiques: Facebook and Instagram live selling, comment-to-cart, branded app and webstore, inventory and fulfilment discipline — selling software, not built-in traffic.",
  },
  twitter: {
    card: "summary_large_image",
    title: "CommentSold Seller Management | Live & Social Commerce for Boutiques",
    description: "CommentSold management for boutiques: Facebook and Instagram live selling, comment-to-cart, branded app and webstore, inventory and fulfilment discipline — selling software, not built-in traffic.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Is CommentSold a marketplace that brings us customers?",
    "a": "Honestly, no. It is live and social commerce software: comment-to-cart invoicing, inventory, a webstore and often a branded app. The audience is yours to build on Facebook, Instagram and your own list — the tool turns that attention into orders."
  },
  {
    "q": "Who does CommentSold suit best?",
    "a": "Boutiques and live sellers with frequent new stock, a host customers like, and an existing or growing social following. Without live energy or an audience, the software has little to automate."
  },
  {
    "q": "How does comment selling generally work?",
    "a": "Shoppers claim items by commenting a keyword or number during a live or post, and the system carts, invoices and chases payment. Clear keywords, sizes and expiry rules decide whether that feels magic or chaos."
  },
  {
    "q": "What does it cost, generally?",
    "a": "Typically a software subscription by plan, plus payment processing and possibly app-related costs. We model subscription, processing, shipping, returns and host time per live before recommending a plan, and check current terms."
  },
  {
    "q": "Do we need the branded app?",
    "a": "Not on day one. An app rewards repeat buyers and push notifications, but only once lives and the webstore prove demand. We will tell you when it earns its keep and when it is vanity."
  },
  {
    "q": "What about Facebook and Instagram rules?",
    "a": "You sell inside Meta's house: page, group, live and commerce policies, account standing and algorithm changes all apply. We keep selling routines compliant and build email and SMS lists you actually own."
  },
  {
    "q": "Why do so many carts go unpaid?",
    "a": "Impulse claims, unclear sizing, slow invoices and no expiry discipline. Waitlists, reminders, honest fit detail and firm cart expiry recover much of it without bullying customers."
  },
  {
    "q": "Can you host our lives?",
    "a": "We can plan line-ups, run sheets, pricing, promotion and follow-up, and coach hosts. The face boutique customers trust should usually be yours — that relationship is the business."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-video",
    "value": "Live first",
    "label": "Facebook & Instagram"
  },
  {
    "icon": "fa-solid fa-comments",
    "value": "Comment to cart",
    "label": "Claims become invoices"
  },
  {
    "icon": "fa-solid fa-mobile-screen",
    "value": "App & webstore",
    "label": "When demand proves it"
  },
  {
    "icon": "fa-solid fa-users",
    "value": "Your audience",
    "label": "No traffic included"
  }
];

const heroChecks = [
  "Software, not a marketplace: CommentSold automates claiming, invoicing and inventory — the audience on Facebook, Instagram and your own list is still yours to build",
  "Live discipline: line-ups, keywords, sizes, cart expiry and waitlists set before the host goes on camera",
  "Owned audience alongside Meta: email, SMS and app buyers, so one algorithm change cannot close the boutique"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "Buying software, expecting traffic",
    "body": "A subscription mistaken for customers, then disappointment billed monthly."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "Lives with no run sheet",
    "body": "Sixty styles, no order, sizes unready, energy gone by outfit fifteen."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Keywords nobody can type",
    "body": "Claims lost to spelling while the host moves on."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Unpaid carts piling up",
    "body": "Impulse claims, no expiry, stock held hostage from real buyers."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Sizes sold on vibes",
    "body": "'True to size-ish' returning by the bagful."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Inventory in three places",
    "body": "Live, webstore and shop floor selling the same last medium."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "The same customers, no list",
    "body": "A loyal group you cannot reach if Meta restricts the page."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Discounting every live",
    "body": "Customers trained to wait for Friday's panic percentage."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "App launched to nobody",
    "body": "Branded app costs before repeat demand exists to fill it."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Shipping slower than the show",
    "body": "Orders won in minutes, dispatched in weeks."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "Returns policy improvised live",
    "body": "Whatever the host promised at 9pm becomes policy by morning."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "No numbers after the live",
    "body": "A fun evening, no idea which styles, slots or hosts actually paid."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "CommentSold Setup & Account Management",
    "body": "Plan choice, shop, tax and shipping settings, Meta connections and the operating rhythm.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Product, Keyword & Inventory Management",
    "body": "Styles, sizes, colours, claim keywords and one inventory truth across live, webstore, app and shop floor."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Audience & Discovery Building",
    "body": "Facebook and Instagram content, groups and lists — because the software brings no traffic of its own.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Paid Social for Live Events",
    "body": "Meta advertising to fill lives and recruit app buyers, measured on paid orders.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Live Calendar & Merchandising",
    "body": "Drops, seasons and show formats timed to new stock, paydays and boutique events."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "On-Camera Creative & Fit Content",
    "body": "Try-ons, sizing honesty, lighting and clips that sell between lives.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Cart, Waitlist & Conversion Optimization",
    "body": "Expiry, reminders, waitlists and checkout fixes that turn claims into paid orders.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Channel Choice",
    "body": "Sales per live, unpaid-cart rate and an honest split with Shopify, TikTok and in-store.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "What your customers claim fastest, by style, size and price",
      "Competitor lives, formats and price points in your niche",
      "Rules mapping: Meta policies, tax, shipping and returns law"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Product Content",
    "items": [
      "Style names and claim keywords a shopper can type one-handed",
      "Sizes, measurements, fabric and fit on real bodies",
      "Colour kept honest under live lighting",
      "Shipping, returns and cart-expiry terms before the live"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Stock Structure",
    "items": [
      "Live line-up separated from webstore evergreen stock",
      "Size runs and waitlists managed as one inventory",
      "Preorders labelled with honest dates",
      "Sold-out styles closed, restocks announced deliberately"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Claims, paid carts and returns tracked per style",
      "Line-up order adjusted on evidence, not favourites",
      "Repeated sizing questions fed back into product pages",
      "Unpaid-cart causes reviewed after every live"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Account management — CommentSold settings, Meta connections and policies",
    "Live line-ups, keywords and inventory prepared each week",
    "Pricing with subscription, processing, shipping and returns included"
  ],
  [
    "Customer messages and order questions answered fast",
    "Picking, packing and dispatch rhythm after every live",
    "Returns and exchanges handled to a stated policy"
  ],
  [
    "Email, SMS and push promotion on schedule",
    "Reporting on paid orders, unpaid carts and repeat buyers",
    "Exceptions — oversells, restrictions, delays — escalated weekly"
  ]
];

const organicLists: string[][] = [
  [
    "Live titles and posts that name the draw, not just 'live tonight'",
    "Consistent show times customers can plan evenings around",
    "Groups and community content between selling events"
  ],
  [
    "Try-on clips and fit help that travel beyond the live",
    "Webstore pages written for search as well as regulars",
    "Customer photos and reviews used with permission"
  ],
  [
    "Competitor formats tracked without copying their host",
    "Seasonal content before demand peaks",
    "No engagement bait or policy-risky tricks on Meta"
  ]
];

const paidLists: string[][] = [
  [
    "Meta ads to fill specific lives, not vague awareness",
    "Retargeting viewers and unpaid carts within policy",
    "App-install spend only once repeat demand is proven"
  ],
  [
    "Campaigns around drops, seasons, paydays and boutique events",
    "Budget set after the line-up, never before it",
    "Creative refreshed with the real styles on offer"
  ],
  [
    "Subscription, processing, shipping and returns in the margin model",
    "Spend split between Meta, TikTok and your own list",
    "Measured on paid orders, never on viewers or claims"
  ]
];

const healthLists: string[][] = [
  [
    "Meta page, group and account standing monitored",
    "Oversells, unpaid carts and chargebacks logged by cause",
    "Dispatch speed and reply time tracked"
  ],
  [
    "Returns by cause, with sizing and content fixes",
    "Payment and fraud checks before dispatch",
    "Policy changes on Meta and CommentSold watched"
  ],
  [
    "Compliance: tax, consumer rights, privacy and SMS/email consent",
    "Preorder and discount claims kept honest",
    "Operational reporting with an exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/fsh-acquisition.webp",
    "alt": "Creator filming a fashion video on a camera",
    "title": "Filming the live"
  },
  {
    "img": "/images/can-ind-fashion.webp",
    "alt": "Boutique interior with rails of patterned garments",
    "title": "Boutique rails"
  },
  {
    "img": "/images/fsh-merchandising.webp",
    "alt": "Flat lay of apparel and accessories styled for a product shoot",
    "title": "Styled flat lay"
  },
  {
    "img": "/images/fsh-insight-retention.webp",
    "alt": "A hand holding a phone showing a fashion shopping app",
    "title": "Shopping the app"
  },
  {
    "img": "/images/tiktok-tile-live.webp",
    "alt": "A camera recording a live studio session",
    "title": "Live set"
  },
  {
    "img": "/images/fsh-conversion.webp",
    "alt": "Two shoppers comparing a fashion product on a phone with a payment card in hand",
    "title": "Checkout on phone"
  },
  {
    "img": "/images/fsh-returns.webp",
    "alt": "Folded clothing packed into a box ready for delivery or return",
    "title": "Packing orders"
  },
  {
    "img": "/images/uk-ind-fashion.webp",
    "alt": "Clothing rails of colourful dresses and shirts in a fashion studio",
    "title": "New-season rails"
  }
];

const creativeLists: string[][] = [
  [
    "Try-ons on real bodies, sizes stated out loud",
    "Fabric, stretch and lining shown close",
    "Colour honest under the lights you sell in",
    "Complete outfits, not orphaned tops"
  ],
  [
    "Short fit clips for between lives",
    "Size charts customers can actually use",
    "Host energy planned, not improvised for two hours",
    "No filters that change the colour being sold"
  ]
];

const journeyLabels = [
  "Live preview",
  "Comment to claim",
  "Invoice paid",
  "Parcel & repeat"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Prices with software, processing and returns included",
      "Entry styles that recruit, hero styles that earn",
      "Discounts planned, not panicked mid-live"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Fit and fabric shown, not adjectives",
      "Line-up order that builds the room",
      "Keywords and sizes repeated clearly"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Returns and shipping terms stated plainly",
      "Preorder dates kept honest",
      "Cart expiry firm but fair"
    ]
  },
  {
    "title": "Follow-through",
    "items": [
      "Invoices and reminders while excitement lasts",
      "Waitlists worked when carts expire",
      "Regulars remembered by name and size"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "Setup & stock",
  "Lives ready",
  "Drop season",
  "Peak",
  "Post-peak"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Boutique Calendar",
    "items": [
      "New-season drops, holidays, paydays, local events and clearance with dignity",
      "Stock photographed and keyworded before the live",
      "Packing capacity planned for big nights"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Pricing Mechanics",
    "items": [
      "Live prices, bundles and shipping thresholds with margin evidence",
      "Waitlist and restock logic by style",
      "Sales that do not train customers to wait"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Audience Traffic",
    "items": [
      "Previews, groups, email, SMS and paid social filling the room",
      "App push for regulars once the app earns it",
      "No bought followers or policy-risky bait"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Peak",
    "items": [
      "Net proceeds after software, processing, shipping and returns",
      "Sell-through by style, size and show slot",
      "Buying decisions fed by what actually got paid for"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Audience, live fit, stock, margins and whether CommentSold is even the right tool. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Customer, competitor and format evidence, plus a margin model with unpaid carts and returns in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month live and drop calendar, with app and channel decisions staged."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Inventory, keywords, sizing and dispatch fixed before ad spend."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Consistent lives, previews and paid social inside Meta policy."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Unpaid carts, returns and repeat buyers monitored weekly, then app or new formats where demand proves it."
  }
];

const fitRows = [
  {
    "goal": "Find out if the tool fits",
    "fit": "Honest review first: CommentSold is software, not traffic — without an audience or live host, we will say not yet."
  },
  {
    "goal": "Fill your lives",
    "fit": "Previews, lists and paid social built around real line-ups."
  },
  {
    "goal": "Stop unpaid carts",
    "fit": "Expiry, reminders, waitlists and sizing honesty."
  },
  {
    "goal": "Unify inventory",
    "fit": "One truth across live, webstore, app and shop floor."
  },
  {
    "goal": "Launch an app properly",
    "fit": "Only when repeat demand pays for it, with a reason to install."
  },
  {
    "goal": "Own your audience",
    "fit": "Email and SMS lists alongside Meta, with consent."
  },
  {
    "goal": "Ship as fast as you sell",
    "fit": "Picking and dispatch rhythm matched to live nights."
  },
  {
    "goal": "Choose the right channel",
    "fit": "CommentSold for live community, Shopify and marketplaces where they fit better."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-basket-shopping",
    "title": "Live-First Thinking",
    "body": "We run CommentSold as a live-selling system, not a pretend marketplace."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About Traffic",
    "body": "The software brings no customers; we say so before you subscribe."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Inventory Discipline",
    "body": "Keywords, sizes and one stock truth treated as the product."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "We Protect Standing",
    "body": "Meta account health, oversells and chargebacks monitored weekly."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Calendar Discipline",
    "body": "Drops and lives planned while stock can still be bought well."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "Paid orders and repeat buyers drive decisions, not viewer counts."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Net proceeds after software, processing and returns — less flattering, more useful."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "CommentSold, Shopify, TikTok and in-store, each used for what it is good at."
  }
];

type CaseStudy = {
  name: string;
  href?: string;
  sub: string;
  img: string;
  alt: string;
  gallery: string;
  challenge: string;
  services: string;
  strategy: string;
  result: string;
  metrics: { value: string; label: string }[];
};

const cases: CaseStudy[] = [
  {
    "name": "Women's boutique",
    "sub": "CommentSold — Facebook lives",
    "img": "/images/aus-ind-fashion.webp",
    "alt": "Colourful clothing rails inside a bright fashion store",
    "gallery": "Lives with a run sheet",
    "challenge": "Loyal viewers, chaotic claims and carts that never got paid.",
    "services": "Line-ups, keywords, cart expiry and waitlists.",
    "strategy": "Consistent show times, fit shown on real bodies and invoices chased kindly.",
    "result": "More claims turning into paid, dispatched orders.",
    "metrics": [
      {
        "value": "Higher",
        "label": "Paid carts"
      },
      {
        "value": "Fewer",
        "label": "Oversells"
      },
      {
        "value": "Repeat",
        "label": "Regulars"
      }
    ]
  },
  {
    "name": "Apparel seller",
    "sub": "CommentSold — webstore & app",
    "img": "/images/fsh-insight-seo.webp",
    "alt": "Sneakers beside a folded hoodie on a plain background",
    "gallery": "App when it earns it",
    "challenge": "An app launched before repeat demand, then ignored.",
    "services": "Demand staging, push rhythm and app-only drops.",
    "strategy": "Webstore and lives proved the audience first; the app rewarded regulars.",
    "result": "An app customers open for a reason.",
    "metrics": [
      {
        "value": "Better",
        "label": "Repeat rate"
      },
      {
        "value": "Clearer",
        "label": "Drops"
      },
      {
        "value": "Less",
        "label": "Wasted spend"
      }
    ]
  },
  {
    "name": "Gift & home boutique",
    "sub": "CommentSold — seasonal lives",
    "img": "/images/jwl-gifting.webp",
    "alt": "A gift box lined with white tissue paper",
    "gallery": "Seasonal, planned",
    "challenge": "Holiday lives improvised while packing fell weeks behind.",
    "services": "Drop calendar, packing capacity and list building.",
    "strategy": "Previews, email and SMS filling rooms stock was ready for.",
    "result": "Big nights that shipped on time.",
    "metrics": [
      {
        "value": "Faster",
        "label": "Dispatch"
      },
      {
        "value": "Fuller",
        "label": "Lives"
      },
      {
        "value": "Cleaner",
        "label": "Inventory"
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
    <div className="csd-card-head">
      <span className="csd-tile csd-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="csd-list-card">
      <div className="csd-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function CommentSoldSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero csd-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">CommentSold Seller Management</Pill>
              <h1>CommentSold Management for Live-Selling Boutiques</h1>
              <p className="lead">CommentSold is the machinery behind the boutique live: a host holds up the dress, forty customers comment the keyword and their size, and carts, invoices and inventory sort themselves out while she reaches for the next style. What it is not is a marketplace. No shoppers arrive with the subscription. The audience on Facebook and Instagram, the host they trust and the stock they want are yours to build — we make sure the software, the shows and the shipping deserve them.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row csd-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a CommentSold audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="csd-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/fsh-hero.webp"
                  alt="Rails of colourful garments in a fashion boutique"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="csd-hero-stats">
                {heroStats.map((s) => (
                  <div className="csd-hero-stat" key={s.label}>
                    <span className="csd-hero-stat-icon">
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
      <section className="section csd-page">
        <div className="container">
          <div className="csd-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>CommentSold seller challenges we solve</h2>
            <p className="lead">Most struggling boutiques here have an audience or discipline problem dressed up as a software one. Customers will forgive a plain backdrop; they will not forgive oversold sizes, silent invoices or a parcel that takes three weeks.</p>
          </div>
          <div className="csd-prob-grid">
            {problems.map((pr) => (
              <article className="csd-prob-card" key={pr.title}>
                <span className="csd-tile csd-tile-orange csd-tile-lg">
                  <i className={pr.icon} aria-hidden="true" />
                </span>
                <div>
                  <h3>{pr.title}</h3>
                  <p>{pr.body}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. What We Do — Services */}
      <section className="section section-soft csd-page">
        <div className="container">
          <div className="csd-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our CommentSold services</h2>
            <p className="lead">Eight services in the order this channel judges you: setup and inventory, honest sizing, then lives, lists and paid orders.</p>
          </div>
          <div className="csd-services-grid">
            {services.map((sv) => (
              <article className="csd-service-card" key={sv.num}>
                <p className="csd-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="csd-closing">Selling through Shopify and TikTok too? See <Link href="/platforms/">all platforms we support</Link> for the wider picture.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft csd-page">
        <div className="container">
          <div className="csd-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Boutique live-commerce account management</h2>
            <p className="lead">Daily operations for live commerce — line-ups keyworded, carts chased kindly, parcels leaving while the excitement is still warm.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="csd-closing">The same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, with a live-night rhythm in front of it.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section csd-page">
        <div className="container">
          <div className="csd-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Products, keywords &amp; inventory optimization</h2>
            <p className="lead">Styles, sizes, keywords, fit and terms are the catalogue. In comment selling, missing detail is not a conversion leak; it is the unpaid cart, scheduled.</p>
          </div>
          <div className="csd-ops-grid">
            {catalogCards.map((c) => (
              <article className="csd-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="csd-closing">On many boutiques we review, sizing truth lives only in the host's head. Putting it on the product page is safer and better converting.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft csd-page">
        <div className="container">
          <div className="csd-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Audience building &amp; live discovery</h2>
            <p className="lead">Discovery is your Meta presence, groups and lists. The software indexes nothing for strangers, so content must earn the room.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="csd-closing">Social discovery and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  csd-page">
        <div className="container">
          <div className="csd-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Paid social for lives &amp; drops</h2>
            <p className="lead">Paid media here fills specific lives and recruits regulars. A good line-up at a consistent time usually beats broad spend.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="csd-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page; here, the line-up fills the room.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft csd-page">
        <div className="container">
          <div className="csd-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>On-camera creative &amp; fit content</h2>
            <p className="lead">Creative must show fit on real bodies under real lights. Eight asset types below — illustrative pool photography, not platform screenshots — in the order they usually matter.</p>
          </div>
          <div className="csd-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="csd-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="csd-bullets-card">
            <div className="csd-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="csd-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section csd-page csd-navy">
        <div className="container">
          <div className="csd-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion from comment to paid order</h2>
            <p className="lead">You do not control the algorithm, so conversion is upstream: the right styles, clear keywords, honest fit and invoices that arrive while customers still care.</p>
          </div>
          <div className="csd-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="csd-journey-item">
                <h4 className="csd-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right csd-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="csd-conv-grid">
            {conversionCards.map((c) => (
              <article className="csd-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list csd-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="csd-closing csd-closing-navy">A claim paid tonight and shipped tomorrow earns the next live. Fit honesty and dispatch speed quietly out-earn discounts.</p>
        </div>
      </section>

      {/* 10. Trust and Safety */}
      <section className="section  csd-page">
        <div className="container">
          <div className="csd-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Trust &amp; Safety
            </Pill>
            <h2>Operations, Meta standing &amp; performance</h2>
            <p className="lead">The monitoring layer. Meta standing, oversells, unpaid carts and returns affect proceeds far more than viewer counts.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section csd-page">
        <div className="container">
          <div className="csd-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Drops, seasons &amp; live peaks</h2>
            <p className="lead">The calendar runs on drops, seasons, paydays and holidays — planned with stock keyworded and packing capacity ready.</p>
          </div>
          <div className="csd-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="csd-timeline-item">
                <h4 className="csd-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right csd-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="csd-ops-grid">
            {campaignCards.map((c) => (
              <article className="csd-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="csd-closing">Holiday peaks are won on stock, keywords and packing weeks earlier, not on lives improvised during the rush.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft csd-page">
        <div className="container">
          <div className="csd-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our CommentSold growth process</h2>
            <p className="lead">Six steps, with audience and tool fit deliberately first. Launching an app to nobody is money spent in the wrong order.</p>
          </div>
          <div className="csd-steps-grid">
            {steps.map((st) => (
              <article className="csd-step-card" key={st.num}>
                <p className="csd-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="csd-closing">Advertising a chaotic live only oversells it faster. Inventory and discipline come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section csd-page">
        <div className="container">
          <div className="csd-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>CommentSold services by business goal</h2>
            <p className="lead">Start from the outcome: fuller lives, paid carts, or an audience you own.</p>
          </div>
          <div className="csd-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`csd-compare-row${i % 2 === 1 ? " csd-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft csd-page">
        <div className="container">
          <div className="csd-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for CommentSold</h2>
            <p className="lead">Eight reasons you can check. Ask us when we would tell a boutique not to subscribe yet — that answer tells you more than a portfolio.</p>
          </div>
          <div className="csd-why-grid">
            {whyUs.map((w) => (
              <article className="csd-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section csd-page">
        <div className="container">
          <div className="csd-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>CommentSold results &amp; case studies</h2>
            <p className="lead">Three illustrative engagement patterns for boutiques and live sellers — directional outcomes only, never guaranteed traffic, sales or app downloads. Full write-ups on the case studies page.</p>
          </div>
          <div className="csd-case-grid">
            {cases.map((c) => (
              <article className="csd-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="csd-case-sub">{c.sub}</p>
                <Image className="csd-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="csd-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="csd-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="csd-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="csd-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="csd-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="csd-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="csd-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row csd-case-btns">
            <Link className="btn" href="/case-studies/">
              Read the full case studies
            </Link>
            <Link className="btn btn-outline" href="/portfolio/">
              See the portfolio <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 16. FAQs */}
      <section className="section csd-page">
        <div className="container">
          <div className="csd-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>CommentSold FAQs</h2>
            <p className="lead">Eight questions that come up in most CommentSold conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section csd-page final-cta-blue csd-cta">
        <div className="container">
          <h2>Turn your audience into paid orders, live</h2>
          <p className="lead">Book a CommentSold audit. We will review audience, lives, inventory, carts, margins and shipping, and tell you whether the tool fits, what belongs on Shopify or TikTok and which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row csd-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a CommentSold audit
            </Link>
            <Link className="btn" href="/pricing/" style={{ background: "transparent", borderColor: "#fff" }}>
              See pricing and packages <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

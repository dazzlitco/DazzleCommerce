import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Mytheresa Seller Management | Luxury Brand Agency",
  description: "Mytheresa seller management for approved luxury brands: buyer readiness, exclusives and VIP clienteling. No listing promises — an honest audit.",
  alternates: { canonical: "https://dazzlecommerce.com/mytheresa-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/mytheresa-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Mytheresa Seller Management | Luxury Brand Agency",
    description: "Mytheresa seller management for approved luxury brands: buyer readiness, exclusives and VIP clienteling. No listing promises — an honest audit.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Mytheresa Seller Management | Luxury Brand Agency",
    description: "Mytheresa seller management for approved luxury brands: buyer readiness, exclusives and VIP clienteling. No listing promises — an honest audit.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "How to sell on Mytheresa as a brand?",
    "a": "There is no seller sign-up or dashboard to open. How to sell on Mytheresa means earning a wholesale buy: a coherent collection, credible price architecture, delivery reliability and a reason its Munich buying team needs you beside the houses already in the edit. We prepare that case; the decision is entirely theirs."
  },
  {
    "q": "What are Mytheresa seller fees and costs?",
    "a": "Mytheresa seller fees are not a published commission card, because most brands trade wholesale or on negotiated terms. Your real costs are wholesale margin, samples, imagery, exclusives, freight, returns arrangements and markdown support where agreed. Model the season on signed terms, never on marketplace folklore."
  },
  {
    "q": "Who can sell on Mytheresa — what is the eligibility?",
    "a": "Approved luxury and designer brands only, chosen by its buyers for womenswear, menswear, kidswear, shoes, bags and fine jewellery. Resellers, grey-market stock and white-label ranges are not eligible, and nobody can promise you a listing."
  },
  {
    "q": "Mytheresa, NET-A-PORTER or Farfetch?",
    "a": "Mytheresa is a tight, service-led edit with powerful VIP clienteling; NET-A-PORTER is editorial scale; Farfetch is boutique breadth. The right first door depends on your price point, category gaps and how much control you need over presentation."
  },
  {
    "q": "What does the buying team judge first?",
    "a": "Whether the collection sits credibly between neighbouring brands, whether hero pieces photograph at their standard, and whether you deliver complete size runs on the promised week. A beautiful lookbook with late production loses to a reliable rival."
  },
  {
    "q": "Who handles fulfilment and the yellow box?",
    "a": "Mytheresa owns the client experience — its warehousing, packaging, shipping and returns — under your agreement. Your job is compliant, labelled, on-time inbound stock and product data that needs no chasing."
  },
  {
    "q": "How do exclusives and capsules work?",
    "a": "A colourway, capsule or early window can give buyers and VIP stylists a story, but only if production and imagery are ready. We plan exclusives a season ahead, not as a favour requested at delivery."
  },
  {
    "q": "Can you guarantee acceptance or sell-through?",
    "a": "No, and walk away from anyone who does. We improve readiness, assortment and presentation; Mytheresa chooses brands and its clients choose dresses."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-gem",
    "value": "Curated",
    "label": "Buying-team selection"
  },
  {
    "icon": "fa-solid fa-crown",
    "value": "VIP",
    "label": "Loyal client base"
  },
  {
    "icon": "fa-solid fa-chart-line",
    "value": "Higher",
    "label": "Full-price sell-through"
  },
  {
    "icon": "fa-solid fa-star",
    "value": "Steadier",
    "label": "Brand presentation"
  }
];

const heroChecks = [
  "Honest model first: Mytheresa buys through its own team — we build the brand case, seasonal assortment and margin story, and Mytheresa decides who is stocked",
  "Presentation held to a boutique standard, with fit, fabric and styling detail that supports full-price selling",
  "Seasonal planning around buys, capsules and exclusives, modelled after wholesale terms and returns"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "No buying-team strategy",
    "body": "Approaching Mytheresa with a generic deck and no case for where the brand sits in its edit."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "Edit overlap",
    "body": "Offering the same categories and price architecture as houses already stocked, with no distinction."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Seasonal range gaps",
    "body": "A collection with heroes but no depth in the sizes, colours and carryover styles clients reorder."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Imagery below boutique bar",
    "body": "Wholesale packshots beside refined editorial photography, quietly losing the comparison."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Thin product detail",
    "body": "Missing fabric, fit and care guidance that full-price luxury shoppers expect."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Wholesale margin unmodelled",
    "body": "Terms accepted without modelling markdown support, returns and seasonal sell-through risk."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Delivery windows missed",
    "body": "Seasonal shipments arriving after the drop and clienteling moment has passed."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Markdown dependence",
    "body": "Sell-through only once sale starts because full-price presentation never earned demand."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Exclusives unplanned",
    "body": "No capsules or exclusive colourways to give Mytheresa clients something unavailable elsewhere."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Clienteling moments missed",
    "body": "Pre-orders, private previews and gifting peaks passing with no brand support ready."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "No sell-through view",
    "body": "Slow styles never re-presented, swapped or planned out of the next buy."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Brand story missing",
    "body": "No designer narrative or provenance to justify a place beside established houses."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Buying-Team Readiness",
    "body": "Brand book, price architecture, distribution list and delivery record assembled the way a Munich buyer reads them.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Seasonal Assortment",
    "body": "Hero dresses, tailoring, shoes and bags edited for her client, not your full line sheet dumped online."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Edit and Search Presence",
    "body": "Designer-page, category and occasion visibility — wedding guest, ski, evening — where wealthy clients actually browse.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Clienteling Moments",
    "body": "Private previews, VIP styling hooks and gifting stories prepared for the stylists who move full-price units.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Fashion Calendar",
    "body": "Pre-fall, resort, party season and sale handled as four different businesses with four different buys."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Luxury Imagery",
    "body": "On-model, detail and fabric photography to house standard, with fit notes that prevent the return.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Full-Price Conversion",
    "body": "Size availability, exclusives and story before markdown, because her client rarely needs persuading on price alone.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Season Review",
    "body": "Sell-through by style and size, returns causes, and an honest case for next season's buy.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Edit Fit",
    "items": [
      "Neighbouring brands and price gaps in your category",
      "Occasions the client shops: evening, resort, ski, work",
      "Sizes and regions where demand concentrates"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Product Data",
    "items": [
      "Fabric, lining, care and country of origin complete",
      "Fit guidance from a real fitting, not the pattern card",
      "Model height and size worn, every time",
      "Colour names clients and stylists understand"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Assortment Shape",
    "items": [
      "Hero pieces bought deep, experiments bought shallow",
      "Exclusives and capsules separated from core",
      "Kidswear and menswear only where credible",
      "Carryover icons protected from sale fatigue"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "In-Season Care",
    "items": [
      "Broken size runs flagged to the buyer early",
      "Reorder and swap conversations with evidence",
      "Returns reasons fed into fit notes",
      "Markdown timing agreed, never improvised"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Order confirmations and delivery windows tracked weekly",
    "Inbound labelling and compliance to warehouse spec",
    "Product data delivered before stock, not after"
  ],
  [
    "Sample and imagery deadlines owned by one person",
    "Size-run gaps escalated while reorders still help",
    "Price and currency files checked per region"
  ],
  [
    "Returns and quality claims answered fast",
    "Buyer meetings prepared with sell-through evidence",
    "Season ledger: bought, delivered, sold, returned"
  ]
];

const organicLists: string[][] = [
  [
    "Designer page story a stylist can retell",
    "Occasion edits: wedding, evening, resort, ski",
    "Category filters completed — length, sleeve, material"
  ],
  [
    "New-in timing matched to delivery reality",
    "Exclusives labelled and explained",
    "Search words clients use, not studio nicknames"
  ],
  [
    "Neighbouring brands watched each drop",
    "Gifting content ready before December",
    "No discount language on full-price pieces"
  ]
];

const paidLists: string[][] = [
  [
    "Co-op and sponsored visibility only where offered",
    "Private-sale and preview windows respected",
    "VIP events supported with product, not banners"
  ],
  [
    "Party, resort and gifting peaks planned a season out",
    "Exclusives launched with imagery already approved",
    "Sale depth agreed with the buyer in advance"
  ],
  [
    "Wholesale margin and markdown in one model",
    "Spend compared with NET-A-PORTER and Farfetch honestly",
    "Judged on full-price sell-through, not clicks"
  ]
];

const healthLists: string[][] = [
  [
    "Delivery punctuality scored like the buyer scores it",
    "Quality and defect claims logged by style",
    "Returns rate watched by size and fabric"
  ],
  [
    "Grey-market and price-parity risks policed",
    "Imagery and data rejections fixed at source",
    "Stock accuracy between your ERP and their warehouse"
  ],
  [
    "Duties, origin and labelling compliance current",
    "Exclusivity promises kept across retailers",
    "One exception list before every buyer call"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/fsh-merchandising.webp",
    "alt": "Clothing rails of colourful garments in a bright boutique",
    "title": "Boutique assortment presentation"
  },
  {
    "img": "/images/can-ind-fashion.webp",
    "alt": "Clothing rails of colourful garments inside a fashion studio",
    "title": "Seasonal collection rail"
  },
  {
    "img": "/images/ind-ind-fashion.webp",
    "alt": "Rails of brightly coloured garments in a fashion store",
    "title": "Global luxury edit"
  },
  {
    "img": "/images/jwl-merchandising.webp",
    "alt": "A jewellery display case filled with rings and necklaces",
    "title": "Fine jewellery presentation"
  },
  {
    "img": "/images/bty-merchandising.webp",
    "alt": "Shelves stocked with skincare and cosmetics products",
    "title": "Beauty category edit"
  },
  {
    "img": "/images/aus-ind-fashion.webp",
    "alt": "Clothing store interior with rails of colourful garments",
    "title": "International client edit"
  },
  {
    "img": "/images/ecommerce-creative-content-aurelia-studio-product.webp",
    "alt": "Flat lay of apparel and accessories styled for a product shoot",
    "title": "Editorial product styling"
  },
  {
    "img": "/images/fsh-insight-retention.webp",
    "alt": "A gift box lined with white tissue paper",
    "title": "Luxury gifting presentation"
  }
];

const creativeLists: string[][] = [
  [
    "On-model front, back and movement",
    "Fabric and embellishment in macro",
    "Dress length shown on a known height",
    "Bag interior, hardware and scale"
  ],
  [
    "Shoes on foot, heel height honest",
    "Evening pieces lit as they will be worn",
    "Short film for drape and sequins",
    "No runway shot hiding a production change"
  ]
];

const journeyLabels = [
  "Discover",
  "Product page",
  "Size & delivery check",
  "Repeat purchase"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "The Edit",
    "items": [
      "A reason to exist beside famous neighbours",
      "Hero pieces easy to find and style",
      "Exclusives that feel like access"
    ]
  },
  {
    "title": "Fit Certainty",
    "items": [
      "Real fit notes and model size",
      "Fabric behaviour explained plainly",
      "Size runs complete at launch"
    ]
  },
  {
    "title": "Clienteling",
    "items": [
      "Stylists briefed before the drop",
      "Gifting and occasion hooks ready",
      "VIP previews stocked properly"
    ]
  },
  {
    "title": "Price Integrity",
    "items": [
      "Full price defended by story",
      "Sale timed, not panicked",
      "Parity kept across retailers"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "Assortment & case",
  "Catalogue ready",
  "Season launch",
  "Sale period",
  "Post-season"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Luxury Year",
    "items": [
      "Resort, pre-fall, party season, ski and gifting",
      "Deliveries landed before clients travel",
      "Sale treated as clearance, not strategy"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Assortment Mechanics",
    "items": [
      "Depth on icons, breadth with discipline",
      "Capsules and colour exclusives pre-sold internally",
      "Reorder triggers agreed at the buy"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Client Moments",
    "items": [
      "Private previews and stylist picks",
      "Wedding-guest and evening edits",
      "Yellow-box gifting deadlines respected"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Season Post-Mortem",
    "items": [
      "Sell-through and returns by style",
      "What the VIP client actually wore",
      "Next buy argued from evidence"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Readiness Audit",
    "body": "Collection, prices, distribution and delivery record judged as a buyer would."
  },
  {
    "num": "02",
    "title": "Gap Analysis",
    "body": "Where her edit has room — category, occasion, price — and where it does not."
  },
  {
    "num": "03",
    "title": "Season Case",
    "body": "Assortment, exclusives and imagery plan for one credible first buy."
  },
  {
    "num": "04",
    "title": "Approach and Samples",
    "body": "Introductions and materials prepared; no listing is ever promised."
  },
  {
    "num": "05",
    "title": "Deliver Impeccably",
    "body": "Data, stock and imagery on time, complete, labelled correctly."
  },
  {
    "num": "06",
    "title": "Earn the Reorder",
    "body": "Sell-through reviewed style by style before the next appointment."
  }
];

const fitRows = [
  {
    "goal": "Get buyer-ready",
    "fit": "Brand book, prices and delivery proof assembled properly."
  },
  {
    "goal": "Win an exclusive",
    "fit": "Capsule or colourway planned a season ahead with imagery."
  },
  {
    "goal": "Sell evening and occasion",
    "fit": "Edits, fit certainty and stylist hooks for event dressing."
  },
  {
    "goal": "Protect full price",
    "fit": "Story, scarcity and parity instead of early markdown."
  },
  {
    "goal": "Fix returns",
    "fit": "Fit notes, fabric truth and size data from real fittings."
  },
  {
    "goal": "Deliver without drama",
    "fit": "Inbound compliance and deadlines owned weekly."
  },
  {
    "goal": "Grow VIP demand",
    "fit": "Previews and clienteling product prepared for stylists."
  },
  {
    "goal": "Choose your luxury doors",
    "fit": "Mytheresa, NET-A-PORTER, Farfetch sequenced honestly."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-gem",
    "title": "Wholesale Realism",
    "body": "This is a buy to earn, not a dashboard to open."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "No Acceptance Promises",
    "body": "Anyone guaranteeing a Mytheresa listing is selling fiction."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Edit Thinking",
    "body": "We position you between neighbours, not in a vacuum."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "Delivery Discipline",
    "body": "Late size runs lose reorders; we manage the calendar."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Clienteling Aware",
    "body": "Stylists and VIP previews move units banners never will."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Fit Before Film",
    "body": "Returns prevented in data, not apologised for later."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Margin Honesty",
    "body": "Wholesale, markdown and exclusives in one season model."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Door Sequencing",
    "body": "Luxury retailers chosen in an order that protects price."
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
    "name": "Casa Lumière",
    "sub": "Mytheresa — womenswear",
    "img": "/images/fsh-hero.webp",
    "alt": "Clothing rails with colourful garments inside a fashion studio showroom",
    "gallery": "Casa Lumière seasonal edit",
    "challenge": "Strong collection, thin content: no fit guidance and imagery that lost every boutique comparison.",
    "services": "Catalogue, imagery and season planning.",
    "strategy": "Rebuild listings with fit detail and editorial imagery, then plan new-season drops a quarter out.",
    "result": "Conversion and full-price sell-through up, with returns down on core styles.",
    "metrics": [
      {
        "value": "Higher",
        "label": "Conversion"
      },
      {
        "value": "Fewer",
        "label": "Returns"
      },
      {
        "value": "Steadier",
        "label": "Full-price sales"
      }
    ]
  },
  {
    "name": "Studio Brandt",
    "sub": "Mytheresa — tailoring & outerwear",
    "img": "/images/cs-lumen-hero.webp",
    "alt": "Designer fashion presented in an elegant boutique setting",
    "gallery": "Studio Brandt capsule presentation",
    "challenge": "Slow sizes tying up cash and capsule moments missed because deliveries were never ready.",
    "services": "Assortment operations, campaigns and analytics.",
    "strategy": "Size-level planning, capsules prepared ahead, and re-presentation of aged stock.",
    "result": "Aged stock cleared faster and margin per season improved on the same range.",
    "metrics": [
      {
        "value": "Lower",
        "label": "Stock age"
      },
      {
        "value": "Higher",
        "label": "Margin/season"
      },
      {
        "value": "More",
        "label": "Repeat buyers"
      }
    ]
  },
  {
    "name": "Aurelia Fine Jewellery",
    "sub": "Mytheresa — fine jewellery",
    "img": "/images/jwl-hero.webp",
    "alt": "Gold bracelets displayed on stands in a jewellery shop",
    "gallery": "Aurelia gifting edit creative",
    "challenge": "Sales only in sale periods, with hero pieces unavailable in gifting peaks.",
    "services": "Merchandising, availability and promotions.",
    "strategy": "Gifting edit placement, peak availability planning, and promotion timing matched to the fashion calendar.",
    "result": "Steadier full-price sales and larger baskets through peak.",
    "metrics": [
      {
        "value": "Larger",
        "label": "Basket size"
      },
      {
        "value": "Steadier",
        "label": "Full-price mix"
      },
      {
        "value": "Higher",
        "label": "Peak availability"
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
    <div className="myt-card-head">
      <span className="myt-tile myt-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="myt-list-card">
      <div className="myt-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function MytheresaSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero myt-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-gem">Mytheresa Seller Management</Pill>
              <h1>Mytheresa Seller Management for Luxury Brands</h1>
              <p className="lead">Mytheresa is a Munich-born luxury multi-brand retailer with a tightly edited assortment, a loyal high-spending client base and a buying team that chooses every brand on the platform. There is no open seller sign-up: wholesale partnership, seasonal buys and presentation standards decide who trades. We prepare brands for that conversation and support the seasonal trading, exclusives and content that keep a partnership growing.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row myt-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Mytheresa audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="myt-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/fsh-conversion.webp"
                  alt="Clothing rails of colourful dresses and shirts in a fashion studio"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="myt-hero-stats">
                {heroStats.map((s) => (
                  <div className="myt-hero-stat" key={s.label}>
                    <span className="myt-hero-stat-icon">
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
      <section className="section myt-page">
        <div className="container">
          <div className="myt-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Mytheresa brand challenges we solve</h2>
            <p className="lead">Brands stall at Mytheresa for buyer reasons: no clear place in the edit, prices that confuse the rail, samples that photograph poorly, or production that cannot land a complete size run in the promised week.</p>
          </div>
          <div className="myt-prob-grid">
            {problems.map((pr) => (
              <article className="myt-prob-card" key={pr.title}>
                <span className="myt-tile myt-tile-orange myt-tile-lg">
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
      <section className="section section-soft myt-page">
        <div className="container">
          <div className="myt-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Mytheresa services</h2>
            <p className="lead">Eight pieces of work from buyer readiness to the reorder meeting — because the second buy is the real prize.</p>
          </div>
          <div className="myt-services-grid">
            {services.map((sv) => (
              <article className="myt-service-card" key={sv.num}>
                <p className="myt-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="myt-closing">Selling luxury elsewhere too? See <Link href="/farfetch-seller-management/">Farfetch</Link> or <Link href="/platforms/">all platforms we support</Link>.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft myt-page">
        <div className="container">
          <div className="myt-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">Delivery windows, product data, imagery deadlines and size-run gaps. Unglamorous precision is what luxury buyers remember.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="myt-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to Mytheresa.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section myt-page">
        <div className="container">
          <div className="myt-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>How to sell on Mytheresa: the wholesale operation</h2>
            <p className="lead">How to sell on Mytheresa begins in the data file: fabric, fit, origin and model size. Mytheresa seller fees matter less than a return caused by a missing lining note.</p>
          </div>
          <div className="myt-ops-grid">
            {catalogCards.map((c) => (
              <article className="myt-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="myt-closing">A dress returned for length was usually mis-described, not mis-made. Fit guidance is the cheapest conversion work in luxury.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft myt-page">
        <div className="container">
          <div className="myt-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Mytheresa search &amp; organic visibility</h2>
            <p className="lead">Her client browses occasions and designer pages, guided by stylists. Visibility means being right for the edit, not shouting keywords.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="myt-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  myt-page">
        <div className="container">
          <div className="myt-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Mytheresa advertising &amp; paid growth</h2>
            <p className="lead">There is no ad auction to win. Previews, exclusives and clienteling moments are the promotional currency here.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="myt-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft myt-page">
        <div className="container">
          <div className="myt-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Mytheresa seller fees, terms and promotional moments</h2>
            <p className="lead">Eight image types that carry a four-figure decision. Illustrative pool photography below; your collection is shot to house standard.</p>
          </div>
          <div className="myt-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="myt-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="myt-bullets-card">
            <div className="myt-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="myt-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section myt-page myt-navy">
        <div className="container">
          <div className="myt-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">Checkout, packaging and service are Mytheresa's. Yours is everything before it: the edit, the fit, the size run and the story a stylist retells.</p>
          </div>
          <div className="myt-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="myt-journey-item">
                <h4 className="myt-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right myt-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="myt-conv-grid">
            {conversionCards.map((c) => (
              <article className="myt-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list myt-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="myt-closing myt-closing-navy">A brand that only moves in sale teaches VIP clients to wait. Full-price desire is built in the buy, months earlier.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  myt-page">
        <div className="container">
          <div className="myt-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Marketplace operations &amp; seller performance</h2>
            <p className="lead">Punctuality, defects and returns are your seller rating, even if no dashboard calls it that.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section myt-page">
        <div className="container">
          <div className="myt-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; regional peaks</h2>
            <p className="lead">Resort before she travels, party before December, ski before snow — deliveries timed to a wealthy client's diary.</p>
          </div>
          <div className="myt-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="myt-timeline-item">
                <h4 className="myt-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right myt-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="myt-ops-grid">
            {campaignCards.map((c) => (
              <article className="myt-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="myt-closing">Peak is won at the buying appointment. By November you are only protecting what was decided in March.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft myt-page">
        <div className="container">
          <div className="myt-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Mytheresa growth process</h2>
            <p className="lead">Six stages, with readiness first, because approaching a buyer before production can deliver burns the one first impression.</p>
          </div>
          <div className="myt-steps-grid">
            {steps.map((st) => (
              <article className="myt-step-card" key={st.num}>
                <p className="myt-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="myt-closing">More marketing cannot fix a collection with no place in the edit. Position first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section myt-page">
        <div className="container">
          <div className="myt-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Mytheresa services by business goal</h2>
            <p className="lead">First buy, exclusive, occasion dressing or fewer returns — start from the season's real objective.</p>
          </div>
          <div className="myt-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`myt-compare-row${i % 2 === 1 ? " myt-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft myt-page">
        <div className="container">
          <div className="myt-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Mytheresa</h2>
            <p className="lead">Ask us which luxury door we would knock on first for your prices. It is not always this one.</p>
          </div>
          <div className="myt-why-grid">
            {whyUs.map((w) => (
              <article className="myt-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section myt-page">
        <div className="container">
          <div className="myt-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Mytheresa results &amp; case studies</h2>
            <p className="lead">Three illustrative patterns from designer womenswear, shoes and occasion dressing — directional only, never promised acceptance. Full write-ups on the case studies page.</p>
          </div>
          <div className="myt-case-grid">
            {cases.map((c) => (
              <article className="myt-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="myt-case-sub">{c.sub}</p>
                <Image className="myt-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="myt-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="myt-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="myt-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="myt-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="myt-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="myt-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="myt-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row myt-case-btns">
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
      <section className="section myt-page">
        <div className="container">
          <div className="myt-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Mytheresa FAQs</h2>
            <p className="lead">Eligibility, terms, exclusives and fulfilment, without the folklore. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section myt-page final-cta-blue myt-cta">
        <div className="container">
          <h2>Find out what your brand could do on Mytheresa</h2>
          <p className="lead">Book a Mytheresa readiness audit. We will judge edit fit, price architecture, imagery, delivery capability and returns risk, and tell you whether to approach now, next season, or through another door first — whether or not you hire us.</p>
          <div className="btn-row myt-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Mytheresa audit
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

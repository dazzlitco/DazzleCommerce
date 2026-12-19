import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Dewu & POIZON Seller Management Agency | Authenticated Sneakers, Streetwear & Luxury",
  description: "Dewu and POIZON seller management: authentication-ready sneakers, streetwear and luxury, bid pricing, brand authorization, Chinese operations and honest local-entity and cross-border limits.",
  alternates: { canonical: "https://dazzlecommerce.com/dewu-poizon-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/dewu-poizon-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Dewu & POIZON Seller Management Agency | Authenticated Sneakers, Streetwear & Luxury",
    description: "Dewu and POIZON seller management: authentication-ready sneakers, streetwear and luxury, bid pricing, brand authorization, Chinese operations and honest local-entity and cross-border limits.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Dewu & POIZON Seller Management Agency | Authenticated Sneakers, Streetwear & Luxury",
    description: "Dewu and POIZON seller management: authentication-ready sneakers, streetwear and luxury, bid pricing, brand authorization, Chinese operations and honest local-entity and cross-border limits.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "How does Dewu's authentication model work?",
    "a": "Dewu built its name on inspect-before-delivery: when an order sells, the item goes to Dewu for authenticity and condition checks before it is shipped on to the buyer. Fail inspection and the sale dies, with penalties and account consequences possible. That makes clean sourcing and exact condition grading the whole business, not an afterthought."
  },
  {
    "q": "What is the difference between Dewu and POIZON?",
    "a": "Dewu is the original Chinese platform, in Chinese, for mainland consumers. POIZON is its international arm serving shoppers outside China. They share the authentication idea but not identical seller access, catalogue or demand, so we plan them as related but separate channels."
  },
  {
    "q": "Can a foreign brand sell on Dewu directly?",
    "a": "Usually not as simply as listing on a Western marketplace. Expect Chinese business registration or a local partner, brand authorization or trademark evidence, Chinese-language operations and domestic logistics into Dewu's inspection flow. Cross-border and POIZON routes exist for some categories and sellers, but eligibility is Dewu's call and we check it before promising anything."
  },
  {
    "q": "What sells on Dewu?",
    "a": "Sneakers first, then streetwear, luxury, watches, beauty, collectibles, electronics and lifestyle products bought by younger Chinese consumers who care about authenticity and drops. Generic unbranded ranges have little reason to be here."
  },
  {
    "q": "How do Dewu fees work?",
    "a": "Plan around category-dependent commission and service charges, authentication and logistics costs in the inspection flow, and penalties if items fail or ship late. Terms vary by seller type and category, so we model net margin per SKU and size on your actual terms."
  },
  {
    "q": "How is pricing different here?",
    "a": "Many products trade like a market: multiple sellers, size-level prices, bids and rapid moves around releases and restocks. Winning is about the right size curve at the right ask on the right day, not a static recommended retail price."
  },
  {
    "q": "Who owns the Dewu account and catalogue?",
    "a": "Your business or your contracted local entity should — and that distinction is exactly what we pin down in writing before launch, including what happens to the shop, data and stock if a partner relationship ends."
  },
  {
    "q": "Can you run Dewu alongside Tmall and Xiaohongshu?",
    "a": "Yes. Dewu for authenticated demand and price discovery, Tmall for flagship retail, Xiaohongshu for seeding and content, with allocation planned so channels do not starve each other of key sizes."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-shield-halved",
    "value": "Verified",
    "label": "Authentication first"
  },
  {
    "icon": "fa-solid fa-shoe-prints",
    "value": "Sneakers",
    "label": "Streetwear & luxury"
  },
  {
    "icon": "fa-solid fa-mobile-screen",
    "value": "Dewu App",
    "label": "Young China shoppers"
  },
  {
    "icon": "fa-solid fa-globe",
    "value": "POIZON",
    "label": "International arm"
  }
];

const heroChecks = [
  "Authentication is the model, not a badge: products are inspected by Dewu before they reach the buyer, so sourcing, condition and paperwork decide whether you trade at all",
  "Honest access check first — Dewu in China generally means a Chinese entity, brand authorization or an approved partner route; POIZON cross-border is narrower than most decks claim",
  "Pricing managed like a market, with bids, sizes and release cycles watched daily rather than a fixed price list set once a quarter"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "No legal route in",
    "body": "Assuming a foreign company can simply open a Dewu shop, then discovering entity and authorization requirements."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "Sourcing that fails inspection",
    "body": "Grey or undocumented stock rejected at authentication, with penalties and a damaged account."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Condition graded generously",
    "body": "Box damage, missing accessories or wear described away until Dewu's inspectors find it."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Static pricing",
    "body": "One price for every size while the market moves daily around releases."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Size curve wrong",
    "body": "Cash in sizes nobody bids for, stockouts in the sizes that trade."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Partner opacity",
    "body": "A local partner holding the shop, data and settlements with no exit terms."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Drops missed",
    "body": "Release, restock and collaboration windows arriving with no allocation plan."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Late shipment to inspection",
    "body": "Dispatch deadlines into Dewu's flow missed, orders cancelled."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Chinese content thin",
    "body": "Product, sizing and authenticity information shoppers cannot verify."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Counterfeit-adjacent risk",
    "body": "Parallel stock and paperwork gaps that put the whole account at risk."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "No market view",
    "body": "Bids, sell-through and competitor asks never tracked by size."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "POIZON assumed identical",
    "body": "China plan copied internationally where demand and access differ."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Dewu / POIZON Account Management",
    "body": "Route-to-market checks, entity or partner setup, authorization file and daily trading.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Listing & Catalog Management",
    "body": "SKU, size, condition and authenticity data completed to inspection standard."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Dewu SEO & Discovery",
    "body": "Chinese keyword, model-number and drop-led discovery research.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Promotions & Paid Visibility",
    "body": "Bid, ask and campaign pricing managed against live market movement.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Campaign & Peak Management",
    "body": "Releases, restocks, 618 and Double 11 planned with allocation ready."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Photography & Creative",
    "body": "On-foot, detail and condition imagery that supports authentication trust.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Conversion & Basket Optimization",
    "body": "Size availability, price position and condition clarity that convert bids.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Channel Expansion",
    "body": "Size-level sell-through and margin, plus Tmall and Xiaohongshu planning.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Model, colourway and size-level demand research",
      "Bid, ask and competitor seller analysis",
      "Authorization, trademark and import requirement mapping"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Exact model numbers, colourways and Chinese product names",
      "Condition, box and accessory status stated precisely",
      "Sizing in Chinese conventions, not converted guesses",
      "Authenticity and sourcing information made visible"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalogue Structure",
    "items": [
      "SKUs structured by size the way the market trades",
      "New, used and collectible condition separated cleanly",
      "Hero colourways beside depth lines",
      "Release and restock range architecture"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Sell-through and bid tracking by size",
      "Inspection-failure analysis feeding sourcing fixes",
      "Price moves tested against market depth",
      "Continuous updates on a documented cycle"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Account management — authorization file and shop presentation",
    "Catalogue and size-level price maintenance",
    "Market monitoring across competing sellers"
  ],
  [
    "Chinese customer service coordination",
    "Shipment into inspection tracked to deadline",
    "Inspection failures and returns handled by cause"
  ],
  [
    "Release and campaign maintenance",
    "Settlement reconciliation with entity or partner",
    "Reporting on size sell-through and net margin"
  ]
];

const organicLists: string[][] = [
  [
    "Chinese search terms, model numbers and nicknames",
    "Titles with brand, model and colourway up front",
    "Attribute completeness for size and category filters"
  ],
  [
    "Correct product matching so listings join the right market",
    "Condition and authenticity signals as ranking inputs",
    "Content and community presence around drops"
  ],
  [
    "Ask price against live bids, not last month's market",
    "Catalogue refreshed ahead of releases",
    "Competitor tracking across Chinese fashion platforms"
  ]
];

const paidLists: string[][] = [
  [
    "Campaign placement where eligible, by category",
    "Price support on depth sizes, not blanket cuts",
    "Launch visibility around releases and collaborations"
  ],
  [
    "618, Double 11 and drop-calendar timing",
    "Chinese creative for young fashion shoppers",
    "POIZON activity separated from Dewu China"
  ],
  [
    "Discount depth modelled against commission and inspection costs",
    "Budget split across Dewu, Tmall and Xiaohongshu",
    "Spend measured on net margin by size"
  ]
];

const healthLists: string[][] = [
  [
    "Inspection pass rate and failure reasons",
    "Listing status — flagged, removed or authorization queries",
    "Dispatch-to-inspection deadline tracking"
  ],
  [
    "Penalties, cancellations and returns by cause",
    "Size-level stock and market-depth monitoring",
    "Settlement and partner-account reconciliation"
  ],
  [
    "Trademark and authorization data maintenance",
    "Release and campaign calendar awareness",
    "Operational reporting with an exception list"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/sft-acquisition-2.webp",
    "alt": "A pair of running shoes on a plain background",
    "title": "Sneaker product imagery"
  },
  {
    "img": "/images/sft-acquisition.webp",
    "alt": "A runner mid-stride in training shoes",
    "title": "On-foot lifestyle creative"
  },
  {
    "img": "/images/fsh-insight-conversion.webp",
    "alt": "Folded shirt styled with a phone, watch and sneakers",
    "title": "Streetwear styling"
  },
  {
    "img": "/images/jwl-hero.webp",
    "alt": "A jewellery display case filled with rings and necklaces",
    "title": "Luxury & jewellery presentation"
  },
  {
    "img": "/images/jwl-acquisition-2.webp",
    "alt": "A necklace and ring photographed in close detail",
    "title": "Detail & condition close-ups"
  },
  {
    "img": "/images/fsh-acquisition.webp",
    "alt": "Creator filming a fashion video on a camera",
    "title": "Drop & content creative"
  },
  {
    "img": "/images/elc-acquisition-2.webp",
    "alt": "Wireless headphones beside a closed laptop",
    "title": "Electronics & collectibles"
  },
  {
    "img": "/images/jwl-gifting.webp",
    "alt": "A gift box lined with white tissue paper",
    "title": "Box & completeness imagery"
  }
];

const creativeLists: string[][] = [
  [
    "Exact colourway and model imagery",
    "Stitching, label and detail close-ups",
    "Box, tags and accessories shown honestly",
    "On-foot and styled lifestyle shots"
  ],
  [
    "Condition graphics for used and collectible lines",
    "Release and collaboration campaign creative",
    "Chinese sizing and fit guidance",
    "Short unboxing and verification clips"
  ]
];

const journeyLabels = [
  "Drop discovery",
  "Bid & size check",
  "Authentication",
  "Collection building"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Ask against live bids by size",
      "Key sizes protected, depth sizes priced to move",
      "Release pricing planned, not panicked"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Imagery that proves model and condition",
      "Box and accessory completeness clear",
      "Availability kept honest"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Inspection pass rate as the trust signal",
      "Authorization and sourcing visible",
      "Chinese care that answers fast"
    ]
  },
  {
    "title": "Retention",
    "items": [
      "Collectors brought back for the next drop",
      "Restock alerts and community content",
      "Cross-category streetwear and accessories"
    ]
  }
];

const campaignTimeline = [
  "Route check",
  "Authorization",
  "Catalogue ready",
  "Release window",
  "618 / Double 11",
  "Post-drop"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "China Drop Calendar",
    "items": [
      "Releases, restocks, 618 and Double 11 planned ahead",
      "Allocation by size curve, not total units",
      "Inspection and logistics capacity planned"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Market Pricing",
    "items": [
      "Ask and bid strategy by size and depth",
      "Markdown cadence for slow sizes only",
      "Competitor seller monitoring during drops"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Campaign Traffic",
    "items": [
      "Visibility scaled for release windows",
      "Content seeded before the drop",
      "New colourways launched into demand"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Drop",
    "items": [
      "Net margin after commission, inspection and returns",
      "Size-level sell-through quality",
      "Learnings fed into the next release"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Route to market, authorization, sourcing, condition grading, pricing and size curve. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Chinese market, bid and competitor research, plus a margin model with inspection and penalty risk in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan around drops and Chinese retail peaks, with named owners."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Fix sourcing paperwork, catalogue and condition data before scaling volume."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Releases and campaigns timed to demand, priced by size."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Inspection pass rate and market depth watched weekly, then POIZON, Tmall or Xiaohongshu where eligible."
  }
];

const fitRows = [
  {
    "goal": "Get into Dewu legally",
    "fit": "Entity, partner, authorization and cross-border eligibility checked first."
  },
  {
    "goal": "Stop inspection failures",
    "fit": "Sourcing, paperwork and condition grading rebuilt to Dewu's bar."
  },
  {
    "goal": "Price like the market",
    "fit": "Size-level bid and ask management, daily in release windows."
  },
  {
    "goal": "Win a drop",
    "fit": "Allocation, content and logistics planned before release day."
  },
  {
    "goal": "Clear slow sizes",
    "fit": "Depth-size pricing and bundle routes without cutting key sizes."
  },
  {
    "goal": "Protect the account",
    "fit": "Penalty, deadline and authenticity monitoring weekly."
  },
  {
    "goal": "Test POIZON",
    "fit": "International demand checked separately from Dewu China."
  },
  {
    "goal": "Expand in China",
    "fit": "Dewu, Tmall and Xiaohongshu on one allocation plan."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-mobile-screen",
    "title": "Authentication-First",
    "body": "We build sourcing and condition processes for inspectors, not just shoppers."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About Access",
    "body": "Local entity, authorization and cross-border limits stated before you spend."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Size-Level Trading",
    "body": "Bids, asks and depth managed by size, where the money actually is."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "We Protect the Account",
    "body": "Inspection pass rate, deadlines and penalties monitored weekly."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Drop-Calendar Discipline",
    "body": "Releases and Chinese peaks planned ahead."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "Market depth and sell-through drive decisions."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Net margin after commission, inspection, logistics and returns."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "Dewu and POIZON alongside Tmall and Xiaohongshu."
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
    "name": "Velocity Footwear",
    "sub": "Dewu — sneakers",
    "img": "/images/sft-hero.webp",
    "alt": "A group training together in a gym",
    "gallery": "Velocity release allocation",
    "challenge": "Good colourways, static prices and inspection failures from undocumented parallel stock.",
    "services": "Sourcing audit, size pricing and drop planning.",
    "strategy": "Clean authorized supply, daily size-level asks and release allocation by curve.",
    "result": "Higher pass rate and sell-through in key sizes.",
    "metrics": [
      {
        "value": "Higher",
        "label": "Inspection pass"
      },
      {
        "value": "Faster",
        "label": "Key-size sales"
      },
      {
        "value": "Fewer",
        "label": "Penalties"
      }
    ]
  },
  {
    "name": "Mono Street",
    "sub": "Dewu — streetwear",
    "img": "/images/fsh-hero.webp",
    "alt": "Rails of colourful garments in a fashion boutique",
    "gallery": "Mono drop creative",
    "challenge": "Drops sold out in core sizes while depth sizes sat, with no content before release.",
    "services": "Allocation, content and campaigns.",
    "strategy": "Size-curve buying, pre-drop seeding and depth-size pricing.",
    "result": "Steadier margin across the whole curve.",
    "metrics": [
      {
        "value": "Better",
        "label": "Size sell-through"
      },
      {
        "value": "Higher",
        "label": "Margin/drop"
      },
      {
        "value": "More",
        "label": "Repeat collectors"
      }
    ]
  },
  {
    "name": "Atelier Nine",
    "sub": "POIZON — luxury accessories",
    "img": "/images/jwl-acquisition.webp",
    "alt": "A diamond necklace displayed on a mannequin bust",
    "gallery": "Atelier condition imagery",
    "challenge": "Luxury pieces listed without box, papers or condition detail buyers and inspectors need.",
    "services": "Catalogue, creative and operations.",
    "strategy": "Completeness imagery, exact condition grading and authorization file.",
    "result": "Fewer failed sales and stronger buyer trust.",
    "metrics": [
      {
        "value": "Fewer",
        "label": "Failed sales"
      },
      {
        "value": "Higher",
        "label": "Trust signals"
      },
      {
        "value": "Steadier",
        "label": "Full-price mix"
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
    <div className="dew-card-head">
      <span className="dew-tile dew-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="dew-list-card">
      <div className="dew-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function DewuPoizonSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero dew-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Dewu / POIZON Seller Management</Pill>
              <h1>Dewu &amp; POIZON Seller Management for Authenticated Fashion Brands</h1>
              <p className="lead">Dewu is China's authentication-led marketplace for sneakers, streetwear, luxury and collectibles, with POIZON carrying the same verified idea to shoppers abroad. Its promise is simple: items are inspected before they reach the buyer. That makes it powerful for brands young Chinese consumers actually want — and unforgiving of grey sourcing, loose condition grading or a foreign seller with no local route in. We check access and authorization first, then trade the catalogue by size, drop and inspection pass rate.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row dew-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Dewu audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="dew-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/fsh-insight-seo.webp"
                  alt="Sneakers beside a folded hoodie on a plain background"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="dew-hero-stats">
                {heroStats.map((s) => (
                  <div className="dew-hero-stat" key={s.label}>
                    <span className="dew-hero-stat-icon">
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
      <section className="section dew-page">
        <div className="container">
          <div className="dew-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Dewu &amp; POIZON seller challenges we solve</h2>
            <p className="lead">Dewu rewards clean supply, exact condition and market-aware pricing. Most stalled sellers have an entity, sourcing or size-curve problem long before demand is the issue.</p>
          </div>
          <div className="dew-prob-grid">
            {problems.map((pr) => (
              <article className="dew-prob-card" key={pr.title}>
                <span className="dew-tile dew-tile-orange dew-tile-lg">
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
      <section className="section section-soft dew-page">
        <div className="container">
          <div className="dew-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Dewu &amp; POIZON services</h2>
            <p className="lead">Eight services covering the whole Dewu and POIZON operation. Route to market, authorization and inspection readiness gate everything else, so that is where the work starts.</p>
          </div>
          <div className="dew-services-grid">
            {services.map((sv) => (
              <article className="dew-service-card" key={sv.num}>
                <p className="dew-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="dew-closing">Selling elsewhere in China too? See <Link href="/platforms/">all platforms we support</Link> for the wider picture.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft dew-page">
        <div className="container">
          <div className="dew-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; shop management</h2>
            <p className="lead">The daily operational work. Shipment into inspection on deadline and size-level price discipline are the two things that most often hold a seller back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="dew-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to Dewu and POIZON.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section dew-page">
        <div className="container">
          <div className="dew-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Catalogue work is exacting, because inspectors and collectors both judge model, colourway, condition and completeness before price.</p>
          </div>
          <div className="dew-ops-grid">
            {catalogCards.map((c) => (
              <article className="dew-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="dew-closing">On the last few sneaker sellers we took on, inspection failures traced back to paperwork and box condition, not the shoes. Fixing sourcing is usually the fastest growth available.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft dew-page">
        <div className="container">
          <div className="dew-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Dewu search &amp; market visibility</h2>
            <p className="lead">Dewu discovery mixes Chinese search, model numbers, drop content and live market prices. Keywords alone address one of four.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="dew-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  dew-page">
        <div className="container">
          <div className="dew-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Dewu pricing, campaigns &amp; paid growth</h2>
            <p className="lead">Paid growth here sits beside market pricing: campaign placement and price support only work when the ask, size depth and inspection record are already right.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="dew-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft dew-page">
        <div className="container">
          <div className="dew-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">Imagery has to prove the product, not just sell it. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="dew-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="dew-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="dew-bullets-card">
            <div className="dew-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="dew-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section dew-page dew-navy">
        <div className="container">
          <div className="dew-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control checkout or inspection, so optimization means everything upstream — sourcing, condition, size availability and the right ask on the right day.</p>
          </div>
          <div className="dew-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="dew-journey-item">
                <h4 className="dew-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right dew-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="dew-conv-grid">
            {conversionCards.map((c) => (
              <article className="dew-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list dew-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="dew-closing dew-closing-navy">Cutting every size to move depth stock gives away the key sizes collectors would have paid for. Size-level pricing is worth more than a sale banner.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  dew-page">
        <div className="container">
          <div className="dew-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Authentication, operations &amp; seller performance</h2>
            <p className="lead">The monitoring layer. Inspection pass rate, deadlines and penalties affect whether the account trades at all.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section dew-page">
        <div className="container">
          <div className="dew-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Drops, campaigns &amp; Chinese peaks</h2>
            <p className="lead">Releases, restocks, 618 and Double 11 concentrate demand. Allocation by size curve and inspection capacity decide a large share of the year.</p>
          </div>
          <div className="dew-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="dew-timeline-item">
                <h4 className="dew-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right dew-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="dew-ops-grid">
            {campaignCards.map((c) => (
              <article className="dew-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="dew-closing">Drops are won on allocation and inspection readiness, not last-minute discounts.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft dew-page">
        <div className="container">
          <div className="dew-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Dewu &amp; POIZON growth process</h2>
            <p className="lead">Six steps. Entity, authorization and sourcing sit at the front, because volume on a shaky route in is how accounts get closed.</p>
          </div>
          <div className="dew-steps-grid">
            {steps.map((st) => (
              <article className="dew-step-card" key={st.num}>
                <p className="dew-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="dew-closing">Scaling volume before sourcing is clean is the most dangerous move on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section dew-page">
        <div className="container">
          <div className="dew-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Dewu &amp; POIZON services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most brands need two of these, not eight.</p>
          </div>
          <div className="dew-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`dew-compare-row${i % 2 === 1 ? " dew-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft dew-page">
        <div className="container">
          <div className="dew-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Dewu &amp; POIZON</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="dew-why-grid">
            {whyUs.map((w) => (
              <article className="dew-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section dew-page">
        <div className="container">
          <div className="dew-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Dewu &amp; POIZON results &amp; case studies</h2>
            <p className="lead">Three sneaker, streetwear and luxury brands with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="dew-case-grid">
            {cases.map((c) => (
              <article className="dew-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="dew-case-sub">{c.sub}</p>
                <Image className="dew-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="dew-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="dew-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="dew-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="dew-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="dew-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="dew-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="dew-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row dew-case-btns">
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
      <section className="section dew-page">
        <div className="container">
          <div className="dew-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Dewu &amp; POIZON FAQs</h2>
            <p className="lead">Eight questions that come up in most Dewu and POIZON conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section dew-page final-cta-blue dew-cta">
        <div className="container">
          <h2>Find out what your brand could do on Dewu &amp; POIZON</h2>
          <p className="lead">Book a Dewu audit. We will review your route to market, authorization, sourcing, condition grading, size curve and pricing, and tell you plainly whether Dewu, POIZON or another China channel fits first.</p>
          <div className="btn-row dew-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Dewu audit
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

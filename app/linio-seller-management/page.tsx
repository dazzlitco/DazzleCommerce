import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Linio Seller Management Agency | Latin America Marketplace Growth",
  description: "Linio seller management for brands in Latin America: Spanish catalogue content, multi-country onboarding, Cyber Day and Hot Sale campaigns, delivery and returns performance.",
  alternates: { canonical: "https://dazzlecommerce.com/linio-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/linio-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Linio Seller Management Agency | Latin America Marketplace Growth",
    description: "Linio seller management for brands in Latin America: Spanish catalogue content, multi-country onboarding, Cyber Day and Hot Sale campaigns, delivery and returns performance.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Linio Seller Management Agency | Latin America Marketplace Growth",
    description: "Linio seller management for brands in Latin America: Spanish catalogue content, multi-country onboarding, Cyber Day and Hot Sale campaigns, delivery and returns performance.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Can we sell across all Linio countries from one account?",
    "a": "Not really: Linio operates country by country, and entity, tax, currency, catalogue and logistics are set up per market. We sequence entry — usually one or two anchor countries first — so operations stay controlled while you learn the region."
  },
  {
    "q": "How do Linio fees work?",
    "a": "Commission is category-based and varies by country, with freight, returns and campaign participation on top depending on the delivery model. We model net margin per product, per country, including currency effects, before committing a range."
  },
  {
    "q": "Which Linio country should we start with?",
    "a": "It depends on category demand, competition, your logistics footprint and where your brand already has recognition — Chile and Peru are common anchors, Mexico is the scale play. We size each market for your range rather than guessing."
  },
  {
    "q": "Why are our products visible but not selling?",
    "a": "Usually localisation and delivery: Spanish content copied from another market, prices that ignore local installment habits, freight or deadlines that lose, or a seller reputation shoppers check and skip. The delivered price and date sell as much as the product."
  },
  {
    "q": "Who handles fulfilment and returns?",
    "a": "That depends on the model in each country — seller-shipped or platform-supported options where available — but deadline performance and returns handling are monitored either way. We coordinate dispatch and returns market by market."
  },
  {
    "q": "What compliance do we need ready?",
    "a": "Expect local consumer-law requirements, Spanish labelling and manuals, category certifications (electronics voltage and plugs differ by country) and correct tax documentation. We map them per market before onboarding."
  },
  {
    "q": "Who owns the Linio accounts and catalogues?",
    "a": "You do, always — through your local entities. The accounts, catalogues, reputation and trading history sit with your business. We operate as your partner with the access you grant."
  },
  {
    "q": "Can you run Linio alongside Mercado Libre and Falabella?",
    "a": "Yes. One Spanish catalogue base can serve several Latin American channels, localised per country, with pricing and campaigns planned so channels do not undercut each other. See our platforms page for the wider picture."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-earth-americas",
    "value": "Multi-country",
    "label": "LatAm marketplaces"
  },
  {
    "icon": "fa-solid fa-language",
    "value": "Spanish",
    "label": "Localised catalogues"
  },
  {
    "icon": "fa-solid fa-truck-fast",
    "value": "Regional",
    "label": "Delivery performance"
  },
  {
    "icon": "fa-solid fa-star",
    "value": "Steadier",
    "label": "Seller reputation"
  }
];

const heroChecks = [
  "Honest model first: Linio sells country by country, and a local entity, tax registration and logistics setup are generally needed in each market — we sequence countries by opportunity instead of launching everywhere at once",
  "Spanish listings localised per market, because search terms, sizing, voltage and buying habits differ from Mexico to Chile",
  "Pricing modelled per country after commission, freight, returns and currency effects, so a Cyber Day win in one market is not a loss in another"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-earth-americas",
    "title": "Every country at once",
    "body": "Launching in five markets simultaneously with no entity, tax or logistics depth in any of them."
  },
  {
    "icon": "fa-solid fa-language",
    "title": "One Spanish for all markets",
    "body": "Content copied across borders, missing local search terms, sizing and product standards."
  },
  {
    "icon": "fa-solid fa-plug",
    "title": "Voltage and plug mismatches",
    "body": "Electronics listed without checking local voltage, plugs and certifications by country."
  },
  {
    "icon": "fa-solid fa-credit-card",
    "title": "Installment pricing ignored",
    "body": "Headline prices that look fine until shoppers compare monthly payments and local promotions."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Freight and deadlines losing",
    "body": "Delivery cost and dates uncompetitive outside the capital, killing conversion by region."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Titles shoppers cannot search",
    "body": "Missing brand, model and specification terms in local Spanish."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Thin imagery and content",
    "body": "Few images and no specification detail beside established regional retailers."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "Weak seller reputation",
    "body": "Late dispatch and slow answers dragging reputation scores in each country."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Cyber events missed",
    "body": "Cyber Day and Hot Sale arriving with no stock, content or campaign plan per market."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Returns eating margin",
    "body": "Returns unplanned in pricing across long-distance, cross-region freight."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Slow customer care",
    "body": "Questions answered late in Spanish, denting trust with service-led shoppers."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "No margin view by country",
    "body": "Currency and freight differences never modelled, so some markets sell at a loss unnoticed."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Linio Account Management",
    "body": "Onboarding readiness, range planning and the weekly trading rhythm once you are live in Latin America.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Listing & Catalog Management",
    "body": "Titles, specifications, attributes and imagery completed to Linio standard in Spanish."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Linio SEO & Discovery",
    "body": "Keyword research for the Spanish product, brand, model and specification terms shoppers type into Linio in each country.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Promotions & Retail Media",
    "body": "Campaign events and Linio campaign placements and sponsored visibility where eligible, modelled against net margin.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Peak Season Management",
    "body": "Cyber day, hot sale, black friday and navidad planned with stock, content and offers ready."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Photography & Creative",
    "body": "Retail-grade imagery and content that holds its own beside established Latin American brands.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Conversion & Basket Optimization",
    "body": "Specification clarity, attachment and availability that complete baskets.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Channel Expansion",
    "body": "Sell-through by line and season, plus a route across adjacent channels in Latin America.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Keyword research from Latin American shopper search behaviour",
      "Competitor range and price analysis in electronics, home, fashion, beauty, sports and everyday lines",
      "Category, compliance and attribute requirement mapping for Linio"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Titles with brand, product and key specification clear in Spanish",
      "Full specifications, compatibility and what's-in-the-box detail",
      "Warranty, care and safety information stated plainly",
      "Copy written for Spanish-speaking shoppers across Linio's Latin American markets comparing options"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalogue Structure",
    "items": [
      "Variants grouped the way shoppers filter — size, colour, capacity",
      "Category placement matched to Linio range architecture",
      "Imagery and content standards for retail comparison",
      "Seasonal range architecture, core versus promotional lines"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Sell-through tracking by line, variant and price band",
      "Returns-reason analysis feeding listing fixes",
      "Slow line markdown and re-presentation cycle",
      "Continuous updates on a documented cycle"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Account management — onboarding file, range and brand presentation for Linio",
    "Catalogue maintenance, specifications and seasonal refreshes included",
    "Pricing and competitor monitoring across Latin America"
  ],
  [
    "Customer service coordination within platform response standards",
    "Operational monitoring — country-level delivery with deadline and returns discipline and ratings",
    "Returns handling and root-cause tracking by product"
  ],
  [
    "Promotion and campaign-event maintenance",
    "Performance reporting on sell-through, returns and net margin",
    "Ongoing optimization queued weekly and prioritised by revenue impact"
  ]
];

const organicLists: string[][] = [
  [
    "Keyword research from Latin American shopper search behaviour",
    "Title optimization with product and specification terms up front",
    "Attribute completeness, which feeds search filtering"
  ],
  [
    "Category placement and variant structure done properly",
    "Imagery quality as a click-through factor in grids",
    "Ratings and review volume as standing visibility inputs"
  ],
  [
    "Price position against comparable ranges in Latin America",
    "Seasonal content refreshed ahead of peak events",
    "Competitor tracking across Linio and adjacent channels"
  ]
];

const paidLists: string[][] = [
  [
    "Campaign-event offer construction by margin and stock position",
    "Sponsored placements via Linio campaign placements and sponsored visibility where eligible, tested by category",
    "Bundle pricing that attaches accessories and consumables"
  ],
  [
    "Campaign timing built around Cyber Day, Hot Sale, Black Friday and Navidad",
    "Retail-grade creative and copy in Spanish for every event",
    "Launch support separated from evergreen trading activity"
  ],
  [
    "Discount depth modelled against returns rate",
    "Channel-level budget split across Linio and other channels",
    "Promotion measured against net margin, not headline revenue"
  ]
];

const healthLists: string[][] = [
  [
    "Ratings, reviews and customer-service monitoring",
    "Listing status — rejected, flagged or non-compliant products",
    "Dispatch time and delivery performance tracking"
  ],
  [
    "Returns tracking with cause analysis by product",
    "Stock and sell-through monitoring by line and season",
    "Pricing monitoring across competitors in Latin America"
  ],
  [
    "Compliance maintenance — local consumer law, Spanish labelling, category certifications and tax documentation in each market",
    "Campaign-event and peak calendar awareness",
    "Operational reporting with an exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/elc-specification.webp",
    "alt": "A laptop, mouse and phone laid out on a desk for comparison",
    "title": "Electronics comparison pages"
  },
  {
    "img": "/images/bty-merchandising.webp",
    "alt": "Skincare products and a jade roller laid out as a daily routine",
    "title": "Beauty routine imagery"
  },
  {
    "img": "/images/fsh-conversion.webp",
    "alt": "Two shoppers comparing a fashion product on a phone with a payment card in hand",
    "title": "Fashion shopping on mobile"
  },
  {
    "img": "/images/case-kitchenary.webp",
    "alt": "Red cookware on a hob in a bright kitchen",
    "title": "Kitchen & home lines"
  },
  {
    "img": "/images/sft-hero.webp",
    "alt": "A group training together in a gym",
    "title": "Sports & fitness range"
  },
  {
    "img": "/images/jwl-hero.webp",
    "alt": "A jewellery display case filled with rings and necklaces",
    "title": "Jewellery & accessories"
  },
  {
    "img": "/images/fur-delivery.webp",
    "alt": "A delivery driver unloading furniture from the back of a truck",
    "title": "Furniture home delivery"
  },
  {
    "img": "/images/lon-channel-store.webp",
    "alt": "A seller packing online orders among stacked boxes",
    "title": "Warehouse dispatch readiness"
  }
];

const creativeLists: string[][] = [
  [
    "Retail-grade hero imagery, not just packshots",
    "Specification and scale graphics that prevent returns",
    "What's-in-the-box and compatibility visuals",
    "Lifestyle context for electronics, home, fashion, beauty, sports and everyday lines"
  ],
  [
    "Colour-accurate imagery across every variant",
    "Peak-season campaign and deal-event creative",
    "Brand presentation maintained to Linio standard",
    "Short product clips for feature-led lines"
  ]
];

const journeyLabels = [
  "Search",
  "Product page",
  "Delivery & installments",
  "Repeat purchase"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Price against comparable ranges in Latin America",
      "Range architecture, core lines beside promotional heroes",
      "Promotion depth planned, not panicked"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Imagery that survives grid comparison",
      "Specification and compatibility clarity",
      "Stock availability kept honest in peak"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Ratings and responsive customer care",
      "Delivery promises kept, in full",
      "Returns process explained before purchase"
    ]
  },
  {
    "title": "Retention",
    "items": [
      "Seasonal range drops shoppers return for",
      "Accessory and consumable replenishment",
      "Quality that earns the second purchase"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "Country sequencing",
  "Catalogue ready",
  "Campaign launch",
  "Cyber peak",
  "Post-peak"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Latin American Retail Calendar",
    "items": [
      "Cyber day, hot sale, black friday and navidad planned ahead",
      "Ranges built around seasonal demand",
      "Stock and fulfilment planning against peak demand"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion Mechanics",
    "items": [
      "Deal construction with modelled net margin",
      "Markdown cadence by line, not blanket cuts",
      "Price monitoring across channels in Latin America during events"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Campaign Traffic",
    "items": [
      "Visibility scaled for event windows",
      "Imagery and title refresh ahead of peak",
      "New-line support inside event traffic"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Peak",
    "items": [
      "Net margin after fees, fulfilment and returns",
      "Sell-through quality from event buyers",
      "Learnings fed into the next peak plan"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Onboarding readiness, range fit, catalogue quality, pricing, imagery, fulfilment and returns for Linio. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Latin American keyword research, competitor range analysis, plus a margin model with fees and returns in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan around the retail calendar in Latin America, with named owners and target metrics."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Fix catalogue, imagery and specification detail before pushing promotions."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Campaign events and visibility timed to peak, scaled into demand."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Ratings, delivery and returns monitored weekly, then scaling — more categories, or adjacent channels in Latin America."
  }
];

const fitRows = [
  {
    "goal": "Get accepted and launch",
    "fit": "Onboarding readiness — range-fit case, catalogue and compliance file, noting that each country generally requires its own entity, tax and logistics setup."
  },
  {
    "goal": "Fix listings that do not convert",
    "fit": "Catalogue management — specifications, imagery, titles and variants."
  },
  {
    "goal": "Improve site discovery",
    "fit": "Linio SEO plus category placement and attribute completeness."
  },
  {
    "goal": "Increase full-price sales",
    "fit": "Catalogue optimization plus presentation plus promotions, in that order."
  },
  {
    "goal": "Win peak season",
    "fit": "Stock, content and deal planning for Cyber Day, Hot Sale, Black Friday and Navidad."
  },
  {
    "goal": "Protect ratings",
    "fit": "Customer care, dispatch discipline and delivery promises kept."
  },
  {
    "goal": "Clear slow lines",
    "fit": "Markdown cadence, re-presentation and bundle offers for aged stock."
  },
  {
    "goal": "Expand across Latin America",
    "fit": "Multi-channel strategy across Linio, Falabella and your own store on one catalogue plan."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-store",
    "title": "Latin America Focus",
    "body": "Shoppers compare delivered price, installments and delivery date in each country, and we build listings that win that comparison."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About Entry",
    "body": "We say plainly that each country generally requires its own entity, tax and logistics setup, and prepare you properly before you spend anything."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Specification Discipline",
    "body": "Product data treated as conversion work, not admin."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "We Protect Ratings",
    "body": "Service, delivery and returns monitored weekly, because trust gates repeat buying."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Peak Calendar Discipline",
    "body": "Cyber day, hot sale, black friday and navidad planned well ahead rather than reactively."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "Sell-through, returns reasons and stock age drive decisions."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Net margin after fees and returns — less flattering, more useful."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "Linio alongside Falabella and your own store, with catalogue and pricing kept in harmony."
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
    "name": "Strideform Athletics",
    "sub": "Linio — sports & footwear",
    "img": "/images/sft-acquisition-2.webp",
    "alt": "A pair of running shoes on a plain background",
    "gallery": "Strideform Chile-first launch",
    "challenge": "A strong range spread thin across four countries, with sizing content copied from the US store.",
    "services": "Country sequencing, catalogue and campaigns.",
    "strategy": "Anchor in Chile and Peru first, localised sizing and Spanish content, then Cyber Day stock planned a quarter out.",
    "result": "Conversion and peak sell-through up, with returns down on core lines.",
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
    "name": "GlowLab Cosméticos",
    "sub": "Linio — beauty & skincare",
    "img": "/images/bty-acquisition.webp",
    "alt": "Beauty shopper holding an open compact",
    "gallery": "GlowLab routine-led content",
    "challenge": "Sales only on campaign days, with hero lines out of stock in peak and routines unexplained.",
    "services": "Merchandising, availability and promotions.",
    "strategy": "Routine-led Spanish content, peak availability planning, and campaign timing matched to each country's calendar.",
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
  },
  {
    "name": "Casa Serena Living",
    "sub": "Linio — home & furniture",
    "img": "/images/fur-acquisition.webp",
    "alt": "A furnished living room with artwork on the wall",
    "gallery": "Casa Serena freight and range reset",
    "challenge": "Slow variants tying up cash and freight losses on bulky lines shipped to distant regions.",
    "services": "Range operations, freight modelling and analytics.",
    "strategy": "Variant-level markdown cadence, regional freight modelling, and bundle offers on aged stock.",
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
    <div className="lin-card-head">
      <span className="lin-tile lin-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="lin-list-card">
      <div className="lin-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function LinioSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero lin-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Linio Seller Management</Pill>
              <h1>Linio Seller Management for Brands Selling in Latin America</h1>
              <p className="lead">Linio is one of Latin America's established online marketplaces, trading across markets including Chile, Peru, Colombia, Mexico and Argentina as part of the Falabella group. Each country is its own operation — entity, tax, currency, logistics and campaign calendar — which is exactly where foreign brands stall. We run Linio country by country, with Spanish content and pricing built for each market rather than copied across borders.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row lin-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book your Linio audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="lin-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/aus-ind-home.webp"
                  alt="Grey sectional sofa in a room with garden views"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="lin-hero-stats">
                {heroStats.map((s) => (
                  <div className="lin-hero-stat" key={s.label}>
                    <span className="lin-hero-stat-icon">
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
      <section className="section lin-page">
        <div className="container">
          <div className="lin-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Linio seller challenges we solve</h2>
            <p className="lead">Linio rewards sellers who treat each country as its own market — local Spanish, local pricing, local delivery. Most stalled sellers have a localisation, freight or reputation problem long before price is the issue.</p>
          </div>
          <div className="lin-prob-grid">
            {problems.map((pr) => (
              <article className="lin-prob-card" key={pr.title}>
                <span className="lin-tile lin-tile-orange lin-tile-lg">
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
      <section className="section section-soft lin-page">
        <div className="container">
          <div className="lin-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Linio services</h2>
            <p className="lead">Eight services covering the whole Linio operation. Country sequencing, Spanish catalogue and delivery performance gate everything else, so that is where the work starts.</p>
          </div>
          <div className="lin-services-grid">
            {services.map((sv) => (
              <article className="lin-service-card" key={sv.num}>
                <p className="lin-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="lin-closing">Selling elsewhere in Latin America too? See <Link href="/falabella-seller-management/">Falabella</Link> or <Link href="/platforms/">all platforms we support</Link>.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft lin-page">
        <div className="container">
          <div className="lin-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">The daily operational work. Dispatch deadlines and freight discipline, country by country, are what most often hold a Linio seller back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="lin-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to Linio.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section lin-page">
        <div className="container">
          <div className="lin-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Catalogue work is unusually front-loaded, because Spanish search, specification comparison and local standards judge the listing before the shopper does.</p>
          </div>
          <div className="lin-ops-grid">
            {catalogCards.map((c) => (
              <article className="lin-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="lin-closing">On the last few brands we took on, most listings had no proper specification table. Adding one is usually free conversion and fewer returns.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft lin-page">
        <div className="container">
          <div className="lin-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Linio search &amp; organic visibility</h2>
            <p className="lead">Discovery on Linio mixes site search, category browsing, campaign pages and app placements in each country. Keywords alone address one of four.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="lin-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  lin-page">
        <div className="container">
          <div className="lin-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Linio advertising &amp; paid growth</h2>
            <p className="lead">Paid and promotional levers centre on Cyber Day, Hot Sale, Black Friday and sponsored visibility where eligible. Timing them to each country's calendar matters more than spend.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="lin-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft lin-page">
        <div className="container">
          <div className="lin-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">Presentation is the storefront in Latin American retail comparison. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="lin-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="lin-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="lin-bullets-card">
            <div className="lin-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="lin-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section lin-page lin-navy">
        <div className="container">
          <div className="lin-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control checkout, so optimization means everything upstream — and on Linio, delivered price, installments and delivery date do much of the selling.</p>
          </div>
          <div className="lin-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="lin-journey-item">
                <h4 className="lin-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right lin-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="lin-conv-grid">
            {conversionCards.map((c) => (
              <article className="lin-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list lin-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="lin-closing lin-closing-navy">A brand that only trades on campaign days quietly trains shoppers to wait. Building full-price visibility is often worth more than deeper discounts.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  lin-page">
        <div className="container">
          <div className="lin-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Marketplace operations &amp; seller performance</h2>
            <p className="lead">The monitoring layer. Reputation, dispatch performance and returns outcomes affect buyer trust and seller standing in every country.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section lin-page">
        <div className="container">
          <div className="lin-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; regional peaks</h2>
            <p className="lead">The regional calendar concentrates around Cyber Day, Hot Sale, Black Friday and Navidad — on different dates per country. Planning range and stock around them decides a large share of the year.</p>
          </div>
          <div className="lin-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="lin-timeline-item">
                <h4 className="lin-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right lin-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="lin-ops-grid">
            {campaignCards.map((c) => (
              <article className="lin-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="lin-closing">Peak moments are won on catalogue and stock preparation, not last-minute price cuts. Treating Cyber Day as a normal week is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft lin-page">
        <div className="container">
          <div className="lin-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Linio growth process</h2>
            <p className="lead">Six steps. Country sequencing, Spanish catalogue and delivery model sit at the front, because nothing else can start until each market can trade compliantly.</p>
          </div>
          <div className="lin-steps-grid">
            {steps.map((st) => (
              <article className="lin-step-card" key={st.num}>
                <p className="lin-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="lin-closing">Promoting a thin Spanish catalogue harder is the most common wasted effort on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section lin-page">
        <div className="container">
          <div className="lin-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Linio services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most brands need two of these, not eight.</p>
          </div>
          <div className="lin-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`lin-compare-row${i % 2 === 1 ? " lin-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft lin-page">
        <div className="container">
          <div className="lin-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Linio</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="lin-why-grid">
            {whyUs.map((w) => (
              <article className="lin-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section lin-page">
        <div className="container">
          <div className="lin-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Linio results &amp; case studies</h2>
            <p className="lead">Three brands selling in Latin America with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="lin-case-grid">
            {cases.map((c) => (
              <article className="lin-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="lin-case-sub">{c.sub}</p>
                <Image className="lin-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="lin-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="lin-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="lin-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="lin-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="lin-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="lin-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="lin-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row lin-case-btns">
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
      <section className="section lin-page">
        <div className="container">
          <div className="lin-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Linio FAQs</h2>
            <p className="lead">Eight questions that come up in most Linio conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section lin-page final-cta-blue lin-cta">
        <div className="container">
          <h2>Find out what your brand could do on Linio</h2>
          <p className="lead">Book a Linio audit. We will review country sequencing, catalogue quality, local pricing, imagery, freight, fulfilment and returns, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row lin-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book your Linio audit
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

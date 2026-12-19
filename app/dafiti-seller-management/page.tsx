import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Dafiti Seller Management Agency | LatAm Fashion Marketplace Growth",
  description: "Dafiti seller management for fashion brands in Latin America: curated onboarding readiness, size and fit content, seasonal collections, returns management and campaign growth.",
  alternates: { canonical: "https://dazzlecommerce.com/dafiti-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/dafiti-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Dafiti Seller Management Agency | LatAm Fashion Marketplace Growth",
    description: "Dafiti seller management for fashion brands in Latin America: curated onboarding readiness, size and fit content, seasonal collections, returns management and campaign growth.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Dafiti Seller Management Agency | LatAm Fashion Marketplace Growth",
    description: "Dafiti seller management for fashion brands in Latin America: curated onboarding readiness, size and fit content, seasonal collections, returns management and campaign growth.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Can any fashion brand start selling on Dafiti?",
    "a": "No. Dafiti curates its assortment by brand and category, and each country generally requires a local entity, tax registration and logistics setup. We prepare the brand case, range plan and content file so you present credibly, but acceptance and timing sit with Dafiti."
  },
  {
    "q": "How do Dafiti fees work?",
    "a": "Commission is category-based and varies by country, with freight, returns and campaign participation on top depending on the delivery model. Fashion returns make the full cost stack matter, so we model net margin per style — including expected return rate — before committing a range."
  },
  {
    "q": "What categories fit Dafiti best?",
    "a": "Apparel, footwear and accessories with a clear style identity and seasonal rhythm, plus beauty and sports fashion that sit naturally beside them. Undifferentiated basics competing only on price rarely earn their place in a curated fashion assortment."
  },
  {
    "q": "Why are our products visible but not selling?",
    "a": "Usually fit and presentation: missing size guidance, fabric detail shoppers cannot judge, imagery below fashion-retail standard, or prices that ignore local installment habits. On Dafiti, the size chart and the model shot sell as much as the garment."
  },
  {
    "q": "How do returns and exchanges work?",
    "a": "Fashion returns are a cost of the category, and Dafiti shoppers expect a smooth process. We manage returns and exchanges to platform standards and, more importantly, attack the causes — sizing, fabric expectation and colour accuracy — in the content."
  },
  {
    "q": "What compliance do we need ready?",
    "a": "Expect local consumer-law requirements, fibre-content, care and origin labelling in Portuguese or Spanish, and correct tax documentation in each market. We map them before onboarding rather than discovering gaps mid-process."
  },
  {
    "q": "Who owns the Dafiti account and catalogue?",
    "a": "You do, always — through your local entities. The account, catalogue, ratings and trading history sit with your business. We operate as your partner with the access you grant."
  },
  {
    "q": "Can you run Dafiti alongside Linio and Falabella?",
    "a": "Yes. One fashion catalogue base can serve several Latin American channels, localised per country, with pricing and markdowns planned so channels do not undercut each other. See our platforms page for the wider picture."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-shirt",
    "value": "Fashion-first",
    "label": "Curated assortment"
  },
  {
    "icon": "fa-solid fa-ruler",
    "value": "Fit-led",
    "label": "Size guidance that converts"
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "value": "Managed",
    "label": "Returns & exchanges"
  },
  {
    "icon": "fa-solid fa-chart-line",
    "value": "Higher",
    "label": "Season sell-through"
  }
];

const heroChecks = [
  "Honest model first: Dafiti's assortment is curated and each country generally needs a local entity and logistics setup — we build the brand and range case, and Dafiti decides who trades",
  "Size, fit and fabric content in Portuguese and Spanish that reduces returns before they happen, not after",
  "Pricing modelled after commission, freight, returns and markdown cadence, so a strong season is also a profitable one"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "No curation strategy",
    "body": "Approaching Dafiti with a generic deck and no brand or range-fit case for a curated assortment."
  },
  {
    "icon": "fa-solid fa-ruler",
    "title": "Size guidance missing",
    "body": "No fit notes or size charts in local terms, driving avoidable returns and bad reviews."
  },
  {
    "icon": "fa-solid fa-language",
    "title": "One language for all markets",
    "body": "Portuguese content copied into Spanish markets, or the reverse, missing local style terms."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Imagery below fashion bar",
    "body": "Flat packshots beside styled editorial content, quietly losing every comparison."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Markdown dependence",
    "body": "Sales only at end-of-season discounts because full-price listings never earned visibility."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Season drops late",
    "body": "Collections arriving after the season's demand peak in each hemisphere and market."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Returns eating margin",
    "body": "Fit and fabric returns unplanned in pricing, turning a strong season into a thin one."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Delivery promises broken",
    "body": "Dispatch and delivery times that do not match what the listing promised."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Slow customer care",
    "body": "Sizing and exchange questions answered late, denting ratings with fashion shoppers."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Size availability gaps",
    "body": "Core sizes sold out in season while fringe sizes tie up the warehouse."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "No sell-through view",
    "body": "Slow styles never marked down or re-presented, cash stuck in last season's stock."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Range without a story",
    "body": "Styles listed as isolated SKUs instead of a collection shoppers can browse and complete."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Dafiti Account Management",
    "body": "Onboarding readiness, range planning and the weekly trading rhythm once you are live in Latin America.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Listing & Catalog Management",
    "body": "Titles, specifications, attributes and imagery completed to Dafiti standard in Portuguese and Spanish."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Dafiti SEO & Discovery",
    "body": "Keyword research for the Portuguese and Spanish product, style, fabric and fit terms fashion shoppers type into Dafiti.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Promotions & Retail Media",
    "body": "Campaign events and Dafiti campaign placements and sponsored visibility where eligible, modelled against net margin.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Peak Season Management",
    "body": "Seasonal collection drops, black friday and cyber events planned with stock, content and offers ready."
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
      "Competitor range and price analysis in apparel, footwear, accessories, beauty and sports fashion",
      "Category, compliance and attribute requirement mapping for Dafiti"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Titles with brand, product and key specification clear in Portuguese and Spanish",
      "Full specifications, compatibility and what's-in-the-box detail",
      "Warranty, care and safety information stated plainly",
      "Copy written for fashion shoppers across Dafiti's Latin American markets comparing options"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalogue Structure",
    "items": [
      "Variants grouped the way shoppers filter — size, colour, capacity",
      "Category placement matched to Dafiti range architecture",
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
    "Account management — onboarding file, range and brand presentation for Dafiti",
    "Catalogue maintenance, specifications and seasonal refreshes included",
    "Pricing and competitor monitoring across Latin America"
  ],
  [
    "Customer service coordination within platform response standards",
    "Operational monitoring — country-level fashion delivery with returns and exchange discipline and ratings",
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
    "Competitor tracking across Dafiti and adjacent channels"
  ]
];

const paidLists: string[][] = [
  [
    "Campaign-event offer construction by margin and stock position",
    "Sponsored placements via Dafiti campaign placements and sponsored visibility where eligible, tested by category",
    "Bundle pricing that attaches accessories and consumables"
  ],
  [
    "Campaign timing built around seasonal collection drops, Black Friday and Cyber events",
    "Retail-grade creative and copy in Portuguese and Spanish for every event",
    "Launch support separated from evergreen trading activity"
  ],
  [
    "Discount depth modelled against returns rate",
    "Channel-level budget split across Dafiti and other channels",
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
    "Compliance maintenance — local consumer law, fibre-content and care labelling in Portuguese or Spanish, and tax documentation in each market",
    "Campaign-event and peak calendar awareness",
    "Operational reporting with an exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/fsh-merchandising.webp",
    "alt": "Flat lay of apparel and accessories styled for a product shoot",
    "title": "Apparel flat-lay styling"
  },
  {
    "img": "/images/fsh-insight-seo.webp",
    "alt": "Sneakers beside a folded hoodie on a plain background",
    "title": "Footwear and hoodie edit"
  },
  {
    "img": "/images/jwl-acquisition.webp",
    "alt": "A diamond necklace displayed on a mannequin bust",
    "title": "Jewellery & accessories"
  },
  {
    "img": "/images/bty-merchandising.webp",
    "alt": "Skincare products and a jade roller laid out as a daily routine",
    "title": "Beauty routine imagery"
  },
  {
    "img": "/images/case-studies-lumen-atelier.webp",
    "alt": "Rail of neutral-toned garments in a bright clothing studio",
    "title": "Seasonal collection rail"
  },
  {
    "img": "/images/fsh-returns.webp",
    "alt": "Folded clothing packed into a box ready for delivery or return",
    "title": "Returns-ready packaging"
  },
  {
    "img": "/images/fsh-acquisition.webp",
    "alt": "Creator filming a fashion video on a camera",
    "title": "Creator-led fashion content"
  },
  {
    "img": "/images/jwl-gifting.webp",
    "alt": "A gift box lined with white tissue paper",
    "title": "Gifting and occasion sets"
  }
];

const creativeLists: string[][] = [
  [
    "Retail-grade hero imagery, not just packshots",
    "Specification and scale graphics that prevent returns",
    "What's-in-the-box and compatibility visuals",
    "Lifestyle context for apparel, footwear, accessories, beauty and sports fashion"
  ],
  [
    "Colour-accurate imagery across every variant",
    "Peak-season campaign and deal-event creative",
    "Brand presentation maintained to Dafiti standard",
    "Short product clips for feature-led lines"
  ]
];

const journeyLabels = [
  "Search & edits",
  "Product page",
  "Size & fit check",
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
  "Curation case",
  "Catalogue ready",
  "Season drop",
  "Campaign peak",
  "End-of-season"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Latin American Retail Calendar",
    "items": [
      "Seasonal collection drops, black friday and cyber events planned ahead",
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
    "body": "Onboarding readiness, range fit, catalogue quality, pricing, imagery, fulfilment and returns for Dafiti. You keep the document either way."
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
    "fit": "Onboarding readiness — range-fit case, catalogue and compliance file, noting that assortment is curated and each country generally requires local setup."
  },
  {
    "goal": "Fix listings that do not convert",
    "fit": "Catalogue management — specifications, imagery, titles and variants."
  },
  {
    "goal": "Improve site discovery",
    "fit": "Dafiti SEO plus category placement and attribute completeness."
  },
  {
    "goal": "Increase full-price sales",
    "fit": "Catalogue optimization plus presentation plus promotions, in that order."
  },
  {
    "goal": "Win peak season",
    "fit": "Stock, content and deal planning for seasonal collection drops, Black Friday and Cyber events."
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
    "fit": "Multi-channel strategy across Dafiti, Falabella and your own store on one catalogue plan."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-store",
    "title": "LatAm Fashion Focus",
    "body": "Dafiti shoppers compare on style, fit confidence and delivery promise, and we build listings that win that comparison."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About Entry",
    "body": "We say plainly that assortment is curated and each country generally requires local setup, and prepare you properly before you spend anything."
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
    "body": "Seasonal collection drops, black friday and cyber events planned well ahead rather than reactively."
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
    "body": "Dafiti alongside Falabella and your own store, with catalogue and pricing kept in harmony."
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
    "name": "Atelier Maré",
    "sub": "Dafiti — women's apparel, Brazil",
    "img": "/images/aus-ind-fashion.webp",
    "alt": "Colourful clothing rails inside a bright fashion store",
    "gallery": "Atelier Maré seasonal collection rebuild",
    "challenge": "Beautiful product, weak presentation: no fit guidance, flat imagery and drops landing after demand peaked.",
    "services": "Catalogue, imagery and season planning.",
    "strategy": "Styled imagery, Portuguese fit and fabric content, and collection drops timed to the Brazilian season.",
    "result": "Full-price sell-through up and returns down on core styles.",
    "metrics": [
      {
        "value": "Higher",
        "label": "Sell-through"
      },
      {
        "value": "Fewer",
        "label": "Returns"
      },
      {
        "value": "Steadier",
        "label": "Full-price mix"
      }
    ]
  },
  {
    "name": "Strideform Athletics",
    "sub": "Dafiti — footwear & sports fashion",
    "img": "/images/sft-acquisition-2.webp",
    "alt": "A pair of running shoes on a plain background",
    "gallery": "Strideform size-guide rebuild",
    "challenge": "Size-related returns and thin fit guidance were suppressing ratings across footwear lines.",
    "services": "Merchandising, sizing content and campaigns.",
    "strategy": "Local size guidance on every listing, availability planning for campaign events, and exchange process tightened.",
    "result": "Fewer returns and larger baskets through peak.",
    "metrics": [
      {
        "value": "Fewer",
        "label": "Returns"
      },
      {
        "value": "Larger",
        "label": "Basket size"
      },
      {
        "value": "Higher",
        "label": "Peak availability"
      }
    ]
  },
  {
    "name": "Casa Serena Accessories",
    "sub": "Dafiti — jewellery & accessories",
    "img": "/images/jwl-acquisition-2.webp",
    "alt": "A necklace and ring photographed in close detail",
    "gallery": "Casa Serena occasion edit",
    "challenge": "Accessories listed as isolated SKUs, never merchandised with the outfits they complete.",
    "services": "Range operations, campaigns and analytics.",
    "strategy": "Occasion-based edits, bundle offers and markdown cadence on aged styles.",
    "result": "Aged stock cleared faster and margin per season improved.",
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
    <div className="daf-card-head">
      <span className="daf-tile daf-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="daf-list-card">
      <div className="daf-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function DafitiSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero daf-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Dafiti Seller Management</Pill>
              <h1>Dafiti Seller Management for Fashion Brands in Latin America</h1>
              <p className="lead">Dafiti is Latin America's fashion-focused online retailer, selling apparel, footwear and accessories across markets including Brazil, Argentina, Chile and Colombia. Fashion there is a fit, imagery and returns game played in Portuguese and Spanish, season by season — and the assortment is curated, so brands are chosen, not just listed. We prepare fashion brands for Dafiti and run the range like a seasonal concession.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row daf-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book your Dafiti audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="daf-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/fsh-hero.webp"
                  alt="Rails of colourful garments in a fashion boutique"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="daf-hero-stats">
                {heroStats.map((s) => (
                  <div className="daf-hero-stat" key={s.label}>
                    <span className="daf-hero-stat-icon">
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
      <section className="section daf-page">
        <div className="container">
          <div className="daf-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Dafiti seller challenges we solve</h2>
            <p className="lead">Dafiti rewards fashion brands that present like a retailer, guide fit honestly and land collections on season. Most stalled sellers have a content, sizing or timing problem long before price is the issue.</p>
          </div>
          <div className="daf-prob-grid">
            {problems.map((pr) => (
              <article className="daf-prob-card" key={pr.title}>
                <span className="daf-tile daf-tile-orange daf-tile-lg">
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
      <section className="section section-soft daf-page">
        <div className="container">
          <div className="daf-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Dafiti services</h2>
            <p className="lead">Eight services covering the whole Dafiti operation. Curation readiness, fit content and seasonal rhythm gate everything else, so that is where the work starts.</p>
          </div>
          <div className="daf-services-grid">
            {services.map((sv) => (
              <article className="daf-service-card" key={sv.num}>
                <p className="daf-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="daf-closing">Selling fashion elsewhere in Latin America too? See <Link href="/falabella-seller-management/">Falabella</Link> or <Link href="/platforms/">all platforms we support</Link>.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft daf-page">
        <div className="container">
          <div className="daf-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">The daily operational work. Size availability and returns handling are the two things that most often hold a Dafiti seller back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="daf-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to Dafiti.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section daf-page">
        <div className="container">
          <div className="daf-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Catalogue work is unusually front-loaded, because curation, fit guidance and fashion presentation judge the listing before the shopper does.</p>
          </div>
          <div className="daf-ops-grid">
            {catalogCards.map((c) => (
              <article className="daf-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="daf-closing">On the last few brands we took on, most listings had no proper size guidance. Adding it is usually free conversion and fewer returns.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft daf-page">
        <div className="container">
          <div className="daf-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Dafiti search &amp; organic visibility</h2>
            <p className="lead">Discovery on Dafiti mixes site search, category browsing, brand pages and campaign edits. Keywords alone address one of four.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="daf-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  daf-page">
        <div className="container">
          <div className="daf-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Dafiti advertising &amp; paid growth</h2>
            <p className="lead">Paid and promotional levers centre on campaign events, seasonal sales and sponsored visibility where eligible. Timing them to the fashion calendar matters more than spend.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="daf-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft daf-page">
        <div className="container">
          <div className="daf-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">Presentation is the storefront in fashion. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="daf-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="daf-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="daf-bullets-card">
            <div className="daf-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="daf-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section daf-page daf-navy">
        <div className="container">
          <div className="daf-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control checkout, so optimization means everything upstream — and on Dafiti, imagery, fit guidance and size availability do much of the selling.</p>
          </div>
          <div className="daf-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="daf-journey-item">
                <h4 className="daf-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right daf-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="daf-conv-grid">
            {conversionCards.map((c) => (
              <article className="daf-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list daf-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="daf-closing daf-closing-navy">A brand that only trades on markdown quietly trains shoppers to wait. Building full-price visibility is often worth more than deeper discounts.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  daf-page">
        <div className="container">
          <div className="daf-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Marketplace operations &amp; seller performance</h2>
            <p className="lead">The monitoring layer. Ratings, dispatch performance and returns outcomes affect buyer trust and seller standing directly.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section daf-page">
        <div className="container">
          <div className="daf-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; regional peaks</h2>
            <p className="lead">The fashion calendar concentrates around new-season drops, Black Friday, Cyber events and end-of-season sales. Planning range and stock around them decides a large share of the year.</p>
          </div>
          <div className="daf-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="daf-timeline-item">
                <h4 className="daf-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right daf-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="daf-ops-grid">
            {campaignCards.map((c) => (
              <article className="daf-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="daf-closing">Season moments are won on catalogue and stock preparation, not last-minute price cuts. Treating a collection drop as a normal week is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft daf-page">
        <div className="container">
          <div className="daf-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Dafiti growth process</h2>
            <p className="lead">Six steps. Curation readiness, fit content and seasonal planning sit at the front, because nothing else can start until the brand is accepted and styles are shoppable.</p>
          </div>
          <div className="daf-steps-grid">
            {steps.map((st) => (
              <article className="daf-step-card" key={st.num}>
                <p className="daf-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="daf-closing">Promoting a thin fashion catalogue harder is the most common wasted effort on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section daf-page">
        <div className="container">
          <div className="daf-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Dafiti services by business goal</h2>
            <p className="lead">Start from the outcome you need this season. Most brands need two of these, not eight.</p>
          </div>
          <div className="daf-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`daf-compare-row${i % 2 === 1 ? " daf-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft daf-page">
        <div className="container">
          <div className="daf-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Dafiti</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="daf-why-grid">
            {whyUs.map((w) => (
              <article className="daf-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section daf-page">
        <div className="container">
          <div className="daf-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Dafiti results &amp; case studies</h2>
            <p className="lead">Three fashion brands selling in Latin America with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="daf-case-grid">
            {cases.map((c) => (
              <article className="daf-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="daf-case-sub">{c.sub}</p>
                <Image className="daf-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="daf-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="daf-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="daf-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="daf-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="daf-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="daf-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="daf-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row daf-case-btns">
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
      <section className="section daf-page">
        <div className="container">
          <div className="daf-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Dafiti FAQs</h2>
            <p className="lead">Eight questions that come up in most Dafiti conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section daf-page final-cta-blue daf-cta">
        <div className="container">
          <h2>Find out what your brand could do on Dafiti</h2>
          <p className="lead">Book a Dafiti audit. We will review curation readiness, range fit, catalogue and fit content, pricing, imagery, fulfilment and returns, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row daf-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book your Dafiti audit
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

import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Myer Marketplace Seller Management Agency | Australia",
  description: "Myer marketplace seller management for Australian department-store brands: curated applications, beauty, fashion and home catalogue, GST compliance and promotions.",
  alternates: { canonical: "https://dazzlecommerce.com/myer-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/myer-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Myer Marketplace Seller Management Agency | Australia",
    description: "Myer marketplace seller management for Australian department-store brands: curated applications, beauty, fashion and home catalogue, GST compliance and promotions.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Myer Marketplace Seller Management Agency | Australia",
    description: "Myer marketplace seller management for Australian department-store brands: curated applications, beauty, fashion and home catalogue, GST compliance and promotions.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Can any brand sell on Myer's marketplace?",
    "a": "No. Myer curates third-party ranges to fit a department-store assortment. Brand fit, authenticity, presentation, compliance and service are assessed, and acceptance is Myer's decision — never guaranteed."
  },
  {
    "q": "Is Myer a discount channel?",
    "a": "Sales matter, but shoppers also come for brands, beauty, occasions and gifts at full price. A range that only works on deep discount usually has a positioning problem we should name early."
  },
  {
    "q": "What fees should we expect?",
    "a": "Category-dependent commission under your commercial terms, plus GST handling, freight, returns, gift packaging and promotional investment. We model net margin by category and event rather than quoting a single invented rate."
  },
  {
    "q": "What compliance matters most?",
    "a": "Australian Consumer Law, accurate sale pricing, cosmetics and textile labelling, electrical safety where relevant, and proof that branded goods are authentic and lawfully supplied."
  },
  {
    "q": "Who delivers and handles returns?",
    "a": "Plan on seller-led Australian fulfilment unless your terms say otherwise. Packaging, cut-offs and returns must feel like a department store, especially for gifts."
  },
  {
    "q": "How important are shades and sizes?",
    "a": "Decisive. Accurate swatches, Australian sizing, fit and fabric detail prevent the returns that quietly erase beauty and fashion margin."
  },
  {
    "q": "Can you run Myer beside other channels?",
    "a": "Yes, with one governed catalogue adapted for Myer, other Australian retail and your own store, and pricing that respects brand and wholesale commitments."
  },
  {
    "q": "Who owns the account?",
    "a": "Your business does — relationship, catalogue and history. We work with granted access and document the operation for handover."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-gem",
    "value": "Curated",
    "label": "Brand fit first"
  },
  {
    "icon": "fa-solid fa-gift",
    "value": "Gifting",
    "label": "Occasion-led demand"
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "value": "Beauty",
    "label": "Replenishment habit"
  },
  {
    "icon": "fa-solid fa-location-dot",
    "value": "Australia",
    "label": "Local service bar"
  }
];

const heroChecks = [
  "Honest model first: Myer curates its marketplace like a department store — brand, range and presentation decide acceptance, and no agency can guarantee a place",
  "Catalogue built for shades, sizes and occasions: swatches, fit, fabric, ingredients and gift suitability before adjectives",
  "GST, Australian Consumer Law, pricing-claim rules and gift-season fulfilment planned before promotions are promised"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "No department-store case",
    "body": "A discount catalogue dump instead of a brand Myer customers would expect to find."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "Shade chaos",
    "body": "Beauty lines without accurate swatches, undertones or shade names shoppers can reorder."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Size and fit silence",
    "body": "Fashion listed without Australian sizing, fit notes or fabric and care detail."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Gift-blind presentation",
    "body": "No gift suitability, packaging or delivery cut-off information in December."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Was/now pricing risk",
    "body": "Sale claims that would not survive Australian Consumer Law scrutiny."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Authenticity gaps",
    "body": "Branded goods without the supply-chain evidence a department store requires."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Imagery below the bar",
    "body": "Supplier packshots sitting beside polished department-store photography."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Beauty compliance missing",
    "body": "Ingredient, warning or labelling detail unavailable when asked."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Loyalty and occasion blindness",
    "body": "Trading as if Mother's Day, racing season and Christmas were ordinary weeks."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Returns that feel cheap",
    "body": "A difficult returns process under a trusted department-store name."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "Replenishment unbuilt",
    "body": "Beauty and fragrance sold once, with no shade history or reorder path."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Electrical and safety gaps",
    "body": "Appliances without Australian standards, warranty or service clarity."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Myer Marketplace Account Management",
    "body": "Readiness, range planning and the weekly trading rhythm once you are approved and live in Australia.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Listing & Catalog Management",
    "body": "Titles, attributes, imagery and delivery information completed for beauty, fashion, footwear, jewellery and watches, homewares, kitchen, electrical, toys and gifting."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Myer SEO & Discovery",
    "body": "Keyword research around brand, occasion, shade, size, fragrance family and gift terms department-store shoppers use.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Promotions & Retail Media",
    "body": "Campaigns and sponsored visibility where eligible, modelled against kept-order net margin.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Peak Season Management",
    "body": "Stocktake-style sales, Mother's Day, mid-year sales, Father's Day, spring racing and events, Black Friday, Christmas and Boxing Day planned with stock and carrier capacity ready."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Photography & Creative",
    "body": "Imagery and content that survives comparison in front of department-store shoppers buying brands, gifts and occasions.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Conversion & Basket Optimization",
    "body": "Delivery clarity, attachment and availability that complete the purchase.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Channel Expansion",
    "body": "Sell-through by line and season, plus a route across THE ICONIC, Amazon Australia, David Jones-style department retail and your own flagship store.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Keyword research from brand, occasion, shade, size, fragrance family and gift terms department-store shoppers use",
      "Competitor range and delivered-price analysis in your category",
      "Category, attribute and compliance mapping: Australian Consumer Law, GST, cosmetics and ingredient labelling, textile and care labelling, electrical safety, accurate was/now pricing and brand authenticity"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Titles with brand, product and the key size, shade, edition or specification clear for department-store shoppers buying brands, gifts and occasions",
      "Full dimensions, materials, compatibility and safety detail where relevant",
      "Dispatch cut-offs, gift options and returns explained up front",
      "Copy written for this platform's shoppers, not copied from a supplier feed"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalogue Structure",
    "items": [
      "Variants grouped the way shoppers filter — size, colour, pack, shade or edition",
      "Category placement matched to Myer architecture",
      "Imagery and content standards for retail comparison",
      "Seasonal architecture, core lines versus promotional heroes"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Sell-through tracking by line, variant and price band",
      "Returns-reason analysis feeding listing fixes",
      "End-of-season markdown and re-presentation cycle",
      "Continuous updates on a documented cycle"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Account management — readiness file, range and brand presentation",
    "Catalogue maintenance and seasonal refreshes included",
    "Pricing and competitor monitoring across Australia"
  ],
  [
    "Customer service coordination within Myer response standards",
    "Operational monitoring — seller-led Australian dispatch, gift-ready packaging and a returns experience worthy of a department store",
    "Returns handling and root-cause tracking by product"
  ],
  [
    "Promotion and campaign maintenance",
    "Performance reporting on sell-through, returns and net margin",
    "Ongoing optimization queued weekly and prioritised by revenue impact"
  ]
];

const organicLists: string[][] = [
  [
    "Keyword research from brand, occasion, shade, size, fragrance family and gift terms department-store shoppers use",
    "Title optimization with product and variant terms up front",
    "Attribute completeness, which feeds search filtering"
  ],
  [
    "Category placement and variant structure done properly",
    "Imagery quality as a click-through factor in grids",
    "Ratings and review volume as standing visibility inputs"
  ],
  [
    "Price position against comparable ranges in Australia, delivery included",
    "Seasonal content refreshed ahead of peak events",
    "Competitor tracking across adjacent channels"
  ]
];

const paidLists: string[][] = [
  [
    "Campaign offer construction by margin and stock position",
    "Sponsored placements where eligible, tested by category",
    "Bundle pricing that attaches accessories and complements"
  ],
  [
    "Campaign timing built around Stocktake-style sales, Mother's Day, mid-year sales, Father's Day, spring racing and events, Black Friday, Christmas and Boxing Day",
    "Retail-grade creative and copy for every event",
    "Launch support separated from evergreen trading activity"
  ],
  [
    "Discount depth modelled against commission or margin, tax, freight and returns",
    "Budget split across Myer and adjacent channels",
    "Promotion measured against net margin, not headline revenue"
  ]
];

const healthLists: string[][] = [
  [
    "Ratings, reviews and customer-service monitoring",
    "Listing status — rejected, flagged or non-compliant products",
    "Dispatch, tracking and delivery performance tracking"
  ],
  [
    "Returns tracking with cause analysis by product",
    "Stock and sell-through monitoring by line and season",
    "Pricing monitoring across Australia competitors"
  ],
  [
    "Compliance maintenance: Australian Consumer Law, GST, cosmetics and ingredient labelling, textile and care labelling, electrical safety, accurate was/now pricing and brand authenticity",
    "Peak and seasonal calendar awareness",
    "Operational reporting with an exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/bty-hero.webp",
    "alt": "Shelves of white and blue skincare bottles and tubes",
    "title": "Beauty counters online"
  },
  {
    "img": "/images/jwl-hero.webp",
    "alt": "Rings displayed on stands in a jewellery case",
    "title": "Jewellery presentation"
  },
  {
    "img": "/images/bty-merchandising.webp",
    "alt": "Skincare tubes, jars and a facial roller laid flat",
    "title": "Shade and ritual detail"
  },
  {
    "img": "/images/jwl-acquisition.webp",
    "alt": "Necklace on a black display bust beside a perfume bottle",
    "title": "Occasion jewellery"
  },
  {
    "img": "/images/portfolio-luxury-comforts.webp",
    "alt": "Living room with a green sofa and tall windows",
    "title": "Home and living"
  },
  {
    "img": "/images/bty-acquisition.webp",
    "alt": "Hands holding an open powder compact with a mirror",
    "title": "Complexion close-ups"
  },
  {
    "img": "/images/fsh-merchandising.webp",
    "alt": "Folded shirt with wallet, glasses and accessories",
    "title": "Menswear and accessories"
  },
  {
    "img": "/images/bty-insight-retention.webp",
    "alt": "Open gift box with cosmetics and lipstick on a table",
    "title": "Gift-ready sets"
  }
];

const creativeLists: string[][] = [
  [
    "Retail-grade hero imagery, not just packshots",
    "Size, shade, dimension or edition graphics that prevent returns",
    "What's-in-the-box and pack-count visuals",
    "Lifestyle context for beauty, fashion, footwear, jewellery and watches, homewares, kitchen, electrical, toys and gifting"
  ],
  [
    "Colour-accurate imagery across every variant",
    "Christmas gifting and mid-year sales campaign creative",
    "Brand presentation maintained to Myer standard",
    "Short product clips for feature-led lines"
  ]
];

const journeyLabels = [
  "Intent",
  "Discovery",
  "Delivery check",
  "Repeat purchase"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Price against comparable ranges in Australia, delivery included",
      "Range architecture, core lines beside promotional heroes",
      "Promotion depth planned, not panicked"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Imagery that survives grid comparison",
      "Size, shade, edition and specification clarity",
      "Stock availability kept honest in peak"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Ratings and responsive customer care",
      "Dispatch cut-offs, gift options and returns explained before purchase",
      "Returns process made simple and visible"
    ]
  },
  {
    "title": "Retention",
    "items": [
      "Seasonal ranges customers return for",
      "Beauty replenishment, new-season drops and gift occasions",
      "Habit built on availability, not only discounts"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "Range & compliance",
  "Catalogue ready",
  "Season launch",
  "Peak",
  "Post-peak"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Australia Retail Calendar",
    "items": [
      "Stocktake-style sales, Mother's Day, mid-year sales, Father's Day, spring racing and events, Black Friday, Christmas and Boxing Day planned ahead",
      "Ranges built around seasonal demand",
      "Stock and carrier capacity planned against peak demand"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion Mechanics",
    "items": [
      "Offer construction with modelled net margin",
      "Markdown cadence by line, not blanket cuts",
      "Price monitoring across channels during events"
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
      "Net margin after commission or margin, tax, freight and returns",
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
    "body": "Readiness, category fit, catalogue quality, pricing, imagery, fulfilment and returns in Australia. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Keyword research, competitor range analysis, plus a margin model with commission or wholesale margin, tax, freight and returns in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan around Stocktake-style sales, Mother's Day, mid-year sales, Father's Day, spring racing and events, Black Friday, Christmas and Boxing Day, with named owners and target metrics."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Fix catalogue, imagery and delivery information before pushing promotions."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Campaigns and visibility timed to peak, scaled into demand."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Ratings, delivery and returns monitored weekly, then scaling — more categories, or adjacent channels."
  }
];

const fitRows = [
  {
    "goal": "Get ready and launch",
    "fit": "Readiness case, catalogue and compliance file: Australian Consumer Law, GST, cosmetics and ingredient labelling, textile and care labelling, electrical safety, accurate was/now pricing and brand authenticity."
  },
  {
    "goal": "Fix listings that do not convert",
    "fit": "Catalogue management — attributes, imagery, variants and delivery clarity."
  },
  {
    "goal": "Improve site discovery",
    "fit": "Myer SEO plus category placement and attribute completeness."
  },
  {
    "goal": "Increase full-price sales",
    "fit": "Catalogue optimization plus presentation plus promotions, in that order."
  },
  {
    "goal": "Win peak season",
    "fit": "Stock, content and offer planning for Christmas gifting and mid-year sales."
  },
  {
    "goal": "Protect ratings",
    "fit": "Responsive customer care, dispatch discipline and delivery promises kept."
  },
  {
    "goal": "Clear end-of-season stock",
    "fit": "Markdown cadence, re-presentation and bundle offers for aged lines."
  },
  {
    "goal": "Expand across Australia",
    "fit": "Multi-channel strategy across Myer, THE ICONIC, Amazon Australia, David Jones-style department retail and your own flagship store on one catalogue plan."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-basket-shopping",
    "title": "Platform-Shopper Focus",
    "body": "Myer customers arrive with a specific need in mind; we build listings for department-store shoppers buying brands, gifts and occasions, not generic marketplace traffic."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About the Bar",
    "body": "This is a curated department-store range decision, where brand fit and presentation matter as much as price; we say so before you spend anything."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Catalogue Discipline",
    "body": "Product data and delivery information treated as conversion work, not admin."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "We Protect Ratings",
    "body": "Dispatch, tracking and returns monitored weekly, because service standards decide standing."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Calendar Discipline",
    "body": "Stocktake-style sales, Mother's Day, mid-year sales, Father's Day, spring racing and events, Black Friday, Christmas and Boxing Day planned well ahead rather than reactively."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "Sell-through, returns reasons and stock age drive decisions."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Net margin after commission or margin, tax, fulfilment and returns — less flattering, more useful."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "Myer alongside THE ICONIC, Amazon Australia, David Jones-style department retail and your own flagship store, with catalogue and pricing kept in harmony."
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
    "name": "Beauty brand",
    "sub": "Myer Marketplace — beauty",
    "img": "/images/bty-socialproof.webp",
    "alt": "Woman applying makeup in front of a ring light",
    "gallery": "Shades and replenishment",
    "challenge": "Strong products with inconsistent shade names, no undertones and no reorder logic.",
    "services": "Catalogue, creative and retention.",
    "strategy": "Accurate swatches, routine bundles and replenishment timing around gift peaks.",
    "result": "Fewer wrong-shade returns and steadier repeat orders.",
    "metrics": [
      {
        "value": "Fewer",
        "label": "Shade returns"
      },
      {
        "value": "Higher",
        "label": "Repeat rate"
      },
      {
        "value": "Clearer",
        "label": "Routines"
      }
    ]
  },
  {
    "name": "Jewellery label",
    "sub": "Myer Marketplace — jewellery",
    "img": "/images/jwl-merchandising.webp",
    "alt": "Jeweller working at a bench with tools",
    "gallery": "Trust and gifting",
    "challenge": "Beautiful pieces listed without materials, sizing, care or gift packaging detail.",
    "services": "Product data, imagery and service.",
    "strategy": "Materials and warranty clarity, scale photography and gift-ready delivery promises.",
    "result": "More confident occasion purchases.",
    "metrics": [
      {
        "value": "Higher",
        "label": "Conversion"
      },
      {
        "value": "Fewer",
        "label": "Questions"
      },
      {
        "value": "Steadier",
        "label": "Ratings"
      }
    ]
  },
  {
    "name": "Homewares range",
    "sub": "Myer Marketplace — home",
    "img": "/images/fur-acquisition.webp",
    "alt": "Moody living room with sofas, timber and stone",
    "gallery": "Sale discipline",
    "challenge": "Blanket discounting in every event, with no full-price story between sales.",
    "services": "Pricing, range and promotions.",
    "strategy": "Hero lines, honest was/now architecture and stock planned by event.",
    "result": "Healthier margin across the calendar, not just sale weeks.",
    "metrics": [
      {
        "value": "Healthier",
        "label": "Net margin"
      },
      {
        "value": "Clearer",
        "label": "Sale pricing"
      },
      {
        "value": "Earlier",
        "label": "Peak readiness"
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
    <div className="myr-card-head">
      <span className="myr-tile myr-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="myr-list-card">
      <div className="myr-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function MyerSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero myr-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Myer Marketplace Seller Management</Pill>
              <h1>Myer Marketplace Seller Management for Department-Store Brands</h1>
              <p className="lead">Myer shoppers are not hunting the cheapest listing on the internet. They come for brands they recognise, beauty they replenish, outfits for occasions and gifts that arrive looking like gifts — with MYER one and a department store's service expectations behind the purchase. Third-party ranges are curated to protect that trust. We build the brand case, shade-and-size catalogue and gifting calendar for Australian department-store retail, not for a generic marketplace grid.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row myr-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Myer audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="myr-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/aus-ind-fashion.webp"
                  alt="Clothing boutique with rails of colourful garments and timber floors"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="myr-hero-stats">
                {heroStats.map((s) => (
                  <div className="myr-hero-stat" key={s.label}>
                    <span className="myr-hero-stat-icon">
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
      <section className="section myr-page">
        <div className="container">
          <div className="myr-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Myer Marketplace seller challenges we solve</h2>
            <p className="lead">Myer rewards brands that fit its customers and can meet its service standards in Australia. Most stalled sellers have a readiness, catalogue or fulfilment problem long before price is the issue.</p>
          </div>
          <div className="myr-prob-grid">
            {problems.map((pr) => (
              <article className="myr-prob-card" key={pr.title}>
                <span className="myr-tile myr-tile-orange myr-tile-lg">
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
      <section className="section section-soft myr-page">
        <div className="container">
          <div className="myr-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Myer Marketplace services</h2>
            <p className="lead">Eight services covering the whole Myer Marketplace operation. Readiness, catalogue depth and fulfilment capability gate everything else, so that is where the work starts.</p>
          </div>
          <div className="myr-services-grid">
            {services.map((sv) => (
              <article className="myr-service-card" key={sv.num}>
                <p className="myr-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="myr-closing">Selling elsewhere in Australia too? See <Link href="/platforms/">all platforms we support</Link> for the wider picture.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft myr-page">
        <div className="container">
          <div className="myr-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">The daily operational work. Availability in peak and dispatch and delivery reliability are the two things that most often hold a seller back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="myr-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to Myer Marketplace.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section myr-page">
        <div className="container">
          <div className="myr-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Catalogue work is unusually front-loaded, because Myer standards and comparison with established ranges both judge the listing before the shopper does.</p>
          </div>
          <div className="myr-ops-grid">
            {catalogCards.map((c) => (
              <article className="myr-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="myr-closing">On many ranges we review, most listings never explain dispatch cut-offs, gift options and returns. Fixing that is usually free conversion and fewer complaints.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft myr-page">
        <div className="container">
          <div className="myr-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Myer search &amp; organic visibility</h2>
            <p className="lead">Myer discovery mixes site search, category browsing, campaigns and seasonal moments. Keywords alone address one of four.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="myr-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  myr-page">
        <div className="container">
          <div className="myr-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Myer advertising &amp; paid growth</h2>
            <p className="lead">Paid and promotional levers on Myer Marketplace centre on campaigns, seasonal events and sponsored visibility where eligible. Timing them to the Australia calendar matters more than spend.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="myr-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft myr-page">
        <div className="container">
          <div className="myr-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">Presentation is the storefront when your line sits beside established Myer ranges. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="myr-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="myr-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="myr-bullets-card">
            <div className="myr-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="myr-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section myr-page myr-navy">
        <div className="container">
          <div className="myr-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control checkout, so optimization means everything upstream — and on Myer, delivery clarity, price and trust do much of the selling.</p>
          </div>
          <div className="myr-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="myr-journey-item">
                <h4 className="myr-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right myr-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="myr-conv-grid">
            {conversionCards.map((c) => (
              <article className="myr-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list myr-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="myr-closing myr-closing-navy">A brand that only trades on campaigns quietly trains shoppers to wait. Building full-price visibility with department-store shoppers buying brands, gifts and occasions is often worth more than deeper discounts.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  myr-page">
        <div className="container">
          <div className="myr-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Marketplace operations &amp; seller performance</h2>
            <p className="lead">The monitoring layer. Ratings, delivery performance and returns outcomes affect buyer trust and seller standing directly.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section myr-page">
        <div className="container">
          <div className="myr-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; regional peaks</h2>
            <p className="lead">The calendar concentrates around Stocktake-style sales, Mother's Day, mid-year sales, Father's Day, spring racing and events, Black Friday, Christmas and Boxing Day. Planning range, stock and carrier capacity around them decides a large share of the year.</p>
          </div>
          <div className="myr-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="myr-timeline-item">
                <h4 className="myr-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right myr-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="myr-ops-grid">
            {campaignCards.map((c) => (
              <article className="myr-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="myr-closing">Peak moments are won on catalogue and stock preparation, not last-minute price cuts. Treating Christmas gifting and mid-year sales as a normal week is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft myr-page">
        <div className="container">
          <div className="myr-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Myer Marketplace growth process</h2>
            <p className="lead">Six steps. Readiness, category fit and catalogue quality sit at the front, because nothing else can start until products are approved, compliant and shoppable.</p>
          </div>
          <div className="myr-steps-grid">
            {steps.map((st) => (
              <article className="myr-step-card" key={st.num}>
                <p className="myr-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="myr-closing">Promoting a thin catalogue harder is the most common wasted effort on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section myr-page">
        <div className="container">
          <div className="myr-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Myer Marketplace services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most brands need two of these, not eight.</p>
          </div>
          <div className="myr-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`myr-compare-row${i % 2 === 1 ? " myr-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft myr-page">
        <div className="container">
          <div className="myr-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Myer Marketplace</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="myr-why-grid">
            {whyUs.map((w) => (
              <article className="myr-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section myr-page">
        <div className="container">
          <div className="myr-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Myer Marketplace results &amp; case studies</h2>
            <p className="lead">Three illustrative engagement patterns for beauty, fashion, footwear, jewellery and watches, homewares, kitchen, electrical, toys and gifting in Australia — directional outcomes, not claimed client results and not guarantees. Full write-ups on the case studies page.</p>
          </div>
          <div className="myr-case-grid">
            {cases.map((c) => (
              <article className="myr-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="myr-case-sub">{c.sub}</p>
                <Image className="myr-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="myr-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="myr-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="myr-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="myr-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="myr-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="myr-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="myr-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row myr-case-btns">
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
      <section className="section myr-page">
        <div className="container">
          <div className="myr-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Myer Marketplace FAQs</h2>
            <p className="lead">Eight questions that come up in most Myer Marketplace conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section myr-page final-cta-blue myr-cta">
        <div className="container">
          <h2>Find out what your brand could do on Myer Marketplace</h2>
          <p className="lead">Book a Myer audit. We will review readiness, category fit, catalogue quality, pricing, imagery, fulfilment and returns, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row myr-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Myer audit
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

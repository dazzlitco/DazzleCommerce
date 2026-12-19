import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Wolf & Badger Seller Management Agency | Independent Brands",
  description: "Wolf & Badger seller management for independent fashion, jewellery, beauty and homeware brands: curated approval, luxury catalogue, sizing, service and seasonal drops.",
  alternates: { canonical: "https://dazzlecommerce.com/wolf-and-badger-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_GB",
    url: "https://dazzlecommerce.com/wolf-and-badger-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Wolf & Badger Seller Management Agency | Independent Brands",
    description: "Wolf & Badger seller management for independent fashion, jewellery, beauty and homeware brands: curated approval, luxury catalogue, sizing, service and seasonal drops.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Wolf & Badger Seller Management Agency | Independent Brands",
    description: "Wolf & Badger seller management for independent fashion, jewellery, beauty and homeware brands: curated approval, luxury catalogue, sizing, service and seasonal drops.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Can any brand sell on Wolf & Badger?",
    "a": "No. Brands are curated and approved for design identity, quality, presentation and fit with its customers. We prepare the application, lookbook and range properly, but approval and timing are Wolf & Badger's decision and never guaranteed."
  },
  {
    "q": "Is it only fashion?",
    "a": "No — jewellery, accessories, beauty and homeware sit alongside fashion, all with the same independent, design-led filter. The common thread is a label with a point of view, not a category."
  },
  {
    "q": "How do Wolf & Badger fees work?",
    "a": "Expect commission and commercial terms agreed with the platform, plus fulfilment, premium packaging, returns and any marketing investment. We model net margin from your actual terms rather than quoting a generic rate."
  },
  {
    "q": "Do we need international fulfilment?",
    "a": "Plan for it. The audience reaches beyond the UK, so duties, taxes, delivery times and returns routes need deciding before launch, not after the first overseas order."
  },
  {
    "q": "What compliance matters most?",
    "a": "UK VAT and consumer law, fibre and materials labelling, jewellery hallmarking where applicable, cosmetics safety and labelling, and substantiation for sustainability claims."
  },
  {
    "q": "How important is photography?",
    "a": "Decisive. Your pieces sit beside labels with editorial imagery; accurate colour, scale, on-body or in-room context and detail shots do much of the selling."
  },
  {
    "q": "Who owns the brand page and catalogue?",
    "a": "Your business does — brand relationship, product data, imagery and history. We operate with granted access and document everything for handover."
  },
  {
    "q": "Can you run it beside our own store and wholesale?",
    "a": "Yes, with one governed catalogue and a deliberate pricing and exclusivity policy across your store, boutiques and curated platforms."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-gem",
    "value": "Curated",
    "label": "Independent labels only"
  },
  {
    "icon": "fa-solid fa-pen-ruler",
    "value": "Design-led",
    "label": "Story sells the piece"
  },
  {
    "icon": "fa-solid fa-earth-europe",
    "value": "International",
    "label": "Beyond a UK audience"
  },
  {
    "icon": "fa-solid fa-star",
    "value": "Premium",
    "label": "Service to match price"
  }
];

const heroChecks = [
  "Honest model first: Wolf & Badger approves brands on design identity and quality — we build the case, but acceptance is never guaranteed",
  "Catalogue written for design-led shoppers: materials, fit, provenance and care, with photography that survives beside strong labels",
  "International duties, sizing conversions and high-value returns modelled before price is promised"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "Weak brand case",
    "body": "Applying with product shots alone and no identity, lookbook or reason the label belongs there."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "Materials vagueness",
    "body": "'Premium fabric' instead of composition, origin and care, in front of shoppers who check."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Sizing guesswork",
    "body": "No measurements, fit notes or international conversions on considered, higher-priced pieces."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Photography below the room",
    "body": "Flat supplier imagery beside editorial labels, losing the click before price is read."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "International surprises",
    "body": "Duties, taxes and delivery times discovered at checkout or, worse, on the doorstep."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Price incoherence",
    "body": "The same piece cheaper on your own site or in a sale elsewhere, undermining the platform."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Drops mistimed",
    "body": "Collections uploaded after the season's editorial and gifting moments have passed."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Returns treated as failure",
    "body": "No fit or quality feedback loop, so the same sizing issue returns every season."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Story left untold",
    "body": "No designer, atelier or sustainability evidence where provenance is part of the price."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Claims unsubstantiated",
    "body": "Recycled, ethical or handmade language with nothing behind it if challenged."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "Core lines neglected",
    "body": "Newness chased while proven bestsellers go out of stock in key sizes."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Beauty and jewellery detail gaps",
    "body": "Ingredients, hallmarks, stone and metal detail missing where trust is everything."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Wolf & Badger Account Management",
    "body": "Readiness, range planning and the trading rhythm once you are accepted and live, built around design-led shoppers seeking independent labels.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Listing & Catalog Management",
    "body": "Titles, attributes, imagery and delivery information completed for independent fashion, fine and demi-fine jewellery, accessories, beauty and design-led homeware."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Wolf & Badger SEO & Discovery",
    "body": "Research around designer, silhouette, material, occasion and values terms, from 'recycled gold ring' to 'independent wedding guest dress'.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Promotions & Retail Media",
    "body": "Campaigns and featured visibility where eligible, modelled against net margin rather than headline revenue.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Peak Season Management",
    "body": "Spring and autumn collections, wedding and occasion season, gifting peaks and Christmas planned with stock, content and capacity ready."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Photography & Creative",
    "body": "Imagery and content that survives comparison in front of design-led shoppers seeking independent labels.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Conversion & Basket Optimization",
    "body": "Clarity, availability and basket building that complete the purchase.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Channel Expansion",
    "body": "Sell-through by line and season, plus a route across your own store, selected boutiques, wholesale and other curated platforms.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Keyword and browse research from designer, silhouette, material, occasion and values terms, from 'recycled gold ring' to 'independent wedding guest dress'",
      "Competitor range and price analysis in your category",
      "Category, attribute and compliance mapping: UK VAT and consumer law, fibre and materials labelling, jewellery hallmarking where applicable, cosmetics rules, and duties and taxes on international orders"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Titles written for design-led shoppers seeking independent labels, with the deciding detail up front",
      "Full detail on fabric and materials, fit and sizing, provenance, care, and what makes the piece unlike a high-street equivalent",
      "Delivery, returns and timing explained before purchase",
      "Copy written for this platform's shoppers, not copied from a supplier feed"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalogue Structure",
    "items": [
      "Variants grouped the way shoppers filter — size, colour, finish or set",
      "Category placement matched to Wolf & Badger architecture",
      "Imagery and content standards for direct comparison",
      "Seasonal architecture, core lines versus event heroes"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Sell-through tracking by line, variant and price band",
      "Returns-reason analysis feeding listing fixes",
      "Seasonal refresh and re-presentation cycle",
      "Continuous updates on a documented cycle"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Account management — readiness file, range and brand presentation for Wolf & Badger",
    "Catalogue maintenance and seasonal refreshes included",
    "Pricing and competitor monitoring across UK channels"
  ],
  [
    "Customer service coordination within Wolf & Badger response standards",
    "Operational monitoring — premium packaging, accurate dispatch promises, international shipping and painless high-value returns",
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
    "Research from designer, silhouette, material, occasion and values terms, from 'recycled gold ring' to 'independent wedding guest dress'",
    "Title optimization with the deciding terms up front",
    "Attribute completeness, which feeds search and filtering"
  ],
  [
    "Category placement and variant structure done properly",
    "Imagery quality as a click-through factor in grids",
    "Ratings and review volume as standing visibility inputs"
  ],
  [
    "Price position against comparable independent and luxury labels, duties and delivery included",
    "Seasonal content refreshed ahead of peak events",
    "Competitor tracking across adjacent channels"
  ]
];

const paidLists: string[][] = [
  [
    "Offer construction by margin and stock position",
    "Featured and campaign placements where eligible, tested by category",
    "Bundles and sets that lift basket value"
  ],
  [
    "Timing built around spring and autumn collections, wedding and occasion season, gifting peaks and Christmas",
    "Creative and copy prepared for every event window",
    "Launch support separated from evergreen trading"
  ],
  [
    "Discount depth modelled against fees, VAT, fulfilment and returns",
    "Budget split across Wolf & Badger and adjacent channels",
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
    "Pricing monitoring across UK competitors"
  ],
  [
    "Compliance maintenance: UK VAT and consumer law, fibre and materials labelling, jewellery hallmarking where applicable, cosmetics rules, and duties and taxes on international orders",
    "Peak and seasonal calendar awareness",
    "Operational reporting with an exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/jwl-hero.webp",
    "alt": "Gold bracelets and rings on stands in a warm jewellery boutique",
    "title": "Jewellery presentation"
  },
  {
    "img": "/images/jwl-merchandising.webp",
    "alt": "A jeweller working at a bench by a studio window",
    "title": "Designer and atelier"
  },
  {
    "img": "/images/fsh-merchandising.webp",
    "alt": "Folded shirt with wallet, glasses, watch and suede shoe",
    "title": "Materials and styling"
  },
  {
    "img": "/images/bty-hero.webp",
    "alt": "Blue and white beauty products lined up on white shelves",
    "title": "Independent beauty"
  },
  {
    "img": "/images/jwl-insight-cro.webp",
    "alt": "A goldsmith soldering a piece with a torch at a workbench",
    "title": "Craft in detail"
  },
  {
    "img": "/images/fur-merchandising.webp",
    "alt": "Curved white seating in a bright minimalist living space",
    "title": "Design-led homeware"
  },
  {
    "img": "/images/fsh-insight-seo.webp",
    "alt": "Teal knit, sunglasses, cap and navy trainers on coral",
    "title": "Colour-accurate flat lays"
  },
  {
    "img": "/images/lon-hero.webp",
    "alt": "London skyline and the Shard seen across a green park",
    "title": "A London-born audience"
  }
];

const creativeLists: string[][] = [
  [
    "Hero imagery that earns the click from design-led shoppers seeking independent labels",
    "Scale, size and detail graphics that prevent returns",
    "What's included, set contents and packaging visuals",
    "Context imagery for independent fashion, fine and demi-fine jewellery, accessories, beauty and design-led homeware"
  ],
  [
    "Colour-accurate imagery across every variant",
    "Campaign creative for new-season drops and Christmas gifting",
    "Brand presentation maintained to Wolf & Badger standard",
    "Short product clips where movement or finish sells the piece"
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
      "Price against comparable independent and luxury labels, duties and delivery included",
      "Range architecture, core lines beside event heroes",
      "Promotion depth planned, not panicked"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Imagery that survives grid comparison",
      "Clarity on fabric and materials, fit and sizing, provenance, care, and what makes the piece unlike a high-street equivalent",
      "Availability kept honest in peak"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Brand story, materials honesty and service that matches the price",
      "Delivery and returns explained before purchase",
      "Responsive, human customer care"
    ]
  },
  {
    "title": "Retention",
    "items": [
      "The next collection, occasion dressing and jewellery and beauty replenishment",
      "Seasonal ranges customers return for",
      "Habit built on reliability, not only discounts"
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
    "title": "The UK Trading Calendar",
    "items": [
      "Spring and autumn collections, wedding and occasion season, gifting peaks and Christmas planned well ahead",
      "Ranges built around seasonal demand",
      "Stock and capacity planned against peak demand"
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
      "New lines supported inside event traffic"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Peak",
    "items": [
      "Net margin after fees, VAT, fulfilment and returns",
      "Sell-through quality, not just quantity",
      "Learnings fed into the next peak plan"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Readiness, category fit, catalogue quality, pricing, imagery, fulfilment and returns for Wolf & Badger. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Keyword and competitor research, plus a margin model with fees, VAT, fulfilment and returns in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan around spring and autumn collections, wedding and occasion season, gifting peaks and Christmas, with named owners and target metrics."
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
    "fit": "Readiness case, catalogue and compliance file: UK VAT and consumer law, fibre and materials labelling, jewellery hallmarking where applicable, cosmetics rules, and duties and taxes on international orders."
  },
  {
    "goal": "Fix listings that do not convert",
    "fit": "Catalogue management — attributes, imagery, variants and delivery clarity."
  },
  {
    "goal": "Improve site discovery",
    "fit": "Wolf & Badger SEO plus category placement and attribute completeness."
  },
  {
    "goal": "Increase profitable sales",
    "fit": "Catalogue optimization plus presentation plus promotions, in that order."
  },
  {
    "goal": "Win peak season",
    "fit": "Stock, content and offer planning for new-season drops and Christmas gifting."
  },
  {
    "goal": "Protect ratings",
    "fit": "Responsive customer care, dispatch discipline and promises kept."
  },
  {
    "goal": "Clear end-of-season stock",
    "fit": "Markdown cadence, re-presentation and bundles for aged lines, with guardrails."
  },
  {
    "goal": "Expand across the UK",
    "fit": "Multi-channel strategy across Wolf & Badger, your own store, selected boutiques, wholesale and other curated platforms on one catalogue plan."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-basket-shopping",
    "title": "Platform-Shopper Focus",
    "body": "Wolf & Badger customers are design-led shoppers seeking independent labels; we build for them, not generic marketplace traffic."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About the Bar",
    "body": "This is a curated roster of independent and luxury brands, so design identity, quality and presentation decide approval. We say so before you spend anything."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Catalogue Discipline",
    "body": "Product data and delivery information treated as conversion work, not admin."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "We Protect Ratings",
    "body": "Dispatch, tracking and returns monitored weekly, because service decides standing."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Calendar Discipline",
    "body": "Spring and autumn collections, wedding and occasion season, gifting peaks and Christmas planned well ahead rather than reactively."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "Sell-through, returns reasons and stock age drive decisions."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Net margin after fees, VAT, fulfilment and returns — less flattering, more useful."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "Wolf & Badger alongside your own store, selected boutiques, wholesale and other curated platforms, with catalogue and pricing kept in harmony."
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
    "name": "Demi-fine jewellery label",
    "sub": "Wolf & Badger — jewellery",
    "img": "/images/jwl-acquisition.webp",
    "alt": "Pearl necklace on a black display bust beside a perfume bottle",
    "gallery": "Materials and trust rebuild",
    "challenge": "Beautiful pieces with metal, stone and hallmark detail buried, and gifting never merchandised.",
    "services": "Catalogue, creative and gifting plan.",
    "strategy": "Full materials data, in-hand scale, care guidance and occasion collections.",
    "result": "Fewer pre-purchase questions and stronger gifting conversion.",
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
        "value": "Stronger",
        "label": "Gifting"
      }
    ]
  },
  {
    "name": "Independent fashion brand",
    "sub": "Wolf & Badger — fashion",
    "img": "/images/fsh-acquisition.webp",
    "alt": "A creator filming herself with a camera on a tripod at home",
    "gallery": "Fit and story content",
    "challenge": "Sizing copied from a tech pack, no fit notes, and returns blamed on customers.",
    "services": "Product data, content and returns analysis.",
    "strategy": "Measured sizing, fit guidance, designer story and collection timing.",
    "result": "Better size selection and a calmer returns rate.",
    "metrics": [
      {
        "value": "Fewer",
        "label": "Fit returns"
      },
      {
        "value": "Clearer",
        "label": "Sizing"
      },
      {
        "value": "Higher",
        "label": "Full-price sales"
      }
    ]
  },
  {
    "name": "Small luxury beauty brand",
    "sub": "Wolf & Badger — beauty",
    "img": "/images/bty-merchandising.webp",
    "alt": "Skincare tubes, jars and a jade roller on striped linen",
    "gallery": "Routine and replenishment",
    "challenge": "Single products with no routine, ingredient story or repeat-purchase path.",
    "services": "Range architecture, content and promotions.",
    "strategy": "Routines, sets and replenishment cues, with claims checked before publication.",
    "result": "Larger baskets and steadier repeat demand.",
    "metrics": [
      {
        "value": "Larger",
        "label": "Basket size"
      },
      {
        "value": "Steadier",
        "label": "Repeat demand"
      },
      {
        "value": "Healthier",
        "label": "Margin"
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
    <div className="wab-card-head">
      <span className="wab-tile wab-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="wab-list-card">
      <div className="wab-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function WolfAndBadgerSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero wab-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Wolf &amp; Badger Seller Management</Pill>
              <h1>Wolf &amp; Badger Seller Management for Independent and Luxury Brands</h1>
              <p className="lead">Wolf &amp; Badger curates independent designers and smaller luxury brands across fashion, jewellery, accessories, beauty and homeware, for shoppers who deliberately avoid the high street and pay for design, materials and provenance. Brands are approved, presentation standards are high, and your line sits beside labels that take photography and storytelling seriously. We prepare the brand case, then run the catalogue, sizing, service and seasonal drops to the standard that audience expects — without promising approval no agency controls.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row wab-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Wolf &amp; Badger audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="wab-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/fsh-hero.webp"
                  alt="Independent clothing rails in an industrial boutique with fashion sketches on the wall"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="wab-hero-stats">
                {heroStats.map((s) => (
                  <div className="wab-hero-stat" key={s.label}>
                    <span className="wab-hero-stat-icon">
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
      <section className="section wab-page">
        <div className="container">
          <div className="wab-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Wolf &amp; Badger seller challenges we solve</h2>
            <p className="lead">Wolf &amp; Badger rewards brands that fit its customers and can meet its service standards. Most stalled sellers have a readiness, catalogue or fulfilment problem long before price is the issue.</p>
          </div>
          <div className="wab-prob-grid">
            {problems.map((pr) => (
              <article className="wab-prob-card" key={pr.title}>
                <span className="wab-tile wab-tile-orange wab-tile-lg">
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
      <section className="section section-soft wab-page">
        <div className="container">
          <div className="wab-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Wolf &amp; Badger services</h2>
            <p className="lead">Eight services covering the whole Wolf &amp; Badger operation. Readiness, catalogue depth and fulfilment capability gate everything else, so that is where the work starts.</p>
          </div>
          <div className="wab-services-grid">
            {services.map((sv) => (
              <article className="wab-service-card" key={sv.num}>
                <p className="wab-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="wab-closing">Selling elsewhere in the UK too? See <Link href="/platforms/">all platforms we support</Link> for the wider picture.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft wab-page">
        <div className="container">
          <div className="wab-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">The daily operational work. Availability in peak and dispatch and delivery reliability are the two things that most often hold a seller back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="wab-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to Wolf &amp; Badger.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section wab-page">
        <div className="container">
          <div className="wab-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Catalogue work is unusually front-loaded, because Wolf &amp; Badger standards and comparison with established ranges both judge the listing before the shopper does.</p>
          </div>
          <div className="wab-ops-grid">
            {catalogCards.map((c) => (
              <article className="wab-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="wab-closing">On many ranges we review, most listings never properly explain fabric and materials, fit and sizing, provenance, care, and what makes the piece unlike a high-street equivalent. Fixing that is usually free conversion and fewer complaints.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft wab-page">
        <div className="container">
          <div className="wab-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Wolf &amp; Badger search &amp; organic visibility</h2>
            <p className="lead">Wolf &amp; Badger discovery mixes site search, category browsing, campaigns and seasonal moments. Keywords alone address one of four.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="wab-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  wab-page">
        <div className="container">
          <div className="wab-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Wolf &amp; Badger advertising &amp; paid growth</h2>
            <p className="lead">Paid and promotional levers on Wolf &amp; Badger centre on campaigns, seasonal events and featured visibility where eligible. Timing them to the UK calendar matters more than spend.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="wab-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft wab-page">
        <div className="container">
          <div className="wab-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">Presentation is the storefront when your line sits beside established Wolf &amp; Badger ranges. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="wab-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="wab-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="wab-bullets-card">
            <div className="wab-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="wab-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section wab-page wab-navy">
        <div className="container">
          <div className="wab-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control checkout, so optimization means everything upstream — and on Wolf &amp; Badger, clarity, price and trust do much of the selling.</p>
          </div>
          <div className="wab-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="wab-journey-item">
                <h4 className="wab-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right wab-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="wab-conv-grid">
            {conversionCards.map((c) => (
              <article className="wab-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list wab-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="wab-closing wab-closing-navy">Trust here is specific: brand story, materials honesty and service that matches the price. Building that into every listing is often worth more than deeper discounts.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  wab-page">
        <div className="container">
          <div className="wab-head">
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
      <section className="section wab-page">
        <div className="container">
          <div className="wab-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; seasonal peaks</h2>
            <p className="lead">The calendar concentrates around spring and autumn collections, wedding and occasion season, gifting peaks and Christmas. Planning range, stock and capacity around them decides a large share of the year.</p>
          </div>
          <div className="wab-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="wab-timeline-item">
                <h4 className="wab-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right wab-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="wab-ops-grid">
            {campaignCards.map((c) => (
              <article className="wab-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="wab-closing">Peak moments are won on catalogue and stock preparation, not last-minute price cuts. Treating new-season drops and Christmas gifting as a normal week is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft wab-page">
        <div className="container">
          <div className="wab-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Wolf &amp; Badger growth process</h2>
            <p className="lead">Six steps. Readiness, category fit and catalogue quality sit at the front, because nothing else can start until products are accepted, compliant and shoppable.</p>
          </div>
          <div className="wab-steps-grid">
            {steps.map((st) => (
              <article className="wab-step-card" key={st.num}>
                <p className="wab-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="wab-closing">Promoting a thin catalogue harder is the most common wasted effort on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section wab-page">
        <div className="container">
          <div className="wab-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Wolf &amp; Badger services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most brands need two of these, not eight.</p>
          </div>
          <div className="wab-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`wab-compare-row${i % 2 === 1 ? " wab-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft wab-page">
        <div className="container">
          <div className="wab-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Wolf &amp; Badger</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="wab-why-grid">
            {whyUs.map((w) => (
              <article className="wab-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section wab-page">
        <div className="container">
          <div className="wab-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Wolf &amp; Badger results &amp; case studies</h2>
            <p className="lead">Three illustrative engagement patterns for independent fashion, fine and demi-fine jewellery, accessories, beauty and design-led homeware in the UK — directional outcomes, not guaranteed results. Full write-ups on the case studies page.</p>
          </div>
          <div className="wab-case-grid">
            {cases.map((c) => (
              <article className="wab-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="wab-case-sub">{c.sub}</p>
                <Image className="wab-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="wab-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="wab-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="wab-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="wab-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="wab-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="wab-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="wab-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row wab-case-btns">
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
      <section className="section wab-page">
        <div className="container">
          <div className="wab-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Wolf &amp; Badger FAQs</h2>
            <p className="lead">Eight questions that come up in most Wolf &amp; Badger conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section wab-page final-cta-blue wab-cta">
        <div className="container">
          <h2>Find out what your brand could do on Wolf &amp; Badger</h2>
          <p className="lead">Book a Wolf &amp; Badger audit. We will review readiness, category fit, catalogue quality, pricing, imagery, fulfilment and returns, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row wab-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Wolf &amp; Badger audit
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

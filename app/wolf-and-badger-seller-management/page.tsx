import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Wolf & Badger Seller Management | Independent Brands",
  description: "Wolf & Badger seller management for independent, sustainable brands: application and vetting, ethical criteria, catalogue, stores and seasonal trading.",
  alternates: { canonical: "https://dazzlecommerce.com/wolf-and-badger-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_GB",
    url: "https://dazzlecommerce.com/wolf-and-badger-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Wolf & Badger Seller Management | Independent Brands",
    description: "Wolf & Badger seller management for independent, sustainable brands: application and vetting, ethical criteria, catalogue, stores and seasonal trading.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Wolf & Badger Seller Management | Independent Brands",
    description: "Wolf & Badger seller management for independent, sustainable brands: application and vetting, ethical criteria, catalogue, stores and seasonal trading.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "How to sell on Wolf & Badger?",
    "a": "You apply rather than simply register. How to sell on Wolf & Badger starts with a brand application — who designs and makes the product, materials and sourcing, lookbook, price architecture, margins, stock and fulfilment readiness — followed by curation and vetting against its ethical and quality criteria. If accepted, catalogue, imagery and shipping are set up to platform standards before launch. We prepare that case properly; the decision is entirely Wolf & Badger's."
  },
  {
    "q": "What are Wolf & Badger seller fees and costs?",
    "a": "Expect a commission-based commercial model, with current seller fees and any membership, marketing or store-related costs confirmed in your own agreement — rates and terms can change, so we do not quote a headline figure here. Budget beyond commission for premium packaging, international shipping, duties handling, returns, photography and samples, then model net margin piece by piece before you commit range."
  },
  {
    "q": "What are Wolf & Badger eligibility and requirements?",
    "a": "Eligibility centres on being an independent brand with a distinct design identity and products that meet Wolf & Badger requirements on quality and responsibility. Its sustainability guarantees cover areas such as happy workers, fair trade, handmade production, natural, organic or recycled materials, regional sourcing and vegan options, with evidence expected behind claims. Reliable stock, dispatch and customer care matter as much as the lookbook."
  },
  {
    "q": "Do Wolf & Badger stores in London, New York and Los Angeles matter?",
    "a": "Yes, even for online-first brands. Boutiques in London, New York and Los Angeles shape the customer, the editorial standard and occasional in-store opportunities, and they explain why presentation and fit information must work for shoppers in several markets. In-store placement is curated separately and never something an agency can promise."
  },
  {
    "q": "Which categories does Wolf & Badger accept?",
    "a": "Womenswear, menswear, jewellery, accessories, beauty and homeware, provided the label is independent, design-led and defensible on materials and making. Resold, white-label or high-street-lookalike ranges are a poor fit however good the margins look."
  },
  {
    "q": "How should Wolf & Badger pricing sit beside our own store?",
    "a": "Coherently. Customers compare, and undercutting your Wolf & Badger line on your own site damages trust in both channels. We set a deliberate policy for full price, exclusives, markdown timing and wholesale accounts before the first drop."
  },
  {
    "q": "What compliance does a Wolf & Badger brand need?",
    "a": "Fibre and materials labelling, jewellery hallmarking where applicable, cosmetics safety and labelling, consumer and distance-selling rules, VAT and duties for cross-border orders, and documentation for every ethical claim. Sustainable language without paperwork is a liability here, not marketing."
  },
  {
    "q": "Who owns our Wolf & Badger brand page and data?",
    "a": "Your business owns its brand, imagery, product data and relationship; the platform controls its marketplace and customer experience. We work under granted access, document range, pricing and service decisions, and hand everything back cleanly."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-gem",
    "value": "Vetted",
    "label": "Application, not sign-up"
  },
  {
    "icon": "fa-solid fa-pen-ruler",
    "value": "Ethical",
    "label": "Sustainability guarantees"
  },
  {
    "icon": "fa-solid fa-earth-europe",
    "value": "3 cities",
    "label": "London, New York, Los Angeles"
  },
  {
    "icon": "fa-solid fa-star",
    "value": "Independent",
    "label": "Designers, not resellers"
  }
];

const heroChecks = [
  "Application first, honestly assessed: design identity, making, materials evidence and margins reviewed before anyone polishes a lookbook",
  "Ethical claims documented guarantee by guarantee, so handmade, recycled or fair-trade language survives a curator's questions",
  "Online range planned with London, New York and Los Angeles customers in mind — sizing, duties, delivery and returns included"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "A shop, not a brand",
    "body": "Products with no designer, atelier or point of view, sent to curators who buy identity first."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "Guarantees without evidence",
    "body": "Sustainable and ethical ticks claimed with no supplier, material or workshop paperwork behind them."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Sizing in one country only",
    "body": "UK sizes with no measurements or US conversion, in front of New York and Los Angeles shoppers."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Photography below the boutique",
    "body": "Supplier flats beside editorial labels, losing the click before the story is read."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Duties as a surprise",
    "body": "Cross-border taxes and delivery times discovered at checkout or on the doorstep."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Undercutting yourself",
    "body": "The same dress cheaper on your own site, teaching customers not to buy it here."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Drops after the moment",
    "body": "Occasion pieces uploaded once wedding season and gifting edits are already chosen."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Returns read as insult",
    "body": "Fit feedback ignored, so the same sleeve or ring size comes back all season."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Maker left anonymous",
    "body": "No founder, workshop or process where provenance is a large part of the price."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Materials vagueness",
    "body": "Premium fabric instead of composition, origin, weight and care for shoppers who check."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "Core pieces out of stock",
    "body": "Newness chased while the proven ring, knit or candle gaps in key variants."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Beauty and jewellery gaps",
    "body": "Ingredients, hallmarks, stones and metals missing exactly where trust is decided."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Wolf & Badger Account Management",
    "body": "Eligibility assessment, application and vetting preparation, then the trading rhythm once accepted — range, stock, service and curators' deadlines.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Listing & Catalog Management",
    "body": "Materials, making, sizing, care and guarantee evidence completed for fashion, jewellery, accessories, beauty and homeware."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Wolf & Badger SEO & Discovery",
    "body": "Discovery around designer, silhouette, material, occasion and values — recycled gold, handmade in London, wedding guest — in site search and edits.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Promotions & Retail Media",
    "body": "Edits, campaigns and featured visibility where invited or eligible, judged on margin after commission rather than gross sales.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Peak Season Management",
    "body": "New-season drops, wedding and occasion, Mother's Day, Christmas gifting and sale periods stocked and photographed ahead of time."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Photography & Creative",
    "body": "Editorial imagery, atelier story and detail shots that hold their own beside established independent labels.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Conversion & Basket Optimization",
    "body": "Fit clarity, scale, delivery truth and sets that turn admiration into a considered purchase.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Channel Expansion",
    "body": "Sell-through by piece and season, plus a coherent route across your store, boutiques, wholesale and other curated platforms.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Search and edit research by designer, material, silhouette, occasion and sustainability guarantee",
      "Neighbouring labels reviewed for price, presentation and range gaps",
      "Compliance mapped: labelling, hallmarking, cosmetics rules, VAT, duties and claim evidence"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Titles with material and silhouette up front, not poetry alone",
      "Composition, origin, making, fit, measurements, care and what the guarantee actually means",
      "Delivery, duties and returns explained before purchase",
      "Designer voice kept, supplier-feed copy discarded"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalogue Structure",
    "items": [
      "Variants grouped as shoppers filter — size, colour, metal, scent or set",
      "Category and guarantee tagging matched to Wolf & Badger architecture",
      "Core pieces, occasion heroes and exclusives given distinct jobs",
      "UK and US sizing and measurements side by side"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Sell-through by piece, size and price band",
      "Returns reasons turned into fit and content fixes",
      "Seasonal re-photography and re-presentation",
      "Stock gaps flagged before edits and peaks"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Application file, range plan and brand page maintained",
    "Catalogue, stock and seasonal refreshes on a calendar",
    "Price coherence checked against your store and stockists"
  ],
  [
    "Customer questions answered in the brand's voice and platform timescales",
    "Premium packaging, dispatch promises and international tracking watched",
    "High-value returns inspected, logged and fed back into sizing"
  ],
  [
    "Edit and campaign submissions prepared before deadlines",
    "Reporting on sell-through, returns and margin after seller fees",
    "Weekly fixes ranked by trading value, not noise"
  ]
];

const organicLists: string[][] = [
  [
    "Terms from material, making and occasion, not just category",
    "Titles and attributes completed so filters can find you",
    "Guarantee tags accurate and evidenced"
  ],
  [
    "Category placement and variant structure done properly",
    "First image chosen for the grid, not the lookbook cover",
    "Reviews and service standing protected"
  ],
  [
    "Price read against neighbouring independent labels, delivery included",
    "Occasion and gifting content refreshed early",
    "Edits and designer features pursued with ready assets"
  ]
];

const paidLists: string[][] = [
  [
    "Offers built from margin after commission and returns",
    "Featured visibility only where eligible and worthwhile",
    "Sets and gifting bundles that protect full price"
  ],
  [
    "Timing around drops, wedding season and Christmas",
    "Creative ready before edit deadlines",
    "Launch support separated from evergreen core pieces"
  ],
  [
    "Markdown depth modelled, never panicked",
    "Spend split sensibly with your own store",
    "Success measured net, not on headline revenue"
  ]
];

const healthLists: string[][] = [
  [
    "Reviews, questions and service response monitored",
    "Rejected or flagged listings resolved quickly",
    "Dispatch and tracking performance by destination"
  ],
  [
    "Returns causes by piece and size",
    "Stock cover on core variants",
    "Own-store and stockist price checks"
  ],
  [
    "Labelling, hallmarking, cosmetics, VAT, duties and claim evidence kept current",
    "Curator deadlines and seasonal calendar tracked",
    "An exception list each week, not a data dump"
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
    "Hero image that earns the click in a curated grid",
    "On-body, in-hand or in-room scale to prevent returns",
    "Stitching, stone, grain and texture in honest detail",
    "Designer, workshop and process imagery with real people"
  ],
  [
    "Colour accuracy across every variant",
    "Gifting and occasion creative ahead of peak",
    "Packaging shown as it actually arrives",
    "Short clips where drape, movement or finish sells the piece"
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
      "Price against neighbouring labels, duties and delivery included",
      "Core, hero and exclusive pieces with clear roles",
      "Full price defended by story and evidence"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Imagery that survives boutique comparison",
      "Materials, making, fit and care without vagueness",
      "Availability honest in peak weeks"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Guarantees documented, not decorative",
      "Delivery and returns plain before purchase",
      "Human answers from people who know the product"
    ]
  },
  {
    "title": "Retention",
    "items": [
      "Next collection and occasion dressing",
      "Jewellery layering, beauty replenishment, homeware sets",
      "Loyalty earned by quality, not constant discounting"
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
    "title": "The Curated Calendar",
    "items": [
      "Spring and autumn drops, wedding season, gifting and Christmas planned backwards from edit deadlines",
      "Range and samples ready when curators ask",
      "Stock and making capacity booked for peak"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion Mechanics",
    "items": [
      "Offers modelled after commission, shipping and returns",
      "Markdown by piece, not blanket cuts",
      "Own-store prices kept coherent during sale"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Campaign Traffic",
    "items": [
      "Assets and copy ready for edits and features",
      "Core pieces re-presented for the occasion",
      "New lines introduced inside real demand"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Peak",
    "items": [
      "Net margin and full-price sell-through reviewed",
      "Returns and size learnings recorded",
      "Next season's range edited on evidence"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Assess",
    "body": "Eligibility, design identity, materials evidence, margins, stock and fulfilment. If Wolf & Badger is the wrong room, we say so here."
  },
  {
    "num": "02",
    "title": "Apply",
    "body": "Application, lookbook, range and guarantee documentation prepared for curation and vetting — no acceptance promised."
  },
  {
    "num": "03",
    "title": "Plan the Season",
    "body": "Drops, edits, occasion and gifting mapped with stock, photography and making capacity."
  },
  {
    "num": "04",
    "title": "Build the Catalogue",
    "body": "Listings, sizing, imagery and delivery truth completed before any promotion is chased."
  },
  {
    "num": "05",
    "title": "Trade and Feature",
    "body": "Campaigns, edits and seasonal moments worked to deadline, core pieces kept in stock."
  },
  {
    "num": "06",
    "title": "Learn and Extend",
    "body": "Sell-through and returns shape the next range; boutiques, wholesale or other curated channels added coherently."
  }
];

const fitRows = [
  {
    "goal": "Apply to Wolf & Badger",
    "fit": "Eligibility review, application, lookbook, range and ethical-evidence file prepared for vetting."
  },
  {
    "goal": "Fix quiet listings",
    "fit": "Materials, fit, scale, imagery and delivery clarity rebuilt piece by piece."
  },
  {
    "goal": "Be found in edits",
    "fit": "Attributes, guarantee tags, category placement and assets ready before deadlines."
  },
  {
    "goal": "Protect full price",
    "fit": "Story, evidence and price coherence across your store and stockists."
  },
  {
    "goal": "Win gifting and occasion",
    "fit": "Stock, sets, packaging and content planned backwards from peak."
  },
  {
    "goal": "Reduce fit returns",
    "fit": "Measured sizing, UK/US conversions and returns-reason fixes."
  },
  {
    "goal": "Clear end of season",
    "fit": "Considered markdown and re-presentation with brand guardrails."
  },
  {
    "goal": "Grow beyond one channel",
    "fit": "Your store, boutiques, wholesale and curated platforms on one range and pricing policy."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-basket-shopping",
    "title": "Platform-Shopper Focus",
    "body": "We build for shoppers choosing independent designers on purpose, not bargain traffic."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About the Bar",
    "body": "Curation is the product. We assess eligibility before selling you a launch plan."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Catalogue Discipline",
    "body": "Materials, making and sizing treated as the sales copy they are."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "We Protect Ratings",
    "body": "Dispatch, questions and returns watched weekly; service is standing."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Calendar Discipline",
    "body": "Edit deadlines and drops planned backwards, not discovered."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "Sell-through, size curves and returns reasons drive the next range."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Margin after commission, shipping, duties handling and returns."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "Curated marketplace, own store and wholesale kept price-coherent."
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
    "challenge": "Recycled-metal pieces with hallmarks, stone detail and gifting buried in long copy.",
    "services": "Catalogue, evidence and gifting plan.",
    "strategy": "Materials and guarantee data up front, in-hand scale, care and occasion sets.",
    "result": "Illustrative pattern: fewer questions and stronger gifting interest. Directional only, not a guaranteed result.",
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
    "challenge": "UK sizing copied from a tech pack, no US conversion, returns blamed on customers.",
    "services": "Product data, content and returns analysis.",
    "strategy": "Measured fit guidance, designer story and drops timed to occasion demand.",
    "result": "Illustrative pattern: better size choice and calmer returns, depending on range and season.",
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
    "challenge": "Single jars with no routine, ingredient story or reason to return.",
    "services": "Range architecture, claims check and sets.",
    "strategy": "Routines, replenishment cues and evidence behind natural and vegan claims.",
    "result": "Illustrative pattern: larger baskets and steadier repeat demand. No precise figure is claimed.",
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
              <h1>Wolf &amp; Badger Seller Management for Independent, Sustainable Brands</h1>
              <p className="lead">Wolf &amp; Badger is not an open marketplace. Independent designers in fashion, jewellery, accessories, beauty and homeware are curated and vetted on design, quality and ethical criteria, then sold online and through boutiques in London, New York and Los Angeles to customers who choose makers over mass production. We prepare applications honestly, and run accepted brands to that standard.</p>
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
            <p className="lead">Most brands stall before price is discussed: a thin identity, unevidenced sustainability claims, one-country sizing or photography that wilts beside editorial labels. These are the failures we fix first.</p>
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
            <p className="lead">Eight services from eligibility and application through catalogue, edits and seasonal trading. Curation gates everything, so readiness comes before promotion.</p>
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
            <p className="lead">Daily care of a small, precious range: stock in core sizes, questions answered by people who know the making, and international parcels tracked.</p>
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
            <p className="lead">Listings here carry the boutique conversation — who made it, from what, how it fits and why it costs this. Thin data is not minimalism; it is doubt.</p>
          </div>
          <div className="wab-ops-grid">
            {catalogCards.map((c) => (
              <article className="wab-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="wab-closing">A curator and a customer ask the same questions: who made this, from what, under what conditions, and how does it fit? Answering once, properly, serves the application and every sale after it.</p>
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
            <p className="lead">Discovery is search, filters, guarantee tags, designer pages and curators' edits. Keywords address one door of five.</p>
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
            <p className="lead">Visibility on Wolf &amp; Badger is largely earned and invited — edits, campaigns and seasonal features. Ready assets and margin discipline beat loud spending.</p>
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
            <p className="lead">Your piece sits beside labels that photograph beautifully. Eight asset types, in the order they usually decide the click and prevent the return.</p>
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
            <p className="lead">Checkout belongs to the platform, so conversion is everything upstream: identity, evidence, fit, scale and a delivery promise that holds across the Atlantic.</p>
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
          <p className="wab-closing wab-closing-navy">Sustainability guarantees only sell when they are specific and evidenced. Documented making is worth more here than a deeper discount.</p>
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
            <p className="lead">Reviews, dispatch, returns and claim documentation monitored weekly, because standing with curators and customers is the asset.</p>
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
            <p className="lead">Drops, wedding season, gifting and Christmas concentrate the year, and edit deadlines fall well before shoppers arrive. Planning backwards is the whole trick.</p>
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
          <p className="wab-closing">Edits are chosen early. Samples, photography and stock that arrive after the deadline cannot be featured, however beautiful they are.</p>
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
            <p className="lead">Six steps beginning with an honest eligibility assessment. No catalogue work can rescue a brand that should not have applied yet.</p>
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
          <p className="wab-closing">Applying harder with a thin brand case is the common waste. Identity, evidence and margins first.</p>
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
            <p className="lead">Start from this season's constraint. Most independent labels need two of these done properly, not eight done thinly.</p>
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
            <p className="lead">Checkable reasons, including the one that matters most: we will tell you if curation is unlikely before you spend on a launch.</p>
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
            <p className="lead">Three illustrative patterns for jewellery, fashion and beauty labels, with directional outcomes only and no invented precise results.</p>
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
          <h2>Find out if your brand belongs on Wolf &amp; Badger</h2>
          <p className="lead">Book a Wolf &amp; Badger audit: eligibility, ethical evidence, range, margins after seller fees, imagery, sizing and fulfilment. You will leave knowing whether to apply, what to fix first, or where else the brand belongs.</p>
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

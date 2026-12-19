import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Harvey Nichols Brand & Concession Management Agency | Luxury UK",
  description: "Harvey Nichols brand management for approved luxury labels: concession readiness, catalogue and imagery standards, seasonal trading and full-price sell-through. No open marketplace, no listing promises.",
  alternates: { canonical: "https://dazzlecommerce.com/harvey-nichols-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/harvey-nichols-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Harvey Nichols Brand & Concession Management Agency | Luxury UK",
    description: "Harvey Nichols brand management for approved luxury labels: concession readiness, catalogue and imagery standards, seasonal trading and full-price sell-through. No open marketplace, no listing promises.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Harvey Nichols Brand & Concession Management Agency | Luxury UK",
    description: "Harvey Nichols brand management for approved luxury labels: concession readiness, catalogue and imagery standards, seasonal trading and full-price sell-through. No open marketplace, no listing promises.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Can anyone sell on Harvey Nichols?",
    "a": "No. It is a luxury department store with a curated edit, not an open marketplace. Brands are selected by buying teams or trade through concessions and negotiated partner arrangements. Anyone promising you a listing is promising something they do not control."
  },
  {
    "q": "What is the difference between wholesale and a concession?",
    "a": "Broadly, wholesale means the store buys stock; a concession usually means the brand trades space under agreed commercial terms, often carrying more stock, staffing or service responsibility. The exact model, costs and obligations must be verified in your own terms — never assumed from another brand's deal."
  },
  {
    "q": "What will it cost?",
    "a": "There is no published seller fee card. Model your negotiated terms as a whole: margin or concession share, any staffing and service contributions, fixtures or presentation, markdown support, fulfilment and returns. We build that model before you commit."
  },
  {
    "q": "What do buyers look for?",
    "a": "A brand that strengthens the edit: clear identity, range and price architecture, full-price sell-through elsewhere, controlled distribution, reliable delivery and imagery at designer standard. Discounting the same lines openly online undermines the case."
  },
  {
    "q": "Who handles fulfilment and returns?",
    "a": "That depends entirely on the agreed model — store-led, brand-led or shared. Confirm delivery, gifting, returns and customer care responsibilities in writing, then resource them to luxury standard."
  },
  {
    "q": "Can you advertise on Harvey Nichols?",
    "a": "Not through a self-serve auction. Visibility generally comes from editorial, events, clienteling and any retail media included in partner terms. We prepare you to earn and use those moments well."
  },
  {
    "q": "Who owns the brand relationship?",
    "a": "Your business does — the buyer relationship, range, data and history. We work with granted access and document everything for handover."
  },
  {
    "q": "Can you run Harvey Nichols beside other luxury channels?",
    "a": "Yes, with distribution and pricing governed across your flagship site and other luxury partners, so no channel quietly undercuts the edit."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-gem",
    "value": "Luxury",
    "label": "Curated designer edit"
  },
  {
    "icon": "fa-solid fa-door-closed",
    "value": "Approved only",
    "label": "Buyers & concessions"
  },
  {
    "icon": "fa-solid fa-file-signature",
    "value": "Negotiated",
    "label": "Partner terms, verified"
  },
  {
    "icon": "fa-solid fa-tag",
    "value": "Full price",
    "label": "Credibility protected"
  }
];

const heroChecks = [
  "Honest model first: Harvey Nichols is not an open marketplace — approved brands only, through buyers, concessions or partner terms that must be verified, and no agency can promise a listing",
  "Catalogue and imagery held to the standard of the designer names beside you: composition, fit, shade, authenticity and care",
  "Trading judged on full-price sell-through and returns, because markdown dependence is what loses luxury space"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "Marketplace assumption",
    "body": "Expecting a seller sign-up where buyers and concessions decide the edit."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "Listing promised elsewhere",
    "body": "Agencies guaranteeing space no third party controls."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Range without architecture",
    "body": "Hero pieces with no entry, core or occasion structure for a department floor."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Imagery below the floor",
    "body": "Packshots that look thin beside established designer editorial."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Sizing and fit silence",
    "body": "Designer sizing listed without fit notes, so returns do the fitting."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Distribution conflicts",
    "body": "The same lines discounted openly elsewhere while asking for luxury space."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Markdown dependence",
    "body": "Sell-through that only moves on promotion, visible to every buyer."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Beauty detail missing",
    "body": "Shades, ingredients and routines unexplained for high-consideration purchases."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Service unready",
    "body": "Packaging, gifting and returns below the standard clients expect."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Season delivered late",
    "body": "New-season stock and content missing the launch window."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "Terms unmodelled",
    "body": "Concession, staffing, markdown support and returns never put in one margin model."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "No clienteling",
    "body": "One purchase treated as the end, with no occasion or replenishment return."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Brand & Concession Management",
    "body": "Readiness case before an approach, then the trading rhythm once terms are agreed — range, presentation, service and reporting.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Listing & Catalogue Management",
    "body": "Product data, titles, attributes and imagery prepared for designer fashion, beauty, accessories, jewellery and luxury gifting — complete enough for luxury shoppers who expect curation to decide without guessing."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Harvey Nichols SEO & Discovery",
    "body": "Research built on brand, silhouette, occasion and ingredient terms luxury shoppers actually use, then mapped to titles, categories and filters rather than stuffed into copy.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Editorial, Events & Retail Media",
    "body": "Store editorial, events and any retail media the partnership actually offers, negotiated rather than assumed.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Seasonal Trading Management",
    "body": "Spring collections, occasion and wedding season, autumn new season, beauty gifting and Christmas planned backwards from stock, content deadlines and carrier capacity."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Photography & Creative",
    "body": "Imagery that earns the click beside competing designer fashion, beauty, accessories, jewellery and luxury gifting and answers scale, finish and detail questions.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Conversion & Basket Optimisation",
    "body": "Delivery, gifting and returns terms as agreed with the store explained, availability and the complete look, beauty routine sets and gift presentation treated as revenue levers, not footnotes.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Channel Expansion",
    "body": "Sell-through, returns and margin by line, with a sequenced route across your own flagship site, other luxury department stores, Farfetch or NET-A-PORTER where accepted, and private clienteling.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Demand research from brand, silhouette, occasion and ingredient terms luxury shoppers actually use",
      "Competing range, price and presentation review in the United Kingdom and Ireland",
      "Category and compliance mapping: UK consumer and labelling law, fibre and materials composition, cosmetics regulation, hallmarking, authenticity and selective-distribution terms"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Titles that put product, material or brand and the decisive detail first for luxury shoppers who expect curation",
      "Fabric and materials composition, fit and sizing, shade and ingredient detail, and care in full",
      "Delivery, gifting and returns terms as agreed with the store before checkout",
      "Copy written for this shopper, never lifted from a supplier feed"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalogue Structure",
    "items": [
      "Variants grouped as shoppers filter — size, colour, finish or pack",
      "Category placement matched to Harvey Nichols architecture",
      "Imagery order set by the questions each category raises",
      "Core lines separated from seasonal and promotional heroes"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimisation",
    "items": [
      "Sell-through tracked by line, variant and price band",
      "Returns reasons turned into listing corrections",
      "End-of-season re-presentation before markdown",
      "Documented update cycle, so data never quietly rots"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Partner management — range plan, presentation standards and buyer reporting",
    "Catalogue maintenance and seasonal refreshes on a fixed rhythm",
    "Price and competitor monitoring across the United Kingdom and Ireland"
  ],
  [
    "Customer questions answered inside Harvey Nichols expectations",
    "Dispatch and delivery monitoring — the fulfilment and service model in your agreed partner terms, with luxury packaging and returns handling",
    "Returns logged by cause, not just counted"
  ],
  [
    "Campaign and promotion upkeep where eligible",
    "Reporting on sell-through, returns and net margin",
    "Weekly optimisation queue ranked by commercial impact"
  ]
];

const organicLists: string[][] = [
  [
    "Keyword research from brand, silhouette, occasion and ingredient terms luxury shoppers actually use",
    "Decisive terms placed early in titles",
    "Complete attributes, because filters cannot surface blank fields"
  ],
  [
    "Correct category and variant structure",
    "Grid imagery tested for click-through, not just beauty",
    "Reviews and service record protected as visibility inputs"
  ],
  [
    "Price position in the United Kingdom and Ireland checked delivery-inclusive",
    "Seasonal content refreshed before demand arrives",
    "Adjacent channels watched for range and price moves"
  ]
];

const paidLists: string[][] = [
  [
    "Editorial and campaign participation prepared to the store's standards and deadlines",
    "Retail media or sponsored visibility only where your partner terms offer it",
    "Bundles and sets built around the complete look, beauty routine sets and gift presentation"
  ],
  [
    "Timing aligned to Spring collections, occasion and wedding season, autumn new season, beauty gifting and Christmas",
    "Creative and copy prepared to retail standard for each moment",
    "New-line launch support kept separate from evergreen trading"
  ],
  [
    "Offer depth modelled against concession or wholesale terms, staffing or service contributions where agreed, markdown support, fulfilment and returns",
    "Budget balanced across this channel and adjacent routes",
    "Success judged on net margin, not headline sales"
  ]
];

const healthLists: string[][] = [
  [
    "Ratings, reviews and customer-service monitoring",
    "Rejected, flagged or incomplete listings chased down",
    "Dispatch, tracking and delivery performance"
  ],
  [
    "Returns cause analysis by product",
    "Stock cover and sell-through by season",
    "Pricing checks against the United Kingdom and Ireland competitors"
  ],
  [
    "Compliance upkeep: UK consumer and labelling law, fibre and materials composition, cosmetics regulation, hallmarking, authenticity and selective-distribution terms",
    "Peak calendar and cut-off awareness",
    "Exception reporting — what needs a decision, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/fsh-merchandising.webp",
    "alt": "Folded cream shirt with wallet, glasses, watch and loafer",
    "title": "Accessories edit"
  },
  {
    "img": "/images/bty-merchandising.webp",
    "alt": "Skincare tubes, jars, fragrance and jade roller on striped linen",
    "title": "Beauty routines"
  },
  {
    "img": "/images/jwl-hero.webp",
    "alt": "Gold bracelets and rings on display stands in a boutique",
    "title": "Fine jewellery"
  },
  {
    "img": "/images/ecommerce-creative-content-aurelia-studio-product.webp",
    "alt": "Woman in a tailored black blazer against a pale studio background",
    "title": "Editorial tailoring"
  },
  {
    "img": "/images/bty-hero.webp",
    "alt": "Blue and white skincare bottles arranged on white shelves",
    "title": "Beauty counter"
  },
  {
    "img": "/images/uk-ind-fashion.webp",
    "alt": "Patterned designer dresses on rails beneath fashion sketches",
    "title": "New-season rails"
  },
  {
    "img": "/images/uk-land-omnichannel.webp",
    "alt": "Shoppers on a grand London shopping street at dusk",
    "title": "London luxury context"
  },
  {
    "img": "/images/jwl-acquisition.webp",
    "alt": "Diamond necklace on a black bust beside a fragrance bottle",
    "title": "Gifting & fragrance"
  }
];

const creativeLists: string[][] = [
  [
    "Editorial-grade hero imagery, not packshots alone",
    "Scale and measurement graphics that prevent disappointment",
    "Detail and finish close-ups at honest colour",
    "Context imagery for designer fashion, beauty, accessories, jewellery and luxury gifting"
  ],
  [
    "Consistent treatment across every variant",
    "Campaign creative for Christmas gifting and new-season launches",
    "Brand presentation held to Harvey Nichols standard",
    "Short clips where movement or process sells the product"
  ]
];

const journeyLabels = [
  "Brand intent",
  "Curated discovery",
  "Fit & service check",
  "Client return"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Price judged against comparable the United Kingdom and Ireland ranges, delivery included",
      "Core, hero and seasonal lines given distinct jobs",
      "Promotion depth planned in advance"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Imagery that survives a crowded grid",
      "Fabric and materials composition, fit and sizing, shade and ingredient detail, and care in full",
      "Availability kept honest through peak"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Reviews earned through service, then answered",
      "Delivery, gifting and returns terms as agreed with the store before purchase",
      "Returns explained in plain language"
    ]
  },
  {
    "title": "Retention",
    "items": [
      "Seasonal reasons for luxury shoppers who expect curation to return",
      "The complete look, beauty routine sets and gift presentation",
      "Habit built on reliability, not permanent discounting"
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
    "title": "Luxury Retail Calendar",
    "items": [
      "Spring collections, occasion and wedding season, autumn new season, beauty gifting and Christmas planned well ahead",
      "Ranges shaped to each moment rather than rebadged",
      "Stock and carrier capacity reserved against forecast"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion Mechanics",
    "items": [
      "Offers built from modelled net margin",
      "Markdown by line and stock age, never blanket",
      "Cross-channel price checks during events"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Campaign Traffic",
    "items": [
      "Visibility concentrated in eligible event windows",
      "Titles and imagery refreshed before peak",
      "New lines introduced inside existing demand"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Peak",
    "items": [
      "Net margin after concession or wholesale terms, staffing or service contributions where agreed, markdown support, fulfilment and returns",
      "Quality of event buyers and their returns",
      "Learnings written into the next season plan"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Brand fit and readiness, range and price architecture, imagery standards, distribution conflicts, service capability and margin under realistic concession or wholesale terms. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Search demand, competing ranges and a margin model containing concession or wholesale terms, staffing or service contributions where agreed, markdown support, fulfilment and returns."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan around Spring collections, occasion and wedding season, autumn new season, beauty gifting and Christmas, with named owners and target metrics."
  },
  {
    "num": "04",
    "title": "Optimise & Implement",
    "body": "Catalogue, imagery and delivery information fixed before visibility is pushed."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "New-season launches, editorial and events where the partnership offers them, protecting full-price sell-through."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Service, returns and sell-through reviewed weekly, then expansion across your own flagship site, other luxury department stores, Farfetch or NET-A-PORTER where accepted, and private clienteling where it earns its place."
  }
];

const fitRows = [
  {
    "goal": "Prepare a credible brand approach",
    "fit": "Readiness case — brand, range, price architecture, distribution and service capability — with no listing promised and terms to be verified with the store."
  },
  {
    "goal": "Fix listings that do not convert",
    "fit": "Catalogue management — attributes, imagery, variants and delivery clarity."
  },
  {
    "goal": "Improve discovery",
    "fit": "Harvey Nichols search work plus category placement and complete attributes."
  },
  {
    "goal": "Sell more at full price",
    "fit": "Presentation and catalogue depth first, promotions second."
  },
  {
    "goal": "Win peak season",
    "fit": "Stock, content and offer planning for Christmas gifting and new-season launches."
  },
  {
    "goal": "Protect your rating",
    "fit": "Responsive care, dispatch discipline and promises kept."
  },
  {
    "goal": "Clear end-of-season stock",
    "fit": "Markdown cadence, re-presentation and set offers for aged lines."
  },
  {
    "goal": "Expand beyond Harvey Nichols",
    "fit": "One governed catalogue adapted across your own flagship site, other luxury department stores, Farfetch or NET-A-PORTER where accepted, and private clienteling, with pricing kept coherent."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-basket-shopping",
    "title": "Shopper-First Listings",
    "body": "We build for luxury shoppers who expect curation and the decision they are actually making, not generic marketplace traffic."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About the Bar",
    "body": "Harvey Nichols stocks approved brands through buyers and concessions; it is not an open marketplace and we never promise a listing. We prepare the case and run the trading — the decision is theirs."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Catalogue Discipline",
    "body": "Product data and delivery detail treated as conversion work, not admin."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "We Protect Ratings",
    "body": "Dispatch, tracking and returns monitored weekly, because service decides standing."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Calendar Discipline",
    "body": "Spring collections, occasion and wedding season, autumn new season, beauty gifting and Christmas planned ahead rather than chased."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Decisions",
    "body": "Sell-through, returns reasons and stock age drive the queue."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Margin after concession or wholesale terms, staffing or service contributions where agreed, markdown support, fulfilment and returns — less flattering, far more useful."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "Harvey Nichols alongside your own flagship site, other luxury department stores, Farfetch or NET-A-PORTER where accepted, and private clienteling, catalogue and pricing in harmony."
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
    "name": "Contemporary womenswear label",
    "sub": "Harvey Nichols — fashion readiness",
    "img": "/images/case-studies-lumen-atelier.webp",
    "alt": "Neutral tailored coats and shirts on a rail beside a steamer",
    "gallery": "Range architecture reset",
    "challenge": "Admired hero pieces, no entry or core structure, and the same lines discounted on open marketplaces.",
    "services": "Readiness, range and distribution.",
    "strategy": "Price architecture, controlled distribution, editorial imagery and a buyer case built on full-price evidence — with no listing promised.",
    "result": "A credible approach instead of a hopeful pitch.",
    "metrics": [
      {
        "value": "Clearer",
        "label": "Range architecture"
      },
      {
        "value": "Protected",
        "label": "Full price"
      },
      {
        "value": "Stronger",
        "label": "Buyer case"
      }
    ]
  },
  {
    "name": "Luxury beauty brand",
    "sub": "Harvey Nichols — beauty",
    "img": "/images/bty-socialproof.webp",
    "alt": "Makeup being applied, seen through a ring light",
    "gallery": "Shade and routine content",
    "challenge": "High-consideration products listed without shade guidance, ingredients or routine order.",
    "services": "Catalogue, creative and training content.",
    "strategy": "Shade and ingredient detail, routine sets, gifting presentation and seasonal beauty moments planned ahead.",
    "result": "Better-matched purchases and stronger gifting baskets.",
    "metrics": [
      {
        "value": "Higher",
        "label": "Conversion"
      },
      {
        "value": "Fewer",
        "label": "Shade returns"
      },
      {
        "value": "Larger",
        "label": "Gift baskets"
      }
    ]
  },
  {
    "name": "Accessories concession",
    "sub": "Harvey Nichols — accessories",
    "img": "/images/dub-commerce-mall.webp",
    "alt": "Grand arched luxury shopping gallery with boutiques and shoppers",
    "gallery": "Terms and trading discipline",
    "challenge": "Trading judged on sales alone, with concession costs, markdown support and returns never in one model.",
    "services": "Margin model, trading and reporting.",
    "strategy": "Full terms modelled, markdown by line, new-season content delivered to deadline and weekly partner reporting.",
    "result": "Space defended on evidence, not anecdote.",
    "metrics": [
      {
        "value": "Healthier",
        "label": "Net margin"
      },
      {
        "value": "Earlier",
        "label": "Season readiness"
      },
      {
        "value": "Clearer",
        "label": "Partner reporting"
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
    <div className="hvn-card-head">
      <span className="hvn-tile hvn-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="hvn-list-card">
      <div className="hvn-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function HarveyNicholsSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero hvn-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-gem">Harvey Nichols Brand Management</Pill>
              <h1>Harvey Nichols Brand Management for Approved Luxury Labels</h1>
              <p className="lead">Harvey Nichols is a luxury department store, not an open marketplace. Brands reach its floors and its website through buying teams, concessions and negotiated partner terms — fashion, beauty, accessories and food and wine selected to sit beside established designer names. There is no seller sign-up to optimise and no agency can promise you a listing. What we do is the work either side of that decision: building a credible brand case before an approach, and running catalogue, imagery, seasonal trading and service to luxury standard once terms are agreed.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row hvn-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Harvey Nichols audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="hvn-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/fsh-hero.webp"
                  alt="Designer clothing rails and fashion sketches in an upscale boutique interior"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="hvn-hero-stats">
                {heroStats.map((s) => (
                  <div className="hvn-hero-stat" key={s.label}>
                    <span className="hvn-hero-stat-icon">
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
      <section className="section hvn-page">
        <div className="container">
          <div className="hvn-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Harvey Nichols brand challenges we solve</h2>
            <p className="lead">The bar at Harvey Nichols is curation, presentation and full-price credibility. Most stalled brands have a readiness or standards problem long before they have a traffic problem.</p>
          </div>
          <div className="hvn-prob-grid">
            {problems.map((pr) => (
              <article className="hvn-prob-card" key={pr.title}>
                <span className="hvn-tile hvn-tile-orange hvn-tile-lg">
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
      <section className="section section-soft hvn-page">
        <div className="container">
          <div className="hvn-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Harvey Nichols services</h2>
            <p className="lead">Eight services covering the whole Harvey Nichols operation. Buyer approval, brand standards and negotiated terms gate everything else — so that is where the work starts.</p>
          </div>
          <div className="hvn-services-grid">
            {services.map((sv) => (
              <article className="hvn-service-card" key={sv.num}>
                <p className="hvn-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="hvn-closing">Selling elsewhere in the United Kingdom and Ireland too? See <Link href="/platforms/">all platforms we support</Link> for the wider picture.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft hvn-page">
        <div className="container">
          <div className="hvn-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Brand, concession &amp; store management</h2>
            <p className="lead">The daily operating work behind designer fashion, beauty, accessories, jewellery and luxury gifting. Availability at peak and delivery reliability are what most often hold a range back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="hvn-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to Harvey Nichols.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section hvn-page">
        <div className="container">
          <div className="hvn-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Catalogue work comes first here, because Harvey Nichols shoppers compare your listing against established ranges before they read a word of brand story.</p>
          </div>
          <div className="hvn-ops-grid">
            {catalogCards.map((c) => (
              <article className="hvn-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="hvn-closing">On many luxury ranges we review, sizing, composition and shade detail are thinner online than a client would accept on the floor. Fixing that is free conversion and fewer returns.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft hvn-page">
        <div className="container">
          <div className="hvn-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Harvey Nichols search &amp; organic visibility</h2>
            <p className="lead">Discovery at Harvey Nichols mixes brand search, category browsing, editorial and the store's own client relationships. Keywords alone address one of four, and presentation decides the rest.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="hvn-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  hvn-page">
        <div className="container">
          <div className="hvn-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Harvey Nichols editorial, events &amp; paid visibility</h2>
            <p className="lead">There is no self-serve ads auction to climb. Visibility comes through editorial, events, clienteling and whatever retail media your agreed terms include — earned and negotiated, not simply bought.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="hvn-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft hvn-page">
        <div className="container">
          <div className="hvn-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; luxury creative</h2>
            <p className="lead">Presentation is the storefront when designer fashion, beauty, accessories, jewellery and luxury gifting sit in a grid. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="hvn-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="hvn-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="hvn-bullets-card">
            <div className="hvn-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="hvn-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section hvn-page hvn-navy">
        <div className="container">
          <div className="hvn-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control checkout, so optimisation means everything upstream — and on Harvey Nichols, delivery, gifting and returns terms as agreed with the store explained, price and trust do much of the selling.</p>
          </div>
          <div className="hvn-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="hvn-journey-item">
                <h4 className="hvn-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right hvn-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="hvn-conv-grid">
            {conversionCards.map((c) => (
              <article className="hvn-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list hvn-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="hvn-closing hvn-closing-navy">A label that only trades on markdown trains luxury clients to wait — and gives buyers a reason to drop it. Full-price credibility is the asset being managed.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  hvn-page">
        <div className="container">
          <div className="hvn-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Trading operations &amp; partner performance</h2>
            <p className="lead">The monitoring layer. Ratings, delivery performance and returns outcomes shape buyer trust and standing directly.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section hvn-page">
        <div className="container">
          <div className="hvn-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; regional peaks</h2>
            <p className="lead">The calendar concentrates around Spring collections, occasion and wedding season, autumn new season, beauty gifting and Christmas. Planning range, stock and capacity around those moments decides a large share of the year.</p>
          </div>
          <div className="hvn-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="hvn-timeline-item">
                <h4 className="hvn-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right hvn-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="hvn-ops-grid">
            {campaignCards.map((c) => (
              <article className="hvn-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="hvn-closing">New season and Christmas are won on range, imagery and stock preparation months ahead. Arriving at peak with late deliveries and thin content is how concessions lose space.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft hvn-page">
        <div className="container">
          <div className="hvn-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Harvey Nichols growth process</h2>
            <p className="lead">Six steps. Buyer approval, brand standards and negotiated terms gate everything else, so nothing else can start until products are eligible, compliant and shoppable.</p>
          </div>
          <div className="hvn-steps-grid">
            {steps.map((st) => (
              <article className="hvn-step-card" key={st.num}>
                <p className="hvn-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="hvn-closing">Promoting a thin catalogue harder is the most common wasted effort here. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section hvn-page">
        <div className="container">
          <div className="hvn-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Harvey Nichols services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most brands need two of these, not eight.</p>
          </div>
          <div className="hvn-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`hvn-compare-row${i % 2 === 1 ? " hvn-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft hvn-page">
        <div className="container">
          <div className="hvn-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Harvey Nichols</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="hvn-why-grid">
            {whyUs.map((w) => (
              <article className="hvn-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section hvn-page">
        <div className="container">
          <div className="hvn-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Harvey Nichols results &amp; case studies</h2>
            <p className="lead">Three illustrative engagement patterns for designer fashion, beauty, accessories, jewellery and luxury gifting in the United Kingdom and Ireland — directional outcomes, not guaranteed results. Full write-ups on the case studies page.</p>
          </div>
          <div className="hvn-case-grid">
            {cases.map((c) => (
              <article className="hvn-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="hvn-case-sub">{c.sub}</p>
                <Image className="hvn-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="hvn-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="hvn-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="hvn-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="hvn-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="hvn-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="hvn-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="hvn-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row hvn-case-btns">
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
      <section className="section hvn-page">
        <div className="container">
          <div className="hvn-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Harvey Nichols FAQs</h2>
            <p className="lead">Eight questions that come up in most Harvey Nichols conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section hvn-page final-cta-blue hvn-cta">
        <div className="container">
          <h2>Find out whether your brand is ready for Harvey Nichols</h2>
          <p className="lead">Book a Harvey Nichols audit. We will review brand fit, range and price architecture, imagery, distribution and service capability, and tell you plainly whether an approach is credible yet — whether or not you hire us.</p>
          <div className="btn-row hvn-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Harvey Nichols audit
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

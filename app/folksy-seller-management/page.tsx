import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Folksy Seller Management Agency | UK Handmade Marketplace",
  description: "Folksy seller management for UK makers: handmade eligibility, shop and listing optimisation, gift-season planning, photography and dispatch that protects reviews.",
  alternates: { canonical: "https://dazzlecommerce.com/folksy-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/folksy-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Folksy Seller Management Agency | UK Handmade Marketplace",
    description: "Folksy seller management for UK makers: handmade eligibility, shop and listing optimisation, gift-season planning, photography and dispatch that protects reviews.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Folksy Seller Management Agency | UK Handmade Marketplace",
    description: "Folksy seller management for UK makers: handmade eligibility, shop and listing optimisation, gift-season planning, photography and dispatch that protects reviews.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Who can sell on Folksy?",
    "a": "Folksy is built for UK-based designers and makers selling their own handmade or designed work. Mass-produced, imported and resold goods do not belong there, and the exact handmade rules should be verified against Folksy's current terms before you invest in a shop. We check eligibility first, honestly."
  },
  {
    "q": "How big is Folksy compared with Etsy?",
    "a": "Considerably smaller, and deliberately so. The audience is British, gift-led and maker-aware, which suits considered handmade work and punishes anything that needs mass volume. Plan Folksy as a quality channel beside Etsy, your own shop and fairs, not as a replacement for all of them."
  },
  {
    "q": "What does Folksy charge?",
    "a": "Expect listing costs and commission on sales, plus payment processing — check the current published fees before pricing, because they change. The bigger costing error is usually your own time: we model materials, making hours, fees, postage and returns together."
  },
  {
    "q": "What sells best on Folksy?",
    "a": "Giftable handmade work with a clear occasion: ceramics, jewellery, textiles, prints, cards and keepsakes where provenance and personalisation matter. Listings that name the recipient and occasion outperform technique-only titles."
  },
  {
    "q": "Who dispatches orders?",
    "a": "You do. That means honest made-to-order lead times, last-order dates at Christmas, fragile packaging you have actually tested, and tracking on anything irreplaceable. Capacity is a marketing decision: do not promote what you cannot make."
  },
  {
    "q": "Are there product safety rules for handmade goods?",
    "a": "Yes. Depending on the piece: hallmarking for precious metals, toy safety, cosmetic and candle labelling, food-contact materials and UK consumer law. Handmade is not an exemption, and evidence should exist before listing."
  },
  {
    "q": "Who owns the shop and its reviews?",
    "a": "Your business does — shop, listings, customer relationships and history. We operate with granted access and document everything for handover."
  },
  {
    "q": "Can you run Folksy beside Etsy and my own site?",
    "a": "Yes, with one governed product set adapted per channel, occasion terms tuned to each audience, and stock and making capacity shared honestly so Christmas does not oversell you three times."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-hands",
    "value": "Handmade",
    "label": "Makers, not resellers"
  },
  {
    "icon": "fa-solid fa-map-location-dot",
    "value": "UK-based",
    "label": "British designers & makers"
  },
  {
    "icon": "fa-solid fa-gift",
    "value": "Gift-led",
    "label": "Occasion-driven shoppers"
  },
  {
    "icon": "fa-solid fa-scale-balanced",
    "value": "Smaller scale",
    "label": "Considered, not mass"
  }
];

const heroChecks = [
  "Honest model first: Folksy is for UK-based makers selling their own handmade or designed work — verify eligibility before building anything, and expect a smaller, more considered audience than Etsy",
  "Listings built around the gift decision: occasion, recipient, materials, process, personalisation and the date it will actually arrive",
  "Pricing that counts your making time, not just materials and fees, with Christmas capacity planned before orders arrive"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "Eligibility assumed",
    "body": "Mass-produced, imported or resold goods listed where Folksy expects a UK maker's own handmade work."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "Scale expected, not fit",
    "body": "Etsy-sized volume forecast from a smaller, curated British handmade audience."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Occasion terms missing",
    "body": "Beautiful objects titled by technique, while buyers search 'silver anniversary gift'."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Photography without scale",
    "body": "No hand, table or measurement reference, so a mug could be espresso or soup."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Made-to-order vagueness",
    "body": "Lead times buried until a birthday buyer discovers making takes three weeks."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Making time unpriced",
    "body": "Materials and fees costed, the maker's hours given away free."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Fragile postage improvised",
    "body": "Ceramics and glass sent in packaging never tested against a courier van."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Personalisation confusion",
    "body": "Names, dates and messages invited without character limits or proofs."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Christmas started in December",
    "body": "Stock, photographs and last-order dates left until the rush itself."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Maker story absent",
    "body": "No studio, process or provenance — the very reason Folksy shoppers came."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "Safety rules overlooked",
    "body": "Candles, toys, cosmetics or hallmarking obligations discovered after listing."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "One shop, no audience",
    "body": "Folksy expected to supply all traffic, with no fairs, list or social following feeding it."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Folksy Shop Management",
    "body": "Eligibility check, shop story, range planning and the weekly rhythm of listings, dispatch and customer messages.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Listing & Catalogue Management",
    "body": "Product data, titles, attributes and imagery prepared for ceramics, jewellery, textiles, prints, stationery and handmade gifts — complete enough for UK gift buyers who value the maker to decide without guessing."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Folksy SEO & Discovery",
    "body": "Research built on occasion, recipient, material and technique terms — 'handthrown stoneware mug', 'silver anniversary gift', 'new baby keepsake', then mapped to titles, categories and filters rather than stuffed into copy.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Gifting Promotions & Visibility",
    "body": "Gift guides, seasonal features and promoted visibility where Folksy offers them, judged against making time as well as fees.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Seasonal Trading Management",
    "body": "Mother's Day, spring weddings, summer fairs season, autumn gifting and the Christmas handmade rush planned backwards from stock, content deadlines and carrier capacity."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Photography & Creative",
    "body": "Imagery that earns the click beside competing ceramics, jewellery, textiles, prints, stationery and handmade gifts and answers scale, finish and detail questions.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Conversion & Basket Optimisation",
    "body": "Made-to-order lead times, dispatch dates and fragile packaging explained, availability and gift wrap, message cards, matching sets and the second piece in a collection treated as revenue levers, not footnotes.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Channel Expansion",
    "body": "Sell-through, returns and margin by line, with a sequenced route across Etsy, Not On The High Street where eligible, your own shop and craft fairs.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Demand research from occasion, recipient, material and technique terms — 'handthrown stoneware mug', 'silver anniversary gift', 'new baby keepsake'",
      "Competing range, price and presentation review in the United Kingdom",
      "Category and compliance mapping: Folksy handmade and UK-maker rules, UK consumer and distance-selling law, hallmarking, toy, cosmetic and candle safety where relevant, and honest materials claims"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Titles that put product, material or brand and the decisive detail first for UK gift buyers who value the maker",
      "Materials, dimensions, technique, personalisation limits and care instructions in full",
      "Made-to-order lead times, dispatch dates and fragile packaging before checkout",
      "Copy written for this shopper, never lifted from a supplier feed"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalogue Structure",
    "items": [
      "Variants grouped as shoppers filter — size, colour, finish or pack",
      "Category placement matched to Folksy architecture",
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
    "Shop management — maker story, policies, lead times and range presentation",
    "Catalogue maintenance and seasonal refreshes on a fixed rhythm",
    "Price and competitor monitoring across the United Kingdom"
  ],
  [
    "Customer questions answered inside Folksy expectations",
    "Dispatch and delivery monitoring — maker-led dispatch, made-to-order lead times and fragile-item packaging",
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
    "Keyword research from occasion, recipient, material and technique terms — 'handthrown stoneware mug', 'silver anniversary gift', 'new baby keepsake'",
    "Decisive terms placed early in titles",
    "Complete attributes, because filters cannot surface blank fields"
  ],
  [
    "Correct category and variant structure",
    "Grid imagery tested for click-through, not just beauty",
    "Reviews and service record protected as visibility inputs"
  ],
  [
    "Price position in the United Kingdom checked delivery-inclusive",
    "Seasonal content refreshed before demand arrives",
    "Adjacent channels watched for range and price moves"
  ]
];

const paidLists: string[][] = [
  [
    "Gift-guide and seasonal feature readiness, with deadlines worked backwards",
    "Promoted or featured placements only where Folksy offers them and the margin supports it",
    "Bundles and sets built around gift wrap, message cards, matching sets and the second piece in a collection"
  ],
  [
    "Timing aligned to Mother's Day, spring weddings, summer fairs season, autumn gifting and the Christmas handmade rush",
    "Creative and copy prepared to retail standard for each moment",
    "New-line launch support kept separate from evergreen trading"
  ],
  [
    "Offer depth modelled against listing and commission fees, payment charges, materials, your making time, postage and returns",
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
    "Pricing checks against the United Kingdom competitors"
  ],
  [
    "Compliance upkeep: Folksy handmade and UK-maker rules, UK consumer and distance-selling law, hallmarking, toy, cosmetic and candle safety where relevant, and honest materials claims",
    "Peak calendar and cut-off awareness",
    "Exception reporting — what needs a decision, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/etsy-tile-detail.webp",
    "alt": "Hands shaping wet clay into a vessel on a pottery wheel",
    "title": "Process & making"
  },
  {
    "img": "/images/etsy-tile-process.webp",
    "alt": "Maker holding a hand-built grey clay vase on a studio bench",
    "title": "The finished piece"
  },
  {
    "img": "/images/etsy-tile-lifestyle.webp",
    "alt": "Small clay cup being finished on a wheel in a sunlit pottery studio",
    "title": "Studio context"
  },
  {
    "img": "/images/etsy-tile-variation.webp",
    "alt": "Colour swatch fan held over sketches and material samples",
    "title": "Colour & variation"
  },
  {
    "img": "/images/etsy-tile-scale.webp",
    "alt": "Yellow tape measure extended against a plain background",
    "title": "Scale & dimensions"
  },
  {
    "img": "/images/jwl-merchandising.webp",
    "alt": "Jeweller working at a bench with hand tools by a window",
    "title": "Maker portrait"
  },
  {
    "img": "/images/jwl-gifting.webp",
    "alt": "Rings and a pendant necklace displayed in a lit glass case",
    "title": "Gift presentation"
  },
  {
    "img": "/images/etsy-tile-banner.webp",
    "alt": "Hands smoothing a clay bowl on a wheel among studio tools",
    "title": "Shop banner imagery"
  }
];

const creativeLists: string[][] = [
  [
    "The piece itself first, clean and true to colour",
    "Scale and measurement graphics that prevent disappointment",
    "Detail and finish close-ups at honest colour",
    "Context imagery for ceramics, jewellery, textiles, prints, stationery and handmade gifts"
  ],
  [
    "Consistent treatment across every variant",
    "Campaign creative for Christmas and Mother's Day",
    "Brand presentation held to Folksy standard",
    "Short clips where movement or process sells the product"
  ]
];

const journeyLabels = [
  "Occasion",
  "Maker discovery",
  "Delivery check",
  "Next gift"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Price judged against comparable the United Kingdom ranges, delivery included",
      "Core, hero and seasonal lines given distinct jobs",
      "Promotion depth planned in advance"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Imagery that survives a crowded grid",
      "Materials, dimensions, technique, personalisation limits and care instructions in full",
      "Availability kept honest through peak"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Reviews earned through service, then answered",
      "Made-to-order lead times, dispatch dates and fragile packaging before purchase",
      "Returns explained in plain language"
    ]
  },
  {
    "title": "Retention",
    "items": [
      "Seasonal reasons for UK gift buyers who value the maker to return",
      "Gift wrap, message cards, matching sets and the second piece in a collection",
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
    "title": "UK Handmade Gifting Calendar",
    "items": [
      "Mother's Day, spring weddings, summer fairs season, autumn gifting and the Christmas handmade rush planned well ahead",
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
      "Net margin after listing and commission fees, payment charges, materials, your making time, postage and returns",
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
    "body": "Eligibility against Folksy handmade rules, shop story, listings, photography, pricing against making time, dispatch and reviews. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Search demand, competing ranges and a margin model containing listing and commission fees, payment charges, materials, your making time, postage and returns."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan around Mother's Day, spring weddings, summer fairs season, autumn gifting and the Christmas handmade rush, with named owners and target metrics."
  },
  {
    "num": "04",
    "title": "Optimise & Implement",
    "body": "Catalogue, imagery and delivery information fixed before visibility is pushed."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Gift-season features, collections and your own audience timed to the handmade calendar, within the capacity you can actually make."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Service, returns and sell-through reviewed weekly, then expansion across Etsy, Not On The High Street where eligible, your own shop and craft fairs where it earns its place."
  }
];

const fitRows = [
  {
    "goal": "Open a Folksy shop properly",
    "fit": "Eligibility check first — UK-based maker, your own handmade or designed work — then shop story, policies and a launch range."
  },
  {
    "goal": "Fix listings that do not convert",
    "fit": "Catalogue management — attributes, imagery, variants and delivery clarity."
  },
  {
    "goal": "Improve discovery",
    "fit": "Folksy search work plus category placement and complete attributes."
  },
  {
    "goal": "Sell more at full price",
    "fit": "Presentation and catalogue depth first, promotions second."
  },
  {
    "goal": "Win peak season",
    "fit": "Stock, content and offer planning for Christmas and Mother's Day."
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
    "goal": "Expand beyond Folksy",
    "fit": "One governed catalogue adapted across Etsy, Not On The High Street where eligible, your own shop and craft fairs, with pricing kept coherent."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-basket-shopping",
    "title": "Shopper-First Listings",
    "body": "We build for UK gift buyers who value the maker and the decision they are actually making, not generic marketplace traffic."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About the Bar",
    "body": "Folksy is for UK-based makers selling their own handmade work, at a smaller scale than Etsy. If your product is mass-produced, imported or needs mass volume, we will say so before you spend anything."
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
    "body": "Mother's Day, spring weddings, summer fairs season, autumn gifting and the Christmas handmade rush planned ahead rather than chased."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Decisions",
    "body": "Sell-through, returns reasons and stock age drive the queue."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Margin after listing and commission fees, payment charges, materials, your making time, postage and returns — less flattering, far more useful."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "Folksy alongside Etsy, Not On The High Street where eligible, your own shop and craft fairs, catalogue and pricing in harmony."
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
    "name": "Studio ceramics maker",
    "sub": "Folksy — handthrown stoneware",
    "img": "/images/etsy-case-aurelia.webp",
    "alt": "Pottery tools, bowls and clay spread across a maker's workbench",
    "gallery": "Gift-season rebuild",
    "challenge": "Strong work titled by glaze and technique, no dimensions in the first image, and Christmas stock begun in November.",
    "services": "Listings, photography and seasonal planning.",
    "strategy": "Occasion and recipient titles, scale imagery, gift wrap and message cards, stock made from September with published last-order dates.",
    "result": "Found by gift buyers earlier, with fewer size questions.",
    "metrics": [
      {
        "value": "Higher",
        "label": "Conversion"
      },
      {
        "value": "Fewer",
        "label": "Size queries"
      },
      {
        "value": "Earlier",
        "label": "Peak readiness"
      }
    ]
  },
  {
    "name": "Independent jeweller",
    "sub": "Folksy — silver jewellery",
    "img": "/images/uk-ind-jewelry.webp",
    "alt": "Gold bracelets and necklaces arranged on cushions in a wooden tray",
    "gallery": "Process and provenance",
    "challenge": "Prices that costed silver but not bench hours, and no hallmarking or personalisation detail on listings.",
    "services": "Pricing, compliance and content.",
    "strategy": "Making-time margin model, hallmark and materials clarity, personalisation limits with proofs, studio process imagery.",
    "result": "Fewer, better-paid orders instead of busywork at a loss.",
    "metrics": [
      {
        "value": "Healthier",
        "label": "Maker margin"
      },
      {
        "value": "Clearer",
        "label": "Personalisation"
      },
      {
        "value": "Steadier",
        "label": "Reviews"
      }
    ]
  },
  {
    "name": "Textiles and keepsakes shop",
    "sub": "Folksy — textiles & gifts",
    "img": "/images/etsy-case-harvest.webp",
    "alt": "Hands opening a black gift box lined with tissue on hessian",
    "gallery": "Collections and repeat gifting",
    "challenge": "Single pieces listed in isolation, so buyers never saw the set, the matching card or the next occasion.",
    "services": "Catalogue, collections and retention.",
    "strategy": "Collection architecture, matching sets, occasion landing copy and a fair-and-list audience feeding the shop.",
    "result": "Larger gift baskets and returning buyers.",
    "metrics": [
      {
        "value": "Larger",
        "label": "Basket size"
      },
      {
        "value": "Higher",
        "label": "Repeat orders"
      },
      {
        "value": "Clearer",
        "label": "Collections"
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
    <div className="fol-card-head">
      <span className="fol-tile fol-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="fol-list-card">
      <div className="fol-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function FolksySellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero fol-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-hands">Folksy Seller Management</Pill>
              <h1>Folksy Seller Management for UK Makers and Handmade Brands</h1>
              <p className="lead">Folksy is Britain's handmade marketplace — ceramics, jewellery, textiles, prints, cards and gifts made by independent UK designers and craftspeople, bought by shoppers who deliberately want something made by a person rather than shipped from a warehouse. That focus is its strength and its boundary: eligibility rests on being a UK-based maker selling your own handmade or designed work, and its scale is smaller and more considered than the global craft giants. We help makers present process, materials and provenance so the right buyer finds the piece — and understands why it costs what it costs.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row fol-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Folksy audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="fol-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/etsy-hero.webp"
                  alt="Clay-covered hands shaping a pot on a pottery wheel in a maker's studio"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="fol-hero-stats">
                {heroStats.map((s) => (
                  <div className="fol-hero-stat" key={s.label}>
                    <span className="fol-hero-stat-icon">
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
      <section className="section fol-page">
        <div className="container">
          <div className="fol-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Folksy seller challenges we solve</h2>
            <p className="lead">Folksy rewards genuine making, clearly explained. Most quiet shops have an eligibility, photography or gift-calendar problem long before they have a price problem.</p>
          </div>
          <div className="fol-prob-grid">
            {problems.map((pr) => (
              <article className="fol-prob-card" key={pr.title}>
                <span className="fol-tile fol-tile-orange fol-tile-lg">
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
      <section className="section section-soft fol-page">
        <div className="container">
          <div className="fol-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Folksy services</h2>
            <p className="lead">Eight services covering the whole Folksy operation. Handmade eligibility, catalogue depth and making capacity gate everything else — so that is where the work starts.</p>
          </div>
          <div className="fol-services-grid">
            {services.map((sv) => (
              <article className="fol-service-card" key={sv.num}>
                <p className="fol-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="fol-closing">Selling elsewhere in the United Kingdom too? See <Link href="/platforms/">all platforms we support</Link> for the wider picture.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft fol-page">
        <div className="container">
          <div className="fol-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">The daily operating work behind ceramics, jewellery, textiles, prints, stationery and handmade gifts. Availability at peak and delivery reliability are what most often hold a range back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="fol-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to Folksy.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section fol-page">
        <div className="container">
          <div className="fol-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Catalogue work comes first here, because Folksy shoppers compare your listing against established ranges before they read a word of brand story.</p>
          </div>
          <div className="fol-ops-grid">
            {catalogCards.map((c) => (
              <article className="fol-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="fol-closing">On many maker shops we review, listings never say how long making takes or what personalisation is actually possible. Fixing that is usually free conversion and fewer disappointed gift buyers.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft fol-page">
        <div className="container">
          <div className="fol-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Folksy search &amp; organic visibility</h2>
            <p className="lead">Folksy discovery mixes site search, categories, gift guides and the maker's own story. Shoppers search by occasion and recipient as often as by product, so keywords alone address only part of it.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="fol-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  fol-page">
        <div className="container">
          <div className="fol-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Folksy promotions &amp; gift-season growth</h2>
            <p className="lead">Folksy is not an ads auction. Growth levers centre on gift guides, seasonal features, collections and the audience you bring yourself — timing them to the UK gifting calendar matters more than spend.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="fol-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft fol-page">
        <div className="container">
          <div className="fol-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">Presentation is the storefront when ceramics, jewellery, textiles, prints, stationery and handmade gifts sit in a grid. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="fol-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="fol-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="fol-bullets-card">
            <div className="fol-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="fol-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section fol-page fol-navy">
        <div className="container">
          <div className="fol-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control checkout, so optimisation means everything upstream — and on Folksy, made-to-order lead times, dispatch dates and fragile packaging explained, price and trust do much of the selling.</p>
          </div>
          <div className="fol-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="fol-journey-item">
                <h4 className="fol-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right fol-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="fol-conv-grid">
            {conversionCards.map((c) => (
              <article className="fol-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list fol-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="fol-closing fol-closing-navy">A maker who discounts handmade work all year quietly teaches buyers the price was never real. Explaining process, materials and time is worth more than a permanent sale.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  fol-page">
        <div className="container">
          <div className="fol-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Marketplace operations &amp; seller performance</h2>
            <p className="lead">The monitoring layer. Ratings, delivery performance and returns outcomes shape buyer trust and standing directly.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section fol-page">
        <div className="container">
          <div className="fol-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; regional peaks</h2>
            <p className="lead">The calendar concentrates around Mother's Day, spring weddings, summer fairs season, autumn gifting and the Christmas handmade rush. Planning range, stock and capacity around those moments decides a large share of the year.</p>
          </div>
          <div className="fol-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="fol-timeline-item">
                <h4 className="fol-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right fol-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="fol-ops-grid">
            {campaignCards.map((c) => (
              <article className="fol-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="fol-closing">Christmas on Folksy is won in September — stock made, photographs done, last-order dates published. Treating December as the start of the season is the classic maker mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft fol-page">
        <div className="container">
          <div className="fol-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Folksy growth process</h2>
            <p className="lead">Six steps. Handmade eligibility, catalogue depth and making capacity gate everything else, so nothing else can start until products are eligible, compliant and shoppable.</p>
          </div>
          <div className="fol-steps-grid">
            {steps.map((st) => (
              <article className="fol-step-card" key={st.num}>
                <p className="fol-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="fol-closing">Promoting a thin catalogue harder is the most common wasted effort here. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section fol-page">
        <div className="container">
          <div className="fol-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Folksy services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most brands need two of these, not eight.</p>
          </div>
          <div className="fol-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`fol-compare-row${i % 2 === 1 ? " fol-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft fol-page">
        <div className="container">
          <div className="fol-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Folksy</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="fol-why-grid">
            {whyUs.map((w) => (
              <article className="fol-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section fol-page">
        <div className="container">
          <div className="fol-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Folksy results &amp; case studies</h2>
            <p className="lead">Three illustrative engagement patterns for ceramics, jewellery, textiles, prints, stationery and handmade gifts in the United Kingdom — directional outcomes, not guaranteed results. Full write-ups on the case studies page.</p>
          </div>
          <div className="fol-case-grid">
            {cases.map((c) => (
              <article className="fol-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="fol-case-sub">{c.sub}</p>
                <Image className="fol-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="fol-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="fol-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="fol-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="fol-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="fol-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="fol-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="fol-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row fol-case-btns">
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
      <section className="section fol-page">
        <div className="container">
          <div className="fol-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Folksy FAQs</h2>
            <p className="lead">Eight questions that come up in most Folksy conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section fol-page final-cta-blue fol-cta">
        <div className="container">
          <h2>Find out what your handmade work could do on Folksy</h2>
          <p className="lead">Book a Folksy audit. We will check eligibility, shop story, listings, photography, pricing against making time and dispatch, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row fol-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Folksy audit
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

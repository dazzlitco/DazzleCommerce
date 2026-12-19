import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "BAUHAUS Seller Management Agency | DIY Germany & Europe",
  description: "BAUHAUS seller management for DIY and home-improvement brands in Germany and Europe: curated partner readiness, German catalogue data, safety standards, bulky delivery and seasonal campaigns.",
  alternates: { canonical: "https://dazzlecommerce.com/bauhaus-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/bauhaus-seller-management/",
    siteName: "Dazzle Commerce",
    title: "BAUHAUS Seller Management Agency | DIY Germany & Europe",
    description: "BAUHAUS seller management for DIY and home-improvement brands in Germany and Europe: curated partner readiness, German catalogue data, safety standards, bulky delivery and seasonal campaigns.",
  },
  twitter: {
    card: "summary_large_image",
    title: "BAUHAUS Seller Management Agency | DIY Germany & Europe",
    description: "BAUHAUS seller management for DIY and home-improvement brands in Germany and Europe: curated partner readiness, German catalogue data, safety standards, bulky delivery and seasonal campaigns.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};


const faqs: Faq[] = [
  {
    "q": "Can anyone sell through BAUHAUS?",
    "a": "No. BAUHAUS curates its DIY assortment and partner arrangements differ by country and category, so the current route and terms have to be verified before any plan is built. We prepare the range and compliance case properly, but acceptance, timing and assortment decisions are BAUHAUS's and never guaranteed."
  },
  {
    "q": "Is Germany the same operation as other BAUHAUS countries?",
    "a": "Treat each country separately. Language, VAT, consumer and labelling rules, delivery networks, packaging EPR and range decisions differ. A German catalogue is a useful starting point for Austria or Switzerland, not an automatic approval or a copy-paste launch."
  },
  {
    "q": "What compliance matters most for DIY products?",
    "a": "It depends on the line: CE and EN standards, electrical safety, REACH and chemical labelling for paints and treatments, energy labels, timber claims, German instructions and warnings, plus GPSR, packaging EPR and WEEE or battery duties where relevant. Evidence should exist before application, not after a listing is questioned."
  },
  {
    "q": "Who delivers bulky BAUHAUS orders?",
    "a": "Plan from your agreed partner terms rather than assuming a marketplace warehouse. Sheds, worktops, sanitaryware and garden furniture need honest lead times, a clear kerbside or two-person definition, pallet-access questions and a damage process that does not strand a renovation."
  },
  {
    "q": "How do BAUHAUS partner fees work?",
    "a": "Expect commercial terms that can include category-dependent commission or margin, plus freight, returns, warranty handling, content and any promotional investment. We do not quote a universal rate: terms are verified for your category, then modelled by delivery zone and basket."
  },
  {
    "q": "Do listings need to be in German?",
    "a": "For Germany, yes in practice — titles, attributes, instructions, warnings and service copy should be native German, with metric dimensions and the compound terms shoppers search. Other countries need their own language version, not a translated afterthought."
  },
  {
    "q": "Who owns the account and catalogue?",
    "a": "Your business does — the partner relationship, product data, ratings and history. We operate with granted access and document standards files, feeds and decisions for handover."
  },
  {
    "q": "Can you run BAUHAUS beside other German channels?",
    "a": "Yes, from one governed product-data set adapted for BAUHAUS, OTTO, Amazon.de, eBay.de and your own store, with pricing that respects specialist-retail and trade commitments."
  }
];
const heroStats = [
  {
    "icon": "fa-solid fa-screwdriver-wrench",
    "value": "Curated",
    "label": "Partner terms verified"
  },
  {
    "icon": "fa-solid fa-house",
    "value": "DIY first",
    "label": "Project-led shoppers"
  },
  {
    "icon": "fa-solid fa-map-location-dot",
    "value": "DE & Europe",
    "label": "Country by country"
  },
  {
    "icon": "fa-solid fa-truck-ramp-box",
    "value": "Bulky-ready",
    "label": "Pallet delivery planned"
  }
];
const heroChecks = [
  "Honest route first: BAUHAUS curates its assortment and partner terms must be verified for your country and category — acceptance is never guaranteed",
  "German catalogue built for the job: dimensions in metric, materials, compatibility, standards, energy and safety information before marketing adjectives",
  "Pallet, two-person and kerbside delivery, damage handling, VAT, packaging EPR and GPSR duties modelled before a price is published"
];
type ProblemCard = { icon: string; title: string; body: string };
const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "No curated-range case",
    "body": "Sending a full export catalogue instead of showing which gap in the BAUHAUS DIY range your lines fill, in which country."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "Partner terms assumed",
    "body": "Building a business case on another marketplace's commission and fulfilment model before BAUHAUS terms are verified."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Standards file incomplete",
    "body": "CE, EN, REACH or energy-label evidence missing when category or compliance teams ask for it."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "English data machine-translated",
    "body": "German titles that miss compound search terms, metric conventions and the words renovators use for fittings."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Dimensions shoppers must guess",
    "body": "No overall, internal, cut-out or packed measurements on bathroom, storage, flooring or garden lines."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Compatibility silence",
    "body": "Taps, hinges, batteries, blades and refills listed without thread, voltage, system or model fit."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Bulky freight underpriced",
    "body": "Pallet and two-person delivery priced on parcel assumptions, so large orders erase the margin."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Delivery scope confusion",
    "body": "Kerbside drop described in language customers read as room placement, assembly or installation."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "EPR and GPSR left late",
    "body": "Packaging registration, WEEE, batteries and an EU responsible person treated as paperwork for after launch."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Damage process undefined",
    "body": "No photo, spare-part or replacement route for tiles, sanitaryware, worktops and garden furniture."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "Seasonality missed",
    "body": "Terrace and garden stock arriving after spring demand, heating lines after the first cold spell."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Europe treated as one store",
    "body": "One German price, label, VAT treatment and delivery promise stretched across different BAUHAUS countries."
  }
];
type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };
const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "BAUHAUS Seller & Partner Management",
    "body": "Readiness, range planning and the trading rhythm in Germany and selected European markets, starting with curated partner approval, country terms and standards evidence.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Catalogue & Product Data",
    "body": "Titles, attributes, imagery and service information for tools, building materials, bathroom, kitchen, flooring, paint, garden, outdoor living, storage and lighting."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "BAUHAUS SEO & Discovery",
    "body": "Research built on German project, material, dimension and compatibility terms, including the compound words shoppers really type.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Campaigns & Promotions",
    "body": "Planned around seasonal project campaigns, category promotions and sponsored visibility where the current partner terms allow it, and judged on net margin rather than headline revenue.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Season & Peak Planning",
    "body": "Spring garden and terrace season, Easter and May renovation weekends, summer outdoor projects, autumn heating and insulation, and Christmas tool gifting — stock, content and capacity committed before demand arrives."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Photography & Creative",
    "body": "Imagery that survives comparison in front of home renovators, garden owners and trade-aware DIY customers.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Conversion & Basket Work",
    "body": "Clarity on delivery scope — kerbside, room of choice or assembly — lead time, pallet access and old-item removal, plus attachment that completes the purchase.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Channel Expansion",
    "body": "Sell-through, damage and returns by line, plus a route across OTTO, Amazon.de, eBay.de, specialist DIY retailers and your own German store.",
    "href": "/ecommerce-marketing/"
  }
];
type OpsCard = { icon: string; title: string; items: string[] };
const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Keyword and category research from German project, material, dimension and compatibility terms, including the compound words shoppers really type",
      "Competitor range, price and service analysis in your category",
      "Compliance mapping before data is written: CE and applicable EN standards, electrical and product safety, REACH and chemical labelling, energy labels where relevant, timber and materials claims, German instructions and warnings, GPSR responsible-person duties, packaging EPR and WEEE or battery registration where they apply"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Titles with brand, product and the size or specification home renovators, garden owners and trade-aware DIY customers filter by",
      "Complete detail on metric dimensions, materials, load and capacity limits, compatibility, standards, warranty and the fixings or consumables the job also needs",
      "Delivery scope — kerbside, room of choice or assembly — lead time, pallet access and old-item removal explained up front, not in a footnote",
      "Copy written for this platform and language, never copied from a supplier feed"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalogue Structure",
    "items": [
      "Variants grouped the way shoppers choose — size, colour, finish, pack or configuration",
      "Category placement matched to how BAUHAUS organises the range",
      "Imagery standards held across every variant, not only the hero line",
      "Core lines, seasonal heroes and clearance kept architecturally separate"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Sell-through by line, variant, size and price band",
      "Returns and damage reasons fed back into listing fixes",
      "End-of-season markdown and re-presentation on a calendar",
      "Documented update cycle, so data does not rot between campaigns"
    ]
  }
];
const operationsLists: string[][] = [
  [
    "Partner management — readiness file, range and brand presentation for BAUHAUS",
    "Catalogue maintenance and seasonal refreshes included",
    "Pricing and competitor monitoring across Germany and selected European markets"
  ],
  [
    "Customer service coordination within BAUHAUS response standards",
    "Operational monitoring — seller or partner fulfilment to the agreed service level, including palletised, kerbside and two-person delivery where the range needs it",
    "Returns, damage and root-cause tracking by product"
  ],
  [
    "Campaign and promotion maintenance",
    "Reporting on sell-through, returns and net margin",
    "Weekly optimisation queue, prioritised by revenue and rating risk"
  ]
];
const organicLists: string[][] = [
  [
    "Research from German project, material, dimension and compatibility terms, including the compound words shoppers really type",
    "Titles with product, size and material terms up front",
    "Attribute completeness, because filters are search"
  ],
  [
    "Category placement and variant structure done properly",
    "Imagery quality as a click-through factor in grids and apps",
    "Ratings and review volume as standing visibility inputs"
  ],
  [
    "Price position in Germany and selected European markets, delivery and service included",
    "Seasonal content refreshed ahead of peak, not during it",
    "Competitor tracking across adjacent channels"
  ]
];
const paidLists: string[][] = [
  [
    "Offer construction by margin, stock depth and size curve",
    "Visibility planned around seasonal project campaigns, category promotions and sponsored visibility where the current partner terms allow it",
    "Bundles that attach the accessories, care or matching pieces"
  ],
  [
    "Timing built around spring garden and terrace season, Easter and May renovation weekends, summer outdoor projects, autumn heating and insulation, and Christmas tool gifting",
    "Retail-grade creative and copy for every event",
    "Launch and campaign support separated from evergreen trading"
  ],
  [
    "Discount depth modelled against fees, VAT, freight, damage and returns",
    "Budget split across BAUHAUS and adjacent channels",
    "Promotion measured on net margin and stock cleared, not applause"
  ]
];
const healthLists: string[][] = [
  [
    "Ratings, reviews and customer-service monitoring",
    "Listing status — rejected, flagged or non-compliant products",
    "Dispatch, appointment and delivery performance tracking"
  ],
  [
    "Returns and damage tracking with cause analysis",
    "Stock, size-curve and sell-through monitoring",
    "Pricing monitoring across Germany and selected European markets competitors"
  ],
  [
    "Compliance maintenance: CE and applicable EN standards, electrical and product safety, REACH and chemical labelling, energy labels where relevant, timber and materials claims, German instructions and warnings, GPSR responsible-person duties, packaging EPR and WEEE or battery registration where they apply",
    "Peak, campaign and cut-off calendar awareness",
    "An exception list you can act on, not a data dump"
  ]
];
type CreativeTile = { img: string; alt: string; title: string };
const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/uk-ind-b2b.webp",
    "alt": "Forklift carrying wrapped pallets between warehouse racks",
    "title": "Pallet & bulky readiness"
  },
  {
    "img": "/images/ebay-tile-swatches.webp",
    "alt": "Fanned colour cards in green, blue, purple and red",
    "title": "Paint & colour accuracy"
  },
  {
    "img": "/images/fur-acquisition-2.webp",
    "alt": "Material samples in stone, mesh, houndstooth and red",
    "title": "Materials & finishes"
  },
  {
    "img": "/images/ecommerce-creative-content-kitchenary-product.webp",
    "alt": "White-tiled kitchen shelf with red utensils and cookware",
    "title": "Kitchen project context"
  },
  {
    "img": "/images/elc-hero.webp",
    "alt": "Wall shelves and hooks holding small home accessories",
    "title": "Storage & fittings"
  },
  {
    "img": "/images/aliexpress-tile-scale.webp",
    "alt": "Coiled measuring tape on a pink background",
    "title": "Dimension graphics"
  },
  {
    "img": "/images/b2b-capabilities.webp",
    "alt": "Stacked cardboard boxes, cartons and packing materials on pallets",
    "title": "Packaging & EPR"
  },
  {
    "img": "/images/fur-delivery.webp",
    "alt": "Boxed goods being unloaded from a delivery truck on a street",
    "title": "Bulky delivery clarity"
  }
];
const creativeLists: string[][] = [
  [
    "Hero imagery at believable scale for tools, building materials, bathroom, kitchen, flooring, paint, garden, outdoor living, storage and lighting",
    "Dimension, size and configuration graphics that prevent returns",
    "What's-included, pack-count and assembly or care visuals",
    "Lifestyle context for home renovators, garden owners and trade-aware DIY customers"
  ],
  [
    "Colour-accurate imagery across every variant",
    "Campaign creative for spring garden and autumn renovation",
    "Brand presentation held to BAUHAUS standard",
    "Short clips where movement, assembly or fit sells the line"
  ]
];
const journeyLabels = ["Intent","Discovery","Delivery check","Repeat purchase"];
type ConversionCard = { title: string; items: string[] };
const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Price against comparable ranges in Germany and selected European markets, service included",
      "Core lines beside seasonal or campaign heroes",
      "Promotion depth decided in advance, not panicked"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Imagery that survives grid and app comparison",
      "Clarity on metric dimensions, materials, load and capacity limits, compatibility, standards, warranty and the fixings or consumables the job also needs",
      "Availability and lead times kept honest in peak"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Ratings protected by responsive, local-language care",
      "Delivery scope — kerbside, room of choice or assembly — lead time, pallet access and old-item removal stated before purchase",
      "Returns made simple, visible and costed"
    ]
  },
  {
    "title": "Retention",
    "items": [
      "Seasonal ranges customers come back for",
      "Blades, filters, batteries, fixings, refills and the next room in the renovation",
      "Habit built on reliability, not only discounts"
    ]
  }
];
const campaignTimeline = ["Plan","Range & compliance","Catalogue ready","Season launch","Peak","Post-peak"];
const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "The BAUHAUS Calendar",
    "items": [
      "Spring garden and terrace season, Easter and May renovation weekends, summer outdoor projects, autumn heating and insulation, and Christmas tool gifting, planned ahead",
      "Ranges and quantities built around each moment",
      "Stock, carrier and service capacity booked against peak"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion Mechanics",
    "items": [
      "Offers with modelled net margin and substantiated reference prices",
      "Markdown cadence by line and size, not blanket cuts",
      "Channel price monitoring during every event"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Campaign Traffic",
    "items": [
      "Visibility scaled for the window that matters",
      "Imagery, data and titles refreshed before peak",
      "New lines introduced inside traffic, not after it"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "After the Peak",
    "items": [
      "Net margin after fees, VAT, freight, damage and returns",
      "Sell-through and leftover quality, honestly reviewed",
      "Learnings written into the next season or campaign"
    ]
  }
];
type Step = { num: string; title: string; body: string };
const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Readiness, curated partner approval, country terms and standards evidence, catalogue, pricing, imagery, fulfilment and returns in Germany and selected European markets. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Category, keyword and competitor research, plus a margin model with fees, VAT, freight, damage and returns inside it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan around spring garden and terrace season, Easter and May renovation weekends, summer outdoor projects, autumn heating and insulation, and Christmas tool gifting, with named owners and target metrics."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Fix data, imagery, compliance and service information before pushing promotions."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Campaigns and visibility timed to the windows shoppers actually buy in."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Ratings, delivery, damage and returns monitored weekly, then more categories, countries or channels."
  }
];
const fitRows = [
  {
    "goal": "Get ready and launch",
    "fit": "Readiness case and compliance file: CE and applicable EN standards, electrical and product safety, REACH and chemical labelling, energy labels where relevant, timber and materials claims, German instructions and warnings, GPSR responsible-person duties, packaging EPR and WEEE or battery registration where they apply."
  },
  {
    "goal": "Fix listings that do not convert",
    "fit": "Catalogue work on metric dimensions, materials, load and capacity limits, compatibility, standards, warranty and the fixings or consumables the job also needs, imagery and service clarity."
  },
  {
    "goal": "Improve discovery",
    "fit": "BAUHAUS search, category placement and attribute completeness."
  },
  {
    "goal": "Sell more at a healthy margin",
    "fit": "Data and presentation first, promotions second, discount last."
  },
  {
    "goal": "Win the season",
    "fit": "Stock, content and capacity planning for spring garden and autumn renovation."
  },
  {
    "goal": "Protect ratings",
    "fit": "Local-language care, honest lead times and delivery promises kept."
  },
  {
    "goal": "Clear aged or seasonal stock",
    "fit": "Markdown cadence, bundles and the right campaign or outlet route."
  },
  {
    "goal": "Expand beyond BAUHAUS",
    "fit": "One catalogue plan across BAUHAUS, OTTO, Amazon.de, eBay.de, specialist DIY retailers and your own German store."
  }
];
const whyUs = [
  {
    "icon": "fa-solid fa-basket-shopping",
    "title": "Shopper-Specific Work",
    "body": "We build for home renovators, garden owners and trade-aware DIY customers, not generic marketplace traffic."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About the Bar",
    "body": "Curated partner approval, country terms and standards evidence are real gates on BAUHAUS; we say so before you spend anything."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Catalogue Discipline",
    "body": "Product data, language and service information treated as conversion work, not admin."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "Ratings Protected",
    "body": "Delivery, damage and returns monitored weekly, because service decides standing."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Calendar Discipline",
    "body": "Spring garden and terrace season, Easter and May renovation weekends, summer outdoor projects, autumn heating and insulation, and Christmas tool gifting planned well ahead."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Decisions",
    "body": "Sell-through, size curves, damage and returns reasons drive the queue."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Net margin after fees, VAT, freight and returns — less flattering, more useful."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "BAUHAUS alongside OTTO, Amazon.de, eBay.de, specialist DIY retailers and your own German store, with pricing kept in harmony."
  }
];
type CaseStudy = { name: string; href?: string; sub: string; img: string; alt: string; gallery: string; challenge: string; services: string; strategy: string; result: string; metrics: { value: string; label: string }[] };
const cases: CaseStudy[] = [
  {
    "name": "Bathroom and fittings brand",
    "sub": "BAUHAUS — bathroom & renovation",
    "img": "/images/aus-ind-home.webp",
    "alt": "Bright living room with a grey sofa and large garden windows",
    "gallery": "Renovation range rebuild",
    "challenge": "Good products with English data, no thread or cut-out dimensions and standards evidence scattered across suppliers.",
    "services": "Partner readiness, German catalogue and compliance file.",
    "strategy": "Rebuild attributes around fit, metric dimensions and EN evidence, with seals, fixings and accessories attached.",
    "result": "A credible curated-range case and fewer pre-purchase questions.",
    "metrics": [
      {
        "value": "Clearer",
        "label": "Fit data"
      },
      {
        "value": "Fewer",
        "label": "Returns"
      },
      {
        "value": "Earlier",
        "label": "Peak readiness"
      }
    ]
  },
  {
    "name": "Kitchen and worktop seller",
    "sub": "BAUHAUS — kitchen projects",
    "img": "/images/ecommerce-creative-content-kitchenary.webp",
    "alt": "Black pans and saucepans arranged on a pale worktop",
    "gallery": "Bulky delivery reset",
    "challenge": "National delivery on large, damage-prone lines was priced like parcels and kerbside scope was never explained.",
    "services": "Pricing, fulfilment and promotions.",
    "strategy": "Delivery-zone margin model, two-person options where viable, damage photos and replacement-part process.",
    "result": "Profitable large orders instead of volume at a loss.",
    "metrics": [
      {
        "value": "Healthier",
        "label": "Net margin"
      },
      {
        "value": "Clearer",
        "label": "Lead times"
      },
      {
        "value": "Steadier",
        "label": "Ratings"
      }
    ]
  },
  {
    "name": "Garden and storage range",
    "sub": "BAUHAUS — garden & outdoor",
    "img": "/images/international-ecommerce-expansion-area-warehouse.webp",
    "alt": "Warehouse worker in a high-vis vest picking from tall shelving",
    "gallery": "Spring season planning",
    "challenge": "Terrace and storage stock was committed after spring began, with no capacity or assembly detail online.",
    "services": "Seasonal planning, imagery and operations.",
    "strategy": "Stock and carrier capacity booked a season ahead, load limits and assembly time on every listing.",
    "result": "Stronger spring sell-through with fewer unsuitable purchases.",
    "metrics": [
      {
        "value": "Higher",
        "label": "Conversion"
      },
      {
        "value": "Larger",
        "label": "Project basket"
      },
      {
        "value": "Fewer",
        "label": "Fit returns"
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
    <div className="bau-card-head">
      <span className="bau-tile bau-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="bau-list-card">
      <div className="bau-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function BauhausSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero bau-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">BAUHAUS Seller Management</Pill>
              <h1>BAUHAUS Seller Management for DIY and Home-Improvement Brands</h1>
              <p className="lead">BAUHAUS shoppers come with a room to renovate, a garden to rebuild or a fitting that has to match first time — and they compare your line against a specialist DIY range, not a general marketplace. Online and partner assortment in Germany and other European markets is curated, terms vary by country and category, and nothing should be assumed from another retailer's programme. We verify the current partner route first, then build German product data, standards evidence and bulky delivery around the project the customer is actually trying to finish.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row bau-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a BAUHAUS audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="bau-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/international-ecommerce-expansion-marketplace-eu-warehouse.webp"
                  alt="Long aisle of tall racking and boxed stock in a European warehouse"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="bau-hero-stats">
                {heroStats.map((s) => (
                  <div className="bau-hero-stat" key={s.label}>
                    <span className="bau-hero-stat-icon">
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
      <section className="section bau-page">
        <div className="container">
          <div className="bau-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>BAUHAUS seller challenges we solve</h2>
            <p className="lead">On BAUHAUS, curated partner approval, country terms and standards evidence come before price. These are the twelve faults that most often stall a range in Germany and selected European markets — most of them visible in the data, the service promise or the stock plan long before a shopper complains.</p>
          </div>
          <div className="bau-prob-grid">
            {problems.map((pr) => (
              <article className="bau-prob-card" key={pr.title}>
                <span className="bau-tile bau-tile-orange bau-tile-lg">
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
      <section className="section section-soft bau-page">
        <div className="container">
          <div className="bau-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our BAUHAUS services</h2>
            <p className="lead">Eight services covering the whole BAUHAUS operation for tools, building materials, bathroom, kitchen, flooring, paint, garden, outdoor living, storage and lighting. Readiness, language, catalogue depth and fulfilment gate everything else, so that is where we start.</p>
          </div>
          <div className="bau-services-grid">
            {services.map((sv) => (
              <article className="bau-service-card" key={sv.num}>
                <p className="bau-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="bau-closing">Selling elsewhere in Germany and selected European markets too? See <Link href="/platforms/">all platforms we support</Link> for the wider picture.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft bau-page">
        <div className="container">
          <div className="bau-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>BAUHAUS account &amp; partner management</h2>
            <p className="lead">The unglamorous daily work: availability, appointments, damage, returns and local-language service. In this category, reliability is a ranking factor and a margin line at once.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="bau-closing">The same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to BAUHAUS and its service standards.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section bau-page">
        <div className="container">
          <div className="bau-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalogue optimisation</h2>
            <p className="lead">Catalogue work is front-loaded here, because BAUHAUS standards and comparison with established ranges judge the listing before home renovators, garden owners and trade-aware DIY customers do.</p>
          </div>
          <div className="bau-ops-grid">
            {catalogCards.map((c) => (
              <article className="bau-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="bau-closing">On many ranges we review, most listings never explain delivery scope — kerbside, room of choice or assembly — lead time, pallet access and old-item removal. Fixing that is usually free conversion and fewer complaints.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft bau-page">
        <div className="container">
          <div className="bau-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>BAUHAUS search &amp; organic visibility</h2>
            <p className="lead">Discovery on BAUHAUS mixes search, category filters, campaigns and seasonal moments. Keywords alone address one of four; attributes, imagery and ratings do the rest.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="bau-closing">Platform search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  bau-page">
        <div className="container">
          <div className="bau-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>BAUHAUS campaigns &amp; paid growth</h2>
            <p className="lead">Paid and promotional levers centre on seasonal project campaigns, category promotions and sponsored visibility where the current partner terms allow it. Timing them to spring garden and autumn renovation matters more than spending harder in a quiet week.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="bau-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft bau-page">
        <div className="container">
          <div className="bau-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">Presentation is the storefront when your line sits beside established BAUHAUS ranges. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="bau-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="bau-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="bau-bullets-card">
            <div className="bau-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="bau-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section bau-page bau-navy">
        <div className="container">
          <div className="bau-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; performance optimisation</h2>
            <p className="lead">You do not control checkout, so optimisation means everything upstream — and on BAUHAUS, service clarity, price and trust do much of the selling.</p>
          </div>
          <div className="bau-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="bau-journey-item">
                <h4 className="bau-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right bau-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="bau-conv-grid">
            {conversionCards.map((c) => (
              <article className="bau-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list bau-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="bau-closing bau-closing-navy">A brand that only trades on discounts quietly trains shoppers to wait. Building reliable, full-price visibility with home renovators, garden owners and trade-aware DIY customers is often worth more than deeper cuts.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  bau-page">
        <div className="container">
          <div className="bau-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Operations &amp; seller performance</h2>
            <p className="lead">The monitoring layer. Ratings, delivery performance, damage and returns outcomes affect buyer trust and partner standing directly.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section bau-page">
        <div className="container">
          <div className="bau-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; seasonal peaks</h2>
            <p className="lead">The calendar concentrates around spring garden and terrace season, Easter and May renovation weekends, summer outdoor projects, autumn heating and insulation, and Christmas tool gifting. Planning range, quantities and capacity around those windows decides a large share of the year.</p>
          </div>
          <div className="bau-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="bau-timeline-item">
                <h4 className="bau-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right bau-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="bau-ops-grid">
            {campaignCards.map((c) => (
              <article className="bau-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="bau-closing">Peak moments are won on catalogue, stock and capacity preparation, not last-minute price cuts. Treating spring garden and autumn renovation as a normal week is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft bau-page">
        <div className="container">
          <div className="bau-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our BAUHAUS growth process</h2>
            <p className="lead">Six steps, with curated partner approval, country terms and standards evidence at the front, because nothing else can start until products are approved, compliant and shoppable in the right language.</p>
          </div>
          <div className="bau-steps-grid">
            {steps.map((st) => (
              <article className="bau-step-card" key={st.num}>
                <p className="bau-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="bau-closing">Promoting a thin or untranslated catalogue harder is the most common wasted effort here. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section bau-page">
        <div className="container">
          <div className="bau-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>BAUHAUS services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most brands need two of these rows, not eight.</p>
          </div>
          <div className="bau-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`bau-compare-row${i % 2 === 1 ? " bau-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft bau-page">
        <div className="container">
          <div className="bau-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for BAUHAUS</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="bau-why-grid">
            {whyUs.map((w) => (
              <article className="bau-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section bau-page">
        <div className="container">
          <div className="bau-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>BAUHAUS results &amp; case studies</h2>
            <p className="lead">Three illustrative engagement patterns for tools, building materials, bathroom, kitchen, flooring, paint, garden, outdoor living, storage and lighting in Germany and selected European markets — directional outcomes, not guaranteed results. Full write-ups on the case studies page.</p>
          </div>
          <div className="bau-case-grid">
            {cases.map((c) => (
              <article className="bau-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="bau-case-sub">{c.sub}</p>
                <Image className="bau-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="bau-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="bau-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="bau-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="bau-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="bau-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="bau-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="bau-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row bau-case-btns">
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
      <section className="section bau-page">
        <div className="container">
          <div className="bau-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>BAUHAUS FAQs</h2>
            <p className="lead">Eight questions that come up in most BAUHAUS conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section bau-page final-cta-blue bau-cta">
        <div className="container">
          <h2>Find out what your brand could do on BAUHAUS</h2>
          <p className="lead">Book a BAUHAUS audit. We will review readiness, range fit, catalogue and language, pricing, imagery, fulfilment, damage and returns, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row bau-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a BAUHAUS audit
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

import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "limango Seller Management Agency | OTTO Group Off-Price Germany",
  description: "limango seller management in Germany: OTTO Group off-price and family flash sales, campaign stock planning, brand authorisation, German catalogue data, sizing, returns and VAT.",
  alternates: { canonical: "https://dazzlecommerce.com/limango-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/limango-seller-management/",
    siteName: "Dazzle Commerce",
    title: "limango Seller Management Agency | OTTO Group Off-Price Germany",
    description: "limango seller management in Germany: OTTO Group off-price and family flash sales, campaign stock planning, brand authorisation, German catalogue data, sizing, returns and VAT.",
  },
  twitter: {
    card: "summary_large_image",
    title: "limango Seller Management Agency | OTTO Group Off-Price Germany",
    description: "limango seller management in Germany: OTTO Group off-price and family flash sales, campaign stock planning, brand authorisation, German catalogue data, sizing, returns and VAT.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};


const faqs: Faq[] = [
  {
    "q": "Is limango a normal marketplace?",
    "a": "No. limango, part of the OTTO Group, runs time-limited off-price campaigns aimed largely at families. Stock, discount, data and timing are agreed for a sale window, so success is planned before the campaign opens rather than optimised listing by listing afterwards."
  },
  {
    "q": "Can anyone sell branded stock on limango?",
    "a": "Expect brand authorisation and provenance to be checked. Off-price still needs documented rights to sell the lines in Germany, plus safety and labelling evidence. Campaign acceptance and placement are limango's decision and never guaranteed."
  },
  {
    "q": "How do limango fees and terms work?",
    "a": "Commercial terms are agreed by campaign and category and can sit alongside freight, fulfilment, returns and markdown on unsold stock. We do not quote a universal commission: we model the terms offered against your stock cost, size curve and expected returns."
  },
  {
    "q": "What stock works best in a flash sale?",
    "a": "Recognisable brands and family essentials with depth in core sizes, a substantiated reference price and a reason to buy now — back-to-school, winter outfitting, holidays. Broken size runs can work if they are priced and presented as what they are."
  },
  {
    "q": "What compliance matters in Germany?",
    "a": "GPSR and safety information, textile and care labelling, children's product and toy safety where applicable, German warnings and instructions, packaging EPR, WEEE or batteries for electrical lines, VAT, and price-indication rules for any was-price you show."
  },
  {
    "q": "Who handles delivery and returns?",
    "a": "The model agreed for the campaign, which is why dispatch windows, delivery estimates and the returns route belong in the plan before the sale. Fashion and kids' lines should assume meaningful returns, especially where sizing is uncertain."
  },
  {
    "q": "Who owns the stock and data?",
    "a": "Your business does — stock, product data, imagery and the commercial relationship. We work with granted access and document campaign terms, quantities and learnings for the next window."
  },
  {
    "q": "Can you run limango beside OTTO and Amazon.de?",
    "a": "Yes, with channel roles decided in advance: full-price and core range where it belongs, campaign and clearance stock on limango, and prices that do not quietly sabotage each other."
  }
];
const heroStats = [
  {
    "icon": "fa-solid fa-bolt",
    "value": "Flash sales",
    "label": "Time-limited campaigns"
  },
  {
    "icon": "fa-solid fa-people-roof",
    "value": "Families",
    "label": "Kids, fashion & home"
  },
  {
    "icon": "fa-solid fa-tags",
    "value": "Off-price",
    "label": "Authorised stock"
  },
  {
    "icon": "fa-solid fa-map-location-dot",
    "value": "Germany",
    "label": "OTTO Group"
  }
];
const heroChecks = [
  "Campaign model first: limango runs time-limited family sales — stock, price and window are planned together, and placement is never guaranteed",
  "Brand authorisation and provenance evidenced before a sale is pitched; off-price does not mean undocumented",
  "Sizing, returns, VAT, packaging EPR and GPSR duties in the margin model before discount depth is agreed"
];
type ProblemCard = { icon: string; title: string; body: string };
const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "Permanent-listing mindset",
    "body": "Planning limango like Amazon.de when the sale window, not search rank, decides the result."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "Unauthorised stock risk",
    "body": "Branded lines pitched without authorisation or provenance the OTTO Group can stand behind."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Stock depth guessed",
    "body": "Hero sizes gone in hours while fringe sizes remain, because quantities were never planned by size curve."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Discount without margin",
    "body": "Off-price depth agreed before fees, freight, returns and markdown on leftovers are counted."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Reference-price trouble",
    "body": "Was-prices that cannot be substantiated under German price-indication rules."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Kids' sizing confusion",
    "body": "Age, height and EU sizes mixed without guidance, so parents order two and return one."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Thin German data",
    "body": "Supplier English titles with no fabric, care, age or occasion terms families filter by."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Safety file missing",
    "body": "Toy, children's product or textile evidence unavailable when the campaign is being approved."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Returns unplanned",
    "body": "Fashion return rates treated as a surprise instead of a line in the campaign model."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Campaign stock late",
    "body": "Goods, imagery or data missing the window the whole sale was built around."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "Leftovers with no route",
    "body": "Unsold campaign stock with no outlet, bundle or next-window plan."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Channel price conflict",
    "body": "Flash-sale prices undercutting OTTO, wholesale or your own store without anyone deciding to."
  }
];
type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };
const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "limango Seller & Partner Management",
    "body": "Readiness, range planning and the trading rhythm in Germany, starting with campaign acceptance, brand authorisation and stock committed to a window.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Catalogue & Product Data",
    "body": "Titles, attributes, imagery and service information for children's and adult fashion, shoes, sport and outdoor, baby and kids' equipment, home, toys and seasonal family lines."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "limango SEO & Discovery",
    "body": "Research built on German brand, age, size, category and occasion terms parents use inside a short sale.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Campaigns & Promotions",
    "body": "Planned around the sale itself — placement, newsletter and app visibility agreed for the campaign window, and judged on net margin rather than headline revenue.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Season & Peak Planning",
    "body": "Back-to-school, autumn and winter kids' outfitting, Christmas gifting, January clearance, spring and summer holiday, and seasonal sport and outdoor sales — stock, content and capacity committed before demand arrives."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Photography & Creative",
    "body": "Imagery that survives comparison in front of German families shopping branded value in short sale windows.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Conversion & Basket Work",
    "body": "Clarity on campaign dispatch window, delivery estimate, returns route and refund timing, plus attachment that completes the purchase.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Channel Expansion",
    "body": "Sell-through, damage and returns by line, plus a route across OTTO, Amazon.de, eBay.de, other off-price and outlet channels and your own German store.",
    "href": "/ecommerce-marketing/"
  }
];
type OpsCard = { icon: string; title: string; items: string[] };
const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Keyword and category research from German brand, age, size, category and occasion terms parents use inside a short sale",
      "Competitor range, price and service analysis in your category",
      "Compliance mapping before data is written: brand authorisation and provenance, EU GPSR and product-safety information, textile and care labelling, children's product and toy safety where they apply, German instructions and warnings, packaging EPR and WEEE or battery duties for electrical lines"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Titles with brand, product and the size or specification German families shopping branded value in short sale windows filter by",
      "Complete detail on brand, size system and age guidance, fabric and care, colour accuracy, pack contents and the honest reference price",
      "Campaign dispatch window, delivery estimate, returns route and refund timing explained up front, not in a footnote",
      "Copy written for this platform and language, never copied from a supplier feed"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalogue Structure",
    "items": [
      "Variants grouped the way shoppers choose — size, colour, finish, pack or configuration",
      "Category placement matched to how limango organises the range",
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
    "Partner management — readiness file, range and brand presentation for limango",
    "Catalogue maintenance and seasonal refreshes included",
    "Pricing and competitor monitoring across Germany"
  ],
  [
    "Customer service coordination within limango response standards",
    "Operational monitoring — the campaign fulfilment model agreed for the sale — stock delivered or dispatched to the window, with returns handling defined before it opens",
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
    "Research from German brand, age, size, category and occasion terms parents use inside a short sale",
    "Titles with product, size and material terms up front",
    "Attribute completeness, because filters are search"
  ],
  [
    "Category placement and variant structure done properly",
    "Imagery quality as a click-through factor in grids and apps",
    "Ratings and review volume as standing visibility inputs"
  ],
  [
    "Price position in Germany, delivery and service included",
    "Seasonal content refreshed ahead of peak, not during it",
    "Competitor tracking across adjacent channels"
  ]
];
const paidLists: string[][] = [
  [
    "Offer construction by margin, stock depth and size curve",
    "Visibility planned around the sale itself — placement, newsletter and app visibility agreed for the campaign window",
    "Bundles that attach the accessories, care or matching pieces"
  ],
  [
    "Timing built around back-to-school, autumn and winter kids' outfitting, Christmas gifting, January clearance, spring and summer holiday, and seasonal sport and outdoor sales",
    "Retail-grade creative and copy for every event",
    "Launch and campaign support separated from evergreen trading"
  ],
  [
    "Discount depth modelled against fees, VAT, freight, damage and returns",
    "Budget split across limango and adjacent channels",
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
    "Pricing monitoring across Germany competitors"
  ],
  [
    "Compliance maintenance: brand authorisation and provenance, EU GPSR and product-safety information, textile and care labelling, children's product and toy safety where they apply, German instructions and warnings, packaging EPR and WEEE or battery duties for electrical lines",
    "Peak, campaign and cut-off calendar awareness",
    "An exception list you can act on, not a data dump"
  ]
];
type CreativeTile = { img: string; alt: string; title: string };
const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/fsh-merchandising.webp",
    "alt": "Flat lay of a shirt, wallet, glasses, watch and shoe",
    "title": "Campaign flat lays"
  },
  {
    "img": "/images/fsh-returns.webp",
    "alt": "Folded neutral clothes packed in an open cardboard box",
    "title": "Returns readiness"
  },
  {
    "img": "/images/fsh-insight-seo.webp",
    "alt": "Teal jumper, sunglasses, cap and trainers on pink",
    "title": "Off-price creative"
  },
  {
    "img": "/images/fsh-insight-conversion.webp",
    "alt": "Trainers, wallet, sunglasses and watch on dark grey",
    "title": "Size & detail shots"
  },
  {
    "img": "/images/fsh-insight-retention.webp",
    "alt": "Hand holding a phone showing a clothing shopping grid",
    "title": "App-first sales"
  },
  {
    "img": "/images/can-ind-fashion.webp",
    "alt": "Clothing rails of patterned dresses in a warm store",
    "title": "Family fashion range"
  },
  {
    "img": "/images/cs-lum-client.webp",
    "alt": "Pale dresses hanging on a rail by bright windows",
    "title": "Seasonal collections"
  },
  {
    "img": "/images/b2b-insight-demand.webp",
    "alt": "Rows of empty cardboard compartments for sorted stock",
    "title": "Campaign stock prep"
  }
];
const creativeLists: string[][] = [
  [
    "Hero imagery at believable scale for children's and adult fashion, shoes, sport and outdoor, baby and kids' equipment, home, toys and seasonal family lines",
    "Dimension, size and configuration graphics that prevent returns",
    "What's-included, pack-count and assembly or care visuals",
    "Lifestyle context for German families shopping branded value in short sale windows"
  ],
  [
    "Colour-accurate imagery across every variant",
    "Campaign creative for back-to-school and Christmas campaigns",
    "Brand presentation held to limango standard",
    "Short clips where movement, assembly or fit sells the line"
  ]
];
const journeyLabels = ["Intent","Discovery","Delivery check","Repeat purchase"];
type ConversionCard = { title: string; items: string[] };
const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Price against comparable ranges in Germany, service included",
      "Core lines beside seasonal or campaign heroes",
      "Promotion depth decided in advance, not panicked"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Imagery that survives grid and app comparison",
      "Clarity on brand, size system and age guidance, fabric and care, colour accuracy, pack contents and the honest reference price",
      "Availability and lead times kept honest in peak"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Ratings protected by responsive, local-language care",
      "Campaign dispatch window, delivery estimate, returns route and refund timing stated before purchase",
      "Returns made simple, visible and costed"
    ]
  },
  {
    "title": "Retention",
    "items": [
      "Seasonal ranges customers come back for",
      "The next size up, the sibling, and the next seasonal campaign",
      "Habit built on reliability, not only discounts"
    ]
  }
];
const campaignTimeline = ["Plan","Range & compliance","Catalogue ready","Season launch","Peak","Post-peak"];
const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "The limango Calendar",
    "items": [
      "Back-to-school, autumn and winter kids' outfitting, Christmas gifting, January clearance, spring and summer holiday, and seasonal sport and outdoor sales, planned ahead",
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
    "body": "Readiness, campaign acceptance, brand authorisation and stock committed to a window, catalogue, pricing, imagery, fulfilment and returns in Germany. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Category, keyword and competitor research, plus a margin model with fees, VAT, freight, damage and returns inside it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan around back-to-school, autumn and winter kids' outfitting, Christmas gifting, January clearance, spring and summer holiday, and seasonal sport and outdoor sales, with named owners and target metrics."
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
    "fit": "Readiness case and compliance file: brand authorisation and provenance, EU GPSR and product-safety information, textile and care labelling, children's product and toy safety where they apply, German instructions and warnings, packaging EPR and WEEE or battery duties for electrical lines."
  },
  {
    "goal": "Fix listings that do not convert",
    "fit": "Catalogue work on brand, size system and age guidance, fabric and care, colour accuracy, pack contents and the honest reference price, imagery and service clarity."
  },
  {
    "goal": "Improve discovery",
    "fit": "limango search, category placement and attribute completeness."
  },
  {
    "goal": "Sell more at a healthy margin",
    "fit": "Data and presentation first, promotions second, discount last."
  },
  {
    "goal": "Win the season",
    "fit": "Stock, content and capacity planning for back-to-school and Christmas campaigns."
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
    "goal": "Expand beyond limango",
    "fit": "One catalogue plan across limango, OTTO, Amazon.de, eBay.de, other off-price and outlet channels and your own German store."
  }
];
const whyUs = [
  {
    "icon": "fa-solid fa-basket-shopping",
    "title": "Shopper-Specific Work",
    "body": "We build for German families shopping branded value in short sale windows, not generic marketplace traffic."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About the Bar",
    "body": "Campaign acceptance, brand authorisation and stock committed to a window are real gates on limango; we say so before you spend anything."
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
    "body": "Back-to-school, autumn and winter kids' outfitting, Christmas gifting, January clearance, spring and summer holiday, and seasonal sport and outdoor sales planned well ahead."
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
    "body": "limango alongside OTTO, Amazon.de, eBay.de, other off-price and outlet channels and your own German store, with pricing kept in harmony."
  }
];
type CaseStudy = { name: string; href?: string; sub: string; img: string; alt: string; gallery: string; challenge: string; services: string; strategy: string; result: string; metrics: { value: string; label: string }[] };
const cases: CaseStudy[] = [
  {
    "name": "Kids' fashion brand",
    "sub": "limango — children & family",
    "img": "/images/fsh-conversion.webp",
    "alt": "Two women looking at a phone together in a cafe",
    "gallery": "Back-to-school campaign",
    "challenge": "Core sizes sold out immediately while fringe sizes sat, and age sizing drove avoidable returns.",
    "services": "Campaign planning, sizing data and pricing.",
    "strategy": "Size-curve quantities, age and height guidance in German, discount set after returns were modelled.",
    "result": "A cleaner sell-through in the window.",
    "metrics": [
      {
        "value": "Higher",
        "label": "Sell-through"
      },
      {
        "value": "Fewer",
        "label": "Size returns"
      },
      {
        "value": "Clearer",
        "label": "Sizing"
      }
    ]
  },
  {
    "name": "Sport and outdoor seller",
    "sub": "limango — sport & seasonal",
    "img": "/images/fsh-acquisition.webp",
    "alt": "Woman sitting by a camera on a tripod in a living room",
    "gallery": "Seasonal stock clearance",
    "challenge": "End-of-season branded stock with no authorisation file and was-prices nobody could evidence.",
    "services": "Authorisation, compliance and campaign creative.",
    "strategy": "Document provenance and reference prices, build app-first imagery, commit stock to the right window.",
    "result": "Stock cleared without a compliance scramble.",
    "metrics": [
      {
        "value": "Healthier",
        "label": "Recovery"
      },
      {
        "value": "Fewer",
        "label": "Listing flags"
      },
      {
        "value": "Earlier",
        "label": "Campaign readiness"
      }
    ]
  },
  {
    "name": "Home and family range",
    "sub": "limango — home & kids",
    "img": "/images/uk-ind-fashion.webp",
    "alt": "Clothing rails and shelving in an industrial-style store",
    "gallery": "Leftover route planning",
    "challenge": "Every campaign ended with orphans and no plan, so margin leaked into storage.",
    "services": "Range, bundles and channel strategy.",
    "strategy": "Bundle logic, next-window and outlet routes agreed up front, channel prices kept in harmony.",
    "result": "Leftovers became a plan, not a warehouse problem.",
    "metrics": [
      {
        "value": "Larger",
        "label": "Basket size"
      },
      {
        "value": "Steadier",
        "label": "Margin"
      },
      {
        "value": "Fewer",
        "label": "Aged lines"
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
    <div className="lim-card-head">
      <span className="lim-tile lim-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="lim-list-card">
      <div className="lim-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function LimangoSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero lim-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">limango Seller Management</Pill>
              <h1>limango Seller Management for Off-Price and Family Brands</h1>
              <p className="lead">limango, part of the OTTO Group, sells the campaign, not the endless aisle: time-limited off-price sales for families — children's and adult fashion, shoes, sport, home and seasonal lines — where stock, discount and timing are agreed before the sale opens. That rewards brands with authorised stock to move and punishes anyone who treats it like a permanent marketplace listing. We plan campaign quantities, German product data, sizing and returns so a flash sale clears stock at a margin you chose, not one you discover afterwards.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row lim-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a limango audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="lim-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/fsh-hero.webp"
                  alt="Clothing store with colourful rails and fashion sketches on the wall"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="lim-hero-stats">
                {heroStats.map((s) => (
                  <div className="lim-hero-stat" key={s.label}>
                    <span className="lim-hero-stat-icon">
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
      <section className="section lim-page">
        <div className="container">
          <div className="lim-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>limango seller challenges we solve</h2>
            <p className="lead">On limango, campaign acceptance, brand authorisation and stock committed to a window come before price. These are the twelve faults that most often stall a range in Germany — most of them visible in the data, the service promise or the stock plan long before a shopper complains.</p>
          </div>
          <div className="lim-prob-grid">
            {problems.map((pr) => (
              <article className="lim-prob-card" key={pr.title}>
                <span className="lim-tile lim-tile-orange lim-tile-lg">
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
      <section className="section section-soft lim-page">
        <div className="container">
          <div className="lim-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our limango services</h2>
            <p className="lead">Eight services covering the whole limango operation for children's and adult fashion, shoes, sport and outdoor, baby and kids' equipment, home, toys and seasonal family lines. Readiness, language, catalogue depth and fulfilment gate everything else, so that is where we start.</p>
          </div>
          <div className="lim-services-grid">
            {services.map((sv) => (
              <article className="lim-service-card" key={sv.num}>
                <p className="lim-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="lim-closing">Selling elsewhere in Germany too? See <Link href="/platforms/">all platforms we support</Link> for the wider picture.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft lim-page">
        <div className="container">
          <div className="lim-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>limango account &amp; partner management</h2>
            <p className="lead">The unglamorous daily work: availability, appointments, damage, returns and local-language service. In this category, reliability is a ranking factor and a margin line at once.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="lim-closing">The same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to limango and its service standards.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section lim-page">
        <div className="container">
          <div className="lim-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalogue optimisation</h2>
            <p className="lead">Catalogue work is front-loaded here, because limango standards and comparison with established ranges judge the listing before German families shopping branded value in short sale windows do.</p>
          </div>
          <div className="lim-ops-grid">
            {catalogCards.map((c) => (
              <article className="lim-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="lim-closing">On many ranges we review, most listings never explain campaign dispatch window, delivery estimate, returns route and refund timing. Fixing that is usually free conversion and fewer complaints.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft lim-page">
        <div className="container">
          <div className="lim-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>limango search &amp; organic visibility</h2>
            <p className="lead">Discovery on limango mixes search, category filters, campaigns and seasonal moments. Keywords alone address one of four; attributes, imagery and ratings do the rest.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="lim-closing">Platform search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  lim-page">
        <div className="container">
          <div className="lim-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>limango campaigns &amp; paid growth</h2>
            <p className="lead">Paid and promotional levers centre on the sale itself — placement, newsletter and app visibility agreed for the campaign window. Timing them to back-to-school and Christmas campaigns matters more than spending harder in a quiet week.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="lim-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft lim-page">
        <div className="container">
          <div className="lim-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">Presentation is the storefront when your line sits beside established limango ranges. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="lim-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="lim-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="lim-bullets-card">
            <div className="lim-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="lim-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section lim-page lim-navy">
        <div className="container">
          <div className="lim-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; performance optimisation</h2>
            <p className="lead">You do not control checkout, so optimisation means everything upstream — and on limango, service clarity, price and trust do much of the selling.</p>
          </div>
          <div className="lim-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="lim-journey-item">
                <h4 className="lim-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right lim-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="lim-conv-grid">
            {conversionCards.map((c) => (
              <article className="lim-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list lim-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="lim-closing lim-closing-navy">A brand that only trades on discounts quietly trains shoppers to wait. Building reliable, full-price visibility with German families shopping branded value in short sale windows is often worth more than deeper cuts.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  lim-page">
        <div className="container">
          <div className="lim-head">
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
      <section className="section lim-page">
        <div className="container">
          <div className="lim-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; seasonal peaks</h2>
            <p className="lead">The calendar concentrates around back-to-school, autumn and winter kids' outfitting, Christmas gifting, January clearance, spring and summer holiday, and seasonal sport and outdoor sales. Planning range, quantities and capacity around those windows decides a large share of the year.</p>
          </div>
          <div className="lim-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="lim-timeline-item">
                <h4 className="lim-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right lim-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="lim-ops-grid">
            {campaignCards.map((c) => (
              <article className="lim-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="lim-closing">Peak moments are won on catalogue, stock and capacity preparation, not last-minute price cuts. Treating back-to-school and Christmas campaigns as a normal week is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft lim-page">
        <div className="container">
          <div className="lim-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our limango growth process</h2>
            <p className="lead">Six steps, with campaign acceptance, brand authorisation and stock committed to a window at the front, because nothing else can start until products are approved, compliant and shoppable in the right language.</p>
          </div>
          <div className="lim-steps-grid">
            {steps.map((st) => (
              <article className="lim-step-card" key={st.num}>
                <p className="lim-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="lim-closing">Promoting a thin or untranslated catalogue harder is the most common wasted effort here. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section lim-page">
        <div className="container">
          <div className="lim-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>limango services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most brands need two of these rows, not eight.</p>
          </div>
          <div className="lim-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`lim-compare-row${i % 2 === 1 ? " lim-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft lim-page">
        <div className="container">
          <div className="lim-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for limango</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="lim-why-grid">
            {whyUs.map((w) => (
              <article className="lim-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section lim-page">
        <div className="container">
          <div className="lim-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>limango results &amp; case studies</h2>
            <p className="lead">Three illustrative engagement patterns for children's and adult fashion, shoes, sport and outdoor, baby and kids' equipment, home, toys and seasonal family lines in Germany — directional outcomes, not guaranteed results. Full write-ups on the case studies page.</p>
          </div>
          <div className="lim-case-grid">
            {cases.map((c) => (
              <article className="lim-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="lim-case-sub">{c.sub}</p>
                <Image className="lim-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="lim-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="lim-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="lim-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="lim-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="lim-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="lim-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="lim-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row lim-case-btns">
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
      <section className="section lim-page">
        <div className="container">
          <div className="lim-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>limango FAQs</h2>
            <p className="lead">Eight questions that come up in most limango conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section lim-page final-cta-blue lim-cta">
        <div className="container">
          <h2>Find out what your brand could do on limango</h2>
          <p className="lead">Book a limango audit. We will review readiness, range fit, catalogue and language, pricing, imagery, fulfilment, damage and returns, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row lim-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a limango audit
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

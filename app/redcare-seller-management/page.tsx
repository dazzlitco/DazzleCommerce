import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Redcare Pharmacy Seller Management | SHOP APOTHEKE Marketplace Europe",
  description: "Redcare Pharmacy and SHOP APOTHEKE seller management: eligible health, beauty and personal-care ranges, pharmacy regulation, health claims, VAT, EPR and cold chain in Europe.",
  alternates: { canonical: "https://dazzlecommerce.com/redcare-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/redcare-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Redcare Pharmacy Seller Management | SHOP APOTHEKE Marketplace Europe",
    description: "Redcare Pharmacy and SHOP APOTHEKE seller management: eligible health, beauty and personal-care ranges, pharmacy regulation, health claims, VAT, EPR and cold chain in Europe.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Redcare Pharmacy Seller Management | SHOP APOTHEKE Marketplace Europe",
    description: "Redcare Pharmacy and SHOP APOTHEKE seller management: eligible health, beauty and personal-care ranges, pharmacy regulation, health claims, VAT, EPR and cold chain in Europe.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Can we sell medicines through the Redcare marketplace?",
    "a": "Assume not. Prescription medicines, and generally pharmacy-only lines, are governed by pharmacy law, licensing and country rules and belong to the licensed pharmacy operation rather than open third-party selling. Partner opportunities are typically eligible non-prescription health, beauty, personal-care and wellness ranges, and eligibility must be verified per category and country."
  },
  {
    "q": "What about over-the-counter products?",
    "a": "OTC status, advertising and distance-selling rules differ by country and product, and a line that is freely sold in one market may be pharmacy-only in another. We check classification before any catalogue work and take local regulatory advice where the answer is not clear."
  },
  {
    "q": "Which health claims may we make?",
    "a": "Only authorised claims, in authorised wording, for the actual formulation and dose — for supplements, cosmetics and foods alike. Testimonials and before-and-after imagery do not make an unlawful claim lawful."
  },
  {
    "q": "Is acceptance guaranteed if our products are compliant?",
    "a": "No. Compliance is the entry ticket, not the decision. Range fit, documentation, pricing, language, service levels and timing are Redcare's call, and we will say plainly if another channel fits better."
  },
  {
    "q": "How do fees generally work?",
    "a": "Typically category-dependent commission or commercial terms, plus freight, returns restrictions, expiry write-offs and promotional investment. Short-dated stock belongs in the margin model from day one."
  },
  {
    "q": "What about cold chain, expiry and batches?",
    "a": "Temperature-sensitive lines need validated packaging and carriers, summer and winter alike. Batch and expiry traceability, first-expiry-first-out picking and a recall route should exist before launch, not after an incident."
  },
  {
    "q": "Which languages and labels do we need?",
    "a": "The language of the market you sell into — German for Germany, and local requirements elsewhere — covering ingredients, warnings, directions and responsible-person details. A translated listing does not cure a non-compliant pack."
  },
  {
    "q": "Can you run Amazon and pharmacy channels alongside?",
    "a": "Yes, from one governed, claims-checked catalogue adapted per channel and country, so a claim removed in one place does not survive in another."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-prescription-bottle-medical",
    "value": "Pharmacy first",
    "label": "Trust is the storefront"
  },
  {
    "icon": "fa-solid fa-shield-halved",
    "value": "Regulated",
    "label": "Eligibility before listings"
  },
  {
    "icon": "fa-solid fa-leaf",
    "value": "Health & beauty",
    "label": "Eligible partner ranges"
  },
  {
    "icon": "fa-solid fa-earth-europe",
    "value": "Europe",
    "label": "Country rules, country copy"
  }
];

const heroChecks = [
  "The line that matters most: medicines are not open marketplace goods — prescription and pharmacy-only products sit under pharmacy law and the retailer's own licensed operation, so partner ranges are generally eligible health, beauty and personal-care lines, verified category by category",
  "Health claims, ingredients, warnings and pack copy checked against EU and national rules before a listing is written, not after it is flagged",
  "Acceptance is never guaranteed: eligibility, documentation, German and local-language labelling, VAT, EPR, GPSR and service levels decide whether a range trades at all"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "Medicines treated as marketplace stock",
    "body": "Rx or pharmacy-only lines pitched as if they were ordinary retail goods."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "OTC in one country, restricted in the next",
    "body": "Classification assumed from the home market and never rechecked."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Claims the formulation cannot carry",
    "body": "Immunity, sleep or skin promises beyond authorised wording and dose."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Warnings left on the pack",
    "body": "Allergens, pregnancy, age and interaction notes missing from the listing."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "English packs for German shoppers",
    "body": "Labelling, directions and responsible-person details not localised."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Expiry discovered by the customer",
    "body": "Short-dated vitamins shipped because nobody modelled shelf life."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Cold chain by hope",
    "body": "Heat-sensitive lines in ordinary parcels through a European summer."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Pack shots of last year's pack",
    "body": "Reformulated product, old imagery, confused repeat buyers."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Dose and pack-size confusion",
    "body": "Thirty versus ninety capsules, strength and unit price left unclear."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Medical advice in customer care",
    "body": "Service replies drifting into diagnosis instead of signposting a pharmacist."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "Seasonal stock after the season",
    "body": "Pollen and sun care arriving when the weather has moved on."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Returns of opened health goods",
    "body": "No hygiene, safety or resale policy for returned personal care."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Redcare Account & Eligibility Management",
    "body": "Category and country eligibility, documentation and the trading rhythm once a range is accepted.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Listing & Catalog Management",
    "body": "Ingredients, allergens, directions, warnings, pack sizes and imagery for skincare, supplements, personal care and wellness."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Redcare SEO & Discovery",
    "body": "Research built on routines, ingredients, skin type, pack size and lawful need states.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Promotions & Retail Media",
    "body": "Campaigns and sponsored visibility where eligible and lawful, modelled against net margin.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Seasonal Health Management",
    "body": "Cold season, pollen, sun and travel, winter skin and January routines planned with compliant copy."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Pack Photography & Creative",
    "body": "Legible, current pack imagery and routine content a pharmacy shopper can trust.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Conversion & Basket Optimization",
    "body": "Right pack, clear routine and sensible attachment without medical overreach.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Channel Expansion",
    "body": "Repeat rate and expiry exposure by line, plus a route across European pharmacies, marketplaces and your own store.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Keyword research from routines, ingredients, skin and hair type, age and pack size",
      "Competitor range and unit-price analysis in your category",
      "Regulatory mapping: classification, authorised claims, cosmetics or supplement rules, GPSR, EPR, VAT and local labelling"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Titles with brand, product, strength or size and pack count clear",
      "Full ingredients, allergens, directions, warnings and storage detail",
      "Who it is for, who should not use it, and when to ask a pharmacist",
      "Copy written per country and language, not machine-translated from a home-market pack"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalogue Structure",
    "items": [
      "Variants grouped by size, strength, shade or pack the way shoppers filter",
      "Category placement matched to pharmacy architecture",
      "Single packs, multipacks and routine sets kept distinct",
      "Seasonal lines separated from year-round routines"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Sell-through, repeat rate and expiry tracked by line and batch",
      "Returns and complaint reasons feeding listing fixes",
      "Claims and pack changes rolled out everywhere at once",
      "Continuous compliance review on a documented cycle"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Account management — eligibility file, range and brand presentation",
    "Catalogue, claims and pack-change maintenance included",
    "Pricing and unit-price monitoring across European competitors"
  ],
  [
    "Customer care coordination that signposts pharmacists rather than improvising advice",
    "Dispatch, temperature and expiry monitoring with clear service levels",
    "Returns handling under hygiene and safety rules, with root-cause tracking"
  ],
  [
    "Promotion and seasonal campaign maintenance",
    "Reporting on repeat rate, expiry write-offs and net margin",
    "Optimization queued weekly and prioritised by risk as well as revenue"
  ]
];

const organicLists: string[][] = [
  [
    "Search terms from routines, ingredients, need states and pack sizes",
    "Titles with product, strength and size up front, claims inside the rules",
    "Attribute completeness, which feeds pharmacy filters"
  ],
  [
    "Category placement and variant structure done properly",
    "Legible pack imagery as a click-through factor",
    "Ratings and review volume handled without unlawful incentives"
  ],
  [
    "Price and unit price against comparable ranges, delivery included",
    "Seasonal content refreshed ahead of pollen and cold season",
    "Competitor tracking across pharmacies and marketplaces"
  ]
];

const paidLists: string[][] = [
  [
    "Offer construction by margin, stock and expiry position",
    "Sponsored placements where eligible, tested by category",
    "Routine bundles that attach cleanser, care and refill sensibly"
  ],
  [
    "Timing built around cold season, pollen, sun and travel and January routines",
    "Compliant creative and copy for every event",
    "Launch support separated from repeat-purchase activity"
  ],
  [
    "Discount depth modelled against terms, VAT, freight and write-offs",
    "Budget split across Redcare and adjacent channels",
    "Promotion measured on net margin and repeat, not first orders"
  ]
];

const healthLists: string[][] = [
  [
    "Ratings, complaints and adverse-feedback monitoring with an escalation route",
    "Listing status — flagged claims, rejected packs or non-compliant lines",
    "Dispatch, tracking and temperature performance"
  ],
  [
    "Returns tracking under hygiene rules, with cause analysis",
    "Batch, expiry and short-dated stock monitoring",
    "Pricing monitoring across European pharmacies"
  ],
  [
    "Compliance maintenance: classification, claims, labelling, GPSR, EPR and VAT",
    "Seasonal health calendar awareness",
    "Operational reporting with an exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/bty-hero.webp",
    "alt": "White shelves of blue and white skincare tubes, pumps and dropper bottles",
    "title": "Skincare ranges"
  },
  {
    "img": "/images/hlt-hero.webp",
    "alt": "Amber and white supplement bottles in a row on a shelf",
    "title": "Vitamins & supplements"
  },
  {
    "img": "/images/uk-ind-health.webp",
    "alt": "Colour-labelled supplement jars lined up on a pale shelf",
    "title": "Pack and strength clarity"
  },
  {
    "img": "/images/ecommerce-seo-verdant-skincare.webp",
    "alt": "Dropper bottles and a cream jar among green leaves on stone",
    "title": "Ingredient stories"
  },
  {
    "img": "/images/hlt-education.webp",
    "alt": "Gloved hands pipetting liquid into test tubes in a laboratory",
    "title": "Evidence & formulation"
  },
  {
    "img": "/images/bty-merchandising.webp",
    "alt": "Skincare tube, orange jar, perfume and jade roller on striped cloth",
    "title": "Routines & sets"
  },
  {
    "img": "/images/daraz-tile-lifestyle.webp",
    "alt": "Two white pump bottles beside a brass tap and green leaves",
    "title": "Personal care"
  },
  {
    "img": "/images/uk-journey-deliver.webp",
    "alt": "A courier handing a parcel to a customer beside a white van",
    "title": "Delivery & cold chain"
  }
];

const creativeLists: string[][] = [
  [
    "Legible, current pack shots of every side that matters",
    "Ingredient, dose and pack-size graphics inside claims rules",
    "What's-in-the-box and routine-order visuals",
    "Lifestyle context for skincare, supplements and personal care"
  ],
  [
    "Colour-accurate imagery across shades and variants",
    "Pollen, sun-care and winter-skin campaign creative",
    "Brand presentation held to pharmacy standard",
    "Short usage clips that show application, not promises"
  ]
];

const journeyLabels = [
  "Need or routine",
  "Eligible product",
  "Label check",
  "Repeat purchase"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Price and unit price against comparable ranges, delivery included",
      "Single packs beside routine sets and multipacks",
      "Promotion depth planned around expiry, not panic"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Current pack imagery that survives comparison",
      "Strength, size and directions in plain sight",
      "In-date availability kept honest in peak"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Authorised claims and full warnings",
      "Who should not use it, stated before purchase",
      "A clear route to pharmacist advice"
    ]
  },
  {
    "title": "Retention",
    "items": [
      "Routines customers reorder monthly",
      "Refills, multipacks and seasonal additions",
      "Habit built on availability, not only discounts"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "Eligibility & claims",
  "Catalogue ready",
  "Season launch",
  "Peak",
  "Post-peak"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "European Health Calendar",
    "items": [
      "Cold season, pollen, sun and travel, back to school, winter skin and January routines",
      "Ranges built around lawful seasonal needs",
      "Stock, expiry and carrier capacity planned against peak"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion Mechanics",
    "items": [
      "Offers with modelled net margin and write-off exposure",
      "Markdown cadence by line, never on short-dated stock by stealth",
      "Price monitoring across pharmacies during events"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Campaign Traffic",
    "items": [
      "Visibility scaled for eligible categories only",
      "Compliant imagery and copy refreshed ahead of peak",
      "New lines supported inside seasonal traffic"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Peak",
    "items": [
      "Net margin after terms, VAT, freight and expiry",
      "Repeat rate from event buyers",
      "Learnings fed into the next health season"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Eligibility by category and country, claims, labelling, packs, expiry and fulfilment. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Demand and competitor analysis, plus a margin model with terms, VAT, freight, returns and write-offs in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan around health seasons, with regulatory owners named alongside commercial ones."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Catalogue, claims and pack data fixed before any promotion is pushed."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Eligible campaigns and visibility timed to season, inside advertising rules."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Safety signals, expiry and delivery monitored weekly, then more categories or countries where lawful."
  }
];

const fitRows = [
  {
    "goal": "Find out what may lawfully sell",
    "fit": "Eligibility and classification review by category and country, before spend."
  },
  {
    "goal": "Clean up flagged listings",
    "fit": "Claims, warnings, ingredients and pack data rebuilt to the rules."
  },
  {
    "goal": "Improve pharmacy discovery",
    "fit": "Search, filters and attribute completeness without unlawful keywords."
  },
  {
    "goal": "Grow repeat purchase",
    "fit": "Routines, multipacks, in-date availability and easy reordering."
  },
  {
    "goal": "Win a health season",
    "fit": "Compliant stock and content ready before pollen or cold season."
  },
  {
    "goal": "Protect standing",
    "fit": "Batch, expiry, temperature and complaint monitoring with escalation."
  },
  {
    "goal": "Enter Germany properly",
    "fit": "German packs, copy, VAT, EPR and responsible-person detail."
  },
  {
    "goal": "Expand across Europe",
    "fit": "One claims-checked catalogue across pharmacies, marketplaces and your own store."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-basket-shopping",
    "title": "Pharmacy-First Thinking",
    "body": "We start from what may lawfully be sold and claimed, then build the marketing inside it."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About the Bar",
    "body": "Medicines are not marketplace goods and acceptance is not ours to promise; we say so first."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Catalogue Discipline",
    "body": "Ingredients and warnings treated as safety data, not admin."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "We Protect Standing",
    "body": "Expiry, batches, complaints and delivery monitored weekly."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Calendar Discipline",
    "body": "Health seasons planned while compliant stock can still be made."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "Repeat rate, write-offs and complaint causes drive decisions."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Net margin after terms, freight and expiry — less flattering, more useful."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "Pharmacies, marketplaces and your own store from one governed catalogue."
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
    "name": "Dermocosmetics brand",
    "sub": "Redcare — skincare",
    "img": "/images/uk-ind-beauty.webp",
    "alt": "Bathroom shelves with pump bottles, droppers and cream jars",
    "gallery": "Routine rebuild",
    "challenge": "Good formulations sold as isolated products with claims copied from another market.",
    "services": "Claims review, catalogue and routine content.",
    "strategy": "Authorised wording, skin-type attributes and cleanser-to-care routines.",
    "result": "Steadier repeat purchase and fewer flagged lines.",
    "metrics": [
      {
        "value": "Fewer",
        "label": "Flagged listings"
      },
      {
        "value": "Higher",
        "label": "Repeat rate"
      },
      {
        "value": "Larger",
        "label": "Basket size"
      }
    ]
  },
  {
    "name": "Supplement seller",
    "sub": "Redcare — vitamins",
    "img": "/images/ecommerce-creative-content-nutriblend.webp",
    "alt": "A shaker of red drink beside three labelled supplement tubs",
    "gallery": "Dose and expiry discipline",
    "challenge": "Pack sizes confused shoppers and short-dated stock kept surfacing.",
    "services": "Product data, expiry planning and promotions.",
    "strategy": "Strength and unit price clarified, first-expiry-first-out and honest multipacks.",
    "result": "Fewer write-offs and cleaner reordering.",
    "metrics": [
      {
        "value": "Fewer",
        "label": "Write-offs"
      },
      {
        "value": "Clearer",
        "label": "Pack choice"
      },
      {
        "value": "Steadier",
        "label": "Ratings"
      }
    ]
  },
  {
    "name": "Personal-care range",
    "sub": "Redcare — seasonal care",
    "img": "/images/bty-conversion.webp",
    "alt": "Skincare tube, dropper bottle, pink bottle and jade roller on a pale surface",
    "gallery": "Season readiness",
    "challenge": "Sun and winter lines planned on average demand, in English.",
    "services": "Localisation, forecasting and campaign planning.",
    "strategy": "German packs and copy, stock committed ahead of season and temperature-aware dispatch.",
    "result": "Availability when shoppers actually needed it.",
    "metrics": [
      {
        "value": "Fewer",
        "label": "Stockouts"
      },
      {
        "value": "Earlier",
        "label": "Season readiness"
      },
      {
        "value": "Healthier",
        "label": "Net margin"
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
    <div className="rdc-card-head">
      <span className="rdc-tile rdc-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="rdc-list-card">
      <div className="rdc-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function RedcareSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero rdc-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Redcare Pharmacy Seller Management</Pill>
              <h1>Redcare Pharmacy Seller Management for Eligible Health &amp; Beauty Brands</h1>
              <p className="lead">Redcare Pharmacy, known to many European customers through SHOP APOTHEKE, is a licensed online pharmacy first and a marketplace second. Shoppers arrive with a prescription, a symptom or a routine, and they extend pharmacy trust to the skincare, vitamins, personal care and wellness lines beside it. That trust is the opportunity and the constraint: eligibility, claims and labelling are regulated, country by country. We build only the ranges that may lawfully trade, and build them properly.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row rdc-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Redcare audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="rdc-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/hlt-acquisition-2.webp"
                  alt="Tall pharmacy shelving filled with rows of small labelled jars"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="rdc-hero-stats">
                {heroStats.map((s) => (
                  <div className="rdc-hero-stat" key={s.label}>
                    <span className="rdc-hero-stat-icon">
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
      <section className="section rdc-page">
        <div className="container">
          <div className="rdc-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Redcare seller challenges we solve</h2>
            <p className="lead">Most stalled health brands have a regulatory or documentation problem dressed up as a marketing one. A claim that sells in one market can delist a product in another.</p>
          </div>
          <div className="rdc-prob-grid">
            {problems.map((pr) => (
              <article className="rdc-prob-card" key={pr.title}>
                <span className="rdc-tile rdc-tile-orange rdc-tile-lg">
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
      <section className="section section-soft rdc-page">
        <div className="container">
          <div className="rdc-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Redcare services</h2>
            <p className="lead">Eight services in the order a pharmacy retailer will judge you: eligibility and evidence, compliant catalogue, then discovery, campaigns and repeat purchase.</p>
          </div>
          <div className="rdc-services-grid">
            {services.map((sv) => (
              <article className="rdc-service-card" key={sv.num}>
                <p className="rdc-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="rdc-closing">Selling through other European pharmacies and marketplaces too? See <Link href="/platforms/">all platforms we support</Link> for the wider, country-by-country picture.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft rdc-page">
        <div className="container">
          <div className="rdc-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Pharmacy-marketplace account management</h2>
            <p className="lead">Daily operations under pharmacy expectations — availability of routine lines, batch and expiry discipline, careful customer care and no improvising medical advice.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="rdc-closing">The same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, with a compliance gate in front of it.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section rdc-page">
        <div className="container">
          <div className="rdc-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Ingredients, allergens, directions, warnings and pack size are the listing. In health, missing data is not a conversion leak; it is a safety and compliance failure.</p>
          </div>
          <div className="rdc-ops-grid">
            {catalogCards.map((c) => (
              <article className="rdc-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="rdc-closing">On many health ranges we review, the warnings, allergens and directions live only on the physical pack. Putting them in the listing is safer, lawful and better converting.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft rdc-page">
        <div className="container">
          <div className="rdc-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Redcare search &amp; organic visibility</h2>
            <p className="lead">Discovery mixes symptom and routine search, brand pages, category filters and seasonal health moments. Keywords must stay inside what the product may claim.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="rdc-closing">Pharmacy search and web search are different disciplines, and claims rules bind both. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  rdc-page">
        <div className="container">
          <div className="rdc-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Redcare advertising &amp; paid growth</h2>
            <p className="lead">Paid and promotional levers exist where categories are eligible, and health advertising rules narrow them further. Timing to pollen, cold season and sun care beats spend.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="rdc-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page, always inside health advertising rules.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft rdc-page">
        <div className="container">
          <div className="rdc-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; health creative</h2>
            <p className="lead">Pack shots must be legible, current and exactly what ships. Eight asset types below, in the order they usually matter to a pharmacy shopper.</p>
          </div>
          <div className="rdc-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="rdc-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="rdc-bullets-card">
            <div className="rdc-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="rdc-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section rdc-page rdc-navy">
        <div className="container">
          <div className="rdc-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; basket performance optimization</h2>
            <p className="lead">You do not control checkout or the pharmacy basket, so conversion is upstream: the right pack, a lawful claim, a clear routine and stock that is in date.</p>
          </div>
          <div className="rdc-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="rdc-journey-item">
                <h4 className="rdc-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right rdc-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="rdc-conv-grid">
            {conversionCards.map((c) => (
              <article className="rdc-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list rdc-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="rdc-closing rdc-closing-navy">A routine bought monthly is worth more than a promotion bought once. Availability, in-date stock and an easy reorder quietly out-earn deeper discounts.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  rdc-page">
        <div className="container">
          <div className="rdc-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Operations, safety &amp; seller performance</h2>
            <p className="lead">The monitoring layer. Expiry, batch traceability, flagged claims and delivery performance affect standing far more than a star rating alone.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section rdc-page">
        <div className="container">
          <div className="rdc-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, seasons &amp; health peaks</h2>
            <p className="lead">The calendar runs on cold and flu season, pollen, sun and travel, back-to-school lice and vitamins, skin in winter and January routines — planned with compliant copy ready.</p>
          </div>
          <div className="rdc-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="rdc-timeline-item">
                <h4 className="rdc-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right rdc-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="rdc-ops-grid">
            {campaignCards.map((c) => (
              <article className="rdc-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="rdc-closing">Pollen and cold season are won on compliant catalogue and stock prepared months earlier, not on claims invented during the peak.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft rdc-page">
        <div className="container">
          <div className="rdc-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Redcare growth process</h2>
            <p className="lead">Six steps, with eligibility and claims review deliberately first. Photographing a range you may not sell is money spent in the wrong order.</p>
          </div>
          <div className="rdc-steps-grid">
            {steps.map((st) => (
              <article className="rdc-step-card" key={st.num}>
                <p className="rdc-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="rdc-closing">Promoting a non-compliant catalogue harder only gets it flagged faster. Eligibility and evidence come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section rdc-page">
        <div className="container">
          <div className="rdc-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Redcare services by business goal</h2>
            <p className="lead">Start from the outcome: a lawful launch, a cleaned-up catalogue, or repeat purchase on a routine line.</p>
          </div>
          <div className="rdc-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`rdc-compare-row${i % 2 === 1 ? " rdc-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft rdc-page">
        <div className="container">
          <div className="rdc-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Redcare</h2>
            <p className="lead">Eight reasons you can check. Ask us what we would refuse to list, and why — that answer tells you more than a portfolio.</p>
          </div>
          <div className="rdc-why-grid">
            {whyUs.map((w) => (
              <article className="rdc-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section rdc-page">
        <div className="container">
          <div className="rdc-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Redcare results &amp; case studies</h2>
            <p className="lead">Three illustrative engagement patterns for skincare, supplements and personal care in Europe — directional outcomes only, never guaranteed results, acceptance or health outcomes. Full write-ups on the case studies page.</p>
          </div>
          <div className="rdc-case-grid">
            {cases.map((c) => (
              <article className="rdc-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="rdc-case-sub">{c.sub}</p>
                <Image className="rdc-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="rdc-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="rdc-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="rdc-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="rdc-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="rdc-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="rdc-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="rdc-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row rdc-case-btns">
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
      <section className="section rdc-page">
        <div className="container">
          <div className="rdc-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Redcare FAQs</h2>
            <p className="lead">Eight questions that come up in most Redcare conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section rdc-page final-cta-blue rdc-cta">
        <div className="container">
          <h2>Find out what your range may — and may not — sell here</h2>
          <p className="lead">Book a Redcare audit. We will review eligibility by category and country, claims, labelling, pack data, expiry and cold-chain exposure, and tell you which lines belong here, which belong elsewhere and which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row rdc-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Redcare audit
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

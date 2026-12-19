import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "MODIVO Seller Management | CEE Fashion Marketplace Agency",
  description: "MODIVO seller management for Central and Eastern Europe: fashion brand approval, local languages and currencies, sizing, returns, VAT, EPR, GPSR and DAC7.",
  alternates: { canonical: "https://dazzlecommerce.com/modivo-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/modivo-seller-management/",
    siteName: "Dazzle Commerce",
    title: "MODIVO Seller Management | CEE Fashion Marketplace Agency",
    description: "MODIVO seller management for Central and Eastern Europe: fashion brand approval, local languages and currencies, sizing, returns, VAT, EPR, GPSR and DAC7.",
  },
  twitter: {
    card: "summary_large_image",
    title: "MODIVO Seller Management | CEE Fashion Marketplace Agency",
    description: "MODIVO seller management for Central and Eastern Europe: fashion brand approval, local languages and currencies, sizing, returns, VAT, EPR, GPSR and DAC7.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Is MODIVO open to any fashion seller?",
    "a": "Assume approval, not open access. Brand rights or authorised supply, range fit, imagery, service levels and documentation are typically assessed, and counterfeit or grey stock without a clean paper trail has no place in the plan. We prepare the case; the decision stays MODIVO's."
  },
  {
    "q": "Which countries and languages should we start with?",
    "a": "Fewer than you want to. Each market adds language, currency, delivery, returns, VAT and customer-care obligations. We usually prove fit, sizing and return rates in a lead market, then expand where the numbers — not the map — say go."
  },
  {
    "q": "How do fees generally work?",
    "a": "Typically category or brand-dependent commission and campaign costs where they apply, plus cross-border freight, returns, markdowns and currency conversion. Fashion margin lives or dies on return rate and end-of-season stock, so both sit in the model from day one."
  },
  {
    "q": "Why are returns so central in CEE fashion?",
    "a": "Fit is uncertain, size systems and body-shape expectations vary, and bracketing is normal behaviour. A return crossing a border costs more than a domestic one, so size charts, model measurements and local return routes are profit work, not admin."
  },
  {
    "q": "What labelling and product data do we need?",
    "a": "Fibre composition, care, origin and responsible-operator detail under EU rules, in the language of the market, plus GPSR traceability and EPR obligations that differ by country and material. A translated listing does not cure a non-compliant label."
  },
  {
    "q": "How does VAT work across several CEE markets?",
    "a": "EU distance-selling and OSS rules, marketplace deemed-supplier cases and local registrations can all be in play depending on where stock sits and who the seller is. We map the questions with your tax adviser before the first market opens, and keep DAC7 reporting in view."
  },
  {
    "q": "Can we sell last season and outlet stock?",
    "a": "Often, if it is presented honestly and priced lawfully. Prior-price rules apply across the EU, brand agreements may restrict discounting, and outlet stock should not quietly undermine your full-price range in the same market."
  },
  {
    "q": "Can you run MODIVO beside Zalando and our own store?",
    "a": "Yes, from one governed fashion catalogue with market-level language, price and stock rules — so a size sold in one country is not promised in three others."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-shirt",
    "value": "Fashion first",
    "label": "Brands, fit and seasons"
  },
  {
    "icon": "fa-solid fa-earth-europe",
    "value": "CEE reach",
    "label": "Many markets, no single shopper"
  },
  {
    "icon": "fa-solid fa-language",
    "value": "Localised",
    "label": "Languages and currencies"
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "value": "Returns-aware",
    "label": "Sizing is margin"
  }
];

const heroChecks = [
  "The bar stated early: MODIVO is a fashion marketplace, so brand approval, authenticity, range quality and presentation are judged before your spreadsheet is — acceptance is the platform's call, never ours to promise",
  "Central and Eastern Europe is not one market: Polish, Czech, Romanian, Hungarian and other shoppers differ in language, currency, sizing habits, climate and price sensitivity",
  "Sizing, fibre content, care and fit guidance built to cut returns, with EU VAT, EPR, GPSR, labelling and DAC7 handled country by country rather than assumed"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "Brand approval assumed",
    "body": "Stock bought before rights, range and presentation were assessed."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "CEE treated as one market",
    "body": "One language, one price and one size chart for very different shoppers."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Size charts copied from home",
    "body": "Fit guidance that means little in another country's sizing habits."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Returns crossing borders blindly",
    "body": "No local route, no grading, freight quietly eating the season."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Fibre and care data missing",
    "body": "Composition and washing detail left on the physical label."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Currency by conversion only",
    "body": "Prices that look calculated rather than set for the market."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Winter stock for every climate",
    "body": "The same coat depth from the Baltic to the Balkans."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Imagery below fashion standard",
    "body": "Flat pack shots beside editorial brand presentation."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Markdowns without a calendar",
    "body": "Discounting by panic while prior-price rules still apply."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Sizes promised everywhere",
    "body": "One warehouse, several storefronts, no stock truth underneath."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "Customer care in English",
    "body": "Fit and return questions answered in a language the shopper didn't buy in."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Season judged on revenue",
    "body": "Returns, freight and end-of-season stock left out."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "MODIVO Brand & Account Management",
    "body": "Approval preparation, brand documentation, range presentation and the trading rhythm once accepted.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Listing & Catalog Management",
    "body": "Sizes, fit, fibre composition, care, colour and imagery for clothing, footwear and accessories."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "MODIVO SEO & Discovery",
    "body": "Research built on local fashion vocabulary, occasions, materials, fits and seasons.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Campaigns & Retail Media",
    "body": "Seasonal events and visibility where eligible, modelled against return-adjusted margin.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Seasonal Fashion Management",
    "body": "Spring, summer, back to school, autumn layers, Black Week and Christmas by climate and market."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Fashion Photography & Creative",
    "body": "On-model, detail and flat-lay imagery held to marketplace fashion standard.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Conversion & Fit Optimization",
    "body": "Size guidance, model measurements and presentation that reduce bracketing and returns.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & CEE Expansion",
    "body": "Return rate and sell-through by market, size and line, plus a sequenced country route.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Local keyword research by garment, fit, material, occasion and season",
      "Competitor brand and price analysis per market, not per region",
      "Regulatory mapping: labelling, GPSR, EPR, VAT, DAC7 and prior-price rules"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Titles in the market's own fashion vocabulary",
      "Fibre composition, care, lining and country detail",
      "Fit notes, model height and size worn",
      "Colour names a local shopper would actually search"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalogue Structure",
    "items": [
      "Variants grouped by colour and size the way filters work",
      "Category placement matched to fashion architecture",
      "Full-price, outlet and last-season lines kept distinct",
      "Size systems mapped, never assumed equivalent"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Sell-through and returns tracked by size, market and line",
      "Return reasons feeding size-chart and photo fixes",
      "Markdown timing by stock age and climate",
      "Catalogue changes rolled out per language, completely"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Account management — brand file, range and market presentation",
    "Catalogue, size and stock maintenance included",
    "Price monitoring across CEE fashion competitors"
  ],
  [
    "Local-language customer care coordination",
    "Cross-border dispatch and delivery monitoring",
    "Returns routing, grading and root-cause tracking"
  ],
  [
    "Campaign and seasonal event maintenance",
    "Reporting on return-adjusted margin by market",
    "Weekly queue prioritised by size availability and season"
  ]
];

const organicLists: string[][] = [
  [
    "Local garment, fit, material and occasion search terms",
    "Titles written per language, not translated word for word",
    "Attribute completeness, which feeds fashion filters"
  ],
  [
    "Category and variant structure done properly",
    "On-model imagery as a click-through factor",
    "Ratings handled without unlawful incentives"
  ],
  [
    "Price in local currency against comparable brands",
    "Seasonal content refreshed by climate, not head office",
    "Competitor tracking across CEE fashion channels"
  ]
];

const paidLists: string[][] = [
  [
    "Offer construction by margin, size cover and return rate",
    "Campaign placements where eligible, tested by market",
    "Outfits and accessories that attach sensibly"
  ],
  [
    "Timing around seasons, paydays, Black Week and Christmas",
    "Localised creative for every event",
    "New-season launch separated from outlet clearance"
  ],
  [
    "Discount depth modelled against commission, freight and returns",
    "Budget split by market maturity, not evenly",
    "Campaigns measured after returns close, not at checkout"
  ]
];

const healthLists: string[][] = [
  [
    "Ratings, fit complaints and quality flags by line",
    "Listing status — rejected brands, images or missing data",
    "Dispatch, tracking and cross-border delivery performance"
  ],
  [
    "Returns rate, reason and resale grading",
    "Size-level stock cover before campaigns",
    "Price and prior-price monitoring by market"
  ],
  [
    "Compliance maintenance: labelling, GPSR, EPR, VAT and DAC7",
    "Seasonal and climate calendar awareness",
    "Exception reporting by country, with decisions attached"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/fsh-merchandising.webp",
    "alt": "Folded cream shirt with wallet, glasses, watch and a suede shoe",
    "title": "Menswear & accessories"
  },
  {
    "img": "/images/fsh-insight-conversion.webp",
    "alt": "Grey trainers, black T-shirt, sunglasses, wallet and watch on a dark surface",
    "title": "Footwear & basics"
  },
  {
    "img": "/images/uk-ind-fashion.webp",
    "alt": "Patterned garments on rails beneath fashion sketches and a mezzanine",
    "title": "Womenswear ranges"
  },
  {
    "img": "/images/can-ind-fashion.webp",
    "alt": "Orange and purple patterned clothing on rails in a warm boutique",
    "title": "Colour & print"
  },
  {
    "img": "/images/dub-ind-fashion.webp",
    "alt": "Rails of rust and red dresses against botanical wallpaper",
    "title": "Dresses & occasions"
  },
  {
    "img": "/images/fsh-returns.webp",
    "alt": "Folded neutral clothing stacked inside an open cardboard box",
    "title": "Returns & grading"
  },
  {
    "img": "/images/jwl-gifting.webp",
    "alt": "Rings and a pendant necklace in a dark glass display case",
    "title": "Jewellery & gifting"
  },
  {
    "img": "/images/fsh-insight-retention.webp",
    "alt": "A hand holding a phone showing a grid of clothing product photos",
    "title": "Mobile fashion shopping"
  }
];

const creativeLists: string[][] = [
  [
    "On-model imagery with height and size worn stated",
    "Fabric, lining, fastening and sole detail close-ups",
    "Flat lays for outfits and accessories",
    "Colour accuracy checked against the actual garment"
  ],
  [
    "Size and fit graphics in each market's language",
    "Seasonal editorial for layers, occasion and holiday",
    "Brand presentation held to fashion-marketplace standard",
    "Short movement clips that show drape and fit"
  ]
];

const journeyLabels = [
  "Occasion or season",
  "Brand and fit",
  "Size check",
  "Keep or return"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Local-currency prices set for the market",
      "Full-price and outlet kept deliberate",
      "Markdowns planned by season, not panic"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "On-model imagery that survives comparison",
      "Size availability honest at variant level",
      "Climate-appropriate ranges per country"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Authentic brands with a clean paper trail",
      "Fibre, care and fit stated before purchase",
      "Returns terms in the shopper's language"
    ]
  },
  {
    "title": "Retention",
    "items": [
      "New-season reasons to return",
      "Sizes that fit the same way twice",
      "Occasions remembered market by market"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "Brand approval",
  "Catalogue ready",
  "Season launch",
  "Peak",
  "Markdown"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "The CEE Fashion Calendar",
    "items": [
      "Spring, summer holiday, back to school, autumn layers, Black Week, Christmas and January sales",
      "Climate and payday timing differ by market",
      "Stock depth by size planned against each peak"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion Mechanics",
    "items": [
      "Offers with return-adjusted margin modelled",
      "Prior prices verified under EU rules",
      "Markdown cadence by line, size and stock age"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Campaign Traffic",
    "items": [
      "Visibility scaled where size cover is real",
      "Localised imagery and copy ahead of peak",
      "New brands introduced inside seasonal traffic"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Peak",
    "items": [
      "Net margin after commission, freight, returns and markdown",
      "Size curves relearned per market",
      "Learnings fed into the next season's buy"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Brand rights, range, imagery, sizing, returns and market readiness. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Market-by-market demand, plus a margin model with returns and currency in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A sequenced CEE plan — lead market first, expansion earned by numbers."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Catalogue, size charts and localised content fixed before campaigns."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Seasonal events and visibility where size cover supports them."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Fit, returns and delivery watched weekly, then the next market."
  }
];

const fitRows = [
  {
    "goal": "Get a brand approved properly",
    "fit": "Rights, documentation, range and presentation prepared as a case."
  },
  {
    "goal": "Enter CEE without opening everywhere",
    "fit": "A lead market, proven sizing, then sequenced expansion."
  },
  {
    "goal": "Cut fashion returns",
    "fit": "Fit guidance, model measurements and honest imagery."
  },
  {
    "goal": "Localise beyond translation",
    "fit": "Currency, sizing, climate and occasions per market."
  },
  {
    "goal": "Clear last season lawfully",
    "fit": "Outlet framing and verified prior prices."
  },
  {
    "goal": "Protect full-price ranges",
    "fit": "Channel and market separation with stock truth underneath."
  },
  {
    "goal": "Fix size-level stockouts",
    "fit": "Size curves learned from each market's own sales."
  },
  {
    "goal": "Expand across European fashion",
    "fit": "One governed catalogue across marketplaces and your store."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-basket-shopping",
    "title": "Fashion-First Thinking",
    "body": "Fit, season and brand before media plans."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About Approval",
    "body": "Acceptance is MODIVO's decision; we prepare, never promise."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Catalogue Discipline",
    "body": "Fibre, care and size data treated as selling copy."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "We Protect Standing",
    "body": "Returns, delivery and complaints monitored weekly."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Calendar Discipline",
    "body": "Seasons planned by climate while stock can still move."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "Size curves and return reasons drive the buy."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Margin after returns close, by market and currency."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "CEE, Western marketplaces and your store from one catalogue."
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
    "name": "Womenswear brand",
    "sub": "MODIVO — dresses and occasion",
    "img": "/images/ecommerce-creative-content-aurelia-studio.webp",
    "alt": "A woman in a white off-shoulder top and striped trousers against a teal wall",
    "gallery": "Fit guidance rebuild",
    "challenge": "Strong dresses returned because size charts travelled unchanged from the home market.",
    "services": "Localisation, fit content and imagery.",
    "strategy": "Model measurements, local size mapping and fabric detail per market.",
    "result": "Fewer fit returns and cleaner seasonal sell-through.",
    "metrics": [
      {
        "value": "Fewer",
        "label": "Fit returns"
      },
      {
        "value": "Clearer",
        "label": "Size choice"
      },
      {
        "value": "Steadier",
        "label": "Sell-through"
      }
    ]
  },
  {
    "name": "Footwear and accessories seller",
    "sub": "MODIVO — shoes and basics",
    "img": "/images/aus-ind-fashion.webp",
    "alt": "Colourful coats and garments on rails in a bright studio",
    "gallery": "Market sequencing",
    "challenge": "Every CEE market opened at once, with customer care in English.",
    "services": "Market prioritisation and local operations.",
    "strategy": "Lead markets first, local languages and return routes before expansion.",
    "result": "Service levels the range could actually sustain.",
    "metrics": [
      {
        "value": "Fewer",
        "label": "Service failures"
      },
      {
        "value": "Better",
        "label": "Size cover"
      },
      {
        "value": "Healthier",
        "label": "Net margin"
      }
    ]
  },
  {
    "name": "Outlet range",
    "sub": "MODIVO — last season",
    "img": "/images/fsh-conversion.webp",
    "alt": "Two women at a cafe table looking at a phone and a payment card",
    "gallery": "Lawful clearance",
    "challenge": "Last-season stock discounted against prices nobody could evidence.",
    "services": "Prior-price checks, timing and range separation.",
    "strategy": "Verified references, outlet framing and climate-aware markdowns.",
    "result": "Stock cleared without undermining the new season.",
    "metrics": [
      {
        "value": "Less",
        "label": "Ageing stock"
      },
      {
        "value": "Protected",
        "label": "Full price"
      },
      {
        "value": "Cleaner",
        "label": "Campaign margin"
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
    <div className="mod-card-head">
      <span className="mod-tile mod-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="mod-list-card">
      <div className="mod-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function ModivoSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero mod-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">MODIVO Seller Management</Pill>
              <h1>MODIVO Seller Management for Fashion Brands in CEE</h1>
              <p className="lead">MODIVO gives fashion brands a route into Central and Eastern Europe without building a store in every country — but it is not one shopper, one language or one size chart. Polish, Czech, Romanian, Hungarian and neighbouring customers differ in currency, climate, fit expectations and price sensitivity, and the platform judges brands before it judges spreadsheets. We prepare approval properly, localise beyond translation and expand only where return-adjusted numbers earn it.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row mod-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a MODIVO audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="mod-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/fsh-hero.webp"
                  alt="Rails of colourful clothing and fashion sketches in an industrial studio with a staircase"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="mod-hero-stats">
                {heroStats.map((s) => (
                  <div className="mod-hero-stat" key={s.label}>
                    <span className="mod-hero-stat-icon">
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
      <section className="section mod-page">
        <div className="container">
          <div className="mod-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>MODIVO seller challenges we solve</h2>
            <p className="lead">Most stalled CEE fashion launches opened too many markets with home-market sizing. The sales arrived; so did the returns, in several currencies.</p>
          </div>
          <div className="mod-prob-grid">
            {problems.map((pr) => (
              <article className="mod-prob-card" key={pr.title}>
                <span className="mod-tile mod-tile-orange mod-tile-lg">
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
      <section className="section section-soft mod-page">
        <div className="container">
          <div className="mod-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our MODIVO services</h2>
            <p className="lead">Eight services in the order a fashion marketplace will judge you: brand and rights, compliant catalogue, then discovery, seasons and fit.</p>
          </div>
          <div className="mod-services-grid">
            {services.map((sv) => (
              <article className="mod-service-card" key={sv.num}>
                <p className="mod-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="mod-closing">Selling through other European fashion marketplaces too? See <Link href="/platforms/">all platforms we support</Link> for the wider, country-by-country picture.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft mod-page">
        <div className="container">
          <div className="mod-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Fashion-marketplace account management</h2>
            <p className="lead">Daily operations across borders — size-level stock, local-language care, delivery and returns grading — with one stock truth underneath every storefront.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="mod-closing">The same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, with fit and returns at the centre.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section mod-page">
        <div className="container">
          <div className="mod-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Fibre, care, fit and size are the listing. In fashion, missing data is not a conversion leak; it is a return already on its way back.</p>
          </div>
          <div className="mod-ops-grid">
            {catalogCards.map((c) => (
              <article className="mod-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="mod-closing">On many fashion ranges we review, the model measurements exist in a studio spreadsheet and nowhere a shopper can see them. Publishing them is cheaper than the returns.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft mod-page">
        <div className="container">
          <div className="mod-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>MODIVO search &amp; organic visibility</h2>
            <p className="lead">Discovery mixes brand search, category filters, occasions and seasons, in each market's own vocabulary. Translated keywords are a starting draft, not research.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="mod-closing">Marketplace search and web search are different disciplines, and local vocabulary binds both. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  mod-page">
        <div className="container">
          <div className="mod-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>MODIVO advertising &amp; paid growth</h2>
            <p className="lead">Campaigns and visibility work where size cover is real and the season is right for that climate. A coat campaign is not one date across CEE.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="mod-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page, always measured after returns.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft mod-page">
        <div className="container">
          <div className="mod-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; fashion creative</h2>
            <p className="lead">On-model, colour-true and honest about fit. Eight asset types below, in the order they usually matter to a fashion shopper.</p>
          </div>
          <div className="mod-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="mod-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="mod-bullets-card">
            <div className="mod-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="mod-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section mod-page mod-navy">
        <div className="container">
          <div className="mod-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; fit performance optimization</h2>
            <p className="lead">You do not control checkout, so conversion is upstream: the right size in stock, fit guidance that means something locally and a price set for that currency.</p>
          </div>
          <div className="mod-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="mod-journey-item">
                <h4 className="mod-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right mod-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="mod-conv-grid">
            {conversionCards.map((c) => (
              <article className="mod-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list mod-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="mod-closing mod-closing-navy">A size that fits the same way twice is worth more than a deeper discount. In fashion, trust in fit is the repeat-purchase engine.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  mod-page">
        <div className="container">
          <div className="mod-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Operations, returns &amp; seller performance</h2>
            <p className="lead">The monitoring layer. Return reasons, size cover, delivery across borders and prior-price accuracy affect standing far more than a star rating alone.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section mod-page">
        <div className="container">
          <div className="mod-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, seasons &amp; fashion peaks</h2>
            <p className="lead">The calendar runs on spring, summer holiday, back to school, autumn layers, Black Week, Christmas and January sales — timed by climate and payday, market by market.</p>
          </div>
          <div className="mod-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="mod-timeline-item">
                <h4 className="mod-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right mod-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="mod-ops-grid">
            {campaignCards.map((c) => (
              <article className="mod-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="mod-closing">Autumn is won on size curves and localised catalogue prepared in summer, not on markdowns invented during the peak.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft mod-page">
        <div className="container">
          <div className="mod-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our MODIVO growth process</h2>
            <p className="lead">Six steps, with brand approval and sizing deliberately first. Photographing a range you may not sell, in sizes that will come back, is money spent in the wrong order.</p>
          </div>
          <div className="mod-steps-grid">
            {steps.map((st) => (
              <article className="mod-step-card" key={st.num}>
                <p className="mod-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="mod-closing">Opening the next country harder only multiplies an unproven size chart. Prove fit first, then expand.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section mod-page">
        <div className="container">
          <div className="mod-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>MODIVO services by business goal</h2>
            <p className="lead">Start from the outcome: an approved brand, a proven lead market, or returns brought under control before the next country opens.</p>
          </div>
          <div className="mod-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`mod-compare-row${i % 2 === 1 ? " mod-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft mod-page">
        <div className="container">
          <div className="mod-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for MODIVO</h2>
            <p className="lead">Eight reasons you can check. Ask us which market we would open last for your range, and why — that answer tells you more than a map.</p>
          </div>
          <div className="mod-why-grid">
            {whyUs.map((w) => (
              <article className="mod-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section mod-page">
        <div className="container">
          <div className="mod-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>MODIVO results &amp; case studies</h2>
            <p className="lead">Three illustrative engagement patterns for womenswear, footwear and outlet stock in CEE — directional outcomes only, never guaranteed approval, sales or return rates. Full write-ups on the case studies page.</p>
          </div>
          <div className="mod-case-grid">
            {cases.map((c) => (
              <article className="mod-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="mod-case-sub">{c.sub}</p>
                <Image className="mod-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="mod-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="mod-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="mod-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="mod-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="mod-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="mod-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="mod-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row mod-case-btns">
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
      <section className="section mod-page">
        <div className="container">
          <div className="mod-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>MODIVO FAQs</h2>
            <p className="lead">Eight questions that come up in most MODIVO conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section mod-page final-cta-blue mod-cta">
        <div className="container">
          <h2>Enter CEE one proven market at a time</h2>
          <p className="lead">Book a MODIVO audit. We will review brand readiness, range, sizing, imagery, market sequence, returns and compliance, and tell you where to start, where to wait and which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row mod-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a MODIVO audit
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

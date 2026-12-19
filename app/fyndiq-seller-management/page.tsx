import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Fyndiq Seller Management | Swedish Bargain Marketplace Agency",
  description: "Fyndiq seller management for Sweden: bargain pricing, Swedish listings, deal campaigns, product quality, returns, SEK margins, VAT, EPR, GPSR and DAC7.",
  alternates: { canonical: "https://dazzlecommerce.com/fyndiq-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/fyndiq-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Fyndiq Seller Management | Swedish Bargain Marketplace Agency",
    description: "Fyndiq seller management for Sweden: bargain pricing, Swedish listings, deal campaigns, product quality, returns, SEK margins, VAT, EPR, GPSR and DAC7.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Fyndiq Seller Management | Swedish Bargain Marketplace Agency",
    description: "Fyndiq seller management for Sweden: bargain pricing, Swedish listings, deal campaigns, product quality, returns, SEK margins, VAT, EPR, GPSR and DAC7.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "What sells well on a bargain marketplace?",
    "a": "Useful, demonstrable, low-regret products: home and kitchen helpers, beauty and personal care, accessories, seasonal gadgets, storage, pet and hobby lines. If the value needs a long brand story to explain, the discount feed is probably the wrong room."
  },
  {
    "q": "How deep do discounts need to be?",
    "a": "Deep enough to be believable against what Swedish shoppers can check in seconds — and lawful. Reference and prior-price rules in the EU and Sweden mean an invented 'before' price is a legal problem, not a merchandising trick. We price from real cost and real comparables."
  },
  {
    "q": "Do listings need to be in Swedish?",
    "a": "Yes, for practical purposes. Titles, specifications, warnings and customer replies in Swedish, with measurements, plugs, sizes and ingredients a Swedish household expects. Machine-translated gadget copy is exactly what bargain shoppers have learned to distrust."
  },
  {
    "q": "How do fees generally work?",
    "a": "Typically category-dependent commission and campaign or visibility costs where they apply, plus freight, returns and payment or service charges under current terms. We check the live seller terms rather than quoting a remembered percentage, then model net margin in SEK."
  },
  {
    "q": "What about quality and returns?",
    "a": "They decide whether the channel survives. Cheap products with vague specifications generate returns whose freight can exceed the item's value. We sample-test hero lines, state limits honestly and delist repeat offenders instead of discounting them harder."
  },
  {
    "q": "Can we sell imported gadgets and cosmetics?",
    "a": "Only compliant ones. GPSR, CE and sector rules where they apply, Swedish and EU labelling, cosmetics and chemicals requirements, EPR for packaging and electronics, and a responsible economic operator are entry conditions, not paperwork for later."
  },
  {
    "q": "How important is delivery speed?",
    "a": "Very. A bargain that arrives slowly with poor tracking reads as a scam, however good the price. Swedish shoppers compare you with fast domestic delivery and easy returns, so stock position and carrier choice are part of the offer."
  },
  {
    "q": "Can you run Fyndiq beside CDON and our own store?",
    "a": "Yes, with deliberate range separation: deal lines and clearance here, full-price and brand-led ranges elsewhere, so one channel's discount does not train every customer to wait."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-tags",
    "value": "Bargain-led",
    "label": "Price is the headline"
  },
  {
    "icon": "fa-solid fa-location-dot",
    "value": "Sweden",
    "label": "Swedish copy, SEK margins"
  },
  {
    "icon": "fa-solid fa-basket-shopping",
    "value": "Impulse baskets",
    "label": "Deals bought in multiples"
  },
  {
    "icon": "fa-solid fa-shield-halved",
    "value": "Quality bar",
    "label": "Cheap must not mean unsafe"
  }
];

const heroChecks = [
  "The trade-off stated plainly: Fyndiq shoppers arrive hunting a bargain, so reference prices, discount depth and delivery cost are judged before brand story — full-price positioning will simply sit there",
  "Swedish listings, honest specifications and realistic delivery promises, because the fastest way to lose a discount marketplace is quality complaints and returns",
  "Margin modelled in SEK with commission, freight, returns, VAT, EPR packaging, GPSR product safety and DAC7 reporting in it, before a single deal is priced"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "Full-price range in a bargain feed",
    "body": "Brand story first, price never competitive, clicks that do not convert."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "Invented reference prices",
    "body": "A 'before' price nobody ever charged, with consumer-law risk attached."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "English gadget copy",
    "body": "Swedish shoppers left to guess size, plug, material and limits."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Specifications that flatter",
    "body": "Capacity, battery and dimensions rounded in the seller's favour."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Photographs larger than life",
    "body": "A storage box shot like furniture, returned at your freight cost."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Delivery cost hidden late",
    "body": "The bargain evaporates at checkout and so does trust."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Slow, untracked shipping",
    "body": "A good price that feels like a scam by day ten."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Returns never modelled",
    "body": "Low item value, full-price freight, margin gone quietly."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Unsafe cheap imports",
    "body": "No GPSR file, no Swedish warnings, no responsible operator."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "One product, no basket",
    "body": "No bundles or multiples, so freight eats a single small order."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "Seasonal deals after the season",
    "body": "Garden and Christmas lines landing when demand has left."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Campaigns judged on revenue",
    "body": "Discount, commission and returns left out of the celebration."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Fyndiq Account & Deal Management",
    "body": "Seller setup, range selection, deal rhythm and campaign participation for Swedish bargain shoppers.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Listing & Catalog Management",
    "body": "Swedish titles, honest specifications, sizes, materials, warnings and what's-in-the-box detail."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Fyndiq SEO & Discovery",
    "body": "Research built on Swedish problem-and-solution searches, categories and seasonal needs.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Campaigns & Retail Media",
    "body": "Deal events and visibility where eligible, modelled against net SEK margin, not gross sales.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Seasonal Bargain Management",
    "body": "Spring cleaning, summer and garden, back to school, Black Week and Christmas planned backwards."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Product Photography & Creative",
    "body": "Scale-honest imagery, demonstration shots and bundle visuals that reduce returns.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Conversion & Basket Optimization",
    "body": "Multiples, bundles and delivery thresholds that make small items worth shipping.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Channel Expansion",
    "body": "Return causes and net margin by line, plus a route across Swedish and Nordic channels.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Swedish keyword research from problems, rooms, occasions and seasons",
      "Comparable deal and retail prices checked before any discount is claimed",
      "Compliance mapping: GPSR, CE where relevant, labelling, EPR, VAT and DAC7"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Titles with the Swedish noun, use and key size up front",
      "Real dimensions, materials, capacity, battery and compatibility",
      "Warnings, age limits and care detail in Swedish",
      "What's in the box, and what is not"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalogue Structure",
    "items": [
      "Singles, multiples and bundles kept distinct",
      "Category placement matched to how bargain shoppers browse",
      "Clearance separated from repeatable deal lines",
      "Seasonal lines grouped by occasion, not warehouse location"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Return and complaint causes reviewed by line every cycle",
      "Photographs fixed where scale misled people",
      "Repeat offenders delisted, not re-discounted",
      "Price and reference-price accuracy rechecked before campaigns"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Account management — range, deals and campaign calendar",
    "Catalogue and specification maintenance included",
    "Price monitoring against Swedish deal and retail comparables"
  ],
  [
    "Swedish customer care coordination with clear service levels",
    "Dispatch and tracking performance watched daily in peak",
    "Returns handling with root-cause tracking by product"
  ],
  [
    "Campaign and seasonal deal maintenance",
    "Reporting on net SEK margin after returns",
    "Weekly queue prioritised by complaint risk as well as sales"
  ]
];

const organicLists: string[][] = [
  [
    "Swedish problem, room and occasion search terms",
    "Titles with use and size before brand flourish",
    "Attribute completeness for category filters"
  ],
  [
    "Category placement and bundle structure done properly",
    "First image that shows real scale and use",
    "Ratings handled without unlawful incentives"
  ],
  [
    "Delivered price against comparable Swedish offers",
    "Seasonal wording refreshed ahead of demand",
    "Competitor deal tracking in your categories"
  ]
];

const paidLists: string[][] = [
  [
    "Deal construction by margin, stock and return rate",
    "Campaign placements tested by category",
    "Bundles that lift basket above freight pain"
  ],
  [
    "Timing around paydays, seasons, Black Week and Christmas",
    "Honest creative that demonstrates rather than exaggerates",
    "Clearance separated from repeatable hero deals"
  ],
  [
    "Discount depth modelled against commission, VAT and returns",
    "Budget split across Fyndiq and adjacent Nordic channels",
    "Campaigns measured on net margin, not order count"
  ]
];

const healthLists: string[][] = [
  [
    "Ratings, complaints and quality flags by line",
    "Listing status — rejected claims or non-compliant products",
    "Dispatch, tracking and delivery-time performance"
  ],
  [
    "Returns rate and cause analysis, with delist thresholds",
    "Stock cover on hero deals before campaigns",
    "Delivered-price monitoring across Swedish competitors"
  ],
  [
    "Compliance maintenance: GPSR, labelling, EPR, VAT and DAC7",
    "Reference-price accuracy checks",
    "Exception reporting with decisions attached"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/tav-sale.webp",
    "alt": "A white-gloved hand holding red and white sale tags against a green background",
    "title": "Deals & campaigns"
  },
  {
    "img": "/images/bty-hero.webp",
    "alt": "Blue and white skincare tubes, pumps and dropper bottles on white shelves",
    "title": "Beauty bargains"
  },
  {
    "img": "/images/elc-hero.webp",
    "alt": "Headphones, small speakers and audio accessories on pale wooden shelves",
    "title": "Gadgets & audio"
  },
  {
    "img": "/images/fsh-insight-seo.webp",
    "alt": "Folded teal sweatshirt, cap, sunglasses and navy trainers on a coral background",
    "title": "Fashion & accessories"
  },
  {
    "img": "/images/hlt-hero.webp",
    "alt": "White, amber and dark supplement-style bottles in a row on a shelf",
    "title": "Wellness & personal care"
  },
  {
    "img": "/images/jwl-hero.webp",
    "alt": "Gold bracelets and rings arranged on stands in a jewellery shop",
    "title": "Jewellery & gifts"
  },
  {
    "img": "/images/uk-ind-sports.webp",
    "alt": "A fitness class training with green resistance bands under coloured lights",
    "title": "Sport & home fitness"
  },
  {
    "img": "/images/ret-unbox.webp",
    "alt": "Hands opening a cardboard parcel lined with tissue paper on a wooden table",
    "title": "Delivery & unboxing"
  }
];

const creativeLists: string[][] = [
  [
    "Scale-honest hero shots with a hand, coin or room reference",
    "Demonstration images of the problem being solved",
    "What's-in-the-box and bundle layouts",
    "Dimension and material graphics in Swedish"
  ],
  [
    "Before-and-after only where it is true and lawful",
    "Seasonal deal creative without fake urgency",
    "Colour and variant accuracy across the range",
    "Short demonstration clips where the format allows"
  ]
];

const journeyLabels = [
  "Bargain hunt",
  "Deal check",
  "Basket build",
  "Fast delivery"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Delivered price that survives a Swedish comparison",
      "Multiples and bundles priced to carry freight",
      "Discount depth real, lawful and sustainable"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Scale and limits visible before purchase",
      "Swedish specifications with nothing rounded up",
      "Stock honesty during campaign peaks"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Real reference prices, every time",
      "Warnings and age limits stated plainly",
      "Returns terms a shopper can find"
    ]
  },
  {
    "title": "Retention",
    "items": [
      "Seasonal reasons to come back",
      "Hero deals that stay in stock",
      "Quality that makes the second order easy"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "Sample & check",
  "Catalogue ready",
  "Deal launch",
  "Peak",
  "Post-peak"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "The Swedish Bargain Calendar",
    "items": [
      "Spring cleaning, summer and garden, crayfish and cottage season, back to school, Black Week, Christmas and January sales",
      "Ranges built around occasions, not supplier leftovers",
      "Stock and carrier capacity planned against peak"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion Mechanics",
    "items": [
      "Deals with modelled net margin and return exposure",
      "Reference prices verified before every event",
      "Markdown cadence by line and stock age"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Campaign Traffic",
    "items": [
      "Visibility scaled for proven, low-return lines",
      "Demonstration creative refreshed ahead of peak",
      "New lines tested small inside seasonal traffic"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Peak",
    "items": [
      "Net SEK margin after commission, freight and returns",
      "Complaint causes from event buyers",
      "Learnings fed into the next deal calendar"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Range fit, quality, compliance, delivery and return exposure. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Swedish demand and comparables, plus a SEK margin model with returns inside it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month deal calendar with range separation from your full-price channels."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Swedish catalogue, honest imagery and bundles fixed before campaigns."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Deal events and visibility for proven lines, timed to season."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Quality, returns and delivery watched weekly, then more categories."
  }
];

const fitRows = [
  {
    "goal": "Move clearance without brand damage",
    "fit": "Separated ranges and honest deal framing."
  },
  {
    "goal": "Launch useful low-price lines",
    "fit": "Demonstration-led Swedish listings and bundles."
  },
  {
    "goal": "Cut return losses",
    "fit": "Scale-honest photos, real specifications, delist rules."
  },
  {
    "goal": "Win Black Week and Christmas",
    "fit": "Stock, compliance and creative ready months ahead."
  },
  {
    "goal": "Price deals lawfully",
    "fit": "Verified reference prices and SEK margin models."
  },
  {
    "goal": "Enter Sweden at low risk",
    "fit": "Swedish copy, VAT, EPR and GPSR handled properly."
  },
  {
    "goal": "Build bigger baskets",
    "fit": "Multiples, bundles and delivery thresholds."
  },
  {
    "goal": "Expand across the Nordics",
    "fit": "One governed catalogue, country by country."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-basket-shopping",
    "title": "Bargain-First Thinking",
    "body": "We start from delivered price and work backwards to range."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About Quality",
    "body": "A cheap product that comes back is the most expensive line you own."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Catalogue Discipline",
    "body": "Specifications treated as promises, not decoration."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "We Protect Standing",
    "body": "Complaints, returns and delivery monitored weekly."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Calendar Discipline",
    "body": "Swedish seasons planned while stock can still arrive."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "Return causes and net margin drive the range."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "SEK profit after commission, freight and returns."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "Deal, marketplace and own-store ranges kept deliberate."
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
    "name": "Home-gadget seller",
    "sub": "Fyndiq — home and kitchen",
    "img": "/images/lon-channel-store.webp",
    "alt": "A woman packing a shoe into a box among parcels and a laptop",
    "gallery": "Returns brought under control",
    "challenge": "Clever products returned because photographs exaggerated their size.",
    "services": "Specification rebuild, imagery and bundles.",
    "strategy": "Scale references, Swedish dimensions and multiples that carry freight.",
    "result": "Fewer returns and baskets worth shipping.",
    "metrics": [
      {
        "value": "Fewer",
        "label": "Returns"
      },
      {
        "value": "Larger",
        "label": "Baskets"
      },
      {
        "value": "Healthier",
        "label": "Net margin"
      }
    ]
  },
  {
    "name": "Audio accessories range",
    "sub": "Fyndiq — electronics",
    "img": "/images/uk-ind-electronics.webp",
    "alt": "Headphones and round speakers arranged on slatted wooden shelving",
    "gallery": "Compliant deal lines",
    "challenge": "Imported accessories priced before GPSR, labelling or EPR were checked.",
    "services": "Compliance review, catalogue and campaigns.",
    "strategy": "Documented lines only, honest battery claims and seasonal deals.",
    "result": "A smaller range that could actually stay listed.",
    "metrics": [
      {
        "value": "Fewer",
        "label": "Flagged lines"
      },
      {
        "value": "Clearer",
        "label": "Specifications"
      },
      {
        "value": "Steadier",
        "label": "Ratings"
      }
    ]
  },
  {
    "name": "Beauty clearance brand",
    "sub": "Fyndiq — beauty",
    "img": "/images/bty-merchandising.webp",
    "alt": "Skincare tube, orange jar, perfume and jade roller on striped cloth",
    "gallery": "Clearance without brand damage",
    "challenge": "End-of-line beauty discounting against the brand's own full-price store.",
    "services": "Range separation, bundles and timing.",
    "strategy": "Sets built for occasions, expiry checked and reference prices verified.",
    "result": "Stock cleared without training every customer to wait.",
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
    <div className="fyn-card-head">
      <span className="fyn-tile fyn-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="fyn-list-card">
      <div className="fyn-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function FyndiqSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero fyn-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Fyndiq Seller Management</Pill>
              <h1>Fyndiq Seller Management for Bargains Sweden Can Trust</h1>
              <p className="lead">Fyndiq is Sweden's bargain habit: shoppers arrive expecting a deal, compare the delivered price in seconds and buy useful things in multiples when the offer feels honest. That makes it a sharp channel for home, beauty, accessories and seasonal lines — and an unforgiving one for inflated reference prices, vague specifications or slow delivery. We build deal ranges that stay profitable in SEK after returns, not just busy during a campaign.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row fyn-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Fyndiq audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="fyn-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/tli-discount.webp"
                  alt="A black-gloved hand holding a fan of blank red and white price tags"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="fyn-hero-stats">
                {heroStats.map((s) => (
                  <div className="fyn-hero-stat" key={s.label}>
                    <span className="fyn-hero-stat-icon">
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
      <section className="section fyn-page">
        <div className="container">
          <div className="fyn-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Fyndiq seller challenges we solve</h2>
            <p className="lead">Most stalled bargain sellers have a trust or arithmetic problem dressed up as a traffic one. The photograph oversold the product, or freight ate the discount.</p>
          </div>
          <div className="fyn-prob-grid">
            {problems.map((pr) => (
              <article className="fyn-prob-card" key={pr.title}>
                <span className="fyn-tile fyn-tile-orange fyn-tile-lg">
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
      <section className="section section-soft fyn-page">
        <div className="container">
          <div className="fyn-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Fyndiq services</h2>
            <p className="lead">Eight services in the order a deal marketplace judges you: range and quality, Swedish catalogue, then discovery, campaigns and baskets worth shipping.</p>
          </div>
          <div className="fyn-services-grid">
            {services.map((sv) => (
              <article className="fyn-service-card" key={sv.num}>
                <p className="fyn-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="fyn-closing">Selling through other Swedish and Nordic marketplaces too? See <Link href="/platforms/">all platforms we support</Link> for the wider picture.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft fyn-page">
        <div className="container">
          <div className="fyn-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Bargain-marketplace account management</h2>
            <p className="lead">Daily operations under bargain expectations — stock on hero deals, fast tracked dispatch, Swedish customer care and returns treated as product feedback.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="fyn-closing">The same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, with a quality gate in front of it.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section fyn-page">
        <div className="container">
          <div className="fyn-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Dimensions, materials, limits and what's in the box are the listing. On low-price goods, one misleading photograph can return more margin than the campaign made.</p>
          </div>
          <div className="fyn-ops-grid">
            {catalogCards.map((c) => (
              <article className="fyn-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="fyn-closing">On many deal ranges we review, the real dimensions live nowhere a shopper can see them. Putting scale in the first image is cheaper than the returns.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft fyn-page">
        <div className="container">
          <div className="fyn-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Fyndiq search &amp; organic visibility</h2>
            <p className="lead">Discovery mixes category browsing, problem-led Swedish search and seasonal deal moments. The shopper is hunting value, not your brand name.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="fyn-closing">Marketplace search and web search are different disciplines, and Swedish wording binds both. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  fyn-page">
        <div className="container">
          <div className="fyn-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Fyndiq advertising &amp; deal growth</h2>
            <p className="lead">Campaigns and visibility work when the line is proven and the discount is real. Timing to paydays and Swedish seasons beats raw spend.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="fyn-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page, always modelled against net margin.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft fyn-page">
        <div className="container">
          <div className="fyn-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; bargain creative</h2>
            <p className="lead">Scale-honest, demonstrative and exactly what ships. Eight asset types below, in the order they usually matter to a bargain shopper.</p>
          </div>
          <div className="fyn-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="fyn-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="fyn-bullets-card">
            <div className="fyn-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="fyn-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section fyn-page fyn-navy">
        <div className="container">
          <div className="fyn-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; basket performance optimization</h2>
            <p className="lead">You do not control the marketplace checkout, so conversion is upstream: a believable delivered price, a product shown at real size and a basket that carries its freight.</p>
          </div>
          <div className="fyn-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="fyn-journey-item">
                <h4 className="fyn-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right fyn-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="fyn-conv-grid">
            {conversionCards.map((c) => (
              <article className="fyn-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list fyn-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="fyn-closing fyn-closing-navy">A slightly smaller discount on a product that stays bought out-earns a headline deal that comes back. Returns are the real media cost here.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  fyn-page">
        <div className="container">
          <div className="fyn-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Operations, quality &amp; seller performance</h2>
            <p className="lead">The monitoring layer. Complaints, return causes, delivery times and reference-price accuracy affect standing far more than a star rating alone.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section fyn-page">
        <div className="container">
          <div className="fyn-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, seasons &amp; deal peaks</h2>
            <p className="lead">The calendar runs on spring cleaning, summer and garden, back to school, Black Week, Christmas and January sales — planned with compliant stock already in the country.</p>
          </div>
          <div className="fyn-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="fyn-timeline-item">
                <h4 className="fyn-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right fyn-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="fyn-ops-grid">
            {campaignCards.map((c) => (
              <article className="fyn-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="fyn-closing">Black Week is won on compliant stock and honest prices prepared months earlier, not on reference prices invented during the peak.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft fyn-page">
        <div className="container">
          <div className="fyn-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Fyndiq growth process</h2>
            <p className="lead">Six steps, with sample quality and compliance deliberately first. Photographing a gadget you may not lawfully sell is money spent in the wrong order.</p>
          </div>
          <div className="fyn-steps-grid">
            {steps.map((st) => (
              <article className="fyn-step-card" key={st.num}>
                <p className="fyn-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="fyn-closing">Promoting a weak product harder only returns it faster. Quality and specifications come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section fyn-page">
        <div className="container">
          <div className="fyn-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Fyndiq services by business goal</h2>
            <p className="lead">Start from the outcome: clear end-of-line stock, launch a useful low-price range, or stop returns eating the deal.</p>
          </div>
          <div className="fyn-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`fyn-compare-row${i % 2 === 1 ? " fyn-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft fyn-page">
        <div className="container">
          <div className="fyn-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Fyndiq</h2>
            <p className="lead">Eight reasons you can check. Ask us which of your lines we would refuse to discount, and why — that answer tells you more than a portfolio.</p>
          </div>
          <div className="fyn-why-grid">
            {whyUs.map((w) => (
              <article className="fyn-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section fyn-page">
        <div className="container">
          <div className="fyn-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Fyndiq results &amp; case studies</h2>
            <p className="lead">Three illustrative engagement patterns for home gadgets, accessories and beauty in Sweden — directional outcomes only, never guaranteed sales or margins. Full write-ups on the case studies page.</p>
          </div>
          <div className="fyn-case-grid">
            {cases.map((c) => (
              <article className="fyn-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="fyn-case-sub">{c.sub}</p>
                <Image className="fyn-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="fyn-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="fyn-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="fyn-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="fyn-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="fyn-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="fyn-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="fyn-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row fyn-case-btns">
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
      <section className="section fyn-page">
        <div className="container">
          <div className="fyn-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Fyndiq FAQs</h2>
            <p className="lead">Eight questions that come up in most Fyndiq conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section fyn-page final-cta-blue fyn-cta">
        <div className="container">
          <h2>Find out which lines can carry a real bargain</h2>
          <p className="lead">Book a Fyndiq audit. We will review range fit, Swedish listings, reference prices, quality and return exposure, delivery and compliance, and tell you which lines belong in a deal feed, which belong elsewhere and which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row fyn-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Fyndiq audit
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

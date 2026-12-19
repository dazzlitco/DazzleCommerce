import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Belk Seller Management | Curated US Department Store Marketplace",
  description: "Belk seller management for apparel, shoes, beauty and home brands: curated marketplace fit, US sizing, drop-ship service, promotions, returns and margin.",
  alternates: { canonical: "https://dazzlecommerce.com/belk-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/belk-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Belk Seller Management | Curated US Department Store Marketplace",
    description: "Belk seller management for apparel, shoes, beauty and home brands: curated marketplace fit, US sizing, drop-ship service, promotions, returns and margin.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Belk Seller Management | Curated US Department Store Marketplace",
    description: "Belk seller management for apparel, shoes, beauty and home brands: curated marketplace fit, US sizing, drop-ship service, promotions, returns and margin.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Is Belk an open marketplace anyone can join?",
    "a": "Treat it as curated, not open. Belk is a US department-store retailer with a defined customer and assortment, and third-party or drop-ship routes, categories and onboarding terms must be verified for your brand before any catalogue work. Acceptance is Belk's decision."
  },
  {
    "q": "Which brands fit Belk best?",
    "a": "Apparel, shoes, accessories, beauty, home and seasonal ranges with US sizing, dependable stock, department-store presentation and margin that survives promotional cadence. A commodity gadget with no brand story is usually in the wrong building."
  },
  {
    "q": "Do we ship the orders ourselves?",
    "a": "In many third-party and drop-ship arrangements, yes — from US stock, to the retailer's dispatch, packaging, tracking and returns standards. Confirm the exact fulfilment model in your agreement before pricing anything."
  },
  {
    "q": "How do fees generally work?",
    "a": "Typically commission or negotiated commercial terms that vary by category and agreement, plus freight, returns, markdown or promotional funding where applicable, and the cost of meeting service levels. We model the agreement you are actually offered, not a number from a blog."
  },
  {
    "q": "What does the promotional calendar do to margin?",
    "a": "Department-store shoppers expect events, coupons and seasonal offers. If full price is your only profitable price, the channel will hurt. We plan promotional depth by line before the season, not during it."
  },
  {
    "q": "Can a non-US brand sell on Belk?",
    "a": "Possibly, but US entity, tax, banking, inventory location, product compliance, labelling and returns arrangements all need answers first. Cross-border parcel delivery rarely meets department-store service expectations."
  },
  {
    "q": "Will Belk cannibalise our other US channels?",
    "a": "It can if the same lines, prices and promotions run everywhere. We differentiate assortment, colours, bundles and event timing so Belk adds a customer rather than moving one."
  },
  {
    "q": "What should we fix before applying?",
    "a": "US size charts, fibre and care content, image quality, stock accuracy, dispatch times and a margin model that includes returns. A curated buyer notices all five quickly."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-shirt",
    "value": "Department store",
    "label": "Apparel-led assortment"
  },
  {
    "icon": "fa-solid fa-gem",
    "value": "Curated",
    "label": "Fit before listings"
  },
  {
    "icon": "fa-solid fa-flag-usa",
    "value": "United States",
    "label": "US sizes, US service"
  },
  {
    "icon": "fa-solid fa-tags",
    "value": "Event-driven",
    "label": "Promotions planned in"
  }
];

const heroChecks = [
  "Curated, not open: third-party and drop-ship eligibility, categories and terms are verified for your brand first, and acceptance is never ours to promise",
  "Department-store standards applied to sizing, fabric, care, imagery, dispatch and returns — the details a Belk shopper compares against the store down the road",
  "Margin modelled with commission or negotiated terms, freight, returns and promotional depth in it, because an event calendar is part of the price"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "Applying like it is an open marketplace",
    "body": "A commodity catalogue pitched to a curated department-store buyer."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "European sizes in a US store",
    "body": "Size charts, shoe widths and conversions left for the customer to guess."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Fibre and care content missing",
    "body": "Fabric, lining, care and country-of-origin detail absent from the listing."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Flat-lay images that hide the fit",
    "body": "No on-model view, no scale, no idea how the garment actually hangs."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Stock that exists only in a spreadsheet",
    "body": "Sizes sold through elsewhere still showing as available."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotions discovered, not planned",
    "body": "Event depth eating margin nobody had modelled."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Slow dispatch beside store expectations",
    "body": "Marketplace habits applied to a retailer judged on service."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Returns with no root cause",
    "body": "Fit, colour and quality returns lumped together and never fixed."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Colour names nobody searches",
    "body": "Poetic shade names with no standard colour attribute behind them."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Seasonal stock arriving after the event",
    "body": "Swim, back-to-school and holiday lines missing their moment."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "Same offer on every US channel",
    "body": "Identical price and promotion everywhere, so no channel adds anything."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Beauty and home treated as apparel",
    "body": "Ingredients, dimensions and materials skipped because the template was clothing."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Belk Account & Curation Management",
    "href": "/ecommerce-management/",
    "body": "Eligibility, brand presentation, agreement terms and the trading rhythm once a range is accepted."
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Listing & Catalog Management",
    "body": "Sizes, widths, fabric, care, colour and imagery for apparel, shoes, beauty, accessories and home."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Belk SEO & Discovery",
    "href": "/ecommerce-seo/",
    "body": "Research built on occasion, fit, fabric, size and the words US department-store shoppers use."
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Promotions & Event Trading",
    "href": "/ecommerce-ppc/",
    "body": "Event and seasonal offers modelled by line, so visibility does not quietly erase margin."
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Seasonal Assortment Management",
    "body": "Spring dresses, swim, back to school, holiday and clearance planned as a retail year."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Apparel Photography & Creative",
    "href": "/ecommerce-creative-content/",
    "body": "On-model, detail and lifestyle imagery that answers fit before the parcel ships."
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Conversion & Basket Optimization",
    "href": "/conversion-rate-optimization/",
    "body": "Right size, clear fabric and sensible outfitting without discounting everything."
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & US Channel Expansion",
    "href": "/ecommerce-marketing/",
    "body": "Sell-through and returns by size, plus a route across US department stores and marketplaces."
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Keyword research from occasion, fit, fabric, neckline, rise, width and size",
      "Competitor assortment and promotional-price analysis in your category",
      "Compliance mapping: fibre and care labelling, origin, safety rules and US product requirements"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Titles with brand, style, key fabric or feature and fit where it matters",
      "Full size charts with measurements, not only S, M and L",
      "Fabric, lining, care, model height and the size worn",
      "Beauty ingredients and home dimensions given the same rigour as apparel"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalogue Structure",
    "items": [
      "Sizes and colours grouped under one style the way shoppers filter",
      "Petite, regular, tall and plus kept distinct and findable",
      "Sets, separates and coordinates linked without confusing the buy",
      "Seasonal and clearance lines separated from core range"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Sell-through, size availability and returns tracked by style and size",
      "Return reasons feeding size-chart and image fixes",
      "Broken size runs promoted or cleared deliberately",
      "Content refreshed ahead of each retail season"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Account management — curation file, range and brand presentation",
    "Catalogue, size and colour maintenance included",
    "Pricing and promotional monitoring across US competitors"
  ],
  [
    "Customer care coordination to department-store expectations",
    "Dispatch, tracking and stock-accuracy monitoring",
    "Returns handling with fit and quality root-cause tracking"
  ],
  [
    "Event and seasonal campaign maintenance",
    "Reporting on sell-through, returns and net margin",
    "Optimization queued weekly and prioritised by season"
  ]
];

const organicLists: string[][] = [
  [
    "Search terms from occasion, fit, fabric and size",
    "Titles with style and defining feature up front",
    "Attribute completeness, which feeds size and colour filters"
  ],
  [
    "Category placement and variant structure done properly",
    "On-model imagery as a click-through factor",
    "Ratings handled without incentives that break retailer rules"
  ],
  [
    "Price against comparable brands, promotions included",
    "Seasonal content refreshed before the event, not after",
    "Competitor tracking across US department stores"
  ]
];

const paidLists: string[][] = [
  [
    "Offer construction by margin, stock and size depth",
    "Sponsored or featured visibility where the program offers it",
    "Outfits and coordinates that lift basket honestly"
  ],
  [
    "Timing built around spring, swim, back to school and holiday events",
    "Creative and copy prepared for every event",
    "New-season launch separated from clearance activity"
  ],
  [
    "Discount depth modelled against terms, freight and returns",
    "Budget split across Belk and adjacent US channels",
    "Promotion measured on net margin, not units alone"
  ]
];

const healthLists: string[][] = [
  [
    "Ratings, fit complaints and quality-signal monitoring",
    "Listing status — suppressed styles, missing sizes or bad data",
    "Dispatch, tracking and cancellation performance"
  ],
  [
    "Returns tracking by size, with cause analysis",
    "Stock accuracy and broken-size-run monitoring",
    "Promotional-price monitoring across US retailers"
  ],
  [
    "Compliance maintenance: labelling, origin, safety and tax arrangements",
    "Retail calendar and event-deadline awareness",
    "Operational reporting with an exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/uk-ind-fashion.webp",
    "alt": "Rails of patterned dresses beneath fashion sketches in a boutique",
    "title": "Dresses & occasion"
  },
  {
    "img": "/images/usa-ind-jewelry.webp",
    "alt": "Gold necklaces and bracelets arranged on a cream cushion",
    "title": "Jewellery & accessories"
  },
  {
    "img": "/images/usa-ind-beauty.webp",
    "alt": "Pastel skincare and beauty bottles on pale wooden shelves",
    "title": "Beauty counters"
  },
  {
    "img": "/images/usa-ind-home.webp",
    "alt": "Grey sofa and coffee table before tall windows over a city",
    "title": "Home & living"
  },
  {
    "img": "/images/ecommerce-creative-content-aurelia-studio.webp",
    "alt": "Woman in a white top and striped trousers against a teal wall",
    "title": "On-model fit"
  },
  {
    "img": "/images/usa-ind-sports.webp",
    "alt": "A group exercising with resistance bands in a dark gym",
    "title": "Active & athleisure"
  },
  {
    "img": "/images/usa-journey-discover.webp",
    "alt": "Two women with shopping bags looking at their phones",
    "title": "The Belk shopper"
  },
  {
    "img": "/images/usa-journey-deliver.webp",
    "alt": "A courier with a parcel knocking at a house door",
    "title": "Delivery & returns"
  }
];

const creativeLists: string[][] = [
  [
    "On-model front, back and movement views",
    "Fabric, lining and detail close-ups",
    "Size-chart and fit graphics shoppers can actually read",
    "Lifestyle context for occasion, work and weekend"
  ],
  [
    "Colour-accurate imagery across every shade",
    "Holiday, swim and back-to-school campaign creative",
    "Brand presentation held to department-store standard",
    "Short clips that show drape and fit, not slogans"
  ]
];

const journeyLabels = [
  "Occasion or need",
  "Style and size",
  "Fit check",
  "Event purchase"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Price against comparable brands, events included",
      "Core styles beside seasonal fashion lines",
      "Promotion depth planned by line, not panic"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "On-model imagery that survives comparison",
      "Measurements, fabric and care in plain sight",
      "Size availability kept honest in peak"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Accurate colour and fabric description",
      "Clear delivery and returns expectations",
      "Reviews answered, fit problems fixed"
    ]
  },
  {
    "title": "Retention",
    "items": [
      "Coordinates and outfits customers complete",
      "New-season reasons to return",
      "Habit built on fit, not only coupons"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "Curation & terms",
  "Catalogue ready",
  "Season launch",
  "Event peak",
  "Clearance"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "US Retail Calendar",
    "items": [
      "Spring and Easter, Mother's Day, swim, back to school, Black Friday and holiday",
      "Ranges built around real department-store occasions",
      "Stock and carrier capacity planned against peak"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion Mechanics",
    "items": [
      "Offers with modelled net margin and returns exposure",
      "Markdown cadence by style and size depth",
      "Price monitoring across retailers during events"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Campaign Traffic",
    "items": [
      "Visibility scaled for accepted categories only",
      "Imagery and copy refreshed ahead of peak",
      "New lines supported inside seasonal traffic"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Peak",
    "items": [
      "Net margin after terms, freight and returns",
      "Size curve learnings from event buyers",
      "Clearance planned before stock becomes a problem"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Curation fit, sizing, labelling, imagery, stock and fulfilment. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Demand and competitor analysis, plus a margin model with terms, freight, returns and events in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month retail calendar, with assortment and promotional owners named."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Catalogue, size charts and imagery fixed before any event is pushed."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Seasonal events and visibility timed to the department-store year."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Fit returns, size availability and delivery monitored weekly, then more categories where accepted."
  }
];

const fitRows = [
  {
    "goal": "Find out if your brand fits",
    "fit": "Curation and category review before spend, with a plain answer."
  },
  {
    "goal": "Fix sizing and returns",
    "fit": "Measurements, model detail and fit imagery rebuilt for US shoppers."
  },
  {
    "goal": "Improve store discovery",
    "fit": "Search, filters and attribute completeness by size and colour."
  },
  {
    "goal": "Trade the event calendar",
    "fit": "Promotional depth planned by line before the season opens."
  },
  {
    "goal": "Win a retail season",
    "fit": "Stock and content ready before swim, school or holiday."
  },
  {
    "goal": "Protect service standing",
    "fit": "Dispatch, stock accuracy and returns monitoring with escalation."
  },
  {
    "goal": "Enter the US properly",
    "fit": "US stock, labelling, tax and returns arrangements answered first."
  },
  {
    "goal": "Expand across US retail",
    "fit": "One governed catalogue across department stores and marketplaces."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-basket-shopping",
    "title": "Department-Store Thinking",
    "body": "We start from the customer and the buyer, then build the listings to belong there."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About Curation",
    "body": "Acceptance is Belk's call and not ours to promise; we say so first."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Catalogue Discipline",
    "body": "Sizes, fabric and care treated as selling data, not admin."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "We Protect Standing",
    "body": "Dispatch, stock accuracy and fit returns monitored weekly."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Calendar Discipline",
    "body": "Seasons planned while stock can still be made and shipped."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "Sell-through by size and return causes drive decisions."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Net margin after events, freight and returns — less flattering, more useful."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "Department stores, marketplaces and your own store from one catalogue."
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
    "sub": "Belk — dresses",
    "img": "/images/can-ind-fashion.webp",
    "alt": "Rails of pink, orange and purple dresses in a clothing store",
    "gallery": "Fit rebuild",
    "challenge": "Good dresses listed with home-market sizes and no measurements.",
    "services": "Sizing, catalogue and on-model content.",
    "strategy": "US size charts, model height and size worn, fabric and care in full.",
    "result": "Fewer fit returns and steadier event sell-through.",
    "metrics": [
      {
        "value": "Fewer",
        "label": "Fit returns"
      },
      {
        "value": "Higher",
        "label": "Conversion"
      },
      {
        "value": "Cleaner",
        "label": "Size curve"
      }
    ]
  },
  {
    "name": "Tailoring label",
    "sub": "Belk — workwear",
    "img": "/images/ecommerce-creative-content-aurelia-studio-product.webp",
    "alt": "A woman with long hair wearing a black blazer",
    "gallery": "Assortment focus",
    "challenge": "A wide catalogue pitched where only the workwear core belonged.",
    "services": "Curation file, range editing and promotions.",
    "strategy": "A tighter range, coordinates linked and event depth modelled by line.",
    "result": "A range a buyer could say yes to, traded without margin surprises.",
    "metrics": [
      {
        "value": "Tighter",
        "label": "Range"
      },
      {
        "value": "Healthier",
        "label": "Net margin"
      },
      {
        "value": "Steadier",
        "label": "Ratings"
      }
    ]
  },
  {
    "name": "Home range",
    "sub": "Belk — living",
    "img": "/images/dub-ind-home.webp",
    "alt": "Pale sofa and round coffee table beside tall garden windows",
    "gallery": "Season readiness",
    "challenge": "Seasonal home lines planned on average demand and late imagery.",
    "services": "Forecasting, dimensions and campaign planning.",
    "strategy": "Stock committed ahead of holiday, dimensions and materials complete.",
    "result": "Availability when the event traffic actually arrived.",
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
        "value": "Larger",
        "label": "Basket size"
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
    <div className="bel-card-head">
      <span className="bel-tile bel-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="bel-list-card">
      <div className="bel-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function BelkSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero bel-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Belk Seller Management</Pill>
              <h1>Belk Seller Management for Brands That Belong in a Department Store</h1>
              <p className="lead">Belk is a long-standing US department-store retailer, rooted in the Southeast and trading well beyond it online. Its shopper comes for dresses, shoes, beauty, home and the event calendar — and expects store standards from whoever ships the parcel. Third-party routes here are curated rather than open, which is exactly the value: less noise, a defined customer, and a buyer who has already said your brand belongs. We earn that yes properly, then trade the retail year.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row bel-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Belk audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="bel-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/usa-ind-fashion.webp"
                  alt="Clothing rails of colourful dresses and shirts in a warmly lit store"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="bel-hero-stats">
                {heroStats.map((s) => (
                  <div className="bel-hero-stat" key={s.label}>
                    <span className="bel-hero-stat-icon">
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
      <section className="section bel-page">
        <div className="container">
          <div className="bel-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Belk seller challenges we solve</h2>
            <p className="lead">Most stalled Belk ambitions fail before marketing: the wrong assortment, home-market sizing, or margin that cannot survive an event. Curation rewards brands that arrive retail-ready.</p>
          </div>
          <div className="bel-prob-grid">
            {problems.map((pr) => (
              <article className="bel-prob-card" key={pr.title}>
                <span className="bel-tile bel-tile-orange bel-tile-lg">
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
      <section className="section section-soft bel-page">
        <div className="container">
          <div className="bel-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Belk services</h2>
            <p className="lead">Eight services in the order a department-store buyer will judge you: fit and terms, a complete catalogue, then discovery, events and repeat purchase.</p>
          </div>
          <div className="bel-services-grid">
            {services.map((sv) => (
              <article className="bel-service-card" key={sv.num}>
                <p className="bel-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="bel-closing">Selling through other US department stores and marketplaces too? See <Link href="/platforms/">all platforms we support</Link> for the wider picture.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft bel-page">
        <div className="container">
          <div className="bel-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Department-store account management</h2>
            <p className="lead">Daily operations under retailer expectations — accurate sizes, fast dispatch from US stock, careful customer care and returns handled without drama.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="bel-closing">The same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, with a curation gate in front of it.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section bel-page">
        <div className="container">
          <div className="bel-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Size, width, fabric, care and colour are the listing. In apparel, missing data is not a conversion leak; it is next week's return parcel.</p>
          </div>
          <div className="bel-ops-grid">
            {catalogCards.map((c) => (
              <article className="bel-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="bel-closing">On many apparel ranges we review, the measurements live only in a tech pack nobody published. Putting them in the listing is cheaper than the returns.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft bel-page">
        <div className="container">
          <div className="bel-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Belk search &amp; organic visibility</h2>
            <p className="lead">Discovery mixes occasion and brand search, category filters and seasonal events. If your sizes and colours are not structured, filters cannot find you.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="bel-closing">Store search and web search are different disciplines, and size filters bind both. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  bel-page">
        <div className="container">
          <div className="bel-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Belk promotions &amp; paid growth</h2>
            <p className="lead">Paid and featured levers depend on the program you are in, and the event calendar does most of the work. Timing and depth beat spend.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="bel-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page, always inside the retail calendar.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft bel-page">
        <div className="container">
          <div className="bel-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; apparel creative</h2>
            <p className="lead">Imagery must answer fit, fabric and colour before the parcel ships. Eight asset types below, in the order they usually matter to a department-store shopper.</p>
          </div>
          <div className="bel-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="bel-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="bel-bullets-card">
            <div className="bel-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="bel-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section bel-page bel-navy">
        <div className="container">
          <div className="bel-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; basket performance optimization</h2>
            <p className="lead">You do not control checkout or the store's promotions, so conversion is upstream: the right size, honest fabric, a complete outfit and stock that exists.</p>
          </div>
          <div className="bel-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="bel-journey-item">
                <h4 className="bel-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right bel-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="bel-conv-grid">
            {conversionCards.map((c) => (
              <article className="bel-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list bel-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="bel-closing bel-closing-navy">A customer who trusts your fit buys the next season at full price. Accurate sizes quietly out-earn deeper coupons.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  bel-page">
        <div className="container">
          <div className="bel-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Operations, service &amp; seller performance</h2>
            <p className="lead">The monitoring layer. Dispatch, cancellations, stock accuracy and fit returns affect standing far more than a star rating alone.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section bel-page">
        <div className="container">
          <div className="bel-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, events &amp; retail peaks</h2>
            <p className="lead">The calendar runs on spring occasions, Mother's Day, swim, back to school, Black Friday, holiday and clearance — planned while stock can still be made.</p>
          </div>
          <div className="bel-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="bel-timeline-item">
                <h4 className="bel-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right bel-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="bel-ops-grid">
            {campaignCards.map((c) => (
              <article className="bel-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="bel-closing">Swim, school and holiday are won on stock and catalogue prepared months earlier, not on discounts invented during the event.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft bel-page">
        <div className="container">
          <div className="bel-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Belk growth process</h2>
            <p className="lead">Six steps, with curation fit deliberately first. Photographing a range a buyer will not take is money spent in the wrong order.</p>
          </div>
          <div className="bel-steps-grid">
            {steps.map((st) => (
              <article className="bel-step-card" key={st.num}>
                <p className="bel-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="bel-closing">Promoting an incomplete catalogue harder only generates returns faster. Fit and data come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section bel-page">
        <div className="container">
          <div className="bel-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Belk services by business goal</h2>
            <p className="lead">Start from the outcome: a credible application, fewer fit returns, or a season traded without margin surprises.</p>
          </div>
          <div className="bel-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`bel-compare-row${i % 2 === 1 ? " bel-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft bel-page">
        <div className="container">
          <div className="bel-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Belk</h2>
            <p className="lead">Eight reasons you can check. Ask us which of your lines we would leave out of the pitch, and why — that answer tells you more than a portfolio.</p>
          </div>
          <div className="bel-why-grid">
            {whyUs.map((w) => (
              <article className="bel-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section bel-page">
        <div className="container">
          <div className="bel-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Belk results &amp; case studies</h2>
            <p className="lead">Three illustrative engagement patterns for womenswear, workwear and home in the US — directional outcomes only, never guaranteed results or acceptance. Full write-ups on the case studies page.</p>
          </div>
          <div className="bel-case-grid">
            {cases.map((c) => (
              <article className="bel-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="bel-case-sub">{c.sub}</p>
                <Image className="bel-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="bel-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="bel-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="bel-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="bel-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="bel-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="bel-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="bel-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row bel-case-btns">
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
      <section className="section bel-page">
        <div className="container">
          <div className="bel-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Belk FAQs</h2>
            <p className="lead">Eight questions that come up in most Belk conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section bel-page final-cta-blue bel-cta">
        <div className="container">
          <h2>Find out whether your brand belongs at Belk</h2>
          <p className="lead">Book a Belk audit. We will review curation fit, sizing, labelling, imagery, stock, fulfilment and event margin, and tell you which lines belong here, which belong elsewhere and which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row bel-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Belk audit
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

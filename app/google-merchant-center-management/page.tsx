import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Google Merchant Center Management Agency | Google Shopping Growth",
  description: "Google Merchant Center management: product feed optimisation, free listings, Shopping and Performance Max ads, disapproval and suspension recovery, GTIN, shipping and tax data quality.",
  alternates: { canonical: "https://dazzlecommerce.com/google-merchant-center-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/google-merchant-center-management/",
    siteName: "Dazzle Commerce",
    title: "Google Merchant Center Management Agency | Google Shopping Growth",
    description: "Google Merchant Center management: product feed optimisation, free listings, Shopping and Performance Max ads, disapproval and suspension recovery, GTIN, shipping and tax data quality.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Google Merchant Center Management Agency | Google Shopping Growth",
    description: "Google Merchant Center management: product feed optimisation, free listings, Shopping and Performance Max ads, disapproval and suspension recovery, GTIN, shipping and tax data quality.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Is Google Merchant Center a marketplace with its own checkout?",
    "a": "In most markets, no. Merchant Center is the product-data hub that feeds free listings on Google and Shopping and Performance Max ads; shoppers normally click through to your own store to buy. That makes your product pages, price, shipping and checkout part of the channel, not someone else's problem."
  },
  {
    "q": "What does Google Merchant Center cost?",
    "a": "Free listings are free to show, and there is no commission on a sale in the standard model. Shopping and Performance Max ads are paid media, generally charged per click, so cost depends on your bids, budgets and competition. We model margin after ad spend, shipping and returns before scaling anything."
  },
  {
    "q": "Can you guarantee our account or products will be approved?",
    "a": "No, and nobody honestly can. Approval sits with Google and its shopping policies. We fix the causes we can control — feed accuracy, website trust signals, shipping and returns information, and policy fit — and prepare a clean review request, but the decision and timing are Google's."
  },
  {
    "q": "Why are our products disapproved, or our account suspended?",
    "a": "Common causes are mismatched price or availability between feed and website, missing or incorrect GTINs, unclear shipping, tax or returns information, restricted products, and misrepresentation flags on the site itself. We diagnose at item and account level before requesting a review, because repeated blind appeals rarely help."
  },
  {
    "q": "Do we need GTINs and complete product identifiers?",
    "a": "For most branded products, yes — correct GTINs, brand and manufacturer part numbers help Google match and trust your offers, and missing or invented identifiers can limit or disapprove listings. Genuinely identifier-free products are handled differently; we map which is which rather than faking data."
  },
  {
    "q": "What is the difference between free listings and Shopping ads?",
    "a": "Both draw on the same Merchant Center feed. Free listings can appear across Google surfaces without media cost, while Shopping and Performance Max campaigns buy additional, controllable visibility. A clean feed improves both, which is why feed work usually comes before bigger budgets."
  },
  {
    "q": "Can one feed serve several countries and languages?",
    "a": "Often, with the right structure — target countries, languages, currencies, shipping services and tax settings configured per market, and titles localised rather than machine-copied. Delivery times and landed costs must stay honest in each market, or disapprovals and returns follow."
  },
  {
    "q": "Who owns the Merchant Center account and feed?",
    "a": "You do, always. The account, feed, product history and linked Google Ads data sit with your business. We operate with the access you grant, document the setup, and hand it over cleanly if the relationship ends."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-database",
    "value": "One feed",
    "label": "Free + paid listings"
  },
  {
    "icon": "fa-solid fa-bag-shopping",
    "value": "Google Shopping",
    "label": "Search-led demand"
  },
  {
    "icon": "fa-solid fa-shield-halved",
    "value": "Policy-led",
    "label": "Approvals & health"
  },
  {
    "icon": "fa-solid fa-arrow-up-right-from-square",
    "value": "Your store",
    "label": "Checkout & customer"
  }
];

const heroChecks = [
  "Honest model first: in most markets Merchant Center is not a checkout marketplace — it sends shoppers to your store, so feed, product pages and checkout have to agree",
  "Product data built to Google's specification — titles, GTINs, images, price, availability, shipping and tax — for free listings and Shopping ads alike",
  "Disapprovals and suspensions worked at root cause, with no guarantee of approval promised, because that decision is Google's"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-ban",
    "title": "Products disapproved",
    "body": "Items rejected for price or availability mismatches, missing identifiers or policy flags nobody has diagnosed."
  },
  {
    "icon": "fa-solid fa-triangle-exclamation",
    "title": "Account suspended",
    "body": "A misrepresentation or policy suspension stopping every listing, with appeals sent before anything was fixed."
  },
  {
    "icon": "fa-solid fa-barcode",
    "title": "GTIN and identifier gaps",
    "body": "Missing, wrong or invented GTINs limiting matching and quietly suppressing branded products."
  },
  {
    "icon": "fa-solid fa-arrows-rotate",
    "title": "Feed out of sync",
    "body": "Prices, stock and promotions on Google lagging the website, earning disapprovals and angry clicks."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Titles nobody searches",
    "body": "Internal product names instead of the brand, model and attribute terms shoppers type into Google."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Images that fail policy",
    "body": "Watermarks, promotional overlays, tiny files or lifestyle shots where a clean product image is required."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Shipping and tax unclear",
    "body": "Missing shipping services, delivery times or tax settings, especially painful across borders and in the US."
  },
  {
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Ads spending blind",
    "body": "Performance Max absorbing budget with no feed segmentation, margin view or product-level control."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotions not showing",
    "body": "Sale prices and promotions set on the site but never structured so Google can display them."
  },
  {
    "icon": "fa-solid fa-store-slash",
    "title": "Website trust gaps",
    "body": "Returns, contact or business information too thin for Google's shopping policies to accept."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "No product-level view",
    "body": "Reporting by campaign only, so losing products hide inside an apparently healthy account."
  },
  {
    "icon": "fa-solid fa-globe",
    "title": "Markets copy-pasted",
    "body": "One country's feed, currency and delivery promise cloned into markets where none of it is true."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Merchant Center Account Management",
    "body": "Setup, verification, shipping, tax and returns configuration, and the weekly health rhythm.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-database",
    "title": "Product Feed Management",
    "body": "Feed build and maintenance to Google's specification, synced with price and availability."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Feed SEO & Free Listings",
    "body": "Titles, categories and attributes written for how shoppers search Google.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Shopping & Performance Max Ads",
    "body": "Campaign structure and budgets modelled against margin, not just return on ad spend.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-shield-halved",
    "title": "Disapproval & Suspension Recovery",
    "body": "Root-cause diagnosis, site and feed fixes, then a clean review request."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Product Imagery & Creative",
    "body": "Policy-compliant product images that still win the click in a Shopping grid.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Landing Page & Conversion",
    "body": "Product pages that keep the promise the listing made, price to checkout.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Market Expansion",
    "body": "Product-level performance, plus new countries and languages done properly.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Keyword research from real Google shopping search behaviour",
      "Competitor offers, prices and shipping promises in your category",
      "Category, identifier and attribute requirement mapping"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Feed Content",
    "items": [
      "Titles with brand, product and the attributes shoppers filter by",
      "Descriptions, product types and Google product categories completed",
      "Correct GTINs, brand and manufacturer part numbers — never invented",
      "Variant data — size, colour, material, age group and gender where relevant"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Feed Structure",
    "items": [
      "Custom labels by margin, season, stock and performance",
      "Supplemental feeds and feed rules instead of manual edits",
      "Price, sale price and availability synced with the website",
      "Shipping, tax and returns settings matched to each target market"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Item-level disapproval and limited-performance tracking",
      "Title and image testing on products that earn impressions",
      "Search terms and product performance feeding feed fixes",
      "Continuous updates on a documented cycle"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Account management — verification, business information and linked Google Ads",
    "Feed maintenance, sync checks and seasonal refreshes included",
    "Price and competitor monitoring across Google Shopping"
  ],
  [
    "Disapproval triage within the working week, not at month end",
    "Shipping, tax and returns settings kept true as policies change",
    "Website trust signals checked against shopping policy requirements"
  ],
  [
    "Promotion and sale-price maintenance in the feed",
    "Performance reporting by product, margin and market",
    "Ongoing optimization queued weekly and prioritised by revenue impact"
  ]
];

const organicLists: string[][] = [
  [
    "Keyword research from Google shopping search behaviour",
    "Title optimization with product and attribute terms up front",
    "Attribute completeness, which feeds matching and filtering"
  ],
  [
    "Correct categories, identifiers and variant structure",
    "Image quality as a click-through factor in Shopping grids",
    "Ratings, reviews and store quality signals where eligible"
  ],
  [
    "Price and shipping position against comparable offers",
    "Free listings checked surface by surface, not assumed live",
    "Competitor tracking across Google and other shopping channels"
  ]
];

const paidLists: string[][] = [
  [
    "Shopping and Performance Max structure by margin and intent",
    "Custom labels separating heroes, long tail and clearance",
    "Budgets set against stock position, not last month's spend"
  ],
  [
    "Campaign timing built around your retail calendar and peaks",
    "Asset groups and creative matched to the products they sell",
    "Launch support separated from evergreen trading activity"
  ],
  [
    "Cost per click managed against contribution after shipping and returns",
    "Product-level exclusions for items that cannot pay their way",
    "Ads measured against net margin, not headline revenue"
  ]
];

const healthLists: string[][] = [
  [
    "Item status — disapproved, limited or expiring products",
    "Account warnings and policy notifications monitored",
    "Feed sync — price, availability and image freshness"
  ],
  [
    "Shipping and delivery-time accuracy by market",
    "Website changes checked before they break policy compliance",
    "Ratings, reviews and store quality where programmes apply"
  ],
  [
    "Identifier and attribute completeness over time",
    "Peak and promotion calendar awareness",
    "Operational reporting with an exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/ecommerce-ppc-hero.webp",
    "alt": "A laptop showing a paid media performance dashboard on a desk",
    "title": "Shopping ads performance"
  },
  {
    "img": "/images/ecommerce-seo-hero.webp",
    "alt": "A laptop screen with search traffic and conversion charts",
    "title": "Search demand analysis"
  },
  {
    "img": "/images/ecommerce-audit-paid.webp",
    "alt": "A laptop showing a Google Analytics realtime overview",
    "title": "Analytics & attribution"
  },
  {
    "img": "/images/ecommerce-growth-assessment-shopper.webp",
    "alt": "Hands browsing a laptop collection page of black trainers",
    "title": "Product grid presentation"
  },
  {
    "img": "/images/ecommerce-creative-content-product-images.webp",
    "alt": "A bright photo studio with lights, plants and a white chair",
    "title": "Policy-compliant product photography"
  },
  {
    "img": "/images/ecommerce-web-design-product-template.webp",
    "alt": "A laptop showing a canvas backpack product page beside a notebook",
    "title": "Landing pages that match the feed"
  },
  {
    "img": "/images/ecommerce-growth-assessment-checkout.webp",
    "alt": "A laptop showing an online basket review and order summary",
    "title": "Checkout on your own store"
  },
  {
    "img": "/images/ecommerce-audit-conversion.webp",
    "alt": "A shopper holding a payment card while browsing jewellery on a laptop",
    "title": "Shopper conversion"
  }
];

const creativeLists: string[][] = [
  [
    "Clean hero images on plain backgrounds, no watermarks or overlays",
    "Resolution and framing that survive a crowded Shopping grid",
    "Colour-accurate imagery for every variant in the feed",
    "Lifestyle and detail images as additional images, not replacements"
  ],
  [
    "Seasonal and promotional creative for Performance Max asset groups",
    "Short product video where the format and category support it",
    "Brand presentation consistent from listing to product page",
    "Image testing on the products that earn the impressions"
  ]
];

const journeyLabels = [
  "Google search",
  "Offer comparison",
  "Your product page",
  "Repeat purchase"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Total price — product plus shipping — against comparable offers",
      "Custom labels separating heroes from long tail",
      "Promotion depth planned, not panicked"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Images and titles that survive grid comparison",
      "Ratings, shipping speed and returns clarity",
      "Stock availability kept honest in the feed"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Business, contact and returns information Google can verify",
      "Delivery promises the warehouse can actually keep",
      "Price on the page identical to price in the feed"
    ]
  },
  {
    "title": "Retention",
    "items": [
      "The customer is yours — email and loyalty start at checkout",
      "Replenishment and accessory ranges shoppers return for",
      "Quality that earns the second purchase without another click cost"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "Feed ready",
  "Approvals clean",
  "Peak launch",
  "Trading peak",
  "Post-peak"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Retail Calendar",
    "items": [
      "Black Friday, Christmas and your category peaks planned ahead",
      "Feed, images and promotions approved before the rush",
      "Stock and shipping cut-offs planned against peak demand"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion Mechanics",
    "items": [
      "Sale prices and promotions structured so Google can show them",
      "Markdown cadence by product, not blanket cuts",
      "Price monitoring across channels during events"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Campaign Traffic",
    "items": [
      "Budgets scaled for event windows, with margin guardrails",
      "Title and image refresh ahead of peak",
      "New products submitted early enough to be approved in time"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Peak",
    "items": [
      "Net margin after ad spend, shipping and returns",
      "New-customer quality from event buyers",
      "Learnings fed into the next peak plan"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Account health, feed quality, disapprovals, identifiers, shipping and tax, website trust signals and ad structure. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Google keyword and competitor-offer research, plus a margin model with click costs, shipping and returns in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan across free listings, Shopping ads and markets, with named owners and target metrics."
  },
  {
    "num": "04",
    "title": "Fix & Implement",
    "body": "Repair the feed, identifiers and site policy gaps before spending more on traffic."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Free listings maximised first, then paid visibility scaled where margin allows."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Approvals, sync and product performance monitored weekly, then scaling — more range, or new countries and languages."
  }
];

const fitRows = [
  {
    "goal": "Get products approved and live",
    "fit": "Feed build, identifiers, shipping and tax setup, and website policy fixes."
  },
  {
    "goal": "Recover a suspended account",
    "fit": "Root-cause diagnosis and fixes first, then a clean review — never a guaranteed outcome."
  },
  {
    "goal": "Win free listings",
    "fit": "Feed SEO, attribute completeness and offer competitiveness."
  },
  {
    "goal": "Make Shopping ads profitable",
    "fit": "Custom labels, campaign structure and margin-based budgets."
  },
  {
    "goal": "Fix constant disapprovals",
    "fit": "Feed-to-website sync for price, availability and promotions."
  },
  {
    "goal": "Win peak season",
    "fit": "Approvals, stock, promotions and budgets ready before Black Friday."
  },
  {
    "goal": "Clear aged stock",
    "fit": "Labelled clearance segments, sale pricing and controlled paid support."
  },
  {
    "goal": "Expand to new markets",
    "fit": "Localised feeds, currencies, shipping and tax per country, on one catalogue plan."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-database",
    "title": "Feed-First Discipline",
    "body": "Most Merchant Center problems are data problems, and we treat product data as revenue work, not admin."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About Approval",
    "body": "Approval sits with Google; we fix causes and say so before you spend anything."
  },
  {
    "icon": "fa-solid fa-shield-halved",
    "title": "Policy Fluency",
    "body": "Shopping policies, identifiers, shipping and misrepresentation rules worked at root cause."
  },
  {
    "icon": "fa-solid fa-store",
    "title": "Your Store, Your Customer",
    "body": "Traffic lands on your checkout, so we optimise the page as well as the listing."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Peak Calendar Discipline",
    "body": "Approvals and promotions ready well ahead of peak, not during it."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "Product-level impressions, clicks, margin and stock drive decisions."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Net margin after ad spend, shipping and returns — less flattering, more useful."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "Google alongside Amazon, eBay and your store, with catalogue and pricing kept in harmony."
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
    "name": "Verdant Skincare",
    "sub": "Google Merchant Center — beauty & skincare",
    "img": "/images/ecommerce-seo-verdant-skincare.webp",
    "alt": "Skincare bottles and a cream jar styled with green leaves",
    "gallery": "Verdant feed and identifier rebuild",
    "challenge": "A large share of the range disapproved or limited: missing GTINs, overlay text on images and prices drifting from the site.",
    "services": "Feed management, imagery and account health.",
    "strategy": "Rebuild identifiers and titles, reshoot policy-compliant hero images, and sync price and availability automatically.",
    "result": "Far more of the range eligible for free listings, with disapprovals becoming exceptions rather than the norm.",
    "metrics": [
      {
        "value": "More",
        "label": "Eligible products"
      },
      {
        "value": "Fewer",
        "label": "Disapprovals"
      },
      {
        "value": "Steadier",
        "label": "Free traffic"
      }
    ]
  },
  {
    "name": "Kitchenary",
    "sub": "Google Shopping — kitchen & home",
    "img": "/images/ecommerce-creative-content-kitchenary-product.webp",
    "alt": "A tiled kitchen shelf with red cookware, utensils and bread",
    "gallery": "Kitchenary campaign restructure",
    "challenge": "Performance Max spending evenly across heroes and dead stock, with no margin view by product.",
    "services": "Shopping ads, custom labels and analytics.",
    "strategy": "Segment the feed by margin, stock and season, separate clearance, and set budgets against contribution.",
    "result": "Ad spend concentrated on products that could pay their way, and margin per order improved.",
    "metrics": [
      {
        "value": "Higher",
        "label": "Margin/order"
      },
      {
        "value": "Lower",
        "label": "Wasted spend"
      },
      {
        "value": "More",
        "label": "Repeat buyers"
      }
    ]
  },
  {
    "name": "Northline Fitness",
    "sub": "Google Merchant Center — fitness equipment",
    "img": "/images/ecommerce-ppc-fitness-gear.webp",
    "alt": "Hands gripping heavy dumbbells in a gym",
    "gallery": "Northline suspension recovery",
    "challenge": "Account suspended for misrepresentation after a site redesign thinned out returns and contact information.",
    "services": "Suspension recovery, site trust fixes and peak planning.",
    "strategy": "Restore policy-required information, align shipping and returns everywhere, then request one clean review.",
    "result": "Listings restored ahead of peak — Google's decision, reached on a fixed account rather than repeated appeals.",
    "metrics": [
      {
        "value": "Restored",
        "label": "Account standing"
      },
      {
        "value": "Cleaner",
        "label": "Feed health"
      },
      {
        "value": "Higher",
        "label": "Peak readiness"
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
    <div className="gmc-card-head">
      <span className="gmc-tile gmc-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="gmc-list-card">
      <div className="gmc-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function GoogleMerchantCenterManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero gmc-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-bag-shopping">Google Merchant Center Management</Pill>
              <h1>Google Merchant Center Management for Brands That Want the Click</h1>
              <p className="lead">Google Merchant Center is where your products enter Google — free listings across Search and Shopping, and the feed behind Shopping and Performance Max ads. In most markets it is not a checkout marketplace: the shopper clicks through to your store. Data quality and policy compliance decide whether you show at all, and the offer decides whether you sell. We run the feed, the approvals and the ads as one system.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row gmc-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Merchant Center audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="gmc-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/ecommerce-audit-seo.webp"
                  alt="A laptop showing Google search results on a wooden desk"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="gmc-hero-stats">
                {heroStats.map((s) => (
                  <div className="gmc-hero-stat" key={s.label}>
                    <span className="gmc-hero-stat-icon">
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
      <section className="section gmc-page">
        <div className="container">
          <div className="gmc-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Google Merchant Center challenges we solve</h2>
            <p className="lead">Google rewards accurate, complete and policy-compliant product data. Most underperforming accounts have a feed, identifier or website-trust problem long before budget is the issue.</p>
          </div>
          <div className="gmc-prob-grid">
            {problems.map((pr) => (
              <article className="gmc-prob-card" key={pr.title}>
                <span className="gmc-tile gmc-tile-orange gmc-tile-lg">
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
      <section className="section section-soft gmc-page">
        <div className="container">
          <div className="gmc-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Google Merchant Center services</h2>
            <p className="lead">Eight services covering the whole Google shopping operation. Approvals, feed quality and site compliance gate everything else, so that is where the work starts.</p>
          </div>
          <div className="gmc-services-grid">
            {services.map((sv) => (
              <article className="gmc-service-card" key={sv.num}>
                <p className="gmc-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="gmc-closing">Selling on marketplaces too? See <Link href="/platforms/">all platforms we support</Link> for the wider channel picture.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft gmc-page">
        <div className="container">
          <div className="gmc-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Merchant Center account &amp; feed management</h2>
            <p className="lead">The daily operational work. Feed sync and approval health are the two things that most often hold an account back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="gmc-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to Google Merchant Center.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section gmc-page">
        <div className="container">
          <div className="gmc-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product feed &amp; catalog optimization</h2>
            <p className="lead">Feed work is unusually front-loaded, because Google's policies and matching systems both judge the product data before the shopper ever sees it.</p>
          </div>
          <div className="gmc-ops-grid">
            {catalogCards.map((c) => (
              <article className="gmc-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="gmc-closing">On the last few accounts we took on, much of the range was limited by missing identifiers or attributes. Completing them is usually the cheapest visibility available.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft gmc-page">
        <div className="container">
          <div className="gmc-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Free listings &amp; organic visibility on Google</h2>
            <p className="lead">Free listings can surface across Search, the Shopping tab, Images and other Google surfaces. Keywords alone address only part of that.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="gmc-closing">Feed optimization and web search are related but different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  gmc-page">
        <div className="container">
          <div className="gmc-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Shopping &amp; Performance Max paid growth</h2>
            <p className="lead">Shopping and Performance Max ads are generally charged per click, while free listings cost no media spend. Structure and margin discipline matter more than budget size.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="gmc-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft gmc-page">
        <div className="container">
          <div className="gmc-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; Shopping creative</h2>
            <p className="lead">The image and title are the whole shopfront in a Shopping grid. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="gmc-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="gmc-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="gmc-bullets-card">
            <div className="gmc-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="gmc-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section gmc-page gmc-navy">
        <div className="container">
          <div className="gmc-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; channel performance optimization</h2>
            <p className="lead">Unlike a marketplace, you do control the landing page and checkout here — so optimization runs from the feed title all the way to payment.</p>
          </div>
          <div className="gmc-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="gmc-journey-item">
                <h4 className="gmc-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right gmc-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="gmc-conv-grid">
            {conversionCards.map((c) => (
              <article className="gmc-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list gmc-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="gmc-closing gmc-closing-navy">A brand that only wins clicks on discount quietly trains shoppers to wait. Building full-price eligibility and trust is often worth more than deeper cuts.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  gmc-page">
        <div className="container">
          <div className="gmc-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Account health, policy &amp; approval monitoring</h2>
            <p className="lead">The monitoring layer. Disapprovals, account warnings and feed drift can remove visibility overnight if nobody is watching.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section gmc-page">
        <div className="container">
          <div className="gmc-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; seasonal peaks</h2>
            <p className="lead">Black Friday, Christmas and category peaks concentrate demand — and approval queues. Products submitted late may simply not be live in time.</p>
          </div>
          <div className="gmc-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="gmc-timeline-item">
                <h4 className="gmc-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right gmc-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="gmc-ops-grid">
            {campaignCards.map((c) => (
              <article className="gmc-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="gmc-closing">Peak moments are won on feed, approval and stock preparation, not last-minute budget increases. Submitting the range in November is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft gmc-page">
        <div className="container">
          <div className="gmc-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Google Merchant Center growth process</h2>
            <p className="lead">Six steps. Account health and feed quality sit at the front, because nothing else can start until products are approved and eligible.</p>
          </div>
          <div className="gmc-steps-grid">
            {steps.map((st) => (
              <article className="gmc-step-card" key={st.num}>
                <p className="gmc-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="gmc-closing">Spending more on a broken feed is the most common wasted effort on this channel. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section gmc-page">
        <div className="container">
          <div className="gmc-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Google Merchant Center services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most brands need two of these, not eight.</p>
          </div>
          <div className="gmc-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`gmc-compare-row${i % 2 === 1 ? " gmc-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft gmc-page">
        <div className="container">
          <div className="gmc-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Google Merchant Center</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="gmc-why-grid">
            {whyUs.map((w) => (
              <article className="gmc-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section gmc-page">
        <div className="container">
          <div className="gmc-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Google Merchant Center results &amp; case studies</h2>
            <p className="lead">Three brands on Google with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="gmc-case-grid">
            {cases.map((c) => (
              <article className="gmc-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="gmc-case-sub">{c.sub}</p>
                <Image className="gmc-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="gmc-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="gmc-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="gmc-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="gmc-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="gmc-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="gmc-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="gmc-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row gmc-case-btns">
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
      <section className="section gmc-page">
        <div className="container">
          <div className="gmc-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Google Merchant Center FAQs</h2>
            <p className="lead">Eight questions that come up in most Merchant Center conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section gmc-page final-cta-blue gmc-cta">
        <div className="container">
          <h2>Find out what your products could do on Google</h2>
          <p className="lead">Book a Merchant Center audit. We will review account health, feed quality, disapprovals, identifiers, shipping and tax, and ad structure, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row gmc-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Merchant Center audit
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

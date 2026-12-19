import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Joom Seller Management | Cross-Border Value Marketplace",
  description: "Joom seller management: cross-border value ranges, shipping times, product safety and GPSR, price pressure, localisation, payouts and net margin.",
  alternates: { canonical: "https://dazzlecommerce.com/joom-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/joom-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Joom Seller Management | Cross-Border Value Marketplace",
    description: "Joom seller management: cross-border value ranges, shipping times, product safety and GPSR, price pressure, localisation, payouts and net margin.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Joom Seller Management | Cross-Border Value Marketplace",
    description: "Joom seller management: cross-border value ranges, shipping times, product safety and GPSR, price pressure, localisation, payouts and net margin.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "What is Joom, in plain terms?",
    "a": "A cross-border, mobile-led value marketplace connecting sellers — historically many in China and Asia — with shoppers in Europe, Latin America and other markets. Low prices, long shipping lanes and heavy price comparison define the trade, and market availability changes, so we verify current countries before planning."
  },
  {
    "q": "How long does delivery take, and why does it matter?",
    "a": "Cross-border parcels can take weeks depending on lane, carrier and customs, and shoppers judge you on the promise you made, not the lane you chose. Honest delivery windows, tracking and proactive delay communication protect ratings more than any discount."
  },
  {
    "q": "What about product safety and GPSR in Europe?",
    "a": "Selling into the EU brings general product safety, labelling, responsible-person, GPSR, EPR, VAT and category rules — toys, electronics and cosmetics especially. A cheap line that cannot document compliance is not a line; it is a liability with a barcode."
  },
  {
    "q": "How do fees and payouts generally work?",
    "a": "Typically commission that varies by category and program, plus shipping, returns, refunds for late or lost parcels, currency conversion and promotional cost. Payout timing, thresholds and methods must be verified for your seller country before cash-flow planning."
  },
  {
    "q": "Can a brand win against the cheapest listing?",
    "a": "Sometimes, on bundles, quality cues, localised content, faster lanes and ratings — but not by pretending price does not matter. If your landed cost needs a premium this shopper will not pay, we will say so."
  },
  {
    "q": "Which languages do we need?",
    "a": "The language of the market you sell into, for titles, sizes, warnings and customer care. Machine-translated size charts and safety warnings are where returns and complaints begin."
  },
  {
    "q": "What should never be listed?",
    "a": "Counterfeits, unsafe electronics, undocumented toys or cosmetics, and anything whose compliance file you would not show a regulator. Value is a strategy; non-compliance is an exit."
  },
  {
    "q": "Can you run AliExpress, Temu or Amazon alongside?",
    "a": "Yes, from one governed catalogue adapted per platform and country, so a safety fix in one place is not forgotten in another."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-globe",
    "value": "Cross-border",
    "label": "Lanes, customs, languages"
  },
  {
    "icon": "fa-solid fa-tags",
    "value": "Value-led",
    "label": "Price compared hard"
  },
  {
    "icon": "fa-solid fa-mobile-screen",
    "value": "Mobile first",
    "label": "Small screens, fast thumbs"
  },
  {
    "icon": "fa-solid fa-shield-halved",
    "value": "Safety bound",
    "label": "GPSR before growth"
  }
];

const heroChecks = [
  "Shipping honesty first: cross-border delivery can take weeks by lane, so promises, tracking and delay communication are set before a single promotion",
  "Product safety, GPSR, responsible-person, VAT and EPR checked for European sales — undocumented toys, electronics and cosmetics do not get listed",
  "Margin modelled with commission, shipping, lost-parcel refunds, currency and price pressure in it, and payout terms verified for your seller country"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "Delivery promises the lane cannot keep",
    "body": "Optimistic windows turning normal transit into refunds and one-star reviews."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "Safety files that do not exist",
    "body": "Toys, chargers and cosmetics listed without documentation or a responsible person."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Competing with the factory next door",
    "body": "Identical goods, identical photos, and a price war nobody wins."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Size charts machine-translated",
    "body": "Centimetres, conversions and fit lost between languages."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Tracking that goes dark",
    "body": "Parcels unscanable for weeks while shoppers open disputes."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Customs treated as weather",
    "body": "Descriptions, values and codes left vague until parcels stop."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Packaging built for a warehouse",
    "body": "Thin mailers losing to a cross-border journey."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Refunds with no root cause",
    "body": "Late, lost, damaged and wrong-item refunds lumped together."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Currency and payout surprises",
    "body": "Cash flow planned without conversion, thresholds or timing."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Campaign stock after the campaign",
    "body": "Event lines still in transit when the sale ends."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "Same listing in every country",
    "body": "One language, one size chart, many different rules."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Returns that cost more than the goods",
    "body": "No local plan, so every return becomes a write-off by default."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Joom Account & Lane Management",
    "href": "/ecommerce-management/",
    "body": "Seller eligibility, countries, shipping lanes and the trading rhythm once a range is live."
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Listing & Catalog Management",
    "body": "Localised titles, sizes, materials, warnings and imagery for value fashion, home, gadgets and accessories."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Joom SEO & Discovery",
    "href": "/ecommerce-seo/",
    "body": "Research built on how value shoppers search in each language and market."
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Promotions & Campaign Trading",
    "href": "/ecommerce-ppc/",
    "body": "Sale events and coupons modelled against landed cost, not hope."
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Cross-Border Logistics Management",
    "body": "Lanes, tracking, customs data, packaging and delay communication."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Product Photography & Creative",
    "href": "/ecommerce-creative-content/",
    "body": "Mobile-first imagery that shows scale, material and what actually arrives."
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Conversion & Basket Optimization",
    "href": "/conversion-rate-optimization/",
    "body": "Bundles, variants and honest delivery promises that lift order value."
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Marketplace Expansion",
    "href": "/ecommerce-marketing/",
    "body": "Net by lane and country, plus a route across cross-border marketplaces and your own store."
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Keyword research per language, market and price band",
      "Competitor landed-price analysis, shipping and refunds included",
      "Compliance mapping: GPSR, safety, labelling, responsible person, VAT, EPR and customs codes"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Titles with product, material, size and quantity clear",
      "Measurements in the units the shopper uses",
      "Warnings, age limits and care in the local language",
      "What is in the parcel, stated before the photo misleads"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalogue Structure",
    "items": [
      "Colours, sizes and quantities grouped the way shoppers filter",
      "Singles, multipacks and bundles kept distinct",
      "Compliant lines separated from lines that stay home",
      "Seasonal and campaign stock planned by lane"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Sell-through, refunds and delivery time tracked by line and country",
      "Dispute reasons feeding listing and packaging fixes",
      "Slow lanes repriced or exited deliberately",
      "Content refreshed ahead of each campaign"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Account management — eligibility, countries and lane setup",
    "Catalogue, localisation and compliance maintenance included",
    "Landed-price monitoring across value competitors"
  ],
  [
    "Customer care in the shopper's language, delays included",
    "Dispatch, tracking and customs monitoring",
    "Refunds and disputes handled with root-cause tracking"
  ],
  [
    "Campaign and coupon maintenance",
    "Reporting on delivery time, refunds and net margin",
    "Optimization queued weekly and prioritised by lane risk"
  ]
];

const organicLists: string[][] = [
  [
    "Search terms per language and price band",
    "Titles with product and quantity up front",
    "Attribute completeness, which feeds mobile filters"
  ],
  [
    "Category placement and variant structure done properly",
    "First image built for a small screen",
    "Ratings protected by honest delivery windows"
  ],
  [
    "Delivered price against comparable listings",
    "Seasonal content refreshed before campaigns",
    "Competitor tracking across cross-border platforms"
  ]
];

const paidLists: string[][] = [
  [
    "Offer construction by landed cost and lane",
    "Campaign and coupon visibility where eligible",
    "Bundles that make shipping economics work"
  ],
  [
    "Timing built around platform sales and local seasons",
    "Localised creative for every event",
    "New lines tested small before stock is committed"
  ],
  [
    "Discount depth modelled against commission, freight and refunds",
    "Budget split across Joom and adjacent platforms",
    "Promotion measured on net margin, not orders alone"
  ]
];

const healthLists: string[][] = [
  [
    "Ratings, disputes and safety-signal monitoring",
    "Listing status — flagged, undocumented or restricted lines",
    "Dispatch, tracking and delivery-time performance"
  ],
  [
    "Refund tracking by cause: late, lost, damaged, wrong",
    "Stock and lane-capacity monitoring",
    "Delivered-price monitoring across value marketplaces"
  ],
  [
    "Compliance maintenance: GPSR, labelling, VAT, EPR and customs",
    "Campaign and customs-peak awareness",
    "Operational reporting with an exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/ind-cross-parcel.webp",
    "alt": "Hands holding a small parcel with a customs declaration label",
    "title": "Customs & parcels"
  },
  {
    "img": "/images/ind-cross-ship.webp",
    "alt": "A loaded container ship beneath yellow port cranes",
    "title": "Cross-border lanes"
  },
  {
    "img": "/images/international-ecommerce-expansion-area-warehouse.webp",
    "alt": "A warehouse worker reaching for boxes on tall shelving",
    "title": "Stock & dispatch"
  },
  {
    "img": "/images/aliexpress-tile-variation.webp",
    "alt": "Fanned colour swatch strips in many bright shades",
    "title": "Colours & variants"
  },
  {
    "img": "/images/aliexpress-tile-scale.webp",
    "alt": "A coiled tailor's tape measure on a pink background",
    "title": "Sizes that translate"
  },
  {
    "img": "/images/aliexpress-tile-sizing.webp",
    "alt": "A blue tape measure extended on a white background",
    "title": "Scale & dimensions"
  },
  {
    "img": "/images/aliexpress-tile-main.webp",
    "alt": "A dropper bottle beside a golden oil texture graphic",
    "title": "Mobile-first imagery"
  },
  {
    "img": "/images/aliexpress-tile-store.webp",
    "alt": "A monitor showing an online store dashboard on a desk",
    "title": "Seller operations"
  }
];

const creativeLists: string[][] = [
  [
    "First image readable at thumbnail size",
    "Scale graphics with hands, coins or rulers",
    "Material and stitching close-ups",
    "What's-in-the-parcel visuals, quantity included"
  ],
  [
    "Colour-accurate imagery across variants",
    "Campaign creative per language and market",
    "Packaging shown as it actually ships",
    "Short clips that show use, not slogans"
  ]
];

const journeyLabels = [
  "Price spotted",
  "Delivery checked",
  "Parcel in transit",
  "Rated on arrival"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Delivered price against identical-looking listings",
      "Bundles beside singles, shipping included",
      "Campaign depth planned by lane, not panic"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Mobile imagery that survives a thumbnail",
      "Sizes, materials and quantity in plain sight",
      "Delivery window kept honest in peak"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Documented, compliant products only",
      "Tracking that actually scans",
      "Delays communicated before disputes"
    ]
  },
  {
    "title": "Retention",
    "items": [
      "Repeatable basics at a fair price",
      "New variants for proven lines",
      "Habit built on arrival, not only coupons"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "Compliance & lanes",
  "Catalogue ready",
  "Campaign launch",
  "Peak transit",
  "Post-peak"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Value Marketplace Calendar",
    "items": [
      "Platform sales, back to school, Halloween, Black Friday, Christmas and local seasons",
      "Ranges built around price bands shoppers actually open",
      "Stock positioned by lane well before peak"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion Mechanics",
    "items": [
      "Offers with modelled net margin and refund exposure",
      "Coupon cadence by line and country",
      "Delivered-price monitoring during events"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Campaign Traffic",
    "items": [
      "Visibility scaled for compliant lines only",
      "Localised imagery refreshed ahead of peak",
      "New lines tested inside campaign traffic"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Peak",
    "items": [
      "Net margin after commission, freight and refunds",
      "Delivery-time learnings by lane",
      "Slow lines exited before they become storage"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Eligibility, safety files, lanes, packaging and landed cost. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Demand and delivered-price analysis, plus a margin model with refunds and currency in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan by country and lane, with compliance owners named."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Catalogue, localisation and packaging fixed before any campaign is pushed."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Sales events and coupons timed to transit, not just to the calendar."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Delivery, disputes and safety monitored weekly, then more countries where lawful."
  }
];

const fitRows = [
  {
    "goal": "Find out if the maths works",
    "fit": "Landed cost, commission, refunds and payout terms before spend."
  },
  {
    "goal": "Clean up flagged listings",
    "fit": "Safety files, warnings and localised data rebuilt to the rules."
  },
  {
    "goal": "Fix delivery ratings",
    "fit": "Honest windows, tracking and delay communication by lane."
  },
  {
    "goal": "Escape the price war",
    "fit": "Bundles, variants and quality cues shoppers can see."
  },
  {
    "goal": "Win a platform sale",
    "fit": "Stock positioned by lane before the campaign opens."
  },
  {
    "goal": "Protect account standing",
    "fit": "Dispute, refund and safety monitoring with escalation."
  },
  {
    "goal": "Enter Europe properly",
    "fit": "GPSR, responsible person, VAT, EPR and labelling answered."
  },
  {
    "goal": "Expand cross-border",
    "fit": "One governed catalogue across value marketplaces and your store."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-basket-shopping",
    "title": "Lane-First Thinking",
    "body": "We start from delivery time and landed cost, then build the marketing inside them."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About Price",
    "body": "If this shopper will not pay your price, we say so before you ship stock."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Catalogue Discipline",
    "body": "Sizes, warnings and quantities treated as dispute prevention."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "We Protect Standing",
    "body": "Delivery, tracking and refunds monitored weekly."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Calendar Discipline",
    "body": "Campaigns planned around transit, not wishful thinking."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "Net by lane and dispute causes drive decisions."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Margin after refunds and currency — less flattering, more useful."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "Cross-border marketplaces and your own store from one catalogue."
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
    "name": "Value fashion seller",
    "sub": "Joom — apparel",
    "img": "/images/ind-ind-fashion.webp",
    "alt": "Rails of brightly coloured shirts and dresses in a store",
    "gallery": "Size localisation",
    "challenge": "Good prices undone by home-market sizes and vague fabric.",
    "services": "Localisation, size charts and mobile imagery.",
    "strategy": "Measurements per market, material in full, honest delivery windows.",
    "result": "Fewer disputes and steadier campaign sell-through.",
    "metrics": [
      {
        "value": "Fewer",
        "label": "Disputes"
      },
      {
        "value": "Clearer",
        "label": "Size choice"
      },
      {
        "value": "Steadier",
        "label": "Ratings"
      }
    ]
  },
  {
    "name": "Accessories range",
    "sub": "Joom — gadgets",
    "img": "/images/uk-ind-electronics.webp",
    "alt": "Headphones and small electronics on wooden shelves",
    "gallery": "Compliance first",
    "challenge": "Electronics listed without a safety file anyone could show.",
    "services": "Compliance review, catalogue and packaging.",
    "strategy": "Documented lines only, warnings localised, stronger cartons.",
    "result": "A smaller range that could lawfully keep selling.",
    "metrics": [
      {
        "value": "Fewer",
        "label": "Flagged lines"
      },
      {
        "value": "Fewer",
        "label": "Damage claims"
      },
      {
        "value": "Healthier",
        "label": "Net margin"
      }
    ]
  },
  {
    "name": "Home basics brand",
    "sub": "Joom — home",
    "img": "/images/aliexpress-case-ridgeline.webp",
    "alt": "People working at laptops and monitors in a busy office",
    "gallery": "Lane economics",
    "challenge": "Singles shipped at a loss while bundles were never built.",
    "services": "Landed-cost modelling, bundles and campaigns.",
    "strategy": "Multipacks by lane, coupon depth modelled, slow countries exited.",
    "result": "Orders that survived their own shipping bill.",
    "metrics": [
      {
        "value": "Larger",
        "label": "Basket size"
      },
      {
        "value": "Cleaner",
        "label": "Refunds"
      },
      {
        "value": "Steadier",
        "label": "Cash flow"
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
    <div className="jom-card-head">
      <span className="jom-tile jom-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="jom-list-card">
      <div className="jom-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function JoomSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero jom-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Joom Seller Management</Pill>
              <h1>Joom Seller Management for Value Ranges That Can Travel</h1>
              <p className="lead">Joom is a mobile-led, cross-border value marketplace: sellers, historically many in Asia, shipping fashion, home goods, gadgets and accessories to price-conscious shoppers in Europe, Latin America and beyond. The appeal is reach without local stores; the cost is long transit, hard price comparison and, in Europe, real product-safety law. We build ranges that are compliant, honestly promised and profitable after the parcel — not just cheap on the listing page.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row jom-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Joom audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="jom-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/aliexpress-hero.webp"
                  alt="Shipping containers, cranes and a truck at a port at sunset"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="jom-hero-stats">
                {heroStats.map((s) => (
                  <div className="jom-hero-stat" key={s.label}>
                    <span className="jom-hero-stat-icon">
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
      <section className="section jom-page">
        <div className="container">
          <div className="jom-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Joom seller challenges we solve</h2>
            <p className="lead">Most stalled Joom accounts have a lane, safety or landed-cost problem dressed up as a marketing one. A discount cannot fix a parcel that arrives late and undocumented.</p>
          </div>
          <div className="jom-prob-grid">
            {problems.map((pr) => (
              <article className="jom-prob-card" key={pr.title}>
                <span className="jom-tile jom-tile-orange jom-tile-lg">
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
      <section className="section section-soft jom-page">
        <div className="container">
          <div className="jom-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Joom services</h2>
            <p className="lead">Eight services in the order cross-border trade demands: lanes and compliance, localised catalogue, then discovery, campaigns and repeat orders.</p>
          </div>
          <div className="jom-services-grid">
            {services.map((sv) => (
              <article className="jom-service-card" key={sv.num}>
                <p className="jom-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="jom-closing">Selling on other cross-border marketplaces too? See <Link href="/platforms/">all platforms we support</Link> for the wider picture.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft jom-page">
        <div className="container">
          <div className="jom-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Cross-border account management</h2>
            <p className="lead">Daily operations across time zones and languages — dispatch discipline, tracking that scans, customs data and delay messages sent before disputes open.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="jom-closing">The same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, with lanes and compliance in front of it.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section jom-page">
        <div className="container">
          <div className="jom-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Sizes, materials, warnings and quantity are the listing. On a small screen in another language, missing data becomes a refund.</p>
          </div>
          <div className="jom-ops-grid">
            {catalogCards.map((c) => (
              <article className="jom-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="jom-closing">On many value ranges we review, the measurements exist only in a factory chart in another language. Publishing them locally is cheaper than disputes.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft jom-page">
        <div className="container">
          <div className="jom-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Joom search &amp; organic visibility</h2>
            <p className="lead">Discovery mixes search, categories, campaigns and price bands. Localised titles and complete attributes decide whether filters find you.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="jom-closing">Marketplace search and web search are different disciplines, and language binds both. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  jom-page">
        <div className="container">
          <div className="jom-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Campaigns, coupons &amp; paid growth</h2>
            <p className="lead">Campaigns and coupons move volume, and price pressure punishes the unmodelled. Timing to transit beats depth of discount.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="jom-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page, always inside landed cost.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft jom-page">
        <div className="container">
          <div className="jom-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; mobile creative</h2>
            <p className="lead">Imagery must work at thumbnail size and show what actually arrives. Eight asset types below, in the order they usually matter to a value shopper.</p>
          </div>
          <div className="jom-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="jom-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="jom-bullets-card">
            <div className="jom-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="jom-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section jom-page jom-navy">
        <div className="container">
          <div className="jom-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; basket performance optimization</h2>
            <p className="lead">You do not control checkout or the lane, so conversion is upstream: delivered price, honest windows, clear variants and bundles that make shipping work.</p>
          </div>
          <div className="jom-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="jom-journey-item">
                <h4 className="jom-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right jom-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="jom-conv-grid">
            {conversionCards.map((c) => (
              <article className="jom-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list jom-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="jom-closing jom-closing-navy">A parcel that arrives when promised is worth more than a coupon. Honest windows quietly out-earn deeper discounts.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  jom-page">
        <div className="container">
          <div className="jom-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Operations, safety &amp; seller performance</h2>
            <p className="lead">The monitoring layer. Delivery time, disputes, refunds and flagged lines affect standing far more than a star rating alone.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section jom-page">
        <div className="container">
          <div className="jom-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, sales &amp; seasonal peaks</h2>
            <p className="lead">The calendar runs on platform sales, school, Halloween, Black Friday, Christmas and local seasons — with stock positioned by lane, because transit is part of the date.</p>
          </div>
          <div className="jom-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="jom-timeline-item">
                <h4 className="jom-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right jom-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="jom-ops-grid">
            {campaignCards.map((c) => (
              <article className="jom-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="jom-closing">Platform sales are won on stock positioned by lane weeks earlier, not on prices cut during the event.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft jom-page">
        <div className="container">
          <div className="jom-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Joom growth process</h2>
            <p className="lead">Six steps, with safety and lanes deliberately first. Photographing a line you may not import is money spent in the wrong order.</p>
          </div>
          <div className="jom-steps-grid">
            {steps.map((st) => (
              <article className="jom-step-card" key={st.num}>
                <p className="jom-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="jom-closing">Promoting an undocumented catalogue harder only gets it flagged faster. Safety and lanes come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section jom-page">
        <div className="container">
          <div className="jom-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Joom services by business goal</h2>
            <p className="lead">Start from the outcome: maths that works, a cleaned-up catalogue, or delivery ratings that stop bleeding.</p>
          </div>
          <div className="jom-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`jom-compare-row${i % 2 === 1 ? " jom-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft jom-page">
        <div className="container">
          <div className="jom-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Joom</h2>
            <p className="lead">Eight reasons you can check. Ask us which of your lines we would refuse to list in Europe, and why — that answer tells you more than a portfolio.</p>
          </div>
          <div className="jom-why-grid">
            {whyUs.map((w) => (
              <article className="jom-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section jom-page">
        <div className="container">
          <div className="jom-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Joom results &amp; case studies</h2>
            <p className="lead">Three illustrative engagement patterns for fashion, accessories and home basics — directional outcomes only, never guaranteed results, delivery times or payouts. Full write-ups on the case studies page.</p>
          </div>
          <div className="jom-case-grid">
            {cases.map((c) => (
              <article className="jom-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="jom-case-sub">{c.sub}</p>
                <Image className="jom-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="jom-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="jom-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="jom-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="jom-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="jom-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="jom-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="jom-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row jom-case-btns">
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
      <section className="section jom-page">
        <div className="container">
          <div className="jom-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Joom FAQs</h2>
            <p className="lead">Eight questions that come up in most Joom conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section jom-page final-cta-blue jom-cta">
        <div className="container">
          <h2>Find out if your range can travel profitably</h2>
          <p className="lead">Book a Joom audit. We will review safety files, GPSR and VAT exposure, lanes, delivery promises, packaging, refunds and payout terms, and tell you which lines can travel, which cannot and which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row jom-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Joom audit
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

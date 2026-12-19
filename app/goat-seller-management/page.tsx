import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "GOAT Seller Management Agency | Sneaker Resale Growth",
  description: "GOAT seller management for sneaker, streetwear and luxury resale: authentication-ready listings, pricing against the resale market, consignment and seller operations, and payout management.",
  alternates: { canonical: "https://dazzlecommerce.com/goat-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/goat-seller-management/",
    siteName: "Dazzle Commerce",
    title: "GOAT Seller Management Agency | Sneaker Resale Growth",
    description: "GOAT seller management for sneaker, streetwear and luxury resale: authentication-ready listings, pricing against the resale market, consignment and seller operations, and payout management.",
  },
  twitter: {
    card: "summary_large_image",
    title: "GOAT Seller Management Agency | Sneaker Resale Growth",
    description: "GOAT seller management for sneaker, streetwear and luxury resale: authentication-ready listings, pricing against the resale market, consignment and seller operations, and payout management.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Is GOAT a normal online store?",
    "a": "No. GOAT is a resale-first platform for sneakers, streetwear and luxury items where products are authenticated before they reach the buyer. Sellers list against GOAT's catalogue and market prices rather than running a branded storefront, and some sellers operate through consignment-style arrangements. Access, categories and seller terms sit with GOAT."
  },
  {
    "q": "How do GOAT seller fees work?",
    "a": "GOAT generally charges sellers a commission or seller fee on completed sales, with terms varying by seller type, category and region, and payout follows authentication. Rates change, so we model net payout per pair — sale price, fees, shipping to authentication and failed-verification risk included — before pricing anything."
  },
  {
    "q": "What does authentication mean for sellers?",
    "a": "Sold items are typically sent for verification of authenticity and condition before reaching the buyer. Items that fail, arrive late or differ from the listing can be rejected, so condition honesty and box/accessory completeness are commercial issues, not paperwork."
  },
  {
    "q": "Why are our listings not selling?",
    "a": "Usually price position and condition presentation: asking above the live market for that size, weak photos, or condition notes buyers cannot trust. On GOAT the market price is visible, so overpricing is immediately obvious."
  },
  {
    "q": "Should we price at market or hold out?",
    "a": "Price by size and velocity, not by hope. Scarce sizes can hold; common sizes in a falling market lose money every week they sit. The data on sell-through by size tells us where each pair belongs."
  },
  {
    "q": "Who handles shipping and returns?",
    "a": "You ship sold items to GOAT for authentication within its timelines; GOAT handles the buyer side after verification. Late or poorly packed shipments put the sale and your seller standing at risk."
  },
  {
    "q": "Who owns the GOAT seller account?",
    "a": "You do, always. The account, listings, sales history and ratings sit with your business. We work as your operating partner with the access you grant, and pricing history and documentation stay with you if the relationship ends."
  },
  {
    "q": "Can you manage GOAT alongside StockX and eBay?",
    "a": "Yes, and most resale operations need channel harmony: one inventory pool, size-level pricing planned together, and clear rules for which channel gets scarce pairs first."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-shoe-prints",
    "value": "+34%",
    "label": "Sell-through rate"
  },
  {
    "icon": "fa-solid fa-shield-halved",
    "value": "99%",
    "label": "Authentication pass"
  },
  {
    "icon": "fa-solid fa-chart-line",
    "value": "2.6x",
    "label": "Size-level turnover"
  },
  {
    "icon": "fa-solid fa-box",
    "value": "<48h",
    "label": "Avg. ship-to-verify"
  }
];

const heroChecks = [
  "Honest model first: GOAT is authenticated resale — you list against its catalogue and market, ship for verification, and payout follows authentication",
  "Pricing set by size against the live resale market, not by retail price or what the pair cost you",
  "Condition, box and accessory completeness treated as authentication pass/fail criteria, because they are"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-camera",
    "title": "Priced above the market",
    "body": "Asks set by cost or hope while buyers see the live market price for every size."
  },
  {
    "icon": "fa-solid fa-share-nodes",
    "title": "Condition notes vague",
    "body": "Wear, flaws and missing accessories discovered at authentication instead of in the listing."
  },
  {
    "icon": "fa-solid fa-shirt",
    "title": "Weak listing photos",
    "body": "Stock-style shots with no condition evidence on pairs buyers are comparing closely."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Sizes treated as one product",
    "body": "Scarce and common sizes priced alike, so one sells out and the other never moves."
  },
  {
    "icon": "fa-solid fa-users-slash",
    "title": "Slow ship-to-verify",
    "body": "Sold pairs shipped late to authentication, sales cancelled and standing damaged."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Box and accessories incomplete",
    "body": "Missing box, laces or tags turning a sale into a rejection or price cut."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Dead sizes never repriced",
    "body": "Falling-market pairs held at yesterday's price while value drains weekly."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Titles buyers cannot search",
    "body": "Listings missing model, colourway or size keywords that GOAT search matches."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Release moments missed",
    "body": "Drop-day demand peaks skipped because inventory and pricing were not ready."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "No payout model",
    "body": "Fees, shipping and rejection risk discovered after the sale instead of before pricing."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "Inventory spread thin",
    "body": "Pairs scattered across channels with no rule for which channel gets scarce sizes."
  },
  {
    "icon": "fa-solid fa-clock",
    "title": "Managed in spare moments",
    "body": "Repricing, shipping and authentication queries squeezed around everything else."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "GOAT Seller Management",
    "body": "Seller operations, listing cadence, repricing rhythm and the weekly routine that keeps pairs moving.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Listing & Catalog Management",
    "body": "Catalogue matching, condition notes, size runs and attributes completed for every pair."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "GOAT SEO & Listing Optimization",
    "body": "Keyword research for how buyers search model, colourway and size on GOAT.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Pricing & Promotion Management",
    "body": "Market-based pricing, offers where eligible and drop-day price strategy.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Release & Drop Management",
    "body": "Release calendar, seasonal demand and restock moments planned with stock ready."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Photography & Creative",
    "body": "Condition photography, detail shots and presentation that earn trust at comparison speed.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Conversion & Sell-Through Optimization",
    "body": "Size-level pricing and repricing that turn listings into authenticated sales.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Resale Strategy",
    "body": "Sell-through by model and size, sourcing guidance and multi-channel resale planning.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Keyword research from buyer search behaviour",
      "Market-price analysis by model, colourway and size",
      "Category and authentication requirement mapping"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Titles with model, colourway and size clear",
      "Condition, wear and flaws described honestly",
      "Box and accessory completeness stated",
      "Copy written for buyers comparing similar pairs"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalog Structure",
    "items": [
      "Catalogue matching and variant placement",
      "Size, condition and attribute completeness",
      "Cover-photo standards across listings",
      "New-release launch readiness and pricing plan"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Sell-through tracking by model and size",
      "Stale listing repricing cycle",
      "Authentication outcomes reviewed weekly",
      "Continuous updates on a documented cycle"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Seller account management — listings, policies and cadence",
    "Repricing schedule against the live market",
    "Pricing and competitor monitoring by size"
  ],
  [
    "Release-calendar and drop-day management",
    "Operational monitoring — ship-to-verify, rejections and ratings",
    "Inventory coordination including sourcing and intake grading"
  ],
  [
    "Condition and completeness maintenance",
    "Performance reporting on sales, sell-through and payout",
    "Ongoing optimization queued weekly and prioritised by revenue impact"
  ]
];

const organicLists: string[][] = [
  [
    "Keyword research from buyer search behaviour",
    "Title optimization with model and size up front",
    "Attribute completeness, which feeds search filtering"
  ],
  [
    "Listing freshness keeping pairs visible",
    "Release-day readiness for demand spikes",
    "Seller rating as a standing trust input"
  ],
  [
    "Price position against the live market",
    "Cover-photo quality as a click-through factor",
    "Competitor seller tracking by model"
  ]
];

const paidLists: string[][] = [
  [
    "Offer structure by margin and stock age",
    "Drop-day pricing that captures release demand",
    "Promoted placements where eligible, tested by category"
  ],
  [
    "Price timing built around releases and restocks",
    "Watch and offer analysis reviewed weekly",
    "New-release support separated from evergreen listings"
  ],
  [
    "Discounts modelled against seller fees",
    "Channel-level split across GOAT, StockX and eBay",
    "Promotion measured against net payout, not headline price"
  ]
];

const healthLists: string[][] = [
  [
    "Ratings, reviews and buyer-message monitoring",
    "Listing status — removed, flagged or non-compliant pairs",
    "Ship-to-verify time and tracking performance"
  ],
  [
    "Authentication rejection tracking with cause analysis",
    "Inventory age and sell-through monitoring",
    "Pricing monitoring across comparable sellers"
  ],
  [
    "Authenticity and policy compliance maintenance",
    "Release and promotion calendar awareness",
    "Operational reporting with an exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/fsh-insight-conversion.webp",
    "alt": "Folded shirt styled with a phone, watch and sneakers",
    "title": "Sneaker & streetwear styling"
  },
  {
    "img": "/images/fsh-merchandising.webp",
    "alt": "Flat lay of apparel and accessories styled for a product shoot",
    "title": "Flat lay presentation"
  },
  {
    "img": "/images/aus-ind-sports.webp",
    "alt": "A group training together in a gym",
    "title": "Athletic category context"
  },
  {
    "img": "/images/jwl-hero.webp",
    "alt": "A jewellery display case filled with rings and necklaces",
    "title": "Luxury accessories"
  },
  {
    "img": "/images/ebay-tile-swatches.webp",
    "alt": "Coloured textile samples laid side by side",
    "title": "Colourway accuracy"
  },
  {
    "img": "/images/shopee-tile-main.webp",
    "alt": "A product styling set with studio lighting",
    "title": "Studio condition shots"
  },
  {
    "img": "/images/fsh-returns.webp",
    "alt": "Folded clothing packed into a box ready for delivery or return",
    "title": "Packing for authentication"
  },
  {
    "img": "/images/cs-lumen-hero.webp",
    "alt": "Fashion studio with a clothing rack and styled garments",
    "title": "Streetwear presentation"
  }
];

const creativeLists: string[][] = [
  [
    "Cover photos that read clearly at thumbnail size",
    "Condition and flaw photography that prevents rejections",
    "Box, label and accessory evidence shots",
    "Lifestyle styling where the category allows"
  ],
  [
    "Colour-accurate imagery under consistent lighting",
    "Release-day and seasonal creative",
    "Seller profile presentation maintained",
    "Short video support where eligible"
  ]
];

const journeyLabels = [
  "Discovery",
  "Listing page",
  "Authentication",
  "Repeat buyer"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Price against live market by size",
      "Titles aligned to buyer search intent",
      "Scarce-size allocation across channels"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Cover-photo sequence and legibility",
      "Condition and completeness clarity",
      "Offer and payout framing"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Authentication pass rate protected",
      "Honest flaw disclosure",
      "Fast, tracked ship-to-verify"
    ]
  },
  {
    "title": "Retention",
    "items": [
      "Release alerts for repeat buyers",
      "Sourcing matched to proven demand",
      "Size-run planning for core models"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "Source & grade",
  "Listings ready",
  "Price push",
  "Release / peak",
  "Post-release"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Resale Calendar",
    "items": [
      "Releases and restocks planned ahead",
      "Listings built around drop moments",
      "Stock and photography planning against peak demand"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion Mechanics",
    "items": [
      "Offer construction with modelled payout",
      "Drop-day price design",
      "Price monitoring across resale channels during events"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Campaign Traffic",
    "items": [
      "Repricing intensity scaled for release windows",
      "Listing refresh ahead of drops",
      "New-release support inside event traffic"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Release",
    "items": [
      "Net payout after fees and shipping",
      "Sell-through quality from release buyers",
      "Learnings fed into the next drop cycle"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Listing quality, price position, condition presentation, ship-to-verify speed and authentication outcomes. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Buyer keyword research, market-price analysis by size, plus a payout model with fees and rejection risk in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan around the release calendar, with named owners and target metrics."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Fix photos, condition notes and completeness before pushing price."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Offers and release-day pricing timed to demand, scaled into peaks."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Ratings, authentication and sell-through monitored weekly, then scaling — more categories, or adjacent resale channels."
  }
];

const fitRows = [
  {
    "goal": "Launch as a serious seller",
    "fit": "Seller setup — catalogue matching, listing standards and repricing rhythm."
  },
  {
    "goal": "Fix listings that do not sell",
    "fit": "Listing management — photos, condition notes, completeness and titles."
  },
  {
    "goal": "Improve listing visibility",
    "fit": "GOAT SEO plus price position against the live market."
  },
  {
    "goal": "Increase sales",
    "fit": "Listing optimization plus size-level pricing plus releases, in that order."
  },
  {
    "goal": "Grow repeat buyers",
    "fit": "Release readiness, sourcing matched to demand and seller rating."
  },
  {
    "goal": "Protect authentication pass rate",
    "fit": "Condition discipline, completeness checks and ship-to-verify speed."
  },
  {
    "goal": "Clear stale inventory",
    "fit": "Repricing and channel reallocation for aged pairs."
  },
  {
    "goal": "Expand across resale",
    "fit": "Multi-channel strategy across GOAT, StockX and eBay on one inventory plan."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-shirt",
    "title": "Resale-Native Focus",
    "body": "GOAT buyers compare price and condition at a glance, and we build listings that win that comparison."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About the Model",
    "body": "Authenticated resale means verification gates payout; we say so before you spend anything."
  },
  {
    "icon": "fa-solid fa-share-nodes",
    "title": "Size-Level Pricing",
    "body": "Every size priced against its own market, not averaged across the run."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "We Protect Pass Rates",
    "body": "Condition, completeness and ship time monitored weekly, because rejections erase margin."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Release Calendar Discipline",
    "body": "Drops and restocks planned well ahead rather than reactively."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "Sell-through, market movement and stock age drive decisions."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Net payout after fees and shipping — less flattering, more useful."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "GOAT alongside StockX and eBay, with inventory kept in harmony."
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
    "name": "Court Supply Co.",
    "sub": "GOAT — sneakers",
    "img": "/images/can-ind-sports.webp",
    "alt": "A group training together in a gym",
    "gallery": "Court Supply listing photography",
    "challenge": "Great pairs, stale prices: asks set by cost while the market moved underneath them.",
    "services": "Seller management, listings and pricing.",
    "strategy": "Reprice by size against the live market, rebuild condition evidence, and set a weekly repricing rhythm.",
    "result": "Sell-through up across core models with authentication pass rate held at 99%.",
    "metrics": [
      {
        "value": "+34%",
        "label": "Sell-through"
      },
      {
        "value": "99%",
        "label": "Auth. pass"
      },
      {
        "value": "-22%",
        "label": "Days to sell"
      }
    ]
  },
  {
    "name": "Northline Streetwear",
    "sub": "GOAT — streetwear",
    "img": "/images/dub-ind-sports.webp",
    "alt": "A group training together in a gym",
    "gallery": "Northline release-day edit",
    "challenge": "Release moments missed and dead sizes tying up cash in a falling market.",
    "services": "Inventory operations, releases and analytics.",
    "strategy": "Age-based repricing, drop-day readiness planned a month out, and scarce-size allocation rules.",
    "result": "Aged stock cleared faster and margin per pair improved on the same inventory.",
    "metrics": [
      {
        "value": "-31%",
        "label": "Stock age"
      },
      {
        "value": "+17%",
        "label": "Margin/pair"
      },
      {
        "value": "2.6x",
        "label": "Size turnover"
      }
    ]
  },
  {
    "name": "Marlowe Luxury Resale",
    "sub": "GOAT — luxury accessories",
    "img": "/images/portfolio-fitness-gear.webp",
    "alt": "Hands gripping dumbbells in a gym",
    "gallery": "Marlowe condition photography",
    "challenge": "Condition notes too vague for authentication, so sales were rejected or repriced after verification.",
    "services": "Listing quality, creative and operations.",
    "strategy": "Completeness checklists, flaw photography and ship-to-verify discipline on every sale.",
    "result": "Rejections down and payout predictability up on similar stock.",
    "metrics": [
      {
        "value": "-64%",
        "label": "Rejections"
      },
      {
        "value": "+26%",
        "label": "Net payout"
      },
      {
        "value": "+21%",
        "label": "Repeat buyers"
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
    <div className="goa-card-head">
      <span className="goa-tile goa-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="goa-list-card">
      <div className="goa-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function GoatSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero goa-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">GOAT Seller Management</Pill>
              <h1>GOAT Seller Management for Authenticated Resale</h1>
              <p className="lead">GOAT is a resale platform for sneakers, streetwear and luxury items, not a conventional web store: sellers list against GOAT's catalogue and live market prices, and sold items are authenticated before payout. We run resale operations like a business, with pricing and condition discipline worked deliberately.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row goa-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a GOAT audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="goa-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/fsh-insight-seo.webp"
                  alt="Sneakers beside a folded hoodie on a plain background"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="goa-hero-stats">
                {heroStats.map((s) => (
                  <div className="goa-hero-stat" key={s.label}>
                    <span className="goa-hero-stat-icon">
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
      <section className="section goa-page">
        <div className="container">
          <div className="goa-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>GOAT seller challenges we solve</h2>
            <p className="lead">GOAT rewards market-priced listings with honest condition grading and complete boxes and accessories. Most stalled sellers are overpriced or under-documented long before demand is the problem.</p>
          </div>
          <div className="goa-prob-grid">
            {problems.map((pr) => (
              <article className="goa-prob-card" key={pr.title}>
                <span className="goa-tile goa-tile-orange goa-tile-lg">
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
      <section className="section section-soft goa-page">
        <div className="container">
          <div className="goa-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our GOAT services</h2>
            <p className="lead">Eight services covering the whole seller operation. On GOAT, price position and authentication readiness gate everything else, so that is where the work starts.</p>
          </div>
          <div className="goa-services-grid">
            {services.map((sv) => (
              <article className="goa-service-card" key={sv.num}>
                <p className="goa-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="goa-closing">Selling resale elsewhere too? See <Link href="/stockx-seller-management/">StockX</Link> or <Link href="/platforms/">all platforms we support</Link>.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft goa-page">
        <div className="container">
          <div className="goa-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">The daily operational work. Repricing consistency and ship-to-verify speed are the two things that most often hold a seller back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="goa-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to GOAT.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section goa-page">
        <div className="container">
          <div className="goa-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Listing work is unusually front-loaded, because a resale pair sells on its price, condition evidence and completeness.</p>
          </div>
          <div className="goa-ops-grid">
            {catalogCards.map((c) => (
              <article className="goa-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="goa-closing">On the last few sellers we took on, most listings had no completeness statement. Adding one is usually free conversion and fewer rejections.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft goa-page">
        <div className="container">
          <div className="goa-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>GOAT search &amp; organic visibility</h2>
            <p className="lead">GOAT discovery mixes search, market price position, releases and seller trust. Keywords alone address one of four.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="goa-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  goa-page">
        <div className="container">
          <div className="goa-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>GOAT advertising &amp; paid growth</h2>
            <p className="lead">Paid and promotional levers on GOAT are mostly pricing, offers and release timing rather than classic ads. Timing them to drops matters more than spend.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="goa-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft goa-page">
        <div className="container">
          <div className="goa-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">Photography is the evidence on GOAT. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="goa-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="goa-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="goa-bullets-card">
            <div className="goa-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="goa-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section goa-page goa-navy">
        <div className="container">
          <div className="goa-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control checkout or authentication, so optimization means everything upstream — and on GOAT, price and trust do much of the selling.</p>
          </div>
          <div className="goa-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="goa-journey-item">
                <h4 className="goa-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right goa-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="goa-conv-grid">
            {conversionCards.map((c) => (
              <article className="goa-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list goa-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="goa-closing goa-closing-navy">A seller who never reprices quietly caps their own sell-through no matter how good the pairs are. Fixing pricing rhythm is often worth more than new stock.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  goa-page">
        <div className="container">
          <div className="goa-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Marketplace operations &amp; seller performance</h2>
            <p className="lead">The monitoring layer. Authentication outcomes, ship-to-verify speed and ratings affect payout and seller standing directly.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section goa-page">
        <div className="container">
          <div className="goa-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; regional peaks</h2>
            <p className="lead">The resale calendar concentrates around releases, restocks and gifting peaks. Planning inventory and pricing around them decides a large share of the year.</p>
          </div>
          <div className="goa-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="goa-timeline-item">
                <h4 className="goa-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right goa-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="goa-ops-grid">
            {campaignCards.map((c) => (
              <article className="goa-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="goa-closing">Peak moments are won on listing and pricing preparation, not last-minute price cuts. Treating drop days as normal days is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft goa-page">
        <div className="container">
          <div className="goa-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our GOAT growth process</h2>
            <p className="lead">Six steps. Pricing and condition presentation sit at the front, because nothing else can start until listings are market-priced and authentication-ready.</p>
          </div>
          <div className="goa-steps-grid">
            {steps.map((st) => (
              <article className="goa-step-card" key={st.num}>
                <p className="goa-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="goa-closing">Holding yesterday's price in a falling market is the most common wasted effort on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section goa-page">
        <div className="container">
          <div className="goa-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>GOAT services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most sellers need two of these, not eight.</p>
          </div>
          <div className="goa-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`goa-compare-row${i % 2 === 1 ? " goa-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft goa-page">
        <div className="container">
          <div className="goa-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for GOAT</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="goa-why-grid">
            {whyUs.map((w) => (
              <article className="goa-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section goa-page">
        <div className="container">
          <div className="goa-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>GOAT results &amp; case studies</h2>
            <p className="lead">Three resale sellers with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="goa-case-grid">
            {cases.map((c) => (
              <article className="goa-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="goa-case-sub">{c.sub}</p>
                <Image className="goa-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="goa-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="goa-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="goa-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="goa-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="goa-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="goa-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="goa-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row goa-case-btns">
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
      <section className="section goa-page">
        <div className="container">
          <div className="goa-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>GOAT FAQs</h2>
            <p className="lead">Eight questions that come up in most GOAT conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section goa-page final-cta-blue goa-cta">
        <div className="container">
          <h2>Find out what your GOAT listings are actually capable of</h2>
          <p className="lead">Book a GOAT audit. We will review price position, listing quality, condition presentation, authentication outcomes, shipping and ratings, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row goa-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a GOAT audit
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

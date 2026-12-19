import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Trade Me Seller Management Agency | New Zealand Marketplace Growth",
  description: "Trade Me seller management for New Zealand businesses: general marketplace listings, auction and Buy Now strategy, search visibility, promotions, seller fees modelled honestly, and operations.",
  alternates: { canonical: "https://dazzlecommerce.com/trade-me-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/trade-me-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Trade Me Seller Management Agency | New Zealand Marketplace Growth",
    description: "Trade Me seller management for New Zealand businesses: general marketplace listings, auction and Buy Now strategy, search visibility, promotions, seller fees modelled honestly, and operations.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Trade Me Seller Management Agency | New Zealand Marketplace Growth",
    description: "Trade Me seller management for New Zealand businesses: general marketplace listings, auction and Buy Now strategy, search visibility, promotions, seller fees modelled honestly, and operations.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Is Trade Me just auctions?",
    "a": "No. Trade Me is New Zealand’s broad marketplace and classifieds platform: general goods sell by auction and Buy Now, while Motors and Property run as their own verticals with their own listing models. Most businesses we help sell general goods, with motors or property context handled separately where relevant."
  },
  {
    "q": "How do Trade Me seller fees work?",
    "a": "Generally, expect listing or success-based fees that vary by category and listing type, with optional promotional extras, and different fee structures again in Motors and Property. Rates change, so we model net proceeds per item from the current fee schedule before pricing anything."
  },
  {
    "q": "Auction or Buy Now — which is better?",
    "a": "It depends on scarcity and demand. Auctions suit unique, used or hard-to-price items; Buy Now suits stocked retail lines where shoppers want certainty. Many sellers run both deliberately rather than defaulting to one."
  },
  {
    "q": "Why are our Trade Me listings not selling?",
    "a": "Usually search titles, weak first photos, shipping costs that surprise at checkout, or feedback that makes buyers hesitate. New Zealand is a small, trust-driven market, so presentation and reputation carry unusual weight."
  },
  {
    "q": "Do promotions on Trade Me matter?",
    "a": "Yes, where the maths works. Promotional listing options and category visibility can lift sell-through, but in a small market they should be tested category by category against net proceeds, not bought by habit."
  },
  {
    "q": "Who handles shipping and buyer questions?",
    "a": "You do, as the seller. Clear shipping options, honest condition grading and fast, friendly answers are core to Trade Me conversion, especially for used and one-off items."
  },
  {
    "q": "Who owns the Trade Me account?",
    "a": "You do, always. The account, feedback history, listings and buyer relationships sit with your business. We work as your operating partner with the access you grant, and everything stays documented and yours."
  },
  {
    "q": "Can you manage Trade Me alongside eBay and a web store?",
    "a": "Yes. Many New Zealand sellers run Trade Me beside their own store and sometimes eBay for export. We keep inventory, pricing and shipping promises in harmony across channels."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-gavel",
    "value": "+39%",
    "label": "Sell-through rate"
  },
  {
    "icon": "fa-solid fa-star",
    "value": "99.8%",
    "label": "Positive feedback held"
  },
  {
    "icon": "fa-solid fa-chart-line",
    "value": "2.7x",
    "label": "Watchlist conversion"
  },
  {
    "icon": "fa-solid fa-truck",
    "value": "<24h",
    "label": "Avg. dispatch time"
  }
];

const heroChecks = [
  "Honest model first: Trade Me is New Zealand’s general marketplace plus Motors and Property verticals, each with its own listing model and fees — we plan for the vertical you actually sell in",
  "Auction and Buy Now chosen per item on scarcity and demand, not by habit, with reserve and start prices modelled against fees",
  "Feedback, shipping clarity and condition honesty treated as ranking inputs in a small, trust-driven market"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-camera",
    "title": "Weak first photo",
    "body": "Dark or cluttered lead images that lose the search-results scroll before the listing is opened."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Titles buyers cannot search",
    "body": "Cute or abbreviated titles with none of the brand, model or size terms Kiwis actually type."
  },
  {
    "icon": "fa-solid fa-gavel",
    "title": "Wrong sale format",
    "body": "Stocked retail lines put to auction, or one-off items fixed at a Buy Now nobody pays."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Shipping surprises",
    "body": "Freight costs revealed late, rural delivery ignored, and buyers abandoning at the total."
  },
  {
    "icon": "fa-solid fa-shirt",
    "title": "Condition grading vague",
    "body": "Used items described optimistically, and feedback and disputes following from surprised buyers."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Questions unanswered",
    "body": "Buyer questions sitting for days while the same item sells from another seller."
  },
  {
    "icon": "fa-solid fa-star-half-stroke",
    "title": "Feedback left to chance",
    "body": "No follow-up on completed trades, so a thin feedback profile makes every listing harder."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Pricing without fee maths",
    "body": "Start prices set before success fees and promotion costs are modelled into net proceeds."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Peak moments missed",
    "body": "Christmas, back-to-school and seasonal demand skipped because listings were not ready."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Categories misused",
    "body": "Items listed where browsers never look, or motors and property rules applied to general goods."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "No sell-through view",
    "body": "Unsold listings relisted unchanged, tying up cash and listing effort."
  },
  {
    "icon": "fa-solid fa-clock",
    "title": "Managed in spare moments",
    "body": "Questions, dispatch and relisting squeezed around everything else, so the rhythm collapses."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Trade Me Store Management",
    "href": "/ecommerce-management/",
    "body": "Account operations, listing cadence, sale-format strategy and the weekly rhythm that keeps listings moving."
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Listing & Catalogue Management",
    "body": "Titles, descriptions, condition notes, shipping options and attributes completed for every item."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Trade Me SEO & Listing Optimization",
    "href": "/ecommerce-seo/",
    "body": "Keyword research for how New Zealand buyers search brand, model and size."
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Promotions & Paid Visibility",
    "href": "/ecommerce-ppc/",
    "body": "Promotional listing options tested by category against net proceeds."
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Campaign & Seasonal Management",
    "body": "Christmas, back-to-school and seasonal peaks planned with stock ready to list."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Photography & Creative",
    "href": "/ecommerce-creative-content/",
    "body": "Lead photos, detail and condition imagery that earn trust at search-results speed."
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Conversion & Sell-Through Optimization",
    "href": "/conversion-rate-optimization/",
    "body": "Pricing, format choice, shipping clarity and relisting that turn watchers into buyers."
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Marketplace Strategy",
    "href": "/ecommerce-marketing/",
    "body": "Sell-through by category, fee modelling and multi-channel planning for NZ sellers."
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Keyword research from buyer search behaviour",
      "Comparable sold-price analysis by category",
      "Category and listing-format requirement mapping"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Titles with brand, model and size clear",
      "Condition, faults and measurements in full",
      "Shipping options and rural delivery stated plainly",
      "Copy written for buyers comparing similar listings"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Listing Structure",
    "items": [
      "Category placement and attributes completed",
      "Auction versus Buy Now decided per item",
      "Lead-photo standards across the account",
      "Peak-season listing readiness plan"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Sell-through tracking by category",
      "Unsold listing repricing and relisting cycle",
      "Watcher-to-buyer conversion reviewed weekly",
      "Continuous updates on a documented cycle"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Account management — profile, policies and listing cadence",
    "Question answering and buyer communication rhythm",
    "Pricing and competitor monitoring across categories"
  ],
  [
    "Feedback growth and reputation management",
    "Operational monitoring — dispatch time, disputes and ratings",
    "Inventory coordination including one-off and used stock"
  ],
  [
    "Shipping template and rural-delivery maintenance",
    "Performance reporting on sales, fees and sell-through",
    "Ongoing optimization queued weekly and prioritised by revenue impact"
  ]
];

const organicLists: string[][] = [
  [
    "Keyword research from buyer search behaviour",
    "Title optimization with brand and model up front",
    "Category and attribute completeness, which feeds filtering"
  ],
  [
    "Listing freshness and relisting cadence",
    "Watcher counts as a demand signal",
    "Feedback profile as a standing trust input"
  ],
  [
    "Price position against comparable sold items",
    "Lead-photo quality as a click-through factor",
    "Competitor seller tracking by category"
  ]
];

const paidLists: string[][] = [
  [
    "Promotional options structured by margin and stock age",
    "Auction start and reserve design that creates competition",
    "Featured visibility where offered, tested by category"
  ],
  [
    "Promotion timing built around paydays and peaks",
    "Watcher and question analysis reviewed weekly",
    "Clearance support separated from evergreen lines"
  ],
  [
    "Promotion cost modelled against success fees",
    "Channel budget split across Trade Me, eBay and web store",
    "Promotion measured on net proceeds, not headline price"
  ]
];

const healthLists: string[][] = [
  [
    "Feedback, ratings and question monitoring",
    "Listing status — removed or non-compliant items",
    "Dispatch time and tracking performance"
  ],
  [
    "Dispute and return tracking with cause analysis",
    "Stock age and sell-through monitoring",
    "Pricing monitoring across comparable listings"
  ],
  [
    "Category policy compliance, including Motors and Property rules where relevant",
    "Peak and promotion calendar awareness",
    "Operational reporting with an exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/ebay-tile-main.webp",
    "alt": "Amber dropper bottle beside a smear of golden oil",
    "title": "Lead product shot"
  },
  {
    "img": "/images/ebay-tile-detail.webp",
    "alt": "Plain white canister on a pale background",
    "title": "Clean pack shot"
  },
  {
    "img": "/images/ebay-tile-lifestyle.webp",
    "alt": "White pump bottles on stacked books beside a vase of blossom",
    "title": "Lifestyle setting"
  },
  {
    "img": "/images/ebay-tile-scale.webp",
    "alt": "Yellow tape measure with metal rulers",
    "title": "Size & scale"
  },
  {
    "img": "/images/ebay-tile-swatches.webp",
    "alt": "Colour swatch books in green, blue, purple and red",
    "title": "Colour options"
  },
  {
    "img": "/images/aut-fitment.webp",
    "alt": "Blue performance car engine in an engine bay",
    "title": "Motors context"
  },
  {
    "img": "/images/aut-catalog.webp",
    "alt": "Silver classic car parked in a warehouse of shelved boxes",
    "title": "Motors listings"
  },
  {
    "img": "/images/ebay-tile-branding.webp",
    "alt": "Desk with laptop, tablet, colour swatches and a hand sketching",
    "title": "Listing workflow"
  }
];

const creativeLists: string[][] = [
  [
    "Lead photos that read clearly at search thumbnail size",
    "Condition and fault photography that prevents disputes",
    "Measurement and scale graphics for size-critical items",
    "Lifestyle imagery where the item allows"
  ],
  [
    "Consistent lighting so colours stay true",
    "Seasonal and clearance creative refreshes",
    "Store profile presentation maintained",
    "Short video support where formats allow"
  ]
];

const journeyLabels = [
  "Discovery",
  "Listing page",
  "Bid / Buy Now",
  "Repeat buyer"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Price against comparable sold items",
      "Titles aligned to buyer search intent",
      "Auction versus Buy Now presentation"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Lead-photo sequence and legibility",
      "Condition and shipping clarity",
      "Offer and freight framing"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Feedback profile and answered questions",
      "Honest fault disclosure",
      "Fast, tracked dispatch"
    ]
  },
  {
    "title": "Retention",
    "items": [
      "Watcher updates on relists and drops",
      "Repeat-buyer communication",
      "Range matched to what your buyers want"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "Stock ready",
  "Listings live",
  "Promotion push",
  "Peak",
  "Post-campaign"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "NZ Retail Calendar",
    "items": [
      "Christmas and back-to-school peaks planned ahead",
      "Seasonal categories built around demand moments",
      "Stock and photography planning against peak demand"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion Mechanics",
    "items": [
      "Promotional listing construction with modelled fees",
      "Clearance and bundle design",
      "Price monitoring across channels during peaks"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Campaign Traffic",
    "items": [
      "Listing volume scaled for peak windows",
      "Store profile and category refresh",
      "New-line support inside peak traffic"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Campaign",
    "items": [
      "Net proceeds after fees and promotions",
      "Feedback quality from peak buyers",
      "Learnings fed into the next peak cycle"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Account activity, listing quality, search visibility, pricing, fees, shipping and feedback. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Buyer keyword research, comparable sold-price analysis, plus a proceeds model with current fees in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan around the NZ retail calendar, with named owners and target metrics."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Fix photos, condition notes and shipping clarity before pushing promotion."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Format choice, promotions and relisting timed to demand and peaks, scaled into Christmas."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Feedback, dispatch and sell-through monitored weekly, then scaling — more categories, or adjacent channels."
  }
];

const fitRows = [
  {
    "goal": "Launch a serious Trade Me presence",
    "fit": "Account setup — profile, listing standards, shipping templates and format strategy."
  },
  {
    "goal": "Fix listings that do not sell",
    "fit": "Listing management — photos, titles, condition notes and shipping clarity."
  },
  {
    "goal": "Improve search visibility",
    "fit": "Trade Me SEO plus category and relisting strategy."
  },
  {
    "goal": "Increase sell-through",
    "fit": "Listing optimization plus format choice plus promotions, in that order."
  },
  {
    "goal": "Grow repeat buyers",
    "fit": "Feedback strategy, watcher communication and range planning."
  },
  {
    "goal": "Protect feedback",
    "fit": "Dispatch discipline, honest grading and dispute management."
  },
  {
    "goal": "Clear stale stock",
    "fit": "Repricing, format switching and clearance construction for aged listings."
  },
  {
    "goal": "Expand beyond Trade Me",
    "fit": "Multi-channel strategy across Trade Me, eBay and your web store on one inventory plan."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-kiwi-bird",
    "title": "NZ-Native Focus",
    "body": "Trade Me buyers compare condition, freight and feedback quickly, and we build listings that win that comparison."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About Fees",
    "body": "Success fees and promotion costs modelled before pricing, not discovered after the sale."
  },
  {
    "icon": "fa-solid fa-gavel",
    "title": "Format as a Strategy",
    "body": "Auction versus Buy Now decided per item on scarcity and demand, not habit."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "We Protect Feedback",
    "body": "Questions, disputes and dispatch monitored weekly, because reputation gates conversion in a small market."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Peak Calendar Discipline",
    "body": "Christmas and seasonal peaks planned well ahead rather than reactively."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "Sell-through, watcher conversion and stock age drive decisions."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Net proceeds after fees and freight — less flattering, more useful."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "Trade Me alongside eBay and your web store, with inventory kept in harmony."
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
    "name": "Harbour Home Goods",
    "sub": "Trade Me — homewares",
    "img": "/images/ebay-case-kitchenary.webp",
    "alt": "Stainless steel pots arranged on a dark kitchen bench",
    "gallery": "Harbour listing photography",
    "challenge": "Good stock, invisible listings: abbreviated titles, freight revealed late, and questions answered days later.",
    "services": "Listing management, shipping and operations.",
    "strategy": "Rebuild titles around buyer search terms, state freight plainly including rural options, and set a daily question rhythm.",
    "result": "Sell-through and watcher conversion up, with feedback held near perfect.",
    "metrics": [
      {
        "value": "+39%",
        "label": "Sell-through"
      },
      {
        "value": "2.7x",
        "label": "Watcher conversion"
      },
      {
        "value": "99.8%",
        "label": "Positive feedback"
      }
    ]
  },
  {
    "name": "Southern Grooming Co.",
    "sub": "Trade Me — health & beauty",
    "img": "/images/ebay-case-grooming.webp",
    "alt": "Amber dropper bottle and black tin on a dark surface",
    "gallery": "Southern product creative",
    "challenge": "Stocked lines put to auction by default, so prices swung and margin leaked on fees.",
    "services": "Format strategy, pricing and promotions.",
    "strategy": "Move stocked lines to Buy Now with fee-modelled pricing, keep auctions for clearance only.",
    "result": "Steadier margin per order and faster stock turn on the same range.",
    "metrics": [
      {
        "value": "+24%",
        "label": "Margin/order"
      },
      {
        "value": "-28%",
        "label": "Stock age"
      },
      {
        "value": "+31%",
        "label": "Repeat buyers"
      }
    ]
  },
  {
    "name": "Classic Motors NZ",
    "sub": "Trade Me Motors — vehicles",
    "img": "/images/aut-hero.webp",
    "alt": "Mechanic working under the open bonnet of a car in a workshop",
    "gallery": "Classic Motors listing imagery",
    "challenge": "Vehicle listings with thin history, poor photos and no enquiry rhythm, in a vertical where trust is everything.",
    "services": "Motors listing content and enquiry operations.",
    "strategy": "Full history and condition disclosure, photo standards, and same-day enquiry handling.",
    "result": "Enquiry quality and sale rate up across listed vehicles.",
    "metrics": [
      {
        "value": "+33%",
        "label": "Enquiries"
      },
      {
        "value": "+19%",
        "label": "Sale rate"
      },
      {
        "value": "<24h",
        "label": "Response time"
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
    <div className="trm-card-head">
      <span className="trm-tile trm-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="trm-list-card">
      <div className="trm-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function TradeMeSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero trm-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Trade Me Seller Management</Pill>
              <h1>Trade Me Seller Management for NZ Businesses</h1>
              <p className="lead">Trade Me is New Zealand’s marketplace and classifieds home ground: general goods sell by auction and Buy Now, while Motors and Property run as verticals of their own. Visibility comes from search titles, lead photos, freight clarity and feedback as much as from price. We run that engine deliberately.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row trm-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Trade Me audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="trm-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/ebay-hero.webp"
                  alt="Clothing rails of garments in a vintage-style store with framed pictures"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="trm-hero-stats">
                {heroStats.map((s) => (
                  <div className="trm-hero-stat" key={s.label}>
                    <span className="trm-hero-stat-icon">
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
      <section className="section trm-page">
        <div className="container">
          <div className="trm-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Trade Me seller challenges we solve</h2>
            <p className="lead">Trade Me rewards clear titles, honest condition grading and freight stated up front. Most stalled accounts are hard to trust long before price is the problem.</p>
          </div>
          <div className="trm-prob-grid">
            {problems.map((pr) => (
              <article className="trm-prob-card" key={pr.title}>
                <span className="trm-tile trm-tile-orange trm-tile-lg">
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
      <section className="section section-soft trm-page">
        <div className="container">
          <div className="trm-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Trade Me services</h2>
            <p className="lead">Eight services covering the whole account. On Trade Me, listing clarity and feedback gate everything else, so that is where the work starts.</p>
          </div>
          <div className="trm-services-grid">
            {services.map((sv) => (
              <article className="trm-service-card" key={sv.num}>
                <p className="trm-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="trm-closing">Selling beyond New Zealand too? See <Link href="/ebay-store-management/">eBay</Link>, <Link href="/carousell-seller-management/">Carousell</Link> or <Link href="/platforms/">all platforms we support</Link>.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft trm-page">
        <div className="container">
          <div className="trm-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">The daily operational work. Question speed and dispatch time are the two things that most often hold a seller back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="trm-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to Trade Me.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section trm-page">
        <div className="container">
          <div className="trm-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Listing work is unusually front-loaded, because an item sells on its lead photo, condition honesty and freight clarity.</p>
          </div>
          <div className="trm-ops-grid">
            {catalogCards.map((c) => (
              <article className="trm-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="trm-closing">On the last few accounts we took on, most listings hid freight until checkout. Stating it plainly is usually free conversion and fewer disputes.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft trm-page">
        <div className="container">
          <div className="trm-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Trade Me search &amp; organic visibility</h2>
            <p className="lead">Trade Me discovery mixes search, category browsing, watchlists and feedback. Keywords alone address one of four.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="trm-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  trm-page">
        <div className="container">
          <div className="trm-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Trade Me advertising &amp; paid growth</h2>
            <p className="lead">Paid and promotional levers on Trade Me are mostly promotional listing options and format choice rather than classic ads. Testing them against net proceeds matters more than spend.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="trm-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft trm-page">
        <div className="container">
          <div className="trm-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">Photography is the shop window on Trade Me. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="trm-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="trm-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="trm-bullets-card">
            <div className="trm-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="trm-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section trm-page trm-navy">
        <div className="container">
          <div className="trm-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control checkout, so optimization means everything upstream — and on Trade Me, trust and responsiveness do much of the selling.</p>
          </div>
          <div className="trm-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="trm-journey-item">
                <h4 className="trm-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right trm-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="trm-conv-grid">
            {conversionCards.map((c) => (
              <article className="trm-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list trm-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="trm-closing trm-closing-navy">An account that answers questions slowly quietly caps its own sales no matter how good the listings are. Fixing responsiveness is often worth more than new stock.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  trm-page">
        <div className="container">
          <div className="trm-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Marketplace operations &amp; seller performance</h2>
            <p className="lead">The monitoring layer. Feedback, dispatch time and dispute outcomes affect buyer trust and account standing directly.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section trm-page">
        <div className="container">
          <div className="trm-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; regional peaks</h2>
            <p className="lead">The NZ calendar concentrates around Christmas, back-to-school and seasonal categories. Planning listings and promotions around them decides a large share of the year.</p>
          </div>
          <div className="trm-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="trm-timeline-item">
                <h4 className="trm-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right trm-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="trm-ops-grid">
            {campaignCards.map((c) => (
              <article className="trm-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="trm-closing">Peak moments are won on listing and freight preparation, not last-minute price cuts. Treating Christmas as a normal month is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft trm-page">
        <div className="container">
          <div className="trm-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Trade Me growth process</h2>
            <p className="lead">Six steps. Listing clarity and feedback sit at the front, because nothing else can start until items are shoppable and trusted.</p>
          </div>
          <div className="trm-steps-grid">
            {steps.map((st) => (
              <article className="trm-step-card" key={st.num}>
                <p className="trm-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="trm-closing">Promoting weak listings harder is the most common wasted effort on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section trm-page">
        <div className="container">
          <div className="trm-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Trade Me services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most sellers need two of these, not eight.</p>
          </div>
          <div className="trm-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`trm-compare-row${i % 2 === 1 ? " trm-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft trm-page">
        <div className="container">
          <div className="trm-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Trade Me</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="trm-why-grid">
            {whyUs.map((w) => (
              <article className="trm-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section trm-page">
        <div className="container">
          <div className="trm-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Trade Me results &amp; case studies</h2>
            <p className="lead">Three NZ sellers with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="trm-case-grid">
            {cases.map((c) => (
              <article className="trm-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="trm-case-sub">{c.sub}</p>
                <Image className="trm-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="trm-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="trm-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="trm-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="trm-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="trm-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="trm-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="trm-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row trm-case-btns">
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
      <section className="section trm-page">
        <div className="container">
          <div className="trm-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Trade Me FAQs</h2>
            <p className="lead">Eight questions that come up in most Trade Me conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section trm-page final-cta-blue trm-cta">
        <div className="container">
          <h2>Find out what your Trade Me account is actually capable of</h2>
          <p className="lead">Book a Trade Me audit. We will review listing quality, search visibility, pricing and fees, format choice, shipping and feedback, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row trm-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Trade Me audit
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

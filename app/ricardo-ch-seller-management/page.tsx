import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "ricardo.ch Seller Management Agency | Swiss Auctions & Marketplace",
  description: "ricardo.ch seller management in Switzerland: auctions and fixed-price B2C selling, fees, fraud prevention, CHF pricing, Swiss VAT, customs and trilingual listings.",
  alternates: { canonical: "https://dazzlecommerce.com/ricardo-ch-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/ricardo-ch-seller-management/",
    siteName: "Dazzle Commerce",
    title: "ricardo.ch Seller Management Agency | Swiss Auctions & Marketplace",
    description: "ricardo.ch seller management in Switzerland: auctions and fixed-price B2C selling, fees, fraud prevention, CHF pricing, Swiss VAT, customs and trilingual listings.",
  },
  twitter: {
    card: "summary_large_image",
    title: "ricardo.ch Seller Management Agency | Swiss Auctions & Marketplace",
    description: "ricardo.ch seller management in Switzerland: auctions and fixed-price B2C selling, fees, fraud prevention, CHF pricing, Swiss VAT, customs and trilingual listings.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Should a business sell by auction or fixed price?",
    "a": "Unique, collectible and clearance stock often discovers its price by auction; repeatable lines with known margin usually belong at fixed price where the platform allows. We decide lot by lot from demand evidence, not habit."
  },
  {
    "q": "How do ricardo.ch fees generally work?",
    "a": "Insertion, success or commission, optional placement and payment costs can apply and change over time, on top of postage, packaging and returns. Check current terms; we model the full CHF cost per lot before listing."
  },
  {
    "q": "How do you reduce fraud and non-payment?",
    "a": "Verified payment routes, no dispatch before cleared funds, serial and condition records, tracked insured postage for value, and caution with address changes and off-platform requests. Risk can be reduced, never eliminated."
  },
  {
    "q": "What about Swiss VAT and customs?",
    "a": "Business sellers may have Swiss VAT duties, and stock entering Switzerland faces customs and import VAT because Switzerland is outside the EU. Used and margin-scheme questions need specialist advice; we flag them early."
  },
  {
    "q": "Which languages should listings use?",
    "a": "German reaches the largest audience, French matters in Romandie, and Italian can pay for the right categories. Brand, model and reference terms travel; condition detail must be understood."
  },
  {
    "q": "Can we sell used and refurbished goods?",
    "a": "Yes, where rules allow, if condition, defects, battery or function and warranty position are stated honestly. Business sellers carry consumer-law duties private sellers may not."
  },
  {
    "q": "What cannot be sold?",
    "a": "Restricted, counterfeit, unsafe and regulated goods are policed, and authenticity evidence matters for luxury and watches. If provenance cannot be shown, do not list it."
  },
  {
    "q": "Who owns the account and records?",
    "a": "Your business — ratings history, lot records, serials and photography included, documented so standing is not lost with a staff change."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-gavel",
    "value": "Auctions",
    "label": "Plus fixed price"
  },
  {
    "icon": "fa-solid fa-people-arrows",
    "value": "C2C & B2C",
    "label": "Swiss buyers"
  },
  {
    "icon": "fa-solid fa-franc-sign",
    "value": "CHF",
    "label": "Fees & postage modelled"
  },
  {
    "icon": "fa-solid fa-shield-halved",
    "value": "Fraud-aware",
    "label": "Proof & payment checks"
  }
];

const heroChecks = [
  "C2C and B2C reality: auctions for price discovery, fixed price where margin needs protecting",
  "Condition, authenticity and postage evidenced lot by lot, with fraud checks on valuable sales",
  "CHF fees, Swiss VAT and customs handled properly — Switzerland is not the EU"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "Everything auctioned",
    "body": "Repeatable margin handed to whoever bids that Sunday."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "Everything fixed price",
    "body": "Collectibles priced from hope and sitting unsold."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Condition by adjective",
    "body": "'Good condition' with no marks, tests or defects shown."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Authenticity unproven",
    "body": "Watches and luxury lots without papers, serials or provenance."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Postage guessed",
    "body": "Swiss parcel, insurance and bulky costs eating the lot."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Fees discovered later",
    "body": "Success, placement and payment costs outside the price."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "End times accidental",
    "body": "Auctions closing when bidders are elsewhere."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "German only by default",
    "body": "Romandie bidders lost on condition detail."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Fraud signals missed",
    "body": "Off-platform payment and address changes entertained."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Returns swapped",
    "body": "No serial, seal or condition record to compare."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "Relists without learning",
    "body": "Same lot, same price, same silence."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Customs assumed away",
    "body": "EU stock treated as if Switzerland were inside it."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "ricardo.ch Account Management",
    "body": "Business seller setup, format rules and daily lot operations.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Listing & Condition Management",
    "body": "Titles, references, defects, contents and postage truthful per lot."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Bidder Discovery",
    "body": "Brand, model and Swiss-language search work that gathers bidders.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Placement Where It Pays",
    "body": "Optional visibility spent only on lots with demand and margin.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Peak & Clearance Planning",
    "body": "Collections, seasons and stock exits timed to Swiss demand."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Proof Photography",
    "body": "Marks, serials, screens, papers and scale shown clearly.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Format & Price Optimization",
    "body": "Starts, reserves where available, fixed price and relist logic.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Channel Choice",
    "body": "Realised price after fees, plus Galaxus, Manor, eBay or your store.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Realised Swiss prices by brand, model, condition and season",
      "Bidder depth and rival lot analysis",
      "Rules mapping: restricted goods, consumer law, VAT and customs"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Titles with brand, reference, size or storage up front",
      "Defects, tests, battery, contents and warranty position in full",
      "Postage, collection and returns stated before bidding",
      "German and French condition detail where it pays"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalogue Structure",
    "items": [
      "Unique, graded, clearance and repeatable stock separated",
      "Variants and bundles built as buyers search",
      "Collections lotted to gather bidders, not confuse them",
      "Slow lots distinguished from seasonal stock"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Unsold lots diagnosed by price, format or evidence",
      "End times tested against Swiss rhythms",
      "Relist rules with changed variables, not repetition",
      "Fee and postage leakage reviewed per category"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Lot pipeline, relists and bidder questions managed daily",
    "Payment verification before dispatch, every time",
    "CHF pricing watched against realised Swiss sales"
  ],
  [
    "Buyer care in German and French where possible",
    "Tracked, insured postage matched to value",
    "Returns checked against serial and condition records"
  ],
  [
    "Placement and seasonal lots maintained",
    "Reporting on realised price, fees and non-payment",
    "Weekly exceptions: valuable lots and disputes first"
  ]
];

const organicLists: string[][] = [
  [
    "Brand, reference and model terms bidders actually type",
    "Attributes complete for filters and saved searches",
    "Swiss German and French variants researched"
  ],
  [
    "Correct category, however tempting a busier one looks",
    "First photograph that proves the lot",
    "Ratings protected by honest condition"
  ],
  [
    "Start and fixed prices set from realised sales",
    "Seasonal lots surfaced before demand",
    "Rival lots and bidder depth tracked"
  ]
];

const paidLists: string[][] = [
  [
    "Placement only where bidder depth justifies it",
    "Collection events built around anchor lots",
    "Bundles that raise lot value without hiding defects"
  ],
  [
    "Timing around pay days, holidays and gift seasons",
    "Creative that shows proof, not hype",
    "Clearance waves separated from premium lots"
  ],
  [
    "Spend modelled after fees, postage and non-payment",
    "Budget compared across Swiss channels",
    "Promotion judged on realised CHF, not views"
  ]
];

const healthLists: string[][] = [
  [
    "Non-payment, disputes and rating threats monitored",
    "Removed lots investigated by rule or evidence cause",
    "Loss and damage on valuable parcels"
  ],
  [
    "Returns and swap attempts by category",
    "Unsold and ageing lot stock",
    "Fee, postage and realised-price drift"
  ],
  [
    "VAT, customs and restricted-goods duties current",
    "Holiday and auction-rhythm awareness",
    "Exception reporting a seller can act on"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/jwl-acquisition.webp",
    "alt": "A pearl necklace on a black bust beside a perfume bottle",
    "title": "Jewellery lots"
  },
  {
    "img": "/images/uk-ind-jewelry.webp",
    "alt": "Gold bracelets and rings arranged on cushions in a tray",
    "title": "Gold & provenance"
  },
  {
    "img": "/images/can-ind-jewelry.webp",
    "alt": "Gold bracelets on stands beside necklaces in a wooden tray",
    "title": "Condition close-ups"
  },
  {
    "img": "/images/jwl-merchandising.webp",
    "alt": "A jeweller working at a bench with tools and materials",
    "title": "Expertise & proof"
  },
  {
    "img": "/images/fsh-returns.webp",
    "alt": "Folded neutral clothing inside an open cardboard box",
    "title": "Fashion & returns"
  },
  {
    "img": "/images/ind-cross-parcel.webp",
    "alt": "Hands holding a parcel with a customs declaration label",
    "title": "Customs & postage"
  },
  {
    "img": "/images/uk-journey-deliver.webp",
    "alt": "A courier handing a parcel to a customer beside a white van",
    "title": "Tracked delivery"
  },
  {
    "img": "/images/fur-delivery.webp",
    "alt": "Movers loading boxes into a truck on a city street",
    "title": "Bulky & collection"
  }
];

const creativeLists: string[][] = [
  [
    "Every mark and defect photographed, not cropped out",
    "Serials, papers and hallmarks where safe to show",
    "Screen-on, function and battery evidence",
    "Scale, contents and packaging visuals"
  ],
  [
    "Consistent light across a collection",
    "Size and fit detail for fashion lots",
    "Postage and collection explainers",
    "Short function clips for valuable devices"
  ]
];

const journeyLabels = [
  "Search saved",
  "Lot inspected",
  "Bid or buy",
  "Paid & delivered"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Format",
    "items": [
      "Auction where bidders compete",
      "Fixed price where margin is known",
      "End times Switzerland can attend"
    ]
  },
  {
    "title": "Evidence",
    "items": [
      "Condition and defects in full",
      "Provenance for valuable lots",
      "Postage before the first bid"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Ratings earned lot by lot",
      "Verified payment and tracked post",
      "Returns position stated plainly"
    ]
  },
  {
    "title": "Repeat",
    "items": [
      "Saved sellers and collections",
      "Regular lot rhythms bidders learn",
      "Clearance without cheapening premium stock"
    ]
  }
];

const campaignTimeline = [
  "Stock triage",
  "Evidence & pricing",
  "Lots ready",
  "Season wave",
  "Peak bidding",
  "Post-sale"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Swiss Auction Calendar",
    "items": [
      "Christmas collectibles, spring clear-outs, winter sport and model cycles",
      "Cantonal holidays and holiday exoduses noted",
      "Carrier and collection capacity for peaks"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Lot Mechanics",
    "items": [
      "Anchor lots gathering bidders for collections",
      "Clearance waves with fee-aware floors",
      "Realised-price watching, not asking prices"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Campaign Traffic",
    "items": [
      "Evidence complete before placement",
      "Language refresh for valuable categories",
      "Seasonal stock listed into demand"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Sale",
    "items": [
      "Realised CHF after fees and postage",
      "Non-payment and dispute quality",
      "Lessons into the next lot wave"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Stock Audit",
    "body": "Unique, graded, clearance and repeatable lines separated and valued."
  },
  {
    "num": "02",
    "title": "Fee & Risk Model",
    "body": "Commission, placement, postage, VAT, customs and fraud exposure per category."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "Formats, languages, end times and seasons with named owners."
  },
  {
    "num": "04",
    "title": "Evidence & List",
    "body": "Condition photography, references and rules completed lot by lot."
  },
  {
    "num": "05",
    "title": "Trade the Waves",
    "body": "Collections and clearance timed to Swiss bidding."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Realised prices and disputes weekly, then more stock or channels."
  }
];

const fitRows = [
  {
    "goal": "Clear stock without fire sales",
    "fit": "Format, floors and wave timing from realised prices."
  },
  {
    "goal": "Sell collectibles properly",
    "fit": "Provenance, lotting and bidder gathering."
  },
  {
    "goal": "Reduce fraud losses",
    "fit": "Payment, serial, postage and returns controls."
  },
  {
    "goal": "Reach Romandie",
    "fit": "French condition detail where categories pay."
  },
  {
    "goal": "Win Christmas bidding",
    "fit": "Giftable lots evidenced and timed early."
  },
  {
    "goal": "Protect ratings",
    "fit": "Honest condition and dispute handling."
  },
  {
    "goal": "Move ageing electronics",
    "fit": "Graded lots before the next model cycle reprices them."
  },
  {
    "goal": "Choose Swiss channels",
    "fit": "ricardo beside Galaxus, Manor or your store by stock type."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-basket-shopping",
    "title": "Format Economics",
    "body": "Auction or fixed price decided by evidence per lot."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Fraud Realism",
    "body": "Controls built for valuable Swiss sales, not theory."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Condition Honesty",
    "body": "Defects shown raise trust and final prices."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "Fee Transparency",
    "body": "Realised CHF after every cost, not hammer price."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Swiss Specifics",
    "body": "VAT, customs, postage and languages handled properly."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Bidder Psychology",
    "body": "End times, anchors and evidence that gather competition."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Relist Learning",
    "body": "Unsold lots changed, not merely repeated."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Channel Honesty",
    "body": "Some stock should not be auctioned at all, and we say so."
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
    "name": "Watch and jewellery seller, illustrative",
    "sub": "ricardo.ch — collectibles",
    "img": "/images/jwl-gifting.webp",
    "alt": "A necklace on a bust beside rings in a dark display case",
    "gallery": "Provenance-led lots",
    "challenge": "Valuable pieces listed with adjectives and no papers shown.",
    "services": "Evidence, lotting and fraud controls.",
    "strategy": "Serial records, condition close-ups, insured tracked post.",
    "result": "More confident bidding in this pattern.",
    "metrics": [
      {
        "value": "Stronger",
        "label": "Bidder trust"
      },
      {
        "value": "Fewer",
        "label": "Disputes"
      },
      {
        "value": "Clearer",
        "label": "Provenance"
      }
    ]
  },
  {
    "name": "Electronics clearance, illustrative",
    "sub": "ricardo.ch — graded devices",
    "img": "/images/elc-acquisition.webp",
    "alt": "A shopper looking at cameras in glass display cabinets",
    "gallery": "Graded waves",
    "challenge": "Mixed-condition devices sold as one vague lot type.",
    "services": "Grading, format and fee modelling.",
    "strategy": "Condition tiers, battery detail, fixed price for repeatable units.",
    "result": "Cleaner realised margin in this pattern.",
    "metrics": [
      {
        "value": "Fewer",
        "label": "Returns"
      },
      {
        "value": "Clearer",
        "label": "Grades"
      },
      {
        "value": "Healthier",
        "label": "Realised CHF"
      }
    ]
  },
  {
    "name": "Home and fashion stock, illustrative",
    "sub": "ricardo.ch — clearance",
    "img": "/images/aus-journey-delivery.webp",
    "alt": "A courier delivering a parcel to a woman at her front door",
    "gallery": "Seasonal clear-out",
    "challenge": "Bulky and fashion stock listed with guessed postage.",
    "services": "Postage, timing and language work.",
    "strategy": "Collection options, French detail, end times bidders can attend.",
    "result": "Faster exits without postage losses.",
    "metrics": [
      {
        "value": "Faster",
        "label": "Sell-through"
      },
      {
        "value": "Fewer",
        "label": "Postage losses"
      },
      {
        "value": "Wider",
        "label": "Bidder reach"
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
    <div className="ric-card-head">
      <span className="ric-tile ric-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="ric-list-card">
      <div className="ric-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function RicardoChSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero ric-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">ricardo.ch Seller Management</Pill>
              <h1>ricardo.ch Seller Management for Swiss Auctions and Fixed-Price Sales</h1>
              <p className="lead">ricardo.ch is Switzerland's auction habit: private sellers, collectors and businesses meeting over watches, electronics, fashion, vehicles' parts, home goods and the long tail no department store stocks. That mix is the opportunity and the risk. Auctions discover price but punish vague condition, fees and postage eat thin lots, and fraud targets anything valuable. We run B2C selling there like a disciplined Swiss shop, not a weekend clear-out.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row ric-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a ricardo.ch audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="ric-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/jwl-insight-seo.webp"
                  alt="Rows of rings on beige display stands"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="ric-hero-stats">
                {heroStats.map((s) => (
                  <div className="ric-hero-stat" key={s.label}>
                    <span className="ric-hero-stat-icon">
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
      <section className="section ric-page">
        <div className="container">
          <div className="ric-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>ricardo.ch challenges we solve for sellers</h2>
            <p className="lead">A one-franc start is a strategy, not a personality. Most ricardo losses come from wrong format, unproven condition, postage surprises or a buyer who was never going to pay.</p>
          </div>
          <div className="ric-prob-grid">
            {problems.map((pr) => (
              <article className="ric-prob-card" key={pr.title}>
                <span className="ric-tile ric-tile-orange ric-tile-lg">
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
      <section className="section section-soft ric-page">
        <div className="container">
          <div className="ric-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our ricardo.ch services</h2>
            <p className="lead">Eight services covering format choice, condition evidence, Swiss fulfilment and fraud-aware operations for business sellers.</p>
          </div>
          <div className="ric-services-grid">
            {services.map((sv) => (
              <article className="ric-service-card" key={sv.num}>
                <p className="ric-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="ric-closing">Comparing Galaxus, Manor or eBay for the same stock? See <Link href="/platforms/">all platforms we support</Link> before splitting lots.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft ric-page">
        <div className="container">
          <div className="ric-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Auction &amp; shop account management</h2>
            <p className="lead">Listings, relists, bidder questions, payment checks and dispatch, run daily in CHF and the languages your buyers use.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="ric-closing">The same discipline as our <Link href="/ecommerce-management/">eCommerce management</Link> service, adapted to bids and finite lots.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section ric-page">
        <div className="container">
          <div className="ric-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Listing, condition &amp; catalogue optimization</h2>
            <p className="lead">Every lot must answer what it is, what condition it is in, what is included and what postage really costs — before the first bid.</p>
          </div>
          <div className="ric-ops-grid">
            {catalogCards.map((c) => (
              <article className="ric-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="ric-closing">If a bidder must message you to learn the condition, the listing has already lost bidders who did not ask.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft ric-page">
        <div className="container">
          <div className="ric-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>ricardo.ch search &amp; bidder visibility</h2>
            <p className="lead">Buyers search brands, models, references and Swiss terms in German and French. Titles and attributes do the work auctions cannot.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="ric-closing">Marketplace search and Swiss Google differ by language; our web method is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  ric-page">
        <div className="container">
          <div className="ric-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Promotion, placement &amp; paid growth</h2>
            <p className="lead">Placement and promotional options change and depend on eligibility. Where they exist, we spend them on lots with margin and demand, not everything.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="ric-closing">Our wider paid methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft ric-page">
        <div className="container">
          <div className="ric-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Proof-led content &amp; listing creative</h2>
            <p className="lead">In auctions, photographs are the inspection. Eight asset types below, in the order bidders use them to trust a lot.</p>
          </div>
          <div className="ric-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="ric-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="ric-bullets-card">
            <div className="ric-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="ric-closing">Condition and proof photography are covered on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section ric-page ric-navy">
        <div className="container">
          <div className="ric-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion when bidders set the price</h2>
            <p className="lead">You do not control the final bid, so conversion means more qualified bidders, fewer doubts and a format that fits the stock.</p>
          </div>
          <div className="ric-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="ric-journey-item">
                <h4 className="ric-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right ric-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="ric-conv-grid">
            {conversionCards.map((c) => (
              <article className="ric-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list ric-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="ric-closing ric-closing-navy">Two informed bidders beat ten doubtful ones. Evidence raises final prices more reliably than hype.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  ric-page">
        <div className="container">
          <div className="ric-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Fraud, ratings &amp; seller performance</h2>
            <p className="lead">Non-payment, account misuse, swapped returns and rating damage are operating costs here. This layer watches them before they compound.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section ric-page">
        <div className="container">
          <div className="ric-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Swiss peaks, collections &amp; clearance</h2>
            <p className="lead">Christmas collectibles, spring clear-outs, winter sport, watch and electronics cycles, and pay-day bidding rhythms move Swiss demand.</p>
          </div>
          <div className="ric-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="ric-timeline-item">
                <h4 className="ric-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right ric-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="ric-ops-grid">
            {campaignCards.map((c) => (
              <article className="ric-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="ric-closing">Ending auctions when Switzerland is at dinner, on holiday or on the slopes is a choice. Make it deliberately.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft ric-page">
        <div className="container">
          <div className="ric-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our ricardo.ch growth process</h2>
            <p className="lead">Six steps, stock and format economics first. Listing everything as an auction is how margin leaves quietly.</p>
          </div>
          <div className="ric-steps-grid">
            {steps.map((st) => (
              <article className="ric-step-card" key={st.num}>
                <p className="ric-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="ric-closing">Format first, promotion second. No placement fixes a lot priced or described wrongly.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section ric-page">
        <div className="container">
          <div className="ric-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>ricardo.ch services by business goal</h2>
            <p className="lead">Start from the stock: unique, graded, clearance or repeatable. Each needs a different format and fee model.</p>
          </div>
          <div className="ric-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`ric-compare-row${i % 2 === 1 ? " ric-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft ric-page">
        <div className="container">
          <div className="ric-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for ricardo.ch</h2>
            <p className="lead">Eight reasons grounded in Swiss auctions and fraud reality. Ask us to show the working.</p>
          </div>
          <div className="ric-why-grid">
            {whyUs.map((w) => (
              <article className="ric-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section ric-page">
        <div className="container">
          <div className="ric-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>ricardo.ch results &amp; case patterns</h2>
            <p className="lead">Three illustrative engagement patterns for collectibles, electronics and clearance stock — directional outcomes, never guaranteed prices or results.</p>
          </div>
          <div className="ric-case-grid">
            {cases.map((c) => (
              <article className="ric-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="ric-case-sub">{c.sub}</p>
                <Image className="ric-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="ric-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="ric-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="ric-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="ric-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="ric-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="ric-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="ric-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row ric-case-btns">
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
      <section className="section ric-page">
        <div className="container">
          <div className="ric-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>ricardo.ch FAQs</h2>
            <p className="lead">Eight questions business sellers ask about ricardo.ch. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section ric-page final-cta-blue ric-cta">
        <div className="container">
          <h2>Price your Swiss stock with evidence</h2>
          <p className="lead">Book a ricardo.ch audit. We will review format choice, condition evidence, fees and postage, fraud exposure and Swiss VAT or customs duties, and tell you which stock belongs there at all.</p>
          <div className="btn-row ric-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a ricardo.ch audit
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

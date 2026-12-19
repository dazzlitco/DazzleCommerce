import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Chrono24 Seller Management Agency | Luxury Watch Dealer Growth",
  description: "Chrono24 seller management for watch dealers: vetted dealer setup, reference-accurate listings, authentication and trust, Trusted Checkout escrow, pricing and global shipping.",
  alternates: { canonical: "https://dazzlecommerce.com/chrono24-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/chrono24-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Chrono24 Seller Management Agency | Luxury Watch Dealer Growth",
    description: "Chrono24 seller management for watch dealers: vetted dealer setup, reference-accurate listings, authentication and trust, Trusted Checkout escrow, pricing and global shipping.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Chrono24 Seller Management Agency | Luxury Watch Dealer Growth",
    description: "Chrono24 seller management for watch dealers: vetted dealer setup, reference-accurate listings, authentication and trust, Trusted Checkout escrow, pricing and global shipping.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Can anyone sell on Chrono24?",
    "a": "Private sellers can list, but professional dealers are vetted: identity, business credentials and trading standards are checked, and dealer status and badges have to be earned and kept. We prepare a credible dealer file, but approval, badges and any limits sit with Chrono24 and are never guaranteed."
  },
  {
    "q": "How does Trusted Checkout and escrow work?",
    "a": "For eligible purchases the buyer pays Chrono24, the funds are held in escrow, you ship the watch, and payment is released after delivery and the buyer's inspection window. It protects both sides, but it means cash flow, shipping proof and condition accuracy must be planned — a returned watch ties up capital."
  },
  {
    "q": "What about authentication?",
    "a": "Chrono24 has offered authentication and certification routes for eligible watches and markets, alongside dealer vetting and buyer protection. Availability varies, so we check what applies to your watches and country, and we never let a listing imply a check that has not actually happened."
  },
  {
    "q": "What does selling on Chrono24 cost?",
    "a": "Plan around dealer package or listing costs where they apply, commission on escrow transactions, insured shipping, payment and currency costs, and returns. Rates depend on seller type, package and market, so we model net proceeds per reference on your actual terms rather than quoting a headline rate."
  },
  {
    "q": "Why do identical watches sell at different prices?",
    "a": "Because they are rarely identical: year, box and papers, service history, polishing, bracelet stretch, dial condition, seller country, taxes and reputation all move price. Collectors price those details precisely, which is why vague listings get vague offers."
  },
  {
    "q": "How do customs, VAT and shipping work internationally?",
    "a": "A watch crossing borders can attract import VAT and duties, needs correct export paperwork and insured, tracked, signature-on-delivery shipping, and some materials and destinations carry restrictions. We plan landed cost and paperwork per market so buyers are not surprised and watches are not seized or returned."
  },
  {
    "q": "Who owns the Chrono24 account and listings?",
    "a": "You do, always. The dealer account, reviews, badges and sales history sit with your business. We operate with the access you grant, and documentation stays with you if the relationship ends."
  },
  {
    "q": "Can you run Chrono24 alongside eBay, Catawiki and our own boutique?",
    "a": "Yes, with one inventory truth. A unique watch listed in three places must come down everywhere the moment it sells, or reputation pays. We build that discipline first, then the channels. See our platforms page for the wider picture."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-clock",
    "value": "Watches only",
    "label": "Luxury & vintage"
  },
  {
    "icon": "fa-solid fa-user-check",
    "value": "Vetted",
    "label": "Dealer standards"
  },
  {
    "icon": "fa-solid fa-vault",
    "value": "Escrow",
    "label": "Trusted Checkout"
  },
  {
    "icon": "fa-solid fa-globe",
    "value": "Global",
    "label": "Cross-border buyers"
  }
];

const heroChecks = [
  "Honest model first: Chrono24 buyers compare the same reference across countries, so trust, condition accuracy and landed price decide the sale",
  "Listings built reference by reference — box, papers, service history, polishing and defects stated the way collectors actually judge them",
  "Dealer vetting, escrow, authentication options, insured shipping, customs and VAT planned before a five-figure watch is ever listed"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "Vetting taken lightly",
    "body": "A thin dealer file, slow answers and badges never earned."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "Reference errors",
    "body": "Wrong reference, year or calibre in a market where collectors check everything."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Condition vagueness",
    "body": "'Very good' with no word on polishing, service history or bracelet stretch."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Phone photos of luxury",
    "body": "Reflections and blur on a watch priced like a car."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Box and papers unclear",
    "body": "Full set claimed, half a set delivered, escrow dispute opened."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Pricing against the wrong comps",
    "body": "Asking Tokyo prices in Europe, or ignoring taxes in the comparison."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Offers handled slowly",
    "body": "Serious buyers asking questions while another dealer closes the sale."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Escrow cash-flow surprise",
    "body": "Capital held through shipping and inspection, never planned for."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Shipping underinsured",
    "body": "High-value watches sent without proper insurance, proof or paperwork."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Customs and VAT shocks",
    "body": "Buyers refusing delivery when import charges appear unannounced."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "Stale inventory",
    "body": "Sold watches still listed, enquiries wasted and trust damaged."
  },
  {
    "icon": "fa-solid fa-shield-halved",
    "title": "No reference economics",
    "body": "No view of which brands, references or price bands actually turn over."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Chrono24 Dealer Management",
    "body": "Vetting file, dealer profile, badges and the weekly trading rhythm.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Listing & Inventory Management",
    "body": "Reference-accurate listings with condition, set contents and history complete."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Chrono24 SEO & Discovery",
    "body": "How collectors search by brand, reference, year and condition.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Pricing, Offers & Promotion",
    "body": "Comp-based pricing, offer strategy and visibility where it pays.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Collector Season Management",
    "body": "New releases, auctions, holidays and gifting peaks planned ahead."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Watch Photography & Creative",
    "body": "Macro, dial, case, movement and set photography collectors trust.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Trust & Conversion Optimization",
    "body": "Reviews, response speed, escrow clarity and landed-cost honesty.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Channel Expansion",
    "body": "Turnover by reference and capital tied up, plus adjacent luxury channels.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Reference, year and variant research per watch",
      "Live comparable listings by country and condition",
      "Dealer, escrow and authentication requirement mapping"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Brand, model, reference, year and calibre exact",
      "Condition, polishing, service history and defects stated",
      "Box, papers, accessories and warranty itemised",
      "Shipping, taxes and returns explained before purchase"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Inventory Structure",
    "items": [
      "One inventory truth across every channel",
      "Brands and references organised as collectors browse",
      "New, pre-owned and vintage kept clearly apart",
      "Capital and age visible per watch, not per shelf"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Views, saves, offers and sales tracked per reference",
      "Price moves based on comp movement, not nerves",
      "Stale watches re-photographed, re-priced or withdrawn",
      "Sold listings removed everywhere, immediately"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Dealer management — vetting, profile, badges and reviews",
    "Listing creation and maintenance included",
    "Comp and price monitoring by reference and country"
  ],
  [
    "Buyer messages answered to collector standards",
    "Offer handling inside floors you set per watch",
    "Escrow, shipping and inspection-window coordination"
  ],
  [
    "Insured logistics and paperwork maintenance",
    "Reporting on turnover, capital and net proceeds",
    "Optimization queued weekly by capital at risk"
  ]
];

const organicLists: string[][] = [
  [
    "Reference and calibre terms collectors actually search",
    "Titles and attributes exact, never stuffed",
    "Filters completed — year, size, material, condition"
  ],
  [
    "Correct brand and model placement",
    "Dial-first photography as the click factor",
    "Dealer badges and reviews as standing trust inputs"
  ],
  [
    "Price position against true comps, taxes included",
    "Fresh listings timed to releases and auctions",
    "Competitor dealer tracking across key countries"
  ]
];

const paidLists: string[][] = [
  [
    "Visibility options tested by reference and margin",
    "Offer and price-drop strategy by stock age",
    "Budget reserved for watches where attention is the constraint"
  ],
  [
    "Timing around releases, auctions and gifting peaks",
    "Creative refreshed before any paid visibility",
    "New arrivals separated from aged-stock activity"
  ],
  [
    "Commission, insurance and currency modelled first",
    "Budget split across Chrono24 and other luxury channels",
    "Promotion measured on net proceeds, not enquiries"
  ]
];

const healthLists: string[][] = [
  [
    "Reviews, badges and response-time monitoring",
    "Listing status — flagged, inaccurate or non-compliant",
    "Escrow and dispute tracking per transaction"
  ],
  [
    "Returns and inspection outcomes by cause",
    "Inventory accuracy across every channel",
    "Comp price movement by reference"
  ],
  [
    "Authentication and policy-change awareness",
    "Customs, tax and shipping restriction awareness",
    "Reporting with an exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/jwl-hero.webp",
    "alt": "Gold bracelets and rings arranged on stands in a jewellery boutique",
    "title": "Boutique presentation"
  },
  {
    "img": "/images/jwl-insight-cro.webp",
    "alt": "A jeweller heating metal with a torch at a cluttered workbench",
    "title": "Workshop & service"
  },
  {
    "img": "/images/jwl-merchandising.webp",
    "alt": "A jeweller working at a bench with tools in a bright studio",
    "title": "Inspection & preparation"
  },
  {
    "img": "/images/uk-ind-jewelry.webp",
    "alt": "Gold bangles and bracelets arranged on cushions and stands",
    "title": "Gold & precious metal"
  },
  {
    "img": "/images/dub-ind-jewelry.webp",
    "alt": "Gold chains and bracelets on dark display busts and trays",
    "title": "Dark boutique display"
  },
  {
    "img": "/images/etsy-case-harvest.webp",
    "alt": "Hands opening a black presentation box on hessian fabric",
    "title": "Box & full set"
  },
  {
    "img": "/images/fsh-merchandising.webp",
    "alt": "A folded shirt, wallet, glasses, watch and shoe laid flat",
    "title": "Wrist & lifestyle context"
  },
  {
    "img": "/images/jwl-insight-seo.webp",
    "alt": "Rows of rings on pale cone stands in soft light",
    "title": "Collection presentation"
  }
];

const creativeLists: string[][] = [
  [
    "Dial macro without reflections hiding defects",
    "Case, lugs, bezel and clasp from every angle",
    "Movement and serial detail where appropriate",
    "Bracelet stretch and wear shown honestly"
  ],
  [
    "Box, papers and accessories in one set photo",
    "Wrist shot for scale, never as the only image",
    "Consistent light across the whole dealer account",
    "Short running and function clips for complications"
  ]
];

const journeyLabels = [
  "Reference search",
  "Dealer check",
  "Escrow purchase",
  "Inspection"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Price against true comps in the buyer's tax world",
      "Offer room planned per watch",
      "References stocked where turnover is proven"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Macro photography that survives collector zoom",
      "Condition and history stated precisely",
      "Set contents itemised, nothing implied"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Vetted dealer identity, badges and reviews",
      "Escrow and inspection explained plainly",
      "Insured shipping and paperwork done properly"
    ]
  },
  {
    "title": "Retention",
    "items": [
      "Collectors who return for the next reference",
      "Want-lists and private offers for known buyers",
      "A dealer reputation that lowers every future sale's friction"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "Vetting & inventory",
  "Listings live",
  "Release season",
  "Gifting peak",
  "Review"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Collector Calendar",
    "items": [
      "Brand releases, major auctions, holidays and gifting peaks",
      "Inventory bought against proven reference demand",
      "Capital planned for escrow and inspection windows"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Price Mechanics",
    "items": [
      "Comp-based asking prices with offer floors",
      "Markdown cadence by age and capital tied up",
      "Currency and tax monitoring across markets"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Visibility",
    "items": [
      "Attention scaled for release and gifting windows",
      "Photography refreshed before peak",
      "New arrivals introduced to existing collectors first"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Peak",
    "items": [
      "Net proceeds after commission, insurance and returns",
      "Turnover and capital days by reference",
      "Learnings into the next buying round"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Dealer status, listing accuracy, photography, pricing, escrow practice and logistics. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Reference-level comps by country, plus net-proceeds models with commission, insurance, taxes and returns."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan around releases, auctions and gifting, with capital limits and owners."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Fix accuracy, photography and inventory truth before chasing visibility."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Pricing, offers and visibility timed to collector demand."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Reviews, disputes and turnover weekly, then more references, markets or luxury channels."
  }
];

const fitRows = [
  {
    "goal": "Become a vetted dealer",
    "fit": "Credentials, profile and standards file prepared properly."
  },
  {
    "goal": "Sell faster without discounting blindly",
    "fit": "Comp pricing, macro photography and condition accuracy."
  },
  {
    "goal": "Reduce escrow disputes",
    "fit": "Honest sets, insured shipping and paperwork discipline."
  },
  {
    "goal": "Free up tied capital",
    "fit": "Age and turnover view per watch, with a price cadence."
  },
  {
    "goal": "Sell cross-border safely",
    "fit": "Landed cost, customs, VAT and insured logistics per market."
  },
  {
    "goal": "Win collector trust",
    "fit": "Badges, reviews, response speed and precise listings."
  },
  {
    "goal": "Clear aged references",
    "fit": "Re-photography, re-pricing and channel decisions by watch."
  },
  {
    "goal": "Expand beyond Chrono24",
    "fit": "Catawiki, eBay and your boutique on one inventory truth."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-globe",
    "title": "Collectors, Not Shoppers",
    "body": "We write for people who check lug shape and service stamps."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About Trust",
    "body": "Vetting, escrow and authentication explained as they are, never oversold."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Reference Discipline",
    "body": "Exact references, years and sets — accuracy is the marketing."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "We Protect Reputation",
    "body": "Reviews, disputes and inventory truth monitored weekly."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Collector Calendar",
    "body": "Releases, auctions and gifting planned ahead."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Capital-Aware Data",
    "body": "Turnover and days of capital per watch drive decisions."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Net proceeds after commission, insurance, taxes and returns."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "Chrono24 beside auctions and your boutique, one inventory truth."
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
    "name": "Karlsruhe Zeit",
    "sub": "Chrono24 — pre-owned Swiss watches",
    "img": "/images/can-ind-jewelry.webp",
    "alt": "Gold bracelets displayed on cushioned stands in a wooden tray",
    "gallery": "Karlsruhe Zeit listing rebuild",
    "challenge": "Good stock, vague condition, phone photos and offers far below asking.",
    "services": "Listings, photography and pricing.",
    "strategy": "Reference-exact listings, macro photography, service history stated and comp-based floors.",
    "result": "Better offers and faster turnover on core references.",
    "metrics": [
      {
        "value": "Higher",
        "label": "Offer quality"
      },
      {
        "value": "Faster",
        "label": "Turnover"
      },
      {
        "value": "Fewer",
        "label": "Disputes"
      }
    ]
  },
  {
    "name": "Vintage Meridian",
    "sub": "Chrono24 — vintage & collectible",
    "img": "/images/jwl-acquisition-2.webp",
    "alt": "A large gemstone ring on a dark cone stand",
    "gallery": "Vintage Meridian provenance files",
    "challenge": "Rare pieces listed without provenance, dial detail or polishing disclosure.",
    "services": "Research, content and trust.",
    "strategy": "Provenance files, dial macros and honest condition grading per piece.",
    "result": "Collectors paying for certainty instead of discounting for doubt.",
    "metrics": [
      {
        "value": "Higher",
        "label": "Net proceeds"
      },
      {
        "value": "More",
        "label": "Repeat collectors"
      },
      {
        "value": "Lower",
        "label": "Return rate"
      }
    ]
  },
  {
    "name": "Alpine Timepieces",
    "sub": "Chrono24 — cross-border dealer",
    "img": "/images/usa-ind-jewelry.webp",
    "alt": "Gold chains and bracelets arranged on pale cushions",
    "gallery": "Alpine Timepieces landed-cost system",
    "challenge": "International sales lost to customs surprises and underinsured shipping.",
    "services": "Logistics, escrow and operations.",
    "strategy": "Landed-cost clarity, insured routes and paperwork per market.",
    "result": "Steadier cross-border sales with fewer refused deliveries.",
    "metrics": [
      {
        "value": "Fewer",
        "label": "Refused deliveries"
      },
      {
        "value": "Steadier",
        "label": "Global sales"
      },
      {
        "value": "Safer",
        "label": "Shipping"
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
    <div className="cho-card-head">
      <span className="cho-tile cho-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="cho-list-card">
      <div className="cho-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function Chrono24SellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero cho-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-clock">Chrono24 Seller Management</Pill>
              <h1>Chrono24 Seller Management for Luxury Watch Dealers</h1>
              <p className="lead">Chrono24 is where the world's watch collectors compare the same reference across dealers and countries, down to the service stamp and the shape of a lug. Dealers are vetted, payment can sit in escrow until the buyer has inspected the watch, and reputation is visible on every listing. That makes accuracy the marketing: exact references, honest condition, macro photography and a landed price that survives comparison. We run dealer accounts on those terms.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row cho-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Chrono24 audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="cho-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/jwl-gifting.webp"
                  alt="Rings and a necklace in a lit glass display case in a dark boutique"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="cho-hero-stats">
                {heroStats.map((s) => (
                  <div className="cho-hero-stat" key={s.label}>
                    <span className="cho-hero-stat-icon">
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
      <section className="section cho-page">
        <div className="container">
          <div className="cho-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Chrono24 dealer challenges we solve</h2>
            <p className="lead">Most dealers do not lose sales on price first. They lose them on doubt — vague condition, weak photos, unclear sets and slow answers in a market built on trust.</p>
          </div>
          <div className="cho-prob-grid">
            {problems.map((pr) => (
              <article className="cho-prob-card" key={pr.title}>
                <span className="cho-tile cho-tile-orange cho-tile-lg">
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
      <section className="section section-soft cho-page">
        <div className="container">
          <div className="cho-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Chrono24 services</h2>
            <p className="lead">Eight services covering the whole dealer operation. Vetting, accuracy and trust gate everything else, so that is where the work starts.</p>
          </div>
          <div className="cho-services-grid">
            {services.map((sv) => (
              <article className="cho-service-card" key={sv.num}>
                <p className="cho-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="cho-closing">Selling watches elsewhere too? See <Link href="/platforms/">all platforms we support</Link> for the wider luxury picture.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft cho-page">
        <div className="container">
          <div className="cho-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">The daily operational work. Inventory truth and buyer response speed are what most often hold a dealer back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="cho-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to Chrono24.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section cho-page">
        <div className="container">
          <div className="cho-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Every watch is a unique item with a history. The listing has to prove reference, condition and set to a collector who will zoom in.</p>
          </div>
          <div className="cho-ops-grid">
            {catalogCards.map((c) => (
              <article className="cho-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="cho-closing">On the last few dealers we took on, most listings never mentioned polishing or service history. Collectors assume the worst — and price accordingly.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft cho-page">
        <div className="container">
          <div className="cho-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Chrono24 search &amp; organic visibility</h2>
            <p className="lead">Discovery is reference search, filters, saved searches and dealer reputation. Keywords alone address one of four.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="cho-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  cho-page">
        <div className="container">
          <div className="cho-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Chrono24 advertising &amp; paid growth</h2>
            <p className="lead">Paid and promotional levers only help watches whose listing already deserves attention. Timing to releases and gifting matters more than spend.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="cho-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft cho-page">
        <div className="container">
          <div className="cho-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">Photography is the inspection before the inspection. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="cho-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="cho-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="cho-bullets-card">
            <div className="cho-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="cho-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section cho-page cho-navy">
        <div className="container">
          <div className="cho-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">Escrow removes payment fear; your job is removing every other doubt — condition, set, taxes and shipping.</p>
          </div>
          <div className="cho-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="cho-journey-item">
                <h4 className="cho-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right cho-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="cho-conv-grid">
            {conversionCards.map((c) => (
              <article className="cho-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list cho-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="cho-closing cho-closing-navy">A dealer who only cuts price trains collectors to wait. Certainty, well presented, is often worth more than a discount.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  cho-page">
        <div className="container">
          <div className="cho-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Marketplace operations &amp; seller performance</h2>
            <p className="lead">The monitoring layer. Reviews, badges, disputes and inventory accuracy affect every future sale.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section cho-page">
        <div className="container">
          <div className="cho-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; regional peaks</h2>
            <p className="lead">Demand moves with brand releases, major auctions, holidays and gifting. Buying and capital planning around them decides the year.</p>
          </div>
          <div className="cho-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="cho-timeline-item">
                <h4 className="cho-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right cho-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="cho-ops-grid">
            {campaignCards.map((c) => (
              <article className="cho-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="cho-closing">Peak moments are won on inventory and listing preparation, not last-minute price cuts.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft cho-page">
        <div className="container">
          <div className="cho-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Chrono24 growth process</h2>
            <p className="lead">Six steps. Vetting, accuracy and inventory truth first, because visibility cannot rescue a listing collectors doubt.</p>
          </div>
          <div className="cho-steps-grid">
            {steps.map((st) => (
              <article className="cho-step-card" key={st.num}>
                <p className="cho-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="cho-closing">Promoting an imprecise listing harder is the most common wasted effort here. Foundations first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section cho-page">
        <div className="container">
          <div className="cho-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Chrono24 services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most dealers need two of these, not eight.</p>
          </div>
          <div className="cho-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`cho-compare-row${i % 2 === 1 ? " cho-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft cho-page">
        <div className="container">
          <div className="cho-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Chrono24</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="cho-why-grid">
            {whyUs.map((w) => (
              <article className="cho-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section cho-page">
        <div className="container">
          <div className="cho-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Chrono24 results &amp; case studies</h2>
            <p className="lead">Three watch dealers with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="cho-case-grid">
            {cases.map((c) => (
              <article className="cho-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="cho-case-sub">{c.sub}</p>
                <Image className="cho-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="cho-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="cho-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="cho-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="cho-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="cho-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="cho-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="cho-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row cho-case-btns">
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
      <section className="section cho-page">
        <div className="container">
          <div className="cho-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Chrono24 FAQs</h2>
            <p className="lead">Eight questions that come up in most Chrono24 conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section cho-page final-cta-blue cho-cta">
        <div className="container">
          <h2>Find out what your watches could do on Chrono24</h2>
          <p className="lead">Book a Chrono24 audit. We will review dealer status, listing accuracy, photography, pricing, escrow practice and logistics, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row cho-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Chrono24 audit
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

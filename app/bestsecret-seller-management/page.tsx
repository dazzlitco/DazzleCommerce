import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "BestSecret Seller Management Agency | Closed Luxury Off-Price Europe",
  description: "BestSecret seller management for authorised designer brands: closed members-only off-price trading in Europe, authenticity, stock commitment, sizing, VAT and returns.",
  alternates: { canonical: "https://dazzlecommerce.com/bestsecret-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/bestsecret-seller-management/",
    siteName: "Dazzle Commerce",
    title: "BestSecret Seller Management Agency | Closed Luxury Off-Price Europe",
    description: "BestSecret seller management for authorised designer brands: closed members-only off-price trading in Europe, authenticity, stock commitment, sizing, VAT and returns.",
  },
  twitter: {
    card: "summary_large_image",
    title: "BestSecret Seller Management Agency | Closed Luxury Off-Price Europe",
    description: "BestSecret seller management for authorised designer brands: closed members-only off-price trading in Europe, authenticity, stock commitment, sizing, VAT and returns.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Can anyone sell on BestSecret?",
    "a": "No. It is a closed members-only club built around designer and luxury labels, and ranges are taken on brand fit, authorisation, stock quality and terms. We prepare the case; acceptance, categories, pricing and timing are BestSecret's decision and never guaranteed."
  },
  {
    "q": "What proof of authenticity and rights should we expect?",
    "a": "Expect to evidence that you are the brand, an authorised distributor or otherwise entitled to sell the goods in the relevant European markets, with invoices, chain of custody and style-level detail. Grey stock with a good story is not a strategy."
  },
  {
    "q": "Will off-price trading damage our full-price channels?",
    "a": "It can if it is careless. We separate seasons and styles, keep current collections out, watch reference pricing and check what members could compare publicly, so the club does the discreet job it exists for."
  },
  {
    "q": "How much stock do we need to commit?",
    "a": "Enough to make a shoppable offer rather than a jumble sale: credible depth in the sizes members wear, honest availability and no quietly selling the same units elsewhere. Exact commitments belong in your commercial agreement."
  },
  {
    "q": "How do fees and margins generally work?",
    "a": "Terms are commercial and category-dependent — wholesale, commission or a hybrid depending on the arrangement — and the real number includes discount depth, freight, returns, refurbishment and unsold broken sizes. We model delivered margin, not a headline rate."
  },
  {
    "q": "What compliance applies across Europe?",
    "a": "Fibre composition and care labelling, footwear and leather rules where relevant, GPSR traceability, EPR for packaging and textiles where schemes apply, EU VAT and consumer withdrawal rights, plus language requirements per market."
  },
  {
    "q": "Who handles returns of designer pieces?",
    "a": "Whoever your agreement says, with grading on arrival: tags, wear, odour, damage and authenticity checks, and a decision on resale, repair or write-off. Uninspected luxury returns quietly eat the margin."
  },
  {
    "q": "Can you run our full-price channels alongside?",
    "a": "Yes, from one governed catalogue with channel rules for season, style and price, so the outlet never undercuts a launch by accident."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-lock",
    "value": "Members only",
    "label": "A closed shopping club"
  },
  {
    "icon": "fa-solid fa-gem",
    "value": "Designer",
    "label": "Luxury and premium labels"
  },
  {
    "icon": "fa-solid fa-tags",
    "value": "Off-price",
    "label": "Past collections, discreetly"
  },
  {
    "icon": "fa-solid fa-certificate",
    "value": "Authorised",
    "label": "Provenance before price"
  }
];

const heroChecks = [
  "Honest model first: BestSecret is a closed, members-only club, not an open marketplace — brand authorisation, provenance and the buyer's terms decide whether a range is taken at all, and acceptance is never guaranteed",
  "Off-price economics modelled before stock is committed: depth of discount, broken size runs, returns and what a public price comparison would do to your full-price channels",
  "Authenticity, EU labelling, VAT, EPR and GPSR evidence assembled per style, so a compliance question never strands a season's stock"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "No right to sell, on paper",
    "body": "A label in the warehouse is not authorisation for every European market."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "Provenance by assertion",
    "body": "Invoices, chain of custody and style codes unavailable when a buyer asks."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Broken size runs offered as a range",
    "body": "Three extra-smalls and a sample, presented as a collection."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Current season in the outlet",
    "body": "This month's launch discounted behind a login, found by a stockist."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Reference prices nobody believes",
    "body": "An original price the piece never carried in that market."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Sizing copied from a label",
    "body": "Italian, French and German sizes unconverted, measurements absent."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Fabric and condition silence",
    "body": "Composition, lining, care and any sample or second status unstated."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Stock promised twice",
    "body": "The same units committed to the club, an outlet and your own sale."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Campaign imagery, no detail",
    "body": "A beautiful editorial shot and no view of the closure, sole or lining."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Returns graded by hope",
    "body": "Worn, de-tagged pieces put straight back into sellable stock."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "Discount depth set by panic",
    "body": "Markdown decided by warehouse pressure rather than sell-through by size."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "One language for Europe",
    "body": "German members reading machine-translated care and sizing copy."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "BestSecret Account & Buyer Management",
    "body": "Readiness, the rights file, range presentation and the trading rhythm once a range is accepted.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Listing & Catalog Management",
    "body": "Style, season, composition, measurements, size conversion and imagery completed for apparel, footwear, bags, accessories and jewellery."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "BestSecret Discovery",
    "body": "Member search and filter research by label, silhouette, size, colour, material and occasion.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Drops & Promotional Planning",
    "body": "Curated edits and seasonal moments where eligible, with discount depth modelled against net recovery.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Season & Stock-Exit Management",
    "body": "Collection changeovers, occasion dressing, Black Week and Christmas planned against stock you can actually commit."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Luxury Photography & Creative",
    "body": "Imagery that keeps a discounted piece looking like the label on it.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Conversion & Basket Optimization",
    "body": "Authenticity confidence, honest sizing and complete-the-look attachment.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Channel Expansion",
    "body": "Recovery by style and size, plus a route across outlets, premium marketplaces and your own archive sale.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Member search research by designer, silhouette, size system, material, colour and occasion",
      "Comparable off-price and full-price positioning, market by market",
      "Rights and compliance mapping: authorisation, GPSR traceability, fibre and care labelling, EPR, VAT and withdrawal rights"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Titles with label, silhouette and material clear, without keyword stuffing a luxury name",
      "True measurements, model or fit notes and converted EU, Italian, French and UK sizes",
      "Season, composition, lining, care and condition stated up front",
      "Copy written for a member buying a label, not lifted from a wholesale line sheet"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalogue Structure",
    "items": [
      "Variants grouped by style and colour, sizes in the order shoppers filter",
      "Category and brand placement matched to the club's architecture",
      "Current, past-season and archive stock kept visibly separate",
      "Edits built around occasions rather than warehouse locations"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Sell-through and recovery tracked by style, size and discount band",
      "Returns reasons feeding measurement and imagery fixes",
      "Markdown cadence for stranded sizes, not blanket cuts",
      "Post-drop review before the next stock commitment"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Account management — rights file, range presentation and buyer communication",
    "Catalogue and season refreshes included",
    "Price and channel monitoring so full-price partners are not surprised"
  ],
  [
    "Member service coordination within agreed response standards",
    "Dispatch and availability monitoring on committed stock, with no double-selling",
    "Returns grading, refurbishment and root-cause tracking by style"
  ],
  [
    "Drop and campaign preparation to the club's deadlines",
    "Reporting on recovery, returns and unsold sizes",
    "Optimization queued weekly, prioritised by stock value at risk"
  ]
];

const organicLists: string[][] = [
  [
    "Search terms from labels, silhouettes, materials, occasions and size systems",
    "Titles that read like fashion and still match a member's query",
    "Attribute completeness, because filters are how clubs are shopped"
  ],
  [
    "Brand and category placement done properly",
    "Imagery quality as the click-through factor in a curated grid",
    "Availability in core sizes as a visibility input, not an afterthought"
  ],
  [
    "Reference and member price checked against the market, delivery included",
    "Seasonal edits refreshed ahead of changeovers",
    "Competitor and stockist tracking across adjacent channels"
  ]
];

const paidLists: string[][] = [
  [
    "Offer construction by recovery target and size position",
    "Curated edits and themed drops where eligible",
    "Complete-the-look bundles that move accessories with apparel"
  ],
  [
    "Timing built around collection changeovers, occasion season, Black Week and Christmas",
    "Editorial-grade creative for every moment",
    "Archive exits separated from recurring outlet trading"
  ],
  [
    "Discount depth modelled against terms, VAT, freight and returns",
    "Budget split across the club, outlets and your own sale",
    "Promotion measured on net recovery, not gross units"
  ]
];

const healthLists: string[][] = [
  [
    "Member feedback, sizing complaints and service monitoring",
    "Listing status — rejected, flagged or rights-queried styles",
    "Dispatch, tracking and refund-speed performance"
  ],
  [
    "Returns grading outcomes with cause analysis by style",
    "Stock age, broken sizes and committed-versus-available monitoring",
    "Public price monitoring for styles trading off-price"
  ],
  [
    "Compliance maintenance: authorisation, GPSR, labelling, EPR, VAT and consumer rights",
    "Collection and campaign calendar awareness",
    "Reporting with an exception list a brand manager can act on"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/fsh-merchandising.webp",
    "alt": "A folded cream shirt laid out with a wallet, glasses, watch and suede shoe",
    "title": "Flat lays & detail"
  },
  {
    "img": "/images/jwl-gifting.webp",
    "alt": "Rings and a pendant necklace in a dark glass display case",
    "title": "Jewellery & gifting"
  },
  {
    "img": "/images/fsh-insight-conversion.webp",
    "alt": "A black T-shirt, slip-on shoes, sunglasses and watch on a dark surface",
    "title": "Colourway clarity"
  },
  {
    "img": "/images/ecommerce-creative-content-aurelia-studio.webp",
    "alt": "A woman in an off-shoulder top and striped trousers against a teal wall",
    "title": "On-model fit"
  },
  {
    "img": "/images/jwl-acquisition.webp",
    "alt": "A pearl necklace on a black bust beside a perfume bottle",
    "title": "Accessories close-ups"
  },
  {
    "img": "/images/fsh-insight-retention.webp",
    "alt": "A hand holding a phone showing a grid of clothing product photos",
    "title": "Member browsing"
  },
  {
    "img": "/images/fsh-returns.webp",
    "alt": "Folded neutral knitwear stacked inside an open cardboard box",
    "title": "Returns & grading"
  },
  {
    "img": "/images/international-ecommerce-expansion-marketplace-europe-shop-night.webp",
    "alt": "A lit European boutique on a cobbled street at night",
    "title": "European brand context"
  }
];

const creativeLists: string[][] = [
  [
    "Editorial hero imagery plus honest product views",
    "Measurement and size-conversion graphics",
    "Closure, lining, sole and hardware close-ups",
    "On-model context for apparel, footwear and accessories"
  ],
  [
    "Colour-accurate imagery across every colourway",
    "Occasion, archive and gifting campaign creative",
    "Brand presentation held to the label's own standard",
    "Short movement clips for drape, fit and finish"
  ]
];

const journeyLabels = [
  "Member intent",
  "Label & size",
  "Authenticity check",
  "Next drop"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Member price against a credible reference, delivery included",
      "Past-season architecture beside archive heroes",
      "Discount depth planned by size, not panicked"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Imagery that survives a curated grid",
      "Measurements and composition in plain sight",
      "Core sizes kept honest rather than baited"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Authorisation and provenance you can evidence",
      "Condition, season and care explained before purchase",
      "Returns and refunds made simple and visible"
    ]
  },
  {
    "title": "Retention",
    "items": [
      "Drops members learn to wait for",
      "Shoes, bags and jewellery attached to the look",
      "Habit built on labels, not only on cuts"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "Rights & stock",
  "Catalogue ready",
  "Drop",
  "Peak",
  "Post-drop"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "European Fashion Calendar",
    "items": [
      "Collection changeovers, occasion dressing, back to work, Black Week and Christmas planned ahead",
      "Ranges built around the stock you can commit",
      "Photography and freight capacity booked against drop dates"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion Mechanics",
    "items": [
      "Discount depth with modelled net recovery",
      "Markdown cadence by size, not blanket cuts",
      "Full-price channel checks during every event"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Campaign Traffic",
    "items": [
      "Edits and themed moments where eligible",
      "Imagery and title refresh ahead of peak",
      "Archive pieces supported inside seasonal traffic"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Peak",
    "items": [
      "Net recovery after terms, VAT, freight and returns",
      "What stranded, by size and colour",
      "Learnings fed into the next stock commitment"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Rights, provenance, stock profile, size curves, pricing and imagery. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Member demand and comparable labels, plus a recovery model with discount, freight, returns and unsold sizes in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month exit and trading plan around collection changeovers and peaks, with channel rules for full price."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Catalogue, measurements and imagery fixed before stock is committed to a drop."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Edits and seasonal moments timed to demand, within the club's curation."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Recovery, returns and brand protection reviewed each drop, then more categories or markets if terms allow."
  }
];

const fitRows = [
  {
    "goal": "Exit a past collection cleanly",
    "fit": "Rights file, size-curve plan and a drop built around committed stock."
  },
  {
    "goal": "Protect full-price partners",
    "fit": "Season and style separation, reference-price checks and public price monitoring."
  },
  {
    "goal": "Fix listings members distrust",
    "fit": "Measurements, composition, condition and detail imagery."
  },
  {
    "goal": "Improve member discovery",
    "fit": "Search, filter attributes and brand placement done properly."
  },
  {
    "goal": "Recover more per unit",
    "fit": "Shallower, better-evidenced discounts and complete-the-look attachment."
  },
  {
    "goal": "Cut designer returns",
    "fit": "True sizing, honest condition and grading on the way back in."
  },
  {
    "goal": "Clear stranded sizes",
    "fit": "Markdown cadence and re-presentation for broken runs."
  },
  {
    "goal": "Expand across Europe",
    "fit": "One governed catalogue across the club, outlets, premium marketplaces and your own sale."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-basket-shopping",
    "title": "Closed-Club Realism",
    "body": "We treat discretion as the product: seasons separated, stockists respected, nothing discounted by accident."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About the Bar",
    "body": "Authorisation and stock quality are real gates here; we say so before you photograph anything."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Catalogue Discipline",
    "body": "Measurements and composition treated as conversion work, not admin."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "We Protect the Label",
    "body": "Provenance, pricing and returns grading monitored, because one bad piece costs more than one order."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Calendar Discipline",
    "body": "Changeovers and peaks planned while stock can still be reserved."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "Recovery by size and returns reasons drive the next commitment."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Net recovery after discount, freight and returns — less flattering, more useful."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "Club, outlet and full-price channels kept in harmony from one catalogue."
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
    "name": "Designer apparel label",
    "sub": "BestSecret — past collections",
    "img": "/images/fsh-hero.webp",
    "alt": "Rails of colourful clothing in a fashion studio with a staircase",
    "gallery": "Season separation",
    "challenge": "Two seasons of surplus mixed together, with stockists watching prices.",
    "services": "Rights file, range architecture and catalogue.",
    "strategy": "Seasons separated, current styles excluded and measurements rebuilt per style.",
    "result": "A cleaner exit without a public markdown.",
    "metrics": [
      {
        "value": "Cleaner",
        "label": "Stock exit"
      },
      {
        "value": "Fewer",
        "label": "Size returns"
      },
      {
        "value": "Protected",
        "label": "Full price"
      }
    ]
  },
  {
    "name": "Accessories and jewellery brand",
    "sub": "BestSecret — gifting",
    "img": "/images/jwl-hero.webp",
    "alt": "Gold bracelets and rings arranged on stands in a jewellery shop",
    "gallery": "Gifting presentation",
    "challenge": "Good pieces photographed like warehouse stock, ignored in edits.",
    "services": "Creative, gifting bundles and campaign planning.",
    "strategy": "Detail imagery, materials stated plainly and stock committed before Christmas.",
    "result": "Steadier sell-through in the gifting window.",
    "metrics": [
      {
        "value": "Higher",
        "label": "Sell-through"
      },
      {
        "value": "Larger",
        "label": "Basket size"
      },
      {
        "value": "Earlier",
        "label": "Peak readiness"
      }
    ]
  },
  {
    "name": "Premium footwear seller",
    "sub": "BestSecret — footwear",
    "img": "/images/fsh-conversion.webp",
    "alt": "Two women at a cafe table looking at a phone and a payment card",
    "gallery": "Size-curve recovery",
    "challenge": "Core sizes sold out early while extremes stranded at full discount.",
    "services": "Stock planning, sizing data and markdown cadence.",
    "strategy": "Depth reserved in worn sizes, conversions corrected and cuts staged.",
    "result": "Better recovery per pair and fewer leftovers.",
    "metrics": [
      {
        "value": "Better",
        "label": "Net recovery"
      },
      {
        "value": "Fewer",
        "label": "Stranded sizes"
      },
      {
        "value": "Fewer",
        "label": "Returns"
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
    <div className="bsx-card-head">
      <span className="bsx-tile bsx-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="bsx-list-card">
      <div className="bsx-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function BestSecretSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero bsx-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">BestSecret Seller Management</Pill>
              <h1>BestSecret Seller Management for Authorised Designer &amp; Luxury Brands</h1>
              <p className="lead">BestSecret sells designer and luxury fashion to registered members in Europe at off-price, away from the open web — which is precisely why brands use it to move previous collections and surplus without advertising the markdown to full-price customers. That discretion has a price: documented authorisation, convincing provenance, committed stock and presentation good enough for a member who came looking for a label. We prepare the case, the catalogue and the trading plan around those terms.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row bsx-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a BestSecret audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="bsx-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/ecommerce-creative-content-aurelia-studio-product.webp"
                  alt="A woman in a tailored black blazer against a pale studio backdrop"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="bsx-hero-stats">
                {heroStats.map((s) => (
                  <div className="bsx-hero-stat" key={s.label}>
                    <span className="bsx-hero-stat-icon">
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
      <section className="section bsx-page">
        <div className="container">
          <div className="bsx-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>BestSecret seller challenges we solve</h2>
            <p className="lead">A closed club protects brands only when the paperwork, size curve and discount logic are right. Most failed approaches are not rejected on product; they unravel on rights, fragmented stock or a price the label cannot live with elsewhere.</p>
          </div>
          <div className="bsx-prob-grid">
            {problems.map((pr) => (
              <article className="bsx-prob-card" key={pr.title}>
                <span className="bsx-tile bsx-tile-orange bsx-tile-lg">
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
      <section className="section section-soft bsx-page">
        <div className="container">
          <div className="bsx-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our BestSecret services</h2>
            <p className="lead">Eight services, sequenced the way a buying conversation actually runs: rights and stock first, catalogue and creative next, trading only once members can shop the range properly.</p>
          </div>
          <div className="bsx-services-grid">
            {services.map((sv) => (
              <article className="bsx-service-card" key={sv.num}>
                <p className="bsx-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="bsx-closing">Selling full price elsewhere in Europe too? See <Link href="/platforms/">all platforms we support</Link> before deciding what may be discounted where.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft bsx-page">
        <div className="container">
          <div className="bsx-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Closed-club account &amp; range management</h2>
            <p className="lead">Trading behind a login is still daily work — size availability, dispatch promises, returns grading and a buyer relationship that decides whether there is a next drop.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="bsx-closing">The same operating discipline as our <Link href="/ecommerce-management/">eCommerce management</Link> service, tightened for brand protection.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section bsx-page">
        <div className="container">
          <div className="bsx-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Members cannot try a blazer on, and a designer label raises expectations rather than lowering them. Fabric, cut, sizing and condition data do the work a fitting room would.</p>
          </div>
          <div className="bsx-ops-grid">
            {catalogCards.map((c) => (
              <article className="bsx-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="bsx-closing">On many designer ranges we review, nobody has written down the true measurements, the season or why the piece is off-price. Members fill that silence with suspicion, then with a return.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft bsx-page">
        <div className="container">
          <div className="bsx-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>BestSecret search &amp; member discovery</h2>
            <p className="lead">Discovery inside a club means member search, brand pages, category filters, curated edits and email moments. Public SEO tricks are largely beside the point; findability by label, size and occasion is not.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="bsx-closing">Member search and web search reward different things. Our public-web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  bsx-page">
        <div className="container">
          <div className="bsx-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>BestSecret campaigns &amp; paid growth</h2>
            <p className="lead">Visibility is curated rather than auctioned in the open. The lever is being ready — right stock, right imagery, right depth of discount — when an edit, themed drop or seasonal moment is being built.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="bsx-closing">Where paid visibility exists it is modelled like any other markdown. Our wider approach sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft bsx-page">
        <div className="container">
          <div className="bsx-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; luxury creative</h2>
            <p className="lead">A luxury discount still has to look like luxury. Eight asset types below, in the order they usually decide whether a member trusts the piece at that price.</p>
          </div>
          <div className="bsx-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="bsx-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="bsx-bullets-card">
            <div className="bsx-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="bsx-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section bsx-page bsx-navy">
        <div className="container">
          <div className="bsx-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; off-price performance optimization</h2>
            <p className="lead">You do not control checkout or the membership, so conversion is everything upstream: confidence in authenticity, an honest size, a credible reference price and stock that is actually there.</p>
          </div>
          <div className="bsx-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="bsx-journey-item">
                <h4 className="bsx-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right bsx-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="bsx-conv-grid">
            {conversionCards.map((c) => (
              <article className="bsx-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list bsx-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="bsx-closing bsx-closing-navy">The deepest discount is rarely the best outcome. A member who believes the label, the fit and the reference price converts at a shallower cut — and comes back for the next drop.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  bsx-page">
        <div className="container">
          <div className="bsx-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Operations &amp; brand-protection performance</h2>
            <p className="lead">The monitoring layer. In off-price luxury, a provenance query, a sizing complaint or a slow returns refund damages the label far beyond one order.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section bsx-page">
        <div className="container">
          <div className="bsx-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Drops, promotions &amp; European peaks</h2>
            <p className="lead">The year turns on collection changeovers, summer and winter sale psychology, occasion dressing, back-to-work tailoring, Black Week expectations and Christmas gifting — planned against the stock you can genuinely commit.</p>
          </div>
          <div className="bsx-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="bsx-timeline-item">
                <h4 className="bsx-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right bsx-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="bsx-ops-grid">
            {campaignCards.map((c) => (
              <article className="bsx-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="bsx-closing">Drops are won months earlier, when stock is reserved and photographed. Offering a buyer whatever is left in the warehouse that week is how ranges get passed over.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft bsx-page">
        <div className="container">
          <div className="bsx-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our BestSecret growth process</h2>
            <p className="lead">Six steps, with authorisation and stock economics deliberately before any catalogue work. Building listings for goods you may not be allowed to sell is the expensive way round.</p>
          </div>
          <div className="bsx-steps-grid">
            {steps.map((st) => (
              <article className="bsx-step-card" key={st.num}>
                <p className="bsx-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="bsx-closing">Promoting unauthorised or undocumented stock harder helps nobody. Rights, provenance and a shoppable size curve come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section bsx-page">
        <div className="container">
          <div className="bsx-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>BestSecret services by business goal</h2>
            <p className="lead">Start from the stock problem you need solved this season — a clean exit, a recurring outlet or European reach without a public markdown.</p>
          </div>
          <div className="bsx-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`bsx-compare-row${i % 2 === 1 ? " bsx-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft bsx-page">
        <div className="container">
          <div className="bsx-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for BestSecret</h2>
            <p className="lead">Eight reasons you can test in a first call. Ask us how we would handle your rights file and your broken sizes, not just your imagery.</p>
          </div>
          <div className="bsx-why-grid">
            {whyUs.map((w) => (
              <article className="bsx-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section bsx-page">
        <div className="container">
          <div className="bsx-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>BestSecret results &amp; case studies</h2>
            <p className="lead">Three illustrative engagement patterns for designer apparel, footwear, accessories and jewellery in Europe — directional outcomes only, never guaranteed results or guaranteed acceptance. Full write-ups on the case studies page.</p>
          </div>
          <div className="bsx-case-grid">
            {cases.map((c) => (
              <article className="bsx-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="bsx-case-sub">{c.sub}</p>
                <Image className="bsx-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="bsx-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="bsx-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="bsx-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="bsx-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="bsx-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="bsx-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="bsx-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row bsx-case-btns">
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
      <section className="section bsx-page">
        <div className="container">
          <div className="bsx-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>BestSecret FAQs</h2>
            <p className="lead">Eight questions brands ask before approaching a closed club. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section bsx-page final-cta-blue bsx-cta">
        <div className="container">
          <h2>Find out whether your stock belongs behind the door</h2>
          <p className="lead">Book a BestSecret audit. We will review your authorisation position, stock profile, size curves, reference pricing, imagery and returns exposure, and tell you plainly whether a closed club, an outlet or your own archive sale is the better exit — whether or not you hire us.</p>
          <div className="btn-row bsx-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a BestSecret audit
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

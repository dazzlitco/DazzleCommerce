import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Discogs Seller Management Agency | Vinyl & Music Marketplace Growth",
  description: "Discogs seller management for record stores: release matching, Goldmine grading, inventory pricing, shipping policies and collector-grade fulfilment.",
  alternates: { canonical: "https://dazzlecommerce.com/discogs-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/discogs-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Discogs Seller Management Agency | Vinyl & Music Marketplace Growth",
    description: "Discogs seller management for record stores: release matching, Goldmine grading, inventory pricing, shipping policies and collector-grade fulfilment.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Discogs Seller Management Agency | Vinyl & Music Marketplace Growth",
    description: "Discogs seller management for record stores: release matching, Goldmine grading, inventory pricing, shipping policies and collector-grade fulfilment.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "How do Discogs seller fees work?",
    "a": "Sellers generally pay a fee calculated on the total of item price plus shipping, collected through its payment system, with no listing fee for standard inventory. Rates can change, so we model net proceeds per record on the current published fee before pricing, rather than quoting a percentage from memory."
  },
  {
    "q": "Why does release matching matter so much?",
    "a": "Because collectors pay for specific pressings: a first pressing, a particular country variant or a limited colour can be worth multiples of a standard reissue. Listing under the wrong release both undersells rare items and misleads buyers of common ones \u2014 the fastest route to returns and poor feedback."
  },
  {
    "q": "How should records be graded?",
    "a": "On the Goldmine scale, separately for media and sleeve: Mint, Near Mint, Very Good Plus, Very Good, Good Plus, Good, Fair and Poor. Grade conservatively, play-grade valuable items where possible, and describe seam splits, ring wear, writing and surface noise specifically. Collectors forgive honest VG; they do not forgive optimistic NM."
  },
  {
    "q": "What sells best on Discogs?",
    "a": "Original pressings and well-kept copies across rock, jazz, soul, electronic and hip-hop, plus limited editions and titles with deep wantlists. Condition premiums are steep at the top grades, so clean stock properly matched consistently outsells larger, vaguer inventories."
  },
  {
    "q": "How do shipping policies work?",
    "a": "You set shipping policies by format, quantity and destination, and buyers see the cost before ordering. Record mailers with stiffeners, records shipped outside the sleeve to prevent seam splits, and tracked options for valuable items are the standard collectors expect \u2014 and judge feedback by."
  },
  {
    "q": "What about returns and grading disputes?",
    "a": "Items significantly not as described \u2014 wrong pressing, overgraded media \u2014 can come back at your cost. Exact matching, conservative grading and sleeve photography are the cheapest insurance. We track dispute reasons and fix grading templates where they repeat."
  },
  {
    "q": "Who owns the inventory and seller account?",
    "a": "You do, always. The inventory, feedback and sales history sit with your business. We operate as your partner with the access you grant, and documentation stays with you if the relationship ends."
  },
  {
    "q": "Can you run Discogs alongside eBay and our own store?",
    "a": "Yes. One inventory pool can serve several channels, with pricing planned so channels do not undercut each other and sold one-off pressings delisted everywhere immediately \u2014 double-selling a single original pressing is the mistake to design out."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-record-vinyl",
    "value": "Pressing-exact",
    "label": "Release-matched listings"
  },
  {
    "icon": "fa-solid fa-list-check",
    "value": "Goldmine",
    "label": "Honest media & sleeve grades"
  },
  {
    "icon": "fa-solid fa-globe",
    "value": "Worldwide",
    "label": "Collector shipping policies"
  },
  {
    "icon": "fa-solid fa-chart-line",
    "value": "Higher",
    "label": "Net per record"
  }
];

const heroChecks = [
  "Honest model first: Discogs charges a seller fee on the item and shipping total — we price after fees and postage, never on headline price alone",
  "Every item matched to the exact release and graded media-and-sleeve, the way collectors check before buying",
  "Wantlist demand, sales history and condition premiums used to price, so rare pressings are not sold at reissue money"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-record-vinyl",
    "title": "Wrong release matched",
    "body": "Reissues listed as originals and originals buried under reissue pages, losing money and trust in both directions."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Optimistic grading",
    "body": "Near Mint claimed on played records, inviting returns, disputes and feedback damage."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "No sleeve photography",
    "body": "Generic database images on graded stock, hiding exactly the wear collectors need to judge."
  },
  {
    "icon": "fa-solid fa-percent",
    "title": "Fees ignored in pricing",
    "body": "Prices set on gross ambition, then the seller fee on item plus shipping quietly takes the margin."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Collector questions unanswered",
    "body": "Matrix, label and condition queries answered days later, after the buyer found another copy."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Poor record packing",
    "body": "Records shipped inside sleeves in flimsy mailers, arriving with seam splits and corner damage."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Wantlist demand ignored",
    "body": "Deep-wantlist titles priced like common stock because nobody checked demand against supply."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Stale inventory pricing",
    "body": "Prices set years ago and never revisited against sales history, in both directions."
  },
  {
    "icon": "fa-solid fa-globe",
    "title": "Shipping policies broken",
    "body": "International postage mispriced or missing, losing the worldwide collector demand Discogs exists for."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "One-offs double-sold",
    "body": "Unique pressings sold in store and online because inventory was never synchronised."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "No sales-history view",
    "body": "Median prices, last-sold dates and condition premiums ignored when pricing new stock."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "Feedback drift",
    "body": "Slow dispatch and slow replies denting the seller rating that gates collector trust."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Discogs Seller Management",
    "body": "Inventory rhythm, policies and the weekly trading routine once you are live.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Release Matching & Cataloguing",
    "body": "Label, catalogue number, country, year and pressing matched exactly."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Pricing & Sales-History Analysis",
    "body": "Wantlist depth, sales history and condition premiums modelled per title.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Promotion & Price Strategy",
    "body": "Price-drop timing and stale-stock strategy, modelled against net proceeds.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Seasonal & Release Management",
    "body": "Record Store Day, holiday demand and reissue moments planned ahead."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Grading & Sleeve Photography",
    "body": "Media, sleeve, label and insert photography that collectors trust.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Conversion & Wantlist Optimization",
    "body": "Wantlist-led pricing and listing refreshes that convert collector demand.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Channel Expansion",
    "body": "Net proceeds by genre and grade, plus a route across music channels.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": ["Wantlist and sales-history research by title and pressing", "Sold-price analysis by condition grade", "Fee and shipping modelling at target prices"]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": ["Exact release matched \u2014 label, catalogue number, country, year", "Media and sleeve graded separately on the Goldmine scale", "Seam splits, ring wear, writing and surface noise stated plainly", "Inserts, obi strips, posters and extras recorded where present"]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Inventory Structure",
    "items": ["Variants separated the way collectors filter \u2014 pressing, colour, format", "Genre and label organisation matched to collector browsing", "Photography standards for graded and valuable stock", "New, used and collectible ranges presented distinctly"]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": ["Sales tracking by genre, grade and price band", "Dispute-reason analysis feeding grading fixes", "Stale inventory repricing against sales history", "Continuous updates on a documented cycle"]
  }
];

const operationsLists: string[][] = [
  [
    "Seller account management — inventory, policies and presentation",
    "Catalogue maintenance, release matching and seasonal refreshes included",
    "Pricing and sales-history monitoring across music marketplaces"
  ],
  [
    "Collector message coordination within fast response standards",
    "Operational monitoring — dispatch time, feedback and disputes",
    "Returns handling and root-cause tracking by title"
  ],
  [
    "Price-drop and stale-stock maintenance",
    "Performance reporting on net proceeds after fees and shipping",
    "Ongoing optimization queued weekly and prioritised by revenue impact"
  ]
];

const organicLists: string[][] = [
  [
    "Wantlist research from collector demand behaviour",
    "Exact release matching, which is Discogs discovery itself",
    "Attribute completeness — format, colour, country — feeding filters"
  ],
  [
    "Genre and label placement done properly",
    "Sleeve photography quality as a click-through factor",
    "Feedback and seller rating as standing visibility inputs"
  ],
  [
    "Price position against comparable graded copies",
    "Seasonal inventory refreshed ahead of holiday demand",
    "Competitor tracking across record marketplaces and dealers"
  ]
];

const paidLists: string[][] = [
  [
    "Price-drop timing tested by genre and price band",
    "Wantlist-led pricing for deep-demand titles",
    "Bundle and shipping-threshold offers that build baskets"
  ],
  [
    "Campaign timing built around Record Store Day and holidays",
    "Collector-grade presentation for every promotion",
    "New-arrival support separated from evergreen catalogue trading"
  ],
  [
    "Discount depth modelled against fees and return risk",
    "Channel-level budget split across Discogs and other music channels",
    "Promotion measured against net proceeds, not headline price"
  ]
];

const healthLists: string[][] = [
  [
    "Feedback, messages and dispute monitoring",
    "Listing status — flagged, expired or mismatched releases",
    "Dispatch time and delivery performance tracking"
  ],
  [
    "Returns tracking with cause analysis by title",
    "Wantlist and sales monitoring by listing age",
    "Pricing monitoring across dealer competitors"
  ],
  [
    "Grading-template and release-file maintenance",
    "Record Store Day and holiday calendar awareness",
    "Operational reporting with an exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/etsy-tile-process.webp",
    "alt": "Hands shaping a clay vase on a pottery wheel",
    "title": "Cataloguing bench"
  },
  {
    "img": "/images/etsy-tile-scale.webp",
    "alt": "An assortment of colourful tape measures",
    "title": "Grading & measurement"
  },
  {
    "img": "/images/ebay-tile-swatches.webp",
    "alt": "Colour swatches fanned out for comparison",
    "title": "Pressing & variant checks"
  },
  {
    "img": "/images/fsh-insight-retention.webp",
    "alt": "A creator filming fashion content with a camera on a tripod",
    "title": "Collector content"
  },
  {
    "img": "/images/fsh-conversion.webp",
    "alt": "Two shoppers looking at a phone and payment card together at a cafe",
    "title": "Collector browsing"
  },
  {
    "img": "/images/uk-journey-deliver.webp",
    "alt": "A courier handing a parcel to a customer beside a delivery van",
    "title": "Worldwide record delivery"
  },
  {
    "img": "/images/lon-channel-store.webp",
    "alt": "A seller packing online orders among stacked boxes",
    "title": "Record mailer packing"
  },
  {
    "img": "/images/etsy-tile-lifestyle.webp",
    "alt": "Hands shaping a small clay cup on a pottery wheel",
    "title": "Hands-on craft detail"
  }
];

const creativeLists: string[][] = [
  [
    "Sleeve front and back photography on clean backgrounds",
    "Label, runout and insert detail where they prove the pressing",
    "Wear close-ups — seam splits, ring wear, corner damage",
    "Media surface shots under angled light for valuable copies"
  ],
  [
    "Colour-accurate sleeves under consistent lighting",
    "Play-grade notes for high-value titles that prove condition",
    "Extras photography — posters, obi strips, download cards",
    "Shop branding maintained to dealer standard"
  ]
];

const journeyLabels = [
  "Wantlist",
  "Release page",
  "Order",
  "Repeat collector"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": ["Price against comparable graded sales", "Inventory architecture, collectible beside catalogue", "Price-drop timing planned, not panicked"]
  },
  {
    "title": "Presentation",
    "items": ["Sleeve photography that survives comparison", "Media and sleeve grading clarity", "Extras and completeness stated before purchase"]
  },
  {
    "title": "Trust",
    "items": ["Feedback and fast, knowledgeable replies", "Proper mailers and shipping promises kept", "Returns process explained before purchase"]
  },
  {
    "title": "Retention",
    "items": ["Fresh arrivals collectors return to check", "Wantlist titles sourced deliberately", "Grading honesty that earns the second purchase"]
  }
];

const campaignTimeline = [
  "Plan",
  "Match & grade",
  "Inventory ready",
  "Season launch",
  "Holiday peak",
  "Post-peak"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Music Retail Calendar",
    "items": ["Record Store Day, holiday gifting and reissue windows planned ahead", "Inventory built around seasonal demand", "Stock and packing capacity planned against peak demand"]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion Mechanics",
    "items": ["Sale construction with modelled net proceeds", "Price-drop cadence by listing age, not blanket cuts", "Price monitoring across channels during events"]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Campaign Traffic",
    "items": ["Wantlist-led visibility for deep-demand titles", "Photography and grading refresh ahead of peak", "New-arrival support inside event traffic"]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Peak",
    "items": ["Net proceeds after fees, shipping and returns", "Sell-through quality from event buyers", "Learnings fed into the next peak plan"]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Release matching accuracy, grading honesty, inventory quality, pricing after fees, photography, shipping and returns. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Wantlist and sales-history analysis, plus a net-proceeds model with fees and shipping in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan around the music retail calendar, with named owners and target metrics."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Fix matching, grading and photography before pushing promotion."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Price strategy and seasonal campaigns timed to collector demand."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Feedback, dispatch and disputes monitored weekly, then scaling \u2014 more genres, or adjacent music channels."
  }
];

const fitRows = [
  {
    "goal": "Launch or relaunch a store",
    "fit": "Seller setup \u2014 shipping policies, grading standards and cataloguing templates."
  },
  {
    "goal": "Fix inventory that does not convert",
    "fit": "Release matching, grading detail and sleeve photography."
  },
  {
    "goal": "Price rare pressings correctly",
    "fit": "Sales-history and wantlist analysis with condition premiums."
  },
  {
    "goal": "Convert wantlist demand",
    "fit": "Wantlist-led pricing and listing refreshes for deep-demand titles."
  },
  {
    "goal": "Win Record Store Day and holidays",
    "fit": "Stock, content and promotion planning for collector peaks."
  },
  {
    "goal": "Protect feedback",
    "fit": "Message speed, dispatch discipline and grading honesty."
  },
  {
    "goal": "Clear stale inventory",
    "fit": "Repricing against sales history and markdown cadence for aged stock."
  },
  {
    "goal": "Expand across music channels",
    "fit": "Multi-channel strategy across Discogs, eBay and your own store on one inventory plan."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-record-vinyl",
    "title": "Record Dealer Focus",
    "body": "Discogs collectors check pressings, matrices and grades, and we build listings that answer before they ask."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About Fees",
    "body": "The seller fee applies to item plus shipping; we model net proceeds before pricing, not after the sale."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Grading Discipline",
    "body": "Goldmine calls treated as conversion work, not optimism."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "We Protect Feedback",
    "body": "Messages, dispatch and disputes monitored weekly, because trust gates repeat buying."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Peak Calendar Discipline",
    "body": "Record Store Day and holiday windows planned well ahead rather than reactively."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "Wantlists, sales history and dispute reasons drive decisions."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Net proceeds after fees and shipping \u2014 less flattering, more useful."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "Discogs alongside eBay and your own store, with one-off pressings kept in harmony."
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
    "name": "Cadence Records",
    "sub": "Discogs \u2014 jazz & soul originals",
    "img": "/images/elc-acquisition-2.webp",
    "alt": "Wireless headphones beside a closed laptop",
    "gallery": "Cadence grading rebuild",
    "challenge": "Valuable originals graded optimistically and matched loosely, generating disputes instead of premiums.",
    "services": "Release matching, grading and sleeve photography.",
    "strategy": "Exact pressing matches, conservative Goldmine grades and detail photography per copy.",
    "result": "Condition premiums realised on clean copies, with disputes down across the catalogue.",
    "metrics": [
      {
        "value": "Higher",
        "label": "Sale prices"
      },
      {
        "value": "Fewer",
        "label": "Disputes"
      },
      {
        "value": "Steadier",
        "label": "Net proceeds"
      }
    ]
  },
  {
    "name": "Hartfield Vinyl Exchange",
    "sub": "Discogs \u2014 rock & electronic",
    "img": "/images/ebay-hero.webp",
    "alt": "A seller packing online orders among stacked boxes",
    "gallery": "Hartfield inventory repricing",
    "challenge": "Years of stale prices: rare titles undersold, common stock priced above every comparable copy.",
    "services": "Sales-history pricing and stale-stock strategy.",
    "strategy": "Wantlist-led repricing, price-drop cadence by listing age, shipping policies rebuilt.",
    "result": "Faster sell-through on catalogue stock and stronger prices on deep-wantlist titles.",
    "metrics": [
      {
        "value": "Faster",
        "label": "Sell-through"
      },
      {
        "value": "Higher",
        "label": "Rare-title prices"
      },
      {
        "value": "More",
        "label": "Repeat collectors"
      }
    ]
  },
  {
    "name": "Brightpath Music Store",
    "sub": "Discogs \u2014 new & collectible vinyl",
    "img": "/images/fsh-hero.webp",
    "alt": "A clothing store interior with colourful garment rails and a staircase",
    "gallery": "Brightpath seasonal planning",
    "challenge": "Record Store Day and holiday peaks arriving with ungraded stock and broken international shipping.",
    "services": "Seasonal planning, policies and packing standards.",
    "strategy": "Grading ahead of peak, worldwide shipping policies fixed, mailer standards enforced.",
    "result": "Steadier peak sales and feedback that improved through the busiest season.",
    "metrics": [
      {
        "value": "Steadier",
        "label": "Peak sales"
      },
      {
        "value": "Higher",
        "label": "Feedback"
      },
      {
        "value": "Fewer",
        "label": "Damage claims"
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
    <div className="dsc-card-head">
      <span className="dsc-tile dsc-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="dsc-list-card">
      <div className="dsc-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function DiscogsSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero dsc-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-record-vinyl">Discogs Seller Management</Pill>
              <h1>Discogs Seller Management for Record Stores</h1>
              <p className="lead">Discogs is a database with a marketplace attached: every listing hangs off an exact release page — label, catalogue number, country, year, pressing — and collectors buy the pressing, not just the album. That precision rewards sellers who match releases correctly, grade media and sleeve honestly on the Goldmine scale, and price against real sales history. It punishes near-enough matching and optimistic grading with returns and feedback damage. We run Discogs inventories like record dealers: matched exactly, graded conservatively, priced after seller fees, and shipped in proper mailers worldwide.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row dsc-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Discogs audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="dsc-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/etsy-hero.webp"
                  alt="Hands shaping wet clay on a spinning pottery wheel"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="dsc-hero-stats">
                {heroStats.map((s) => (
                  <div className="dsc-hero-stat" key={s.label}>
                    <span className="dsc-hero-stat-icon">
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
      <section className="section dsc-page">
        <div className="container">
          <div className="dsc-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Discogs seller challenges we solve</h2>
            <p className="lead">Discogs rewards dealers who match pressings exactly and grade honestly. Most stalled inventories have a matching or trust problem long before price is the issue.</p>
          </div>
          <div className="dsc-prob-grid">
            {problems.map((pr) => (
              <article className="dsc-prob-card" key={pr.title}>
                <span className="dsc-tile dsc-tile-orange dsc-tile-lg">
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
      <section className="section section-soft dsc-page">
        <div className="container">
          <div className="dsc-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Discogs services</h2>
            <p className="lead">Eight services covering the whole record operation. On Discogs, release matching, grading and fee-aware pricing gate everything else, so that is where the work starts.</p>
          </div>
          <div className="dsc-services-grid">
            {services.map((sv) => (
              <article className="dsc-service-card" key={sv.num}>
                <p className="dsc-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="dsc-closing">Selling music elsewhere too? See <Link href="/reverb-seller-management/">Reverb</Link> or <Link href="/platforms/">all platforms we support</Link>.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft dsc-page">
        <div className="container">
          <div className="dsc-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">The daily operational work. Collector message speed and dispatch discipline are the two things that most often hold a store back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="dsc-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to Discogs.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section dsc-page">
        <div className="container">
          <div className="dsc-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Catalogue work is unusually front-loaded, because collectors judge the listing — pressing, grade, extras — before they ever message.</p>
          </div>
          <div className="dsc-ops-grid">
            {catalogCards.map((c) => (
              <article className="dsc-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="dsc-closing">On the last few stores we took on, most graded stock had no sleeve photography at all. Adding it is usually free conversion and fewer disputes.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft dsc-page">
        <div className="container">
          <div className="dsc-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Discogs search &amp; organic visibility</h2>
            <p className="lead">Discogs discovery mixes wantlists, release pages, genre browsing and seller reputation. Exact matching addresses the largest share.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="dsc-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  dsc-page">
        <div className="container">
          <div className="dsc-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Discogs advertising &amp; paid growth</h2>
            <p className="lead">Paid and promotional levers around Discogs centre on price strategy, wantlist demand and seasonal events. Timing them to the music retail calendar matters more than discount depth.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="dsc-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft dsc-page">
        <div className="container">
          <div className="dsc-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">Presentation is the shopfront in collector comparison. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="dsc-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="dsc-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="dsc-bullets-card">
            <div className="dsc-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="dsc-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section dsc-page dsc-navy">
        <div className="container">
          <div className="dsc-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control checkout, so optimization means everything upstream — and on Discogs, matching accuracy, grading clarity and shipping policies do much of the selling.</p>
          </div>
          <div className="dsc-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="dsc-journey-item">
                <h4 className="dsc-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right dsc-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="dsc-conv-grid">
            {conversionCards.map((c) => (
              <article className="dsc-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list dsc-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="dsc-closing dsc-closing-navy">A store that only trades on price drops quietly trains collectors to wait. Building grading credibility is often worth more than deeper discounts.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  dsc-page">
        <div className="container">
          <div className="dsc-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Marketplace operations &amp; seller performance</h2>
            <p className="lead">The monitoring layer. Feedback, dispatch performance and dispute outcomes affect collector trust and seller standing directly.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section dsc-page">
        <div className="container">
          <div className="dsc-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; regional peaks</h2>
            <p className="lead">The music retail calendar concentrates around Record Store Day, holiday gifting and reissue moments. Planning inventory around them decides a large share of the year.</p>
          </div>
          <div className="dsc-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="dsc-timeline-item">
                <h4 className="dsc-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right dsc-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="dsc-ops-grid">
            {campaignCards.map((c) => (
              <article className="dsc-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="dsc-closing">Peak moments are won on cataloguing and packing preparation, not last-minute price cuts. Treating Record Store Day as a normal week is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft dsc-page">
        <div className="container">
          <div className="dsc-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Discogs growth process</h2>
            <p className="lead">Six steps. Matching, grading and photography sit at the front, because nothing else can start until records are catalogued and shoppable.</p>
          </div>
          <div className="dsc-steps-grid">
            {steps.map((st) => (
              <article className="dsc-step-card" key={st.num}>
                <p className="dsc-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="dsc-closing">Promoting a mismatched inventory harder is the most common wasted effort on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section dsc-page">
        <div className="container">
          <div className="dsc-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Discogs services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most stores need two of these, not eight.</p>
          </div>
          <div className="dsc-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`dsc-compare-row${i % 2 === 1 ? " dsc-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft dsc-page">
        <div className="container">
          <div className="dsc-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Discogs</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="dsc-why-grid">
            {whyUs.map((w) => (
              <article className="dsc-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section dsc-page">
        <div className="container">
          <div className="dsc-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Discogs results &amp; case studies</h2>
            <p className="lead">Three record sellers with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="dsc-case-grid">
            {cases.map((c) => (
              <article className="dsc-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="dsc-case-sub">{c.sub}</p>
                <Image className="dsc-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="dsc-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="dsc-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="dsc-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="dsc-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="dsc-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="dsc-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="dsc-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row dsc-case-btns">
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
      <section className="section dsc-page">
        <div className="container">
          <div className="dsc-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Discogs FAQs</h2>
            <p className="lead">Eight questions that come up in most Discogs conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section dsc-page final-cta-blue dsc-cta">
        <div className="container">
          <h2>Find out what your store could do on Discogs</h2>
          <p className="lead">Book a Discogs audit. We will review release matching, grading accuracy, pricing after fees, photography, shipping policies and returns, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row dsc-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Discogs audit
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

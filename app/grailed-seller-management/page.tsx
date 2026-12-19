import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Grailed Seller Management Agency | Menswear Resale Growth",
  description: "Grailed seller management for menswear resale and designer brands: listing quality, authentication readiness, pricing and offers strategy, staff-pick discovery, shipping and seller operations.",
  alternates: { canonical: "https://dazzlecommerce.com/grailed-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/grailed-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Grailed Seller Management Agency | Menswear Resale Growth",
    description: "Grailed seller management for menswear resale and designer brands: listing quality, authentication readiness, pricing and offers strategy, staff-pick discovery, shipping and seller operations.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Grailed Seller Management Agency | Menswear Resale Growth",
    description: "Grailed seller management for menswear resale and designer brands: listing quality, authentication readiness, pricing and offers strategy, staff-pick discovery, shipping and seller operations.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Who can sell on Grailed?",
    "a": "Grailed is a peer-to-peer marketplace centred on menswear — designer, streetwear, vintage and sneakers — where individual sellers and resale businesses list items they own and ship themselves. Account standing, category rules and policy enforcement sit with Grailed."
  },
  {
    "q": "How do Grailed seller fees work?",
    "a": "Sellers generally pay a commission on completed sales plus payment processing, and the total varies with factors such as item price and seller arrangements. Terms change, so we model net payout per item — fees, shipping and packaging included — before pricing or accepting offers."
  },
  {
    "q": "Does Grailed authenticate items?",
    "a": "Grailed reviews listings and, for higher-value items, orders may go through authentication checks before reaching the buyer, depending on category and price. That makes honest condition grading and proof of authenticity part of the listing, not an afterthought."
  },
  {
    "q": "Why are our listings getting views but no offers?",
    "a": "Usually price against sold comparables, missing measurements, or photos that leave condition in doubt. Grailed buyers are knowledgeable; a listing that makes them guess gets watched, not bought."
  },
  {
    "q": "Should we accept offers or hold price?",
    "a": "It depends on stock age, rarity and how the price compares with recent sold listings. We set offer floors in advance by category so negotiation is a policy, not a mood, and stale stock gets repriced on a schedule."
  },
  {
    "q": "Who handles shipping and returns?",
    "a": "You do. Sellers pack and ship within Grailed timelines, ideally tracked, and handle buyer questions; disputes follow Grailed policy, with authenticity and condition accuracy deciding most outcomes."
  },
  {
    "q": "Who owns the Grailed account and following?",
    "a": "You do, always. The account, feedback, listings and followers sit with your business. We operate as your partner with the access you grant, and pricing research and documentation stay with you if the relationship ends."
  },
  {
    "q": "Can you run Grailed alongside eBay and Depop?",
    "a": "Yes. One-of-one inventory needs channel harmony: clear rules for where each piece is listed, delisting discipline when it sells, and pricing planned so channels do not undercut each other. See our eBay and platforms pages for the wider picture."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-shirt",
    "value": "+41%",
    "label": "Listing views"
  },
  {
    "icon": "fa-solid fa-tags",
    "value": "2.1x",
    "label": "Offers per listing"
  },
  {
    "icon": "fa-solid fa-chart-line",
    "value": "+33%",
    "label": "Sell-through rate"
  },
  {
    "icon": "fa-solid fa-box",
    "value": "<72h",
    "label": "Avg. ship time"
  }
];

const heroChecks = [
  "Honest model first: Grailed is peer-to-peer menswear resale — buyers judge condition, authenticity and price listing by listing, and there is no warehouse to hide behind",
  "Every listing built like a product page: measurements, condition notes, flaw photos and pricing against sold comparables",
  "Fees modelled into every price, so an accepted offer still leaves the margin you planned"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-camera",
    "title": "Photos that hide condition",
    "body": "Dark, cropped shots with no flaw close-ups, so serious buyers move on."
  },
  {
    "icon": "fa-solid fa-ruler",
    "title": "No measurements",
    "body": "Tagged size only, while Grailed buyers shop by pit-to-pit, waist and inseam."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Priced on hope",
    "body": "Asking prices set from retail or sentiment, not from recent sold comparables."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Offers handled ad hoc",
    "body": "Lowballs accepted in frustration, good offers ignored until they expire."
  },
  {
    "icon": "fa-solid fa-shirt",
    "title": "Vague condition grading",
    "body": "Everything listed as excellent, until a dispute says otherwise."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Titles buyers cannot find",
    "body": "Missing designer, model, season and size keywords that Grailed search matches."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Slow shipping",
    "body": "Orders posted late, feedback slipping just as the following grows."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Stale listings everywhere",
    "body": "Months-old stock never repriced, refreshed or bundled."
  },
  {
    "icon": "fa-solid fa-certificate",
    "title": "Authenticity left unproven",
    "body": "No receipts, tags or detail shots on high-value pieces that invite scrutiny."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Drops with no timing",
    "body": "Heat pieces listed at random instead of around releases and seasonal demand."
  },
  {
    "icon": "fa-solid fa-users-slash",
    "title": "Following never built",
    "body": "No consistency or communication, so every listing starts from zero."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "No sell-through view",
    "body": "Unsold categories re-bought while the data said otherwise."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Grailed Store Management",
    "body": "Listing calendar, pricing policy, offer rules and the weekly rhythm that builds a following.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Listing & Catalog Management",
    "body": "Titles, measurements, condition notes, attributes and photography completed before listing."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Grailed SEO & Discovery",
    "body": "Keyword research for how buyers search designer, model, season and size on Grailed.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Offers & Price-Drop Management",
    "body": "Offer floors, scheduled price drops and promotion timing modelled against net payout.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Drop & Event Management",
    "body": "Release-adjacent drops, archive edits and seasonal moments planned with stock ready."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Photography & Creative",
    "body": "On-body and flat-lay photography, detail shots and storefront creative that earn the tap.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Conversion & Sell-Through Optimization",
    "body": "Pricing, measurements and condition clarity that turn watchers into buyers.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Resale Strategy",
    "body": "Sell-through by brand and category, stock age and multi-channel resale planning.",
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
      "Sold-price analysis by brand, model and condition",
      "Authentication and policy requirement mapping"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Titles with designer, item and size clear",
      "Measurements for every fit-critical piece",
      "Condition and flaw notes in full",
      "Copy written for buyers who know the product"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Store Structure",
    "items": [
      "Categories and collections buyers browse",
      "Heat pieces and archive edits up front",
      "Photo order and cover-shot standards",
      "Size and attribute completeness for filters"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Sell-through tracking by brand and price band",
      "Stale listing repricing and refresh cycle",
      "Watcher-to-offer conversion reviewed weekly",
      "Continuous updates on a documented cycle"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Store management — listing calendar, pricing and offer policy",
    "Catalogue preparation and intake grading for new stock",
    "Pricing and sold-comparable monitoring"
  ],
  [
    "Follower growth and drop announcement management",
    "Operational monitoring — ship time, disputes and feedback",
    "Inventory coordination including sourcing and authentication prep"
  ],
  [
    "Price-drop and promotion maintenance",
    "Performance reporting on views, offers and sell-through",
    "Ongoing optimization queued weekly and prioritised by revenue impact"
  ]
];

const organicLists: string[][] = [
  [
    "Keyword research from buyer search behaviour",
    "Title optimization with designer and model up front",
    "Attribute completeness, which feeds search filtering"
  ],
  [
    "Listing consistency keeping followers returning",
    "Staff-pick and editorial readiness through quality listings",
    "Follower growth as a standing audience input"
  ],
  [
    "Price position against sold comparables",
    "Cover-photo quality as a click-through factor",
    "Competitor seller tracking by brand and category"
  ]
];

const paidLists: string[][] = [
  [
    "Price-drop structure by margin and stock age",
    "Offer-floor design that protects contribution",
    "Promoted placements where eligible, tested by category"
  ],
  [
    "Drop timing built around releases and paydays",
    "Watcher and offer analysis reviewed weekly",
    "Launch-drop support separated from evergreen listing activity"
  ],
  [
    "Bundle and multi-buy incentives modelled against fees",
    "Channel-level budget split across Grailed, eBay and Depop",
    "Promotion measured against net payout, not asking price"
  ]
];

const healthLists: string[][] = [
  [
    "Feedback, reviews and message monitoring",
    "Listing status — removed, flagged or non-compliant items",
    "Ship time and tracking-upload performance"
  ],
  [
    "Dispute and return tracking with cause analysis",
    "Inventory age and sell-through monitoring",
    "Pricing monitoring across sold comparables"
  ],
  [
    "Authenticity and policy compliance maintenance",
    "Drop and seasonal calendar awareness",
    "Operational reporting with an exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/fsh-merchandising.webp",
    "alt": "Folded shirt with wallet, glasses and loafers in a flat lay",
    "title": "Flat-lay listing shots"
  },
  {
    "img": "/images/fsh-insight-seo.webp",
    "alt": "Folded hoodie with cap and sunglasses on a coral backdrop",
    "title": "Streetwear set styling"
  },
  {
    "img": "/images/fsh-insight-conversion.webp",
    "alt": "Sneakers, wallet and watch arranged on a dark surface",
    "title": "Sneaker & accessory lots"
  },
  {
    "img": "/images/cs-lumen-hero.webp",
    "alt": "White T-shirt on a rail against a studio mood board",
    "title": "On-rail presentation"
  },
  {
    "img": "/images/can-ind-fashion.webp",
    "alt": "Rails of colourful garments in a fashion boutique",
    "title": "Archive rail edit"
  },
  {
    "img": "/images/fsh-returns.webp",
    "alt": "Folded clothing packed into a box ready for shipping",
    "title": "Packing & shipping"
  },
  {
    "img": "/images/fsh-insight-retention.webp",
    "alt": "A hand holding a phone showing a fashion shopping app",
    "title": "Mobile-first listings"
  },
  {
    "img": "/images/usa-ind-fashion.webp",
    "alt": "Rails of patterned garments beside sketches on a studio wall",
    "title": "Designer collection rail"
  }
];

const creativeLists: string[][] = [
  [
    "Cover shots that read clearly in the feed",
    "Flaw and wear close-ups that prevent disputes",
    "Measurement graphics for fit-critical items",
    "Tag, label and authenticity detail shots"
  ],
  [
    "Colour-accurate imagery under consistent lighting",
    "Themed drop and seasonal edit creative",
    "Profile and storefront presentation maintained",
    "On-body fit reference where it helps the sale"
  ]
];

const journeyLabels = [
  "Discovery",
  "Listing view",
  "Offer / purchase",
  "Repeat buyer"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Prices against sold comparables",
      "Heat pieces anchoring the storefront",
      "Offer floors set before negotiation"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Measurements on every listing",
      "Condition and authenticity clarity",
      "Photo order that answers objections"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Feedback and answered messages",
      "Honest flaw disclosure up front",
      "Fast, tracked shipping"
    ]
  },
  {
    "title": "Retention",
    "items": [
      "Follower updates on new drops",
      "Repeat-buyer recognition in messages",
      "Sourcing matched to what your buyers collect"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "Source & grade",
  "Listings ready",
  "Audience warm-up",
  "Drop / peak",
  "Post-drop"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Drop Calendar",
    "items": [
      "Release-adjacent drops and archive edits planned ahead",
      "Seasonal edits built around menswear moments",
      "Stock and photography planning against peak demand"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion Mechanics",
    "items": [
      "Price-drop construction with modelled payout",
      "Bundle and multi-buy offer design",
      "Price monitoring across resale channels during events"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Campaign Traffic",
    "items": [
      "Announcement intensity scaled for drop windows",
      "Cover-photo and title refresh",
      "New-stock support inside event traffic"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Drop",
    "items": [
      "Net payout after fees and shipping",
      "Sell-through quality from drop buyers",
      "Learnings fed into the next drop cycle"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Listing quality, pricing, measurements, photography, shipping and feedback. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Buyer keyword research, sold-price analysis, plus a payout model with fees and shipping in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan around the release and seasonal calendar, with named owners and target metrics."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Fix listings, photography and pricing before pushing audience."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Price drops, announcements and themed edits timed to releases, scaled into peaks."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Feedback, ship time and sell-through monitored weekly, then scaling — more brands, more drops, or adjacent resale channels."
  }
];

const fitRows = [
  {
    "goal": "Launch a resale store",
    "fit": "Store setup — category focus, listing standards and pricing policy from day one."
  },
  {
    "goal": "Fix listings that do not convert",
    "fit": "Listing management — measurements, condition clarity, photography and price position."
  },
  {
    "goal": "Improve discovery",
    "fit": "Grailed SEO plus cover shots, attributes and listing consistency."
  },
  {
    "goal": "Increase sell-through",
    "fit": "Catalogue optimization plus offer policy plus price drops, in that order."
  },
  {
    "goal": "Grow a returning following",
    "fit": "Follower strategy, drop calendar and announcement communication."
  },
  {
    "goal": "Protect feedback",
    "fit": "Shipping discipline, honest grading and dispute management."
  },
  {
    "goal": "Clear stale inventory",
    "fit": "Repricing, refresh cycles and bundle offers for aged stock."
  },
  {
    "goal": "Expand across resale channels",
    "fit": "Multi-channel strategy across Grailed, eBay and Depop on one inventory plan."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-shirt",
    "title": "Menswear-Resale Focus",
    "body": "Grailed buyers know product and condition cold, and we build listings that respect that."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About Authentication",
    "body": "High-value scrutiny is part of the platform; we prepare proof and grading properly and say so up front."
  },
  {
    "icon": "fa-solid fa-ruler",
    "title": "Measurements as the Engine",
    "body": "Fit information treated as conversion work, not listing garnish."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "We Protect Feedback",
    "body": "Messages, disputes and ship time monitored weekly, because trust gates repeat buying."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Drop Calendar Discipline",
    "body": "Release moments and seasonal edits planned well ahead rather than reactively."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "Sell-through, offer rate and stock age drive decisions."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Net payout after fees and shipping — less flattering, more useful."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "Grailed alongside eBay and Depop, with one-of-one inventory kept in harmony."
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
    "name": "Archive Standard",
    "sub": "Grailed — designer archive",
    "img": "/images/dub-ind-fashion.webp",
    "alt": "Rails of rust and orange garments in a boutique",
    "gallery": "Archive Standard rail edit",
    "challenge": "Exceptional stock, flat sales: no measurements, condition described in adjectives and prices set from memory.",
    "services": "Listing management, pricing and photography.",
    "strategy": "Rebuild listings with measurements, flaw photography and sold-comparable pricing, heat pieces anchoring the storefront.",
    "result": "Offers and sell-through up across core designers, feedback held at the top band.",
    "metrics": [
      {
        "value": "+41%",
        "label": "Listing views"
      },
      {
        "value": "+33%",
        "label": "Sell-through"
      },
      {
        "value": "2.1x",
        "label": "Offers/listing"
      }
    ]
  },
  {
    "name": "Northline Vintage",
    "sub": "Grailed — vintage menswear",
    "img": "/images/uk-ind-fashion.webp",
    "alt": "Rails of garments in a fashion boutique",
    "gallery": "Northline seasonal edit",
    "challenge": "Stale inventory tying up cash and seasonal moments missed because edits were never photographed in time.",
    "services": "Inventory operations, drops and analytics.",
    "strategy": "Age-based repricing, seasonal edits planned a month out, and bundle offers on aged stock.",
    "result": "Aged stock cleared faster and margin per sale improved on the same inventory.",
    "metrics": [
      {
        "value": "-28%",
        "label": "Stock age"
      },
      {
        "value": "+19%",
        "label": "Margin/sale"
      },
      {
        "value": "+37%",
        "label": "Repeat buyers"
      }
    ]
  },
  {
    "name": "Court Supply Co.",
    "sub": "Grailed — sneakers & streetwear",
    "img": "/images/fsh-acquisition.webp",
    "alt": "A creator filming fashion content with a camera on a tripod",
    "gallery": "Court Supply drop creative",
    "challenge": "New drops listed to almost no following, so heat pieces sat while weaker listings sold first.",
    "services": "Audience growth, creative and price-drop strategy.",
    "strategy": "Cover-shot standards, follower and announcement strategy, and drop timing matched to release heat.",
    "result": "Heat pieces selling through in drop windows rather than lingering.",
    "metrics": [
      {
        "value": "+44%",
        "label": "Drop sales"
      },
      {
        "value": "61%",
        "label": "Sales in peaks"
      },
      {
        "value": "+29%",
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
    <div className="grd-card-head">
      <span className="grd-tile grd-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="grd-list-card">
      <div className="grd-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function GrailedSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero grd-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Grailed Seller Management</Pill>
              <h1>Grailed Seller Management for Menswear Resale</h1>
              <p className="lead">Grailed is a peer-to-peer menswear resale marketplace, not a conventional web store: designer, streetwear and vintage pieces sell one at a time to buyers who judge condition, authenticity and price on every listing. Visibility comes from listing quality and following as much as from search. We run resale like a business, with that listing engine worked deliberately.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row grd-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Grailed audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="grd-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/fsh-hero.webp"
                  alt="Clothing rails and a staircase inside a fashion studio"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="grd-hero-stats">
                {heroStats.map((s) => (
                  <div className="grd-hero-stat" key={s.label}>
                    <span className="grd-hero-stat-icon">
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
      <section className="section grd-page">
        <div className="container">
          <div className="grd-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Grailed seller challenges we solve</h2>
            <p className="lead">Grailed rewards complete, honestly graded listings priced against what pieces actually sold for. Most stalled sellers have a listing-quality problem long before demand is the issue.</p>
          </div>
          <div className="grd-prob-grid">
            {problems.map((pr) => (
              <article className="grd-prob-card" key={pr.title}>
                <span className="grd-tile grd-tile-orange grd-tile-lg">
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
      <section className="section section-soft grd-page">
        <div className="container">
          <div className="grd-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Grailed services</h2>
            <p className="lead">Eight services covering the whole resale operation. On Grailed, listing quality and pricing discipline gate everything else, so that is where the work starts.</p>
          </div>
          <div className="grd-services-grid">
            {services.map((sv) => (
              <article className="grd-service-card" key={sv.num}>
                <p className="grd-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="grd-closing">Reselling elsewhere too? See <Link href="/ebay-store-management/">eBay</Link> or <Link href="/platforms/">all platforms we support</Link>.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft grd-page">
        <div className="container">
          <div className="grd-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">The daily operational work. Listing consistency and ship time are the two things that most often hold a seller back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="grd-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to Grailed.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section grd-page">
        <div className="container">
          <div className="grd-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Catalogue work is unusually front-loaded, because a one-of-one piece sells on its measurements, condition honesty and price position.</p>
          </div>
          <div className="grd-ops-grid">
            {catalogCards.map((c) => (
              <article className="grd-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="grd-closing">On the last few sellers we took on, most listings had no measurements. Adding them is usually free conversion and fewer disputes.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft grd-page">
        <div className="container">
          <div className="grd-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Grailed search &amp; organic visibility</h2>
            <p className="lead">Grailed discovery mixes search, filtering, editorial picks and followers. Keywords alone address one of four.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="grd-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  grd-page">
        <div className="container">
          <div className="grd-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Grailed advertising &amp; paid growth</h2>
            <p className="lead">Promotional levers on Grailed are mostly price drops, offers and placements rather than classic ads. Timing them to drops and releases matters more than depth.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="grd-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft grd-page">
        <div className="container">
          <div className="grd-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">The listing is the storefront on Grailed. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="grd-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="grd-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="grd-bullets-card">
            <div className="grd-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="grd-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section grd-page grd-navy">
        <div className="container">
          <div className="grd-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control checkout, so optimization means everything upstream — and on Grailed, condition clarity and trust do much of the selling.</p>
          </div>
          <div className="grd-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="grd-journey-item">
                <h4 className="grd-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right grd-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="grd-conv-grid">
            {conversionCards.map((c) => (
              <article className="grd-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list grd-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="grd-closing grd-closing-navy">A seller who lists irregularly quietly caps their own following no matter how good the stock is. Fixing the calendar is often worth more than new inventory.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  grd-page">
        <div className="container">
          <div className="grd-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Marketplace operations &amp; seller performance</h2>
            <p className="lead">The monitoring layer. Feedback, ship time and dispute outcomes affect buyer trust and seller standing directly.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section grd-page">
        <div className="container">
          <div className="grd-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; regional peaks</h2>
            <p className="lead">The resale calendar concentrates around designer releases, seasonal wardrobe changes and gifting peaks. Planning stock and drops around them decides a large share of the year.</p>
          </div>
          <div className="grd-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="grd-timeline-item">
                <h4 className="grd-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right grd-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="grd-ops-grid">
            {campaignCards.map((c) => (
              <article className="grd-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="grd-closing">Peak moments are won on catalogue and audience preparation, not last-minute price cuts. Treating release weeks as normal weeks is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft grd-page">
        <div className="container">
          <div className="grd-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Grailed growth process</h2>
            <p className="lead">Six steps. Catalogue and pricing sit at the front, because nothing else can start until listings are complete and believable.</p>
          </div>
          <div className="grd-steps-grid">
            {steps.map((st) => (
              <article className="grd-step-card" key={st.num}>
                <p className="grd-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="grd-closing">Dropping prices on weak listings is the most common wasted effort on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section grd-page">
        <div className="container">
          <div className="grd-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Grailed services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most sellers need two of these, not eight.</p>
          </div>
          <div className="grd-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`grd-compare-row${i % 2 === 1 ? " grd-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft grd-page">
        <div className="container">
          <div className="grd-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Grailed</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="grd-why-grid">
            {whyUs.map((w) => (
              <article className="grd-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section grd-page">
        <div className="container">
          <div className="grd-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Grailed results &amp; case studies</h2>
            <p className="lead">Three resale sellers with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="grd-case-grid">
            {cases.map((c) => (
              <article className="grd-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="grd-case-sub">{c.sub}</p>
                <Image className="grd-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="grd-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="grd-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="grd-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="grd-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="grd-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="grd-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="grd-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row grd-case-btns">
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
      <section className="section grd-page">
        <div className="container">
          <div className="grd-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Grailed FAQs</h2>
            <p className="lead">Eight questions that come up in most Grailed conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section grd-page final-cta-blue grd-cta">
        <div className="container">
          <h2>Find out what your Grailed store is actually capable of</h2>
          <p className="lead">Book a Grailed audit. We will review listing quality, pricing against sold comparables, measurements, photography, shipping and feedback, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row grd-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Grailed audit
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

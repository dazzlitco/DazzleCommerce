import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "UO MRKT Seller Management | Urban Outfitters Invite-Only Marketplace",
  description: "UO MRKT seller management for vintage and independent sellers: invite-only curation, one-of-one listings, condition and authenticity, Gen Z presentation, shipping and returns.",
  alternates: { canonical: "https://dazzlecommerce.com/uo-mrkt-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/uo-mrkt-seller-management/",
    siteName: "Dazzle Commerce",
    title: "UO MRKT Seller Management | Urban Outfitters Invite-Only Marketplace",
    description: "UO MRKT seller management for vintage and independent sellers: invite-only curation, one-of-one listings, condition and authenticity, Gen Z presentation, shipping and returns.",
  },
  twitter: {
    card: "summary_large_image",
    title: "UO MRKT Seller Management | Urban Outfitters Invite-Only Marketplace",
    description: "UO MRKT seller management for vintage and independent sellers: invite-only curation, one-of-one listings, condition and authenticity, Gen Z presentation, shipping and returns.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "How do we get invited to UO MRKT?",
    "a": "By being the kind of seller the curation team is looking for: a coherent vintage or independent point of view, stock that fits the Urban Outfitters customer, and presentation that already looks the part. We can sharpen the shop, the range and the pitch; acceptance is never guaranteed and nobody honest sells invitations."
  },
  {
    "q": "We sell new wholesale fashion. Does that fit?",
    "a": "Probably not. MRKT exists for vintage, reworked and independent sellers, and generic wholesale ranges are the opposite of the idea. We will say so early and point you at doors where new stock belongs."
  },
  {
    "q": "How do fees generally work?",
    "a": "Typically commission on sales, plus your sourcing, cleaning and repair, photography per piece, shipping and returns on items that cannot be restocked as new. One-of-one economics live or die on listing cost per piece."
  },
  {
    "q": "What counts as vintage, and who checks?",
    "a": "Expect era and condition claims to be taken seriously, by the platform and by customers who know the labels. Date pieces from tags, construction and fabric, say 'in the style of' when you are unsure, and never pass a reproduction off as the real decade."
  },
  {
    "q": "Can we sell branded vintage?",
    "a": "Genuine secondhand branded pieces are a different matter from counterfeits or unlicensed new goods, but trademark and authenticity rules still apply and some categories may be restricted. Authenticate what you list and keep your sourcing records."
  },
  {
    "q": "How do returns work on one-of-one stock?",
    "a": "Painfully, if measurements are vague. There is no other size, so flat measurements, fit notes and flaw photographs are returns prevention, and a clear policy within platform rules is essential."
  },
  {
    "q": "Depop already works for us. Why MRKT?",
    "a": "Curation and company. MRKT puts a seller in front of the Urban Outfitters customer with the store's taste as an endorsement, at the cost of standards and scarcity. Many sellers run both, with the best pieces curated and the long tail elsewhere — carefully, so nothing sells twice."
  },
  {
    "q": "How much stock do we need?",
    "a": "Enough coherent pieces to look like a shop rather than a closet, refreshed in drops. Depth of point of view beats raw quantity; fifty pieces that belong together outperform five hundred that do not."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-envelope-open-text",
    "value": "Invite-only",
    "label": "Curation, not sign-up"
  },
  {
    "icon": "fa-solid fa-shirt",
    "value": "Vintage & indie",
    "label": "One-of-one and small runs"
  },
  {
    "icon": "fa-solid fa-mobile-screen",
    "value": "App-first",
    "label": "A young, scrolling customer"
  },
  {
    "icon": "fa-solid fa-fingerprint",
    "value": "Point of view",
    "label": "Taste is the assortment"
  }
];

const heroChecks = [
  "UO MRKT is Urban Outfitters' invite-only marketplace for vintage and independent sellers: acceptance is a curation decision about taste and fit, and it is never guaranteed",
  "One-of-one stock breaks normal marketplace habits — every piece needs its own measurements, condition notes and photographs, because there is no second unit to hide behind",
  "Authenticity and condition are the whole contract: a 'vintage' piece that is a recent reproduction, or a flaw left out of the listing, costs more than one return"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "Waiting for an invitation, unprepared",
    "body": "No coherent shop for a curator to judge."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "Wholesale in vintage clothing",
    "body": "New generic stock pitched to a curation team."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Sizes from the label",
    "body": "A 1970s medium sold as a modern medium."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Flaws left unphotographed",
    "body": "Stains and repairs discovered by the buyer."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Reproductions as vintage",
    "body": "Recent pieces dated by wishful thinking."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "One photo per piece",
    "body": "A single flat shot for an item that exists once."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Listed everywhere at once",
    "body": "The same jacket sold on two apps in one night."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Trend stock bought late",
    "body": "Sourcing the aesthetic after the feed moved on."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Slow dispatch",
    "body": "Campus and festival dates missed by days."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "No drop rhythm",
    "body": "Stock trickling in with no reason to return."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "Listing cost ignored",
    "body": "An hour of work on a piece that cannot carry it."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Counterfeit risk in the rail",
    "body": "Unauthenticated branded pieces among the genuine."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "UO MRKT Curation & Seller Management",
    "body": "Point of view, shop presentation and the pitch, then the drop rhythm once invited.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "One-of-One Catalogue & Condition Data",
    "body": "Measurements, era, fabric, flaws and fit for pieces that exist exactly once."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "UO MRKT Discovery & Aesthetics",
    "body": "Era, silhouette and aesthetic search in the language the customer actually scrolls in.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Drops, Features & Visibility",
    "body": "Drop timing and featured moments where offered, without discounting taste away.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Campus, Festival & Trend Planning",
    "body": "Move-in, festivals, Halloween and gifting, sourced before the trend peaks."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Photography & Styling",
    "body": "On-body, honest imagery that sells a single piece fast.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Conversion & Basket Optimization",
    "body": "Fit certainty and styled pairings across a one-of-one rail.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Resale Expansion",
    "body": "Sell-through per drop, plus a route across Depop, Etsy, eBay and your own shop.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Demand research in the words young, trend-literate shoppers actually use — era, aesthetic, silhouette, brand and size",
      "Competitor range, price architecture and presentation analysis across vintage clothing, reworked and upcycled pieces, independent labels, jewellery, accessories and home objects",
      "Gatekeeping mapped before work starts: an invitation, earned by a coherent point of view and stock that fits the Urban Outfitters customer"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Titles that put brand, product and the deciding detail first, without keyword stuffing",
      "Complete product data: flat measurements, era and provenance where known, fabric, condition and every flaw, and how the piece fits a modern body",
      "Fit, scale and what is — and is not — included, stated before purchase",
      "Copy written for a curated vintage and independent marketplace, not pasted from a general marketplace feed"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalogue Structure",
    "items": [
      "Variants grouped by the single piece, its measurements and its condition the way shoppers filter and compare",
      "Category placement matched to how UO MRKT organises vintage clothing, reworked and upcycled pieces, independent labels, jewellery, accessories and home objects",
      "Core lines, seasonal pieces and sets kept distinct rather than merged",
      "Dead, duplicate and out-of-season listings retired on a documented cycle"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Sell-through, returns and sell-through per drop tracked line by line",
      "Return and review reasons feeding size, colour and description fixes",
      "Price and availability changes rolled out everywhere at once",
      "A standing review cycle, so the catalogue never quietly rots"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Account management — an invitation, earned by a coherent point of view and stock that fits the Urban Outfitters customer, range presentation and the trading calendar",
    "Catalogue, imagery and attribute maintenance included",
    "Pricing watched against Depop, Poshmark, eBay vintage, Etsy and Urban Outfitters' own Urban Renewal rails"
  ],
  [
    "Customer care coordination in the tone young, trend-literate shoppers expect from a curated vintage and independent marketplace",
    "Dispatch and delivery monitoring: quick, tracked dispatch of single pieces, packaged like they matter because there is only one",
    "Returns handled with root-cause tracking — fit and condition returns on pieces that cannot simply be exchanged for another size"
  ],
  [
    "Promotion and campus and festival season maintenance, planned rather than improvised",
    "Reporting on sell-through per drop, returns and net margin after every deduction",
    "Optimization queued weekly and prioritised by revenue and risk"
  ]
];

const organicLists: string[][] = [
  [
    "Search terms drawn from era, aesthetic, silhouette, brand and size",
    "Titles and attributes built for UO MRKT filters, not generic SEO",
    "Attribute completeness, which quietly decides filter visibility"
  ],
  [
    "Category placement and variant structure done properly",
    "Imagery treated as a click-through factor, not decoration",
    "Ratings and reviews earned without incentives that break the rules"
  ],
  [
    "Price judged against Depop, Poshmark, eBay vintage, Etsy and Urban Outfitters' own Urban Renewal rails, delivery and returns included",
    "Content refreshed ahead of campus and festival season",
    "Competitor tracking across Depop, Etsy, eBay, Poshmark and your own shop or studio site"
  ]
];

const paidLists: string[][] = [
  [
    "Offer construction by margin, stock depth and dead one-of-one stock and trend decay",
    "Sponsored or featured visibility where the platform offers it and your category is eligible",
    "Sets and attachments that raise basket value without cheapening the brand"
  ],
  [
    "Timing built around back to school and campus move-in, festival season, Halloween, holiday gifting, spring break and the trend cycles that ignore all of them",
    "Creative and copy prepared for each moment, not recycled",
    "Launch support separated from always-on trading"
  ],
  [
    "Discount depth modelled against commission or commercial terms, freight and fit and condition returns on pieces that cannot simply be exchanged for another size",
    "Budget split honestly across UO MRKT and Depop, Etsy, eBay, Poshmark and your own shop or studio site",
    "Promotion measured on net margin and repeat behaviour, not gross orders"
  ]
];

const healthLists: string[][] = [
  [
    "Ratings, complaints and service signals monitored with an escalation route",
    "Listing status — anything flagged, suppressed or out of step with authenticity and trademark rules, vintage and condition claims, US tax and seller documentation, and safety rules for jewellery and home goods",
    "Dispatch, tracking and delivery performance"
  ],
  [
    "Returns tracking with cause analysis: fit and condition returns on pieces that cannot simply be exchanged for another size",
    "Stock depth and dead one-of-one stock and trend decay monitored before they become write-offs",
    "Pricing watched against Depop, Poshmark, eBay vintage, Etsy and Urban Outfitters' own Urban Renewal rails"
  ],
  [
    "Compliance maintenance: authenticity and trademark rules, vintage and condition claims, US tax and seller documentation, and safety rules for jewellery and home goods",
    "Calendar awareness across back to school and campus move-in, festival season, Halloween, holiday gifting, spring break and the trend cycles that ignore all of them",
    "Operational reporting with an exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/etsy-hero.webp",
    "alt": "Clay-covered hands shaping a pot on a pottery wheel",
    "title": "Independent makers"
  },
  {
    "img": "/images/etsy-tile-variation.webp",
    "alt": "Hands holding a fanned book of colour swatches over a desk",
    "title": "Colour and aesthetic"
  },
  {
    "img": "/images/jwl-merchandising.webp",
    "alt": "A woman making jewellery at a workbench",
    "title": "Studio jewellery"
  },
  {
    "img": "/images/bty-socialproof.webp",
    "alt": "A woman applying eye makeup in front of a ring light",
    "title": "Creator presentation"
  },
  {
    "img": "/images/etsy-tile-process.webp",
    "alt": "Hands holding an unfired clay vase on a wheel",
    "title": "Small-run ceramics"
  },
  {
    "img": "/images/fsh-acquisition.webp",
    "alt": "A woman sitting on a living-room floor beside a camera on a tripod",
    "title": "Content and drops"
  },
  {
    "img": "/images/ebay-tile-swatches.webp",
    "alt": "Green, blue, purple and red swatch books fanned out",
    "title": "Fabric and colourways"
  },
  {
    "img": "/images/etsy-tile-detail.webp",
    "alt": "Hands shaping a small clay pot on a spinning wheel",
    "title": "Handmade detail"
  }
];

const creativeLists: string[][] = [
  [
    "On-body shots with the model's size and the piece's measurements",
    "Flaw, label and construction close-ups that prove the era",
    "Flat lays that show true colour, drape and wear",
    "Styled pairings that suggest the outfit, not just the item"
  ],
  [
    "Drop and lookbook creative for app and social",
    "Independent-label process shots: making, materials, studio",
    "Home objects at honest scale in a real room",
    "Short movement clips for dresses, denim and jackets"
  ]
];

const journeyLabels = [
  "Scroll and aesthetic",
  "The one piece",
  "Measurements check",
  "Buy it or lose it"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Price set against Depop, Poshmark, eBay vintage, Etsy and Urban Outfitters' own Urban Renewal rails",
      "Core lines beside seasonal and set offers in vintage clothing, reworked and upcycled pieces, independent labels, jewellery, accessories and home objects",
      "Promotion depth planned, never panicked"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Imagery that survives comparison in a curated vintage and independent marketplace",
      "Flat measurements, era and provenance where known, fabric, condition and every flaw, and how the piece fits a modern body in plain sight",
      "Honest availability, especially in peak"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Era, provenance and flaws stated exactly, with reproductions never dressed as vintage",
      "Fit, materials and limitations stated before purchase",
      "Delivery and returns promises you can actually keep"
    ]
  },
  {
    "title": "Retention",
    "items": [
      "Ranges young, trend-literate shoppers come back for, season after season",
      "Newness and replenishment timed to the calendar",
      "Loyalty built on fit and availability, not only discounts"
    ]
  }
];

const campaignTimeline = [
  "Source",
  "Curate & shoot",
  "Drop ready",
  "Drop live",
  "Peak",
  "Relist or retire"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "The Youth Culture Calendar",
    "items": [
      "Back to school and campus move-in, festival season, Halloween, holiday gifting, spring break and the trend cycles that ignore all of them",
      "Ranges built around each moment rather than one range stretched across the year",
      "Stock and carrier capacity planned against campus and festival season"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion Mechanics",
    "items": [
      "Offers with modelled net margin and dead one-of-one stock and trend decay in the numbers",
      "Markdown cadence by line, with an exit before the season turns",
      "Price monitoring against Depop, Poshmark, eBay vintage, Etsy and Urban Outfitters' own Urban Renewal rails during events"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Campaign Traffic",
    "items": [
      "Visibility scaled only where eligible and worthwhile",
      "Imagery and copy refreshed ahead of peak",
      "New lines introduced inside existing traffic, not after it"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Peak",
    "items": [
      "Net margin after terms, freight and fit and condition returns on pieces that cannot simply be exchanged for another size",
      "Repeat behaviour from event buyers",
      "Learnings fed into the next season while they are still true"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Point of view, stock coherence, authenticity, condition standards and listing cost per piece. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Aesthetics, eras and price points the customer is actually buying, plus one-of-one economics with commission and returns in them."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A drop calendar around campus, festivals and gifting, with channels given different jobs."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Measurements, condition data and photography raised to curation standard."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Drops timed and styled as events, not trickled in as admin."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Sell-through per drop reviewed piece by piece, then sourcing adjusted while the trend is still alive."
  }
];

const fitRows = [
  {
    "goal": "Become invitable",
    "fit": "A coherent shop and pitch a curation team can judge in minutes."
  },
  {
    "goal": "Price one-of-one stock",
    "fit": "Sourcing, repair, listing time and commission in every price."
  },
  {
    "goal": "Cut condition returns",
    "fit": "Measurements, flaws and era stated before purchase."
  },
  {
    "goal": "Run real drops",
    "fit": "Sourcing, shooting and release on a rhythm customers return for."
  },
  {
    "goal": "Authenticate the rail",
    "fit": "Labels, construction and records checked before listing."
  },
  {
    "goal": "Sell across apps safely",
    "fit": "One stock truth, so a single piece never sells twice."
  },
  {
    "goal": "Source ahead of trends",
    "fit": "Eras and silhouettes bought before the feed peaks."
  },
  {
    "goal": "Grow an independent label",
    "fit": "Small runs presented beside vintage without pretending to be it."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-basket-shopping",
    "title": "Curation-First Thinking",
    "body": "We start from taste and fit, then build the operations inside them."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About the Invitation",
    "body": "Acceptance is never guaranteed, and we will not pretend otherwise."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Catalogue Discipline",
    "body": "Measurements and flaws treated as the product, not fine print."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "We Protect Standing",
    "body": "Authenticity, dispatch and condition complaints watched closely."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Calendar Discipline",
    "body": "Campus and festival stock sourced while it is still findable."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "Sell-through per drop and per aesthetic, not vanity totals."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Net margin after sourcing, listing time, commission and returns."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "MRKT, Depop, Etsy and your own shop from one stock truth."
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
    "name": "Vintage jewellery and repair seller",
    "sub": "UO MRKT — vintage",
    "img": "/images/jwl-insight-cro.webp",
    "alt": "A jeweller soldering metal with a torch at a cluttered bench",
    "gallery": "Repair and provenance",
    "challenge": "Great pieces, vague eras, repairs mentioned only when asked.",
    "services": "Condition standards, measurements and photography.",
    "strategy": "Every piece measured, repaired honestly and dated from its marks and construction.",
    "result": "Fewer returns and a shop a curator could read at a glance.",
    "metrics": [
      {
        "value": "Fewer",
        "label": "Condition returns"
      },
      {
        "value": "Higher",
        "label": "Drop sell-through"
      },
      {
        "value": "Cleaner",
        "label": "Provenance"
      }
    ]
  },
  {
    "name": "Independent ceramics studio",
    "sub": "UO MRKT — home",
    "img": "/images/etsy-tile-lifestyle.webp",
    "alt": "Hands shaping a small clay cup on a pottery wheel in a studio",
    "gallery": "Small-run drops",
    "challenge": "Beautiful objects listed whenever the kiln finished.",
    "services": "Drop planning, styling and pricing.",
    "strategy": "Campus-timed drops, room-scale imagery and listing cost in the price.",
    "result": "Scarcity that looked deliberate instead of accidental.",
    "metrics": [
      {
        "value": "Faster",
        "label": "Sell-through"
      },
      {
        "value": "Healthier",
        "label": "Margin"
      },
      {
        "value": "Steadier",
        "label": "Drops"
      }
    ]
  },
  {
    "name": "Small-batch beauty label",
    "sub": "UO MRKT — independent",
    "img": "/images/bty-conversion.webp",
    "alt": "Skincare tube, dropper bottle, pink bottle and jade roller on a pale surface",
    "gallery": "Honest labelling",
    "challenge": "Small batches described so loosely buyers could not tell what was in them.",
    "services": "Copy, ingredient data and channel roles.",
    "strategy": "Ingredients, batch size and shelf life stated plainly, drop by drop.",
    "result": "Trust kept, and the work valued for what it is.",
    "metrics": [
      {
        "value": "Clearer",
        "label": "Expectations"
      },
      {
        "value": "Fewer",
        "label": "Returns"
      },
      {
        "value": "Stronger",
        "label": "Repeat"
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
    <div className="uom-card-head">
      <span className="uom-tile uom-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="uom-list-card">
      <div className="uom-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function UoMrktSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero uom-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">UO MRKT Seller Management</Pill>
              <h1>UO MRKT Seller Management for Vintage and Independent Sellers With a Point of View</h1>
              <p className="lead">UO MRKT is Urban Outfitters' invite-only marketplace for vintage and independent sellers — a curated rail inside a youth-culture store, where taste is the assortment and most pieces exist exactly once. The customer scrolls by aesthetic, checks measurements and knows a reproduction when she sees one. We help sellers become invitable, then run one-of-one stock with the discipline it demands.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row uom-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a UO MRKT audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="uom-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/can-ind-fashion.webp"
                  alt="Pink and purple patterned clothing on rails in a boutique with a staircase"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="uom-hero-stats">
                {heroStats.map((s) => (
                  <div className="uom-hero-stat" key={s.label}>
                    <span className="uom-hero-stat-icon">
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
      <section className="section uom-page">
        <div className="container">
          <div className="uom-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>UO MRKT seller challenges we solve</h2>
            <p className="lead">Most sellers who never get invited, or never sell through, have a coherence problem: a closet instead of a point of view, label sizes instead of measurements, flaws left for the buyer to find.</p>
          </div>
          <div className="uom-prob-grid">
            {problems.map((pr) => (
              <article className="uom-prob-card" key={pr.title}>
                <span className="uom-tile uom-tile-orange uom-tile-lg">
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
      <section className="section section-soft uom-page">
        <div className="container">
          <div className="uom-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our UO MRKT services</h2>
            <p className="lead">Eight services in the order a curation team will judge you: point of view and shop, condition and measurements, then drops, trends and sell-through.</p>
          </div>
          <div className="uom-services-grid">
            {services.map((sv) => (
              <article className="uom-service-card" key={sv.num}>
                <p className="uom-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="uom-closing">Selling on Depop, Etsy and eBay too? See <Link href="/platforms/">all platforms we support</Link> for the wider resale picture.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft uom-page">
        <div className="container">
          <div className="uom-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Invite-only marketplace management</h2>
            <p className="lead">Daily operations for single pieces — fast tracked dispatch, one stock truth across apps and returns that cannot be exchanged away.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="uom-closing">The same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, rebuilt for stock that exists once.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section uom-page">
        <div className="container">
          <div className="uom-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>One-of-one listings &amp; catalogue optimization</h2>
            <p className="lead">Flat measurements, era, fabric, condition and every flaw are the listing. With one unit, the description is the only size run you have.</p>
          </div>
          <div className="uom-ops-grid">
            {catalogCards.map((c) => (
              <article className="uom-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="uom-closing">On many vintage rails we review, the measurements are in the seller's head and the flaws are in the returns. Publishing both is the cheapest trust there is.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft uom-page">
        <div className="container">
          <div className="uom-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>UO MRKT discovery &amp; aesthetic visibility</h2>
            <p className="lead">Discovery is aesthetic, era, silhouette and the scroll. Keywords matter, but in the customer's language, not a wholesaler's.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="uom-closing">Aesthetic discovery and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  uom-page">
        <div className="container">
          <div className="uom-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Drops, features &amp; paid growth</h2>
            <p className="lead">Visibility is drops, features and timing where offered. Discounting one-of-one stock is usually an admission the sourcing was late.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="uom-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page, used sparingly where taste is the media.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft uom-page">
        <div className="container">
          <div className="uom-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; styling creative</h2>
            <p className="lead">A single piece gets one chance to be understood. On-body, honest, flaw-included imagery is what sells it. Eight asset types below.</p>
          </div>
          <div className="uom-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="uom-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="uom-bullets-card">
            <div className="uom-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="uom-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section uom-page uom-navy">
        <div className="container">
          <div className="uom-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; basket performance optimization</h2>
            <p className="lead">You do not control checkout or the feed, so conversion is upstream: measurements that settle fit, provenance that settles trust and scarcity that is real.</p>
          </div>
          <div className="uom-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="uom-journey-item">
                <h4 className="uom-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right uom-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="uom-conv-grid">
            {conversionCards.map((c) => (
              <article className="uom-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list uom-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="uom-closing uom-closing-navy">A piece measured honestly sells once and stays sold. Fit certainty quietly out-earns a lower price on stock you cannot replace.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  uom-page">
        <div className="container">
          <div className="uom-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Operations, authenticity &amp; seller performance</h2>
            <p className="lead">The monitoring layer. Authenticity, condition complaints, dispatch speed and drop sell-through decide whether curation keeps you.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section uom-page">
        <div className="container">
          <div className="uom-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campus, festivals &amp; trend peaks</h2>
            <p className="lead">Campus move-in, festival season, Halloween, holiday gifting and trend cycles that respect none of them — sourced ahead, dropped on purpose.</p>
          </div>
          <div className="uom-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="uom-timeline-item">
                <h4 className="uom-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right uom-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="uom-ops-grid">
            {campaignCards.map((c) => (
              <article className="uom-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="uom-closing">Festival and campus seasons are won by sourcing months earlier, not by listing faster in the week itself.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft uom-page">
        <div className="container">
          <div className="uom-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our UO MRKT growth process</h2>
            <p className="lead">Six steps, with curation deliberately first. Photographing five hundred incoherent pieces is money in the wrong order.</p>
          </div>
          <div className="uom-steps-grid">
            {steps.map((st) => (
              <article className="uom-step-card" key={st.num}>
                <p className="uom-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="uom-closing">Listing more incoherent stock harder only makes the shop harder to invite. Curation comes first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section uom-page">
        <div className="container">
          <div className="uom-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>UO MRKT services by business goal</h2>
            <p className="lead">Start from the outcome: an invitable shop, a drop that sells through, or returns that stop eating the rail.</p>
          </div>
          <div className="uom-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`uom-compare-row${i % 2 === 1 ? " uom-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft uom-page">
        <div className="container">
          <div className="uom-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for UO MRKT</h2>
            <p className="lead">Eight reasons you can check. Ask us which pieces we would take out of your shop before a curator sees it, and why.</p>
          </div>
          <div className="uom-why-grid">
            {whyUs.map((w) => (
              <article className="uom-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section uom-page">
        <div className="container">
          <div className="uom-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>UO MRKT results &amp; case studies</h2>
            <p className="lead">Three illustrative engagement patterns for vintage jewellery, ceramics and small-batch beauty — directional outcomes only, never a guaranteed invitation or sales. Full write-ups on the case studies page.</p>
          </div>
          <div className="uom-case-grid">
            {cases.map((c) => (
              <article className="uom-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="uom-case-sub">{c.sub}</p>
                <Image className="uom-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="uom-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="uom-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="uom-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="uom-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="uom-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="uom-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="uom-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row uom-case-btns">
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
      <section className="section uom-page">
        <div className="container">
          <div className="uom-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>UO MRKT FAQs</h2>
            <p className="lead">Eight questions that come up in most UO MRKT conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section uom-page final-cta-blue uom-cta">
        <div className="container">
          <h2>Become the seller a curator would invite</h2>
          <p className="lead">Book a UO MRKT audit. We will review point of view, stock coherence, authenticity and condition standards and one-of-one economics, and tell you how invitable the shop is, what to fix first and where the long tail belongs — whether or not you hire us.</p>
          <div className="btn-row uom-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a UO MRKT audit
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

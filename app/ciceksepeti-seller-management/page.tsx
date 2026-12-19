import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "ÇiçekSepeti Seller Management Agency | Türkiye Flowers & Gifts",
  description: "ÇiçekSepeti seller management in Türkiye: Turkish occasion listings, florist and gift catalogue, same-day local delivery discipline, peak planning and margin control.",
  alternates: { canonical: "https://dazzlecommerce.com/ciceksepeti-seller-management/" },
  openGraph: { images: ogDefaultImages, type: "article", locale: "en_US", url: "https://dazzlecommerce.com/ciceksepeti-seller-management/", siteName: "Dazzle Commerce", title: "ÇiçekSepeti Seller Management Agency | Türkiye Flowers & Gifts", description: "ÇiçekSepeti seller management in Türkiye: Turkish occasion listings, florist and gift catalogue, same-day local delivery discipline, peak planning and margin control." },
  twitter: { card: "summary_large_image", title: "ÇiçekSepeti Seller Management Agency | Türkiye Flowers & Gifts", description: "ÇiçekSepeti seller management in Türkiye: Turkish occasion listings, florist and gift catalogue, same-day local delivery discipline, peak planning and margin control." },
  other: { "twitter:label1": "Time to read", "twitter:data1": "Less than a minute" },
};

const faqs: Faq[] = [
  {
    "q": "Can a foreign brand sell on ÇiçekSepeti?",
    "a": "Not realistically for flowers. Expect a Turkish-registered business, Turkish tax and invoicing arrangements, Turkish-language service and local fulfilment. Non-perishable gift brands still need a local setup or partner; we check your position against current seller requirements before you invest."
  },
  {
    "q": "What sells here beyond flowers?",
    "a": "Arrangements and plants sit alongside cakes, chocolates, jewellery, personalised gifts, hampers and corporate gifting. The common thread is an occasion and a recipient, so catalogue structure should follow occasions rather than warehouse categories."
  },
  {
    "q": "How does delivery work?",
    "a": "Locally, and that is the point. Same-day or timed delivery depends on your florists, stock location and courier coverage by district, with cut-off times buyers rely on. Promising coverage you do not have is the fastest way to complaints and poor ratings."
  },
  {
    "q": "How do ÇiçekSepeti fees work?",
    "a": "Plan around category-dependent commission under your seller terms, plus stems and materials, preparation labour, courier costs, campaign contributions and wastage. We model net margin per arrangement on your actual terms — peak stem prices included — before any range is committed."
  },
  {
    "q": "Why are peak days so decisive?",
    "a": "Valentine's Day, Mother's Day and New Year concentrate demand into hours, while stem prices and courier scarcity rise at the same time. Capacity, supply contracts and honest cut-offs decide profit more than advertising does."
  },
  {
    "q": "What about substitutions and freshness?",
    "a": "State the policy plainly in Turkish: what happens if a flower is unavailable, what freshness means, and how complaints are resolved. Buyers forgive a clear substitution; they do not forgive a silent one."
  },
  {
    "q": "Who owns the store and catalogue?",
    "a": "You do, always. The seller account, catalogue, ratings and trading history sit with your business. We operate with the access you grant, and documentation stays with you."
  },
  {
    "q": "Can you run ÇiçekSepeti alongside Trendyol and Hepsiburada?",
    "a": "Yes, for suitable non-perishable ranges, with pricing and stock planned so channels do not undercut each other. Fresh flowers usually stay where local delivery is the model."
  }
];
const heroStats = [
  {
    "icon": "fa-solid fa-gift",
    "value": "Occasions",
    "label": "Birthdays to Mother's Day"
  },
  {
    "icon": "fa-solid fa-truck-fast",
    "value": "Same-day",
    "label": "Where local coverage allows"
  },
  {
    "icon": "fa-solid fa-language",
    "value": "Turkish",
    "label": "Listings and customer care"
  },
  {
    "icon": "fa-solid fa-leaf",
    "value": "Perishable",
    "label": "Freshness is the product"
  }
];
const heroChecks = [
  "Honest model first: expect a Turkish business, tax registration and local fulfilment — flowers cannot be dropshipped from abroad, and coverage is only as wide as your florists or couriers",
  "Listings written in Turkish by occasion and recipient, with stem counts, sizes, card messages and delivery cut-offs unmistakably clear",
  "Peak planning for Valentine's Day, Mother's Day and New Year, when stem prices, courier capacity and complaints all spike together"
];
type ProblemCard = { icon: string; title: string; body: string };
const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "Selling from abroad",
    "body": "Expecting to serve Turkish occasions without a local entity, florists or couriers. Perishables do not work that way."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "Tax and entity gaps",
    "body": "Turkish company, tax number, e-invoicing or category documents missing when the platform asks."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Titles nobody searches",
    "body": "Supplier codes instead of Turkish occasion, recipient and flower terms buyers type in a hurry."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Photos that overpromise",
    "body": "Close-ups that make a small arrangement look grand, then a disappointed recipient and a refund."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Delivery promises you cannot keep",
    "body": "Same-day zones and cut-offs copied from a competitor, not matched to real courier coverage."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Discount dependence",
    "body": "Orders only on campaign days because everyday occasions were never merchandised."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Peak day chaos",
    "body": "Valentine's Day arriving with no stem contract, no extra florists and no courier slots."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Wastage eating margin",
    "body": "Unsold stems and remakes unplanned in pricing, so a record peak still loses money."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Slow answers, ruined occasions",
    "body": "A where-is-it message answered after the birthday dinner has already started."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Hero lines unavailable",
    "body": "Red roses out of stock in February while slow arrangements tie up the cold room."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "No occasion view",
    "body": "No idea which occasions, districts or arrangements actually make money."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Add-ons unattached",
    "body": "Vases, chocolates, cards and cakes never offered with the flowers."
  }
];
type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };
const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "ÇiçekSepeti Account Management",
    "body": "Store, delivery zones, cut-offs and the weekly occasion rhythm once you are live.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Listing & Catalog Management",
    "body": "Turkish occasion listings with stem counts, sizes, add-ons and delivery promises completed properly."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "ÇiçekSepeti SEO & Discovery",
    "body": "Keyword research for how Türkiye searches by occasion, recipient and flower.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Occasion Campaigns & Promotions",
    "body": "Valentine's, Mother's Day and corporate campaigns, modelled against stem costs and capacity.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Peak Season Management",
    "body": "Peak days planned with stems, florists and couriers secured in advance."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Photography & Creative",
    "body": "True-scale arrangement photography that sets an honest expectation.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Conversion & Basket Optimization",
    "body": "Add-on attachment, size ladders and delivery clarity that complete the gesture.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Channel Expansion",
    "body": "Sell-through, wastage and complaints by occasion, plus a route across Turkish channels.",
    "href": "/ecommerce-marketing/"
  }
];
type OpsCard = { icon: string; title: string; items: string[] };
const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Keyword research in Turkish, from how gift-givers in Türkiye actually search",
      "Competitor range and price analysis across flowers, gifts, cakes and personalised products",
      "Category, attribute and eligibility requirement mapping"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Turkish titles by occasion, flower and recipient, not supplier codes",
      "Stem counts, dimensions, vase included or not, and substitution policy stated",
      "Delivery area, same-day cut-off and card-message options up front",
      "Copy for an anxious gift-giver who will never see the product"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalogue Structure",
    "items": [
      "Catalogue organised by occasion first, product second",
      "Variants for size and stem count the way buyers actually choose",
      "Personalised lines separated, with realistic production times",
      "Seasonal collections retired and rebuilt rather than left to rot"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Performance tracking by arrangement, variant and price band",
      "Complaint and refund analysis feeding listing fixes",
      "Seasonal refresh, markdown and re-presentation cycle",
      "Continuous updates on a documented weekly cycle"
    ]
  }
];
const operationsLists: string[][] = [
  [
    "Account management — store, delivery zones and cut-off times",
    "Catalogue maintenance and seasonal refreshes included",
    "Pricing and competitor monitoring across ÇiçekSepeti, Trendyol, Hepsiburada and local florists"
  ],
  [
    "Customer communication in Turkish, inside platform response standards",
    "Operational monitoring — order acceptance, preparation, courier handover and delivery",
    "Freshness and late-delivery complaints handled fast, with root causes logged"
  ],
  [
    "Occasion campaigns and platform promotions maintenance and eligibility checks",
    "Performance reporting on sell-through, costs and net margin",
    "Ongoing optimization queued weekly and prioritised by revenue impact"
  ]
];
const organicLists: string[][] = [
  [
    "Keyword research in Turkish, including local synonyms and spellings",
    "Titles with occasion, flower type and recipient terms up front",
    "Attribute completeness, which feeds search filters"
  ],
  [
    "Category placement and variant structure done properly",
    "Imagery quality as a click-through factor in results grids",
    "Ratings, delivery punctuality and freshness complaints as standing visibility inputs"
  ],
  [
    "Price position against comparable Turkish offers, delivery included where it applies",
    "Seasonal content refreshed ahead of Valentine's Day and Mother's Day",
    "Competitor tracking across the channels your buyers compare"
  ]
];
const paidLists: string[][] = [
  [
    "Occasion campaigns and platform promotions constructed by margin and stock position",
    "Sponsored or featured visibility where the platform offers it, tested by category",
    "Add-ons that lift the gesture — vase, chocolates, balloon, card and cake"
  ],
  [
    "Campaign timing built around Valentine's Day, Mother's Day, Teachers' Day and New Year",
    "Local-language creative and copy for every event",
    "Launch support separated from evergreen trading activity"
  ],
  [
    "Spend modelled against commission, stem and material costs, courier fees and peak wastage",
    "Channel-level budget split so one platform never starves the rest",
    "Promotion measured against net margin and qualified demand, not clicks alone"
  ]
];
const healthLists: string[][] = [
  [
    "Ratings, delivery punctuality and freshness complaints and customer-message monitoring",
    "Listing status — rejected, flagged, expired or non-compliant items",
    "Order acceptance, preparation, courier handover and delivery tracking"
  ],
  [
    "Refund, remake and complaint tracking by arrangement and courier",
    "Stock, availability and sell-through monitoring by line and season",
    "Pricing monitoring across ÇiçekSepeti, Trendyol, Hepsiburada and local florists"
  ],
  [
    "Turkish tax, invoicing and consumer-law and data maintenance",
    "Peak and seasonal calendar awareness",
    "Operational reporting with an exception list, not a data dump"
  ]
];
type CreativeTile = { img: string; alt: string; title: string };
const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/fdb-freshness.webp",
    "alt": "Fresh produce and ingredients prepared with care",
    "title": "Freshness presentation"
  },
  {
    "img": "/images/jwl-merchandising.webp",
    "alt": "Jewellery merchandised as a gift range",
    "title": "Jewellery gifts"
  },
  {
    "img": "/images/bty-merchandising.webp",
    "alt": "Beauty products arranged as a giftable range",
    "title": "Beauty gift sets"
  },
  {
    "img": "/images/etsy-tile-lifestyle.webp",
    "alt": "A handmade product shown in a home setting",
    "title": "Personalised gifts"
  },
  {
    "img": "/images/fur-merchandising.webp",
    "alt": "Home products styled in a living space",
    "title": "Home and living gifts"
  },
  {
    "img": "/images/fdb-hero.webp",
    "alt": "Food and drink products ready for gifting",
    "title": "Cakes and hampers"
  },
  {
    "img": "/images/etsy-tile-detail.webp",
    "alt": "Close detail of a crafted gift product",
    "title": "Detail and craftsmanship"
  },
  {
    "img": "/images/bty-hero.webp",
    "alt": "Beauty bottles and jars on shelves",
    "title": "Self-care occasions"
  }
];
const creativeLists: string[][] = [
  [
    "Arrangements photographed at true scale, in hand and on a table",
    "Stem-count and size graphics that prevent disappointment",
    "What arrives, including vase, wrap and card",
    "Freshness and care notes the recipient actually needs"
  ],
  [
    "Valentine's and Mother's Day campaign creative in Turkish",
    "Colour-accurate flowers under honest light",
    "Personalised products shown with real examples",
    "Short clips of arrangements being made and delivered"
  ]
];
const journeyLabels = [
  "Occasion",
  "Recipient",
  "Delivery slot",
  "Thank-you message"
];
type ConversionCard = { title: string; items: string[] };
const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Price against comparable Turkish offers, total cost included",
      "Good, better and best arrangements so the buyer can trade up with confidence",
      "Promotion depth planned, not panicked"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Imagery that survives grid comparison on a phone",
      "Real scale in hand or on a table, never a misleading close-up",
      "Availability kept honest, especially in peak"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Ratings earned on punctuality and freshness, not marketing",
      "Substitution policy explained before checkout",
      "A human answer in Turkish when an occasion is at stake"
    ]
  },
  {
    "title": "Retention",
    "items": [
      "Birthdays and anniversaries buyers return for every year",
      "Corporate gifting for staff, clients and openings",
      "Card and add-on habits that raise every order"
    ]
  }
];
const campaignTimeline = [
  "Plan",
  "Stem supply",
  "Catalogue ready",
  "Campaign launch",
  "Peak day",
  "Post-peak"
];
const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Turkish Occasion Calendar",
    "items": [
      "Valentine's day, mother's day, teachers' day and new year planned well ahead",
      "Ranges built around romantic, family and corporate gifting",
      "Stem supply, florist labour and courier slots booked before prices jump"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion Mechanics",
    "items": [
      "Offer construction with modelled net margin",
      "Markdown cadence by line, not blanket cuts",
      "Price monitoring across competing channels during events"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Campaign Traffic",
    "items": [
      "Visibility scaled for event windows",
      "Imagery and title refresh ahead of peak",
      "New lines introduced inside event traffic, not after it"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Peak",
    "items": [
      "Net margin after commission, stem and material costs, courier fees and peak wastage",
      "Buyer quality and repeat behaviour from event traffic",
      "Learnings written into the next peak plan"
    ]
  }
];
type Step = { num: string; title: string; body: string };
const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Turkish entity and tax readiness, delivery coverage, occasion catalogue, imagery, pricing, freshness complaints and peak capacity. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Turkish keyword research, competitor analysis, plus a margin model with commission, stem and material costs, courier fees and peak wastage in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan around Valentine's Day, Mother's Day, Teachers' Day and New Year, with named owners and target metrics."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Fix delivery zones, cut-offs, imagery and occasion structure before spending on visibility."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Occasion campaigns and platform promotions and visibility timed to demand, scaled only where the margin holds."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Punctuality, freshness and complaints monitored weekly, then scaling — more districts, corporate gifting, or adjacent Turkish channels."
  }
];
const fitRows = [
  {
    "goal": "Launch properly in Türkiye",
    "fit": "Entity, tax, delivery-zone and catalogue readiness before you apply."
  },
  {
    "goal": "Fix listings that do not convert",
    "fit": "Occasion structure, true-scale imagery, stem counts and cut-off clarity."
  },
  {
    "goal": "Be found for occasions",
    "fit": "Turkish SEO by occasion and recipient, plus category placement."
  },
  {
    "goal": "Raise everyday orders",
    "fit": "Birthdays, new baby, get-well and corporate ranges beyond the big peaks."
  },
  {
    "goal": "Win Mother's Day",
    "fit": "Stem, staff and courier planning with honest capacity limits."
  },
  {
    "goal": "Protect ratings",
    "fit": "Punctual delivery, freshness discipline and fast Turkish customer care."
  },
  {
    "goal": "Cut wastage",
    "fit": "Demand-led stem buying, size ladders and end-of-peak offers."
  },
  {
    "goal": "Grow corporate gifting",
    "fit": "Staff, client and opening ranges with invoicing buyers expect."
  }
];
const whyUs = [
  {
    "icon": "fa-solid fa-store",
    "title": "Occasion-First Thinking",
    "body": "Buyers arrive with a person and a deadline, not a product code. We build the catalogue that way."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About Local",
    "body": "Flowers need Turkish florists and couriers. We say so before you spend anything."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Catalogue Discipline",
    "body": "Stem counts, sizes and cut-offs treated as conversion work, not admin."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "We Protect Ratings",
    "body": "Punctuality, freshness and remakes monitored weekly, by district."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Turkish Calendar Discipline",
    "body": "Valentine's, Mother's Day, Teachers' Day and holidays planned well ahead."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "Wastage, complaints and occasion mix drive decisions."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Net margin after commission, stems, couriers and wastage — less flattering, more useful."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "ÇiçekSepeti alongside Trendyol and Hepsiburada where the range suits."
  }
];
type CaseStudy = { name: string; href?: string; sub: string; img: string; alt: string; gallery: string; challenge: string; services: string; strategy: string; result: string; metrics: { value: string; label: string }[] };
const cases: CaseStudy[] = [
  {
    "name": "Istanbul Florist Group",
    "sub": "ÇiçekSepeti — flowers, illustrative",
    "img": "/images/jwl-hero.webp",
    "alt": "Jewellery and gifts presented for an occasion",
    "gallery": "Occasion catalogue rebuild",
    "challenge": "Beautiful arrangements, misleading photos: no stem counts, vague cut-offs and refunds after every peak.",
    "services": "Catalogue, imagery and delivery zones.",
    "strategy": "Rebuild by occasion with true-scale photography, honest zones and capacity limits per district.",
    "result": "Fewer freshness and size complaints, steadier everyday orders.",
    "metrics": [
      {
        "value": "Fewer",
        "label": "Refunds"
      },
      {
        "value": "Higher",
        "label": "Punctuality"
      },
      {
        "value": "Steadier",
        "label": "Everyday sales"
      }
    ]
  },
  {
    "name": "Anatolia Gift Studio",
    "sub": "ÇiçekSepeti — personalised gifts, illustrative",
    "img": "/images/etsy-hero.webp",
    "alt": "Handmade and personalised products in a studio",
    "gallery": "Personalised range edit",
    "challenge": "Personalised lines promised at flower speed, so production missed the occasion.",
    "services": "Range operations and campaigns.",
    "strategy": "Separate production times, real examples in imagery, and corporate gifting ranges.",
    "result": "Fewer missed occasions and larger corporate orders.",
    "metrics": [
      {
        "value": "Fewer",
        "label": "Late orders"
      },
      {
        "value": "Larger",
        "label": "Corporate orders"
      },
      {
        "value": "Higher",
        "label": "Margin"
      }
    ]
  },
  {
    "name": "Bosphorus Hampers",
    "sub": "ÇiçekSepeti — cakes and hampers, illustrative",
    "img": "/images/fdb-subscription.webp",
    "alt": "Food products packed for regular delivery",
    "gallery": "Peak hamper creative",
    "challenge": "Sales only at New Year, with add-ons unattached and hero hampers unavailable in peak.",
    "services": "Merchandising, availability and promotions.",
    "strategy": "Add-on attachment, occasion ranges all year, and peak stock planned a quarter out.",
    "result": "Steadier year-round sales and larger baskets.",
    "metrics": [
      {
        "value": "Larger",
        "label": "Basket size"
      },
      {
        "value": "Steadier",
        "label": "Year-round mix"
      },
      {
        "value": "Higher",
        "label": "Peak availability"
      }
    ]
  }
];

function CheckList({ items }: { items: string[] }) {
  return (<ul className="check-list check-list-blue">{items.map((item) => (<li key={item}>{item}</li>))}</ul>);
}
function CardHead({ icon, title, href }: { icon: string; title: string; href?: string }) {
  return (<div className="cic-card-head"><span className="cic-tile cic-tile-blue"><i className={icon} aria-hidden="true" /></span><h3>{href ? <Link href={href}>{title}</Link> : title}</h3></div>);
}
function ListCard({ lists }: { lists: string[][] }) {
  return (<div className="cic-list-card"><div className="cic-list-grid">{lists.map((items, i) => (<CheckList key={i} items={items} />))}</div></div>);
}
function Head({ icon, pill, title, lead, dark }: { icon: string; pill: string; title: string; lead: string; dark?: boolean }) {
  return (<div className="cic-head">{dark ? <Pill icon={icon} center tone="dark">{pill}</Pill> : <Pill icon={icon} center>{pill}</Pill>}<h2>{title}</h2><p className="lead">{lead}</p></div>);
}

export default function CiceksepetiSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero cic-page"><div className="container"><div className="hero-grid">
        <div>
          <Pill icon="fa-solid fa-store">ÇiçekSepeti Seller Management</Pill>
          <h1>ÇiçekSepeti Seller Management for Florists and Gift Brands in Türkiye</h1>
          <p className="lead">ÇiçekSepeti is where Türkiye sends feelings: flowers, arrangements, cakes, chocolates, jewellery and personalised gifts bought for a birthday, an apology, a new baby or Mother's Day — often hours before they must arrive. That makes it unlike a general marketplace. The buyer is not the recipient, the product may wilt, and a late delivery is a ruined occasion, not a delayed parcel. We run Turkish-language occasion catalogues built around freshness, local delivery promises and the calendar.</p>
          <ul className="check-list">{heroChecks.map((c) => (<li key={c}>{c}</li>))}</ul>
          <div className="btn-row cic-hero-btns">
            <Link className="btn" href="/ecommerce-audit/"><i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a ÇiçekSepeti audit</Link>
            <Link className="btn btn-outline" href="/pricing/">See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" /></Link>
          </div>
        </div>
        <div className="cic-hero-imgcol">
          <div className="hero-img"><Image src="/images/jwl-gifting.webp" alt="A gift being prepared and wrapped for a special occasion" width={1920} height={1280} priority /></div>
          <div className="cic-hero-stats">{heroStats.map((s) => (<div className="cic-hero-stat" key={s.label}><span className="cic-hero-stat-icon"><i className={s.icon} aria-hidden="true" /></span><div><strong>{s.value}</strong><span>{s.label}</span></div></div>))}</div>
        </div>
      </div></div></section>

      {/* 2. The Problem */}
      <section className="section cic-page"><div className="container">
        <Head icon="fa-solid fa-triangle-exclamation" pill="The Problem" title="ÇiçekSepeti seller challenges we solve" lead="ÇiçekSepeti rewards sellers who deliver the right feeling at the right hour. Most struggling stores have a coverage, freshness or occasion problem long before price is the issue." />
        <div className="cic-prob-grid">{problems.map((pr) => (<article className="cic-prob-card" key={pr.title}><span className="cic-tile cic-tile-orange cic-tile-lg"><i className={pr.icon} aria-hidden="true" /></span><div><h3>{pr.title}</h3><p>{pr.body}</p></div></article>))}</div>
      </div></section>

      {/* 3. What We Do — Services */}
      <section className="section section-soft cic-page"><div className="container">
        <Head icon="fa-solid fa-layer-group" pill="What We Do" title="Our ÇiçekSepeti services" lead="Eight services covering the whole Turkish gifting operation. Local delivery, perishable stock and peak capacity gate everything else, so that is where the work starts." />
        <div className="cic-services-grid">{services.map((sv) => (<article className="cic-service-card" key={sv.num}><p className="cic-service-num">{sv.num}</p><CardHead icon={sv.icon} title={sv.title} href={sv.href} /><p>{sv.body}</p></article>))}</div>
        <p className="cic-closing">Selling gifts elsewhere in Türkiye too? See <Link href="/platforms/">all platforms we support</Link> for the wider picture.</p>
      </div></section>

      {/* 4. Operations */}
      <section className="section section-soft cic-page"><div className="container">
        <Head icon="fa-solid fa-globe" pill="Operations" title="Marketplace account & store management" lead="The daily operational work. Accepting orders you can truly deliver, and handing them to a courier on time, are the two things that make or break a store." />
        <ListCard lists={operationsLists} />
        <p className="cic-closing">Same operating discipline as our <Link href="/ecommerce-management/">eCommerce management</Link> service, adapted to ÇiçekSepeti rather than copied onto it.</p>
      </div></section>

      {/* 5. Catalog */}
      <section className="section cic-page"><div className="container">
        <Head icon="fa-solid fa-box-open" pill="Catalog" title="Product listings & catalog optimization" lead="Buyers shop by occasion and recipient, in a hurry, for someone else. A catalogue organised like a wholesaler price list loses them in seconds." />
        <div className="cic-ops-grid">{catalogCards.map((c) => (<article className="cic-ops-card" key={c.title}><CardHead icon={c.icon} title={c.title} /><CheckList items={c.items} /></article>))}</div>
        <p className="cic-closing">The most common complaint we find is simple: the arrangement looked smaller than the photo. True-scale imagery and stem counts fix conversion and refunds at once.</p>
      </div></section>

      {/* 6. Organic */}
      <section className="section section-soft cic-page"><div className="container">
        <Head icon="fa-solid fa-magnifying-glass" pill="Organic" title="ÇiçekSepeti search & organic visibility" lead="Discovery mixes occasion browsing, Turkish search, delivery location and ratings. A listing that cannot deliver to that district today is invisible where it matters." />
        <ListCard lists={organicLists} />
        <p className="cic-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
      </div></section>

      {/* 7. Paid */}
      <section className="section cic-page"><div className="container">
        <Head icon="fa-solid fa-bullseye" pill="Paid" title="ÇiçekSepeti advertising & paid growth" lead="Paid and promotional levers centre on occasion campaigns and platform visibility where offered. Being ready before Valentine's Day matters more than bidding harder on the day." />
        <ListCard lists={paidLists} />
        <p className="cic-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
      </div></section>

      {/* 8. Creative */}
      <section className="section section-soft cic-page"><div className="container">
        <Head icon="fa-solid fa-camera" pill="Creative" title="Product content & marketplace creative" lead="The buyer never touches the product, so the photograph is the promise. Eight asset types below, in the order they usually matter." />
        <div className="cic-tiles-grid">{creativeTiles.map((t) => (<div className="cic-tile-card" key={t.title}><Image src={t.img} alt={t.alt} width={1920} height={1280} /><h4>{t.title}</h4></div>))}</div>
        <div className="cic-bullets-card"><div className="cic-bullets-grid">{creativeLists.map((items, i) => (<CheckList key={i} items={items} />))}</div></div>
        <p className="cic-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
      </div></section>

      {/* 9. Conversion — navy */}
      <section className="section cic-page cic-navy"><div className="container">
        <Head dark icon="fa-solid fa-arrow-trend-up" pill="Conversion" title="Conversion & marketplace performance optimization" lead="You do not control checkout, so optimization means everything upstream — and here delivery certainty, true scale and trust do most of the selling." />
        <div className="cic-journey" aria-label="Customer journey">{journeyLabels.map((label, i) => (<span key={label} className="cic-journey-item"><h4 className="cic-journey-chip">{label}</h4>{i < journeyLabels.length - 1 ? (<i className="fa-solid fa-arrow-right cic-journey-arrow" aria-hidden="true" />) : null}</span>))}</div>
        <div className="cic-conv-grid">{conversionCards.map((c) => (<article className="cic-conv-card" key={c.title}><h3>{c.title}</h3><ul className="check-list cic-check-navy">{c.items.map((item) => (<li key={item}>{item}</li>))}</ul></article>))}</div>
        <p className="cic-closing cic-closing-navy">Discounting roses on 13 February buys orders you may not be able to deliver. Capacity you can honour is worth more than volume you cannot.</p>
      </div></section>

      {/* 10. Health */}
      <section className="section cic-page"><div className="container">
        <Head icon="fa-solid fa-shield-halved" pill="Health" title="Marketplace operations & seller performance" lead="The monitoring layer. Late deliveries, freshness complaints and remakes affect ratings and repeat gifting directly." />
        <ListCard lists={healthLists} />
      </div></section>

      {/* 11. Campaigns */}
      <section className="section cic-page"><div className="container">
        <Head icon="fa-solid fa-compass" pill="Campaigns" title="Campaigns, promotions & regional peaks" lead="A handful of days can decide the year: Valentine's Day, Mother's Day, Teachers' Day, New Year and religious holidays. Stems, staff and couriers must be planned around them." />
        <div className="cic-timeline" aria-label="Campaign timeline">{campaignTimeline.map((label, i) => (<span key={label} className="cic-timeline-item"><h4 className="cic-timeline-chip">{label}</h4>{i < campaignTimeline.length - 1 ? (<i className="fa-solid fa-arrow-right cic-timeline-arrow" aria-hidden="true" />) : null}</span>))}</div>
        <div className="cic-ops-grid">{campaignCards.map((c) => (<article className="cic-ops-card" key={c.title}><CardHead icon={c.icon} title={c.title} /><CheckList items={c.items} /></article>))}</div>
        <p className="cic-closing">Peak is won weeks earlier, on stem contracts and courier slots. Treating Mother's Day as a busy Sunday is the expensive mistake.</p>
      </div></section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft cic-page"><div className="container">
        <Head icon="fa-solid fa-diagram-project" pill="How It Works" title="Our ÇiçekSepeti growth process" lead="Six steps. Coverage, freshness and occasion structure sit at the front, because promotion cannot rescue a wilted arrangement delivered late." />
        <div className="cic-steps-grid">{steps.map((st) => (<article className="cic-step-card" key={st.num}><p className="cic-step-num">{st.num}</p><h3>{st.title}</h3><p>{st.body}</p></article>))}</div>
        <p className="cic-closing">Promoting a thin catalogue harder is the most common wasted effort here. The foundations come first.</p>
      </div></section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section cic-page"><div className="container">
        <Head icon="fa-solid fa-map-location-dot" pill="Fit" title="ÇiçekSepeti services by business goal" lead="Start from the outcome you need this quarter. Most sellers need two of these, not eight." />
        <div className="cic-compare-head"><h4>Business goal</h4><h4>How we help</h4></div>
        {fitRows.map((r, i) => (<div className={`cic-compare-row${i % 2 === 1 ? " cic-compare-row-alt" : ""}`} key={r.goal}><h4>{r.goal}</h4><p>{r.fit}</p></div>))}
      </div></section>

      {/* 14. Why Us */}
      <section className="section section-soft cic-page"><div className="container">
        <Head icon="fa-solid fa-award" pill="Why Us" title="Why choose us for ÇiçekSepeti" lead="Eight reasons you can check rather than take on trust. Ask us for evidence on any of them." />
        <div className="cic-why-grid">{whyUs.map((w) => (<article className="cic-why-card" key={w.title}><CardHead icon={w.icon} title={w.title} /><p>{w.body}</p></article>))}</div>
      </div></section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section cic-page"><div className="container">
        <Head icon="fa-solid fa-chart-line" pill="Proof" title="ÇiçekSepeti results & case studies" lead="Three illustrative Turkish gifting scenarios showing the baseline, the work and the direction of outcome. Full write-ups on the case studies page." />
        <div className="cic-case-grid">{cases.map((c) => (
          <article className="cic-case-card" key={c.name}>
            <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
            <p className="cic-case-sub">{c.sub}</p>
            <Image className="cic-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
            <h4 className="cic-case-gallery">{c.gallery}</h4>
            <div><p className="cic-case-label">CHALLENGE</p><p>{c.challenge}</p></div>
            <div><p className="cic-case-label">SERVICES</p><p>{c.services}</p></div>
            <div><p className="cic-case-label">STRATEGY</p><p>{c.strategy}</p></div>
            <div><p className="cic-case-label">RESULT</p><p>{c.result}</p></div>
            <div className="cic-case-metrics">{c.metrics.map((m) => (<div className="cic-metric" key={m.label}><strong>{m.value}</strong><span>{m.label}</span></div>))}</div>
          </article>))}</div>
        <div className="btn-row cic-case-btns">
          <Link className="btn" href="/case-studies/">Read the full case studies</Link>
          <Link className="btn btn-outline" href="/portfolio/">See the portfolio <i className="fa-solid fa-arrow-right" aria-hidden="true" /></Link>
        </div>
      </div></section>

      {/* 16. FAQs */}
      <section className="section cic-page"><div className="container">
        <div className="cic-head"><Pill icon="fa-solid fa-circle-question" center>FAQs</Pill><h2>ÇiçekSepeti FAQs</h2><p className="lead">Eight questions that come up in most ÇiçekSepeti conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p></div>
        <FaqAccordion faqs={faqs} rotateIcon />
      </div></section>

      {/* 17. Final CTA */}
      <section className="section cic-page final-cta-blue cic-cta"><div className="container">
        <h2>Find out what your store could do on ÇiçekSepeti</h2>
        <p className="lead">Book a ÇiçekSepeti audit. We will review Turkish readiness, delivery coverage, occasion catalogue, imagery, pricing, freshness complaints and peak capacity, and tell you which two things to fix first — whether or not you hire us.</p>
        <div className="btn-row cic-cta-btns">
          <Link className="btn btn-light" href="/ecommerce-audit/"><i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a ÇiçekSepeti audit</Link>
          <Link className="btn" href="/pricing/" style={{ background: "transparent", borderColor: "#fff" }}>See pricing and packages <i className="fa-solid fa-arrow-right" aria-hidden="true" /></Link>
        </div>
      </div></section>
    </>
  );
}

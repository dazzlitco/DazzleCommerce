import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Pazarama Seller Management Agency | Türkiye Marketplace Growth",
  description: "Pazarama seller management in Türkiye: Turkish listings, İş Bankası ecosystem shoppers, category fit, instalment-led pricing, cargo discipline and campaign planning.",
  alternates: { canonical: "https://dazzlecommerce.com/pazarama-seller-management/" },
  openGraph: { images: ogDefaultImages, type: "article", locale: "en_US", url: "https://dazzlecommerce.com/pazarama-seller-management/", siteName: "Dazzle Commerce", title: "Pazarama Seller Management Agency | Türkiye Marketplace Growth", description: "Pazarama seller management in Türkiye: Turkish listings, İş Bankası ecosystem shoppers, category fit, instalment-led pricing, cargo discipline and campaign planning." },
  twitter: { card: "summary_large_image", title: "Pazarama Seller Management Agency | Türkiye Marketplace Growth", description: "Pazarama seller management in Türkiye: Turkish listings, İş Bankası ecosystem shoppers, category fit, instalment-led pricing, cargo discipline and campaign planning." },
  other: { "twitter:label1": "Time to read", "twitter:data1": "Less than a minute" },
};

const faqs: Faq[] = [
  {
    "q": "What is Pazarama, exactly?",
    "a": "The e-commerce marketplace of Türkiye İş Bankası, selling across electronics, home, fashion, beauty, mother-and-baby and more, with bank, card and loyalty campaigns woven into shopping. It is a focused challenger, not the largest Turkish marketplace, and we plan it as such."
  },
  {
    "q": "Can a foreign brand sell on Pazarama?",
    "a": "Expect a Turkish-registered business or a local partner, Turkish tax and e-invoicing, Turkish-language service and local cargo. Requirements are set by the platform and can change, so we check current seller criteria before you invest."
  },
  {
    "q": "Which categories fit best?",
    "a": "Trust- and instalment-led purchases tend to suit a bank-backed shelf: electronics, appliances, home, beauty and mother-and-baby among them. We test your category against real demand and competition rather than assuming every line belongs here."
  },
  {
    "q": "How do Pazarama fees work?",
    "a": "Plan around category-dependent commission under your seller terms, plus cargo, returns and any campaign contributions. We model net margin per product in lira on your actual terms before a range is committed."
  },
  {
    "q": "Why do instalments and points matter?",
    "a": "Turkish shoppers routinely compare the instalment, card campaign and points, not only the cash price. Pricing and presentation should make that total picture competitive and clear."
  },
  {
    "q": "Who fulfils orders?",
    "a": "Generally you do, dispatching through cargo within platform standards, with tracking and returns handled under Turkish consumer rules. Cargo speed feeds seller score, so it is a growth lever, not back-office detail."
  },
  {
    "q": "Who owns the store and catalogue?",
    "a": "You do, always. The seller account, catalogue, score and trading history sit with your business. We operate with the access you grant, and documentation stays with you."
  },
  {
    "q": "Can you run Pazarama alongside Trendyol and Hepsiburada?",
    "a": "Yes. One catalogue and stock pool can serve several Turkish channels, with lira pricing and campaigns planned so channels do not undercut each other."
  }
];
const heroStats = [
  {
    "icon": "fa-solid fa-building-columns",
    "value": "İş Bankası",
    "label": "Bank-backed marketplace"
  },
  {
    "icon": "fa-solid fa-credit-card",
    "value": "Instalments",
    "label": "Card-led buying habits"
  },
  {
    "icon": "fa-solid fa-language",
    "value": "Turkish",
    "label": "Listings and service"
  },
  {
    "icon": "fa-solid fa-truck",
    "value": "Cargo",
    "label": "Seller dispatch discipline"
  }
];
const heroChecks = [
  "Honest model first: expect a Turkish entity, tax registration and e-invoicing, and accept that Pazarama is a focused challenger — category fit decides whether it beats another hour on a giant",
  "Turkish listings priced for instalments, card campaigns and points, with cargo times and returns kept unmistakably clear",
  "Margin modelled in lira after commission, cargo, returns and campaign contributions, because inflation punishes stale price lists"
];
type ProblemCard = { icon: string; title: string; body: string };
const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "No category-fit case",
    "body": "Copying the whole Trendyol catalogue across, including lines this audience never buys here."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "Entity and tax gaps",
    "body": "Turkish company, tax, e-invoicing or brand documents missing when asked."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Translated titles",
    "body": "Machine-translated listings instead of the Turkish terms shoppers actually type."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Imagery below the bar",
    "body": "Thin supplier packshots on a shelf shoppers chose for trust."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Cargo confusion",
    "body": "Dispatch and delivery times vague, then a seller score that shows it."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Campaign dependence",
    "body": "Sales only when a card campaign runs, because full-price listings never earned visibility."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "November missed",
    "body": "The biggest month arriving with no stock, content or price plan."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Returns eating margin",
    "body": "Fashion and home returns unplanned in lira pricing and process."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Slow Turkish care",
    "body": "Questions answered late or in English, damaging score and conversion."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Stale lira pricing",
    "body": "Price lists untouched through inflation, campaigns and exchange-rate moves."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "No sell-through view",
    "body": "Seasonal stock never marked down, cash stuck after Bayram or school term."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Accessories unattached",
    "body": "Cases, filters, refills and warranties never merchandised with the main product."
  }
];
type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };
const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Pazarama Account Management",
    "body": "Store, seller score and the weekly trading rhythm once you are live.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Listing & Catalog Management",
    "body": "Turkish titles, attributes, imagery and cargo information completed to retail standard."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Pazarama SEO & Discovery",
    "body": "Keyword research for how Türkiye searches inside a bank-backed marketplace.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Campaigns & Card Promotions",
    "body": "Platform, bank and card campaigns, modelled against net margin in lira.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Peak Season Management",
    "body": "November, Bayram and back-to-school planned with stock and cargo ready."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Photography & Creative",
    "body": "Retail-grade imagery that earns a trust-led shelf.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Conversion & Basket Optimization",
    "body": "Instalment clarity, accessory attachment and availability that complete baskets.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Channel Expansion",
    "body": "Sell-through by line and season, plus a route across Turkish channels.",
    "href": "/ecommerce-marketing/"
  }
];
type OpsCard = { icon: string; title: string; items: string[] };
const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Keyword research in Turkish, from how shoppers in Türkiye actually search",
      "Competitor range and price analysis across electronics, home, fashion, beauty and mother-and-baby",
      "Category, attribute and eligibility requirement mapping"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Turkish titles with brand, model and key specification clear",
      "Full dimensions, warranty, service network and compatibility detail",
      "Cargo time, instalment context and returns explained up front",
      "Copy for bank customers who value trust over marketplace chaos"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalogue Structure",
    "items": [
      "Variants grouped the way Turkish shoppers filter — size, colour, capacity",
      "Category placement matched to where Pazarama demand actually sits",
      "Imagery and attribute standards for side-by-side comparison",
      "Core lines separated from campaign heroes and slow stock"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Performance tracking by line, variant and price band",
      "Returns-reason analysis feeding listing fixes",
      "Seasonal refresh, markdown and re-presentation cycle",
      "Continuous updates on a documented weekly cycle"
    ]
  }
];
const operationsLists: string[][] = [
  [
    "Account management — store, brands and seller score",
    "Catalogue maintenance and seasonal refreshes included",
    "Pricing and competitor monitoring across Pazarama, Trendyol, Hepsiburada, n11 and Amazon Türkiye"
  ],
  [
    "Customer communication in Turkish, inside platform response standards",
    "Operational monitoring — dispatch, cargo tracking, delivery and seller score",
    "Returns and warranty cases handled inside Turkish consumer rules"
  ],
  [
    "Bank, card and platform campaigns maintenance and eligibility checks",
    "Performance reporting on sell-through, costs and net margin",
    "Ongoing optimization queued weekly and prioritised by revenue impact"
  ]
];
const organicLists: string[][] = [
  [
    "Keyword research in Turkish, including local synonyms and spellings",
    "Titles with brand, product and specification terms up front",
    "Attribute completeness, which feeds search filters"
  ],
  [
    "Category placement and variant structure done properly",
    "Imagery quality as a click-through factor in results grids",
    "Seller score, cargo speed and reviews as standing visibility inputs"
  ],
  [
    "Price position against comparable Turkish offers, delivery included where it applies",
    "Seasonal content refreshed ahead of November and Bayram",
    "Competitor tracking across the channels your buyers compare"
  ]
];
const paidLists: string[][] = [
  [
    "Bank, card and platform campaigns constructed by margin and stock position",
    "Sponsored or featured visibility where the platform offers it, tested by category",
    "Bundles and instalment-friendly price points that complete the purchase"
  ],
  [
    "Campaign timing built around November campaigns, New Year, Ramadan and Bayram, and back to school",
    "Local-language creative and copy for every event",
    "Launch support separated from evergreen trading activity"
  ],
  [
    "Spend modelled against commission, cargo, returns and campaign contributions",
    "Channel-level budget split so one platform never starves the rest",
    "Promotion measured against net margin and qualified demand, not clicks alone"
  ]
];
const healthLists: string[][] = [
  [
    "Seller score, cargo speed and reviews and customer-message monitoring",
    "Listing status — rejected, flagged, expired or non-compliant items",
    "Dispatch, cargo tracking, delivery and seller score tracking"
  ],
  [
    "Returns tracking with cause analysis by product",
    "Stock, availability and sell-through monitoring by line and season",
    "Pricing monitoring across Pazarama, Trendyol, Hepsiburada, n11 and Amazon Türkiye"
  ],
  [
    "Turkish tax, e-invoicing, warranty and consumer-law and data maintenance",
    "Peak and seasonal calendar awareness",
    "Operational reporting with an exception list, not a data dump"
  ]
];
type CreativeTile = { img: string; alt: string; title: string };
const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/uk-ind-electronics.webp",
    "alt": "Headphones and speakers displayed on shelving",
    "title": "Electronics range"
  },
  {
    "img": "/images/uk-ind-home.webp",
    "alt": "A bright living room with sofa and shelving",
    "title": "Home and living"
  },
  {
    "img": "/images/uk-ind-beauty.webp",
    "alt": "Skincare bottles and jars on bathroom shelves",
    "title": "Beauty presentation"
  },
  {
    "img": "/images/uk-ind-fashion.webp",
    "alt": "Rails of clothing in a bright fashion studio",
    "title": "Fashion range"
  },
  {
    "img": "/images/uk-ind-sports.webp",
    "alt": "People training with resistance bands in a gym",
    "title": "Sports and fitness"
  },
  {
    "img": "/images/uk-ind-health.webp",
    "alt": "Supplement bottles with coloured labels on a shelf",
    "title": "Health and wellness"
  },
  {
    "img": "/images/uk-ind-jewelry.webp",
    "alt": "Jewellery presented for an online catalogue",
    "title": "Jewellery and accessories"
  },
  {
    "img": "/images/uk-journey-deliver.webp",
    "alt": "A courier handing a parcel to a customer",
    "title": "Cargo clarity"
  }
];
const creativeLists: string[][] = [
  [
    "Retail-grade hero imagery, not supplier packshots",
    "Dimension and capacity graphics that prevent returns",
    "What is in the box and warranty visuals",
    "Lifestyle context for home and fashion lines"
  ],
  [
    "Colour-accurate imagery across every variant",
    "November and Bayram campaign creative in Turkish",
    "Brand presentation worthy of a bank-backed shelf",
    "Short product clips for feature-led electronics"
  ]
];
const journeyLabels = [
  "Bank app",
  "Discovery",
  "Instalment check",
  "Repeat purchase"
];
type ConversionCard = { title: string; items: string[] };
const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Price against comparable Turkish offers, total cost included",
      "Instalment and points context made visible beside the cash price",
      "Promotion depth planned, not panicked"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Imagery that survives grid comparison on a phone",
      "Specification, warranty and size clarity",
      "Availability kept honest, especially in peak"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Seller score and responsive Turkish customer care",
      "Cargo promise stated before purchase, then kept",
      "Warranty and service information buyers can verify"
    ]
  },
  {
    "title": "Retention",
    "items": [
      "Bank and card campaigns shoppers return for",
      "Consumables and accessories replenishment",
      "Seasonal ranges tied to Bayram and school terms"
    ]
  }
];
const campaignTimeline = [
  "Plan",
  "Category fit",
  "Catalogue ready",
  "Campaign launch",
  "November peak",
  "Post-peak"
];
const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Turkish Retail Calendar",
    "items": [
      "November campaigns, new year, ramadan and bayram, and back to school planned well ahead",
      "Ranges built around instalment-led electronics, home and gifting",
      "Stock and cargo capacity planned against November demand"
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
      "Net margin after commission, cargo, returns and campaign contributions",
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
    "body": "Turkish entity and tax readiness, category fit, catalogue quality, lira pricing, imagery, cargo and returns. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Turkish keyword research, competitor analysis, plus a margin model with commission, cargo, returns and campaign contributions in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan around November campaigns, New Year, Ramadan and Bayram, and back to school, with named owners and target metrics."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Fix catalogue, imagery and cargo promises before joining campaigns."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Bank, card and platform campaigns and visibility timed to demand, scaled only where the margin holds."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Seller score, cargo and returns monitored weekly, then scaling — more categories, or adjacent Turkish channels."
  }
];
const fitRows = [
  {
    "goal": "Test a challenger channel",
    "fit": "Category-fit case and a focused range, not a copied catalogue."
  },
  {
    "goal": "Fix listings that do not convert",
    "fit": "Turkish attributes, imagery, variants and cargo clarity."
  },
  {
    "goal": "Improve discovery",
    "fit": "Pazarama SEO plus category placement and seller score."
  },
  {
    "goal": "Win instalment-led sales",
    "fit": "Pricing and presentation built around card campaigns and points."
  },
  {
    "goal": "Win November",
    "fit": "Stock, content, cargo and campaign planning well ahead."
  },
  {
    "goal": "Protect seller score",
    "fit": "Dispatch discipline, fast Turkish care and returns handled cleanly."
  },
  {
    "goal": "Stop margin leaking",
    "fit": "Lira repricing cadence through inflation and campaign season."
  },
  {
    "goal": "Expand across Türkiye",
    "fit": "Multi-channel strategy across Pazarama, Trendyol and Hepsiburada."
  }
];
const whyUs = [
  {
    "icon": "fa-solid fa-store",
    "title": "Bank-Audience Focus",
    "body": "Shoppers arrive with trust, cards and points. We build listings for that behaviour."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About Scale",
    "body": "A challenger marketplace, planned category by category — we will tell you if yours does not fit."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Catalogue Discipline",
    "body": "Turkish product data treated as conversion work, not admin."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "We Protect Seller Score",
    "body": "Dispatch, cargo and returns monitored weekly."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Turkish Calendar Discipline",
    "body": "November, Bayram and back to school planned well ahead."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "Sell-through, returns reasons and stock age drive decisions."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Net margin in lira after commission, cargo and returns."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "Pazarama alongside Trendyol, Hepsiburada and n11, in harmony."
  }
];
type CaseStudy = { name: string; href?: string; sub: string; img: string; alt: string; gallery: string; challenge: string; services: string; strategy: string; result: string; metrics: { value: string; label: string }[] };
const cases: CaseStudy[] = [
  {
    "name": "Anadolu Home",
    "sub": "Pazarama — home and living, illustrative",
    "img": "/images/fur-hero.webp",
    "alt": "A calm living room with a light sofa and shelving",
    "gallery": "Catalogue rebuild",
    "challenge": "A copied catalogue with translated titles, no dimensions and vague cargo times.",
    "services": "Catalogue, imagery and peak planning.",
    "strategy": "Rebuild in Turkish around categories this audience buys, with cargo clarity and November stock.",
    "result": "Better conversion and fewer returns on core lines.",
    "metrics": [
      {
        "value": "Higher",
        "label": "Conversion"
      },
      {
        "value": "Fewer",
        "label": "Returns"
      },
      {
        "value": "Steadier",
        "label": "Full-price sales"
      }
    ]
  },
  {
    "name": "Marmara Beauty",
    "sub": "Pazarama — beauty, illustrative",
    "img": "/images/bty-hero.webp",
    "alt": "Beauty tubes, pumps and dropper bottles on shelves",
    "gallery": "Seasonal range edit",
    "challenge": "Slow variants tying up cash and Bayram gifting missed every year.",
    "services": "Range operations, campaigns and analytics.",
    "strategy": "Variant-level markdowns, gifting ranges planned ahead, bundles on aged stock.",
    "result": "Aged stock cleared faster, margin per season improved.",
    "metrics": [
      {
        "value": "Lower",
        "label": "Stock age"
      },
      {
        "value": "Higher",
        "label": "Margin/season"
      },
      {
        "value": "More",
        "label": "Repeat buyers"
      }
    ]
  },
  {
    "name": "Volt Istanbul",
    "sub": "Pazarama — electronics, illustrative",
    "img": "/images/elc-hero.webp",
    "alt": "Headphones, speakers and small audio devices on shelves",
    "gallery": "Campaign creative",
    "challenge": "Sales only on card campaigns, accessories unattached, hero lines gone in November.",
    "services": "Merchandising, availability and campaigns.",
    "strategy": "Accessory attachment, instalment-led price points and November availability planning.",
    "result": "Steadier full-price sales and larger baskets.",
    "metrics": [
      {
        "value": "Larger",
        "label": "Basket size"
      },
      {
        "value": "Steadier",
        "label": "Full-price mix"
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
  return (<div className="paz-card-head"><span className="paz-tile paz-tile-blue"><i className={icon} aria-hidden="true" /></span><h3>{href ? <Link href={href}>{title}</Link> : title}</h3></div>);
}
function ListCard({ lists }: { lists: string[][] }) {
  return (<div className="paz-list-card"><div className="paz-list-grid">{lists.map((items, i) => (<CheckList key={i} items={items} />))}</div></div>);
}
function Head({ icon, pill, title, lead, dark }: { icon: string; pill: string; title: string; lead: string; dark?: boolean }) {
  return (<div className="paz-head">{dark ? <Pill icon={icon} center tone="dark">{pill}</Pill> : <Pill icon={icon} center>{pill}</Pill>}<h2>{title}</h2><p className="lead">{lead}</p></div>);
}

export default function PazaramaSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero paz-page"><div className="container"><div className="hero-grid">
        <div>
          <Pill icon="fa-solid fa-store">Pazarama Seller Management</Pill>
          <h1>Pazarama Seller Management for Brands Selling in Türkiye</h1>
          <p className="lead">Pazarama is the marketplace of Türkiye İş Bankası, which gives it a different shopper from the giant generalist platforms: bank customers, cardholders and loyalty members who arrive with trust, instalments and points already in mind. It is smaller than Trendyol or Hepsiburada, and that is precisely the opportunity — less noise in the right categories, if your Turkish catalogue, pricing and cargo performance deserve the shelf. We build that case honestly, category by category.</p>
          <ul className="check-list">{heroChecks.map((c) => (<li key={c}>{c}</li>))}</ul>
          <div className="btn-row paz-hero-btns">
            <Link className="btn" href="/ecommerce-audit/"><i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Pazarama audit</Link>
            <Link className="btn btn-outline" href="/pricing/">See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" /></Link>
          </div>
        </div>
        <div className="paz-hero-imgcol">
          <div className="hero-img"><Image src="/images/uk-hero.webp" alt="Workers in a tall warehouse aisle stacked with boxed merchandise" width={1920} height={1280} priority /></div>
          <div className="paz-hero-stats">{heroStats.map((s) => (<div className="paz-hero-stat" key={s.label}><span className="paz-hero-stat-icon"><i className={s.icon} aria-hidden="true" /></span><div><strong>{s.value}</strong><span>{s.label}</span></div></div>))}</div>
        </div>
      </div></div></section>

      {/* 2. The Problem */}
      <section className="section paz-page"><div className="container">
        <Head icon="fa-solid fa-triangle-exclamation" pill="The Problem" title="Pazarama seller challenges we solve" lead="Pazarama rewards trustworthy sellers in categories its bank audience actually buys. Most stalled stores copied a giant-marketplace catalogue and never asked whether the category fits." />
        <div className="paz-prob-grid">{problems.map((pr) => (<article className="paz-prob-card" key={pr.title}><span className="paz-tile paz-tile-orange paz-tile-lg"><i className={pr.icon} aria-hidden="true" /></span><div><h3>{pr.title}</h3><p>{pr.body}</p></div></article>))}</div>
      </div></section>

      {/* 3. What We Do — Services */}
      <section className="section section-soft paz-page"><div className="container">
        <Head icon="fa-solid fa-layer-group" pill="What We Do" title="Our Pazarama services" lead="Eight services covering the whole Turkish operation. Category fit, lira pricing and cargo capability gate everything else, so that is where the work starts." />
        <div className="paz-services-grid">{services.map((sv) => (<article className="paz-service-card" key={sv.num}><p className="paz-service-num">{sv.num}</p><CardHead icon={sv.icon} title={sv.title} href={sv.href} /><p>{sv.body}</p></article>))}</div>
        <p className="paz-closing">Selling elsewhere in Türkiye too? See <Link href="/platforms/">all platforms we support</Link> for the wider picture.</p>
      </div></section>

      {/* 4. Operations */}
      <section className="section section-soft paz-page"><div className="container">
        <Head icon="fa-solid fa-globe" pill="Operations" title="Marketplace account & store management" lead="The daily operational work. Dispatch speed and a healthy seller score are the two things that most often hold a store back." />
        <ListCard lists={operationsLists} />
        <p className="paz-closing">Same operating discipline as our <Link href="/ecommerce-management/">eCommerce management</Link> service, adapted to Pazarama rather than copied onto it.</p>
      </div></section>

      {/* 5. Catalog */}
      <section className="section paz-page"><div className="container">
        <Head icon="fa-solid fa-box-open" pill="Catalog" title="Product listings & catalog optimization" lead="A smaller, trust-led marketplace judges listings harder. Thin attributes and translated titles look exactly like what its shoppers came here to avoid." />
        <div className="paz-ops-grid">{catalogCards.map((c) => (<article className="paz-ops-card" key={c.title}><CardHead icon={c.icon} title={c.title} /><CheckList items={c.items} /></article>))}</div>
        <p className="paz-closing">The fastest win we usually find is pricing: lira price lists left untouched through inflation and campaign season, quietly destroying margin or competitiveness.</p>
      </div></section>

      {/* 6. Organic */}
      <section className="section section-soft paz-page"><div className="container">
        <Head icon="fa-solid fa-magnifying-glass" pill="Organic" title="Pazarama search & organic visibility" lead="Discovery mixes Turkish search, category browsing, bank and card campaigns and seller score. Keywords alone address one of four." />
        <ListCard lists={organicLists} />
        <p className="paz-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
      </div></section>

      {/* 7. Paid */}
      <section className="section paz-page"><div className="container">
        <Head icon="fa-solid fa-bullseye" pill="Paid" title="Pazarama advertising & paid growth" lead="Promotional levers centre on platform, bank and card campaigns and featured visibility where offered. Timing them to November and Bayram matters more than spend." />
        <ListCard lists={paidLists} />
        <p className="paz-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
      </div></section>

      {/* 8. Creative */}
      <section className="section section-soft paz-page"><div className="container">
        <Head icon="fa-solid fa-camera" pill="Creative" title="Product content & marketplace creative" lead="Presentation is the storefront when trust is the reason shoppers chose this platform. Eight asset types below, in the order they usually matter." />
        <div className="paz-tiles-grid">{creativeTiles.map((t) => (<div className="paz-tile-card" key={t.title}><Image src={t.img} alt={t.alt} width={1920} height={1280} /><h4>{t.title}</h4></div>))}</div>
        <div className="paz-bullets-card"><div className="paz-bullets-grid">{creativeLists.map((items, i) => (<CheckList key={i} items={items} />))}</div></div>
        <p className="paz-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
      </div></section>

      {/* 9. Conversion — navy */}
      <section className="section paz-page paz-navy"><div className="container">
        <Head dark icon="fa-solid fa-arrow-trend-up" pill="Conversion" title="Conversion & marketplace performance optimization" lead="You do not control checkout, so optimization means everything upstream — and here instalments, cargo clarity and seller score do much of the selling." />
        <div className="paz-journey" aria-label="Customer journey">{journeyLabels.map((label, i) => (<span key={label} className="paz-journey-item"><h4 className="paz-journey-chip">{label}</h4>{i < journeyLabels.length - 1 ? (<i className="fa-solid fa-arrow-right paz-journey-arrow" aria-hidden="true" />) : null}</span>))}</div>
        <div className="paz-conv-grid">{conversionCards.map((c) => (<article className="paz-conv-card" key={c.title}><h3>{c.title}</h3><ul className="check-list paz-check-navy">{c.items.map((item) => (<li key={item}>{item}</li>))}</ul></article>))}</div>
        <p className="paz-closing paz-closing-navy">A store that only trades on card campaigns trains shoppers to wait. Full-price visibility in the right category is often worth more than deeper discounts.</p>
      </div></section>

      {/* 10. Health */}
      <section className="section paz-page"><div className="container">
        <Head icon="fa-solid fa-shield-halved" pill="Health" title="Marketplace operations & seller performance" lead="The monitoring layer. Seller score, cargo performance and returns outcomes affect buyer trust and standing directly." />
        <ListCard lists={healthLists} />
      </div></section>

      {/* 11. Campaigns */}
      <section className="section paz-page"><div className="container">
        <Head icon="fa-solid fa-compass" pill="Campaigns" title="Campaigns, promotions & regional peaks" lead="The Turkish calendar concentrates around November campaigns, New Year, Ramadan and Bayram, and back to school. Stock, lira pricing and cargo capacity must be planned around them." />
        <div className="paz-timeline" aria-label="Campaign timeline">{campaignTimeline.map((label, i) => (<span key={label} className="paz-timeline-item"><h4 className="paz-timeline-chip">{label}</h4>{i < campaignTimeline.length - 1 ? (<i className="fa-solid fa-arrow-right paz-timeline-arrow" aria-hidden="true" />) : null}</span>))}</div>
        <div className="paz-ops-grid">{campaignCards.map((c) => (<article className="paz-ops-card" key={c.title}><CardHead icon={c.icon} title={c.title} /><CheckList items={c.items} /></article>))}</div>
        <p className="paz-closing">November is won on catalogue, stock and price discipline, not last-minute cuts. Treating it as a normal month is the common mistake.</p>
      </div></section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft paz-page"><div className="container">
        <Head icon="fa-solid fa-diagram-project" pill="How It Works" title="Our Pazarama growth process" lead="Six steps. Category fit and catalogue quality sit at the front, because a challenger marketplace only pays when the category is right." />
        <div className="paz-steps-grid">{steps.map((st) => (<article className="paz-step-card" key={st.num}><p className="paz-step-num">{st.num}</p><h3>{st.title}</h3><p>{st.body}</p></article>))}</div>
        <p className="paz-closing">Promoting a thin catalogue harder is the most common wasted effort here. The foundations come first.</p>
      </div></section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section paz-page"><div className="container">
        <Head icon="fa-solid fa-map-location-dot" pill="Fit" title="Pazarama services by business goal" lead="Start from the outcome you need this quarter. Most sellers need two of these, not eight." />
        <div className="paz-compare-head"><h4>Business goal</h4><h4>How we help</h4></div>
        {fitRows.map((r, i) => (<div className={`paz-compare-row${i % 2 === 1 ? " paz-compare-row-alt" : ""}`} key={r.goal}><h4>{r.goal}</h4><p>{r.fit}</p></div>))}
      </div></section>

      {/* 14. Why Us */}
      <section className="section section-soft paz-page"><div className="container">
        <Head icon="fa-solid fa-award" pill="Why Us" title="Why choose us for Pazarama" lead="Eight reasons you can check rather than take on trust. Ask us for evidence on any of them." />
        <div className="paz-why-grid">{whyUs.map((w) => (<article className="paz-why-card" key={w.title}><CardHead icon={w.icon} title={w.title} /><p>{w.body}</p></article>))}</div>
      </div></section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section paz-page"><div className="container">
        <Head icon="fa-solid fa-chart-line" pill="Proof" title="Pazarama results & case studies" lead="Three illustrative Turkish brand scenarios showing the baseline, the work and the direction of outcome. Full write-ups on the case studies page." />
        <div className="paz-case-grid">{cases.map((c) => (
          <article className="paz-case-card" key={c.name}>
            <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
            <p className="paz-case-sub">{c.sub}</p>
            <Image className="paz-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
            <h4 className="paz-case-gallery">{c.gallery}</h4>
            <div><p className="paz-case-label">CHALLENGE</p><p>{c.challenge}</p></div>
            <div><p className="paz-case-label">SERVICES</p><p>{c.services}</p></div>
            <div><p className="paz-case-label">STRATEGY</p><p>{c.strategy}</p></div>
            <div><p className="paz-case-label">RESULT</p><p>{c.result}</p></div>
            <div className="paz-case-metrics">{c.metrics.map((m) => (<div className="paz-metric" key={m.label}><strong>{m.value}</strong><span>{m.label}</span></div>))}</div>
          </article>))}</div>
        <div className="btn-row paz-case-btns">
          <Link className="btn" href="/case-studies/">Read the full case studies</Link>
          <Link className="btn btn-outline" href="/portfolio/">See the portfolio <i className="fa-solid fa-arrow-right" aria-hidden="true" /></Link>
        </div>
      </div></section>

      {/* 16. FAQs */}
      <section className="section paz-page"><div className="container">
        <div className="paz-head"><Pill icon="fa-solid fa-circle-question" center>FAQs</Pill><h2>Pazarama FAQs</h2><p className="lead">Eight questions that come up in most Pazarama conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p></div>
        <FaqAccordion faqs={faqs} rotateIcon />
      </div></section>

      {/* 17. Final CTA */}
      <section className="section paz-page final-cta-blue paz-cta"><div className="container">
        <h2>Find out what your brand could do on Pazarama</h2>
        <p className="lead">Book a Pazarama audit. We will review Turkish readiness, category fit, catalogue quality, lira pricing, imagery, cargo and returns, and tell you which two things to fix first — whether or not you hire us.</p>
        <div className="btn-row paz-cta-btns">
          <Link className="btn btn-light" href="/ecommerce-audit/"><i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Pazarama audit</Link>
          <Link className="btn" href="/pricing/" style={{ background: "transparent", borderColor: "#fff" }}>See pricing and packages <i className="fa-solid fa-arrow-right" aria-hidden="true" /></Link>
        </div>
      </div></section>
    </>
  );
}

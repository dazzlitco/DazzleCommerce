import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Vipshop Seller Management Agency | China Brand Flash-Sale Growth",
  description: "Vipshop (VIP.com) seller management for fashion and lifestyle brands in China: invite-led brand onboarding readiness, flash-sale merchandising, Chinese content, authenticity and returns.",
  alternates: { canonical: "https://dazzlecommerce.com/vipshop-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/vipshop-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Vipshop Seller Management Agency | China Brand Flash-Sale Growth",
    description: "Vipshop (VIP.com) seller management for fashion and lifestyle brands in China: invite-led brand onboarding readiness, flash-sale merchandising, Chinese content, authenticity and returns.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Vipshop Seller Management Agency | China Brand Flash-Sale Growth",
    description: "Vipshop (VIP.com) seller management for fashion and lifestyle brands in China: invite-led brand onboarding readiness, flash-sale merchandising, Chinese content, authenticity and returns.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Can anyone start selling on Vipshop?",
    "a": "No. Vipshop is brand- and invite-led, and brand acceptance, category access and assortment fit sit with Vipshop. A China entity or an approved cross-border route, brand authorisation and Chinese-language operations are typically part of the conversation. We prepare the case so you present credibly, but we cannot guarantee acceptance or a start date."
  },
  {
    "q": "How do Vipshop fees and terms work?",
    "a": "Terms depend on the brand agreement and category, and commission, fulfilment, campaign and returns costs vary. We model net margin per product at the planned discount depth before any drop is committed, rather than quoting generic rates."
  },
  {
    "q": "What categories fit Vipshop best?",
    "a": "Branded lines that match flash-sale shopping — fashion, footwear, beauty, accessories, home and lifestyle among them — with authenticity evidence and stock depth for timed drops. If your range does not fit, we will tell you before you spend on onboarding."
  },
  {
    "q": "Do we need Chinese-language content and support?",
    "a": "Yes, in practice. Titles, sizing, campaign creative and customer care need to work in Chinese for shoppers comparing brands at speed. We build localisation into the catalogue and drop workflow from the start."
  },
  {
    "q": "Why are our products visible but not selling?",
    "a": "Usually localisation and trust detail: English sizing, thin material information, or discounting without brand presentation. Flash-sale shoppers compare quickly, and listings that withhold detail get skipped."
  },
  {
    "q": "What about cross-border rules into China?",
    "a": "Cross-border e-commerce into China carries customs, tax, labelling and category restrictions that change over time, and some categories require domestic registration. We map the route for your range before applying rather than discovering gaps mid-process, and we will say plainly if a domestic entity is the realistic path."
  },
  {
    "q": "Who owns the Vipshop account and catalogue?",
    "a": "You do, always. The account, catalogue, ratings and trading history sit with your business. We operate as your partner with the access you grant, and documentation stays with you if the relationship ends."
  },
  {
    "q": "Can you run Vipshop alongside Tmall Global and our own store?",
    "a": "Yes. One catalogue and stock pool can serve several China channels, with pricing and discount depth planned so channels do not undercut each other. See our Tmall Global and platforms pages for the wider picture."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-envelope-open-text",
    "value": "Invite-led",
    "label": "Brand onboarding"
  },
  {
    "icon": "fa-solid fa-bolt",
    "value": "Flash sale",
    "label": "Timed brand drops"
  },
  {
    "icon": "fa-solid fa-language",
    "value": "Chinese",
    "label": "Local-language content"
  },
  {
    "icon": "fa-solid fa-shield-halved",
    "value": "Authentic",
    "label": "Brand-trust buying"
  }
];

const heroChecks = [
  "Honest model first: Vipshop works with invited and approved brands — we build the brand, authenticity and assortment case, and Vipshop decides who is accepted",
  "Chinese-language titles, sizing and campaign creative written for flash-sale shoppers comparing brands at speed",
  "Discount depth modelled after commissions, fulfilment and returns, so a sell-out drop is also a profitable one"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "No invitation strategy",
    "body": "Approaching Vipshop without a brand, assortment or China-entity case."
  },
  {
    "icon": "fa-solid fa-certificate",
    "title": "Authenticity gaps",
    "body": "Brand authorisation and sourcing evidence missing or incomplete."
  },
  {
    "icon": "fa-solid fa-language",
    "title": "Content not localised",
    "body": "English titles and sizing that Chinese shoppers cannot search or trust."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Titles buyers cannot search",
    "body": "Brand jargon instead of the product and category terms shoppers type."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Imagery below brand bar",
    "body": "Flat packshots beside campaign-grade brand presentation."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Discounting without a floor",
    "body": "Deeper cuts every drop because full-price brand value was never built."
  },
  {
    "icon": "fa-solid fa-clock",
    "title": "Drop timing missed",
    "body": "Flash-sale windows arriving with stock, content or pricing unready."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "China peaks missed",
    "body": "618, Double 11 and seasonal wardrobe changeovers with no plan."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Returns eating margin",
    "body": "Size and fit returns unplanned in discount pricing."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Slow customer care",
    "body": "Sizing and authenticity questions answered late during live drops."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Hero sizes sold out early",
    "body": "Popular sizes gone in hours while slow variants remain."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "No sell-through view",
    "body": "Drop results never analysed, so the next assortment repeats mistakes."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Vipshop Account Management",
    "body": "Brand onboarding case, assortment planning and the drop calendar once approved.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Listing & Catalog Management",
    "body": "Chinese titles, sizes, materials and brand attributes completed properly."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Vipshop SEO & Discovery",
    "body": "Keyword research for how Chinese shoppers search brands and categories.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Flash-Sale & Campaign Planning",
    "body": "Drop construction and visibility where eligible, modelled against net margin.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "618 & Double 11 Management",
    "body": "China's mega-sale peaks planned with stock, content and pricing ready."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Photography & Creative",
    "body": "Campaign-grade imagery and Chinese creative that hold brand value.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Conversion & Basket Optimization",
    "body": "Size clarity, bundle building and availability that complete baskets fast.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Channel Expansion",
    "body": "Sell-through by drop and size, plus a route across China channels.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Keyword research from Chinese shopper search behaviour",
      "Competitor brand and discount analysis in your category",
      "Authenticity, labelling and attribute requirement mapping"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Chinese titles with brand, product and key detail clear",
      "Size charts in local conventions, fit notes included",
      "Material, care and authenticity information stated plainly",
      "Copy written for shoppers comparing brands at speed"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalogue Structure",
    "items": [
      "Variants grouped the way shoppers filter — size, colour, style",
      "Category placement matched to Vipshop drop architecture",
      "Imagery standards for campaign comparison",
      "Hero drop lines versus evergreen brand range"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Sell-through tracking by drop, size and discount depth",
      "Returns-reason analysis feeding size-chart fixes",
      "Slow variant markdown and bundle cycle",
      "Continuous updates on a documented cycle"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Account management — brand file, authorisation and assortment presentation",
    "Catalogue maintenance, Chinese content and seasonal refreshes included",
    "Pricing and competitor monitoring across China brand retail"
  ],
  [
    "Customer-service coordination within platform response standards",
    "Operational monitoring — dispatch, delivery performance and ratings",
    "Returns handling and root-cause tracking by size and style"
  ],
  [
    "Flash-sale and campaign maintenance",
    "Performance reporting on sell-through, returns and net margin",
    "Ongoing optimization queued weekly and prioritised by revenue impact"
  ]
];

const organicLists: string[][] = [
  [
    "Keyword research from Chinese shopper search behaviour",
    "Title optimization with brand and product terms up front",
    "Attribute completeness, which feeds search filtering"
  ],
  [
    "Category placement and variant structure done properly",
    "Campaign imagery as a click-through factor in grids",
    "Ratings and review volume as standing visibility inputs"
  ],
  [
    "Discount position against comparable brand ranges",
    "Seasonal content refreshed ahead of 618 and Double 11",
    "Competitor tracking across China marketplaces and outlets"
  ]
];

const paidLists: string[][] = [
  [
    "Drop offer construction by margin and stock position",
    "Sponsored placements where eligible, tested by category",
    "Bundle pricing that attaches accessories and sets"
  ],
  [
    "Campaign timing built around 618, Double 11 and wardrobe changeovers",
    "Campaign-grade Chinese creative and copy for every drop",
    "Launch support separated from evergreen trading activity"
  ],
  [
    "Discount depth modelled against returns rate and brand value",
    "Channel-level budget split across Vipshop and other China channels",
    "Promotion measured against net margin, not headline revenue"
  ]
];

const healthLists: string[][] = [
  [
    "Ratings, reviews and customer-service monitoring",
    "Listing status — rejected, flagged or non-compliant products",
    "Dispatch time and delivery performance tracking"
  ],
  [
    "Returns tracking with cause analysis by size and style",
    "Stock and sell-through monitoring by drop and season",
    "Pricing monitoring across China brand competitors"
  ],
  [
    "Authenticity, labelling and product-data maintenance",
    "Mega-sale and drop calendar awareness",
    "Operational reporting with an exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/uk-ind-fashion.webp",
    "alt": "Patterned garments on rails in a fashion store",
    "title": "Fashion drop edit"
  },
  {
    "img": "/images/ind-ind-fashion.webp",
    "alt": "Rails of brightly coloured clothing in a well-lit store",
    "title": "Colourway range"
  },
  {
    "img": "/images/bty-hero.webp",
    "alt": "Blue and white care bottles arranged on white shelves",
    "title": "Beauty presentation"
  },
  {
    "img": "/images/uk-ind-beauty.webp",
    "alt": "White and blue care bottles on bathroom shelves",
    "title": "Skincare edit"
  },
  {
    "img": "/images/jwl-hero.webp",
    "alt": "Gold bracelets and rings displayed on stands",
    "title": "Jewellery presentation"
  },
  {
    "img": "/images/uk-ind-jewelry.webp",
    "alt": "Gold necklaces and rings arranged on cushions",
    "title": "Accessory detail"
  },
  {
    "img": "/images/lon-channel-store.webp",
    "alt": "A seller packing shoes into boxes among stacked parcels",
    "title": "Drop fulfilment"
  },
  {
    "img": "/images/shopee-tile-main.webp",
    "alt": "A photo studio with softbox lights and a white chair",
    "title": "Campaign studio"
  }
];

const creativeLists: string[][] = [
  [
    "Campaign-grade hero imagery, not just packshots",
    "Size-chart and fit graphics that prevent returns",
    "Material and authenticity-detail close-ups",
    "Lifestyle context for fashion and beauty lines"
  ],
  [
    "Colour-accurate imagery across every variant",
    "Mega-sale campaign and drop creative in Chinese",
    "Brand presentation maintained despite discount depth",
    "Short product clips for feature-led lines"
  ]
];

const journeyLabels = [
  "Brand search",
  "Flash-sale page",
  "Size check",
  "Member repeat"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Discount against comparable brand ranges",
      "Assortment architecture, hero drops beside core range",
      "Promotion depth planned, not panicked"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Campaign imagery that survives grid comparison",
      "Size and material clarity in Chinese",
      "Stock availability kept honest during drops"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Ratings and responsive customer care",
      "Authenticity evidence stated plainly",
      "Returns process explained before purchase"
    ]
  },
  {
    "title": "Retention",
    "items": [
      "Seasonal drops members return for",
      "Accessory and set completion",
      "Brand value protected between sales"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "Brand & assortment",
  "Catalogue ready",
  "Drop launch",
  "Mega sale",
  "Post-drop"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "China Retail Calendar",
    "items": [
      "618 and Double 11 planned well ahead",
      "Assortments built around seasonal demand",
      "Stock and fulfilment planning against peak demand"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion Mechanics",
    "items": [
      "Drop construction with modelled net margin",
      "Markdown cadence by style, not blanket cuts",
      "Price monitoring across China channels during events"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Campaign Traffic",
    "items": [
      "Visibility scaled for event windows",
      "Imagery and title refresh ahead of peak",
      "New-line support inside event traffic"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Drop",
    "items": [
      "Net margin after fees, fulfilment and returns",
      "Sell-through quality from event buyers",
      "Learnings fed into the next drop plan"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Onboarding readiness, brand fit, catalogue quality, pricing, imagery, fulfilment and returns. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Chinese keyword research, competitor brand analysis, plus a margin model with fees and returns in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan around the China retail calendar, with named owners and target metrics."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Fix catalogue, Chinese content and size charts before pushing drops."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Flash sales and visibility timed to mega-sale demand, scaled into it."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Ratings, delivery and returns monitored weekly, then scaling — more categories, or adjacent China channels."
  }
];

const fitRows = [
  {
    "goal": "Get invited and launch",
    "fit": "Onboarding readiness — brand case, authenticity file and assortment plan."
  },
  {
    "goal": "Fix listings that do not convert",
    "fit": "Catalogue management — Chinese titles, size charts, imagery and materials."
  },
  {
    "goal": "Improve site discovery",
    "fit": "Vipshop SEO plus category placement and attribute completeness."
  },
  {
    "goal": "Protect brand value",
    "fit": "Discount discipline plus presentation plus drop planning, in that order."
  },
  {
    "goal": "Win mega sales",
    "fit": "Stock, content and deal planning for 618 and Double 11."
  },
  {
    "goal": "Protect ratings",
    "fit": "Customer care, dispatch discipline and delivery promises kept."
  },
  {
    "goal": "Clear slow variants",
    "fit": "Markdown cadence, bundles and re-presentation for aged stock."
  },
  {
    "goal": "Expand across China retail",
    "fit": "Multi-channel strategy across Vipshop, Tmall Global and your own store on one catalogue plan."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-bolt",
    "title": "Flash-Sale Focus",
    "body": "Drops sell in days, and we merchandise for that speed without torching brand value."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About Invitation",
    "body": "Acceptance sits with Vipshop; we prepare you properly and say so before you spend anything."
  },
  {
    "icon": "fa-solid fa-language",
    "title": "Chinese Content Discipline",
    "body": "Local-language titles, sizing and creative treated as conversion work."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "We Protect Ratings",
    "body": "Service, delivery and returns monitored weekly, because trust gates repeat buying."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Mega-Sale Calendar Discipline",
    "body": "618 and Double 11 planned well ahead rather than reactively."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "Sell-through, returns reasons and stock age drive decisions."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Net margin after fees and returns — less flattering, more useful."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "Vipshop alongside Tmall Global and your own store, with catalogue and pricing kept in harmony."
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
    "name": "Milano Mode Group",
    "sub": "Vipshop — women's fashion",
    "img": "/images/ind-ind-beauty.webp",
    "alt": "Shelves of bottled care products in a bright store",
    "gallery": "Milano drop creative rebuild",
    "challenge": "Recognised label, weak localisation: English sizing and flat imagery that lost every drop comparison.",
    "services": "Catalogue, Chinese creative and drop planning.",
    "strategy": "Rebuild listings with local size charts and campaign imagery, then plan 618 assortment a quarter out.",
    "result": "Drop conversion and sell-through up, with returns down on core styles.",
    "metrics": [
      {
        "value": "Higher",
        "label": "Drop conversion"
      },
      {
        "value": "Fewer",
        "label": "Returns"
      },
      {
        "value": "Steadier",
        "label": "Brand value"
      }
    ]
  },
  {
    "name": "Lumière Beauty Asia",
    "sub": "Vipshop — skincare & beauty",
    "img": "/images/ind-ind-jewelry.webp",
    "alt": "Gold necklaces and rings in a glass display case",
    "gallery": "Lumière set-bundle edit",
    "challenge": "Slow variants tying up cash and mega-sale moments missed because sets were never built.",
    "services": "Range operations, campaigns and analytics.",
    "strategy": "Variant-level markdown cadence, gift-set bundles, and Double 11 range planning.",
    "result": "Aged stock cleared faster and margin per season improved on the same range.",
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
        "label": "Repeat members"
      }
    ]
  },
  {
    "name": "StrideLab Footwear",
    "sub": "Vipshop — sports footwear",
    "img": "/images/uk-journey-deliver.webp",
    "alt": "A courier handing a parcel to a customer beside a van",
    "gallery": "StrideLab flash-sale creative",
    "challenge": "Hero sizes sold out in hours while slow colourways remained after every drop.",
    "services": "Merchandising, availability and promotions.",
    "strategy": "Size-level stock planning, bundle offers, and drop timing matched to the China calendar.",
    "result": "Steadier sell-through and larger baskets through peak.",
    "metrics": [
      {
        "value": "Larger",
        "label": "Basket size"
      },
      {
        "value": "Steadier",
        "label": "Sell-through"
      },
      {
        "value": "Higher",
        "label": "Peak availability"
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
    <div className="vps-card-head">
      <span className="vps-tile vps-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="vps-list-card">
      <div className="vps-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function VipshopSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero vps-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Vipshop Seller Management</Pill>
              <h1>Vipshop Seller Management for China Brand Flash Sales</h1>
              <p className="lead">Vipshop — VIP.com — is China's brand flash-sale specialist, built on discounted branded fashion, beauty and lifestyle drops that sell through in days, not seasons. It is invite- and brand-led rather than an open marketplace: assortment fit, authenticity evidence and Chinese-language merchandising decide who trades, and discount discipline decides who profits. We prepare brands for that model and run each drop like a timed event, not a permanent listing.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row vps-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Vipshop audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="vps-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/fsh-hero.webp"
                  alt="Colourful garments on rails in a fashion store with a staircase"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="vps-hero-stats">
                {heroStats.map((s) => (
                  <div className="vps-hero-stat" key={s.label}>
                    <span className="vps-hero-stat-icon">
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
      <section className="section vps-page">
        <div className="container">
          <div className="vps-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Vipshop seller challenges we solve</h2>
            <p className="lead">Flash-sale shoppers decide in minutes and compare brands ruthlessly. Most stalled Vipshop brands have an invitation, authenticity or discount-discipline problem long before traffic is the issue.</p>
          </div>
          <div className="vps-prob-grid">
            {problems.map((pr) => (
              <article className="vps-prob-card" key={pr.title}>
                <span className="vps-tile vps-tile-orange vps-tile-lg">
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
      <section className="section section-soft vps-page">
        <div className="container">
          <div className="vps-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Vipshop services</h2>
            <p className="lead">Eight services covering the whole flash-sale operation. On Vipshop, brand invitation, authenticity and drop merchandising gate everything else, so that is where the work starts.</p>
          </div>
          <div className="vps-services-grid">
            {services.map((sv) => (
              <article className="vps-service-card" key={sv.num}>
                <p className="vps-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="vps-closing">Selling in China elsewhere too? See <Link href="/tmall-global-seller-management/">Tmall Global</Link> or <Link href="/platforms/">all platforms we support</Link>.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft vps-page">
        <div className="container">
          <div className="vps-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">The daily operational work. Drop readiness and size availability are the two things that most often hold a brand back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="vps-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to Vipshop.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section vps-page">
        <div className="container">
          <div className="vps-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Catalogue work is unusually front-loaded, because brand approval and flash-sale speed both judge the listing before the shopper does.</p>
          </div>
          <div className="vps-ops-grid">
            {catalogCards.map((c) => (
              <article className="vps-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="vps-closing">On the last few brands we reviewed, most listings had no local size chart. Adding one is usually free conversion and fewer returns.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft vps-page">
        <div className="container">
          <div className="vps-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Vipshop search &amp; organic visibility</h2>
            <p className="lead">Vipshop discovery mixes brand search, category browsing, flash-sale events and member prompts. Keywords alone address one of four.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="vps-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  vps-page">
        <div className="container">
          <div className="vps-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Vipshop advertising &amp; paid growth</h2>
            <p className="lead">Paid and promotional levers around Vipshop centre on flash-sale drops, mega-sale campaigns and sponsored visibility where eligible. Timing and discount discipline matter more than spend.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="vps-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft vps-page">
        <div className="container">
          <div className="vps-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">Presentation protects brand value while prices drop. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="vps-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="vps-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="vps-bullets-card">
            <div className="vps-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="vps-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section vps-page vps-navy">
        <div className="container">
          <div className="vps-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control checkout, so optimization means everything upstream — and on Vipshop, brand trust, discount clarity and size availability do much of the selling.</p>
          </div>
          <div className="vps-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="vps-journey-item">
                <h4 className="vps-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right vps-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="vps-conv-grid">
            {conversionCards.map((c) => (
              <article className="vps-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list vps-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="vps-closing vps-closing-navy">A brand that discounts deeper every drop quietly trains shoppers to wait. Protecting brand value between events is often worth more than a bigger cut.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  vps-page">
        <div className="container">
          <div className="vps-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Marketplace operations &amp; seller performance</h2>
            <p className="lead">The monitoring layer. Ratings, delivery performance and returns outcomes affect buyer trust and brand standing directly.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section vps-page">
        <div className="container">
          <div className="vps-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; regional peaks</h2>
            <p className="lead">The China retail calendar concentrates around 618, Double 11, Double 12, Lunar New Year and seasonal wardrobe changeovers. Planning assortment and stock around them decides a large share of the year.</p>
          </div>
          <div className="vps-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="vps-timeline-item">
                <h4 className="vps-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right vps-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="vps-ops-grid">
            {campaignCards.map((c) => (
              <article className="vps-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="vps-closing">Peak moments are won on assortment and stock preparation, not last-minute price cuts. Treating Double 11 as a normal week is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft vps-page">
        <div className="container">
          <div className="vps-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Vipshop growth process</h2>
            <p className="lead">Six steps. Brand invitation, authenticity evidence and catalogue quality sit at the front, because nothing else can start until the brand is approved and drops are shoppable.</p>
          </div>
          <div className="vps-steps-grid">
            {steps.map((st) => (
              <article className="vps-step-card" key={st.num}>
                <p className="vps-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="vps-closing">Discounting a thin catalogue harder is the most common wasted effort on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section vps-page">
        <div className="container">
          <div className="vps-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Vipshop services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most brands need two of these, not eight.</p>
          </div>
          <div className="vps-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`vps-compare-row${i % 2 === 1 ? " vps-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft vps-page">
        <div className="container">
          <div className="vps-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Vipshop</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="vps-why-grid">
            {whyUs.map((w) => (
              <article className="vps-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section vps-page">
        <div className="container">
          <div className="vps-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Vipshop results &amp; case studies</h2>
            <p className="lead">Three brands with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="vps-case-grid">
            {cases.map((c) => (
              <article className="vps-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="vps-case-sub">{c.sub}</p>
                <Image className="vps-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="vps-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="vps-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="vps-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="vps-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="vps-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="vps-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="vps-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row vps-case-btns">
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
      <section className="section vps-page">
        <div className="container">
          <div className="vps-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Vipshop FAQs</h2>
            <p className="lead">Eight questions that come up in most Vipshop conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section vps-page final-cta-blue vps-cta">
        <div className="container">
          <h2>Find out what your brand could do on Vipshop</h2>
          <p className="lead">Book a Vipshop audit. We will review brand readiness, assortment fit, catalogue quality, discount pricing, imagery, fulfilment and returns, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row vps-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Vipshop audit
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

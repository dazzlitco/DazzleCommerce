import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Boozt Seller Management Agency | Nordic Fashion Department Store Growth",
  description: "Boozt seller management for fashion and lifestyle brands in the Nordics: curated department-store onboarding, size-rich catalogue content, promotions and returns control.",
  alternates: { canonical: "https://dazzlecommerce.com/boozt-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/boozt-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Boozt Seller Management Agency | Nordic Fashion Department Store Growth",
    description: "Boozt seller management for fashion and lifestyle brands in the Nordics: curated department-store onboarding, size-rich catalogue content, promotions and returns control.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Boozt Seller Management Agency | Nordic Fashion Department Store Growth",
    description: "Boozt seller management for fashion and lifestyle brands in the Nordics: curated department-store onboarding, size-rich catalogue content, promotions and returns control.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Can anyone start selling on Boozt?",
    "a": "No. Boozt is a curated Nordic department store rather than an open marketplace, and brand acceptance, category access and range fit sit with Boozt. We prepare the brand case, catalogue and compliance file so you present credibly, but acceptance is not guaranteed and neither is a start date."
  },
  {
    "q": "How do Boozt commercial terms work?",
    "a": "Expect terms agreed per brand and category — wholesale, concession or marketplace-style arrangements depending on the model Boozt offers — rather than one published flat tariff. We model net margin per style after the agreed terms, delivery and returns before any range is committed."
  },
  {
    "q": "What do we need for the Nordics specifically?",
    "a": "Plan for VAT arrangements in the markets you sell into, local-language content and customer care where required, and packaging and textile producer-responsibility registrations where they apply. Norway sits outside the EU, so its rules differ. We map them market by market before applying."
  },
  {
    "q": "What categories fit Boozt best?",
    "a": "Women's, men's and children's fashion, footwear, sport, beauty and home — contemporary brands with a clear Nordic customer and a size, fit and material story. Lines outside fashion and lifestyle rarely fit; we will say so before you spend on onboarding."
  },
  {
    "q": "Why are our styles visible but not selling?",
    "a": "Usually fit and presentation: missing size guides or material detail, imagery below department-store standard, broken size runs, or pricing that ignores the curated ranges around you. Boozt shoppers expect a department-store experience."
  },
  {
    "q": "Who handles delivery and returns?",
    "a": "That depends on the model agreed with Boozt, but fast delivery and easy returns are central to its customer promise, and fashion returns are a structural cost. We build size guidance into listings and plan returns into pricing from day one."
  },
  {
    "q": "Who owns the Boozt relationship and catalogue?",
    "a": "You do, always. The brand relationship, catalogue and trading history sit with your business. We operate as your partner with the access you grant, and documentation stays with you if the relationship ends."
  },
  {
    "q": "Can you run Boozt alongside Zalando and local retailers?",
    "a": "Yes. One catalogue and stock pool can serve several Nordic and European fashion channels, with size availability, pricing and promotions planned so channels do not undercut each other. See our platforms page for the wider picture."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-store",
    "value": "Curated",
    "label": "Brand onboarding"
  },
  {
    "icon": "fa-solid fa-shirt",
    "value": "Fashion-first",
    "label": "Nordic department store"
  },
  {
    "icon": "fa-solid fa-globe",
    "value": "Nordics",
    "label": "Localised trading"
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "value": "Returns-aware",
    "label": "Size & fit focus"
  }
];

const heroChecks = [
  "Honest model first: Boozt is curated, not open — brand fit and range quality decide acceptance, and Boozt makes that call; acceptance is not guaranteed",
  "Catalogue built around size, fit and material clarity to department-store standard, localised for the Nordic markets you trade in",
  "Pricing modelled after agreed terms, delivery and fashion returns, so a busy campaign period is also a profitable one"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "No onboarding strategy",
    "body": "Approaching Boozt with a generic deck and no brand-fit or range case, then hearing nothing back."
  },
  {
    "icon": "fa-solid fa-ruler",
    "title": "Size guidance missing",
    "body": "No size charts, fit notes or model measurements, so shoppers guess — and return."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Titles buyers cannot search",
    "body": "Brand jargon instead of the garment, material and occasion terms shoppers type."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Imagery below department-store bar",
    "body": "Flat packshots beside editorial brand content, quietly losing every comparison."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion dependence",
    "body": "Sales only during campaign events because full-price styles never earned visibility."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Broken size runs",
    "body": "Core sizes sold out while fringe sizes sit, quietly killing conversion on hero styles."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Season missed",
    "body": "Spring, summer and winter collections arriving with no stock or content plan."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Returns eating margin",
    "body": "Size-related returns and refurbishment of returned items unplanned in pricing."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Slow customer care",
    "body": "Sizing and delivery questions answered late, or only in one language."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Availability gaps",
    "body": "Hero styles out of stock in peak while slow colourways tie up the warehouse."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "No sell-through view",
    "body": "End-of-season styles never marked down or re-presented, cash stuck in old stock."
  },
  {
    "icon": "fa-solid fa-globe",
    "title": "One language for the Nordics",
    "body": "The same listing copy pushed into every market, converting in none of them."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Boozt Account Management",
    "body": "Onboarding case, range planning and the weekly trading rhythm once you are live.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Listing & Catalog Management",
    "body": "Localised titles, size and material data and imagery to department-store standard."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Boozt SEO & Discovery",
    "body": "Keyword research for how Nordic shoppers search fashion and lifestyle.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Promotions & Retail Media",
    "body": "Campaign events plus sponsored visibility where eligible, modelled against net margin.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Season Management",
    "body": "Spring, summer, autumn and winter collections planned with stock ready."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Photography & Creative",
    "body": "Editorial-grade imagery and content that survives comparison.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Conversion & Basket Optimization",
    "body": "Size clarity, availability and outfit attachment that complete baskets.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Channel Expansion",
    "body": "Sell-through by style, size and season, plus a route across Nordic fashion channels.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Keyword research from Nordic shopper search behaviour",
      "Competitor range and price analysis in your category",
      "Category, size-system and attribute requirement mapping"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Titles with brand, style, garment type and material clear",
      "Size guides, fit notes and model measurements on every style",
      "Material composition, lining and care detail shoppers check",
      "Copy localised for each Nordic market you trade in"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalogue Structure",
    "items": [
      "Variants grouped the way shoppers filter — size, colour, fit",
      "Category placement matched to Boozt's department architecture",
      "Imagery and content standards for department-store comparison",
      "Seasonal architecture, core styles versus campaign heroes"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Sell-through tracking by style, size and price band",
      "Returns-reason analysis feeding size-guide fixes",
      "End-of-season markdown and re-presentation cycle",
      "Continuous updates on a documented cycle"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Account management — onboarding file, range and brand presentation",
    "Catalogue maintenance, size data and seasonal refreshes included",
    "Pricing and competitor monitoring across Nordic fashion retail"
  ],
  [
    "Customer service coordination in the languages you trade in",
    "Operational monitoring — dispatch, delivery, returns and ratings",
    "Returns handling and root-cause tracking by style and size"
  ],
  [
    "Promotion and campaign-event maintenance",
    "Performance reporting on sell-through, returns and net margin",
    "Ongoing optimization queued weekly and prioritised by revenue impact"
  ]
];

const organicLists: string[][] = [
  [
    "Keyword research from Nordic shopper search behaviour",
    "Title optimization with garment and material terms up front",
    "Attribute completeness, which feeds search filtering"
  ],
  [
    "Category placement and variant structure done properly",
    "Imagery quality as a click-through factor in grids",
    "Ratings and review volume as standing visibility inputs"
  ],
  [
    "Price position against comparable Nordic fashion ranges",
    "Seasonal content refreshed ahead of peak events",
    "Competitor tracking across Nordic department stores and marketplaces"
  ]
];

const paidLists: string[][] = [
  [
    "Campaign-event offer construction by margin and stock position",
    "Sponsored placements where eligible, tested by category",
    "Bundle pricing that attaches accessories, beauty and home lines"
  ],
  [
    "Campaign timing built around seasonal fashion moments",
    "Editorial-grade creative and copy for every event",
    "Launch support separated from evergreen trading activity"
  ],
  [
    "Discount depth modelled against returns and delivery costs",
    "Channel-level budget split across Boozt and other Nordic channels",
    "Promotion measured against net margin, not headline revenue"
  ]
];

const healthLists: string[][] = [
  [
    "Ratings, reviews and customer-service monitoring",
    "Listing status — rejected, flagged or non-compliant products",
    "Dispatch, delivery and returns performance tracking"
  ],
  [
    "Returns tracking with cause analysis by product",
    "Stock and sell-through monitoring by style and season",
    "Pricing monitoring across comparable competitors"
  ],
  [
    "Compliance, product-data and localisation maintenance",
    "Campaign and peak calendar awareness",
    "Operational reporting with an exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/fsh-merchandising.webp",
    "alt": "Shirt, wallet, glasses, watch and suede shoe arranged as a flat lay",
    "title": "Menswear & accessories"
  },
  {
    "img": "/images/bty-hero.webp",
    "alt": "Beauty and skincare bottles arranged on white shelves",
    "title": "Beauty department"
  },
  {
    "img": "/images/fur-merchandising.webp",
    "alt": "White sofa and sculptural chairs in a bright living room",
    "title": "Home department imagery"
  },
  {
    "img": "/images/uk-ind-fashion.webp",
    "alt": "Clothing rails with patterned garments in a boutique with a staircase",
    "title": "Fashion retail presentation"
  },
  {
    "img": "/images/jwl-hero.webp",
    "alt": "Gold bracelets displayed on stands in a jewellery boutique",
    "title": "Jewellery & accessories"
  },
  {
    "img": "/images/fsh-insight-conversion.webp",
    "alt": "Grey trainers, wallet, sunglasses and folded tee on a dark surface",
    "title": "Footwear range presentation"
  },
  {
    "img": "/images/can-ind-fashion.webp",
    "alt": "Colourful patterned clothing on rails in a warm boutique",
    "title": "Seasonal collection edit"
  },
  {
    "img": "/images/bty-merchandising.webp",
    "alt": "Skincare products and a jade roller arranged on striped fabric",
    "title": "Beauty flat-lay imagery"
  }
];

const creativeLists: string[][] = [
  [
    "Editorial-grade hero imagery, not just packshots",
    "On-model photography with size and fit information",
    "Size-guide and material-detail visuals",
    "Lifestyle context for seasonal collections"
  ],
  [
    "Colour-accurate imagery across every colourway",
    "Campaign and peak-season creative",
    "Brand presentation maintained to department-store standard",
    "Short product clips for fit-led styles"
  ]
];

const journeyLabels = [
  "Search",
  "Size check",
  "Fit confidence",
  "Repeat purchase"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Price against comparable Nordic fashion ranges",
      "Range architecture, core styles beside campaign heroes",
      "Promotion depth planned, not panicked"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Imagery that survives grid comparison",
      "Size, fit and material clarity",
      "Size availability kept honest in peak"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Ratings and responsive multilingual customer care",
      "Delivery and returns promises kept",
      "Returns process explained before purchase"
    ]
  },
  {
    "title": "Retention",
    "items": [
      "Seasonal collections shoppers return for",
      "Beauty and accessory replenishment",
      "Quality that earns the second purchase"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "Range & compliance",
  "Catalogue ready",
  "Season launch",
  "Campaign peak",
  "Post-peak"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Nordic Fashion Calendar",
    "items": [
      "Spring, summer, Black Friday and Christmas planned ahead",
      "Ranges built around seasonal Nordic demand",
      "Stock and size depth planned against peak demand"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion Mechanics",
    "items": [
      "Deal construction with modelled net margin",
      "Markdown cadence by style, not blanket cuts",
      "Price monitoring across Nordic channels during events"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Campaign Traffic",
    "items": [
      "Visibility scaled for event windows",
      "Imagery and title refresh ahead of peak",
      "New-collection support inside event traffic"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Peak",
    "items": [
      "Net margin after terms, delivery and returns",
      "Sell-through quality from event buyers",
      "Learnings fed into the next season plan"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Onboarding readiness, brand fit, catalogue quality, sizing content, pricing, imagery and returns. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Nordic keyword research, competitor range analysis, plus a margin model with terms, delivery and returns in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan around the fashion calendar, with named owners and target metrics."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Fix catalogue, imagery and size guidance before pushing promotions."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Campaign events and visibility timed to season, scaled into demand."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Ratings, size availability and returns monitored weekly, then scaling — more categories, or adjacent Nordic channels."
  }
];

const fitRows = [
  {
    "goal": "Get accepted and launch",
    "fit": "Onboarding readiness — brand-fit case, catalogue and compliance file."
  },
  {
    "goal": "Fix styles that do not convert",
    "fit": "Catalogue management — size guides, materials, imagery and variants."
  },
  {
    "goal": "Improve site discovery",
    "fit": "Boozt SEO plus category placement and attribute completeness."
  },
  {
    "goal": "Increase full-price sales",
    "fit": "Catalogue optimization plus presentation plus promotions, in that order."
  },
  {
    "goal": "Win the season",
    "fit": "Stock, size depth, content and deal planning for seasonal peaks."
  },
  {
    "goal": "Protect ratings",
    "fit": "Multilingual customer care, delivery discipline and returns handled well."
  },
  {
    "goal": "Clear end-of-season styles",
    "fit": "Markdown cadence, re-presentation and bundle offers for aged stock."
  },
  {
    "goal": "Expand across the Nordics",
    "fit": "Multi-channel strategy across Boozt, Zalando and local retailers on one catalogue plan."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-shirt",
    "title": "Nordic Fashion Focus",
    "body": "Boozt shoppers compare on size, fit, material and returns, and we build listings that win that comparison."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About Curation",
    "body": "Acceptance sits with Boozt and is not guaranteed; we prepare you properly and say so before you spend anything."
  },
  {
    "icon": "fa-solid fa-ruler",
    "title": "Size & Fit Discipline",
    "body": "Size data treated as conversion and returns work, not admin."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "We Protect Ratings",
    "body": "Service, delivery and returns monitored weekly, because trust gates fashion buying."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Season Calendar Discipline",
    "body": "Seasonal peaks planned well ahead rather than reactively."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "Sell-through, returns reasons and stock age drive decisions."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Net margin after terms, delivery and returns — less flattering, more useful."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "Boozt alongside Zalando and local retailers, with catalogue and pricing kept in harmony."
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
    "name": "Sanna Studio",
    "sub": "Boozt — women's contemporary fashion",
    "img": "/images/dub-ind-fashion.webp",
    "alt": "Rails of rust and orange garments in a boutique with botanical wallpaper",
    "gallery": "Sanna size-guide rebuild",
    "challenge": "Strong collection, thin content: no size guidance or on-model imagery and returns climbing on core styles.",
    "services": "Catalogue, imagery and season planning.",
    "strategy": "Rebuild listings with size guides, fit notes and editorial imagery, then plan seasonal size depth a quarter out.",
    "result": "Conversion and seasonal sell-through up, with size returns down on core styles.",
    "metrics": [
      {
        "value": "Higher",
        "label": "Conversion"
      },
      {
        "value": "Fewer",
        "label": "Size returns"
      },
      {
        "value": "Steadier",
        "label": "Full-price sales"
      }
    ]
  },
  {
    "name": "Lykke Accessories",
    "sub": "Boozt — jewellery & accessories",
    "img": "/images/jwl-gifting.webp",
    "alt": "Rings and a necklace displayed in a lit glass jewellery case",
    "gallery": "Lykke seasonal range edit",
    "challenge": "Slow lines tying up cash and campaign moments missed because drops were never ready.",
    "services": "Range operations, campaigns and analytics.",
    "strategy": "Variant-level markdown cadence, seasonal ranges planned ahead, and bundle offers on aged stock.",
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
        "label": "Repeat buyers"
      }
    ]
  },
  {
    "name": "Nordlys Beauty",
    "sub": "Boozt — beauty & skincare",
    "img": "/images/bty-acquisition.webp",
    "alt": "Hands holding an open powder compact reflecting an eye",
    "gallery": "Nordlys campaign creative",
    "challenge": "Sales only on campaign events, with accessories unattached and hero lines unavailable in peak.",
    "services": "Merchandising, availability and promotions.",
    "strategy": "Accessory attachment, peak availability planning, and promotion timing matched to the fashion calendar.",
    "result": "Steadier full-price sales and larger baskets through peak.",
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
    <div className="bzt-card-head">
      <span className="bzt-tile bzt-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="bzt-list-card">
      <div className="bzt-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function BooztSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero bzt-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Boozt Seller Management</Pill>
              <h1>Boozt Seller Management for Fashion Brands in the Nordics</h1>
              <p className="lead">Boozt is the Nordic department store: a curated fashion and lifestyle retailer, not an open marketplace. Brand fit, size-rich catalogue quality and returns handling decide who trades, and presentation decides who sells. We prepare brands for that bar and run the catalogue like a Nordic department-store concession, campaign season included.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row bzt-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Boozt audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="bzt-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/aus-ind-fashion.webp"
                  alt="Clothing rails with colourful garments in a bright boutique"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="bzt-hero-stats">
                {heroStats.map((s) => (
                  <div className="bzt-hero-stat" key={s.label}>
                    <span className="bzt-hero-stat-icon">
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
      <section className="section bzt-page">
        <div className="container">
          <div className="bzt-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Boozt seller challenges we solve</h2>
            <p className="lead">Boozt rewards brands that fit its curated department-store architecture and can handle fashion returns well. Most stalled brands have an onboarding, sizing or presentation problem long before price is the issue.</p>
          </div>
          <div className="bzt-prob-grid">
            {problems.map((pr) => (
              <article className="bzt-prob-card" key={pr.title}>
                <span className="bzt-tile bzt-tile-orange bzt-tile-lg">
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
      <section className="section section-soft bzt-page">
        <div className="container">
          <div className="bzt-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Boozt services</h2>
            <p className="lead">Eight services covering the whole Nordic fashion operation. On Boozt, acceptance, size depth and fit clarity gate everything else, so that is where the work starts.</p>
          </div>
          <div className="bzt-services-grid">
            {services.map((sv) => (
              <article className="bzt-service-card" key={sv.num}>
                <p className="bzt-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="bzt-closing">Selling in the Nordics elsewhere too? See <Link href="/platforms/">all platforms we support</Link> for the wider Nordic picture.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft bzt-page">
        <div className="container">
          <div className="bzt-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">The daily operational work. Size availability in peak and returns handling are the two things that most often hold a brand back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="bzt-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to Boozt.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section bzt-page">
        <div className="container">
          <div className="bzt-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Catalogue work is unusually front-loaded, because curated acceptance and size-led comparison both judge the listing before the shopper does.</p>
          </div>
          <div className="bzt-ops-grid">
            {catalogCards.map((c) => (
              <article className="bzt-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="bzt-closing">On the last few fashion brands we took on, most listings had no size guide at all. Adding one is usually free conversion and fewer returns.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft bzt-page">
        <div className="container">
          <div className="bzt-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Boozt search &amp; organic visibility</h2>
            <p className="lead">Boozt discovery mixes site search, category browsing, campaign events and seasonal collections. Keywords alone address one of four.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="bzt-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  bzt-page">
        <div className="container">
          <div className="bzt-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Boozt advertising &amp; paid growth</h2>
            <p className="lead">Paid and promotional levers around Boozt centre on campaign events, seasonal promotions and sponsored visibility where eligible. Timing them to the fashion calendar matters more than spend.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="bzt-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft bzt-page">
        <div className="container">
          <div className="bzt-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">Presentation is the storefront in fashion comparison. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="bzt-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="bzt-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="bzt-bullets-card">
            <div className="bzt-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="bzt-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section bzt-page bzt-navy">
        <div className="container">
          <div className="bzt-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control checkout, so optimization means everything upstream — and on Boozt, specification clarity, price and service do much of the selling.</p>
          </div>
          <div className="bzt-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="bzt-journey-item">
                <h4 className="bzt-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right bzt-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="bzt-conv-grid">
            {conversionCards.map((c) => (
              <article className="bzt-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list bzt-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="bzt-closing bzt-closing-navy">A brand that only trades during campaign events quietly trains shoppers to wait. Building full-price visibility is often worth more than deeper discounts.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  bzt-page">
        <div className="container">
          <div className="bzt-head">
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
      <section className="section bzt-page">
        <div className="container">
          <div className="bzt-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; regional peaks</h2>
            <p className="lead">The Nordic fashion calendar concentrates around spring, summer, Black Friday and Christmas. Planning range, size depth and stock around them decides a large share of the year.</p>
          </div>
          <div className="bzt-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="bzt-timeline-item">
                <h4 className="bzt-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right bzt-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="bzt-ops-grid">
            {campaignCards.map((c) => (
              <article className="bzt-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="bzt-closing">Peak moments are won on catalogue and size-depth preparation, not last-minute price cuts. Treating a campaign event as a normal week is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft bzt-page">
        <div className="container">
          <div className="bzt-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Boozt growth process</h2>
            <p className="lead">Six steps. Acceptance, brand fit and catalogue quality sit at the front, because nothing else can start until the brand is approved and styles are shoppable.</p>
          </div>
          <div className="bzt-steps-grid">
            {steps.map((st) => (
              <article className="bzt-step-card" key={st.num}>
                <p className="bzt-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="bzt-closing">Promoting a thin catalogue harder is the most common wasted effort on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section bzt-page">
        <div className="container">
          <div className="bzt-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Boozt services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most brands need two of these, not eight.</p>
          </div>
          <div className="bzt-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`bzt-compare-row${i % 2 === 1 ? " bzt-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft bzt-page">
        <div className="container">
          <div className="bzt-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Boozt</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="bzt-why-grid">
            {whyUs.map((w) => (
              <article className="bzt-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section bzt-page">
        <div className="container">
          <div className="bzt-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Boozt results &amp; case studies</h2>
            <p className="lead">Three fashion and lifestyle brands in the Nordics with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="bzt-case-grid">
            {cases.map((c) => (
              <article className="bzt-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="bzt-case-sub">{c.sub}</p>
                <Image className="bzt-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="bzt-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="bzt-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="bzt-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="bzt-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="bzt-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="bzt-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="bzt-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row bzt-case-btns">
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
      <section className="section bzt-page">
        <div className="container">
          <div className="bzt-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Boozt FAQs</h2>
            <p className="lead">Eight questions that come up in most Boozt conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section bzt-page final-cta-blue bzt-cta">
        <div className="container">
          <h2>Find out what your brand could do on Boozt</h2>
          <p className="lead">Book a Boozt audit. We will review onboarding readiness, brand fit, catalogue quality, sizing content, pricing, imagery and returns, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row bzt-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Boozt audit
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

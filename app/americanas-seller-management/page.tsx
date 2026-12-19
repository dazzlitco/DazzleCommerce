import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Americanas Seller Management Agency | Brazil Marketplace Growth",
  description: "Americanas seller management for brands in Brazil: Portuguese catalogue content, marketplace onboarding, Pix and installment pricing, delivery performance and Black Friday growth.",
  alternates: { canonical: "https://dazzlecommerce.com/americanas-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/americanas-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Americanas Seller Management Agency | Brazil Marketplace Growth",
    description: "Americanas seller management for brands in Brazil: Portuguese catalogue content, marketplace onboarding, Pix and installment pricing, delivery performance and Black Friday growth.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Americanas Seller Management Agency | Brazil Marketplace Growth",
    description: "Americanas seller management for brands in Brazil: Portuguese catalogue content, marketplace onboarding, Pix and installment pricing, delivery performance and Black Friday growth.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Can a foreign brand sell on Americanas directly?",
    "a": "Generally you need a Brazilian entity with a CNPJ and local tax registration to sell as a marketplace seller, so overseas brands usually enter through a local subsidiary or partner structure. We map the entity, tax and logistics route before any store is opened."
  },
  {
    "q": "How do Americanas fees work?",
    "a": "Marketplace commission is category-based, and freight, returns and campaign participation sit on top depending on the delivery model you use. Exact rates depend on category and agreement, so we model net margin per product — including installment and Pix pricing effects — before committing a range."
  },
  {
    "q": "What categories fit Americanas best?",
    "a": "Lines Brazilians already buy from the brand: electronics, home and appliances, beauty, toys, games and everyday essentials, with clear specifications and competitive delivery. If your range needs education the listing cannot carry, we will say so early."
  },
  {
    "q": "Why are our products visible but not selling?",
    "a": "Usually price presentation and delivery: installment totals that look uncompetitive, freight or deadlines that lose by postcode, thin Portuguese content, or a seller reputation shoppers check and skip. On Americanas, the delivered price and date sell as much as the product."
  },
  {
    "q": "Who handles fulfilment and returns?",
    "a": "That depends on the model agreed — seller-shipped or platform-supported delivery where available — but deadline performance and returns handling are monitored either way. We coordinate dispatch, freight and returns so promises on the listing are kept across Brazil."
  },
  {
    "q": "What compliance do we need ready?",
    "a": "Expect Brazilian consumer-law requirements, Portuguese labelling and manuals where relevant, category certifications for electronics and similar lines, and correct tax documentation for every shipment. We map them before onboarding rather than discovering gaps mid-process."
  },
  {
    "q": "Who owns the Americanas account and catalogue?",
    "a": "You do, always — through your Brazilian entity. The account, catalogue, reputation and trading history sit with your business. We operate as your partner with the access you grant."
  },
  {
    "q": "Can you run Americanas alongside Mercado Livre and Magalu?",
    "a": "Yes. One Portuguese catalogue and stock pool can serve several Brazilian channels, with pricing and promotions planned so channels do not undercut each other. See our platforms page for the wider picture."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-store",
    "value": "Marketplace",
    "label": "Inside americanas.com.br"
  },
  {
    "icon": "fa-solid fa-qrcode",
    "value": "Pix",
    "label": "Installments & Pix pricing"
  },
  {
    "icon": "fa-solid fa-truck-fast",
    "value": "Nationwide",
    "label": "Delivery performance"
  },
  {
    "icon": "fa-solid fa-star",
    "value": "Steadier",
    "label": "Seller reputation"
  }
];

const heroChecks = [
  "Honest model first: selling on Americanas generally requires a Brazilian entity (CNPJ) and local tax setup — we map that route before you commit, rather than discovering it mid-onboarding",
  "Portuguese listings written for how Brazilian shoppers search, compare installments and judge delivery times by postcode",
  "Pricing modelled after category commission, freight, returns and promotional costs, so Black Friday volume is profitable volume"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-building",
    "title": "No Brazilian entity route",
    "body": "Trying to onboard without a CNPJ, tax setup or local logistics plan."
  },
  {
    "icon": "fa-solid fa-language",
    "title": "Translated, not localised",
    "body": "Listings translated from English or Spanish, missing Brazilian search terms and buying habits."
  },
  {
    "icon": "fa-solid fa-credit-card",
    "title": "Installment pricing ignored",
    "body": "Headline prices that look fine until shoppers compare monthly installments and Pix discounts."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Freight and deadlines losing",
    "body": "Delivery cost and dates uncompetitive outside São Paulo, quietly killing conversion by region."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Titles shoppers cannot search",
    "body": "Missing brand, model and specification terms Brazilian shoppers type."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Thin imagery and content",
    "body": "Few images and no specification detail beside established Brazilian retailers."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "Weak seller reputation",
    "body": "Late dispatch and slow answers dragging reputation scores shoppers check before buying."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Black Friday missed",
    "body": "Brazil's biggest online event arriving with no stock, content or promotion plan."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Returns eating margin",
    "body": "Electronics and home returns unplanned in pricing across long-distance freight."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Slow customer care",
    "body": "Questions answered late in Portuguese, denting trust with service-led shoppers."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Availability gaps",
    "body": "Hero lines out of stock in peak while slow variants tie up the warehouse."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "No margin view by region",
    "body": "Freight differences by state never modelled, so some regions sell at a loss unnoticed."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Americanas Account Management",
    "body": "Onboarding readiness, range planning and the weekly trading rhythm once you are live in Brazil.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Listing & Catalog Management",
    "body": "Titles, specifications, attributes and imagery completed to Americanas standard in Portuguese."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Americanas SEO & Discovery",
    "body": "Keyword research for the Portuguese product, brand, model and specification terms Brazilian shoppers type into Americanas.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Promotions & Retail Media",
    "body": "Campaign events and Americanas retail media and campaign placements where eligible, modelled against net margin.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Peak Season Management",
    "body": "Dia do consumidor, black friday and natal (christmas) planned with stock, content and offers ready."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Photography & Creative",
    "body": "Retail-grade imagery and content that holds its own beside established Brazilian brands.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Conversion & Basket Optimization",
    "body": "Specification clarity, attachment and availability that complete baskets.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Channel Expansion",
    "body": "Sell-through by line and season, plus a route across adjacent channels in Brazil.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Keyword research from Brazilian shopper search behaviour",
      "Competitor range and price analysis in electronics, home, appliances, beauty, toys, games and everyday lines",
      "Category, compliance and attribute requirement mapping for Americanas"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Titles with brand, product and key specification clear in Portuguese",
      "Full specifications, compatibility and what's-in-the-box detail",
      "Warranty, care and safety information stated plainly",
      "Copy written for Brazilian shoppers on americanas.com.br and the Americanas app comparing options"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalogue Structure",
    "items": [
      "Variants grouped the way shoppers filter — size, colour, capacity",
      "Category placement matched to Americanas range architecture",
      "Imagery and content standards for retail comparison",
      "Seasonal range architecture, core versus promotional lines"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Sell-through tracking by line, variant and price band",
      "Returns-reason analysis feeding listing fixes",
      "Slow line markdown and re-presentation cycle",
      "Continuous updates on a documented cycle"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Account management — onboarding file, range and brand presentation for Americanas",
    "Catalogue maintenance, specifications and seasonal refreshes included",
    "Pricing and competitor monitoring across Brazil"
  ],
  [
    "Customer service coordination within platform response standards",
    "Operational monitoring — nationwide Brazilian delivery with freight and deadline discipline and ratings",
    "Returns handling and root-cause tracking by product"
  ],
  [
    "Promotion and campaign-event maintenance",
    "Performance reporting on sell-through, returns and net margin",
    "Ongoing optimization queued weekly and prioritised by revenue impact"
  ]
];

const organicLists: string[][] = [
  [
    "Keyword research from Brazilian shopper search behaviour",
    "Title optimization with product and specification terms up front",
    "Attribute completeness, which feeds search filtering"
  ],
  [
    "Category placement and variant structure done properly",
    "Imagery quality as a click-through factor in grids",
    "Ratings and review volume as standing visibility inputs"
  ],
  [
    "Price position against comparable ranges in Brazil",
    "Seasonal content refreshed ahead of peak events",
    "Competitor tracking across Americanas and adjacent channels"
  ]
];

const paidLists: string[][] = [
  [
    "Campaign-event offer construction by margin and stock position",
    "Sponsored placements via Americanas retail media and campaign placements where eligible, tested by category",
    "Bundle pricing that attaches accessories and consumables"
  ],
  [
    "Campaign timing built around Dia do Consumidor, Black Friday and Natal (Christmas)",
    "Retail-grade creative and copy in Portuguese for every event",
    "Launch support separated from evergreen trading activity"
  ],
  [
    "Discount depth modelled against returns rate",
    "Channel-level budget split across Americanas and other channels",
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
    "Returns tracking with cause analysis by product",
    "Stock and sell-through monitoring by line and season",
    "Pricing monitoring across competitors in Brazil"
  ],
  [
    "Compliance maintenance — Brazilian consumer law, Portuguese labelling, category certifications (electronics and similar) and tax documentation",
    "Campaign-event and peak calendar awareness",
    "Operational reporting with an exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/elc-acquisition.webp",
    "alt": "A shopper browsing electronics in a brightly lit store",
    "title": "Electronics retail presentation"
  },
  {
    "img": "/images/case-kitchenary.webp",
    "alt": "Red cookware on a hob in a bright kitchen",
    "title": "Kitchen & appliances"
  },
  {
    "img": "/images/fur-merchandising.webp",
    "alt": "A styled living room with a white sofa and armchairs",
    "title": "Home & furniture imagery"
  },
  {
    "img": "/images/bty-hero.webp",
    "alt": "Shelves stocked with skincare and cosmetics products",
    "title": "Beauty shelf presentation"
  },
  {
    "img": "/images/sft-merchandising.webp",
    "alt": "Dumbbells and a resistance band laid out on a wooden surface",
    "title": "Fitness & wellness range"
  },
  {
    "img": "/images/fsh-hero.webp",
    "alt": "Rails of colourful garments in a fashion boutique",
    "title": "Fashion range edit"
  },
  {
    "img": "/images/case-studies-verdano-foods.webp",
    "alt": "Shelves of jars and pouches of pantry foods in a shop",
    "title": "Grocery & everyday lines"
  },
  {
    "img": "/images/uk-journey-deliver.webp",
    "alt": "A courier handing a parcel to a customer beside a delivery van",
    "title": "Nationwide home delivery"
  }
];

const creativeLists: string[][] = [
  [
    "Retail-grade hero imagery, not just packshots",
    "Specification and scale graphics that prevent returns",
    "What's-in-the-box and compatibility visuals",
    "Lifestyle context for electronics, home, appliances, beauty, toys, games and everyday lines"
  ],
  [
    "Colour-accurate imagery across every variant",
    "Peak-season campaign and deal-event creative",
    "Brand presentation maintained to Americanas standard",
    "Short product clips for feature-led lines"
  ]
];

const journeyLabels = [
  "Search",
  "Product page",
  "Delivery & installments",
  "Repeat purchase"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Price against comparable ranges in Brazil",
      "Range architecture, core lines beside promotional heroes",
      "Promotion depth planned, not panicked"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Imagery that survives grid comparison",
      "Specification and compatibility clarity",
      "Stock availability kept honest in peak"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Ratings and responsive customer care",
      "Delivery promises kept, in full",
      "Returns process explained before purchase"
    ]
  },
  {
    "title": "Retention",
    "items": [
      "Seasonal range drops shoppers return for",
      "Accessory and consumable replenishment",
      "Quality that earns the second purchase"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "Entity & onboarding",
  "Catalogue ready",
  "Campaign launch",
  "Black Friday peak",
  "Post-peak"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Brazilian Retail Calendar",
    "items": [
      "Dia do consumidor, black friday and natal (christmas) planned ahead",
      "Ranges built around seasonal demand",
      "Stock and fulfilment planning against peak demand"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion Mechanics",
    "items": [
      "Deal construction with modelled net margin",
      "Markdown cadence by line, not blanket cuts",
      "Price monitoring across channels in Brazil during events"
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
    "title": "Post-Peak",
    "items": [
      "Net margin after fees, fulfilment and returns",
      "Sell-through quality from event buyers",
      "Learnings fed into the next peak plan"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Onboarding readiness, range fit, catalogue quality, pricing, imagery, fulfilment and returns for Americanas. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Brazilian keyword research, competitor range analysis, plus a margin model with fees and returns in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan around the retail calendar in Brazil, with named owners and target metrics."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Fix catalogue, imagery and specification detail before pushing promotions."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Campaign events and visibility timed to peak, scaled into demand."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Ratings, delivery and returns monitored weekly, then scaling — more categories, or adjacent channels in Brazil."
  }
];

const fitRows = [
  {
    "goal": "Get accepted and launch",
    "fit": "Onboarding readiness — range-fit case, catalogue and compliance file, noting that a Brazilian entity and local tax setup are generally required."
  },
  {
    "goal": "Fix listings that do not convert",
    "fit": "Catalogue management — specifications, imagery, titles and variants."
  },
  {
    "goal": "Improve site discovery",
    "fit": "Americanas SEO plus category placement and attribute completeness."
  },
  {
    "goal": "Increase full-price sales",
    "fit": "Catalogue optimization plus presentation plus promotions, in that order."
  },
  {
    "goal": "Win peak season",
    "fit": "Stock, content and deal planning for Dia do Consumidor, Black Friday and Natal (Christmas)."
  },
  {
    "goal": "Protect ratings",
    "fit": "Customer care, dispatch discipline and delivery promises kept."
  },
  {
    "goal": "Clear slow lines",
    "fit": "Markdown cadence, re-presentation and bundle offers for aged stock."
  },
  {
    "goal": "Expand across Brazil",
    "fit": "Multi-channel strategy across Americanas, Mercado Livre and your own store on one catalogue plan."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-store",
    "title": "Brazil Market Focus",
    "body": "Brazilian shoppers compare delivered price, installments and delivery date, and we build listings that win that comparison."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About Entry",
    "body": "We say plainly that a Brazilian entity and local tax setup are generally required, and prepare you properly before you spend anything."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Specification Discipline",
    "body": "Product data treated as conversion work, not admin."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "We Protect Ratings",
    "body": "Service, delivery and returns monitored weekly, because trust gates repeat buying."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Peak Calendar Discipline",
    "body": "Dia do consumidor, black friday and natal (christmas) planned well ahead rather than reactively."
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
    "body": "Americanas alongside Mercado Livre and your own store, with catalogue and pricing kept in harmony."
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
    "name": "VoltEdge Brasil",
    "sub": "Americanas — consumer electronics",
    "img": "/images/elc-acquisition-2.webp",
    "alt": "Wireless headphones beside a closed laptop",
    "gallery": "VoltEdge specification rebuild",
    "challenge": "Strong product, thin Portuguese content: no specification tables and installment pricing that looked uncompetitive.",
    "services": "Catalogue, pricing and Black Friday planning.",
    "strategy": "Rebuild listings with full specifications, Pix and installment price presentation, and Black Friday stock planned a quarter out.",
    "result": "Conversion and peak sell-through up, with returns down on core lines.",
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
    "name": "Casa Serena Living",
    "sub": "Americanas — home & furniture",
    "img": "/images/fur-acquisition.webp",
    "alt": "A furnished living room with artwork on the wall",
    "gallery": "Casa Serena seasonal range edit",
    "challenge": "Slow variants tying up cash and freight losses on bulky lines shipped to distant states.",
    "services": "Range operations, freight modelling and campaigns.",
    "strategy": "Variant-level markdown cadence, regional freight modelling, and bundle offers on aged stock.",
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
    "name": "GlowLab Cosméticos",
    "sub": "Americanas — beauty & skincare",
    "img": "/images/bty-conversion.webp",
    "alt": "Three skincare products arranged on a white table",
    "gallery": "GlowLab routine-led content",
    "challenge": "Sales only on campaign days, with hero lines out of stock in peak and routines unexplained.",
    "services": "Merchandising, availability and promotions.",
    "strategy": "Routine-led content, peak availability planning, and promotion timing matched to the Brazilian retail calendar.",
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
    <div className="ame-card-head">
      <span className="ame-tile ame-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="ame-list-card">
      <div className="ame-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function AmericanasSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero ame-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Americanas Seller Management</Pill>
              <h1>Americanas Seller Management for Brands Selling in Brazil</h1>
              <p className="lead">Americanas is one of Brazil's best-known retail names, with a marketplace that puts third-party sellers inside americanas.com.br and its app beside a household brand Brazilians have shopped with for generations. Selling there well means Portuguese content, pricing that works with Pix and installments, and delivery performance across a continent-sized country. We run Americanas stores end to end, from onboarding to Black Friday.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row ame-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book your Americanas audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="ame-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/elc-hero.webp"
                  alt="A retail display of headphones, audio devices and a speaker"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="ame-hero-stats">
                {heroStats.map((s) => (
                  <div className="ame-hero-stat" key={s.label}>
                    <span className="ame-hero-stat-icon">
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
      <section className="section ame-page">
        <div className="container">
          <div className="ame-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Americanas seller challenges we solve</h2>
            <p className="lead">Americanas rewards sellers who price for Pix and installments, deliver on time across Brazil and present in proper Portuguese. Most stalled sellers have a content, freight or reputation problem long before price is the issue.</p>
          </div>
          <div className="ame-prob-grid">
            {problems.map((pr) => (
              <article className="ame-prob-card" key={pr.title}>
                <span className="ame-tile ame-tile-orange ame-tile-lg">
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
      <section className="section section-soft ame-page">
        <div className="container">
          <div className="ame-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Americanas services</h2>
            <p className="lead">Eight services covering the whole Americanas operation. Entity readiness, Portuguese catalogue and delivery performance gate everything else, so that is where the work starts.</p>
          </div>
          <div className="ame-services-grid">
            {services.map((sv) => (
              <article className="ame-service-card" key={sv.num}>
                <p className="ame-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="ame-closing">Selling elsewhere in Brazil too? See <Link href="/mercado-libre-seller-management/">Mercado Livre</Link> or <Link href="/platforms/">all platforms we support</Link>.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft ame-page">
        <div className="container">
          <div className="ame-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">The daily operational work. Dispatch deadlines and freight discipline are the two things that most often hold an Americanas seller back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="ame-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to Americanas.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section ame-page">
        <div className="container">
          <div className="ame-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Catalogue work is unusually front-loaded, because Portuguese search, specification comparison and tax documentation judge the listing before the shopper does.</p>
          </div>
          <div className="ame-ops-grid">
            {catalogCards.map((c) => (
              <article className="ame-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="ame-closing">On the last few brands we took on, most listings had no proper specification table. Adding one is usually free conversion and fewer returns.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft ame-page">
        <div className="container">
          <div className="ame-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Americanas search &amp; organic visibility</h2>
            <p className="lead">Discovery on Americanas mixes site search, category browsing, campaign pages and app placements. Keywords alone address one of four.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="ame-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  ame-page">
        <div className="container">
          <div className="ame-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Americanas advertising &amp; paid growth</h2>
            <p className="lead">Paid and promotional levers centre on campaign events, Black Friday and sponsored visibility where eligible. Timing them to the Brazilian retail calendar matters more than spend.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="ame-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft ame-page">
        <div className="container">
          <div className="ame-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">Presentation is the storefront in Brazilian retail comparison. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="ame-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="ame-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="ame-bullets-card">
            <div className="ame-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="ame-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section ame-page ame-navy">
        <div className="container">
          <div className="ame-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control checkout, so optimization means everything upstream — and on Americanas, delivered price, installments and delivery date do much of the selling.</p>
          </div>
          <div className="ame-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="ame-journey-item">
                <h4 className="ame-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right ame-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="ame-conv-grid">
            {conversionCards.map((c) => (
              <article className="ame-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list ame-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="ame-closing ame-closing-navy">A brand that only trades on campaign days quietly trains shoppers to wait. Building full-price visibility is often worth more than deeper discounts.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  ame-page">
        <div className="container">
          <div className="ame-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Marketplace operations &amp; seller performance</h2>
            <p className="lead">The monitoring layer. Reputation, dispatch performance and returns outcomes affect buyer trust and seller standing directly.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section ame-page">
        <div className="container">
          <div className="ame-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; regional peaks</h2>
            <p className="lead">The Brazilian calendar concentrates around Dia do Consumidor, Black Friday and Natal. Planning range and stock around them decides a large share of the year.</p>
          </div>
          <div className="ame-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="ame-timeline-item">
                <h4 className="ame-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right ame-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="ame-ops-grid">
            {campaignCards.map((c) => (
              <article className="ame-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="ame-closing">Peak moments are won on catalogue and stock preparation, not last-minute price cuts. Treating Black Friday as a normal week is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft ame-page">
        <div className="container">
          <div className="ame-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Americanas growth process</h2>
            <p className="lead">Six steps. Entity route, Portuguese catalogue and delivery model sit at the front, because nothing else can start until the store can trade compliantly.</p>
          </div>
          <div className="ame-steps-grid">
            {steps.map((st) => (
              <article className="ame-step-card" key={st.num}>
                <p className="ame-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="ame-closing">Promoting a thin Portuguese catalogue harder is the most common wasted effort on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section ame-page">
        <div className="container">
          <div className="ame-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Americanas services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most brands need two of these, not eight.</p>
          </div>
          <div className="ame-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`ame-compare-row${i % 2 === 1 ? " ame-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft ame-page">
        <div className="container">
          <div className="ame-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Americanas</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="ame-why-grid">
            {whyUs.map((w) => (
              <article className="ame-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section ame-page">
        <div className="container">
          <div className="ame-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Americanas results &amp; case studies</h2>
            <p className="lead">Three brands selling in Brazil with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="ame-case-grid">
            {cases.map((c) => (
              <article className="ame-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="ame-case-sub">{c.sub}</p>
                <Image className="ame-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="ame-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="ame-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="ame-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="ame-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="ame-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="ame-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="ame-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row ame-case-btns">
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
      <section className="section ame-page">
        <div className="container">
          <div className="ame-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Americanas FAQs</h2>
            <p className="lead">Eight questions that come up in most Americanas conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section ame-page final-cta-blue ame-cta">
        <div className="container">
          <h2>Find out what your brand could do on Americanas</h2>
          <p className="lead">Book an Americanas audit. We will review entity readiness, catalogue quality, installment and Pix pricing, imagery, freight, fulfilment and returns, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row ame-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book your Americanas audit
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

import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Sodimac Seller Management Agency | Home Improvement Growth",
  description: "Sodimac seller management for home improvement brands in Chile, Peru and Colombia: curated category onboarding, Spanish technical catalogue content, project-led merchandising and operations.",
  alternates: { canonical: "https://dazzlecommerce.com/sodimac-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/sodimac-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Sodimac Seller Management Agency | Home Improvement Growth",
    description: "Sodimac seller management for home improvement brands in Chile, Peru and Colombia: curated category onboarding, Spanish technical catalogue content, project-led merchandising and operations.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sodimac Seller Management Agency | Home Improvement Growth",
    description: "Sodimac seller management for home improvement brands in Chile, Peru and Colombia: curated category onboarding, Spanish technical catalogue content, project-led merchandising and operations.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Can anyone start selling on Sodimac?",
    "a": "No. Marketplace acceptance, category access and range fit sit with Sodimac, and sellers generally need a local entity in each country you trade in — Chile, Peru and/or Colombia — with the tax registrations each requires; each country is a separate, curated setup. We prepare the range case, catalogue and compliance file so you present credibly, but we cannot guarantee acceptance or a start date."
  },
  {
    "q": "How do Sodimac fees work?",
    "a": "Expect category-dependent commission and possible fulfilment, delivery or campaign costs under the terms offered to you; rates are agreed per seller and category rather than published as one flat tariff. We model net margin per product — after commission, delivery, returns and taxes — on the actual terms before any range is committed."
  },
  {
    "q": "What do we need for Chile, Peru and Colombia specifically?",
    "a": "Plan for a local entity in each country you trade in — Chile, Peru and/or Colombia — with the tax registrations each requires; each country is a separate, curated setup, Spanish-language listings and customer care, local tax and electronic invoicing rules in each country, plus import duties where stock is brought in, and product standards and certifications where your category requires them, in each country. Pricing is a modelling exercise, not a currency conversion. We map the requirements for your range before applying."
  },
  {
    "q": "What categories fit Sodimac best?",
    "a": "Tools, building materials, kitchen, bath, garden and home improvement with clear specifications and competitive total cost. Lines outside that fit rarely perform; we will say so before you spend on onboarding, and point you to a better-fitting channel if one exists."
  },
  {
    "q": "Why are our products visible but not selling?",
    "a": "Usually total-cost and trust clarity: Chilean, Peruvian and Colombian shoppers weigh technical specification, stock availability and bulky-goods delivery as much as the product itself. Missing specification detail, thin imagery or unclear delivery and returns terms quietly lose every comparison."
  },
  {
    "q": "Who handles delivery and returns?",
    "a": "That depends on the model agreed with Sodimac, but delivery coverage and returns handling set the bar shoppers judge you by, region by region. We coordinate operations so the promise on the listing is the service delivered, and returns are costed into pricing from the start."
  },
  {
    "q": "Who owns the Sodimac account and catalogue?",
    "a": "You do, always. The account, catalogue, ratings and trading history sit with your business. We operate as your partner with the access you grant, and documentation stays with you if the relationship ends."
  },
  {
    "q": "Can you run Sodimac alongside Falabella, Easy and Mercado Libre?",
    "a": "Yes. One Spanish catalogue and stock pool can serve several channels in Chile, Peru and Colombia, with pricing and promotions planned so channels do not undercut each other. See our platforms page for the wider picture."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-store",
    "value": "3 countries",
    "label": "Chile, Peru & Colombia"
  },
  {
    "icon": "fa-solid fa-screwdriver-wrench",
    "value": "Curated",
    "label": "Home-improvement categories"
  },
  {
    "icon": "fa-solid fa-truck",
    "value": "Bulky goods",
    "label": "Project delivery"
  },
  {
    "icon": "fa-solid fa-chart-line",
    "value": "Steadier",
    "label": "Peak sell-through"
  }
];

const heroChecks = [
  "Honest model first: Sodimac categories are curated and selling generally needs a local entity in each country — acceptance and category access sit with Sodimac, country by country",
  "Catalogue written in Spanish with the technical detail project shoppers check — dimensions, materials, compatibility and what's in the box",
  "Pricing modelled after commission, bulky-goods delivery, returns and local taxes, so a busy CyberDay is also a profitable one"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "No onboarding strategy",
    "body": "Approaching Sodimac with a generic deck and no category-fit, entity or tax case, then hearing nothing back."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "Entity & tax gaps",
    "body": "Missing local entity, tax registration or invoicing setup stalling seller approval in Chile, Peru and Colombia."
  },
  {
    "icon": "fa-solid fa-language",
    "title": "Listings not in Spanish",
    "body": "Machine-translated titles instead of the product terms Chilean, Peruvian and Colombian shoppers actually type."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Imagery below retail bar",
    "body": "Thin image sets beside rich retail content, quietly losing every comparison."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion dependence",
    "body": "Sales only during CyberDay and deal events because full-price listings never earned visibility."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Delivery promises broken",
    "body": "Delivery times and costs that do not match what the listing promised, region by region."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Peak season missed",
    "body": "CyberDay and Cyber Monday and the rest of the calendar arriving with no stock, content or promo plan."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Returns eating margin",
    "body": "Returns and failed deliveries unplanned in pricing, discovered after the season."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Slow customer care",
    "body": "Product and delivery questions answered late, or not in Spanish at all."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Availability gaps",
    "body": "Hero products out of stock in peak while slow variants tie up the warehouse."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "No sell-through view",
    "body": "End-of-line products never marked down or re-presented, cash stuck in old stock."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Accessories unattached",
    "body": "Accessories, consumables and add-ons never merchandised with the main product."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Sodimac Account Management",
    "body": "Onboarding case, entity and tax readiness, range planning and the weekly trading rhythm once you are live.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Listing & Catalog Management",
    "body": "Spanish titles, specifications and imagery completed to retail standard."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Sodimac SEO & Discovery",
    "body": "Keyword research for how Chilean, Peruvian and Colombian shoppers search products and specifications.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Promotions & Retail Media",
    "body": "CyberDay and deal events plus sponsored visibility where eligible, modelled against net margin.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Peak Season Management",
    "body": "CyberDay and Cyber Monday, Fiestas Patrias, Día de la Madre, Navidad and spring home-project season planned with stock ready."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Photography & Creative",
    "body": "Retail-grade imagery, dimension graphics and content that survives comparison.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Conversion & Basket Optimization",
    "body": "Specification clarity, accessory attachment and availability that complete baskets.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Channel Expansion",
    "body": "Sell-through by product and season, plus a route across Andean retail channels.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Keyword research from Chilean, Peruvian and Colombian shopper search behaviour",
      "Competitor range and price analysis in your category",
      "Category, attribute and compliance requirement mapping"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Spanish titles with brand, model and key specification clear",
      "Full dimensions, capacity, materials and compatibility detail",
      "Warranty, delivery and what's-in-the-box information",
      "Copy written for shoppers comparing across Andean retail"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalogue Structure",
    "items": [
      "Variants grouped the way shoppers filter — size, colour, capacity",
      "Category placement matched to Sodimac's range architecture",
      "Imagery and content standards for retail comparison",
      "Seasonal architecture, core products versus promotional heroes"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Sell-through tracking by product, variant and price band",
      "Returns-reason analysis feeding listing fixes",
      "End-of-line markdown and re-presentation cycle",
      "Continuous updates on a documented cycle"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Account management — onboarding file, entity and tax readiness, range presentation",
    "Catalogue maintenance, specifications and seasonal refreshes included",
    "Pricing and competitor monitoring across Andean retail"
  ],
  [
    "Customer service coordination in Spanish within retail response standards",
    "Operational monitoring — dispatch, delivery and ratings",
    "Returns handling and root-cause tracking by product"
  ],
  [
    "Promotion and deal-event maintenance",
    "Performance reporting on sell-through, returns and net margin",
    "Ongoing optimization queued weekly and prioritised by revenue impact"
  ]
];

const organicLists: string[][] = [
  [
    "Keyword research from Chilean, Peruvian and Colombian shopper search behaviour",
    "Title optimization with product and specification terms up front",
    "Attribute completeness, which feeds search filtering"
  ],
  [
    "Category placement and variant structure done properly",
    "Imagery quality as a click-through factor in grids",
    "Ratings and review volume as standing visibility inputs"
  ],
  [
    "Price position against comparable Andean ranges",
    "Seasonal content refreshed ahead of peak events",
    "Competitor tracking across Chile, Peru and Colombia marketplaces and retailers"
  ]
];

const paidLists: string[][] = [
  [
    "Deal-event offer construction by margin and stock position",
    "Sponsored placements where eligible, tested by category",
    "Bundle pricing that attaches accessories and consumables"
  ],
  [
    "Campaign timing built around CyberDay and Cyber Monday, Fiestas Patrias, Día de la Madre, Navidad and spring home-project season",
    "Retail-grade creative and copy for every event",
    "Launch support separated from evergreen trading activity"
  ],
  [
    "Discount depth modelled against returns and delivery costs",
    "Channel-level budget split across Sodimac and other Andean channels",
    "Promotion measured against net margin, not headline revenue"
  ]
];

const healthLists: string[][] = [
  [
    "Ratings, reviews and customer-service monitoring",
    "Listing status — rejected, flagged or non-compliant products",
    "Dispatch and delivery performance tracking"
  ],
  [
    "Returns tracking with cause analysis by product",
    "Stock and sell-through monitoring by product and season",
    "Pricing monitoring across Andean competitors"
  ],
  [
    "Tax, invoicing and product-data maintenance",
    "CyberDay and peak calendar awareness",
    "Operational reporting with an exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/fur-merchandising.webp",
    "alt": "A styled living room with a white sofa and armchairs",
    "title": "Living & furniture imagery"
  },
  {
    "img": "/images/fur-acquisition-2.webp",
    "alt": "A table covered with fabric and material samples",
    "title": "Materials & finishes"
  },
  {
    "img": "/images/fur-insight-conversion.webp",
    "alt": "Folded fabric swatches in bright colours arranged in rows",
    "title": "Colour & finish swatches"
  },
  {
    "img": "/images/lon-case-vac.webp",
    "alt": "A modern white kitchen with red cookware on the island hob",
    "title": "Kitchen projects"
  },
  {
    "img": "/images/uk-ind-home.webp",
    "alt": "Bright living room with a grey sofa, shelving and garden views",
    "title": "Home lifestyle imagery"
  },
  {
    "img": "/images/elc-insight-conversion.webp",
    "alt": "Shelves of boxed smart plugs and bulbs in an electronics store",
    "title": "Electrical & smart home"
  },
  {
    "img": "/images/fur-delivery.webp",
    "alt": "A delivery driver unloading furniture from the back of a truck",
    "title": "Bulky-goods logistics"
  },
  {
    "img": "/images/aus-ind-home.webp",
    "alt": "A modern living room furnished around a large window",
    "title": "Room-set presentation"
  }
];

const creativeLists: string[][] = [
  [
    "Retail-grade hero imagery, not just packshots",
    "Dimension and capacity graphics that prevent returns",
    "Specification and what's-in-the-box visuals",
    "Lifestyle context for home and lifestyle lines"
  ],
  [
    "Colour-accurate imagery across every variant",
    "CyberDay and peak-season campaign creative",
    "Brand presentation maintained to retail standard",
    "Short product clips for feature-led products"
  ]
];

const journeyLabels = [
  "Search",
  "Specification check",
  "Delivery check",
  "Repeat purchase"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Price against comparable Andean ranges",
      "Range architecture, core products beside promotional heroes",
      "Promotion depth planned, not panicked"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Imagery that survives grid comparison",
      "Specification, dimension and compatibility clarity",
      "Stock availability kept honest in peak"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Ratings and responsive local-language customer care",
      "Delivery promises kept, region by region",
      "Warranty and returns process explained before purchase"
    ]
  },
  {
    "title": "Retention",
    "items": [
      "Seasonal ranges shoppers return for",
      "Accessory and consumable replenishment",
      "Quality that earns the second purchase"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "Entity & catalogue",
  "Catalogue ready",
  "Season launch",
  "CyberDay peak",
  "Post-peak"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Andean Retail Calendar",
    "items": [
      "CyberDay and Cyber Monday, Fiestas Patrias, Día de la Madre, Navidad and spring home-project season planned ahead",
      "Ranges built around seasonal demand",
      "Stock and delivery capacity planned against peak demand"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion Mechanics",
    "items": [
      "Deal construction with modelled net margin",
      "Markdown cadence by product, not blanket cuts",
      "Price monitoring across Andean channels during events"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Campaign Traffic",
    "items": [
      "Visibility scaled for event windows",
      "Imagery and title refresh ahead of peak",
      "New-product support inside event traffic"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Peak",
    "items": [
      "Net margin after fees, delivery and returns",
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
    "body": "Onboarding readiness, entity and tax setup, range fit, catalogue quality, pricing, imagery, delivery and returns. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Spanish keyword research, competitor range analysis, plus a margin model with fees, delivery and taxes in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan around the Andean retail calendar, with named owners and target metrics."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Fix catalogue, imagery and specification detail before pushing promotions."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Deal events and visibility timed to peak, scaled into demand."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Ratings, delivery and returns monitored weekly, then scaling — more categories, or adjacent Andean channels."
  }
];

const fitRows = [
  {
    "goal": "Get accepted and launch",
    "fit": "Onboarding readiness — entity, tax, range-fit case, catalogue and compliance file."
  },
  {
    "goal": "Fix listings that do not convert",
    "fit": "Catalogue management — specifications, imagery and variants."
  },
  {
    "goal": "Improve site discovery",
    "fit": "Sodimac SEO plus category placement and attribute completeness."
  },
  {
    "goal": "Increase full-price sales",
    "fit": "Catalogue optimization plus presentation plus promotions, in that order."
  },
  {
    "goal": "Win peak season",
    "fit": "Stock, content and deal planning for CyberDay and the wider calendar."
  },
  {
    "goal": "Protect ratings",
    "fit": "Spanish customer care, delivery discipline and service promises kept."
  },
  {
    "goal": "Clear end-of-line products",
    "fit": "Markdown cadence, re-presentation and bundle offers for aged stock."
  },
  {
    "goal": "Expand across Chile, Peru and Colombia",
    "fit": "Multi-channel strategy across Sodimac, Falabella, Easy and Mercado Libre on one catalogue plan."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-store",
    "title": "Andean Retail Focus",
    "body": "Sodimac shoppers weigh technical specification, stock availability and bulky-goods delivery, and we build listings that win that comparison."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About Acceptance",
    "body": "Acceptance sits with Sodimac and local entity and tax setup comes first; we prepare you properly and say so before you spend anything."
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
    "body": "CyberDay and Cyber Monday, Fiestas Patrias, Día de la Madre, Navidad and spring home-project season planned well ahead rather than reactively."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "Sell-through, returns reasons and stock age drive decisions."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Net margin after fees, delivery, returns and taxes — less flattering, more useful."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "Sodimac alongside Falabella, Easy and Mercado Libre, with catalogue and pricing kept in harmony."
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
    "name": "Taller Pro",
    "sub": "Sodimac — tools & accessories",
    "img": "/images/fur-acquisition.webp",
    "alt": "A furnished living room with artwork on the wall",
    "gallery": "Taller Pro technical catalogue rebuild",
    "challenge": "Listings with no torque, battery-platform or compatibility detail, invisible to project shoppers comparing specifications.",
    "services": "Catalogue, imagery and peak planning.",
    "strategy": "Rebuild listings in Spanish with full technical attributes, compatibility tables and project imagery, then plan CyberDay stock ahead.",
    "result": "Conversion and peak sell-through up, with returns down on core products.",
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
    "name": "Cocina Andina",
    "sub": "Sodimac — kitchen & bath",
    "img": "/images/case-kitchenary.webp",
    "alt": "Red enamel pots on a gas hob in a bright kitchen",
    "gallery": "Cocina Andina project bundles",
    "challenge": "Fixtures sold singly with no project bundles, and bulky delivery promises the operation could not keep.",
    "services": "Range operations, campaigns and analytics.",
    "strategy": "Project-bundle architecture, honest bulky-goods delivery windows by region, and promotion timing matched to the retail calendar.",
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
    "name": "Hogar Vivo",
    "sub": "Sodimac — furniture & living",
    "img": "/images/fur-insight-retention.webp",
    "alt": "An orange sectional sofa in a living room with botanical wallpaper",
    "gallery": "Hogar Vivo seasonal range edit",
    "challenge": "Slow variants tying up warehouse space and spring project season missed because ranges were never ready.",
    "services": "Merchandising, availability and promotions.",
    "strategy": "Variant-level markdown cadence, seasonal ranges planned ahead, and bundle offers on aged stock.",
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
    <div className="sod-card-head">
      <span className="sod-tile sod-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="sod-list-card">
      <div className="sod-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function SodimacSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero sod-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Sodimac Seller Management</Pill>
              <h1>Sodimac Seller Management for Home Improvement Brands</h1>
              <p className="lead">Sodimac is the home-improvement arm of the Falabella group, trading across Chile, Peru and Colombia in tools, building materials, kitchen, bath, garden and home ranges, with a marketplace that extends selected categories through third-party sellers. Categories are curated, specifications are technical and shoppers buy for projects, not impulses. Winning there takes Spanish technical content, honest stock and delivery planning for bulky goods, and a local entity in each country. That is the work we do.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row sod-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Sodimac audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="sod-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/fur-hero.webp"
                  alt="A modern living room furnished around a large window"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="sod-hero-stats">
                {heroStats.map((s) => (
                  <div className="sod-hero-stat" key={s.label}>
                    <span className="sod-hero-stat-icon">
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
      <section className="section sod-page">
        <div className="container">
          <div className="sod-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Sodimac seller challenges we solve</h2>
            <p className="lead">Sodimac rewards brands that fit its tools, building materials, kitchen, bath, garden and home improvement architecture and can match local service expectations in Chile, Peru and Colombia. Most stalled sellers have an entity, tax, catalogue or delivery problem long before price is the issue.</p>
          </div>
          <div className="sod-prob-grid">
            {problems.map((pr) => (
              <article className="sod-prob-card" key={pr.title}>
                <span className="sod-tile sod-tile-orange sod-tile-lg">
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
      <section className="section section-soft sod-page">
        <div className="container">
          <div className="sod-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Sodimac services</h2>
            <p className="lead">Eight services covering the whole Andean operation. On Sodimac, acceptance, local setup, specification depth and delivery capability gate everything else, so that is where the work starts.</p>
          </div>
          <div className="sod-services-grid">
            {services.map((sv) => (
              <article className="sod-service-card" key={sv.num}>
                <p className="sod-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="sod-closing">Selling in Chile, Peru and Colombia elsewhere too? See <Link href="/platforms/">all platforms we support</Link> for the wider Andean picture.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft sod-page">
        <div className="container">
          <div className="sod-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">The daily operational work. Availability in peak and delivery reliability, region by region, are the two things that most often hold a seller back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="sod-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to Sodimac.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section sod-page">
        <div className="container">
          <div className="sod-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Catalogue work is unusually front-loaded, because acceptance and specification-led comparison in Spanish both judge the listing before the shopper does.</p>
          </div>
          <div className="sod-ops-grid">
            {catalogCards.map((c) => (
              <article className="sod-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="sod-closing">On the last few Andean brands we took on, most listings had no delivery, warranty or full specification information. Adding it is usually free conversion and fewer returns.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft sod-page">
        <div className="container">
          <div className="sod-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Sodimac search &amp; organic visibility</h2>
            <p className="lead">Sodimac discovery mixes site search, category browsing, deal events and seasonal campaigns. Keywords alone address one of four.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="sod-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  sod-page">
        <div className="container">
          <div className="sod-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Sodimac advertising &amp; paid growth</h2>
            <p className="lead">Paid and promotional levers around Sodimac centre on CyberDay, deal events and sponsored visibility where eligible. Timing them to the Andean retail calendar matters more than spend.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="sod-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft sod-page">
        <div className="container">
          <div className="sod-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">Presentation is the storefront in Andean retail comparison. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="sod-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="sod-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="sod-bullets-card">
            <div className="sod-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="sod-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section sod-page sod-navy">
        <div className="container">
          <div className="sod-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control checkout, so optimization means everything upstream — and on Sodimac, specification clarity, total cost and delivery do much of the selling.</p>
          </div>
          <div className="sod-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="sod-journey-item">
                <h4 className="sod-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right sod-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="sod-conv-grid">
            {conversionCards.map((c) => (
              <article className="sod-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list sod-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="sod-closing sod-closing-navy">A brand that only trades during CyberDay quietly trains shoppers to wait. Building full-price visibility is often worth more than deeper discounts.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  sod-page">
        <div className="container">
          <div className="sod-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Marketplace operations &amp; seller performance</h2>
            <p className="lead">The monitoring layer. Ratings, delivery performance, tax and invoicing accuracy and returns outcomes affect buyer trust and seller standing directly.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section sod-page">
        <div className="container">
          <div className="sod-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; regional peaks</h2>
            <p className="lead">The Andean retail calendar concentrates around CyberDay and Cyber Monday, Fiestas Patrias, Día de la Madre, Navidad and spring home-project season. Planning range, stock and delivery capacity around them decides a large share of the year.</p>
          </div>
          <div className="sod-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="sod-timeline-item">
                <h4 className="sod-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right sod-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="sod-ops-grid">
            {campaignCards.map((c) => (
              <article className="sod-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="sod-closing">Peak moments are won on catalogue and stock preparation, not last-minute price cuts. Treating CyberDay as a normal week is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft sod-page">
        <div className="container">
          <div className="sod-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Sodimac growth process</h2>
            <p className="lead">Six steps. Entity and tax setup, acceptance, range fit and catalogue quality sit at the front, because nothing else can start until the brand is approved and products are shoppable.</p>
          </div>
          <div className="sod-steps-grid">
            {steps.map((st) => (
              <article className="sod-step-card" key={st.num}>
                <p className="sod-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="sod-closing">Promoting a thin catalogue harder is the most common wasted effort on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section sod-page">
        <div className="container">
          <div className="sod-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Sodimac services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most brands need two of these, not eight.</p>
          </div>
          <div className="sod-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`sod-compare-row${i % 2 === 1 ? " sod-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft sod-page">
        <div className="container">
          <div className="sod-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Sodimac</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="sod-why-grid">
            {whyUs.map((w) => (
              <article className="sod-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section sod-page">
        <div className="container">
          <div className="sod-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Sodimac results &amp; case studies</h2>
            <p className="lead">Three brands in Chile, Peru and Colombia with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="sod-case-grid">
            {cases.map((c) => (
              <article className="sod-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="sod-case-sub">{c.sub}</p>
                <Image className="sod-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="sod-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="sod-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="sod-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="sod-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="sod-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="sod-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="sod-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row sod-case-btns">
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
      <section className="section sod-page">
        <div className="container">
          <div className="sod-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Sodimac FAQs</h2>
            <p className="lead">Eight questions that come up in most Sodimac conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section sod-page final-cta-blue sod-cta">
        <div className="container">
          <h2>Find out what your brand could do on Sodimac</h2>
          <p className="lead">Book a Sodimac audit. We will review entity and tax readiness, onboarding, range fit, catalogue quality, pricing, imagery, delivery and returns, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row sod-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Sodimac audit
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

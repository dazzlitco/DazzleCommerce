import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Suning Seller Management Agency | China Electronics & Appliance Growth",
  description: "Suning seller management for electronics and appliance brands in China: curated onboarding readiness, specification-led catalogues, Chinese content, installation, service and mega-sale growth.",
  alternates: { canonical: "https://dazzlecommerce.com/suning-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/suning-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Suning Seller Management Agency | China Electronics & Appliance Growth",
    description: "Suning seller management for electronics and appliance brands in China: curated onboarding readiness, specification-led catalogues, Chinese content, installation, service and mega-sale growth.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Suning Seller Management Agency | China Electronics & Appliance Growth",
    description: "Suning seller management for electronics and appliance brands in China: curated onboarding readiness, specification-led catalogues, Chinese content, installation, service and mega-sale growth.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Can anyone start selling on Suning?",
    "a": "No. Suning curates its electronics and appliance assortment, and category access and range fit sit with Suning. A China entity or an approved cross-border route, certification evidence and Chinese-language operations are typically part of the conversation. We prepare the case so you present credibly, but we cannot guarantee acceptance or a start date."
  },
  {
    "q": "How do Suning fees and terms work?",
    "a": "Terms depend on category and agreement, and commission, fulfilment, installation and returns costs vary by product type. We model net margin per model on the actual terms offered before any range is committed, rather than quoting generic rates."
  },
  {
    "q": "What categories fit Suning best?",
    "a": "Lines that match its electronics and appliance heritage — TVs, cooling, kitchen and home appliances, audio, computing and smart home among them — with clear specifications and service capability. If your range does not fit, we will tell you before you spend on onboarding."
  },
  {
    "q": "Do we need Chinese-language content and support?",
    "a": "Yes, in practice. Specifications, energy and installation detail, campaign creative and customer care need to work in Chinese for shoppers comparing models line by line. We build localisation into the catalogue workflow from the start."
  },
  {
    "q": "Why are our products visible but not selling?",
    "a": "Usually specification and comparison detail: thin Chinese content, weak imagery, or price and availability that lose against established local brands. Listings that withhold detail get skipped."
  },
  {
    "q": "What about cross-border rules into China?",
    "a": "Cross-border e-commerce into China carries customs, tax, labelling and category restrictions that change over time, and electrical products often need domestic certification such as CCC where applicable. We map the route for your range before applying rather than discovering gaps mid-process, and we will say plainly if a domestic entity is the realistic path."
  },
  {
    "q": "Who owns the Suning account and catalogue?",
    "a": "You do, always. The account, catalogue, ratings and trading history sit with your business. We operate as your partner with the access you grant, and documentation stays with you if the relationship ends."
  },
  {
    "q": "Can you run Suning alongside Tmall Global and our own store?",
    "a": "Yes. One catalogue and stock pool can serve several China channels, with pricing and promotions planned so channels do not undercut each other. See our Tmall Global and platforms pages for the wider picture."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-plug",
    "value": "Curated",
    "label": "Category onboarding"
  },
  {
    "icon": "fa-solid fa-list-check",
    "value": "Spec-led",
    "label": "Comparison shopping"
  },
  {
    "icon": "fa-solid fa-screwdriver-wrench",
    "value": "Service",
    "label": "Install & after-sales"
  },
  {
    "icon": "fa-solid fa-store",
    "value": "O2O",
    "label": "Stores plus online"
  }
];

const heroChecks = [
  "Honest model first: Suning assortment is curated by category — we build the brand, specification and service case, and Suning decides who is accepted",
  "Chinese-language catalogues written for shoppers comparing specifications, energy ratings and installation options",
  "Pricing modelled after commissions, fulfilment, installation and returns, so a mega-sale spike is also profitable"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "No onboarding strategy",
    "body": "Approaching Suning without a brand, category or China-entity case."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "Certification gaps",
    "body": "Safety, energy and labelling evidence missing for the China market."
  },
  {
    "icon": "fa-solid fa-language",
    "title": "Content not localised",
    "body": "English specifications Chinese shoppers cannot search or compare."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Titles buyers cannot search",
    "body": "Brand jargon instead of the product and specification terms shoppers type."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Imagery below retail bar",
    "body": "Thin image sets beside rich specification content from local brands."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion dependence",
    "body": "Sales only on mega-sale events because full-price listings never earned visibility."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Delivery promises broken",
    "body": "Bulky dispatch and installation slots that miss move-in deadlines."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Mega sales missed",
    "body": "618 and Double 11 arriving with no stock, content or service plan."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Returns eating margin",
    "body": "Fault, fit and installation returns unplanned in pricing."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Slow customer care",
    "body": "Specification and warranty questions answered late in Chinese."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Hero models out of stock",
    "body": "Best sellers unavailable in peak while slow variants fill the warehouse."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Accessories unattached",
    "body": "Mounts, cables, filters and extended warranty never merchandised together."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Suning Account Management",
    "body": "Onboarding case, range planning and the weekly trading rhythm once approved.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Listing & Catalog Management",
    "body": "Chinese titles, specifications, energy ratings and attributes completed properly."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Suning SEO & Discovery",
    "body": "Keyword research for how Chinese shoppers search products and specifications.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Promotions & Mega Sales",
    "body": "Deal events and visibility where eligible, modelled against net margin.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "618 & Double 11 Management",
    "body": "China's mega-sale peaks planned with stock and installation capacity ready."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Photography & Creative",
    "body": "Specification graphics and lifestyle imagery that hold their own beside local brands.",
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
    "body": "Sell-through by model and season, plus a route across China channels.",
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
      "Competitor range and price analysis in your category",
      "Certification, energy and attribute requirement mapping"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Chinese titles with brand, model and key specification clear",
      "Full specifications, compatibility and what's-in-the-box detail",
      "Warranty, installation and energy information stated plainly",
      "Copy written for shoppers comparing across China retail"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalogue Structure",
    "items": [
      "Variants grouped the way shoppers filter — capacity, size, colour",
      "Category placement matched to Suning range architecture",
      "Imagery standards for specification comparison",
      "Core models versus mega-sale hero lines"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Sell-through tracking by model, variant and price band",
      "Returns-reason analysis feeding listing fixes",
      "Slow model markdown and re-presentation cycle",
      "Continuous updates on a documented cycle"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Account management — onboarding file, brand and certification presentation",
    "Catalogue maintenance, specification and seasonal refreshes included",
    "Pricing and competitor monitoring across China electronics retail"
  ],
  [
    "Customer-service coordination in Chinese within retail response standards",
    "Operational monitoring — dispatch, delivery, installation and ratings",
    "Returns, faults and warranty handling with root-cause tracking"
  ],
  [
    "Promotion and mega-sale maintenance",
    "Performance reporting on sell-through, returns and net margin",
    "Ongoing optimization queued weekly and prioritised by revenue impact"
  ]
];

const organicLists: string[][] = [
  [
    "Keyword research from Chinese shopper search behaviour",
    "Title optimization with product and specification terms up front",
    "Attribute completeness, which feeds search filtering"
  ],
  [
    "Category placement and variant structure done properly",
    "Imagery quality as a click-through factor in grids",
    "Ratings and review volume as standing visibility inputs"
  ],
  [
    "Price position against comparable China retail ranges",
    "Seasonal content refreshed ahead of 618 and Double 11",
    "Competitor tracking across China marketplaces and retailers"
  ]
];

const paidLists: string[][] = [
  [
    "Deal-event offer construction by margin and stock position",
    "Sponsored placements where eligible, tested by category",
    "Bundle pricing that attaches accessories and warranty"
  ],
  [
    "Campaign timing built around 618, Double 11 and seasonal appliance demand",
    "Retail-grade Chinese creative and copy for every event",
    "Launch support separated from evergreen trading activity"
  ],
  [
    "Discount depth modelled against returns and installation costs",
    "Channel-level budget split across Suning and other China channels",
    "Promotion measured against net margin, not headline revenue"
  ]
];

const healthLists: string[][] = [
  [
    "Ratings, reviews and customer-service monitoring",
    "Listing status — rejected, flagged or non-compliant products",
    "Dispatch, delivery and installation performance tracking"
  ],
  [
    "Returns and faults tracking with cause analysis by model",
    "Stock and sell-through monitoring by line and season",
    "Pricing monitoring across China retail competitors"
  ],
  [
    "Certification, labelling and product-data maintenance",
    "Mega-sale calendar awareness",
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
    "img": "/images/elc-specification.webp",
    "alt": "A phone, mouse and stylus laid out on a desk for comparison",
    "title": "Specification comparison"
  },
  {
    "img": "/images/uk-ind-electronics.webp",
    "alt": "Headphones and round speakers arranged on slatted wooden shelving",
    "title": "Tech category edit"
  },
  {
    "img": "/images/ind-ind-electronics.webp",
    "alt": "Headphones and speakers displayed on a retail wall",
    "title": "Audio wall display"
  },
  {
    "img": "/images/elc-acquisition-2.webp",
    "alt": "Wireless headphones beside a closed laptop and phone",
    "title": "Connected devices"
  },
  {
    "img": "/images/case-kitchenary.webp",
    "alt": "Red cookware on a hob in a bright kitchen",
    "title": "Kitchen appliances"
  },
  {
    "img": "/images/uk-hero.webp",
    "alt": "Workers walking a warehouse aisle stacked with boxes",
    "title": "Fulfilment network"
  },
  {
    "img": "/images/ind-channel-store.webp",
    "alt": "A seller packing online orders beside a laptop",
    "title": "Seller operations"
  }
];

const creativeLists: string[][] = [
  [
    "Retail-grade hero imagery, not just packshots",
    "Specification and scale graphics in Chinese that prevent returns",
    "What's-in-the-box and compatibility visuals",
    "Lifestyle context for home and tech lines"
  ],
  [
    "Colour-accurate imagery across every variant",
    "Mega-sale campaign and deal-event creative",
    "Brand presentation maintained to retail standard",
    "Short product clips for feature-led lines"
  ]
];

const journeyLabels = [
  "Spec search",
  "Product page",
  "Install check",
  "Service repeat"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Price against comparable China retail ranges",
      "Range architecture, core models beside mega-sale heroes",
      "Promotion depth planned, not panicked"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Imagery that survives grid comparison",
      "Specification and compatibility clarity in Chinese",
      "Stock availability kept honest in peak"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Ratings and responsive Chinese customer care",
      "Delivery and installation promises kept",
      "Warranty and returns explained before purchase"
    ]
  },
  {
    "title": "Retention",
    "items": [
      "Seasonal model drops shoppers return for",
      "Accessory and consumable replenishment",
      "Service quality that earns the second purchase"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "Range & certification",
  "Catalogue ready",
  "Season launch",
  "Mega sale",
  "Post-peak"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "China Retail Calendar",
    "items": [
      "618 and Double 11 planned well ahead",
      "Ranges built around seasonal appliance demand",
      "Stock and installation planning against peak demand"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion Mechanics",
    "items": [
      "Deal construction with modelled net margin",
      "Markdown cadence by model, not blanket cuts",
      "Price monitoring across China channels during events"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Campaign Traffic",
    "items": [
      "Visibility scaled for event windows",
      "Imagery and title refresh ahead of peak",
      "New-model support inside event traffic"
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
    "body": "Onboarding readiness, category fit, catalogue quality, pricing, imagery, fulfilment and returns. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Chinese keyword research, competitor range analysis, plus a margin model with fees and returns in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan around the China retail calendar, with named owners and target metrics."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Fix catalogue, Chinese specifications and imagery before pushing promotions."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Mega-sale events and visibility timed to peak demand, scaled into it."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Ratings, installation and returns monitored weekly, then scaling — more categories, or adjacent China channels."
  }
];

const fitRows = [
  {
    "goal": "Get accepted and launch",
    "fit": "Onboarding readiness — category-fit case, catalogue and certification file."
  },
  {
    "goal": "Fix listings that do not convert",
    "fit": "Catalogue management — Chinese specifications, imagery, titles and variants."
  },
  {
    "goal": "Improve site discovery",
    "fit": "Suning SEO plus category placement and attribute completeness."
  },
  {
    "goal": "Increase full-price sales",
    "fit": "Catalogue optimization plus presentation plus promotions, in that order."
  },
  {
    "goal": "Win mega sales",
    "fit": "Stock, content and deal planning for 618 and Double 11."
  },
  {
    "goal": "Protect ratings",
    "fit": "Chinese customer care, dispatch discipline and installation promises kept."
  },
  {
    "goal": "Clear slow models",
    "fit": "Markdown cadence, re-presentation and bundle offers for aged stock."
  },
  {
    "goal": "Expand across China retail",
    "fit": "Multi-channel strategy across Suning, Tmall Global and your own store on one catalogue plan."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-plug",
    "title": "Electronics-Category Focus",
    "body": "Shoppers compare specifications line by line, and we build listings that win that comparison."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About Curation",
    "body": "Acceptance sits with Suning; we prepare you properly and say so before you spend anything."
  },
  {
    "icon": "fa-solid fa-language",
    "title": "Chinese Content Discipline",
    "body": "Local-language specifications and creative treated as conversion work."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "We Protect Ratings",
    "body": "Service, installation and returns monitored weekly, because trust gates repeat buying."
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
    "body": "Suning alongside Tmall Global and your own store, with catalogue and pricing kept in harmony."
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
    "name": "VoltEdge Audio",
    "sub": "Suning — headphones & audio",
    "img": "/images/ind-case-vac.webp",
    "alt": "Black wireless headphones on a bright yellow background",
    "gallery": "VoltEdge specification rebuild",
    "challenge": "Strong product, thin Chinese content: no specification tables and imagery that lost every grid comparison.",
    "services": "Catalogue, imagery and mega-sale planning.",
    "strategy": "Rebuild listings with full Chinese specifications and retail-grade imagery, then plan Double 11 stock a quarter out.",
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
    "name": "HomeCool Appliances",
    "sub": "Suning — cooling & home appliances",
    "img": "/images/uk-case-nutriblend.webp",
    "alt": "A shop assistant helping a customer pay at a store counter",
    "gallery": "HomeCool seasonal range edit",
    "challenge": "Slow variants tying up cash and summer cooling demand missed because drops were never ready.",
    "services": "Range operations, campaigns and analytics.",
    "strategy": "Variant-level markdown cadence, seasonal ranges planned ahead, and installation capacity booked early.",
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
    "name": "KitchenPro China",
    "sub": "Suning — small kitchen appliances",
    "img": "/images/ind-journey-deliver.webp",
    "alt": "A courier handing parcels to a customer at her front door",
    "gallery": "KitchenPro deal-event creative",
    "challenge": "Sales only on mega-sale events, with accessories unattached and hero models out of stock in peak.",
    "services": "Merchandising, availability and promotions.",
    "strategy": "Accessory attachment, peak availability planning, and promotion timing matched to the China calendar.",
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
    <div className="sun-card-head">
      <span className="sun-tile sun-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="sun-list-card">
      <div className="sun-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function SuningSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero sun-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Suning Seller Management</Pill>
              <h1>Suning Seller Management for Electronics & Appliance Brands</h1>
              <p className="lead">Suning is one of China's long-standing electronics and appliance retailers, with online trading backed by physical stores and service networks. That heritage sets the bar: category fit, specification accuracy, Chinese-language content and installation capability decide who trades, and after-sales service decides the review. We prepare electronics and appliance brands for that model and run the catalogue like a Chinese retail concession, mega sales included.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row sun-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Suning audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="sun-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/elc-hero.webp"
                  alt="A retail display of headphones, audio devices and a speaker"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="sun-hero-stats">
                {heroStats.map((s) => (
                  <div className="sun-hero-stat" key={s.label}>
                    <span className="sun-hero-stat-icon">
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
      <section className="section sun-page">
        <div className="container">
          <div className="sun-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Suning seller challenges we solve</h2>
            <p className="lead">Appliance shoppers compare specifications line by line and remember service failures. Most stalled Suning brands have a fit, specification or service problem long before price is the issue.</p>
          </div>
          <div className="sun-prob-grid">
            {problems.map((pr) => (
              <article className="sun-prob-card" key={pr.title}>
                <span className="sun-tile sun-tile-orange sun-tile-lg">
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
      <section className="section section-soft sun-page">
        <div className="container">
          <div className="sun-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Suning services</h2>
            <p className="lead">Eight services covering the whole electronics operation. On Suning, category fit, specification accuracy and service capability gate everything else, so that is where the work starts.</p>
          </div>
          <div className="sun-services-grid">
            {services.map((sv) => (
              <article className="sun-service-card" key={sv.num}>
                <p className="sun-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="sun-closing">Selling electronics in China elsewhere too? See <Link href="/tmall-global-seller-management/">Tmall Global</Link> or <Link href="/platforms/">all platforms we support</Link>.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft sun-page">
        <div className="container">
          <div className="sun-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">The daily operational work. Installation-slot reliability and Chinese customer-care speed are the two things that most often hold a seller back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="sun-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to Suning.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section sun-page">
        <div className="container">
          <div className="sun-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Catalogue work is unusually front-loaded, because curated acceptance and specification-led comparison both judge the listing before the shopper does.</p>
          </div>
          <div className="sun-ops-grid">
            {catalogCards.map((c) => (
              <article className="sun-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="sun-closing">On the last few electronics brands we reviewed, most listings had no proper specification table in Chinese. Adding one is usually free conversion and fewer returns.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft sun-page">
        <div className="container">
          <div className="sun-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Suning search &amp; organic visibility</h2>
            <p className="lead">Suning discovery mixes site search, category browsing, mega-sale events and store-backed trust. Keywords alone address one of four.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="sun-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  sun-page">
        <div className="container">
          <div className="sun-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Suning advertising &amp; paid growth</h2>
            <p className="lead">Paid and promotional levers around Suning centre on mega-sale events, seasonal campaigns and sponsored visibility where eligible. Timing them to the China retail calendar matters more than spend.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="sun-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft sun-page">
        <div className="container">
          <div className="sun-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">Presentation is the showroom in electronics comparison. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="sun-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="sun-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="sun-bullets-card">
            <div className="sun-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="sun-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section sun-page sun-navy">
        <div className="container">
          <div className="sun-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control checkout, so optimization means everything upstream — and on Suning, specification clarity, price and service confidence do much of the selling.</p>
          </div>
          <div className="sun-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="sun-journey-item">
                <h4 className="sun-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right sun-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="sun-conv-grid">
            {conversionCards.map((c) => (
              <article className="sun-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list sun-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="sun-closing sun-closing-navy">A brand that only trades on mega-sale events quietly trains shoppers to wait. Building full-price visibility is often worth more than deeper discounts.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  sun-page">
        <div className="container">
          <div className="sun-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Marketplace operations &amp; seller performance</h2>
            <p className="lead">The monitoring layer. Ratings, installation performance and returns outcomes affect buyer trust and seller standing directly.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section sun-page">
        <div className="container">
          <div className="sun-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; regional peaks</h2>
            <p className="lead">The China retail calendar concentrates around 618, Double 11, Double 12, Lunar New Year and seasonal appliance demand — air conditioning in summer, heating in winter. Planning range and stock around them decides a large share of the year.</p>
          </div>
          <div className="sun-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="sun-timeline-item">
                <h4 className="sun-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right sun-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="sun-ops-grid">
            {campaignCards.map((c) => (
              <article className="sun-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="sun-closing">Peak moments are won on catalogue, stock and installation preparation, not last-minute price cuts. Treating Double 11 as a normal week is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft sun-page">
        <div className="container">
          <div className="sun-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Suning growth process</h2>
            <p className="lead">Six steps. Category fit, certification evidence and catalogue quality sit at the front, because nothing else can start until the brand is approved and products are shoppable.</p>
          </div>
          <div className="sun-steps-grid">
            {steps.map((st) => (
              <article className="sun-step-card" key={st.num}>
                <p className="sun-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="sun-closing">Promoting a thin catalogue harder is the most common wasted effort on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section sun-page">
        <div className="container">
          <div className="sun-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Suning services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most brands need two of these, not eight.</p>
          </div>
          <div className="sun-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`sun-compare-row${i % 2 === 1 ? " sun-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft sun-page">
        <div className="container">
          <div className="sun-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Suning</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="sun-why-grid">
            {whyUs.map((w) => (
              <article className="sun-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section sun-page">
        <div className="container">
          <div className="sun-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Suning results &amp; case studies</h2>
            <p className="lead">Three electronics brands with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="sun-case-grid">
            {cases.map((c) => (
              <article className="sun-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="sun-case-sub">{c.sub}</p>
                <Image className="sun-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="sun-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="sun-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="sun-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="sun-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="sun-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="sun-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="sun-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row sun-case-btns">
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
      <section className="section sun-page">
        <div className="container">
          <div className="sun-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Suning FAQs</h2>
            <p className="lead">Eight questions that come up in most Suning conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section sun-page final-cta-blue sun-cta">
        <div className="container">
          <h2>Find out what your brand could do on Suning</h2>
          <p className="lead">Book a Suning audit. We will review onboarding readiness, category fit, catalogue quality, pricing, imagery, fulfilment, installation and returns, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row sun-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Suning audit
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

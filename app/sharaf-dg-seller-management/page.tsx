import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Sharaf DG Seller Management Agency | Gulf Electronics Marketplace Growth",
  description: "Sharaf DG seller management for electronics brands in the UAE and Gulf: marketplace onboarding readiness, English and Arabic catalogue content, promotions, fulfilment and service.",
  alternates: { canonical: "https://dazzlecommerce.com/sharaf-dg-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/sharaf-dg-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Sharaf DG Seller Management Agency | Gulf Electronics Marketplace Growth",
    description: "Sharaf DG seller management for electronics brands in the UAE and Gulf: marketplace onboarding readiness, English and Arabic catalogue content, promotions, fulfilment and service.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sharaf DG Seller Management Agency | Gulf Electronics Marketplace Growth",
    description: "Sharaf DG seller management for electronics brands in the UAE and Gulf: marketplace onboarding readiness, English and Arabic catalogue content, promotions, fulfilment and service.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Do listings need Arabic?",
    "a": "Strongly recommended. Gulf shoppers search and build trust in both English and Arabic; bilingual titles and specifications earn clicks that English-only listings miss."
  },
  {
    "q": "How do Sharaf DG fees and terms work?",
    "a": "There is no single rate card to quote honestly: commission and any fulfilment, payment or campaign costs vary by category and agreement. We model net margin per product on the actual terms offered before any range is committed, rather than quoting generic percentages."
  },
  {
    "q": "What categories fit Sharaf DG best?",
    "a": "Lines that match how Gulf electronics shoppers already use the platform — smartphones, televisions, laptops, appliances, gaming, audio and smart-home lines among them — with a clear price and presentation story. If your range does not fit, we will tell you before you spend on onboarding."
  },
  {
    "q": "Why are our products visible but not selling?",
    "a": "Usually presentation and comparison: thin detail, weak imagery, or price and availability that lose against established sellers. Gulf electronics shoppers compare quickly, and listings that withhold detail get skipped."
  },
  {
    "q": "Who handles fulfilment, returns and customer care?",
    "a": "That depends on the model agreed, but standards are set by fast home delivery, store collection where offered, and installation on large appliances. We coordinate dispatch, delivery performance, returns and customer care monitoring so promises made on the listing are kept."
  },
  {
    "q": "What warranty story do shoppers expect?",
    "a": "Official regional warranty, stated plainly, with service routes explained. Grey-market pricing without that story loses against retail listings."
  },
  {
    "q": "Who owns the Sharaf DG account and catalogue?",
    "a": "You do, always. The account, catalogue, ratings and trading history sit with your business. We operate as your partner with the access you grant, and documentation stays with you if the relationship ends."
  },
  {
    "q": "Which Gulf markets does this cover?",
    "a": "Sharaf DG trades across the UAE and wider Gulf; exact marketplace availability by country and category is confirmed during onboarding, and we plan per market."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-store",
    "value": "Curated",
    "label": "Marketplace onboarding"
  },
  {
    "icon": "fa-solid fa-language",
    "value": "EN + Arabic",
    "label": "Catalogue content"
  },
  {
    "icon": "fa-solid fa-bolt",
    "value": "Faster",
    "label": "Peak sell-through"
  },
  {
    "icon": "fa-solid fa-star",
    "value": "Steadier",
    "label": "Ratings & service"
  }
];

const heroChecks = [
  "Honest model first: we build the onboarding and range case for the Gulf, and Sharaf DG decides who is accepted and in which categories",
  "Catalogue in English and Arabic for shoppers comparing model numbers, warranty and delivery speed",
  "Pricing modelled after commission, delivery, installation and returns, so White Friday volume is also profitable"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "No Gulf range case",
    "body": "Approaching Sharaf DG with a generic deck and no UAE or Gulf range-fit story."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "Arabic content missing",
    "body": "English-only listings in a market where Arabic search and trust matter."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Model numbers buried",
    "body": "Titles without the exact model, storage or screen size buyers search by."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Warranty unclear",
    "body": "No official-warranty signal beside retail listings that state it clearly."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Imagery below retail bar",
    "body": "Thin image sets beside Sharaf DG retail content, losing every comparison."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Installation vague",
    "body": "Large appliances with no clear delivery, installation or removal story."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Promotion dependence",
    "body": "Sales only on campaign events because full-price listings never earned visibility."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Peak stock gaps",
    "body": "White Friday and Ramadan arriving with hero lines out of stock."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Returns unpriced",
    "body": "Electronics returns and warranty costs left out of pricing."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Slow customer care",
    "body": "Questions answered late, in a market used to mall-grade service."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "Accessories unattached",
    "body": "Protection, cases and cables never merchandised with the device."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Grey-market pricing",
    "body": "Prices set against grey imports with no warranty story to justify the gap."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Sharaf DG Account Management",
    "body": "Onboarding case, range planning and the weekly trading rhythm once you are live in the UAE and Gulf.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Listing & Catalog Management",
    "body": "Titles, attributes and imagery completed to platform standard, in English and Arabic."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Sharaf DG SEO & Discovery",
    "body": "Keyword and discovery research for how Gulf electronics shoppers actually search and browse.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Promotions & Retail Media",
    "body": "Campaign and white friday mechanics, instalment-led offers where eligible, and accessory bundles, modelled against net margin.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Peak Season Management",
    "body": "Ramadan and eid, dubai shopping festival, white friday, back-to-school and summer cooling season planned with stock, content and service ready."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Photography & Creative",
    "body": "Imagery and content that holds its own beside established brands and retail presentation.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Conversion & Basket Optimization",
    "body": "Presentation clarity and cases, cables, protection plans and installation attached to the main product to complete baskets.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Channel Expansion",
    "body": "Sell-through by line and season, plus a route across adjacent channels in the UAE and Gulf.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Keyword research from Gulf electronics shoppers search behaviour",
      "Competitor range and price analysis across smartphones, televisions, laptops, appliances, gaming, audio and smart-home lines",
      "Category, compliance and attribute requirement mapping"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Titles built around brand plus model number, storage, screen size and capacity",
      "Full detail written in English and Arabic, not translated copy",
      "Warranty, care and safety information stated plainly",
      "Copy written for shoppers comparing across the UAE and Gulf"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalogue Structure",
    "items": [
      "Variants grouped the way shoppers filter and compare",
      "Category placement matched to platform architecture",
      "Imagery and content standards for side-by-side comparison",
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
    "Account management — onboarding file, range and brand presentation for the UAE and Gulf",
    "Catalogue maintenance and seasonal refreshes included",
    "Pricing and competitor monitoring across the UAE and Gulf"
  ],
  [
    "Customer service coordination within platform response standards",
    "Operational monitoring — fast home delivery, store collection where offered, and installation on large appliances",
    "Returns handling and root-cause tracking by product"
  ],
  [
    "Promotion and campaign maintenance",
    "Performance reporting on sell-through, returns and net margin",
    "Ongoing optimization queued weekly and prioritised by revenue impact"
  ]
];

const organicLists: string[][] = [
  [
    "Keyword research from Gulf electronics shoppers search behaviour",
    "Title optimization around brand plus model number, storage, screen size and capacity",
    "Attribute completeness, which feeds search filtering"
  ],
  [
    "Discovery planning across site and app search, category browsing, campaign pages and store-led demand",
    "Imagery quality as a click-through factor in grids",
    "Ratings and review volume as standing visibility inputs"
  ],
  [
    "Price position against comparable ranges in the UAE and Gulf",
    "Seasonal content refreshed ahead of peak events",
    "Competitor tracking across adjacent channels"
  ]
];

const paidLists: string[][] = [
  [
    "Campaign and white friday mechanics, instalment-led offers where eligible, and accessory bundles constructed by margin and stock position",
    "Sponsored or featured visibility where eligible, tested by category",
    "Offers that attach cases, cables, protection plans and installation attached to the main product"
  ],
  [
    "Campaign timing built around Ramadan and Eid, Dubai Shopping Festival, White Friday, back-to-school and summer cooling season",
    "Retail-grade creative and copy for every event",
    "Launch support separated from evergreen trading activity"
  ],
  [
    "Discount depth modelled against returns rate",
    "Budget split across Sharaf DG and adjacent channels in the UAE and Gulf",
    "Promotion measured against net margin, not headline revenue"
  ]
];

const healthLists: string[][] = [
  [
    "Ratings, reviews and customer-service monitoring",
    "Listing status — rejected, flagged or non-compliant products",
    "Delivery and service performance tracking: fast home delivery, store collection where offered, and installation on large appliances"
  ],
  [
    "Returns tracking with cause analysis by product",
    "Stock and sell-through monitoring by line and season",
    "Pricing monitoring across competitors in the UAE and Gulf"
  ],
  [
    "Compliance maintenance: UAE and Gulf product safety and conformity requirements, Arabic labelling where required, and warranty terms",
    "Campaign and peak calendar awareness",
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
    "alt": "A laptop, mouse and phone laid out on a desk for comparison",
    "title": "Specification comparison"
  },
  {
    "img": "/images/dub-ind-electronics.webp",
    "alt": "Televisions and home electronics in a Gulf retail store",
    "title": "Gulf electronics range"
  },
  {
    "img": "/images/dub-ind-home.webp",
    "alt": "A modern Gulf home interior with appliances",
    "title": "Home & appliances"
  },
  {
    "img": "/images/uk-ind-electronics.webp",
    "alt": "Headphones and round speakers arranged on slatted wooden shelving",
    "title": "Audio category edit"
  },
  {
    "img": "/images/ind-ind-electronics.webp",
    "alt": "Consumer electronics arranged for an online storefront",
    "title": "Device merchandising"
  },
  {
    "img": "/images/dub-journey-delivery.webp",
    "alt": "A courier delivering a parcel in a Gulf city",
    "title": "Fast Gulf delivery"
  },
  {
    "img": "/images/dub-channel-store.webp",
    "alt": "A seller preparing online orders in a stockroom",
    "title": "Seller operations"
  }
];

const creativeLists: string[][] = [
  [
    "Retail-grade hero imagery, not just packshots",
    "Detail and scale graphics that prevent returns",
    "What's-included and compatibility visuals",
    "Lifestyle context for smartphones, televisions, laptops, appliances, gaming, audio and smart-home lines"
  ],
  [
    "Colour-accurate imagery across every variant",
    "Peak-season campaign and event creative",
    "Brand presentation in English and Arabic to platform standard",
    "Short product clips for feature-led lines"
  ]
];

const journeyLabels = [
  "Search & discovery",
  "Product page",
  "Availability & delivery",
  "Repeat purchase"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Price against comparable ranges in the UAE and Gulf",
      "Range architecture, core lines beside promotional heroes",
      "Promotion depth planned, not panicked"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Imagery that survives grid comparison",
      "Detail clarity in English and Arabic",
      "Stock availability kept honest in peak"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Official warranty, clear installation options and delivery dates that hold",
      "Delivery promises kept",
      "Returns explained before purchase: electronics returns, dead-on-arrival handling and warranty claims"
    ]
  },
  {
    "title": "Retention",
    "items": [
      "Seasonal drops shoppers return for",
      "Replenishment and cases, cables, protection plans and installation attached to the main product",
      "Quality that earns the second purchase"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "Range & compliance",
  "Catalogue ready",
  "Season launch",
  "Peak event",
  "Post-peak"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "The uae and gulf Retail Calendar",
    "items": [
      "Ramadan and eid, dubai shopping festival, white friday, back-to-school and summer cooling season planned ahead",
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
      "Price monitoring across channels during events"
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
    "body": "Onboarding readiness, range fit, catalogue quality, pricing, imagery, fulfilment and returns for the UAE and Gulf. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Local keyword research, competitor range analysis, plus a margin model with fees and returns in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan around Ramadan and Eid, Dubai Shopping Festival, White Friday, back-to-school and summer cooling season, with named owners and target metrics."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Fix catalogue, imagery and detail before pushing promotions."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Campaigns and visibility timed to White Friday, scaled into demand."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Ratings, delivery and returns monitored weekly, then scaling — more categories, or adjacent channels in the UAE and Gulf."
  }
];

const fitRows = [
  {
    "goal": "Get accepted and launch",
    "fit": "Onboarding readiness — range-fit case, catalogue and compliance file for the UAE and Gulf."
  },
  {
    "goal": "Fix listings that do not convert",
    "fit": "Catalogue management — detail, imagery, titles and variants."
  },
  {
    "goal": "Improve platform discovery",
    "fit": "Sharaf DG SEO plus category placement and attribute completeness."
  },
  {
    "goal": "Increase full-price sales",
    "fit": "Catalogue optimization plus presentation plus promotions, in that order."
  },
  {
    "goal": "Win peak season",
    "fit": "Stock, content and deal planning for White Friday."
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
    "goal": "Expand across the UAE and Gulf",
    "fit": "Multi-channel strategy across Sharaf DG, noon and your own store on one catalogue plan."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-store",
    "title": "The uae and gulf Focus",
    "body": "Gulf electronics shoppers compare on detail, price and availability, and we build listings that win that comparison."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About Curation",
    "body": "Marketplace acceptance, category access and seller terms sit with sharaf dg; we prepare you properly and say so before you spend anything."
  },
  {
    "icon": "fa-solid fa-language",
    "title": "Local-Language Content",
    "body": "Catalogue and service in English and Arabic, written natively rather than translated."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "We Protect Ratings",
    "body": "Service, delivery and returns monitored weekly, because trust gates repeat buying."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Peak Calendar Discipline",
    "body": "Ramadan and eid, dubai shopping festival, white friday, back-to-school and summer cooling season planned well ahead rather than reactively."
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
    "body": "Sharaf DG alongside noon and your own store, with catalogue and pricing kept in harmony."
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
    "name": "Marina Audio Trading",
    "sub": "Sharaf DG — headphones & audio",
    "img": "/images/elc-acquisition-2.webp",
    "alt": "Wireless headphones beside a closed laptop",
    "gallery": "Arabic catalogue rebuild",
    "challenge": "English-only, specification-thin listings losing to retail content in every comparison.",
    "services": "Catalogue localisation, imagery and peak planning.",
    "strategy": "Rebuild listings in English and Arabic with full specifications, then plan White Friday stock ahead.",
    "result": "Conversion and peak sell-through up, returns down on core lines.",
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
    "name": "Jebel Ali Home Living",
    "sub": "Sharaf DG — appliances",
    "img": "/images/dub-case-kitchenary.webp",
    "alt": "Modern kitchen appliances in a bright Gulf home",
    "gallery": "Installation-led listings",
    "challenge": "Large appliances listed with no installation or removal story, so shoppers chose retail offers instead.",
    "services": "Catalogue, merchandising and fulfilment messaging.",
    "strategy": "Installation and warranty stated on every listing, accessories attached, campaign timing matched to Ramadan.",
    "result": "Larger baskets and steadier full-price mix through peak.",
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
  },
  {
    "name": "Deira Cooling Co.",
    "sub": "Sharaf DG — climate & home comfort",
    "img": "/images/dub-case-vac.webp",
    "alt": "Home comfort appliances in a modern apartment",
    "gallery": "Summer season plan",
    "challenge": "Summer cooling demand missed because stock and content landed after temperatures rose.",
    "services": "Range operations, campaigns and analytics.",
    "strategy": "Seasonal range planned ahead with installation capacity booked and markdown cadence on aged models.",
    "result": "Seasonal sell-through improved and stock age fell.",
    "metrics": [
      {
        "value": "Lower",
        "label": "Stock age"
      },
      {
        "value": "Higher",
        "label": "Season margin"
      },
      {
        "value": "More",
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
    <div className="sdg-card-head">
      <span className="sdg-tile sdg-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="sdg-list-card">
      <div className="sdg-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function SharafDgSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero sdg-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Sharaf DG Seller Management</Pill>
              <h1>Sharaf DG Seller Management for Electronics Brands in the Gulf</h1>
              <p className="lead">Sharaf DG is one of the Gulf's best-known electronics retailers, with stores across the UAE and the region and a marketplace that puts third-party sellers beside its own retail range. Gulf shoppers compare specifications, warranty and delivery speed hard — and they expect service to match the store experience. We prepare brands for that bar and run the catalogue like a Gulf electronics concession, peak events included.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row sdg-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Sharaf DG audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="sdg-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/dub-commerce-mall.webp"
                  alt="A modern shopping mall interior in the Gulf"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="sdg-hero-stats">
                {heroStats.map((s) => (
                  <div className="sdg-hero-stat" key={s.label}>
                    <span className="sdg-hero-stat-icon">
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
      <section className="section sdg-page">
        <div className="container">
          <div className="sdg-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Sharaf DG seller challenges we solve</h2>
            <p className="lead">Sharaf DG rewards brands that fit how Gulf electronics shoppers already shop and can service them at platform speed. Most stalled sellers have an onboarding, content or fulfilment problem long before price is the issue.</p>
          </div>
          <div className="sdg-prob-grid">
            {problems.map((pr) => (
              <article className="sdg-prob-card" key={pr.title}>
                <span className="sdg-tile sdg-tile-orange sdg-tile-lg">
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
      <section className="section section-soft sdg-page">
        <div className="container">
          <div className="sdg-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Sharaf DG services</h2>
            <p className="lead">Eight services covering the whole operation in the UAE and Gulf. On Sharaf DG, acceptance, range fit and service capability gate everything else, so that is where the work starts.</p>
          </div>
          <div className="sdg-services-grid">
            {services.map((sv) => (
              <article className="sdg-service-card" key={sv.num}>
                <p className="sdg-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="sdg-closing">Selling in the UAE and Gulf elsewhere too? See <Link href="/noon-seller-management/">noon</Link> or <Link href="/platforms/">all platforms we support</Link>.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft sdg-page">
        <div className="container">
          <div className="sdg-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">The daily operational work. Availability in peak and service speed are the two things that most often hold a seller back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="sdg-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to Sharaf DG.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section sdg-page">
        <div className="container">
          <div className="sdg-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Catalogue work is unusually front-loaded, because curated acceptance and comparison-led shopping both judge the listing before the shopper does — in English and Arabic.</p>
          </div>
          <div className="sdg-ops-grid">
            {catalogCards.map((c) => (
              <article className="sdg-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="sdg-closing">On the last few brands we took on, most listings were missing the detail shoppers compare on. Completing it is usually free conversion and fewer returns.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft sdg-page">
        <div className="container">
          <div className="sdg-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Sharaf DG search &amp; organic visibility</h2>
            <p className="lead">Sharaf DG discovery mixes site and app search, category browsing, campaign pages and store-led demand. Keywords alone address only part of it.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="sdg-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  sdg-page">
        <div className="container">
          <div className="sdg-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Sharaf DG advertising &amp; paid growth</h2>
            <p className="lead">Paid and promotional levers around Sharaf DG centre on campaign and White Friday mechanics, instalment-led offers where eligible, and accessory bundles. Timing them to the local calendar matters more than spend.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="sdg-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft sdg-page">
        <div className="container">
          <div className="sdg-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">Presentation is the storefront in the UAE and Gulf comparison shopping. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="sdg-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="sdg-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="sdg-bullets-card">
            <div className="sdg-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="sdg-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section sdg-page sdg-navy">
        <div className="container">
          <div className="sdg-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control checkout, so optimization means everything upstream — and on Sharaf DG, detail clarity, price and availability do much of the selling.</p>
          </div>
          <div className="sdg-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="sdg-journey-item">
                <h4 className="sdg-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right sdg-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="sdg-conv-grid">
            {conversionCards.map((c) => (
              <article className="sdg-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list sdg-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="sdg-closing sdg-closing-navy">A brand that only trades on promotions quietly trains shoppers to wait. Building full-price visibility is often worth more than deeper discounts.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  sdg-page">
        <div className="container">
          <div className="sdg-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Marketplace operations &amp; seller performance</h2>
            <p className="lead">The monitoring layer. Ratings, delivery performance and returns outcomes affect buyer trust and seller standing directly.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section sdg-page">
        <div className="container">
          <div className="sdg-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; regional peaks</h2>
            <p className="lead">The calendar in the UAE and Gulf concentrates around Ramadan and Eid, Dubai Shopping Festival, White Friday, back-to-school and summer cooling season. Planning range and stock around them decides a large share of the year.</p>
          </div>
          <div className="sdg-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="sdg-timeline-item">
                <h4 className="sdg-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right sdg-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="sdg-ops-grid">
            {campaignCards.map((c) => (
              <article className="sdg-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="sdg-closing">Peak moments are won on catalogue and stock preparation, not last-minute price cuts. Treating White Friday as a normal week is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft sdg-page">
        <div className="container">
          <div className="sdg-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Sharaf DG growth process</h2>
            <p className="lead">Six steps. Acceptance, range fit and catalogue quality sit at the front, because nothing else can start until the brand is approved and products are shoppable.</p>
          </div>
          <div className="sdg-steps-grid">
            {steps.map((st) => (
              <article className="sdg-step-card" key={st.num}>
                <p className="sdg-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="sdg-closing">Promoting a thin catalogue harder is the most common wasted effort on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section sdg-page">
        <div className="container">
          <div className="sdg-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Sharaf DG services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most brands need two of these, not eight.</p>
          </div>
          <div className="sdg-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`sdg-compare-row${i % 2 === 1 ? " sdg-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft sdg-page">
        <div className="container">
          <div className="sdg-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Sharaf DG</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="sdg-why-grid">
            {whyUs.map((w) => (
              <article className="sdg-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section sdg-page">
        <div className="container">
          <div className="sdg-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Sharaf DG results &amp; case studies</h2>
            <p className="lead">Three brands in the UAE and Gulf with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="sdg-case-grid">
            {cases.map((c) => (
              <article className="sdg-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="sdg-case-sub">{c.sub}</p>
                <Image className="sdg-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="sdg-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="sdg-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="sdg-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="sdg-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="sdg-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="sdg-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="sdg-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row sdg-case-btns">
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
      <section className="section sdg-page">
        <div className="container">
          <div className="sdg-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Sharaf DG FAQs</h2>
            <p className="lead">Eight questions that come up in most Sharaf DG conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section sdg-page final-cta-blue sdg-cta">
        <div className="container">
          <h2>Find out what your brand could do on Sharaf DG</h2>
          <p className="lead">Book a Sharaf DG audit. We will review onboarding readiness, range fit, catalogue quality, pricing, imagery, fulfilment and returns for the UAE and Gulf, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row sdg-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Sharaf DG audit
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

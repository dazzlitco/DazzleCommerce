import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "CDON Seller Management Agency | Nordic Marketplace Growth",
  description: "CDON seller management for brands in the Nordics: marketplace onboarding, local-language catalogue content, VAT and compliance, promotions and seasonal trading.",
  alternates: { canonical: "https://dazzlecommerce.com/cdon-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/cdon-seller-management/",
    siteName: "Dazzle Commerce",
    title: "CDON Seller Management Agency | Nordic Marketplace Growth",
    description: "CDON seller management for brands in the Nordics: marketplace onboarding, local-language catalogue content, VAT and compliance, promotions and seasonal trading.",
  },
  twitter: {
    card: "summary_large_image",
    title: "CDON Seller Management Agency | Nordic Marketplace Growth",
    description: "CDON seller management for brands in the Nordics: marketplace onboarding, local-language catalogue content, VAT and compliance, promotions and seasonal trading.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Can anyone start selling on CDON?",
    "a": "CDON is a Nordic marketplace with selected merchants, and seller acceptance, category access and range fit sit with CDON. We prepare the merchant case, catalogue and compliance file so you present credibly, but we cannot guarantee acceptance or a start date."
  },
  {
    "q": "How do CDON fees work?",
    "a": "Expect category-dependent commission and possible service or fulfilment costs under the terms CDON offers you; rates are agreed per merchant and category rather than published as one flat tariff. We model net margin per product on the actual terms before any range is committed."
  },
  {
    "q": "What do we need for the Nordics specifically?",
    "a": "Plan for VAT arrangements in the Nordic markets you sell into — Sweden, Finland, Denmark and Norway each have their own rules, and Norway sits outside the EU — plus local-language listings and customer care, and packaging and product producer-responsibility registrations where they apply. We map them market by market before applying."
  },
  {
    "q": "What categories fit CDON best?",
    "a": "Consumer electronics, gaming, home and garden, beauty, sports and leisure, toys and media — broad everyday categories with a clear specification and value story. We will tell you plainly if your range does not fit."
  },
  {
    "q": "Why are our products visible but not selling?",
    "a": "Usually local relevance: listings only in English, missing specification or delivery detail, or prices that ignore local VAT and shipping expectations. Nordic shoppers compare delivery time and total price hard."
  },
  {
    "q": "Who handles delivery and returns?",
    "a": "That depends on the model agreed with CDON, but Nordic delivery expectations — clear timelines, pickup options and painless returns — set a high bar. We coordinate operations so the service promised on the listing is the service delivered."
  },
  {
    "q": "Who owns the CDON account and catalogue?",
    "a": "You do, always. The account, catalogue, ratings and trading history sit with your business. We operate as your partner with the access you grant, and documentation stays with you if the relationship ends."
  },
  {
    "q": "Can you run CDON alongside Amazon.se and local retailers?",
    "a": "Yes. One catalogue and stock pool can serve several Nordic channels, with language, pricing and promotions planned per market so channels do not undercut each other. See our platforms page for the wider picture."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-store",
    "value": "Selected",
    "label": "Merchant onboarding"
  },
  {
    "icon": "fa-solid fa-globe",
    "value": "Nordics",
    "label": "Multi-market reach"
  },
  {
    "icon": "fa-solid fa-language",
    "value": "Local language",
    "label": "Market-by-market"
  },
  {
    "icon": "fa-solid fa-chart-line",
    "value": "Season-led",
    "label": "Peak sell-through"
  }
];

const heroChecks = [
  "Honest model first: CDON merchant access is selective — category fit and service standards decide acceptance, and CDON makes that call",
  "Catalogue localised for the Nordic markets you trade in, with VAT, delivery and returns terms kept honest per country",
  "Pricing modelled after commission, fulfilment, returns and local compliance costs, so a busy peak season is also a profitable one"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "No onboarding strategy",
    "body": "Approaching CDON with a generic deck and no category-fit or service case, then hearing nothing back."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "Compliance gaps",
    "body": "Missing VAT setup or producer-responsibility registrations stalling merchant setup."
  },
  {
    "icon": "fa-solid fa-language",
    "title": "English-only listings",
    "body": "Copy that never speaks Swedish, Finnish, Danish or Norwegian to local shoppers."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Imagery below retail bar",
    "body": "Thin image sets beside rich marketplace content, quietly losing every comparison."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion dependence",
    "body": "Sales only during campaign events because full-price listings never earned visibility."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Delivery promises broken",
    "body": "Delivery times to Nordic addresses that do not match what the listing promised."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Peak season missed",
    "body": "Black Friday, Christmas and summer arriving with no stock or promo plan."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Returns eating margin",
    "body": "Cross-border returns and refurbishment unplanned in pricing."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Slow customer care",
    "body": "Delivery and product questions answered late or in the wrong language."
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
    "body": "Cases, cables, refills and warranties never merchandised with the main product."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "CDON Account Management",
    "body": "Onboarding case, range planning and the weekly trading rhythm once you are live.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Listing & Catalog Management",
    "body": "Local-language titles, specifications and imagery completed to retail standard."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "CDON SEO & Discovery",
    "body": "Keyword research for how Nordic shoppers search in each market.",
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
    "title": "Peak Season Management",
    "body": "Summer, Black Friday and Christmas planned with stock ready."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Photography & Creative",
    "body": "Retail-grade imagery and content that survives comparison.",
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
    "body": "Sell-through by product, market and season, plus a route across Nordic channels.",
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
      "Category, language and attribute requirement mapping per market"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Local-language titles with brand, product and key detail clear",
      "Full dimensions, specification and compatibility detail",
      "Delivery, returns and warranty information per market",
      "Copy written for shoppers comparing across Nordic retail"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalogue Structure",
    "items": [
      "Variants grouped the way shoppers filter — size, colour, capacity",
      "Category placement matched to CDON's range architecture",
      "Imagery and content standards for retail comparison",
      "Seasonal architecture, core products versus promotional heroes"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Sell-through tracking by product, market and price band",
      "Returns-reason analysis feeding listing fixes",
      "End-of-line markdown and re-presentation cycle",
      "Continuous updates on a documented cycle"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Account management — onboarding file, range and brand presentation",
    "Catalogue maintenance, localisations and seasonal refreshes included",
    "Pricing and competitor monitoring across Nordic retail"
  ],
  [
    "Customer service coordination in local languages",
    "Operational monitoring — dispatch, delivery, returns and ratings",
    "Returns handling and root-cause tracking by product and market"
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
    "Title optimization with product terms up front, per language",
    "Attribute completeness, which feeds search filtering"
  ],
  [
    "Category placement and variant structure done properly",
    "Imagery quality as a click-through factor in grids",
    "Ratings and review volume as standing visibility inputs"
  ],
  [
    "Price position against comparable Nordic ranges, VAT included",
    "Seasonal content refreshed ahead of peak events",
    "Competitor tracking across Nordic marketplaces and retailers"
  ]
];

const paidLists: string[][] = [
  [
    "Campaign-event offer construction by margin and stock position",
    "Sponsored placements where eligible, tested by category",
    "Bundle pricing that attaches accessories, refills and warranties"
  ],
  [
    "Campaign timing built around summer, Black Friday and Christmas",
    "Retail-grade creative and copy for every event, per language",
    "Launch support separated from evergreen trading activity"
  ],
  [
    "Discount depth modelled against returns and delivery costs",
    "Channel-level budget split across CDON and other Nordic channels",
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
    "img": "/images/bty-hero.webp",
    "alt": "Beauty and skincare bottles arranged on white shelves",
    "title": "Beauty & personal care"
  },
  {
    "img": "/images/fur-merchandising.webp",
    "alt": "White sofa and sculptural chairs in a bright living room",
    "title": "Home & living imagery"
  },
  {
    "img": "/images/elc-acquisition-2.webp",
    "alt": "Wireless headphones beside a closed laptop, phone and watch",
    "title": "Electronics range"
  },
  {
    "img": "/images/uk-ind-sports.webp",
    "alt": "People training with resistance bands in a fitness class",
    "title": "Sports & leisure"
  },
  {
    "img": "/images/jwl-hero.webp",
    "alt": "Gold bracelets displayed on stands in a jewellery boutique",
    "title": "Jewellery & accessories"
  },
  {
    "img": "/images/hlt-hero.webp",
    "alt": "Amber and white bottles lined up on a shelf",
    "title": "Health & wellness range"
  },
  {
    "img": "/images/fsh-insight-seo.webp",
    "alt": "Folded sweatshirt, sunglasses, cap and navy trainers on a pink background",
    "title": "Fashion & footwear"
  },
  {
    "img": "/images/ret-unbox.webp",
    "alt": "Hands opening a cardboard parcel with tissue paper",
    "title": "Nordic unboxing experience"
  }
];

const creativeLists: string[][] = [
  [
    "Retail-grade hero imagery, not just packshots",
    "Dimension and scale graphics that prevent returns",
    "What's-in-the-box and compatibility visuals",
    "Lifestyle context for home and leisure lines"
  ],
  [
    "Colour-accurate imagery across every variant",
    "Campaign and peak-season creative per market",
    "Brand presentation maintained to retail standard",
    "Short product clips for feature-led lines"
  ]
];

const journeyLabels = [
  "Search",
  "Price & delivery check",
  "Trust check",
  "Repeat purchase"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Price against comparable Nordic ranges, VAT included",
      "Range architecture, core products beside promotional heroes",
      "Promotion depth planned, not panicked"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Imagery that survives grid comparison",
      "Specification and dimension clarity in local language",
      "Stock availability kept honest in peak"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Ratings and responsive local-language customer care",
      "Delivery and returns promises kept",
      "Warranty and returns process explained before purchase"
    ]
  },
  {
    "title": "Retention",
    "items": [
      "Seasonal ranges shoppers return for",
      "Refill and accessory replenishment",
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
    "title": "Nordic Retail Calendar",
    "items": [
      "Summer, Black Friday and Christmas planned ahead",
      "Ranges built around seasonal Nordic demand",
      "Stock and delivery capacity planned against peak demand"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion Mechanics",
    "items": [
      "Deal construction with modelled net margin",
      "Markdown cadence by product, not blanket cuts",
      "Price monitoring across Nordic channels during events"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Campaign Traffic",
    "items": [
      "Visibility scaled for event windows",
      "Imagery and title refresh ahead of peak, per language",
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
    "body": "Onboarding readiness, range fit, catalogue quality, localisation, pricing, imagery and returns. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Nordic keyword research, competitor range analysis, plus a margin model with fees, delivery, VAT and compliance costs in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan around the Nordic retail calendar, with named owners and target metrics."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Fix catalogue, imagery and localisation before pushing promotions."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Campaign events and visibility timed to peak, scaled into demand."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Ratings, delivery and returns monitored weekly, then scaling — more categories, markets or adjacent Nordic channels."
  }
];

const fitRows = [
  {
    "goal": "Get accepted and launch",
    "fit": "Onboarding readiness — merchant-fit case, catalogue and compliance file."
  },
  {
    "goal": "Fix listings that do not convert",
    "fit": "Catalogue management — localisation, specifications, imagery and variants."
  },
  {
    "goal": "Improve site discovery",
    "fit": "CDON SEO plus category placement and attribute completeness."
  },
  {
    "goal": "Increase full-price sales",
    "fit": "Catalogue optimization plus presentation plus promotions, in that order."
  },
  {
    "goal": "Win peak season",
    "fit": "Stock, content and deal planning for Black Friday and Christmas."
  },
  {
    "goal": "Protect ratings",
    "fit": "Local-language customer care, delivery discipline and returns handled well."
  },
  {
    "goal": "Clear end-of-line products",
    "fit": "Markdown cadence, re-presentation and bundle offers for aged stock."
  },
  {
    "goal": "Expand across the Nordics",
    "fit": "Multi-channel strategy across CDON, Amazon.se and local retailers on one catalogue plan."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-globe",
    "title": "Nordic Marketplace Focus",
    "body": "CDON shoppers compare on total price, delivery and trust in their own language, and we build listings that win that comparison."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About Selection",
    "body": "Acceptance sits with CDON; we prepare you properly and say so before you spend anything."
  },
  {
    "icon": "fa-solid fa-language",
    "title": "Localisation Discipline",
    "body": "Language and VAT treated as conversion work, not admin."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "We Protect Ratings",
    "body": "Service, delivery and returns monitored weekly, because trust gates Nordic buying."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Peak Calendar Discipline",
    "body": "Summer, Black Friday and Christmas planned well ahead rather than reactively."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "Sell-through, returns reasons and stock age drive decisions."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Net margin after fees, delivery and returns — less flattering, more useful."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "CDON alongside Amazon.se and local retailers, with catalogue and pricing kept in harmony."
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
    "name": "Nordhem Living",
    "sub": "CDON — home & living",
    "img": "/images/fur-acquisition.webp",
    "alt": "Furnished living room with artwork on the wall",
    "gallery": "Nordhem localisation rebuild",
    "challenge": "Strong products, English-only content: no local delivery detail and imagery that lost every comparison.",
    "services": "Catalogue, localisation and peak planning.",
    "strategy": "Rebuild listings in local languages with full specifications and retail-grade imagery, then plan peak stock a quarter out.",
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
    "name": "Lumi Beauty",
    "sub": "CDON — beauty & personal care",
    "img": "/images/bty-merchandising.webp",
    "alt": "Skincare products and a jade roller arranged on striped fabric",
    "gallery": "Lumi seasonal range edit",
    "challenge": "Slow variants tying up cash and campaign moments missed because drops were never ready.",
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
    "name": "Fjell Sport",
    "sub": "CDON — sports & leisure",
    "img": "/images/sft-merchandising.webp",
    "alt": "Dumbbells, handles and a resistance band on a wooden surface",
    "gallery": "Fjell campaign creative",
    "challenge": "Sales only on campaign events, with accessories unattached and hero products unavailable in peak.",
    "services": "Merchandising, availability and promotions.",
    "strategy": "Accessory attachment, peak availability planning, and promotion timing matched to the Nordic calendar.",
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
    <div className="cdn-card-head">
      <span className="cdn-tile cdn-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="cdn-list-card">
      <div className="cdn-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function CdonSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero cdn-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">CDON Seller Management</Pill>
              <h1>CDON Seller Management for Brands in the Nordics</h1>
              <p className="lead">CDON is a leading Nordic marketplace, bringing selected merchants together for shoppers across Sweden, Finland, Denmark and Norway. Category fit, local-language catalogue quality and delivery standards decide who trades, and presentation decides who sells. We prepare brands for that bar and run the catalogue market by market, peak season included.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row cdn-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a CDON audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="cdn-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/fur-hero.webp"
                  alt="Bright living room with a grey sofa, shelving and garden views"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="cdn-hero-stats">
                {heroStats.map((s) => (
                  <div className="cdn-hero-stat" key={s.label}>
                    <span className="cdn-hero-stat-icon">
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
      <section className="section cdn-page">
        <div className="container">
          <div className="cdn-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>CDON seller challenges we solve</h2>
            <p className="lead">CDON rewards brands that fit its broad Nordic architecture and can trade properly in local languages. Most stalled merchants have an onboarding, localisation or delivery problem long before price is the issue.</p>
          </div>
          <div className="cdn-prob-grid">
            {problems.map((pr) => (
              <article className="cdn-prob-card" key={pr.title}>
                <span className="cdn-tile cdn-tile-orange cdn-tile-lg">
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
      <section className="section section-soft cdn-page">
        <div className="container">
          <div className="cdn-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our CDON services</h2>
            <p className="lead">Eight services covering the whole Nordic operation. On CDON, acceptance, localisation and service capability gate everything else, so that is where the work starts.</p>
          </div>
          <div className="cdn-services-grid">
            {services.map((sv) => (
              <article className="cdn-service-card" key={sv.num}>
                <p className="cdn-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="cdn-closing">Selling in the Nordics elsewhere too? See <Link href="/platforms/">all platforms we support</Link> for the wider Nordic picture.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft cdn-page">
        <div className="container">
          <div className="cdn-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">The daily operational work. Availability in peak and delivery and returns reliability across borders are the two things that most often hold a merchant back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="cdn-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to CDON.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section cdn-page">
        <div className="container">
          <div className="cdn-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Catalogue work is unusually front-loaded, because selective acceptance and local-language comparison both judge the listing before the shopper does.</p>
          </div>
          <div className="cdn-ops-grid">
            {catalogCards.map((c) => (
              <article className="cdn-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="cdn-closing">On the last few brands we took into the Nordics, most listings were English-only with no local delivery detail. Fixing that is usually free conversion and fewer returns.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft cdn-page">
        <div className="container">
          <div className="cdn-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>CDON search &amp; organic visibility</h2>
            <p className="lead">CDON discovery mixes site search, category browsing, campaign events and seasonal promotions. Keywords alone address one of four.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="cdn-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  cdn-page">
        <div className="container">
          <div className="cdn-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>CDON advertising &amp; paid growth</h2>
            <p className="lead">Paid and promotional levers around CDON centre on campaign events, seasonal promotions and sponsored visibility where eligible. Timing them to the Nordic retail calendar matters more than spend.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="cdn-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft cdn-page">
        <div className="container">
          <div className="cdn-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">Presentation is the storefront in marketplace comparison. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="cdn-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="cdn-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="cdn-bullets-card">
            <div className="cdn-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="cdn-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section cdn-page cdn-navy">
        <div className="container">
          <div className="cdn-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control checkout, so optimization means everything upstream — and on CDON, specification clarity, price and service do much of the selling.</p>
          </div>
          <div className="cdn-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="cdn-journey-item">
                <h4 className="cdn-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right cdn-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="cdn-conv-grid">
            {conversionCards.map((c) => (
              <article className="cdn-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list cdn-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="cdn-closing cdn-closing-navy">A brand that only trades during campaign events quietly trains shoppers to wait. Building full-price visibility is often worth more than deeper discounts.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  cdn-page">
        <div className="container">
          <div className="cdn-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Marketplace operations &amp; seller performance</h2>
            <p className="lead">The monitoring layer. Ratings, delivery performance and returns outcomes affect buyer trust and merchant standing directly.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section cdn-page">
        <div className="container">
          <div className="cdn-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; regional peaks</h2>
            <p className="lead">The Nordic retail calendar concentrates around summer, Black Friday and Christmas. Planning range, stock and delivery capacity around them decides a large share of the year.</p>
          </div>
          <div className="cdn-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="cdn-timeline-item">
                <h4 className="cdn-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right cdn-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="cdn-ops-grid">
            {campaignCards.map((c) => (
              <article className="cdn-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="cdn-closing">Peak moments are won on catalogue and stock preparation, not last-minute price cuts. Treating Black Friday as a normal week is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft cdn-page">
        <div className="container">
          <div className="cdn-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our CDON growth process</h2>
            <p className="lead">Six steps. Acceptance, range fit and catalogue quality sit at the front, because nothing else can start until the brand is approved and products are shoppable.</p>
          </div>
          <div className="cdn-steps-grid">
            {steps.map((st) => (
              <article className="cdn-step-card" key={st.num}>
                <p className="cdn-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="cdn-closing">Promoting a thin catalogue harder is the most common wasted effort on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section cdn-page">
        <div className="container">
          <div className="cdn-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>CDON services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most brands need two of these, not eight.</p>
          </div>
          <div className="cdn-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`cdn-compare-row${i % 2 === 1 ? " cdn-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft cdn-page">
        <div className="container">
          <div className="cdn-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for CDON</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="cdn-why-grid">
            {whyUs.map((w) => (
              <article className="cdn-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section cdn-page">
        <div className="container">
          <div className="cdn-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>CDON results &amp; case studies</h2>
            <p className="lead">Three brands in the Nordics with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="cdn-case-grid">
            {cases.map((c) => (
              <article className="cdn-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="cdn-case-sub">{c.sub}</p>
                <Image className="cdn-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="cdn-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="cdn-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="cdn-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="cdn-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="cdn-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="cdn-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="cdn-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row cdn-case-btns">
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
      <section className="section cdn-page">
        <div className="container">
          <div className="cdn-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>CDON FAQs</h2>
            <p className="lead">Eight questions that come up in most CDON conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section cdn-page final-cta-blue cdn-cta">
        <div className="container">
          <h2>Find out what your brand could do on CDON</h2>
          <p className="lead">Book a CDON audit. We will review onboarding readiness, range fit, catalogue quality, localisation, pricing, imagery and returns, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row cdn-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a CDON audit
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

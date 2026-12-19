import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "ManoMano Seller Management Agency | DIY & Home Marketplace Growth",
  description: "ManoMano seller management for DIY, home and garden brands in Europe: catalogue and technical content, multilingual search visibility, advertising, delivery performance and cross-border operations.",
  alternates: { canonical: "https://dazzlecommerce.com/manomano-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/manomano-seller-management/",
    siteName: "Dazzle Commerce",
    title: "ManoMano Seller Management Agency | DIY & Home Marketplace Growth",
    description: "ManoMano seller management for DIY, home and garden brands in Europe: catalogue and technical content, multilingual search visibility, advertising, delivery performance and cross-border operations.",
  },
  twitter: {
    card: "summary_large_image",
    title: "ManoMano Seller Management Agency | DIY & Home Marketplace Growth",
    description: "ManoMano seller management for DIY, home and garden brands in Europe: catalogue and technical content, multilingual search visibility, advertising, delivery performance and cross-border operations.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "What kind of marketplace is ManoMano?",
    "a": "ManoMano is a European marketplace specialised in DIY, home improvement and gardening, operating country sites across markets such as France, Spain, Italy, Germany and the UK. Shoppers arrive with a project in mind, so technical clarity matters more than lifestyle gloss."
  },
  {
    "q": "How do ManoMano seller fees work?",
    "a": "Generally, expect a commission on sales that varies by category, and in some arrangements a subscription or service fees, plus advertising and any fulfilment costs you opt into. Rates change by country and category, so we model net margin per SKU from your actual terms before scaling."
  },
  {
    "q": "What do we need before selling on ManoMano?",
    "a": "Complete technical product data, dimensions, compatibility and safety information, compliant imagery, pricing, stock and delivery promises by country, plus the VAT, packaging and product-compliance paperwork relevant to each market you sell into."
  },
  {
    "q": "Why are our ManoMano listings not converting?",
    "a": "Usually missing dimensions or compatibility detail, delivery times that lose to local sellers, or content that reads like a machine translation. Project shoppers abandon when they cannot confirm a product fits the job."
  },
  {
    "q": "Does advertising matter on ManoMano?",
    "a": "Yes, where category competition is dense. Sponsored visibility can win project searches, but only when the listing already answers fit, delivery and returns questions. We test advertising category by category against margin."
  },
  {
    "q": "Who handles delivery and returns across Europe?",
    "a": "You do, unless you use a fulfilment arrangement, and bulky DIY goods make that expensive to get wrong. Delivery promise accuracy, damage rates and return handling by country need weekly monitoring."
  },
  {
    "q": "Who owns the ManoMano seller account?",
    "a": "You do, always. The account, catalogue, ratings and performance history sit with your business. We work as your operating partner with the access you grant, and everything stays documented and yours."
  },
  {
    "q": "Can you manage ManoMano alongside Amazon and Kaufland?",
    "a": "Yes. Most European DIY brands need assortment and price harmony across ManoMano, Amazon, Kaufland and their own store, planned country by country rather than as one blob called Europe."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-screwdriver-wrench",
    "value": "+37%",
    "label": "Listing conversion"
  },
  {
    "icon": "fa-solid fa-star",
    "value": "4.7",
    "label": "Avg. product rating"
  },
  {
    "icon": "fa-solid fa-truck",
    "value": "96%",
    "label": "On-time delivery"
  },
  {
    "icon": "fa-solid fa-globe",
    "value": "5",
    "label": "Country sites managed"
  }
];

const heroChecks = [
  "Honest model first: ManoMano is a specialised European DIY, home and garden marketplace, so technical content and delivery promises decide sales — not generic retail copy",
  "Catalogue built for project decisions: dimensions, compatibility, materials, safety and installation content completed in each market’s language",
  "Margin modelled per SKU and country after commission, advertising, bulky-goods delivery and returns, so cross-border growth never quietly erases profit"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-ruler",
    "title": "Dimensions missing",
    "body": "No measurements, weights or compatibility detail, and project shoppers abandoning rather than guessing."
  },
  {
    "icon": "fa-solid fa-language",
    "title": "Machine-translated content",
    "body": "Listings that read as translated, in categories where precise technical language is the trust signal."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Delivery promises losing",
    "body": "Slow or vague delivery against local sellers, especially on bulky items shoppers need this weekend."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Pack shots only",
    "body": "No in-situ, scale, installation or detail imagery to confirm the product fits the job."
  },
  {
    "icon": "fa-solid fa-file-contract",
    "title": "Compliance gaps",
    "body": "VAT, packaging, labelling or product-safety paperwork incomplete for a country you are selling into."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Price out of line",
    "body": "The same SKU cheaper on Amazon or a local chain, training ManoMano shoppers to buy elsewhere."
  },
  {
    "icon": "fa-solid fa-star-half-stroke",
    "title": "Too few reviews",
    "body": "New listings with no ratings in categories where a failed project costs the shopper a weekend."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Damage and returns",
    "body": "Bulky goods arriving damaged, with return costs eating the margin on kept orders too."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Seasonal peaks missed",
    "body": "Spring garden and renovation peaks skipped because stock and content were not ready by country."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Titles shoppers cannot find",
    "body": "Brand-led titles with no product type, size or use-case terms European shoppers search."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "No country-level view",
    "body": "Performance averaged across Europe, hiding the one market dragging margin down."
  },
  {
    "icon": "fa-solid fa-clock",
    "title": "Managed between other channels",
    "body": "ManoMano squeezed around Amazon work, so content, delivery and campaigns drift."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "ManoMano Seller Management",
    "href": "/ecommerce-management/",
    "body": "Account operations, country rollout, assortment planning and the weekly operating rhythm."
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Catalogue & Technical Content",
    "body": "Dimensions, compatibility, materials and safety data completed for every SKU."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "ManoMano SEO & Listing Optimization",
    "href": "/ecommerce-seo/",
    "body": "Keyword research for how shoppers search projects in each market’s language."
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Advertising & Promotion Management",
    "href": "/ecommerce-ppc/",
    "body": "Sponsored visibility and promotions tested by category and country against margin."
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Season & Campaign Management",
    "body": "Spring garden, renovation and heating seasons planned with stock ready by country."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Product Creative & Content",
    "href": "/ecommerce-creative-content/",
    "body": "In-situ, scale and installation imagery that answers fit questions."
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Conversion & Delivery Optimization",
    "href": "/conversion-rate-optimization/",
    "body": "Delivery promises, reviews and technical clarity that turn project searches into orders."
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & European Strategy",
    "href": "/ecommerce-marketing/",
    "body": "Sell-through and margin by country, category and SKU, with expansion planning."
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Keyword research per market and language",
      "Competitor assortment and price analysis by category",
      "Category, compliance and data requirement mapping"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Titles with product type, size and use case clear",
      "Dimensions, materials and compatibility in full",
      "Safety, installation and care described precisely",
      "Copy written for shoppers mid-project"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalogue Structure",
    "items": [
      "Variant, size and pack architecture set up cleanly",
      "Room, use-case and material attributes completed",
      "Hero-image standards across the range",
      "Country launch readiness and stock plan"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Sell-through tracking by country and SKU",
      "Slow-line repricing and bundle cycle",
      "Review and damage themes reviewed weekly",
      "Continuous updates on a documented cycle"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Seller management — account, assortment and country rollout",
    "Pricing and promotion monitoring across European channels",
    "Stock and delivery-promise monitoring by country"
  ],
  [
    "Season and campaign calendar management",
    "Operational monitoring — dispatch, damage, returns and ratings",
    "Inventory coordination including bulky-goods cover"
  ],
  [
    "Review and rating maintenance per market",
    "Performance reporting on sales, margin and delivery by country",
    "Ongoing optimization queued weekly and prioritised by revenue impact"
  ]
];

const organicLists: string[][] = [
  [
    "Keyword research in each market’s language",
    "Title optimization with product type and size up front",
    "Attribute completeness, which feeds filtering"
  ],
  [
    "Category placement and browse visibility",
    "Ratings volume as a standing trust input",
    "Project and room collection presentation"
  ],
  [
    "Price position against comparable brands",
    "In-situ image quality as a click-through factor",
    "Competitor tracking by category and country"
  ]
];

const paidLists: string[][] = [
  [
    "Advertising structured by margin and category density",
    "Bundle and project-kit offers that lift basket size",
    "Sponsored visibility tested country by country"
  ],
  [
    "Promotion timing built around seasons and paydays",
    "Campaign analysis reviewed weekly by market",
    "Season-launch support separated from evergreen lines"
  ],
  [
    "Discount depth modelled against commission and delivery",
    "Channel budget split across ManoMano, Amazon and Kaufland",
    "Promotion measured on contribution, not headline GMV"
  ]
];

const healthLists: string[][] = [
  [
    "Ratings, reviews and question monitoring per market",
    "Listing status — suppressed or non-compliant items",
    "Dispatch, delivery-time and damage performance"
  ],
  [
    "Return tracking with cause analysis by country",
    "Stock age and sell-through monitoring",
    "Pricing monitoring across European channels"
  ],
  [
    "VAT, packaging and product-compliance maintenance",
    "Season and campaign calendar awareness",
    "Operational reporting with an exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/case-kitchenary.webp",
    "alt": "Kitchen with red pots on a gas hob and shelves of ceramics",
    "title": "Kitchen projects"
  },
  {
    "img": "/images/cs-kit-hero.webp",
    "alt": "Kitchen counter with steel pots beneath shelves of jars",
    "title": "Worktop & fittings"
  },
  {
    "img": "/images/cs-vac-hero.webp",
    "alt": "Woman using a canister vacuum cleaner in a living room",
    "title": "Appliances in use"
  },
  {
    "img": "/images/ind-ind-home.webp",
    "alt": "Bright living room with sofa, armchairs and large windows",
    "title": "Living spaces"
  },
  {
    "img": "/images/can-ind-home.webp",
    "alt": "Living room with bookshelves, sofa and garden-view windows",
    "title": "Storage & shelving"
  },
  {
    "img": "/images/1688-tile-packaging.webp",
    "alt": "Tall warehouse racking stacked with wrapped cartons",
    "title": "Bulky stock control"
  },
  {
    "img": "/images/alibaba-tile-quality.webp",
    "alt": "Man with a clipboard checking warehouse shelving",
    "title": "Quality checks"
  },
  {
    "img": "/images/etsy-tile-process.webp",
    "alt": "Hands shaping a clay pot on a pottery wheel",
    "title": "Materials & craft"
  }
];

const creativeLists: string[][] = [
  [
    "Hero images that read clearly at thumbnail size",
    "Dimension and scale graphics for every size",
    "Installation and compatibility imagery",
    "In-situ photography showing the finished project"
  ],
  [
    "Consistent lighting so finishes stay true",
    "Seasonal and campaign creative refreshes",
    "Brand presentation maintained per country",
    "Short video and how-to support where formats allow"
  ]
];

const journeyLabels = [
  "Project search",
  "Product page",
  "Fit / delivery check",
  "Repeat project"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Price against comparable brands",
      "Titles aligned to project-led search",
      "Project-kit and bundle presentation"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Dimension and compatibility clarity",
      "Material and safety completeness",
      "Delivery and returns framing"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Ratings, reviews and answered questions",
      "Honest specification and imagery",
      "Reliable, tracked delivery"
    ]
  },
  {
    "title": "Retention",
    "items": [
      "Seasonal project communication",
      "Consumables and accessory cross-sell",
      "Trade and repeat-buyer offers"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "Range ready",
  "Listings live",
  "Season push",
  "Peak",
  "Post-season"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "DIY Seasons",
    "items": [
      "Spring garden and renovation peaks planned ahead",
      "Category campaigns built around projects",
      "Stock planning by country against peak demand"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion Mechanics",
    "items": [
      "Discount and bundle construction with modelled margin",
      "Project-kit offer design",
      "Price monitoring across channels during peaks"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Campaign Traffic",
    "items": [
      "Collection and brand presentation refresh",
      "Creative scaled for season windows",
      "New-range support inside peak traffic"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Campaign",
    "items": [
      "Contribution after commission, ads and delivery",
      "Damage and return quality from peak buyers",
      "Learnings fed into the next season cycle"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Account and country setup, catalogue quality, search visibility, pricing, delivery, damage and ratings. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Keyword research per market, competitor assortment analysis, plus a margin model with your actual terms and delivery costs in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan around DIY seasons and country rollout, with named owners and target metrics."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Fix dimensions, compatibility, translations and imagery before pushing advertising."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Advertising, bundles and project kits timed to seasons, scaled into spring and renovation peaks."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Ratings, delivery and sell-through monitored weekly, then scaling — more countries, categories, or adjacent European channels."
  }
];

const fitRows = [
  {
    "goal": "Launch on ManoMano properly",
    "fit": "Account and country setup — assortment, data, compliance and delivery promises."
  },
  {
    "goal": "Fix listings that do not convert",
    "fit": "Catalogue management — dimensions, compatibility, translations and imagery."
  },
  {
    "goal": "Improve category visibility",
    "fit": "ManoMano SEO in each market’s language plus collection strategy."
  },
  {
    "goal": "Increase sales",
    "fit": "Listing optimization plus advertising plus seasons, in that order."
  },
  {
    "goal": "Expand across Europe",
    "fit": "Country-by-country rollout with VAT, delivery and content planned per market."
  },
  {
    "goal": "Protect ratings",
    "fit": "Review generation, damage reduction and delivery discipline."
  },
  {
    "goal": "Clear slow lines",
    "fit": "Repricing, project kits and season placement for aged stock."
  },
  {
    "goal": "Grow beyond ManoMano",
    "fit": "Multi-channel strategy across ManoMano, Amazon and Kaufland on one price plan."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-screwdriver-wrench",
    "title": "DIY-Native Focus",
    "body": "ManoMano shoppers arrive mid-project and compare fit, specification and delivery, and we build listings that win that comparison."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About Cross-Border Costs",
    "body": "Commission is only part of the number; delivery, damage and compliance decide European margin, and we model all of it."
  },
  {
    "icon": "fa-solid fa-language",
    "title": "Local-Language Content",
    "body": "Technical copy written properly per market, not machine-translated and hoped for the best."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "We Protect Ratings",
    "body": "Reviews, damage and delivery monitored weekly, because trust gates project purchases."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Season Calendar Discipline",
    "body": "Garden and renovation peaks planned well ahead rather than reactively."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "Sell-through and margin by country and SKU drive decisions."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Contribution after commission, ads, delivery and returns — less flattering, more useful."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "ManoMano alongside Amazon and Kaufland, with pricing kept in harmony."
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
    "name": "Kitchenary",
    "sub": "ManoMano — kitchen & cooking",
    "img": "/images/dub-ind-home.webp",
    "alt": "Living room with pale sofa and floor-to-ceiling garden windows",
    "gallery": "Kitchenary project creative",
    "challenge": "Strong products, listings missing dimensions and compatibility, so project shoppers bought safer brands.",
    "services": "Catalogue, technical content and creative.",
    "strategy": "Rebuild listings around fit and specification, add dimension graphics and in-situ imagery.",
    "result": "Conversion up across core lines, with fewer fit-related returns.",
    "metrics": [
      {
        "value": "+37%",
        "label": "Conversion"
      },
      {
        "value": "-24%",
        "label": "Fit returns"
      },
      {
        "value": "4.7",
        "label": "Avg. rating"
      }
    ]
  },
  {
    "name": "Nordhaus Living",
    "sub": "ManoMano — home & storage",
    "img": "/images/uk-ind-home.webp",
    "alt": "Grey sofa in a living room with shelving and garden views",
    "gallery": "Nordhaus seasonal collection",
    "challenge": "Selling into five countries on averaged reporting, while one market’s delivery costs erased its margin.",
    "services": "Country analytics, delivery and pricing.",
    "strategy": "Country-level margin reporting, delivery-promise fixes, and price architecture per market.",
    "result": "Margin recovered in the weak market without losing volume elsewhere.",
    "metrics": [
      {
        "value": "+18%",
        "label": "Margin/order"
      },
      {
        "value": "96%",
        "label": "On-time delivery"
      },
      {
        "value": "5",
        "label": "Countries managed"
      }
    ]
  },
  {
    "name": "VacPro Europe",
    "sub": "ManoMano — appliances",
    "img": "/images/usa-ind-home.webp",
    "alt": "Apartment living room with grey sofa and city-view windows",
    "gallery": "VacPro appliance presentation",
    "challenge": "Bulky appliances arriving damaged and advertising spend running ahead of listing quality.",
    "services": "Operations, packaging and advertising.",
    "strategy": "Packaging and carrier review, listing rebuild, then advertising retested by category.",
    "result": "Damage rate down and advertising profitable on the same range.",
    "metrics": [
      {
        "value": "-31%",
        "label": "Damage rate"
      },
      {
        "value": "2.6x",
        "label": "Ad return"
      },
      {
        "value": "+27%",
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
    <div className="mnm-card-head">
      <span className="mnm-tile mnm-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="mnm-list-card">
      <div className="mnm-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function ManoManoSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero mnm-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">ManoMano Seller Management</Pill>
              <h1>ManoMano Seller Management for DIY & Home Brands</h1>
              <p className="lead">ManoMano is Europe’s specialist marketplace for DIY, home improvement and gardening: shoppers arrive mid-project, and visibility comes from technical clarity, local-language content, delivery promises and reviews as much as from price. We run that engine deliberately, country by country.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row mnm-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a ManoMano audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="mnm-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/aus-ind-home.webp"
                  alt="Living room with a grey sectional sofa and large windows"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="mnm-hero-stats">
                {heroStats.map((s) => (
                  <div className="mnm-hero-stat" key={s.label}>
                    <span className="mnm-hero-stat-icon">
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
      <section className="section mnm-page">
        <div className="container">
          <div className="mnm-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>ManoMano seller challenges we solve</h2>
            <p className="lead">ManoMano rewards listings whose dimensions, compatibility and delivery are effortless to confirm. Most stalled ranges are hard to trust for a project long before price is the problem.</p>
          </div>
          <div className="mnm-prob-grid">
            {problems.map((pr) => (
              <article className="mnm-prob-card" key={pr.title}>
                <span className="mnm-tile mnm-tile-orange mnm-tile-lg">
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
      <section className="section section-soft mnm-page">
        <div className="container">
          <div className="mnm-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our ManoMano services</h2>
            <p className="lead">Eight services covering the whole seller presence. On ManoMano, technical content and delivery gate everything else, so that is where the work starts.</p>
          </div>
          <div className="mnm-services-grid">
            {services.map((sv) => (
              <article className="mnm-service-card" key={sv.num}>
                <p className="mnm-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="mnm-closing">Selling home products elsewhere too? See <Link href="/houzz-seller-management/">Houzz</Link>, <Link href="/wayfair-seller-management/">Wayfair</Link> or <Link href="/platforms/">all platforms we support</Link>.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft mnm-page">
        <div className="container">
          <div className="mnm-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">The daily operational work. Delivery promises and damage rates are the two things that most often hold a DIY seller back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="mnm-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to ManoMano.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section mnm-page">
        <div className="container">
          <div className="mnm-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Catalogue work is unusually front-loaded, because a DIY product sells on its dimensions, compatibility and installation clarity.</p>
          </div>
          <div className="mnm-ops-grid">
            {catalogCards.map((c) => (
              <article className="mnm-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="mnm-closing">On the last few DIY ranges we took on, most listings had no dimension graphic. Adding one is usually free conversion and fewer returns.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft mnm-page">
        <div className="container">
          <div className="mnm-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>ManoMano search &amp; organic visibility</h2>
            <p className="lead">ManoMano discovery mixes project search, category browsing, collections and reviews, in each market’s language. Keywords alone address one of four.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="mnm-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  mnm-page">
        <div className="container">
          <div className="mnm-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>ManoMano advertising &amp; paid growth</h2>
            <p className="lead">Paid levers on ManoMano work when the listing already answers fit and delivery questions. Testing advertising by category and country matters more than spend.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="mnm-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft mnm-page">
        <div className="container">
          <div className="mnm-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">Imagery is the project proof on ManoMano. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="mnm-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="mnm-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="mnm-bullets-card">
            <div className="mnm-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="mnm-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section mnm-page mnm-navy">
        <div className="container">
          <div className="mnm-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control checkout, so optimization means everything upstream — and on ManoMano, fit confidence and delivery clarity do much of the selling.</p>
          </div>
          <div className="mnm-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="mnm-journey-item">
                <h4 className="mnm-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right mnm-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="mnm-conv-grid">
            {conversionCards.map((c) => (
              <article className="mnm-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list mnm-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="mnm-closing mnm-closing-navy">A range with vague delivery promises quietly caps its own sales no matter how good the products are. Fixing delivery is often worth more than new lines.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  mnm-page">
        <div className="container">
          <div className="mnm-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Marketplace operations &amp; seller performance</h2>
            <p className="lead">The monitoring layer. Ratings, delivery performance and damage rates affect shopper trust and account standing directly.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section mnm-page">
        <div className="container">
          <div className="mnm-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; regional peaks</h2>
            <p className="lead">The DIY calendar concentrates around spring gardening, renovation season and winter heating. Planning stock and content by country around them decides a large share of the year.</p>
          </div>
          <div className="mnm-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="mnm-timeline-item">
                <h4 className="mnm-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right mnm-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="mnm-ops-grid">
            {campaignCards.map((c) => (
              <article className="mnm-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="mnm-closing">Peak moments are won on stock and content preparation, not last-minute price cuts. Treating spring as a normal season is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft mnm-page">
        <div className="container">
          <div className="mnm-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our ManoMano growth process</h2>
            <p className="lead">Six steps. Technical content and delivery sit at the front, because nothing else can start until listings are shoppable in each market.</p>
          </div>
          <div className="mnm-steps-grid">
            {steps.map((st) => (
              <article className="mnm-step-card" key={st.num}>
                <p className="mnm-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="mnm-closing">Advertising weak listings harder is the most common wasted effort on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section mnm-page">
        <div className="container">
          <div className="mnm-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>ManoMano services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most sellers need two of these, not eight.</p>
          </div>
          <div className="mnm-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`mnm-compare-row${i % 2 === 1 ? " mnm-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft mnm-page">
        <div className="container">
          <div className="mnm-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for ManoMano</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="mnm-why-grid">
            {whyUs.map((w) => (
              <article className="mnm-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section mnm-page">
        <div className="container">
          <div className="mnm-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>ManoMano results &amp; case studies</h2>
            <p className="lead">Three DIY and home brands with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="mnm-case-grid">
            {cases.map((c) => (
              <article className="mnm-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="mnm-case-sub">{c.sub}</p>
                <Image className="mnm-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="mnm-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="mnm-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="mnm-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="mnm-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="mnm-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="mnm-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="mnm-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row mnm-case-btns">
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
      <section className="section mnm-page">
        <div className="container">
          <div className="mnm-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>ManoMano FAQs</h2>
            <p className="lead">Eight questions that come up in most ManoMano conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section mnm-page final-cta-blue mnm-cta">
        <div className="container">
          <h2>Find out what your range could do on ManoMano</h2>
          <p className="lead">Book a ManoMano audit. We will review catalogue quality, search visibility by country, pricing, advertising, delivery, damage and ratings, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row mnm-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a ManoMano audit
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

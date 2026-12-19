import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Leroy Merlin Seller Management Agency | DIY & Home Improvement Growth",
  description: "Leroy Merlin seller management for DIY and home-improvement brands: marketplace onboarding by country, technical catalogue content, bulky logistics, listing SEO and seller operations.",
  alternates: { canonical: "https://dazzlecommerce.com/leroy-merlin-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/leroy-merlin-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Leroy Merlin Seller Management Agency | DIY & Home Improvement Growth",
    description: "Leroy Merlin seller management for DIY and home-improvement brands: marketplace onboarding by country, technical catalogue content, bulky logistics, listing SEO and seller operations.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Leroy Merlin Seller Management Agency | DIY & Home Improvement Growth",
    description: "Leroy Merlin seller management for DIY and home-improvement brands: marketplace onboarding by country, technical catalogue content, bulky logistics, listing SEO and seller operations.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Can anyone start selling on Leroy Merlin?",
    "a": "No. Leroy Merlin's marketplaces operate by country, and seller acceptance, category access and local requirements sit with each market. We prepare the range case, localised technical catalogue and delivery plan per country, but we cannot guarantee acceptance or a start date."
  },
  {
    "q": "How do Leroy Merlin fees work?",
    "a": "Marketplace sellers generally pay commission on completed sales, with terms varying by country and category, and you carry delivery costs — significant on bulky goods. Rates change, so we model delivered margin per product, commission, freight, damage and returns included, before any range is committed."
  },
  {
    "q": "Which country should we launch in first?",
    "a": "The one where your range, language capability and delivery economics are strongest — often France for scale, but not always. We sequence markets deliberately rather than launching everywhere with a catalogue that fits nowhere."
  },
  {
    "q": "Why are our products visible but not selling?",
    "a": "Usually specification gaps: missing dimensions, unclear compatibility, or imagery with no sense of scale. Project shoppers filter on facts, and listings that withhold them get skipped."
  },
  {
    "q": "Who handles bulky delivery and installation questions?",
    "a": "You do, within each marketplace's seller standards. Sellers dispatch, manage heavy-goods delivery and answer technical questions in the local language. We coordinate carriers, packaging standards and monitoring, but the obligations sit with your business."
  },
  {
    "q": "What compliance do we need ready?",
    "a": "Expect product safety, labelling and, for electrical and fitted goods, market-specific requirements to be evidenced during onboarding. Requirements vary by category and country, so we map them for your range before applying rather than discovering gaps mid-process."
  },
  {
    "q": "Who owns the Leroy Merlin account and catalogue?",
    "a": "You do, always. The accounts, catalogue, ratings and trading history sit with your business. We operate as your partner with the access you grant, and documentation stays with you if the relationship ends."
  },
  {
    "q": "Can you run Leroy Merlin alongside ManoMano and Houzz?",
    "a": "Yes. One technical catalogue and stock pool can serve several home-improvement channels, with pricing and promotions planned so channels do not undercut each other. See our ManoMano and platforms pages for the wider picture."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-screwdriver-wrench",
    "value": "Project-led",
    "label": "Shopper intent"
  },
  {
    "icon": "fa-solid fa-globe",
    "value": "By country",
    "label": "Marketplace operation"
  },
  {
    "icon": "fa-solid fa-chart-line",
    "value": "Higher",
    "label": "Basket completion"
  },
  {
    "icon": "fa-solid fa-truck",
    "value": "Fewer",
    "label": "Delivery failures"
  }
];

const heroChecks = [
  "Honest model first: Leroy Merlin marketplaces are run by country with seller acceptance to match — we build the case per market, and Leroy Merlin decides",
  "Catalogue built like a technical datasheet shoppers can trust: dimensions, materials, compatibility and installation detail complete",
  "Pricing modelled after commission, bulky-goods delivery and damage/returns cost, so a big basket is also a profitable one"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "No country strategy",
    "body": "Applying everywhere at once with one catalogue, instead of winning one market properly first."
  },
  {
    "icon": "fa-solid fa-ruler",
    "title": "Missing dimensions",
    "body": "No measurements, weights or pack quantities, so project shoppers cannot plan — and do not buy."
  },
  {
    "icon": "fa-solid fa-plug-circle-exclamation",
    "title": "Compatibility guesswork",
    "body": "Fittings, voltages and fixings unclear, generating questions, returns and poor reviews."
  },
  {
    "icon": "fa-solid fa-language",
    "title": "One language everywhere",
    "body": "Catalogue left in English for French, Spanish or Italian shoppers planning projects at home."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Bulky delivery unplanned",
    "body": "Wardrobes, tiles and garden furniture priced as if they were parcels, until freight eats the margin."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Imagery that hides scale",
    "body": "Product shots with no room context or dimension graphics, so shoppers misjudge size."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion without margin",
    "body": "Discounting heavy goods without delivery cost in the model."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Titles buyers cannot search",
    "body": "Trade jargon instead of the project terms DIY shoppers actually type."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Seasonal peaks missed",
    "body": "Spring garden, summer outdoor and autumn insulation moments arriving with no stock plan."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Technical questions unanswered",
    "body": "Installation and compatibility questions left hanging while the project moves on."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Damage in transit",
    "body": "Inadequate packaging for fragile and heavy lines, ratings slipping with every delivery."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "No project view",
    "body": "Accessories and consumables never attached to the main product, baskets staying single-item."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Leroy Merlin Marketplace Management",
    "body": "Country-by-country onboarding, range planning and the weekly trading rhythm.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Listing & Catalog Management",
    "body": "Dimensions, specifications, compatibility and variants completed to marketplace standard."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Leroy Merlin SEO & Discovery",
    "body": "Keyword research for how DIY shoppers search projects, materials and tools in each language.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Promotions & Retail Media",
    "body": "Seasonal offers and sponsored visibility where eligible, modelled against delivered margin.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Seasonal Project Management",
    "body": "Spring garden, summer outdoor living and winter home-improvement peaks planned with stock ready."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Photography & Creative",
    "body": "In-room, in-garden and dimension-graphic imagery that removes size guesswork.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Conversion & Basket Optimization",
    "body": "Compatibility clarity, accessory attachment and delivery promises that complete baskets.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Country Expansion",
    "body": "Sell-through by category and country, plus a sequenced route into further markets.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Keyword research in each market's language and project vocabulary",
      "Competitor range and delivered-price analysis",
      "Category, specification and compliance requirement mapping"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Titles with product, material and key dimension clear",
      "Full specifications: size, weight, pack quantity, finish",
      "Compatibility and installation requirements stated plainly",
      "Safety and care information where the category requires it"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalogue Structure",
    "items": [
      "Variants grouped the way shoppers filter — size, colour, finish",
      "Accessory and consumable relationships mapped",
      "Dimension-graphic and in-situ imagery standards",
      "Seasonal range architecture by project type"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Sell-through tracking by category, country and price band",
      "Question and returns analysis feeding listing fixes",
      "Slow line clearance before the season turns",
      "Continuous updates on a documented cycle"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Marketplace account management per country — onboarding, range and presentation",
    "Catalogue maintenance in each market's language, specifications included",
    "Pricing and competitor monitoring across DIY and home-improvement retail"
  ],
  [
    "Customer service coordination, including technical and installation questions",
    "Operational monitoring — dispatch, bulky delivery performance and ratings",
    "Damage and returns handling with packaging root-cause tracking"
  ],
  [
    "Promotion and seasonal campaign maintenance",
    "Performance reporting on sell-through, basket size and delivered margin",
    "Ongoing optimization queued weekly and prioritised by revenue impact"
  ]
];

const organicLists: string[][] = [
  [
    "Keyword research from DIY shopper search behaviour, per language",
    "Title optimization with product and material terms up front",
    "Attribute completeness, which feeds specification filtering"
  ],
  [
    "Category placement and variant structure done properly",
    "Imagery quality and scale clarity as click-through factors",
    "Ratings and answered questions as standing visibility inputs"
  ],
  [
    "Delivered-price position against comparable DIY ranges",
    "Seasonal content refreshed ahead of project peaks",
    "Competitor tracking across home-improvement marketplaces"
  ]
];

const paidLists: string[][] = [
  [
    "Seasonal offer construction by margin and stock position",
    "Sponsored placements where eligible, tested by category",
    "Bundle pricing that attaches accessories and consumables"
  ],
  [
    "Campaign timing built around garden, outdoor and renovation peaks",
    "Local-language creative and copy for every market",
    "Launch support separated from evergreen trading activity"
  ],
  [
    "Discount depth modelled against bulky delivery cost",
    "Channel-level budget split across Leroy Merlin, ManoMano and retail",
    "Promotion measured against delivered margin, not headline revenue"
  ]
];

const healthLists: string[][] = [
  [
    "Ratings, reviews and technical-question monitoring",
    "Listing status — rejected, flagged or non-compliant products",
    "Dispatch and bulky-delivery performance tracking"
  ],
  [
    "Damage and returns tracking with packaging cause analysis",
    "Stock and sell-through monitoring by country and category",
    "Pricing monitoring across DIY competitors"
  ],
  [
    "Product safety and labelling maintenance per market",
    "Seasonal campaign calendar awareness",
    "Operational reporting with an exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/fur-acquisition-2.webp",
    "alt": "A table covered with fabric and material samples",
    "title": "Materials & finishes"
  },
  {
    "img": "/images/fur-merchandising.webp",
    "alt": "A styled living room with a white sofa and armchairs",
    "title": "In-room scale imagery"
  },
  {
    "img": "/images/etsy-tile-process.webp",
    "alt": "Hands shaping a clay pot on a pottery wheel",
    "title": "Craft & materials process"
  },
  {
    "img": "/images/fur-delivery.webp",
    "alt": "A delivery driver unloading furniture from the back of a truck",
    "title": "Bulky-goods delivery"
  },
  {
    "img": "/images/1688-tile-packaging.webp",
    "alt": "Tall warehouse racking stacked with wrapped cartons",
    "title": "Stock & fulfilment"
  },
  {
    "img": "/images/alibaba-tile-quality.webp",
    "alt": "Man with a clipboard checking warehouse shelving",
    "title": "Quality & specification checks"
  },
  {
    "img": "/images/can-ind-home.webp",
    "alt": "Living room with bookshelves, grey sofa and garden view",
    "title": "Home project inspiration"
  },
  {
    "img": "/images/case-kitchenary.webp",
    "alt": "Red cookware on a hob in a bright kitchen",
    "title": "Kitchen & storage lines"
  }
];

const creativeLists: string[][] = [
  [
    "Dimension and scale graphics on every size-critical line",
    "In-room and in-garden context shots, not just packshots",
    "Material, finish and texture close-ups under honest lighting",
    "Installation sequence imagery for fitted products"
  ],
  [
    "Colour-accurate imagery across every variant",
    "Seasonal project campaign creative per country",
    "Brand page presentation maintained to retail standard",
    "Short how-to clips for installation-heavy lines"
  ]
];

const journeyLabels = [
  "Project search",
  "Product page",
  "Spec & delivery check",
  "Basket completion"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Delivered price against comparable DIY ranges",
      "Core lines beside seasonal project ranges",
      "Bundle pricing that completes the job"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Dimension graphics and in-situ imagery",
      "Compatibility and installation clarity",
      "Variant and stock availability kept honest"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Ratings and answered technical questions",
      "Bulky delivery promises kept",
      "Damage and returns process explained upfront"
    ]
  },
  {
    "title": "Retention",
    "items": [
      "Accessory and consumable replenishment",
      "Next-project range shoppers return for",
      "Quality that earns the second renovation"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "Range & logistics",
  "Catalogue ready",
  "Season launch",
  "Project peak",
  "Post-season"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "DIY Seasonal Calendar",
    "items": [
      "Garden, outdoor and renovation peaks planned ahead",
      "Project ranges built around seasonal jobs",
      "Stock and freight planning against peak demand"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion Mechanics",
    "items": [
      "Offer and bundle construction with modelled delivered margin",
      "Clearance cadence before the season turns",
      "Price monitoring across channels during events"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Campaign Traffic",
    "items": [
      "Visibility scaled for seasonal windows",
      "Imagery and title refresh per language",
      "New-line support inside campaign traffic"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Season",
    "items": [
      "Delivered margin after commission, freight and damage",
      "Basket quality from campaign buyers",
      "Learnings fed into the next season and country"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Country readiness, catalogue specification quality, pricing, imagery, bulky delivery and damage rates. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Local-language keyword research, competitor delivered-price analysis, plus a margin model with commission and freight in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan around the DIY seasonal calendar, sequenced by country, with named owners."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Fix specifications, dimension graphics and packaging before pushing promotions."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Offers and bundles timed to project seasons, scaled into peaks."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Ratings, delivery and damage monitored weekly, then scaling — more categories, or the next country."
  }
];

const fitRows = [
  {
    "goal": "Launch in a first country",
    "fit": "Onboarding readiness — range case, localised technical catalogue and delivery plan."
  },
  {
    "goal": "Fix listings that do not convert",
    "fit": "Catalogue management — specifications, dimension graphics and compatibility detail."
  },
  {
    "goal": "Improve marketplace discovery",
    "fit": "Leroy Merlin SEO plus category placement and attribute completeness."
  },
  {
    "goal": "Increase basket size",
    "fit": "Accessory attachment, bundles and project-complete merchandising."
  },
  {
    "goal": "Reduce damage and returns",
    "fit": "Packaging standards, honest scale imagery and root-cause analysis."
  },
  {
    "goal": "Protect ratings",
    "fit": "Technical question handling, dispatch discipline and delivery promises kept."
  },
  {
    "goal": "Clear seasonal stock",
    "fit": "Clearance cadence and bundle offers before the season turns."
  },
  {
    "goal": "Expand country by country",
    "fit": "Sequenced rollout across Leroy Merlin markets and ManoMano on one catalogue plan."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-screwdriver-wrench",
    "title": "DIY-Native Focus",
    "body": "Leroy Merlin shoppers are mid-project, and we build listings that answer project questions fast."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About Acceptance",
    "body": "Seller acceptance sits with each country's marketplace; we prepare you properly and say so first."
  },
  {
    "icon": "fa-solid fa-ruler",
    "title": "Specification Discipline",
    "body": "Dimensions, compatibility and installation detail treated as conversion work, not admin."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "We Protect Ratings",
    "body": "Questions, delivery and damage monitored weekly, because trust gates repeat projects."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Seasonal Calendar Discipline",
    "body": "Garden and renovation peaks planned well ahead rather than reactively."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "Sell-through, basket size and damage rates drive decisions."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Delivered margin after commission and freight — less flattering, more useful."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "Leroy Merlin alongside ManoMano and Houzz, with catalogue and pricing kept in harmony."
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
    "name": "Hartwood Garden Structures",
    "sub": "Leroy Merlin — garden & outdoor",
    "img": "/images/uk-ind-home.webp",
    "alt": "Bright living room with a grey sofa, shelving and garden views",
    "gallery": "Hartwood seasonal range edit",
    "challenge": "Good sheds and planters, weak listings: no dimensions, no assembly detail, and freight priced like parcels.",
    "services": "Catalogue, logistics and seasonal campaigns.",
    "strategy": "Rebuild listings with dimension graphics and assembly sequences, reprice on delivered margin, and plan spring stock a season out.",
    "result": "Conversion and basket completion up, with delivery failures and damage claims down.",
    "metrics": [
      {
        "value": "Higher",
        "label": "Conversion"
      },
      {
        "value": "Fewer",
        "label": "Delivery failures"
      },
      {
        "value": "Larger",
        "label": "Average basket"
      }
    ]
  },
  {
    "name": "Nordform Storage Systems",
    "sub": "Leroy Merlin — storage & organisation",
    "img": "/images/dub-ind-home.webp",
    "alt": "Sofa and coffee table in a glass-walled room",
    "gallery": "Nordform project bundles",
    "challenge": "Single-item baskets and slow variants tying up cash while accessory lines sat unattached.",
    "services": "Merchandising, bundles and analytics.",
    "strategy": "Map accessory relationships, build project-complete bundles, and clear slow finishes before season end.",
    "result": "Basket size and margin per order improved on the same range.",
    "metrics": [
      {
        "value": "Larger",
        "label": "Basket size"
      },
      {
        "value": "Higher",
        "label": "Margin/order"
      },
      {
        "value": "Lower",
        "label": "Stock age"
      }
    ]
  },
  {
    "name": "Casa Lume Lighting",
    "sub": "Leroy Merlin — lighting & electrical",
    "img": "/images/ind-ind-home.webp",
    "alt": "Bright living room with sofa, armchairs and large windows",
    "gallery": "Casa Lume specification rebuild",
    "challenge": "Compatibility questions going unanswered and returns from shoppers who bought the wrong fitting.",
    "services": "Technical content, service and discovery.",
    "strategy": "Compatibility tables on every listing, local-language question handling, and keyword rebuild around project terms.",
    "result": "Fewer wrong-fitting returns and steadier full-price sales across core lines.",
    "metrics": [
      {
        "value": "Fewer",
        "label": "Returns"
      },
      {
        "value": "Faster",
        "label": "Question response"
      },
      {
        "value": "Steadier",
        "label": "Full-price sales"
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
    <div className="lrm-card-head">
      <span className="lrm-tile lrm-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="lrm-list-card">
      <div className="lrm-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function LeroyMerlinSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero lrm-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Leroy Merlin Seller Management</Pill>
              <h1>Leroy Merlin Seller Management for DIY & Home Improvement</h1>
              <p className="lead">Leroy Merlin is a DIY and home-improvement retailer whose marketplaces operate country by country, so sellers face local-language catalogues, local delivery expectations and shoppers planning real projects. Technical accuracy — dimensions, compatibility, installation detail — decides whether a listing sells or comes back. We prepare brands for that project-led buying and run the catalogue country by country, bulky logistics included.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row lrm-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Leroy Merlin audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="lrm-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/fur-hero.webp"
                  alt="A modern living room furnished around a large window"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="lrm-hero-stats">
                {heroStats.map((s) => (
                  <div className="lrm-hero-stat" key={s.label}>
                    <span className="lrm-hero-stat-icon">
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
      <section className="section lrm-page">
        <div className="container">
          <div className="lrm-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Leroy Merlin seller challenges we solve</h2>
            <p className="lead">Leroy Merlin rewards brands whose products slot into a renovation, garden or repair project without guesswork. Most stalled sellers have a technical-content or logistics problem long before price is the issue.</p>
          </div>
          <div className="lrm-prob-grid">
            {problems.map((pr) => (
              <article className="lrm-prob-card" key={pr.title}>
                <span className="lrm-tile lrm-tile-orange lrm-tile-lg">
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
      <section className="section section-soft lrm-page">
        <div className="container">
          <div className="lrm-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Leroy Merlin services</h2>
            <p className="lead">Eight services covering the whole home-improvement marketplace operation. On Leroy Merlin, country acceptance, technical content and delivery capability gate everything else, so that is where the work starts.</p>
          </div>
          <div className="lrm-services-grid">
            {services.map((sv) => (
              <article className="lrm-service-card" key={sv.num}>
                <p className="lrm-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="lrm-closing">Selling DIY or home lines elsewhere too? See <Link href="/manomano-seller-management/">ManoMano</Link> or <Link href="/platforms/">all platforms we support</Link>.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft lrm-page">
        <div className="container">
          <div className="lrm-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">The daily operational work. Delivery reliability on heavy goods and technical question handling are the two things that most often hold a seller back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="lrm-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to Leroy Merlin.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section lrm-page">
        <div className="container">
          <div className="lrm-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Catalogue work is unusually front-loaded, because project shoppers filter on dimensions, materials and compatibility before they ever read marketing copy.</p>
          </div>
          <div className="lrm-ops-grid">
            {catalogCards.map((c) => (
              <article className="lrm-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="lrm-closing">On the last few brands we took on, most listings had no dimension graphic. Adding one is usually free conversion and fewer returns.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft lrm-page">
        <div className="container">
          <div className="lrm-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Leroy Merlin search &amp; organic visibility</h2>
            <p className="lead">Leroy Merlin discovery mixes marketplace search, category browsing, project inspiration and seasonal campaigns. Keywords alone address one of four.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="lrm-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  lrm-page">
        <div className="container">
          <div className="lrm-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Leroy Merlin advertising &amp; paid growth</h2>
            <p className="lead">Paid and promotional levers on Leroy Merlin centre on seasonal offers, project bundles and sponsored visibility where eligible. Timing them to DIY seasons matters more than spend.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="lrm-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft lrm-page">
        <div className="container">
          <div className="lrm-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">Shoppers are planning projects, so imagery has to answer size, finish and installation questions. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="lrm-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="lrm-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="lrm-bullets-card">
            <div className="lrm-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="lrm-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section lrm-page lrm-navy">
        <div className="container">
          <div className="lrm-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control checkout, so optimization means everything upstream — and on Leroy Merlin, specification clarity and delivery confidence do much of the selling.</p>
          </div>
          <div className="lrm-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="lrm-journey-item">
                <h4 className="lrm-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right lrm-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="lrm-conv-grid">
            {conversionCards.map((c) => (
              <article className="lrm-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list lrm-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="lrm-closing lrm-closing-navy">A seller who cannot deliver heavy goods reliably quietly caps their own range no matter how good the product is. Fixing logistics is often worth more than new lines.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  lrm-page">
        <div className="container">
          <div className="lrm-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Marketplace operations &amp; seller performance</h2>
            <p className="lead">The monitoring layer. Ratings, delivery performance and damage rates affect buyer trust and seller standing directly.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section lrm-page">
        <div className="container">
          <div className="lrm-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; regional peaks</h2>
            <p className="lead">The DIY calendar concentrates around spring garden, summer outdoor living, autumn insulation and heating, and January renovation resolve. Planning range and stock around them decides a large share of the year.</p>
          </div>
          <div className="lrm-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="lrm-timeline-item">
                <h4 className="lrm-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right lrm-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="lrm-ops-grid">
            {campaignCards.map((c) => (
              <article className="lrm-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="lrm-closing">Peak moments are won on catalogue and freight preparation, not last-minute price cuts. Treating spring garden season as normal weeks is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft lrm-page">
        <div className="container">
          <div className="lrm-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Leroy Merlin growth process</h2>
            <p className="lead">Six steps. Country acceptance, technical catalogue and delivery capability sit at the front, because nothing else can start until products are shoppable and deliverable in that market.</p>
          </div>
          <div className="lrm-steps-grid">
            {steps.map((st) => (
              <article className="lrm-step-card" key={st.num}>
                <p className="lrm-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="lrm-closing">Promoting a catalogue with missing dimensions harder is the most common wasted effort on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section lrm-page">
        <div className="container">
          <div className="lrm-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Leroy Merlin services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most brands need two of these, not eight.</p>
          </div>
          <div className="lrm-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`lrm-compare-row${i % 2 === 1 ? " lrm-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft lrm-page">
        <div className="container">
          <div className="lrm-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Leroy Merlin</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="lrm-why-grid">
            {whyUs.map((w) => (
              <article className="lrm-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section lrm-page">
        <div className="container">
          <div className="lrm-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Leroy Merlin results &amp; case studies</h2>
            <p className="lead">Three home-improvement brands with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="lrm-case-grid">
            {cases.map((c) => (
              <article className="lrm-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="lrm-case-sub">{c.sub}</p>
                <Image className="lrm-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="lrm-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="lrm-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="lrm-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="lrm-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="lrm-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="lrm-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="lrm-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row lrm-case-btns">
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
      <section className="section lrm-page">
        <div className="container">
          <div className="lrm-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Leroy Merlin FAQs</h2>
            <p className="lead">Eight questions that come up in most Leroy Merlin conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section lrm-page final-cta-blue lrm-cta">
        <div className="container">
          <h2>Find out what your range could do on Leroy Merlin</h2>
          <p className="lead">Book a Leroy Merlin audit. We will review country readiness, technical catalogue quality, pricing, imagery, bulky delivery and damage rates, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row lrm-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Leroy Merlin audit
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

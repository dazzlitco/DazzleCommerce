import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Decathlon Marketplace Management Agency | Sports Seller Growth",
  description: "Decathlon Marketplace management for sports brands: curated seller onboarding, category-fit range planning, technical product content, listing SEO, seasonal campaigns and marketplace operations.",
  alternates: { canonical: "https://dazzlecommerce.com/decathlon-marketplace-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/decathlon-marketplace-management/",
    siteName: "Dazzle Commerce",
    title: "Decathlon Marketplace Management Agency | Sports Seller Growth",
    description: "Decathlon Marketplace management for sports brands: curated seller onboarding, category-fit range planning, technical product content, listing SEO, seasonal campaigns and marketplace operations.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Decathlon Marketplace Management Agency | Sports Seller Growth",
    description: "Decathlon Marketplace management for sports brands: curated seller onboarding, category-fit range planning, technical product content, listing SEO, seasonal campaigns and marketplace operations.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Can anyone start selling on Decathlon Marketplace?",
    "a": "No. Decathlon's marketplace is curated around sports categories, and acceptance, category access and brand fit sit with Decathlon. We prepare the category-fit case, range plan and technical catalogue so you present credibly, but we cannot guarantee acceptance or a start date."
  },
  {
    "q": "How do Decathlon Marketplace fees work?",
    "a": "Marketplace sellers generally pay commission on completed sales, with terms varying by category and agreement, and you carry delivery and returns costs within the model. Rates change, so we model net margin per product — commission, delivery, returns rate and promotion depth included — before any range is committed."
  },
  {
    "q": "What categories fit Decathlon best?",
    "a": "Products with a clear sport, level and intended use — the closer your range sits to a recognisable activity, the easier it is to place beside Decathlon's own ranges. Generalist or non-sports lines are a hard sell, and we will tell you that before you spend on onboarding."
  },
  {
    "q": "Why are our products visible but not selling?",
    "a": "Usually technical clarity: unclear sizing, unstated level or intended use, or packshots beside in-action imagery. Sports shoppers compare specifications, and listings that withhold them get skipped."
  },
  {
    "q": "Who handles delivery, returns and customer questions?",
    "a": "You do, within Decathlon's seller standards. Sellers dispatch, manage returns — bulky kit included — and answer sizing and technical questions to marketplace service levels. We coordinate and monitor that operation, but the obligations sit with your business."
  },
  {
    "q": "What compliance do we need ready?",
    "a": "Expect product safety, applicable standards, warnings and labelling for your category to be evidenced during onboarding, with market-specific requirements where you sell. We map them for your range before applying rather than discovering gaps mid-process."
  },
  {
    "q": "Who owns the Decathlon account and catalogue?",
    "a": "You do, always. The account, catalogue, ratings and trading history sit with your business. We operate as your partner with the access you grant, and documentation stays with you if the relationship ends."
  },
  {
    "q": "Can you run Decathlon alongside eBay and our own store?",
    "a": "Yes. One technical catalogue and stock pool can serve several channels, with pricing and promotions planned so channels do not undercut each other. See our eBay and platforms pages for the wider picture."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-person-running",
    "value": "Sport-led",
    "label": "Category structure"
  },
  {
    "icon": "fa-solid fa-door-open",
    "value": "Curated",
    "label": "Seller onboarding"
  },
  {
    "icon": "fa-solid fa-chart-line",
    "value": "Higher",
    "label": "Season sell-through"
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "value": "Fewer",
    "label": "Size-related returns"
  }
];

const heroChecks = [
  "Honest model first: Decathlon's marketplace is curated around sports categories — we build the category-fit case, and Decathlon decides who is accepted",
  "Catalogue written like sports retail: intended use, level, sizing and technical specifications complete for every product",
  "Pricing modelled after commission, delivery and the returns rate sized sports gear actually carries, so growth is profitable growth"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "No category-fit case",
    "body": "Applying with a generalist range and no clear sport, level or use case Decathlon can place."
  },
  {
    "icon": "fa-solid fa-shirt",
    "title": "Weak size guidance",
    "body": "No size charts, fit notes or between-sizes advice, so shoppers guess — and send it back."
  },
  {
    "icon": "fa-solid fa-gauge",
    "title": "Level and use unclear",
    "body": "Beginner versus advanced, road versus trail, left unstated, so the wrong shoppers buy."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "Safety and compliance gaps",
    "body": "Missing standards, warnings or labelling detail stalling onboarding and listings."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Imagery off the pace",
    "body": "Static packshots beside in-action sports photography, quietly losing every comparison."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion dependence",
    "body": "Sales only in clearance because full-price listings never earned visibility in season."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Seasons missed",
    "body": "Ski, cycling, running and back-to-school sport peaks arriving with no stock plan."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Titles buyers cannot search",
    "body": "Brand jargon instead of the sport, activity and specification terms shoppers type."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Technical questions unanswered",
    "body": "Sizing, compatibility and care questions left hanging while the season moves on."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Bulky kit unplanned",
    "body": "Bikes, weights and outdoor gear priced as parcels until freight eats the margin."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "No sell-through view",
    "body": "Slow sizes and colours never marked down in season, tying up cash until clearance."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Accessories unattached",
    "body": "Nutrition, spares and care lines never merchandised with the main product."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Decathlon Marketplace Management",
    "body": "Onboarding case, range planning by sport and the weekly trading rhythm in season.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Listing & Catalog Management",
    "body": "Specifications, sizing, level and intended-use detail completed to marketplace standard."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Decathlon SEO & Discovery",
    "body": "Keyword research for how shoppers search by sport, activity, level and specification.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Promotions & Retail Media",
    "body": "Seasonal offers and sponsored visibility where eligible, modelled against net margin.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Seasonal Sport Management",
    "body": "Winter sports, cycling spring, summer outdoor and back-to-school peaks planned with stock ready."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Photography & Creative",
    "body": "In-action and detail imagery that holds its own beside Decathlon's own ranges.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Conversion & Returns Optimization",
    "body": "Size guidance, level clarity and imagery that lift conversion and cut avoidable returns.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Category Expansion",
    "body": "Sell-through by size, colour and sport, plus a route into adjacent categories.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Keyword research by sport, activity and level",
      "Competitor range and price analysis in your category",
      "Category, safety and attribute requirement mapping"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Titles with sport, product and key specification clear",
      "Intended use, level and sizing detail in full",
      "Materials, weight and care information stated plainly",
      "Copy written for shoppers comparing against own-brand ranges"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalogue Structure",
    "items": [
      "Size and colour variants grouped the way shoppers filter",
      "Category placement matched to Decathlon's sport taxonomy",
      "In-action and detail imagery standards",
      "Seasonal range architecture, core versus seasonal lines"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Sell-through tracking by size, colour and price band",
      "Returns-reason analysis feeding listing fixes",
      "In-season markdown cadence before clearance",
      "Continuous updates on a documented cycle"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Marketplace account management — onboarding file, range and brand presentation",
    "Catalogue maintenance by sport and season, variants included",
    "Pricing and competitor monitoring across sports retail"
  ],
  [
    "Customer service coordination, including sizing and technical questions",
    "Operational monitoring — dispatch time, delivery performance and ratings",
    "Returns handling and root-cause tracking by size and product"
  ],
  [
    "Promotion and seasonal campaign maintenance",
    "Performance reporting on sell-through, returns and net margin",
    "Ongoing optimization queued weekly and prioritised by revenue impact"
  ]
];

const organicLists: string[][] = [
  [
    "Keyword research from sports shopper search behaviour",
    "Title optimization with sport and specification terms up front",
    "Attribute completeness, which feeds search filtering"
  ],
  [
    "Category placement by sport and level done properly",
    "Imagery quality as a click-through factor in grids",
    "Ratings and review volume as standing visibility inputs"
  ],
  [
    "Price position against comparable sports retail ranges",
    "Seasonal content refreshed ahead of sport peaks",
    "Competitor tracking across sports marketplaces"
  ]
];

const paidLists: string[][] = [
  [
    "Seasonal offer construction by margin and stock position",
    "Sponsored placements where eligible, tested by category",
    "Bundle pricing that attaches accessories and consumables"
  ],
  [
    "Campaign timing built around ski, cycling, running and outdoor peaks",
    "Creative that shows the product in its sport",
    "Launch support separated from evergreen trading activity"
  ],
  [
    "Discount depth modelled against returns rate",
    "Channel-level budget split across Decathlon and other sports channels",
    "Promotion measured against net margin, not headline revenue"
  ]
];

const healthLists: string[][] = [
  [
    "Ratings, reviews and technical-question monitoring",
    "Listing status — rejected, flagged or non-compliant products",
    "Dispatch time and delivery performance tracking"
  ],
  [
    "Returns tracking with cause analysis by size and product",
    "Stock and sell-through monitoring by sport and season",
    "Pricing monitoring across sports competitors"
  ],
  [
    "Safety, standards and labelling maintenance",
    "Seasonal campaign calendar awareness",
    "Operational reporting with an exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/portfolio-fitness-gear.webp",
    "alt": "Hands gripping dumbbells in a gym",
    "title": "Strength & fitness detail"
  },
  {
    "img": "/images/fsh-insight-seo.webp",
    "alt": "Sneakers beside a folded hoodie on a plain background",
    "title": "Footwear & apparel"
  },
  {
    "img": "/images/sft-acquisition-2.webp",
    "alt": "A pair of grey and orange running shoes on a white background",
    "title": "Footwear product shot"
  },
  {
    "img": "/images/sft-acquisition.webp",
    "alt": "A running shoe striking the road surface in close-up",
    "title": "Running in action"
  },
  {
    "img": "/images/sft-community.webp",
    "alt": "A group of women lifting small dumbbells in a bright studio",
    "title": "Group training edit"
  },
  {
    "img": "/images/sft-insight-seo.webp",
    "alt": "A runner training on a pavement in a city",
    "title": "Outdoor & seasonal lines"
  },
  {
    "img": "/images/fsh-returns.webp",
    "alt": "Folded garments packed in a cardboard box",
    "title": "Packing & returns"
  },
  {
    "img": "/images/sft-merchandising.webp",
    "alt": "Dumbbells and a resistance band laid out on a wooden surface",
    "title": "Equipment flat lay"
  }
];

const creativeLists: string[][] = [
  [
    "In-action imagery in the product's actual sport",
    "Size, fit and scale graphics that prevent returns",
    "Specification and material close-ups under honest lighting",
    "Level and intended-use callouts where format allows"
  ],
  [
    "Colour-accurate imagery across every variant",
    "Seasonal campaign creative per sport",
    "Brand page presentation maintained to retail standard",
    "Short product clips for technique-critical lines"
  ]
];

const journeyLabels = [
  "Sport search",
  "Product page",
  "Size & spec check",
  "Repeat purchase"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Price against comparable sports retail ranges",
      "Range architecture by sport and level",
      "Promotion depth planned, not panicked"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "In-action imagery that survives grid comparison",
      "Size, level and specification clarity",
      "Variant availability kept honest in season"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Ratings and answered technical questions",
      "Delivery promises kept, bulky kit included",
      "Returns process explained before purchase"
    ]
  },
  {
    "title": "Retention",
    "items": [
      "Seasonal drops shoppers return for",
      "Accessory and consumable replenishment",
      "Quality that earns the next season's purchase"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "Range & compliance",
  "Catalogue ready",
  "Season launch",
  "Sport peak",
  "Post-season"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Sporting Calendar",
    "items": [
      "Ski, cycling, running and outdoor peaks planned ahead",
      "Ranges built around seasonal sports",
      "Stock and freight planning against peak demand"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion Mechanics",
    "items": [
      "Offer construction with modelled net margin",
      "Markdown cadence by variant, in season",
      "Price monitoring across channels during events"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Campaign Traffic",
    "items": [
      "Visibility scaled for campaign windows",
      "Imagery and title refresh per sport",
      "New-season support inside event traffic"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Season",
    "items": [
      "Net margin after commission and returns",
      "Sell-through quality from campaign buyers",
      "Learnings fed into the next season's range"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Curation readiness, category fit, catalogue specification quality, pricing, imagery, delivery and returns. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Sport keyword research, competitor range analysis, plus a margin model with commission and returns in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan around the sporting calendar, with named owners and target metrics."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Fix catalogue, imagery and size guidance before pushing promotions."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Offers and visibility timed to sport seasons, scaled into peaks."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Ratings, dispatch and returns monitored weekly, then scaling — more sports, or adjacent channels."
  }
];

const fitRows = [
  {
    "goal": "Get accepted and launch",
    "fit": "Curation readiness — category-fit case, range plan and technical catalogue."
  },
  {
    "goal": "Fix listings that do not convert",
    "fit": "Catalogue management — specifications, imagery, size guidance and variants."
  },
  {
    "goal": "Improve marketplace discovery",
    "fit": "Decathlon SEO plus sport-category placement and attribute completeness."
  },
  {
    "goal": "Increase in-season sales",
    "fit": "Catalogue optimization plus presentation plus promotions, in that order."
  },
  {
    "goal": "Reduce size-related returns",
    "fit": "Fit guidance, honest imagery and returns-reason analysis by variant."
  },
  {
    "goal": "Protect ratings",
    "fit": "Technical question handling, dispatch discipline and delivery promises kept."
  },
  {
    "goal": "Clear slow sizes",
    "fit": "In-season markdown cadence and bundle offers for aged variants."
  },
  {
    "goal": "Expand into adjacent sports",
    "fit": "Category expansion planning on one catalogue and stock plan."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-person-running",
    "title": "Sport-Native Focus",
    "body": "Decathlon shoppers buy by sport and level, and we build listings that speak that language."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About Curation",
    "body": "Acceptance sits with Decathlon; we prepare you properly and say so before you spend anything."
  },
  {
    "icon": "fa-solid fa-ruler",
    "title": "Specification Discipline",
    "body": "Sizing, level and intended use treated as conversion work, not admin."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "We Protect Ratings",
    "body": "Questions, dispatch and returns monitored weekly, because trust gates repeat buying."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Seasonal Calendar Discipline",
    "body": "Sport peaks planned well ahead rather than reactively."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "Sell-through by variant, returns reasons and stock age drive decisions."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Net margin after commission and returns — less flattering, more useful."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "Decathlon alongside eBay and specialist sports channels, kept in harmony."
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
    "name": "Forme Training Co.",
    "sub": "Decathlon Marketplace — fitness apparel",
    "img": "/images/can-ind-sports.webp",
    "alt": "A group training together in a gym",
    "gallery": "Forme Training seasonal edit",
    "challenge": "Strong kit, weak presentation: packshots only and no size or intended-use guidance beside Decathlon's own ranges.",
    "services": "Catalogue, imagery and seasonal campaigns.",
    "strategy": "Rebuild listings with in-action imagery, level and sizing detail, and plan the training season a quarter out.",
    "result": "Conversion and in-season sell-through up, with size-related returns down.",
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
    "name": "Pulseform Training",
    "sub": "Decathlon Marketplace — training accessories",
    "img": "/images/uk-ind-sports.webp",
    "alt": "A group training with resistance bands in a gym",
    "gallery": "Pulseform accessory bundles",
    "challenge": "Single-item baskets and slow variants tying up cash while spares and consumables sat unattached.",
    "services": "Merchandising, bundles and analytics.",
    "strategy": "Map accessory relationships, build training-ready bundles, and markdown slow sizes in season.",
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
    "name": "Strideform Running",
    "sub": "Decathlon Marketplace — running & training",
    "img": "/images/dub-ind-sports.webp",
    "alt": "Group training with resistance bands under neon light",
    "gallery": "Strideform size-guide rebuild",
    "challenge": "Sizing questions going unanswered and returns from shoppers who bought between sizes.",
    "services": "Technical content, service and discovery.",
    "strategy": "Fit guidance on every listing, question handling within service standards, and keyword rebuild around running terms.",
    "result": "Fewer wrong-size returns and steadier full-price sales across core lines.",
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
    <div className="dct-card-head">
      <span className="dct-tile dct-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="dct-list-card">
      <div className="dct-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function DecathlonMarketplaceManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero dct-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Decathlon Marketplace Management</Pill>
              <h1>Decathlon Marketplace Management for Sports Brands</h1>
              <p className="lead">Decathlon is a sports retailer first and a marketplace second: third-party sellers sit beside its own well-known ranges, in categories organised by sport rather than by generic product type. Curated onboarding and genuine category fit decide who gets in, and technical credibility decides who sells. We prepare sports brands for that standard and run the catalogue season by season, sport by sport.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row dct-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Decathlon audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="dct-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/aus-ind-sports.webp"
                  alt="Athletes training with resistance equipment in a gym"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="dct-hero-stats">
                {heroStats.map((s) => (
                  <div className="dct-hero-stat" key={s.label}>
                    <span className="dct-hero-stat-icon">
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
      <section className="section dct-page">
        <div className="container">
          <div className="dct-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Decathlon Marketplace seller challenges we solve</h2>
            <p className="lead">Decathlon rewards brands that genuinely belong in a sport and can prove it with product detail. Most stalled sellers have a category-fit or technical-content problem long before price is the issue.</p>
          </div>
          <div className="dct-prob-grid">
            {problems.map((pr) => (
              <article className="dct-prob-card" key={pr.title}>
                <span className="dct-tile dct-tile-orange dct-tile-lg">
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
      <section className="section section-soft dct-page">
        <div className="container">
          <div className="dct-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Decathlon Marketplace services</h2>
            <p className="lead">Eight services covering the whole sports marketplace operation. On Decathlon, acceptance, category fit and technical content gate everything else, so that is where the work starts.</p>
          </div>
          <div className="dct-services-grid">
            {services.map((sv) => (
              <article className="dct-service-card" key={sv.num}>
                <p className="dct-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="dct-closing">Selling sports lines elsewhere too? See <Link href="/ebay-store-management/">eBay</Link> or <Link href="/platforms/">all platforms we support</Link>.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft dct-page">
        <div className="container">
          <div className="dct-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">The daily operational work. In-season stock availability and sizing question handling are the two things that most often hold a seller back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="dct-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to Decathlon Marketplace.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section dct-page">
        <div className="container">
          <div className="dct-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Catalogue work is unusually front-loaded, because curated acceptance and sport-led browsing both judge the listing before the shopper does.</p>
          </div>
          <div className="dct-ops-grid">
            {catalogCards.map((c) => (
              <article className="dct-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="dct-closing">On the last few brands we took on, most listings had no proper size guidance. Adding it is usually free conversion and fewer returns.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft dct-page">
        <div className="container">
          <div className="dct-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Decathlon search &amp; organic visibility</h2>
            <p className="lead">Decathlon discovery mixes marketplace search, sport-category browsing, seasonal campaigns and curated edits. Keywords alone address one of four.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="dct-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  dct-page">
        <div className="container">
          <div className="dct-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Decathlon advertising &amp; paid growth</h2>
            <p className="lead">Paid and promotional levers on Decathlon centre on seasonal offers, campaign moments and sponsored visibility where eligible. Timing them to the sporting calendar matters more than spend.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="dct-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft dct-page">
        <div className="container">
          <div className="dct-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">Presentation is the storefront beside Decathlon's own ranges. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="dct-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="dct-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="dct-bullets-card">
            <div className="dct-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="dct-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section dct-page dct-navy">
        <div className="container">
          <div className="dct-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control checkout, so optimization means everything upstream — and on Decathlon, technical credibility and size clarity do much of the selling.</p>
          </div>
          <div className="dct-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="dct-journey-item">
                <h4 className="dct-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right dct-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="dct-conv-grid">
            {conversionCards.map((c) => (
              <article className="dct-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list dct-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="dct-closing dct-closing-navy">A brand that only trades in clearance quietly trains shoppers to wait. Building in-season full-price visibility is often worth more than deeper discounts.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  dct-page">
        <div className="container">
          <div className="dct-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Marketplace operations &amp; seller performance</h2>
            <p className="lead">The monitoring layer. Ratings, dispatch performance and returns outcomes affect buyer trust and seller standing directly.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section dct-page">
        <div className="container">
          <div className="dct-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; regional peaks</h2>
            <p className="lead">The sporting calendar concentrates around winter sports, spring cycling and running, summer outdoor and back-to-school. Planning range and stock around those seasons decides a large share of the year.</p>
          </div>
          <div className="dct-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="dct-timeline-item">
                <h4 className="dct-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right dct-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="dct-ops-grid">
            {campaignCards.map((c) => (
              <article className="dct-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="dct-closing">Peak moments are won on catalogue and stock preparation, not last-minute price cuts. Treating the ski season as normal weeks is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft dct-page">
        <div className="container">
          <div className="dct-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Decathlon growth process</h2>
            <p className="lead">Six steps. Acceptance, category fit and technical catalogue sit at the front, because nothing else can start until the brand is approved and products are shoppable by sport.</p>
          </div>
          <div className="dct-steps-grid">
            {steps.map((st) => (
              <article className="dct-step-card" key={st.num}>
                <p className="dct-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="dct-closing">Promoting a catalogue with unclear sizing harder is the most common wasted effort on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section dct-page">
        <div className="container">
          <div className="dct-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Decathlon services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most brands need two of these, not eight.</p>
          </div>
          <div className="dct-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`dct-compare-row${i % 2 === 1 ? " dct-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft dct-page">
        <div className="container">
          <div className="dct-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Decathlon</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="dct-why-grid">
            {whyUs.map((w) => (
              <article className="dct-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section dct-page">
        <div className="container">
          <div className="dct-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Decathlon results &amp; case studies</h2>
            <p className="lead">Three sports brands with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="dct-case-grid">
            {cases.map((c) => (
              <article className="dct-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="dct-case-sub">{c.sub}</p>
                <Image className="dct-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="dct-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="dct-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="dct-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="dct-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="dct-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="dct-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="dct-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row dct-case-btns">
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
      <section className="section dct-page">
        <div className="container">
          <div className="dct-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Decathlon FAQs</h2>
            <p className="lead">Eight questions that come up in most Decathlon conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section dct-page final-cta-blue dct-cta">
        <div className="container">
          <h2>Find out what your brand could do on Decathlon Marketplace</h2>
          <p className="lead">Book a Decathlon audit. We will review curation readiness, category fit, catalogue quality, pricing, imagery, delivery and returns, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row dct-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Decathlon audit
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

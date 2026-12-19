import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Houzz Seller Management Agency | Home Brand Growth",
  description: "Houzz seller and pro management for home brands and professionals: Houzz Shop catalog and content, pro profile and reviews, Houzz advertising, lead quality and project-driven growth.",
  alternates: { canonical: "https://dazzlecommerce.com/houzz-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/houzz-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Houzz Seller Management Agency | Home Brand Growth",
    description: "Houzz seller and pro management for home brands and professionals: Houzz Shop catalog and content, pro profile and reviews, Houzz advertising, lead quality and project-driven growth.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Houzz Seller Management Agency | Home Brand Growth",
    description: "Houzz seller and pro management for home brands and professionals: Houzz Shop catalog and content, pro profile and reviews, Houzz advertising, lead quality and project-driven growth.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Is Houzz a shop, a lead platform, or both?",
    "a": "Both, and they are distinct. Brands can sell products through the Houzz Shop, while professionals — designers, contractors, architects — list profiles to win project enquiries. Some businesses do both. The setup, fees and success metrics differ, so the first job is choosing the right route."
  },
  {
    "q": "How do Houzz fees work?",
    "a": "It depends on the route: shop selling generally involves marketplace-style fees on orders, while pro visibility and lead programmes are typically subscription or advertising based. Terms vary by category and programme, so we model contribution or cost per won project with your actual terms rather than quoting a headline rate."
  },
  {
    "q": "Why is our Houzz presence not generating enquiries?",
    "a": "Usually shortlist failure: weak project photography, few reviews, incomplete services or locations, or no price guidance. Homeowners save and compare long before they enquire, so invisibility in inspiration search is the common root cause."
  },
  {
    "q": "How important are reviews on Houzz?",
    "a": "Very. Home projects are high-trust purchases, and ratings influence both visibility and whether a homeowner enquires at all. We manage review generation within Houzz rules, respond to every review, and feed recurring themes back into profile content."
  },
  {
    "q": "Does Houzz run advertising for brands and pros?",
    "a": "Yes, Houzz offers sponsored placements and pro advertising programmes. We structure spend by margin or lead quality and measure it against contribution and won projects — not clicks alone, which flatter almost every campaign."
  },
  {
    "q": "What content actually matters most?",
    "a": "Project photography with room, style and scope context; complete dimensions and finishes for products; and reviews that mention communication and quality. Ideabooks organised by room and style help homeowners save and return to you."
  },
  {
    "q": "Who owns the Houzz presence?",
    "a": "You do, always. The shop catalog, pro profile, projects, reviews and performance history sit with your business. We work as your operating partner with the access you grant, and if the relationship ends everything — content, photography, campaign history and documentation — stays with you."
  },
  {
    "q": "Can you manage Houzz alongside our own store and search ads?",
    "a": "Yes, and most home businesses need channel harmony: pricing, promotions and content planned together so channels do not undercut each other. See our platforms page for the wider picture."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-camera",
    "value": "+36%",
    "label": "Profile saves"
  },
  {
    "icon": "fa-solid fa-star",
    "value": "4.9",
    "label": "Review rating held"
  },
  {
    "icon": "fa-solid fa-chart-line",
    "value": "3.3x",
    "label": "Qualified leads"
  },
  {
    "icon": "fa-solid fa-house",
    "value": "98%",
    "label": "Catalog accuracy"
  }
];

const heroChecks = [
  "Honest model first: Houzz is a pro and home marketplace — product selling and professional lead generation are different programmes with different rules",
  "Project photography and reviews treated as the ranking inputs they are, not portfolio decoration",
  "Lead quality measured to quoted and won projects, not counted as raw enquiries"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-camera",
    "title": "Weak project photography",
    "body": "Dim, wide-angle phone shots that lose the inspiration feed to professionally shot projects."
  },
  {
    "icon": "fa-solid fa-star-half-stroke",
    "title": "Reviews unmanaged",
    "body": "Few reviews, slow responses, and recurring complaints never addressed in the profile."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Incomplete product catalog",
    "body": "Missing dimensions, materials or finish options that homeowners need before buying."
  },
  {
    "icon": "fa-solid fa-users-slash",
    "title": "Profile treated as a listing",
    "body": "A bare pro profile with no projects, ideabooks or story for homeowners to save and share."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Pricing opacity",
    "body": "No price guidance where competitors show ranges, so enquiries arrive unqualified or not at all."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Slow lead response",
    "body": "Enquiries answered days later, after the homeowner has booked a competitor’s consultation."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Invisible in search",
    "body": "Services, locations and product attributes incomplete, so Houzz cannot match you to projects."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Shop and pro routes confused",
    "body": "Expecting product sales from a pro profile, or project leads from a shop catalog, with neither set up properly."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Seasonal demand missed",
    "body": "Renovation and outdoor-living peaks arriving with no content or advertising prepared."
  },
  {
    "icon": "fa-solid fa-image",
    "title": "Generic product imagery",
    "body": "Manufacturer pack shots only, with no in-room scale or finish detail for comparison shoppers."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "No lead-quality view",
    "body": "Enquiries counted with no tracking to consultations, quotes or won projects."
  },
  {
    "icon": "fa-solid fa-clock",
    "title": "Managed as a side channel",
    "body": "Houzz updated occasionally while other channels get attention, so content and reviews go stale."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Houzz Account & Pro Profile Management",
    "href": "/ecommerce-management/",
    "body": "Shop or pro operations, profile completeness and the weekly rhythm that keeps Houzz working."
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Catalog & Product Content Management",
    "body": "Product pages with dimensions, materials, finishes and imagery homeowners trust."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Houzz SEO & Visibility Optimization",
    "href": "/ecommerce-seo/",
    "body": "Keyword, service and location research for how homeowners search projects and products."
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Houzz Advertising Management",
    "href": "/ecommerce-ppc/",
    "body": "Sponsored placements and pro advertising structured by lead quality and margin."
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Promotion & Seasonal Management",
    "body": "Renovation seasons, outdoor-living peaks and sale events planned with content ready."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Project Photography & Creative",
    "href": "/ecommerce-creative-content/",
    "body": "Project galleries, ideabooks and in-room imagery that earn saves and enquiries."
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Conversion & Lead Optimization",
    "href": "/conversion-rate-optimization/",
    "body": "Profile, pricing guidance and response discipline that turn saves into consultations."
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Growth Strategy",
    "href": "/ecommerce-marketing/",
    "body": "Lead-to-project tracking, catalog contribution and multi-channel home strategy."
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Keyword research from homeowner search behaviour",
      "Competitor content, price and review analysis",
      "Category, service and location requirement mapping"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing & Profile Content",
    "items": [
      "Titles with room, style and key material clear",
      "Dimensions, finishes and care guidance in full",
      "Project descriptions with scope and budget context",
      "Copy written for homeowners, not trade catalogues"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalog & Profile Structure",
    "items": [
      "Product setup and variation structure",
      "Service areas and categories completed",
      "Image compliance with Houzz guidelines",
      "New range or project launch readiness"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Content quality and enquiry tracking by page",
      "Search visibility by keyword and location",
      "Review themes fed back into profile content",
      "Continuous updates on a documented cycle"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Account management — shop, pro profile, users and settings",
    "Catalog publication, content monitoring and issue resolution",
    "Pricing and promotion monitoring across competing brands"
  ],
  [
    "Project gallery and ideabook management",
    "Operational monitoring — lead response time and review flow",
    "Inventory coordination including promotion stock planning"
  ],
  [
    "Review generation and response management within the rules",
    "Performance reporting on leads, sales, ratings and saves",
    "Ongoing optimization queued weekly and prioritised by revenue impact"
  ]
];

const organicLists: string[][] = [
  [
    "Keyword research from homeowner search behaviour",
    "Title and project optimization with room and style up front",
    "Attribute, service and location completeness"
  ],
  [
    "Project photography quality as a save-rate factor",
    "Reviews and ratings as visibility inputs",
    "Ideabook and profile activity as standing signals"
  ],
  [
    "Price guidance and availability effects on enquiries",
    "Response speed as a ranking and trust factor",
    "Competitor visibility tracking by keyword and area"
  ]
];

const paidLists: string[][] = [
  [
    "Campaign structure by service, product and intent",
    "Targeting aligned to location and project type",
    "Budget management by placement and competitive position"
  ],
  [
    "Budget pacing built around renovation and outdoor seasons",
    "Search-term and placement analysis reviewed weekly",
    "New range launch support separated from evergreen spend"
  ],
  [
    "Promotion and advertising interaction modelled together",
    "Channel-level budget split across Houzz, search and social",
    "Advertising measured against won projects and contribution"
  ]
];

const healthLists: string[][] = [
  [
    "Ratings, reviews and question monitoring",
    "Catalog and profile status — incomplete or non-compliant pages",
    "Lead response time and consultation follow-through"
  ],
  [
    "Return and complaint tracking with cause analysis",
    "Inventory and availability monitoring for shop products",
    "Pricing and promotion monitoring across competing brands"
  ],
  [
    "Brand, claim and credential compliance maintenance",
    "Seasonal calendar and programme deadline awareness",
    "Operational reporting with an exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/fur-merchandising.webp",
    "alt": "Minimal white living room with curved furniture",
    "title": "Project gallery"
  },
  {
    "img": "/images/jumia-tile-lifestyle.webp",
    "alt": "Reading corner with shelving, armchair and plants",
    "title": "In-room lifestyle"
  },
  {
    "img": "/images/portfolio-luxury-comforts.webp",
    "alt": "Green sofa in a living room with red curtains",
    "title": "Finish & fabric detail"
  },
  {
    "img": "/images/aus-ind-home.webp",
    "alt": "Grey sectional sofa in a room with garden views",
    "title": "Scale in room"
  },
  {
    "img": "/images/can-ind-home.webp",
    "alt": "Light sofa and shelving beside large windows",
    "title": "Ideabook imagery"
  },
  {
    "img": "/images/dub-ind-home.webp",
    "alt": "Sofa and coffee table in a glass-walled room",
    "title": "Room-set photography"
  },
  {
    "img": "/images/aliexpress-tile-lifestyle.webp",
    "alt": "Armchairs beside a fireplace in a bright room",
    "title": "Seasonal styling"
  },
  {
    "img": "/images/noon-tile-lifestyle.webp",
    "alt": "Woman opening a kitchen drawer in a bright kitchen",
    "title": "Product in use"
  }
];

const creativeLists: string[][] = [
  [
    "Project photography meeting Houzz size and quality guidelines",
    "Dimension and finish graphics that answer comparison questions",
    "Before-and-after sets that prove transformation",
    "Lifestyle imagery in real home contexts"
  ],
  [
    "Scale references for furniture, lighting and fixtures",
    "Seasonal campaign creative produced ahead of peaks",
    "Profile and ideabook creative maintained across seasons",
    "Short project video where the category supports it"
  ]
];

const journeyLabels = [
  "Inspiration",
  "Profile / product",
  "Enquiry",
  "Won project"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Price guidance against competing pros and brands",
      "Titles aligned to homeowner intent",
      "Service area and specialism clarity"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Project gallery sequence and cover images",
      "Dimension and finish clarity",
      "Ideabook organisation by room and style"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Ratings, reviews and answered questions",
      "Credentials, awards and project history where true",
      "Response speed and consultation quality"
    ]
  },
  {
    "title": "Retention",
    "items": [
      "Past-client review and referral flow",
      "Seasonal content for repeat projects",
      "Complaint causes fixed at content level"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "Content & stock",
  "Assets due",
  "Traffic push",
  "Peak season",
  "Post-campaign"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Home Calendar",
    "items": [
      "Renovation and outdoor seasons planned ahead",
      "Sale event participation for shop products",
      "Stock and content planning against forecast demand"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion Mechanics",
    "items": [
      "Discount and bundle construction with modelled margin",
      "Consultation and quote incentive design",
      "Price monitoring across channels during events"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Campaign Traffic",
    "items": [
      "Advertising budget scaling for peak windows",
      "Profile, gallery and ideabook refresh",
      "New range launch support inside seasonal traffic"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Campaign",
    "items": [
      "Contribution after discount, ads and returns",
      "Lead quality from seasonal enquiries",
      "Learnings fed into the next season cycle"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Route fit (shop, pro or both), profile and catalog content, search visibility, reviews, advertising and lead handling. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Homeowner keyword research, competitor and price-position analysis, plus a contribution model with fees and advertising in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan around the home calendar, with named owners and target metrics."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Fix photography, dimensions and reviews before spending on traffic."
  },
  {
    "num": "05",
    "title": "Advertise & Grow",
    "body": "Campaigns structured and paced to seasons, scaled into peaks and pulled back between them."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Reviews, response time and lead quality monitored weekly, then scaling — more categories, new areas, or adjacent channels."
  }
];

const fitRows = [
  {
    "goal": "Choose the right Houzz route",
    "fit": "Route assessment — shop, pro profile or both, with honest programme fit."
  },
  {
    "goal": "Fix an invisible profile",
    "fit": "Profile management — projects, ideabooks, services and locations."
  },
  {
    "goal": "Improve product visibility",
    "fit": "Houzz SEO — homeowner keyword research and catalog quality work."
  },
  {
    "goal": "Increase product sales",
    "fit": "Content optimization plus advertising plus promotions, in that order."
  },
  {
    "goal": "Win more projects",
    "fit": "Lead optimization, review strategy and response discipline."
  },
  {
    "goal": "Protect ratings & reviews",
    "fit": "Review generation and response management with complaint-cause fixes."
  },
  {
    "goal": "Improve ad efficiency",
    "fit": "Advertising restructure — targeting, budgets and season-aware pacing."
  },
  {
    "goal": "Expand across home channels",
    "fit": "Multi-channel strategy across Houzz, search, social and your own store."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-house",
    "title": "Home-Category Focus",
    "body": "Houzz homeowners research like planners, and we build profiles and pages that answer like one."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About the Routes",
    "body": "Shop selling and pro leads are different programmes; we say which fits before you spend anything."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Photography as the Engine",
    "body": "Project imagery treated as ranking work, not portfolio decoration."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "We Protect Reviews",
    "body": "Reviews and questions monitored weekly, because trust gates enquiries on Houzz."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Seasonal Discipline",
    "body": "Renovation and outdoor peaks planned well ahead rather than reactively."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "Saves, lead quality and catalog contribution drive decisions."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Won projects and contribution after fees and ads — less flattering, more useful."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "Houzz alongside search, social and your own store, with pricing kept in harmony."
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
    "name": "Lumen Atelier",
    "sub": "Houzz — lighting & furniture",
    "img": "/images/fur-delivery.webp",
    "alt": "Delivery truck being unloaded on a city street",
    "gallery": "Lumen project photography",
    "challenge": "Strong products, thin pages: no dimensions, few reviews, and project photography that undersold the range.",
    "services": "Catalog content, photography and reviews.",
    "strategy": "Rebuild pages around homeowner questions, shoot in-room project sets, and manage review generation within the rules.",
    "result": "Saves, enquiries and product conversion up across the core range, with ratings held at 4.9.",
    "metrics": [
      {
        "value": "+36%",
        "label": "Profile saves"
      },
      {
        "value": "+25%",
        "label": "Conversion"
      },
      {
        "value": "4.9",
        "label": "Avg. rating"
      }
    ]
  },
  {
    "name": "Harbour Kitchens",
    "sub": "Houzz — kitchen design pro",
    "img": "/images/lazada-tile-lifestyle.webp",
    "alt": "Woman reading on a sofa in a bright living room",
    "gallery": "Harbour ideabook imagery",
    "challenge": "Enquiries arriving unqualified and answered slowly, so good projects booked competitors first.",
    "services": "Pro profile, lead operations and analytics.",
    "strategy": "Service-area and budget guidance clarity, same-day response discipline, and lead tracking to won projects.",
    "result": "Qualified leads up and consultation-to-quote rate improved on the same enquiry volume.",
    "metrics": [
      {
        "value": "3.3x",
        "label": "Qualified leads"
      },
      {
        "value": "+21%",
        "label": "Quote rate"
      },
      {
        "value": "<4h",
        "label": "Response time"
      }
    ]
  },
  {
    "name": "Casa Verde Living",
    "sub": "Houzz — outdoor & garden",
    "img": "/images/portfolio-kitchenary.webp",
    "alt": "White kitchen with red cookware on open shelves",
    "gallery": "Casa Verde seasonal creative",
    "challenge": "Advertising judged on clicks, so the best project-generating content was starved of budget.",
    "services": "Houzz advertising, promotions and analytics.",
    "strategy": "Rebuild campaigns by lead quality and margin, and pace spend around outdoor-living season.",
    "result": "Advertising return up on similar spend once won projects were counted properly.",
    "metrics": [
      {
        "value": "3.6x",
        "label": "Ads return"
      },
      {
        "value": "61%",
        "label": "Spend in peaks"
      },
      {
        "value": "+34%",
        "label": "Won projects"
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
    <div className="hou-card-head">
      <span className="hou-tile hou-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="hou-list-card">
      <div className="hou-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function HouzzSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero hou-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Houzz Seller Management</Pill>
              <h1>Houzz Seller Management for Home Brands &amp; Pros</h1>
              <p className="lead">Houzz is a home-design platform with two distinct routes to revenue: selling products through the Houzz Shop, and winning project work as a listed professional. Both run on photography, reviews and project inspiration — not on catalogue listings alone. We manage whichever route fits your business, honestly.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row hou-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Houzz audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="hou-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/fur-hero.webp"
                  alt="Bright living room with a grey sectional sofa and garden views"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="hou-hero-stats">
                {heroStats.map((s) => (
                  <div className="hou-hero-stat" key={s.label}>
                    <span className="hou-hero-stat-icon">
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
      <section className="section hou-page">
        <div className="container">
          <div className="hou-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Houzz seller challenges we solve</h2>
            <p className="lead">Houzz rewards beautiful project content, complete catalogs and trusted reviews. Most struggling brands and pros are invisible in inspiration search before price is even relevant.</p>
          </div>
          <div className="hou-prob-grid">
            {problems.map((pr) => (
              <article className="hou-prob-card" key={pr.title}>
                <span className="hou-tile hou-tile-orange hou-tile-lg">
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
      <section className="section section-soft hou-page">
        <div className="container">
          <div className="hou-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Houzz services</h2>
            <p className="lead">Eight services covering both Houzz routes. Photography, reviews and catalog completeness gate everything else, so that is where the work starts.</p>
          </div>
          <div className="hou-services-grid">
            {services.map((sv) => (
              <article className="hou-service-card" key={sv.num}>
                <p className="hou-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="hou-closing">Selling home products elsewhere too? See <Link href="/platforms/">all platforms we support</Link> or our <Link href="/ecommerce-management/">eCommerce management</Link> service.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft hou-page">
        <div className="container">
          <div className="hou-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">The weekly operational work. Response speed and content freshness are the two things that most often hold a Houzz presence back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="hou-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to Houzz.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section hou-page">
        <div className="container">
          <div className="hou-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Catalog and profile work is unusually front-loaded, because homeowners shortlist on dimensions, finishes, photos and reviews before enquiring.</p>
          </div>
          <div className="hou-ops-grid">
            {catalogCards.map((c) => (
              <article className="hou-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="hou-closing">On the last few Houzz presences we took on, most product pages lacked dimensions. Completing them is usually free conversion.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft hou-page">
        <div className="container">
          <div className="hou-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Houzz search &amp; organic visibility</h2>
            <p className="lead">Houzz discovery mixes inspiration search, product search, location and reviews. Keywords alone address one of four.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="hou-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  hou-page">
        <div className="container">
          <div className="hou-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Houzz advertising &amp; paid growth</h2>
            <p className="lead">Advertising budget should breathe with renovation seasons and be judged on qualified leads and product contribution, not clicks. A flat budget under-funds the moments that matter.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="hou-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft hou-page">
        <div className="container">
          <div className="hou-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">Photography is the storefront on Houzz. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="hou-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="hou-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="hou-bullets-card">
            <div className="hou-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="hou-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section hou-page hou-navy">
        <div className="container">
          <div className="hou-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">Homeowners shortlist slowly and enquire carefully, so optimization means trust, clarity and fast, useful responses.</p>
          </div>
          <div className="hou-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="hou-journey-item">
                <h4 className="hou-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right hou-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="hou-conv-grid">
            {conversionCards.map((c) => (
              <article className="hou-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list hou-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="hou-closing hou-closing-navy">A beautiful profile with slow lead response quietly caps revenue no matter how good the photography is. Fixing responsiveness is often worth more than extra traffic.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  hou-page">
        <div className="container">
          <div className="hou-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Marketplace operations &amp; seller performance</h2>
            <p className="lead">The monitoring layer. Reviews, response time and catalog accuracy affect placement and homeowner confidence directly.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section hou-page">
        <div className="container">
          <div className="hou-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; regional peaks</h2>
            <p className="lead">The home calendar concentrates around renovation seasons, outdoor living and gifting peaks. Planning content, stock and advertising months ahead decides a large share of the year.</p>
          </div>
          <div className="hou-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="hou-timeline-item">
                <h4 className="hou-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right hou-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="hou-ops-grid">
            {campaignCards.map((c) => (
              <article className="hou-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="hou-closing">Peak seasons are won on content and stock preparation, not last-minute discounts. Planning them as normal weeks is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft hou-page">
        <div className="container">
          <div className="hou-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Houzz growth process</h2>
            <p className="lead">Six steps. Photography, reviews and catalog completeness sit at the front, because nothing else can start until homeowners can shortlist you with confidence.</p>
          </div>
          <div className="hou-steps-grid">
            {steps.map((st) => (
              <article className="hou-step-card" key={st.num}>
                <p className="hou-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="hou-closing">Advertising a thin profile with patchy reviews is the most common wasted spend on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section hou-page">
        <div className="container">
          <div className="hou-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Houzz services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most brands and pros need two of these, not eight.</p>
          </div>
          <div className="hou-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`hou-compare-row${i % 2 === 1 ? " hou-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft hou-page">
        <div className="container">
          <div className="hou-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Houzz</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="hou-why-grid">
            {whyUs.map((w) => (
              <article className="hou-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section hou-page">
        <div className="container">
          <div className="hou-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Houzz results &amp; case studies</h2>
            <p className="lead">Three home businesses with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="hou-case-grid">
            {cases.map((c) => (
              <article className="hou-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="hou-case-sub">{c.sub}</p>
                <Image className="hou-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="hou-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="hou-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="hou-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="hou-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="hou-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="hou-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="hou-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row hou-case-btns">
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
      <section className="section hou-page">
        <div className="container">
          <div className="hou-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Houzz FAQs</h2>
            <p className="lead">Eight questions that come up in most Houzz conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section hou-page final-cta-blue hou-cta">
        <div className="container">
          <h2>Find out what your Houzz presence is actually capable of</h2>
          <p className="lead">Book a Houzz audit. We will review route fit, profile and catalog content, search visibility, reviews, advertising and lead handling, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row hou-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Houzz audit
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

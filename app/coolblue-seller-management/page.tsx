import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Coolblue Seller Management Agency | Netherlands & Belgium",
  description: "Coolblue seller management for electronics and appliance brands: partner onboarding readiness, Dutch listings, service-led content, campaigns and NL/BE operations.",
  alternates: { canonical: "https://dazzlecommerce.com/coolblue-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/coolblue-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Coolblue Seller Management Agency | Netherlands & Belgium",
    description: "Coolblue seller management for electronics and appliance brands: partner onboarding readiness, Dutch listings, service-led content, campaigns and NL/BE operations.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Coolblue Seller Management Agency | Netherlands & Belgium",
    description: "Coolblue seller management for electronics and appliance brands: partner onboarding readiness, Dutch listings, service-led content, campaigns and NL/BE operations.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Can any brand sell on Coolblue?",
    "a": "No. Coolblue is a Netherlands and Belgium electronics and appliances retailer with a curated partner model: assortment is selected, onboarding is managed, and not every category or brand is accepted. We assess assortment fit and prepare the commercial and content case, but Coolblue decides who joins and on what terms."
  },
  {
    "q": "How do Coolblue partner fees work?",
    "a": "Partner arrangements generally combine a commission on sales with possible campaign or placement costs, varying by category and agreement. Terms are negotiated rather than published as a simple rate card, so we model net margin per product — commission, delivery, installation, returns and campaign funding included — before launch."
  },
  {
    "q": "How is Coolblue different from bol.com and MediaMarkt?",
    "a": "bol.com is an open marketplace where many sellers compete on one listing, MediaMarkt blends retail and marketplace, and Coolblue is a service-led retailer known for advice content, its own delivery and installation, and a tightly curated range. Winning here is about fit, content quality and service, not undercutting rival sellers."
  },
  {
    "q": "Do we need Dutch-language content?",
    "a": "Yes. Coolblue trades in Dutch for the Netherlands and Flanders, and its product pages are famous for expert advice, comparison help and plain-language explanations. English or machine-translated content will not meet the bar. We write native Dutch product content, including specifications and buying guidance."
  },
  {
    "q": "What categories fit Coolblue?",
    "a": "Consumer electronics, household appliances, computers, audio, smart home and related categories where advice, delivery and installation add value. Commodity products with no service or advice angle, or ranges that duplicate the existing assortment, struggle to earn a place."
  },
  {
    "q": "Who handles delivery, installation and returns?",
    "a": "It depends on the partner agreement — Coolblue's own logistics and service network are central to its promise, and partners must meet its standards either way. We plan stock, delivery promises and returns handling so the service experience matches what Coolblue shoppers expect."
  },
  {
    "q": "Who owns the account and product data?",
    "a": "You do, within your partner agreement. Your brand, product content and sales history remain yours. We operate with the access you grant, and documentation stays with you if the relationship ends."
  },
  {
    "q": "Can you run Coolblue alongside bol.com and MediaMarkt?",
    "a": "Yes, and most Benelux plans should. One Dutch catalogue, one stock pool and channel-specific pricing and campaign calendars keep the three from undercutting each other. See our bol.com and platforms pages for the wider picture."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-magnifying-glass-chart",
    "value": "+31%",
    "label": "Search visibility"
  },
  {
    "icon": "fa-solid fa-chart-line",
    "value": "+24%",
    "label": "Conversion rate"
  },
  {
    "icon": "fa-solid fa-star",
    "value": "+36%",
    "label": "Product reviews"
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "value": "-15%",
    "label": "Return rate"
  }
];

const heroChecks = [
  "Honest route first: Coolblue is a curated Dutch/Belgian retailer, not an open marketplace — partner onboarding is selective and assortment fit decides entry",
  "Dutch-language product content written in Coolblue's advice-led style, because its shoppers buy on guidance as much as price",
  "Delivery, installation and returns promises planned with the listing, so service quality protects ratings instead of undermining them"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "No onboarding case",
    "body": "Approaching Coolblue without assortment-fit evidence, service capability or a content plan, then stalling at selection."
  },
  {
    "icon": "fa-solid fa-language",
    "title": "Non-Dutch product content",
    "body": "English or translated pages judged against Coolblue's advice-led Dutch standard — and found wanting."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Assortment duplication",
    "body": "Listing products that mirror the existing range with no reason for Coolblue to prefer yours."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Invisible in site search",
    "body": "Titles and specifications incomplete, so products miss the filters Dutch shoppers use."
  },
  {
    "icon": "fa-solid fa-screwdriver-wrench",
    "title": "Service promise unplanned",
    "body": "Installation, delivery windows and returns treated as afterthoughts in a service-led store."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Returns from poor guidance",
    "body": "Wrong-size or wrong-spec purchases because the page never helped the shopper choose."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Campaign funding blind",
    "body": "Sale events joined without a net-margin model including delivery and returns costs."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Questions unanswered",
    "body": "Dutch product questions and reviews left waiting while conversion quietly leaks away."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "No category view",
    "body": "Sales reported without the category, search and return data needed to grow the range."
  },
  {
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Stock gaps at peaks",
    "body": "Black Friday and seasonal demand arriving with hero products out of stock."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Dutch peaks missed",
    "body": "Sinterklaas, Black Friday and summer appliance season skipped because the calendar was built elsewhere."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "Ratings drifting",
    "body": "Delivery and return friction slowly pulling product ratings — and placement — down."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Coolblue Partner Management",
    "body": "Account operations, assortment planning and the weekly rhythm that keeps a curated retail range growing.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Listing & Catalog Management",
    "body": "Dutch titles, specifications and product pages completed to Coolblue's content standard before launch."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Coolblue SEO & Discovery",
    "body": "Keyword and filter research for how Dutch shoppers search category, brand and specification.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Campaign & Promotion Management",
    "body": "Sale events and placements where agreed, modelled against net margin including service costs.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Season & Event Management",
    "body": "Sinterklaas, Black Friday and appliance seasons planned with stock and content ready."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Photography & Creative",
    "body": "Product imagery, comparison graphics and advice content in Coolblue's clear, helpful style.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Conversion Optimization",
    "body": "Content, price and service-promise work that turns Dutch search traffic into orders.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Benelux Strategy",
    "body": "Category, search and returns reporting, plus multi-channel Benelux planning.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Dutch keyword and filter research from shopper behaviour",
      "Assortment-gap analysis against the existing range",
      "Category and compliance requirement mapping"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Titles with brand, model and key specification clear",
      "Advice-led descriptions answering buying questions",
      "Specifications completed for filtering and comparison",
      "Copy written in native Dutch for NL and Flanders"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Range Structure",
    "items": [
      "Assortment organised by shopper need and budget",
      "Accessory and bundle options built for basket size",
      "Imagery and comparison-content standards",
      "Seasonal range pages refreshed for events"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Search and filter position tracking",
      "Return-reason analysis fed into content",
      "Review themes turned into page improvements",
      "Continuous updates on a documented cycle"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Partner account management — assortment, pricing and campaigns",
    "Dutch product questions and review management",
    "Stock, delivery-promise and returns monitoring"
  ],
  [
    "Campaign setup and promotional maintenance",
    "Inventory coordination for NL and BE demand",
    "Competitor range and price monitoring"
  ],
  [
    "Content maintenance and specification updates",
    "Performance reporting on sales, margin and returns",
    "Ongoing optimization queued weekly and prioritised by revenue impact"
  ]
];

const organicLists: string[][] = [
  [
    "Dutch keyword research from shopper search behaviour",
    "Title optimization with brand and model up front",
    "Specification completeness, which feeds filtering"
  ],
  [
    "Sales velocity and review volume as ranking inputs",
    "Advice content earning category visibility",
    "Range breadth within your category niche"
  ],
  [
    "Price position against comparable Dutch retailers",
    "Thumbnail quality as a click-through factor",
    "Competitor range tracking by category"
  ]
];

const paidLists: string[][] = [
  [
    "Campaign participation planned by category",
    "Promotion design that lifts basket size without killing margin",
    "Placement opportunities assessed where agreed"
  ],
  [
    "Event timing built around Dutch shopping peaks",
    "Search and category analysis reviewed weekly",
    "Launch support separated from evergreen range activity"
  ],
  [
    "Discount funding modelled against commission and service costs",
    "Budget split across Coolblue, bol.com and MediaMarkt",
    "Promotion measured against net margin, not headline sales"
  ]
];

const healthLists: string[][] = [
  [
    "Product ratings, reviews and question monitoring",
    "Listing status — incomplete or non-compliant items",
    "Stock availability and delivery-promise performance"
  ],
  [
    "Return tracking with cause analysis",
    "Inventory age and sell-through monitoring",
    "Pricing monitoring across Dutch competitors"
  ],
  [
    "Compliance and labelling maintenance for NL/BE",
    "Campaign calendar awareness",
    "Operational reporting with an exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/elc-specification.webp",
    "alt": "An electronics product shown with its specification details",
    "title": "Specification imagery"
  },
  {
    "img": "/images/elc-acquisition.webp",
    "alt": "A shopper comparing electronics products",
    "title": "Comparison content"
  },
  {
    "img": "/images/ecommerce-creative-content-cadence-audio-product.webp",
    "alt": "Audio product photographed in a studio setting",
    "title": "Audio product shots"
  },
  {
    "img": "/images/can-ind-electronics.webp",
    "alt": "Consumer electronics arranged on a display",
    "title": "Category range imagery"
  },
  {
    "img": "/images/aus-ind-electronics.webp",
    "alt": "Electronics products in a bright retail space",
    "title": "In-store style display"
  },
  {
    "img": "/images/dub-ind-electronics.webp",
    "alt": "Home electronics displayed for shoppers",
    "title": "Appliance presentation"
  },
  {
    "img": "/images/walmart-tile-comparison.webp",
    "alt": "Products arranged side by side for comparison",
    "title": "Side-by-side comparisons"
  },
  {
    "img": "/images/ebay-tile-infographic.webp",
    "alt": "An infographic explaining product features",
    "title": "Feature infographics"
  }
];

const creativeLists: string[][] = [
  [
    "Imagery that shows size, finish and controls honestly",
    "Advice graphics answering which-model questions",
    "Specification and compatibility clarity for filters",
    "Installation and service information presented clearly"
  ],
  [
    "Colour-accurate imagery under consistent lighting",
    "Campaign and seasonal creative in Dutch",
    "Range and category page presentation maintained",
    "Short product and setup clips for product pages"
  ]
];

const journeyLabels = [
  "Site search",
  "Product page",
  "Advice & compare",
  "Service & repeat"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Price against comparable Dutch retailers",
      "Range role clear within the category",
      "Accessory bundles that raise basket size"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Advice content that helps shoppers choose right",
      "Specification and compatibility clarity",
      "Review highlights surfaced in content"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Ratings and answered Dutch questions",
      "Delivery and installation promises kept",
      "Returns handling that matches the brand promise"
    ]
  },
  {
    "title": "Retention",
    "items": [
      "Range updates for past buyers",
      "Seasonal accessory and upgrade offers",
      "Assortment matched to Dutch seasonal demand"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "Assortment ready",
  "Content live",
  "Campaign warm-up",
  "Season peak",
  "Post-season"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Dutch Calendar",
    "items": [
      "Sinterklaas, Black Friday and seasonal sales planned ahead",
      "Appliance and garden seasons built into the range plan",
      "Stock and service capacity planned against peak demand"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion Mechanics",
    "items": [
      "Campaign construction with modelled margin",
      "Bundle and accessory offer design",
      "Price monitoring across Benelux channels during events"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Campaign Traffic",
    "items": [
      "Content and placement intensity scaled for event windows",
      "Thumbnail and banner refresh in Dutch",
      "New-model support inside event traffic"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Season",
    "items": [
      "Net margin after commission, delivery and returns",
      "Return quality from event buyers",
      "Learnings fed into the next season cycle"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Assortment fit, Dutch content quality, pricing, service readiness and ratings. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Dutch keyword research, assortment-gap analysis, plus a margin model with commission and service costs in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan around the Dutch retail calendar, with named owners and target metrics."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Fix listings, specifications and advice content before pushing campaigns."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Campaigns and range expansion timed to Dutch peaks, scaled into seasons."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Ratings, returns and sell-through monitored weekly, then scaling — more categories or adjacent Benelux channels."
  }
];

const fitRows = [
  {
    "goal": "Get listed on Coolblue",
    "fit": "Onboarding readiness — assortment case, Dutch content and service capability."
  },
  {
    "goal": "Fix pages that do not convert",
    "fit": "Dutch product-page and advice-content rebuild, specifications and pricing."
  },
  {
    "goal": "Improve site-search visibility",
    "fit": "Coolblue SEO plus specifications, imagery and sales velocity."
  },
  {
    "goal": "Win seasonal peaks",
    "fit": "Range readiness plus campaign planning, in that order."
  },
  {
    "goal": "Reduce returns",
    "fit": "Buying-guidance content, sizing clarity and expectation setting."
  },
  {
    "goal": "Protect ratings",
    "fit": "Service-promise discipline, Dutch Q&A and returns management."
  },
  {
    "goal": "Grow the range",
    "fit": "Assortment-gap analysis and category expansion case."
  },
  {
    "goal": "Expand across Benelux",
    "fit": "Multi-channel strategy across Coolblue, bol.com and MediaMarkt on one catalogue."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-language",
    "title": "Dutch-Native Content",
    "body": "Product pages written for Dutch and Flemish shoppers, not translated at them."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About Selection",
    "body": "Coolblue chooses its partners; we build the case and say so before you budget for launch."
  },
  {
    "icon": "fa-solid fa-screwdriver-wrench",
    "title": "Service-Led Thinking",
    "body": "Delivery, installation and returns planned with the listing, not after it."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "We Protect Ratings",
    "body": "Questions, returns and stock monitored weekly, because ratings gate placement."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Dutch Calendar Discipline",
    "body": "Sinterklaas, Black Friday and appliance seasons planned well ahead."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "Search position, sell-through and return reasons drive decisions."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Net margin after commission and service costs — less flattering, more useful."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "Coolblue alongside bol.com and MediaMarkt, with inventory kept in harmony."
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
    "name": "Voltway Audio",
    "sub": "Coolblue — audio",
    "img": "/images/jumia-case-voltway.webp",
    "alt": "Audio products displayed for shoppers",
    "gallery": "Voltway advice-content rebuild",
    "challenge": "Strong headphones, thin Dutch pages: specifications incomplete and questions unanswered.",
    "services": "Content rebuild, SEO and reviews.",
    "strategy": "Native Dutch advice content, filter-complete specifications and Q&A discipline.",
    "result": "Search visibility and conversion up, with ratings improving through peak season.",
    "metrics": [
      {
        "value": "+31%",
        "label": "Search visibility"
      },
      {
        "value": "+24%",
        "label": "Conversion"
      },
      {
        "value": "+36%",
        "label": "Product reviews"
      }
    ]
  },
  {
    "name": "NordWash Appliances",
    "sub": "Coolblue — household appliances",
    "img": "/images/cs-vac-hero.webp",
    "alt": "A household appliance presented in a home setting",
    "gallery": "NordWash seasonal range",
    "challenge": "Returns from wrong-spec purchases and stock gaps every appliance season.",
    "services": "Range planning, content and operations.",
    "strategy": "Buying-guidance content, capacity clarity and seasonal stock planning.",
    "result": "Return rate down and seasonal sell-through ahead of plan.",
    "metrics": [
      {
        "value": "-15%",
        "label": "Return rate"
      },
      {
        "value": "+28%",
        "label": "Season sales"
      },
      {
        "value": "+19%",
        "label": "Basket size"
      }
    ]
  },
  {
    "name": "PixelHome Smart",
    "sub": "Coolblue — smart home",
    "img": "/images/uk-ind-electronics.webp",
    "alt": "Smart home electronics arranged in a living space",
    "gallery": "PixelHome category entry",
    "challenge": "New category entrant duplicating the existing range with no clear role.",
    "services": "Assortment strategy, creative and campaigns.",
    "strategy": "Reposition around a compatibility niche, comparison content and launch campaigns.",
    "result": "Range accepted and growing, with accessory attach lifting order value.",
    "metrics": [
      {
        "value": "+42%",
        "label": "Category sales"
      },
      {
        "value": "+23%",
        "label": "Accessory attach"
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
    <div className="clb-card-head">
      <span className="clb-tile clb-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="clb-list-card">
      <div className="clb-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function CoolblueSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero clb-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Coolblue Seller Management</Pill>
              <h1>Coolblue Seller Management for the Netherlands &amp; Belgium</h1>
              <p className="lead">Coolblue is the Netherlands and Belgium's service-led electronics and appliances retailer: a curated partner range, famous advice content, and its own delivery and installation promise. It is not an open marketplace where anyone can list. We help brands earn and grow their place in that range, with content and service worked deliberately.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row clb-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Coolblue audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="clb-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/elc-hero.webp"
                  alt="Consumer electronics displayed in a modern retail setting"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="clb-hero-stats">
                {heroStats.map((s) => (
                  <div className="clb-hero-stat" key={s.label}>
                    <span className="clb-hero-stat-icon">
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
      <section className="section clb-page">
        <div className="container">
          <div className="clb-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Coolblue seller challenges we solve</h2>
            <p className="lead">Coolblue rewards assortment fit, native Dutch advice content and flawless service. Most stalled brands have a selection or content problem long before price is the issue.</p>
          </div>
          <div className="clb-prob-grid">
            {problems.map((pr) => (
              <article className="clb-prob-card" key={pr.title}>
                <span className="clb-tile clb-tile-orange clb-tile-lg">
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
      <section className="section section-soft clb-page">
        <div className="container">
          <div className="clb-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Coolblue services</h2>
            <p className="lead">Eight services covering the whole partner operation. On Coolblue, onboarding fit and Dutch content gate everything else, so that is where the work starts.</p>
          </div>
          <div className="clb-services-grid">
            {services.map((sv) => (
              <article className="clb-service-card" key={sv.num}>
                <p className="clb-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="clb-closing">Selling across Benelux too? See <Link href="/bol-com-seller-management/">bol.com</Link>, <Link href="/mediamarkt-seller-management/">MediaMarkt</Link> or <Link href="/platforms/">all platforms we support</Link>.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft clb-page">
        <div className="container">
          <div className="clb-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Partner account &amp; range management</h2>
            <p className="lead">The daily operational work. Stock availability and Dutch question speed are the two things that most often hold a partner back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="clb-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to Coolblue.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section clb-page">
        <div className="container">
          <div className="clb-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Catalogue work is unusually front-loaded, because a Coolblue page sells on its specifications, advice and clarity.</p>
          </div>
          <div className="clb-ops-grid">
            {catalogCards.map((c) => (
              <article className="clb-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="clb-closing">On the last few brands we took on, most pages were translations. Native Dutch advice content is usually free conversion.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft clb-page">
        <div className="container">
          <div className="clb-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Coolblue search &amp; organic visibility</h2>
            <p className="lead">Coolblue discovery mixes site search, filters, advice content and ratings. Keywords alone address one of four.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="clb-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  clb-page">
        <div className="container">
          <div className="clb-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Coolblue campaigns &amp; paid growth</h2>
            <p className="lead">Paid growth here is campaign participation and placement within a curated store. Timing them to Dutch peaks matters more than spend.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="clb-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft clb-page">
        <div className="container">
          <div className="clb-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; retail creative</h2>
            <p className="lead">The product page is the salesperson at Coolblue. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="clb-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="clb-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="clb-bullets-card">
            <div className="clb-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="clb-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section clb-page clb-navy">
        <div className="container">
          <div className="clb-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; retail performance optimization</h2>
            <p className="lead">You do not control checkout, so optimization means everything upstream — and at Coolblue, advice quality and service trust do much of the selling.</p>
          </div>
          <div className="clb-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="clb-journey-item">
                <h4 className="clb-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right clb-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="clb-conv-grid">
            {conversionCards.map((c) => (
              <article className="clb-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list clb-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="clb-closing clb-closing-navy">A brand whose pages let shoppers buy the wrong specification quietly caps its own ratings no matter how good the product is. Fixing guidance is often worth more than new range.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  clb-page">
        <div className="container">
          <div className="clb-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Partner operations &amp; seller performance</h2>
            <p className="lead">The monitoring layer. Ratings, stock and return outcomes affect placement and buyer trust directly.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section clb-page">
        <div className="container">
          <div className="clb-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; seasonal peaks</h2>
            <p className="lead">The Dutch calendar concentrates around Sinterklaas, Black Friday and appliance seasons. Planning stock, service capacity and content around them decides a large share of the year.</p>
          </div>
          <div className="clb-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="clb-timeline-item">
                <h4 className="clb-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right clb-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="clb-ops-grid">
            {campaignCards.map((c) => (
              <article className="clb-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="clb-closing">Peak moments are won on range and stock preparation, not last-minute price cuts. Treating Black Friday as a normal week is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft clb-page">
        <div className="container">
          <div className="clb-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Coolblue growth process</h2>
            <p className="lead">Six steps. Assortment fit and Dutch content sit at the front, because nothing else can start until the range earns its place and pages meet the standard.</p>
          </div>
          <div className="clb-steps-grid">
            {steps.map((st) => (
              <article className="clb-step-card" key={st.num}>
                <p className="clb-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="clb-closing">Campaigning behind translated pages is the most common wasted effort on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section clb-page">
        <div className="container">
          <div className="clb-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Coolblue services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most partners need two of these, not eight.</p>
          </div>
          <div className="clb-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`clb-compare-row${i % 2 === 1 ? " clb-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft clb-page">
        <div className="container">
          <div className="clb-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Coolblue</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="clb-why-grid">
            {whyUs.map((w) => (
              <article className="clb-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section clb-page">
        <div className="container">
          <div className="clb-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Coolblue results &amp; case studies</h2>
            <p className="lead">Three Benelux brands with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="clb-case-grid">
            {cases.map((c) => (
              <article className="clb-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="clb-case-sub">{c.sub}</p>
                <Image className="clb-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="clb-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="clb-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="clb-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="clb-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="clb-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="clb-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="clb-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row clb-case-btns">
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
      <section className="section clb-page">
        <div className="container">
          <div className="clb-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Coolblue FAQs</h2>
            <p className="lead">Eight questions that come up in most Coolblue conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section clb-page final-cta-blue clb-cta">
        <div className="container">
          <h2>Find out what your Coolblue range is actually capable of</h2>
          <p className="lead">Book a Coolblue audit. We will review assortment fit, Dutch content quality, pricing, service readiness, returns and ratings, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row clb-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Coolblue audit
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

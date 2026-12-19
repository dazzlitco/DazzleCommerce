import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Epicentr Seller Management | Ukraine DIY & Home",
  description: "Epicentr seller management for Ukraine's DIY and home marketplace: Ukrainian listings in hryvnia, bulky-goods logistics and honest wartime safety, power and delivery limits.",
  alternates: { canonical: "https://dazzlecommerce.com/epicentr-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/epicentr-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Epicentr Seller Management | Ukraine DIY & Home",
    description: "Epicentr seller management for Ukraine's DIY and home marketplace: Ukrainian listings in hryvnia, bulky-goods logistics and honest wartime safety, power and delivery limits.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Epicentr Seller Management | Ukraine DIY & Home",
    description: "Epicentr seller management for Ukraine's DIY and home marketplace: Ukrainian listings in hryvnia, bulky-goods logistics and honest wartime safety, power and delivery limits.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "What is Epicentr?",
    "a": "Epicentr is Ukraine's best-known home-improvement and household retail group — large hypermarkets for building materials, tools, plumbing, furniture, garden and home goods, with an online store and marketplace at epicentrk.ua. It is a domestic Ukrainian retailer first, not an open global marketplace, so seller routes, categories and terms must be verified directly and currently."
  },
  {
    "q": "How does the war affect selling in Ukraine?",
    "a": "Profoundly, and we will not trivialise it. Ukraine is fighting a full-scale war: airspace is closed to civil aviation, strikes hit energy and logistics infrastructure, power cuts and air-raid alerts interrupt work, some territories are occupied or too dangerous to serve, and staff and customers live with real risk. Any plan that promises normal nationwide delivery, normal lead times or business as usual is dishonest. Safety of people comes before any shipment, always."
  },
  {
    "q": "Can a foreign business sell on Epicentr?",
    "a": "Usually only through a Ukrainian legal entity, importer or distributor who can handle customs, certification, VAT, hryvnia settlement and local service. Cross-border parcel selling into a war economy with closed airspace is not a realistic model for bulky DIY goods. Verify the current supplier or marketplace route before committing stock; do not assume self-serve onboarding."
  },
  {
    "q": "What language and currency are required?",
    "a": "Ukrainian, properly written — product names, specifications, safety information, instructions and customer service — with prices in hryvnia. Russian-language copy is not an acceptable shortcut in Ukraine, and machine-translated technical specifications for tools, electrics or building materials are a safety problem, not just a conversion problem."
  },
  {
    "q": "How do delivery and payment generally work?",
    "a": "Expect a mix of store pickup, the retailer's own delivery for bulky goods and national parcel carriers where they can safely operate, with card payment online and cash or card on delivery still common. Coverage, lead times and bulky-goods rules change with the security situation, power supply and road conditions. Confirm current terms per category and region, and never promise delivery where carriers will not go."
  },
  {
    "q": "How do fees and margins generally work?",
    "a": "Expect retailer or marketplace economics rather than a simple classifieds fee: wholesale margin or commission, logistics and delivery charges, returns, promotions and payment costs, all under current contract terms. Add wartime reality — generator fuel, disrupted transport, insurance difficulty, currency and inflation pressure — before deciding a category is profitable. We model net in hryvnia with those costs in, not wished away."
  },
  {
    "q": "What sells, honestly?",
    "a": "Repair, resilience and home essentials carry real demand: tools, building and finishing materials, plumbing and heating, power and lighting, furniture, kitchen and garden. Some of that demand exists because homes and infrastructure have been damaged. We treat that with respect — accurate stock, fair pricing and no profiteering language, ever."
  },
  {
    "q": "Should we enter Ukraine now at all?",
    "a": "That is a decision about people and risk before it is a marketing decision. Ukrainian retail keeps operating with extraordinary resilience, and local partners may welcome reliable supply. But you need a lawful local entity, a safety policy, tolerance for disruption and no expectation of normal returns. If you cannot accept those terms, waiting is a respectable answer and we will say so."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-location-dot",
    "value": "Ukraine",
    "label": "Domestic retailer & marketplace"
  },
  {
    "icon": "fa-solid fa-shield-halved",
    "value": "Safety first",
    "label": "Wartime limits stated"
  },
  {
    "icon": "fa-solid fa-language",
    "value": "Ukrainian",
    "label": "Listings, manuals, service"
  },
  {
    "icon": "fa-solid fa-screwdriver-wrench",
    "value": "DIY & home",
    "label": "Bulky-goods logistics"
  }
];

const heroChecks = [
  "Safety before shipments: closed airspace, strikes, power cuts and unservable regions planned for, never trivialised",
  "Ukrainian-language listings in hryvnia, with technical specifications and safety information written properly",
  "Bulky-goods reality: dimensions, weight, pickup, delivery zones and returns costed before a category is called profitable"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "Business as usual promised",
    "body": "A plan that ignores the war entirely."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "Nationwide delivery claimed",
    "body": "Coverage promised where carriers cannot safely go."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Self-serve onboarding assumed",
    "body": "A retailer route treated like an open marketplace."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Russian or machine copy",
    "body": "Technical specifications nobody should trust."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Dimensions and weight vague",
    "body": "Bulky goods priced and delivered by surprise."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Stock shown that is not there",
    "body": "Disrupted supply hidden behind a live listing."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Power and alerts unplanned",
    "body": "Warehouses and service with no contingency."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Returns never costed",
    "body": "Tiles, doors and furniture coming back at your expense."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Certification skipped",
    "body": "Electrics and materials without Ukrainian compliance."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Price gouging optics",
    "body": "Scarcity pricing that destroys trust, rightly."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "Service in the wrong language",
    "body": "Customers left without help in Ukrainian."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Margins modelled in euros",
    "body": "Hryvnia, inflation and fuel left out."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Epicentr Route & Entity Review",
    "href": "/ecommerce-management/",
    "body": "Supplier or marketplace route, Ukrainian entity, certification and current terms verified."
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Ukrainian DIY & Home Listings",
    "body": "Tools, materials and home goods with exact specifications and safety information."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Category & Search Discovery",
    "href": "/ecommerce-seo/",
    "body": "The Ukrainian terms, brands and measurements buyers actually search."
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Pricing, Margin & Promotions",
    "href": "/ecommerce-ppc/",
    "body": "Hryvnia economics with logistics, returns and disruption costs included."
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Seasonal & Resilience Calendar",
    "body": "Construction season, heating, garden and repair demand planned responsibly."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Product Photography & Manuals",
    "href": "/ecommerce-creative-content/",
    "body": "Scale, fittings and finishes shown clearly; instructions in Ukrainian."
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Availability & Conversion",
    "href": "/conversion-rate-optimization/",
    "body": "Honest stock, pickup and delivery promises customers can rely on."
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Risk Honesty",
    "href": "/ecommerce-marketing/",
    "body": "Net per category — and a plain answer when risk or margin says wait."
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Current seller or supplier route and terms",
      "Category demand by region that can be served",
      "Certification and labelling requirements"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Exact dimensions, weight and materials",
      "Compatibility, fittings and standards",
      "Safety information and instructions",
      "What is and is not in the box"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Listing Structure",
    "items": [
      "Stock by location, honestly stated",
      "Pickup and delivery options per item",
      "Bulky and fragile flags correct",
      "No phantom availability"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Sell-through and returns by category",
      "Damage and refusal reasons reviewed",
      "Prices refreshed as costs move",
      "Disruption impact logged, not hidden"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Local entity, stock and compliance verified",
    "Availability checked against real shelves",
    "Generator and alert contingencies in place"
  ],
  [
    "Ukrainian customer service staffed safely",
    "Pickup and delivery promises kept honest",
    "COD and card orders reconciled"
  ],
  [
    "Logistics, returns and fuel costed",
    "Reporting on net per category",
    "Safety incidents escalated immediately"
  ]
];

const organicLists: string[][] = [
  [
    "Ukrainian product and material terms",
    "Brands, models and measurements",
    "Compatibility terms buyers search"
  ],
  [
    "Category placement checked, not assumed",
    "Specifications complete enough to filter",
    "Repair and seasonal demand anticipated"
  ],
  [
    "Competing Ukrainian retailers tracked",
    "Stock-outs removed from discovery",
    "No keyword stuffing or bait prices"
  ]
];

const paidLists: string[][] = [
  [
    "Promotions only under current retailer terms",
    "Margin corrected before discounting, always",
    "Essentials priced fairly, never gouged"
  ],
  [
    "Construction, heating and garden seasons",
    "In-stock, deliverable items featured",
    "No promotion of unavailable stock"
  ],
  [
    "Delivery and returns in the model",
    "Budget in hryvnia, disruption-aware",
    "Measured on kept orders, never clicks"
  ]
];

const healthLists: string[][] = [
  [
    "Staff safety policy before service levels",
    "Air-raid and power-cut procedures clear",
    "No delivery into danger, for any order"
  ],
  [
    "Certification and safety labels correct",
    "Stock accuracy audited by location",
    "Damage and returns reviewed weekly"
  ],
  [
    "Ukrainian tax and labelling kept correct",
    "Terms and coverage changes monitored",
    "Exception reporting, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/b2b-hero.webp",
    "alt": "A forklift moving palletised stock down a warehouse aisle lined with tall shelving",
    "title": "Building materials"
  },
  {
    "img": "/images/fur-acquisition-2.webp",
    "alt": "Material and fabric samples in red, teal, grey and houndstooth laid out flat",
    "title": "Finishes & materials"
  },
  {
    "img": "/images/cs-vac-client.webp",
    "alt": "A yellow vacuum cleaner with a black hose on a tiled floor",
    "title": "Tools & appliances"
  },
  {
    "img": "/images/ecommerce-creative-content-kitchenary-product.webp",
    "alt": "A tiled kitchen shelf with red cookware, utensils and bread",
    "title": "Kitchen & home"
  },
  {
    "img": "/images/fur-merchandising.webp",
    "alt": "A bright living room with a white curved sofa and sculptural armchairs",
    "title": "Furniture"
  },
  {
    "img": "/images/aliexpress-tile-lifestyle.webp",
    "alt": "A living room with leather chairs, large windows and a wood-burning stove",
    "title": "Heating & home"
  },
  {
    "img": "/images/iex-logistics.webp",
    "alt": "A white delivery van loaded with boxes inside a warehouse",
    "title": "Bulky delivery"
  },
  {
    "img": "/images/cs-kit-shipping.webp",
    "alt": "A warehouse worker with a clipboard beside shelving stacked with cartons",
    "title": "Stock & pickup"
  }
];

const creativeLists: string[][] = [
  [
    "Scale shown against a hand, door or room",
    "Fittings, threads and connectors in close-up",
    "Finish and colour in honest daylight",
    "Packaging and what is included"
  ],
  [
    "Dimensions on the image where it helps",
    "Installed and in-use views, safely shown",
    "Ukrainian labels and manuals visible",
    "No borrowed manufacturer renders passed off as photos"
  ]
];

const journeyLabels = [
  "Ukrainian search",
  "Check stock & fit",
  "Pickup or delivery",
  "Installed & supported"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Fair hryvnia price, no scarcity games",
      "In stock where the customer actually is",
      "Pickup offered where delivery is hard"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Dimensions, weight and compatibility",
      "Safety information in Ukrainian",
      "What else the job needs, stated"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Honest lead times in wartime",
      "No promise carriers cannot keep",
      "Local service and spare parts position"
    ]
  },
  {
    "title": "Follow-through",
    "items": [
      "Alerts and delays communicated early",
      "Damage handled without argument",
      "Returns process people can actually use"
    ]
  }
];

const campaignTimeline = [
  "Route & safety",
  "Stock & certify",
  "List in Ukrainian",
  "Season peak",
  "Repair & replenish",
  "Post-peak"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Ukrainian Calendar",
    "items": [
      "Construction season, heating, garden, school",
      "Stock positioned before the season",
      "Contingency for power and transport disruption"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Pricing Mechanics",
    "items": [
      "Hryvnia floors with fuel and returns in",
      "Fair pricing on essentials, always",
      "Inflation treated as a pricing fact"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Local Traffic",
    "items": [
      "In-stock, deliverable items leading",
      "Repair and resilience needs served respectfully",
      "No bait prices or phantom stock"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Peak",
    "items": [
      "Net after delivery, damage and returns",
      "Sell-through by servable region",
      "Learnings fed into the next season"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Route & Safety Audit",
    "body": "Entity, seller route, certification and safety policy first. If risk says wait, we say wait."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Category demand in servable regions, with bulky logistics in the model."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A Ukrainian calendar with disruption contingency — no business-as-usual fiction."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Specifications, stock accuracy and Ukrainian service fixed before volume."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Seasonal promotion of stock that genuinely exists and can be delivered."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Safety, stock, damage and net monitored weekly, people before parcels."
  }
];

const fitRows = [
  {
    "goal": "Supply Ukrainian DIY demand",
    "fit": "Local entity, certification and reliable stock, done properly."
  },
  {
    "goal": "Sell tools and materials",
    "fit": "Specifications and compatibility customers can trust."
  },
  {
    "goal": "Reach homeowners beyond Kyiv",
    "fit": "Pickup and delivery where it is genuinely safe to operate."
  },
  {
    "goal": "Reduce bulky-goods returns",
    "fit": "Dimensions and fittings right before the van leaves."
  },
  {
    "goal": "Keep stock promises honest",
    "fit": "Availability that survives a disrupted week."
  },
  {
    "goal": "Price fairly under pressure",
    "fit": "Hryvnia margins without profiteering."
  },
  {
    "goal": "Support customers in Ukrainian",
    "fit": "Manuals, service and spare parts, locally."
  },
  {
    "goal": "Hear an honest wait",
    "fit": "When risk or margin does not work yet, we say so."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-basket-shopping",
    "title": "Safety Before Sales",
    "body": "No order is worth a driver or a warehouse team."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "War Stated Plainly",
    "body": "Closed airspace, power cuts and coverage limits in the plan."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Ukrainian, Properly",
    "body": "Listings, manuals and service in Ukrainian."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "Bulky-Goods Discipline",
    "body": "Dimensions, weight and returns costed up front."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Calendar Discipline",
    "body": "Construction and heating seasons stocked in advance."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "Net per category after delivery drives decisions."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Hryvnia proceeds after logistics and disruption, plainly stated."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Honest Channel Advice",
    "body": "Epicentr for DIY and home — Rozetka or Prom.ua where they fit better."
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
    "name": "Tools and materials supplier",
    "sub": "Epicentr — DIY, servable regions",
    "img": "/images/international-ecommerce-expansion-marketplace-eu-warehouse.webp",
    "alt": "A long aisle of tall warehouse racking filled with cartons",
    "gallery": "Specifications first",
    "challenge": "Returns driven by wrong fittings and vague dimensions.",
    "services": "Ukrainian specification standard and compatibility data.",
    "strategy": "Fittings photographed in close-up; stock by location.",
    "result": "Fewer wrong-item returns.",
    "metrics": [
      {
        "value": "Fewer",
        "label": "Returns"
      },
      {
        "value": "Clearer",
        "label": "Fit"
      },
      {
        "value": "Honester",
        "label": "Stock"
      }
    ]
  },
  {
    "name": "Home and furniture range",
    "sub": "Epicentr — furniture & home",
    "img": "/images/conversion-rate-optimization-luxury-comforts.webp",
    "alt": "A green sectional sofa and red curtains in a bright living room",
    "gallery": "Bulky, costed properly",
    "challenge": "Delivery and damage eating the margin unnoticed.",
    "services": "Bulky-goods pricing, pickup push and packaging review.",
    "strategy": "Dimensions on every listing; delivery zones honest.",
    "result": "Cleaner margin per kept order.",
    "metrics": [
      {
        "value": "Cleaner",
        "label": "Margin"
      },
      {
        "value": "Less",
        "label": "Damage"
      },
      {
        "value": "Better",
        "label": "Pickup mix"
      }
    ]
  },
  {
    "name": "Kitchen and household essentials",
    "sub": "Epicentr — home goods",
    "img": "/images/jumia-tile-lifestyle.webp",
    "alt": "A leather armchair and wooden shelving with plants in a bright living room",
    "gallery": "Essentials, fairly priced",
    "challenge": "Stock-outs promoted as if available.",
    "services": "Availability discipline and fair-pricing rules.",
    "strategy": "Only in-stock items featured; delays communicated early.",
    "result": "Trust kept through disruption.",
    "metrics": [
      {
        "value": "Fewer",
        "label": "Stock-outs"
      },
      {
        "value": "Fairer",
        "label": "Prices"
      },
      {
        "value": "Steadier",
        "label": "Service"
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
    <div className="epi-card-head">
      <span className="epi-tile epi-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="epi-list-card">
      <div className="epi-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function EpicentrSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero epi-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Epicentr Seller Management</Pill>
              <h1>Epicentr Seller Management for Ukraine DIY &amp; Home — Safety and Reality First</h1>
              <p className="lead">Epicentr is where Ukraine buys the materials to build, heat, repair and furnish a home — hypermarkets and epicentrk.ua, in Ukrainian, in hryvnia, with pickup and bulky delivery at the centre of the offer. It also operates in a country at war. Airspace is closed, energy and logistics are attacked, power cuts and air-raid alerts interrupt ordinary work, and some regions cannot be served safely at all. We will not dress that up as a market-entry opportunity with normal lead times. For a supplier with a Ukrainian entity, certified stock, a safety policy and respect for the people doing the work, Epicentr can be a serious domestic channel. On any other terms, we will tell you to wait.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row epi-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book an Epicentr seller audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="epi-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/aus-ind-b2b.webp"
                  alt="A yellow forklift moving wrapped pallets down a tall warehouse aisle of boxed building supplies"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="epi-hero-stats">
                {heroStats.map((s) => (
                  <div className="epi-hero-stat" key={s.label}>
                    <span className="epi-hero-stat-icon">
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
      <section className="section epi-page">
        <div className="container">
          <div className="epi-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Epicentr seller challenges we solve</h2>
            <p className="lead">The first challenge is safety, the second is honest stock and coverage, and only the third is marketing. Bulky-goods returns and vague specifications do the rest of the damage.</p>
          </div>
          <div className="epi-prob-grid">
            {problems.map((pr) => (
              <article className="epi-prob-card" key={pr.title}>
                <span className="epi-tile epi-tile-orange epi-tile-lg">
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
      <section className="section section-soft epi-page">
        <div className="container">
          <div className="epi-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Epicentr services</h2>
            <p className="lead">Eight services in the only defensible order: route, entity and safety review, Ukrainian listings, then hryvnia margins, availability and seasonal supply.</p>
          </div>
          <div className="epi-services-grid">
            {services.map((sv) => (
              <article className="epi-service-card" key={sv.num}>
                <p className="epi-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="epi-closing">Comparing Ukrainian options? See <Link href="/rozetka-seller-management/">Rozetka</Link>, <Link href="/prom-ua-seller-management/">Prom.ua</Link>, <Link href="/olx-seller-management/">OLX</Link> and <Link href="/leroy-merlin-seller-management/">Leroy Merlin</Link>, or see <Link href="/platforms/">all 484 platforms we support</Link> (76 storefronts, 371 consumer marketplaces and 37 B2B platforms).</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft epi-page">
        <div className="container">
          <div className="epi-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Ukrainian retail operations, safely run</h2>
            <p className="lead">Daily operations with contingency built in — real stock by location, Ukrainian service, pickup and delivery promises that survive a power cut, and no shipment put ahead of a person.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="epi-closing">The same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, with a safety and contingency gate in front of it.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section epi-page">
        <div className="container">
          <div className="epi-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Specification, stock &amp; bulky-goods optimization</h2>
            <p className="lead">Dimensions, weight, fittings, standards and safety information are the listing. A wrong thread or a door that does not fit is not a conversion leak; it is a van journey, a return and a customer whose repair waits.</p>
          </div>
          <div className="epi-ops-grid">
            {catalogCards.map((c) => (
              <article className="epi-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="epi-closing">On many ranges we review, the real compatibility knowledge lives with one counter assistant. Writing it into the listing is safer and better converting.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft epi-page">
        <div className="container">
          <div className="epi-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Epicentr category search &amp; discovery</h2>
            <p className="lead">Discovery is Ukrainian category terms, brands, measurements and compatibility. Customers often know exactly what the job needs, so complete specifications beat lifestyle copy.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="epi-closing">Retailer search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  epi-page">
        <div className="container">
          <div className="epi-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Epicentr pricing, margins &amp; promotions</h2>
            <p className="lead">Margin here is wholesale or commission economics plus bulky logistics, returns, fuel and disruption. Fees and terms are verified in the current contract, never quoted from memory — and essentials are priced fairly.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="epi-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page; here, honest hryvnia economics are the skill.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft epi-page">
        <div className="container">
          <div className="epi-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>DIY product photography &amp; creative</h2>
            <p className="lead">Photographs must answer fit, scale and finish before a van is booked. Eight asset types below — illustrative pool photography, not platform screenshots — in the order they usually matter.</p>
          </div>
          <div className="epi-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="epi-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="epi-bullets-card">
            <div className="epi-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="epi-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section epi-page epi-navy">
        <div className="container">
          <div className="epi-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion from search to a job finished</h2>
            <p className="lead">Conversion is being the supplier whose stock is real, specifications are right, price is fair in hryvnia and delivery promise can actually be kept this week.</p>
          </div>
          <div className="epi-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="epi-journey-item">
                <h4 className="epi-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right epi-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="epi-conv-grid">
            {conversionCards.map((c) => (
              <article className="epi-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list epi-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="epi-closing epi-closing-navy">In wartime retail, a kept promise is the conversion strategy. Honest stock out-earns visibility.</p>
        </div>
      </section>

      {/* 10. Trust and Safety */}
      <section className="section  epi-page">
        <div className="container">
          <div className="epi-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Trust &amp; Safety
            </Pill>
            <h2>Safety, compliance &amp; seller performance</h2>
            <p className="lead">The monitoring layer. Staff safety, stock accuracy, certification and damage matter far more than listing views.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section epi-page">
        <div className="container">
          <div className="epi-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Construction, heating &amp; garden seasons</h2>
            <p className="lead">The calendar runs on construction season, heating, garden and repair demand — stocked in advance, with contingency for power and transport disruption.</p>
          </div>
          <div className="epi-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="epi-timeline-item">
                <h4 className="epi-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right epi-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="epi-ops-grid">
            {campaignCards.map((c) => (
              <article className="epi-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="epi-closing">Seasons are won on certified stock positioned weeks earlier, not on promotions for goods stuck in transit.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft epi-page">
        <div className="container">
          <div className="epi-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Epicentr process</h2>
            <p className="lead">Six steps, with route and safety deliberately first. Marketing stock you cannot safely deliver is not a service.</p>
          </div>
          <div className="epi-steps-grid">
            {steps.map((st) => (
              <article className="epi-step-card" key={st.num}>
                <p className="epi-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="epi-closing">If the safety review says wait, there is no step two yet. That clarity is part of the work.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section epi-page">
        <div className="container">
          <div className="epi-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Epicentr services by business goal</h2>
            <p className="lead">Start from the outcome — including, for some businesses, the respectable outcome of waiting until they can do this properly.</p>
          </div>
          <div className="epi-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`epi-compare-row${i % 2 === 1 ? " epi-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft epi-page">
        <div className="container">
          <div className="epi-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Epicentr</h2>
            <p className="lead">Eight reasons you can check. Ask us what we would refuse to promise in Ukraine, and why — that answer tells you more than a portfolio.</p>
          </div>
          <div className="epi-why-grid">
            {whyUs.map((w) => (
              <article className="epi-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section epi-page">
        <div className="container">
          <div className="epi-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Epicentr results &amp; case studies</h2>
            <p className="lead">Three illustrative engagement patterns for Ukrainian suppliers — directional outcomes only, never guaranteed sales, coverage or lead times. Full write-ups on the case studies page.</p>
          </div>
          <div className="epi-case-grid">
            {cases.map((c) => (
              <article className="epi-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="epi-case-sub">{c.sub}</p>
                <Image className="epi-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="epi-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="epi-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="epi-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="epi-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="epi-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="epi-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="epi-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row epi-case-btns">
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
      <section className="section epi-page">
        <div className="container">
          <div className="epi-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Epicentr FAQs</h2>
            <p className="lead">Eight questions that come up in most Epicentr conversations, the war first. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section epi-page final-cta-blue epi-cta">
        <div className="container">
          <h2>Supply Ukraine properly, or wait honestly</h2>
          <p className="lead">Book an Epicentr seller audit. We will review the supplier or marketplace route, Ukrainian entity and certification, safety policy, stock and coverage honesty, bulky-goods economics and net per category in hryvnia — and if the risk or the margin says wait, we will tell you that plainly.</p>
          <div className="btn-row epi-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book an Epicentr seller audit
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

import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Citilink Seller Management Agency | Russia Electronics Marketplace Growth",
  description: "Citilink seller management in Russia: electronics discounter readiness, Russian specifications, EAC and marking compliance, lawful local trade only.",
  alternates: { canonical: "https://dazzlecommerce.com/citilink-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/citilink-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Citilink Seller Management Agency | Russia Electronics Marketplace Growth",
    description: "Citilink seller management in Russia: electronics discounter readiness, Russian specifications, EAC and marking compliance, lawful local trade only.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Citilink Seller Management Agency | Russia Electronics Marketplace Growth",
    description: "Citilink seller management in Russia: electronics discounter readiness, Russian specifications, EAC and marking compliance, lawful local trade only.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "How do I sell on Citilink?",
    "a": "Through curated supplier arrangements or Citilink's marketplace routes where offered, generally requiring a Russian legal entity or established local partner, compliant products, Russian-language catalogue data and the ability to supply and service at discounter pace. There is no casual cross-border sign-up, and categories open and close at Citilink's discretion."
  },
  {
    "q": "What are Citilink seller fees and terms?",
    "a": "No public universal tariff. Supplier margin or marketplace commission, logistics, pickup-point and returns costs, promotional funding and payment terms are set by category and agreement, in roubles. We model the full discounter economics before you commit stock."
  },
  {
    "q": "Can a foreign brand sell on Citilink after sanctions?",
    "a": "Only where it is lawful in every relevant jurisdiction — sanctions, export controls, Russian import and marking rules, banking and payment restrictions all apply, and many Western brands and products simply cannot be supplied. We do not design evasion routes, parallel-import schemes to dodge controls, or payment workarounds. Take legal advice; if the answer is unclear, our answer is no."
  },
  {
    "q": "Who is eligible in practice?",
    "a": "Russian manufacturers, lawful local distributors and brands with compliant stock already in the country, EAC certification, Честный знак marking where the category requires it, Russian documentation, warranty service and rouble banking. Without those, readiness work is premature."
  },
  {
    "q": "What compliance do electronics need?",
    "a": "EAC conformity for the Eurasian Economic Union, Russian manuals and labelling, energy and safety documentation, marking for categories covered by Честный знак, and warranty obligations under Russian consumer law. Documents are checked before catalogue work begins."
  },
  {
    "q": "How important is price on Citilink?",
    "a": "Decisive, but not alone. Customers came for discounter pricing and stay for accurate specifications, city availability and warranty they can use. A cheap product with wrong attributes loses to a slightly dearer one the filters can find."
  },
  {
    "q": "Who handles delivery, pickup and warranty?",
    "a": "It depends on supplier versus marketplace terms: Citilink's stores and pickup points, delivery partners, and service obligations split by agreement. We confirm the model in writing and staff returns and warranty to Russian consumer expectations."
  },
  {
    "q": "Citilink or DNS, M.Video and Ozon?",
    "a": "Citilink is price-led and component-strong; DNS brings a huge store estate and own brands; M.Video-Eldorado is appliance and service led; Ozon and Wildberries bring marketplace volume. For lawful local brands we sequence them rather than pretend they are interchangeable."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-store",
    "value": "Ситилинк",
    "label": "Electronics discounter"
  },
  {
    "icon": "fa-solid fa-microchip",
    "value": "Pickup",
    "label": "Stores and collection points"
  },
  {
    "icon": "fa-solid fa-certificate",
    "value": "Specs",
    "label": "Filters decide visibility"
  },
  {
    "icon": "fa-solid fa-star",
    "value": "Lawful only",
    "label": "Local entity, roubles, EAC"
  }
];

const heroChecks = [
  "Legality checked first: sanctions, export controls, payments and Russian rules, with no evasion on the table",
  "EAC, marking and Russian documentation complete before a single listing is written",
  "Specification attributes filled so filters find you, priced for a discounter with margin intact"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "Trade that is not lawful",
    "body": "Sanctioned goods, controlled components or payment routes dressed up as a market-entry plan. We stop there."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "No Russian entity or banking",
    "body": "Foreign invoices and hope, in a market that trades in roubles through local structures."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "EAC and marking missing",
    "body": "Certificates, Russian manuals or Честный знак codes absent when Citilink asks."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Specifications copied from a global site",
    "body": "Wrong voltage, plugs, layouts, model codes and warranty terms for Russia."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Filters left empty",
    "body": "Socket, panel type, capacity or energy class blank, so comparison shoppers never see the product."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Price without a margin model",
    "body": "Discounter pricing agreed before logistics, returns, promotions and warranty were costed."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Availability that lies by city",
    "body": "Listed nationally, collectable nowhere near the customer who ordered."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Warranty nobody can use",
    "body": "No local service route, in a country where consumer law and customers both insist."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Components sold without compatibility",
    "body": "Boards, memory and power supplies listed with no guidance, returned by builders."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "B2B ignored",
    "body": "Office and installer demand unplanned on a platform with a real business streak."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "Sale events funded blindly",
    "body": "New Year volume bought at a loss nobody calculated."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Reviews in Russian unread",
    "body": "Failure patterns and specification errors repeating in plain sight."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Citilink Readiness and Legality Review",
    "body": "Entity, category, sanctions and compliance position before commercial work.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Russian Catalogue and Specifications",
    "body": "Attributes, manuals and content to Citilink standards."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Search, Filters and Price Position",
    "body": "Visibility where comparison shoppers actually look.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Events and Promotions",
    "body": "Seasonal sales and gifting with margin discipline.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Warranty and Returns Management",
    "body": "Service routes and consumer-law obligations run properly."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Electronics Creative",
    "body": "Ports, dimensions, compatibility and in-the-box content.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Conversion Work",
    "body": "Specification truth, availability and warranty clarity.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "B2B and Range Expansion",
    "body": "Business demand and adjacent categories argued with evidence.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Category Research",
    "items": [
      "Live Citilink range and prices mapped by specification",
      "DNS, M.Video and Ozon compared where lawful",
      "The lines a discounter can move, chosen deliberately"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Specification Pages",
    "items": [
      "Every filter attribute completed accurately",
      "Russian model codes, plugs, layouts and manuals",
      "Compatibility and dimensions stated plainly",
      "Warranty and service terms without small print"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Range and Price Architecture",
    "items": [
      "Hero, component and long-tail lines distinguished",
      "Promotional funding planned by event",
      "City availability matched to demand",
      "B2B packs and bundles where they help"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Trading Improvement",
    "items": [
      "Filter visibility, search and conversion by SKU",
      "Reviews and warranty claims turned into fixes",
      "Availability defended in peak weeks",
      "Evidence ready for range discussions"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Catalogue, EAC and marking documents kept current",
    "City-level availability and pickup monitoring",
    "Rouble price and competitor checks"
  ],
  [
    "Warranty, returns and service exceptions handled",
    "B2B enquiries and bulk stock coordinated",
    "Russian questions and reviews answered properly"
  ],
  [
    "Event setup with margin sign-off",
    "Reporting Citilink teams would recognise",
    "Weekly fixes by revenue and compliance risk"
  ]
];

const organicLists: string[][] = [
  [
    "Russian titles with model codes buyers search",
    "Every specification filter completed",
    "Category placement argued, not assumed"
  ],
  [
    "Compatibility terms builders actually use",
    "Reviews read for failure patterns weekly",
    "Seasonal pages for school, gifting and renovation"
  ],
  [
    "Availability by city protected",
    "Discounter competitors watched SKU by SKU",
    "Content updated when revisions change"
  ]
];

const paidLists: string[][] = [
  [
    "Sale events modelled before stock is committed",
    "Gifting peaks planned around Russian holidays",
    "Sponsored visibility where eligible and incremental"
  ],
  [
    "Component bundles with a margin case",
    "Creative and specifications fixed before spend",
    "Hero lines separated from the long tail"
  ],
  [
    "Incrementality questioned against filter traffic",
    "Spend balanced across lawful local channels",
    "Quick stops when margin does not follow"
  ]
];

const healthLists: string[][] = [
  [
    "EAC, marking and document expiry monitored",
    "Warranty claims and failure rates tracked",
    "Ratings and Russian review themes watched"
  ],
  [
    "Availability and pickup performance by city",
    "Returns reasons coded and acted on",
    "Price architecture across Russian channels"
  ],
  [
    "Seasonal readiness and stock cover",
    "Regulatory changes briefed before deadlines",
    "A weekly exception list with owners"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/elc-specification.webp",
    "alt": "A smartphone, mouse and stylus laid out on a desk for comparison",
    "title": "Components and sockets"
  },
  {
    "img": "/images/uk-ind-electronics.webp",
    "alt": "Headphones and round speakers arranged on slatted wooden shelving",
    "title": "Laptops and monitors"
  },
  {
    "img": "/images/case-kitchenary.webp",
    "alt": "Red cookware on a hob in a bright kitchen",
    "title": "Appliances with dimensions"
  },
  {
    "img": "/images/elc-lifecycle.webp",
    "alt": "Cables, chargers and a mouse packed neatly in an organiser case",
    "title": "Ports and connections"
  },
  {
    "img": "/images/fur-merchandising.webp",
    "alt": "A styled living room with a white sofa and armchairs",
    "title": "Gaming and peripherals"
  },
  {
    "img": "/images/uk-journey-deliver.webp",
    "alt": "A courier handing a parcel to a customer beside a delivery van",
    "title": "Smart home and tools"
  },
  {
    "img": "/images/lon-channel-store.webp",
    "alt": "A seller packing online orders among stacked boxes",
    "title": "What is in the box"
  },
  {
    "img": "/images/aus-ind-electronics.webp",
    "alt": "Headphones and speakers displayed on wooden shelving in a store",
    "title": "Warranty and service"
  }
];

const creativeLists: string[][] = [
  [
    "Ports, slots and controls in close-up",
    "Dimensions and clearances diagrammed",
    "Compatibility shown, not implied",
    "Russian keyboard, plug and manuals visible"
  ],
  [
    "In-the-box contents laid out",
    "Installation and setup clips where useful",
    "Energy and specification labels legible",
    "No renders hiding the actual revision"
  ]
];

const journeyLabels = [
  "Filter by spec",
  "Compare price",
  "Check warranty",
  "Collect nearby"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Discounter Price, Honest Margin",
    "items": [
      "Event funding calculated in roubles",
      "Channel pricing that protects Citilink",
      "B2B terms without cannibalising retail"
    ]
  },
  {
    "title": "Specification Truth",
    "items": [
      "Attributes complete and revision-accurate",
      "Compatibility and dimensions clear",
      "Reviews and questions answered in Russian"
    ]
  },
  {
    "title": "Availability Near the Buyer",
    "items": [
      "City stock and pickup promises honest",
      "Peak cover planned, not hoped for",
      "Substitutes ready when lines end"
    ]
  },
  {
    "title": "Warranty People Trust",
    "items": [
      "Local service route explained",
      "Returns under Russian consumer law",
      "Failure patterns fixed at source"
    ]
  }
];

const campaignTimeline = [
  "Compliance checked",
  "Stock committed",
  "Content ready",
  "Peak weeks",
  "Returns reviewed",
  "Range talks"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "The Russian Electronics Year",
    "items": [
      "New Year, February and March gifting, renovation and dacha season, back to school, autumn sales",
      "Stock committed to city demand and pickup capacity",
      "Components, appliances and B2B planned separately"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotional Mechanics",
    "items": [
      "Discounts and bundles modelled in roubles",
      "Hero lines with stock cover, not bait",
      "Competitor prices checked before sign-off"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Visibility in Season",
    "items": [
      "Filters and specifications perfected before peak",
      "Event placement where eligible",
      "Availability defended city by city"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Afterwards",
    "items": [
      "Margin, warranty and returns together",
      "What Citilink will ask next, answered",
      "Lessons into the next range"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Legality First",
    "body": "Entity, sanctions, export controls, payments and category rules. If it is not lawful, we stop."
  },
  {
    "num": "02",
    "title": "Compliance and Range",
    "body": "EAC, marking, Russian documents and the lines a discounter can sell."
  },
  {
    "num": "03",
    "title": "Catalogue in Russian",
    "body": "Specifications, compatibility, warranty and imagery to standard."
  },
  {
    "num": "04",
    "title": "Launch With Stock",
    "body": "City availability and pickup promises right from day one."
  },
  {
    "num": "05",
    "title": "Trade and Service",
    "body": "Reviews, warranty and returns turned into weekly fixes."
  },
  {
    "num": "06",
    "title": "Expand Carefully",
    "body": "B2B and adjacent categories once service can carry them."
  }
];

const fitRows = [
  {
    "goal": "Enter Citilink lawfully",
    "fit": "Entity, compliance and range readiness, in that order."
  },
  {
    "goal": "Fix invisible products",
    "fit": "Specification attributes and filter completeness."
  },
  {
    "goal": "Survive discounter pricing",
    "fit": "Full rouble margin model before terms."
  },
  {
    "goal": "Cut component returns",
    "fit": "Compatibility, revision and in-the-box content."
  },
  {
    "goal": "Win New Year or school season",
    "fit": "Stock, cities and events planned early."
  },
  {
    "goal": "Build B2B sales",
    "fit": "Bulk lines, availability and service for business buyers."
  },
  {
    "goal": "Repair warranty reputation",
    "fit": "Local service routes and failure-pattern fixes."
  },
  {
    "goal": "Sequence Russian channels",
    "fit": "DNS, M.Video or Ozon where lawful and sensible."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-store",
    "title": "Legality Before Revenue",
    "body": "Sanctions and export controls are not obstacles to engineer around. They are the first answer."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Specification Obsessed",
    "body": "Filters are the shelf on Citilink, so attributes get completed like it matters."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Russian as Buyers Read It",
    "body": "Model codes, manuals and warranty terms for Russia, not translated leftovers."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "Discounter Economics",
    "body": "Logistics, returns, events and service in the rouble model before price is promised."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "City-Level Stock",
    "body": "National listings with local availability truth."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Warranty Taken Seriously",
    "body": "Consumer-law obligations staffed, not discovered through reviews."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "No Grey Routes",
    "body": "No parallel-import schemes, payment workarounds or paper entities. Ever."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Evidence for Buyers",
    "body": "Trading, claims and availability kept ready for range talks."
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
    "name": "Illustrative: a local components brand",
    "sub": "Citilink — PC components",
    "img": "/images/elc-acquisition-2.webp",
    "alt": "Wireless headphones beside a closed laptop, phone and smartwatch",
    "gallery": "Component listings",
    "challenge": "Good boards and memory invisible in filters, compatibility left to reviews, returns from builders.",
    "services": "Specification catalogue and compatibility content.",
    "strategy": "Every attribute completed, revisions separated, socket and memory guidance in Russian, city stock matched to demand.",
    "result": "Products findable by the buyers comparing them. Illustrative, not a client claim.",
    "metrics": [
      {
        "value": "Complete",
        "label": "Filter attributes"
      },
      {
        "value": "Clear",
        "label": "Compatibility"
      },
      {
        "value": "Local",
        "label": "City availability"
      }
    ]
  },
  {
    "name": "Illustrative: appliances before New Year",
    "sub": "Citilink — home appliances",
    "img": "/images/fur-acquisition.webp",
    "alt": "A furnished living room with artwork on the wall",
    "gallery": "Appliance range",
    "challenge": "A lawful local distributor funding discounts without a margin model or pickup cover.",
    "services": "Event economics, stock and warranty planning.",
    "strategy": "Rouble model by line, hero stock by city, dimensions and installation content, service routes explained.",
    "result": "Peak volume without buying it at a loss. Illustrative only.",
    "metrics": [
      {
        "value": "Modelled",
        "label": "Event margin"
      },
      {
        "value": "Covered",
        "label": "Pickup cities"
      },
      {
        "value": "Explained",
        "label": "Warranty and install"
      }
    ]
  },
  {
    "name": "Illustrative: a brand told not yet",
    "sub": "Citilink — readiness review",
    "img": "/images/case-vac-vacuums.webp",
    "alt": "Black over-ear headphones photographed against a bright yellow background",
    "gallery": "Readiness review",
    "challenge": "Foreign products, unclear export-control position, no Russian entity and a request for a workaround.",
    "services": "Legality review and a straight answer.",
    "strategy": "Documents examined, risks named, no evasion route designed, lawful alternatives discussed.",
    "result": "Sometimes the service is stopping a bad plan early. Illustrative scenario only.",
    "metrics": [
      {
        "value": "Checked",
        "label": "Sanctions and controls"
      },
      {
        "value": "Refused",
        "label": "Grey routes"
      },
      {
        "value": "Clear",
        "label": "What would need to change"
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
    <div className="ctl-card-head">
      <span className="ctl-tile ctl-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="ctl-list-card">
      <div className="ctl-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function CitilinkSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero ctl-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Citilink Seller Management</Pill>
              <h1>Citilink, for Electronics Brands Already Lawful in Russia</h1>
              <p className="lead">Ситилинк — Citilink — built its name as Russia's electronics discounter: keen prices on components, laptops, appliances and gadgets, ordered online and collected from stores and pickup points, with a strong B2B streak and customers who compare specification tables line by line. Routes in are curated, as a supplier or through marketplace arrangements where Citilink offers them. And the first question is not commercial: since 2022, sanctions, export controls, payment restrictions and Russian import rules decide whether many brands can trade there at all. We work only with lawful, locally established trade — no evasion, no grey workarounds — and we will tell you quickly if that is not you. That clarity is deliberate. Electronics are among the most controlled categories in this trade, and a serious local supplier should want the questions asked before stock, money or reputations are committed.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row ctl-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Citilink audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="ctl-hero-imgcol">
              <div className="hero-img">
                <Image src="/images/elc-acquisition.webp" alt="A shopper comparing cameras and electronics in a brightly lit retail store" width={1920} height={1280} priority />
              </div>
              <div className="ctl-hero-stats">
                {heroStats.map((s) => (
                  <div className="ctl-hero-stat" key={s.label}>
                    <span className="ctl-hero-stat-icon">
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
      <section className="section ctl-page">
        <div className="container">
          <div className="ctl-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>The Problem</Pill>
            <h2>Where Citilink propositions fall down</h2>
            <p className="lead">Citilink buyers forgive plain stores and unforgiving prices. They do not forgive wrong specifications, missing warranty or stock that vanishes at collection. A discounter also has little patience for ranges that need explaining at length: the specification, the price and the warranty should make the case on the page.</p>
          </div>
          <div className="ctl-prob-grid">
            {problems.map((pr) => (
              <article className="ctl-prob-card" key={pr.title}>
                <span className="ctl-tile ctl-tile-orange ctl-tile-lg">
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
      <section className="section section-soft ctl-page">
        <div className="container">
          <div className="ctl-head">
            <Pill icon="fa-solid fa-layer-group" center>What We Do</Pill>
            <h2>What we do for Citilink sellers and suppliers</h2>
            <p className="lead">Eight services for a price-led electronics discounter, starting with legality and compliance because nothing else matters if those fail.</p>
          </div>
          <div className="ctl-services-grid">
            {services.map((sv) => (
              <article className="ctl-service-card" key={sv.num}>
                <p className="ctl-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="ctl-closing">For lawful local brands weighing Russian retail, compare <Link href="/dns-shop-seller-management/">DNS Shop</Link> or see <Link href="/platforms/">all platforms we support</Link>.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft ctl-page">
        <div className="container">
          <div className="ctl-head">
            <Pill icon="fa-solid fa-globe" center>Operations</Pill>
            <h2>Trading a discounter range day to day</h2>
            <p className="lead">Availability by city, pickup promises, prices and warranty information maintained at discounter speed.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="ctl-closing">Our <Link href="/ecommerce-management/">eCommerce management</Link> discipline applied to Citilink specifications, city stock and warranty.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section ctl-page">
        <div className="container">
          <div className="ctl-head">
            <Pill icon="fa-solid fa-box-open" center>Catalog</Pill>
            <h2>Specification pages Russian buyers compare</h2>
            <p className="lead">Chipset, socket, panel, capacity, energy class: on Citilink the specification table is the product page. Russian revisions matter — keyboard layouts, plugs, firmware, manuals and service terms — because a global data sheet can be accurate everywhere except where the customer lives.</p>
          </div>
          <div className="ctl-ops-grid">
            {catalogCards.map((c) => (
              <article className="ctl-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="ctl-closing">A complete specification table is what lets filters find a product and buyers compare it without guessing. Blank attributes are invisible stock.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft ctl-page">
        <div className="container">
          <div className="ctl-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>Organic</Pill>
            <h2>Filters, search and price position on Citilink</h2>
            <p className="lead">Filters first, search second, price always. Incomplete attributes make a product invisible to exactly the buyers who wanted it.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="ctl-closing">Citilink filters and web search are different systems. Website methodology is on our <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  ctl-page">
        <div className="container">
          <div className="ctl-head">
            <Pill icon="fa-solid fa-bullseye" center>Paid</Pill>
            <h2>Sale events without destroying the margin</h2>
            <p className="lead">Citilink events and seasonal sales move volume and margin in opposite directions unless stock and funding are planned. Instalments, bundles and event discounts interact, so funding is modelled by line and city rather than approved as a seasonal gesture.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="ctl-closing">Sale events belong in a wider paid plan, set out on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft ctl-page">
        <div className="container">
          <div className="ctl-head">
            <Pill icon="fa-solid fa-camera" center>Creative</Pill>
            <h2>Product content for components and appliances</h2>
            <p className="lead">Ports, dimensions, compatibility and what is in the box, photographed and diagrammed for people building and repairing.</p>
          </div>
          <div className="ctl-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="ctl-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="ctl-bullets-card">
            <div className="ctl-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="ctl-closing">Ports, dimensions and compatibility content standards are on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section ctl-page ctl-navy">
        <div className="container">
          <div className="ctl-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">Conversion</Pill>
            <h2>Conversion when price is the headline</h2>
            <p className="lead">You do not control the checkout. You control specification truth, price position, warranty clarity and being in stock in the right city. Business buyers add another test: bulk availability, documents for accounting and delivery that arrives when an office or installer was promised it.</p>
          </div>
          <div className="ctl-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="ctl-journey-item">
                <h4 className="ctl-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right ctl-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="ctl-conv-grid">
            {conversionCards.map((c) => (
              <article className="ctl-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list ctl-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="ctl-closing ctl-closing-navy">A discounter range that only moves on funded discounts has a pricing problem, not a traffic problem. Specification truth and availability sell between events.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  ctl-page">
        <div className="container">
          <div className="ctl-head">
            <Pill icon="fa-solid fa-shield-halved" center>Health</Pill>
            <h2>Warranty, marking and account health</h2>
            <p className="lead">EAC documents, Честный знак marking where required, warranty claims and ratings watched before they become delistings.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section ctl-page">
        <div className="container">
          <div className="ctl-head">
            <Pill icon="fa-solid fa-compass" center>Campaigns</Pill>
            <h2>New Year, school and the Russian electronics year</h2>
            <p className="lead">New Year, 23 February and 8 March gifting, back to school, dacha and renovation season, Black Friday in its Russian form. Component prices and exchange rates can move faster than a season, which makes stock cover and price review a weekly discipline rather than a quarterly one.</p>
          </div>
          <div className="ctl-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="ctl-timeline-item">
                <h4 className="ctl-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right ctl-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="ctl-ops-grid">
            {campaignCards.map((c) => (
              <article className="ctl-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="ctl-closing">New Year and school season reward city stock committed early. Pickup promises cannot be improvised in December.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft ctl-page">
        <div className="container">
          <div className="ctl-head">
            <Pill icon="fa-solid fa-diagram-project" center>How It Works</Pill>
            <h2>How we work, legality first</h2>
            <p className="lead">Legality, then compliance, then catalogue, then trading. In that order, every time. Legal advice remains yours to take from qualified counsel; our role is to refuse commercial plans that depend on the answer being fudged.</p>
          </div>
          <div className="ctl-steps-grid">
            {steps.map((st) => (
              <article className="ctl-step-card" key={st.num}>
                <p className="ctl-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="ctl-closing">Advertising a product the filters cannot classify wastes the spend. Compliance and attributes first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section ctl-page">
        <div className="container">
          <div className="ctl-head">
            <Pill icon="fa-solid fa-map-location-dot" center>Fit</Pill>
            <h2>Citilink help by the problem in front of you</h2>
            <p className="lead">Components, appliances, gadgets and B2B supply are different Citilink jobs. Start with yours.</p>
          </div>
          <div className="ctl-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`ctl-compare-row${i % 2 === 1 ? " ctl-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft ctl-page">
        <div className="container">
          <div className="ctl-head">
            <Pill icon="fa-solid fa-award" center>Why Us</Pill>
            <h2>Why local electronics brands use us</h2>
            <p className="lead">Russian-language, specification-obsessed and blunt about sanctions and payments. That bluntness protects you.</p>
          </div>
          <div className="ctl-why-grid">
            {whyUs.map((w) => (
              <article className="ctl-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section ctl-page">
        <div className="container">
          <div className="ctl-head">
            <Pill icon="fa-solid fa-chart-line" center>Proof</Pill>
            <h2>Citilink scenarios, illustrative only</h2>
            <p className="lead">Illustrative scenarios, clearly labelled, for lawful local brands. No invented volumes and no promised listings.</p>
          </div>
          <div className="ctl-case-grid">
            {cases.map((c) => (
              <article className="ctl-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="ctl-case-sub">{c.sub}</p>
                <Image className="ctl-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="ctl-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="ctl-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="ctl-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="ctl-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="ctl-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="ctl-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="ctl-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row ctl-case-btns">
            <Link className="btn" href="/case-studies/">Read the full case studies</Link>
            <Link className="btn btn-outline" href="/portfolio/">
              See the portfolio <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 16. FAQs */}
      <section className="section ctl-page">
        <div className="container">
          <div className="ctl-head">
            <Pill icon="fa-solid fa-circle-question" center>FAQs</Pill>
            <h2>Selling on Citilink: direct questions</h2>
            <p className="lead">Eight questions that come up in most Citilink conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section ctl-page final-cta-blue ctl-cta">
        <div className="container">
          <h2>Ask for a Citilink readiness review</h2>
          <p className="lead">Tell us your legal entity, categories and supply route first. If trade is lawful and practical, we will review compliance, specifications, pricing and fulfilment and name the first two fixes. Documents first, catalogue second. A brand that arrives with EAC, marking and service routes in order gets a commercial conversation; one without them gets a list.</p>
          <div className="btn-row ctl-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Citilink audit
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

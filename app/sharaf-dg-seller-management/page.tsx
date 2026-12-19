import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Sharaf DG Seller Management | UAE Electronics Agency",
  description: "Sharaf DG seller management in the UAE: authorised electronics, Arabic and English data, Gitex and DSF trading, installation and warranty.",
  alternates: { canonical: "https://dazzlecommerce.com/sharaf-dg-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/sharaf-dg-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Sharaf DG Seller Management | UAE Electronics Agency",
    description: "Sharaf DG seller management in the UAE: authorised electronics, Arabic and English data, Gitex and DSF trading, installation and warranty.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sharaf DG Seller Management | UAE Electronics Agency",
    description: "Sharaf DG seller management in the UAE: authorised electronics, Arabic and English data, Gitex and DSF trading, installation and warranty.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "How to sell on Sharaf DG?",
    "a": "Approach it as a curated UAE electronics partnership: trade licence and tax details, authorised distribution, model list with barcodes, type approvals where required, Arabic and English data, warranty cover and delivery capacity. Sharaf DG protects a store reputation built in Dubai malls, so grey imports and vague warranty text end conversations early."
  },
  {
    "q": "Who is eligible to supply or sell through Sharaf DG?",
    "a": "Typically a UAE-registered business or authorised distributor able to invoice in dirhams, register for VAT where required and service what it sells. Brand authorisation matters in phones, televisions and appliances."
  },
  {
    "q": "What costs sit behind the headline terms?",
    "a": "Commission or margin terms generally vary by department and agreement; add UAE delivery, installation, returns, warranty repairs, campaign funding for Gitex or DSF, and BNPL economics where they reach you. Air conditioners and earbuds need separate models."
  },
  {
    "q": "Do listings need Arabic as well as English?",
    "a": "For the UAE, yes in spirit and often in practice. English sells to much of Dubai; Arabic specifications, warranty and safety notes serve Emirati and Arab expatriate families and reduce support friction."
  },
  {
    "q": "What approvals do electronics need?",
    "a": "Depending on the product: TDRA type approval for radio and telecom equipment, UAE conformity and energy requirements for appliances, correct voltage and Type G plugs, and Arabic labelling where rules require it."
  },
  {
    "q": "Who installs air conditioners and large TVs?",
    "a": "Whoever is contracted and licensed to do it. Marketplace or partner SKUs must not imply Sharaf DG store installation, extended warranty or trade-in unless those services are agreed for that model."
  },
  {
    "q": "When does UAE electronics demand peak?",
    "a": "Gitex Shopper, Dubai Shopping Festival, Ramadan and Eid gifting, back-to-school laptops, summer cooling and major phone launches. Stock and installation crews are booked long before the mall banners go up."
  },
  {
    "q": "How does Sharaf DG sit beside noon, Amazon.ae, Jumbo and Emax?",
    "a": "Sharaf DG is destination electronics retail with stores and service; noon and Amazon.ae bring breadth and speed, Jumbo and Emax are direct specialist rivals. Authorised warranty is your argument in the first, price and availability in the others."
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
  "Authorised distribution, TDRA and conformity files, Type G plugs and UAE warranty before listing",
  "Arabic and English specifications for a country that shops in both",
  "Gitex, DSF, Ramadan and summer-cooling stock planned with installation crews, not after them"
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
    "title": "Sharaf DG Partner Readiness",
    "body": "Licence, brand authorisation and category case prepared for a curated Dubai electronics retailer.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Bilingual Catalogue Build",
    "body": "Model numbers, specifications and warranty terms in English and Arabic, with UAE voltage and plug detail."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Appliance and Cooling Content",
    "body": "Capacity, tonnage, energy rating and installation space for villas and apartments across the Emirates.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Search and Department Visibility",
    "body": "Phone storage, TV size, laptop chip and AC tonnage mapped to how UAE shoppers filter.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Gitex and DSF Trading",
    "body": "Event ranges, gift bundles and price architecture committed while allocation still exists."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Installation and Service Design",
    "body": "Delivery slots, AC installation, TV mounting, old-unit removal and repair partners made explicit.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Warranty and Returns Care",
    "body": "Serial numbers, authorised repair routes and Arabic-English support that protect the store's name.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Gulf Channel Planning",
    "body": "Sharaf DG beside noon, Amazon.ae, Jumbo and Emax, with grey-import pricing answered by warranty.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Models Shoppers Compare",
    "items": [
      "Storage, RAM, camera and 5G bands for phones",
      "Panel, size and refresh for televisions",
      "Tonnage, inverter and energy rating for cooling"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "UAE Product Truth",
    "items": [
      "220-240V, Type G plug and Arabic labelling",
      "TDRA or conformity references where applicable",
      "Warranty holder named, not implied",
      "Installation included or excluded, in writing"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Bilingual Pages",
    "items": [
      "Arabic specifications proofed by a reader",
      "English copy for Dubai's expatriate majority",
      "Manuals and safety notes in both languages",
      "Gift and bundle contents itemised"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Lifecycle Control",
    "items": [
      "Phone launches and old-model clearance separated",
      "Serial and IMEI discipline where relevant",
      "Campaign prices checked against history",
      "Discontinued appliances kept with parts advice"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Partner catalogue checked for suppressed models",
    "UAE warehouse stock separated from re-export stock",
    "Arabic and English questions answered quickly"
  ],
  [
    "Dubai, Abu Dhabi and Northern Emirates slots kept apart",
    "High-value phones serial-scanned and insured",
    "AC installation crews scheduled by emirate"
  ],
  [
    "noon, Amazon.ae and Jumbo prices tracked",
    "Gitex allocation ring-fenced",
    "Dirham reporting after terms, delivery and repairs"
  ]
];

const organicLists: string[][] = [
  [
    "Model numbers and Arabic department terms researched",
    "Filters completed for storage, size and tonnage",
    "Launch pages ready before phone announcements land"
  ],
  [
    "Reviews mined for heat, battery and installation notes",
    "Television panels described honestly",
    "Summer cooling content published in spring"
  ],
  [
    "Duplicate models merged",
    "Accessory compatibility by exact model",
    "Arabic spelling checked, not machine-flipped"
  ]
];

const paidLists: string[][] = [
  [
    "Gitex bundles priced by kept margin, not mall theatre",
    "DSF and Eid gift ranges with wrapping and delivery dates",
    "Tabby and Tamara instalment habits considered where offered"
  ],
  [
    "Back-to-school laptops with Arabic-English keyboards",
    "AC offers tied to installation capacity",
    "Old phone models cleared before launches"
  ],
  [
    "Retail media only where the agreement allows",
    "Spend paused when repair queues rise",
    "Dirham margin after delivery, warranty and returns"
  ]
];

const healthLists: string[][] = [
  [
    "Grey-import price gaps and warranty questions",
    "AC installation failures by emirate",
    "Damaged televisions and white goods"
  ],
  [
    "Arabic support response times",
    "Repair cases ageing beyond promise",
    "Suppressed models and missing approvals"
  ],
  [
    "VAT invoices and conformity records",
    "Review themes: heat, noise, delivery, service",
    "Weekly exception note for the UAE operation"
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
    "Televisions in bright Gulf living rooms",
    "AC units with room-size guidance",
    "Phone cameras and ports without render tricks",
    "Arabic-English keyboard close-ups"
  ],
  [
    "Appliance dimensions and door swing",
    "Type G plug and voltage shown",
    "Gift bundles laid out item by item",
    "Installation space graphics for villas and flats"
  ]
];

const journeyLabels = [
  "Compare in two languages",
  "Check warranty",
  "Book installation",
  "Service locally"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Authorised and Approved",
    "items": [
      "UAE warranty holder named",
      "TDRA and conformity where required",
      "Correct plug, voltage and bands"
    ]
  },
  {
    "title": "Bilingual Confidence",
    "items": [
      "Arabic specifications that read naturally",
      "English detail for expatriate shoppers",
      "Support in the buyer's language"
    ]
  },
  {
    "title": "Delivery with a Crew",
    "items": [
      "Slots by emirate, not a national shrug",
      "AC and TV installation explicit",
      "Old-unit removal stated"
    ]
  },
  {
    "title": "Event Pricing Honesty",
    "items": [
      "Gitex and DSF price history clean",
      "Instalments explained where available",
      "Bundles itemised, gifts real"
    ]
  }
];

const campaignTimeline = [
  "Allocation secured",
  "Approvals filed",
  "Bilingual data",
  "Gitex or DSF",
  "Installation peak",
  "Warranty review"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Dubai's Retail Moments",
    "items": [
      "Gitex Shopper for phones and laptops",
      "Dubai Shopping Festival gifting",
      "Ramadan evenings and Eid presents"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Climate Lines",
    "items": [
      "Air conditioning before the heat",
      "Dehumidifiers, fans and water dispensers",
      "Appliances for summer villa moves"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Launch Cycles",
    "items": [
      "Phone and console launches with allocation",
      "Old models cleared with warranty intact",
      "Accessories ready on day one"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "After the Event",
    "items": [
      "Returns and open-box units graded",
      "Installation backlog cleared",
      "Next allocation argued from kept margin"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Authorisation Check",
    "body": "Distribution rights, licence and approvals tested before a category meeting."
  },
  {
    "num": "02",
    "title": "Service Network",
    "body": "Warranty, repair and installation partners contracted by emirate."
  },
  {
    "num": "03",
    "title": "Bilingual Data Build",
    "body": "Models, filters and manuals in Arabic and English."
  },
  {
    "num": "04",
    "title": "Delivery Rehearsal",
    "body": "A phone, a television and an AC unit followed to installation."
  },
  {
    "num": "05",
    "title": "Event Rhythm",
    "body": "Gitex, DSF, Ramadan and cooling planned as one year."
  },
  {
    "num": "06",
    "title": "Gulf Expansion",
    "body": "Other Emirates and Gulf channels added only with local warranty."
  }
];

const fitRows = [
  {
    "goal": "Enter UAE electronics retail",
    "fit": "Authorised stock, approvals and service a buyer can defend."
  },
  {
    "goal": "Beat grey imports",
    "fit": "Named UAE warranty and correct regional models."
  },
  {
    "goal": "Sell cooling in summer",
    "fit": "Tonnage guidance and installation crews booked early."
  },
  {
    "goal": "Win Gitex",
    "fit": "Allocation, bundles and honest event pricing."
  },
  {
    "goal": "Fix bilingual pages",
    "fit": "Arabic proofed by readers, English kept precise."
  },
  {
    "goal": "Reduce damaged TVs",
    "fit": "Carrier, packaging and slot discipline."
  },
  {
    "goal": "Clear old phone models",
    "fit": "Launch-timed offers with warranty intact."
  },
  {
    "goal": "Add noon or Amazon.ae",
    "fit": "One model master, channel-specific service promises."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-store",
    "title": "Authorisation Before Ambition",
    "body": "No grey stock dressed as a partnership."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Two Languages, Both Proofed",
    "body": "Arabic and English that sell and support."
  },
  {
    "icon": "fa-solid fa-language",
    "title": "Heat Is a Trading Season",
    "body": "Cooling stock and crews before summer."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "Emirates Are Not One Slot",
    "body": "Dubai, Abu Dhabi and the north planned separately."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Approvals Filed Early",
    "body": "TDRA, conformity, plugs and labelling."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Event Maths in Dirhams",
    "body": "Gitex theatre measured after repairs."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "No Borrowed Store Services",
    "body": "Installation claimed only when contracted."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Warranty as the Argument",
    "body": "Local service against grey-import prices."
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
    "name": "Illustrative: Marina Audio Trading",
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
    "name": "Illustrative: Jebel Ali Home Living",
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
    "name": "Illustrative: Deira Cooling Co.",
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
              <h1>Sharaf DG Seller Management for UAE Electronics Brands</h1>
              <p className="lead">Sharaf DG seller management is authorised electronics retail in a mall country: Dubai shoppers comparing phone storage and AC tonnage in Arabic and English, expecting a UAE warranty, a Type G plug and an installation crew that arrives. We prepare partner cases, bilingual catalogue data, Gitex and DSF trading and service networks for brands that belong beside Sharaf DG stores.</p>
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
            <h2>Why electronics ranges are turned away</h2>
            <p className="lead">Grey imports, missing TDRA approval, a warranty that lives in another country, air conditioners with no installers. Curated retail notices all four.</p>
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
            <h2>Sharaf DG partner services</h2>
            <p className="lead">Authorisation, bilingual data, event trading and repair discipline, in that order.</p>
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
            <h2>Trading across the Emirates</h2>
            <p className="lead">Model suppressions, serial-scanned phones, delivery slots and AC crews watched emirate by emirate.</p>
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
            <h2>Catalogue data in Arabic and English</h2>
            <p className="lead">Storage, panel, tonnage, voltage and warranty holder — the fields UAE shoppers actually compare.</p>
          </div>
          <div className="sdg-ops-grid">
            {catalogCards.map((c) => (
              <article className="sdg-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="sdg-closing">A cheaper regional model with the wrong bands or plug is a return with a bow on it. UAE truth belongs on the page.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft sdg-page">
        <div className="container">
          <div className="sdg-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Found by model number and tonnage</h2>
            <p className="lead">Search here is exact models, screen sizes and cooling capacity, in two languages.</p>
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
            <h2>Gitex, DSF, Ramadan and the heat</h2>
            <p className="lead">Campaigns follow Dubai's event calendar and climate, with allocation secured early.</p>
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
            <h2>Imagery for Gulf homes</h2>
            <p className="lead">Bright living rooms, villa installation space, Arabic keyboards and honest bundle contents.</p>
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
            <h2>Conversion is local warranty</h2>
            <p className="lead">Sharaf DG owns the store and checkout. We make authorisation, installation and price believable.</p>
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
          <p className="sdg-closing sdg-closing-navy">Grey imports win on price until something breaks. Naming the UAE warranty holder is the counter-argument.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  sdg-page">
        <div className="container">
          <div className="sdg-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Repairs, approvals and standing</h2>
            <p className="lead">Ageing repair cases, damaged televisions and missing conformity files decide whether a partner stays welcome.</p>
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
            <h2>The UAE electronics year</h2>
            <p className="lead">Phone launches, Gitex, DSF, Eid gifting, school laptops and summer cooling concentrate stock and crews.</p>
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
          <p className="sdg-closing">Booking AC installers in July is a confession. We plan cooling in spring.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft sdg-page">
        <div className="container">
          <div className="sdg-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>From authorisation to installed unit</h2>
            <p className="lead">Six stages, starting with distribution rights and approvals.</p>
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
          <p className="sdg-closing">A feed of models is not a UAE partnership. Service evidence is.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section sdg-page">
        <div className="container">
          <div className="sdg-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Start with the constraint</h2>
            <p className="lead">Entry, cooling capacity, or warranty — one bottleneck before events.</p>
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
            <h2>Why electronics brands use us in the UAE</h2>
            <p className="lead">Authorised stock, bilingual data and dirham margin after service.</p>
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
            <h2>Illustrative Sharaf DG patterns</h2>
            <p className="lead">Three illustrative patterns across phones, televisions and cooling — directional examples, not promised results.</p>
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
            <h2>Sharaf DG seller FAQs</h2>
            <p className="lead">Eight questions that come up in most Sharaf DG conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section sdg-page final-cta-blue sdg-cta">
        <div className="container">
          <h2>Would your range pass a Sharaf DG buyer?</h2>
          <p className="lead">Send models, authorisation and service cover. We will check approvals, bilingual data, installation and dirham margin, then name the first repairs.</p>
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

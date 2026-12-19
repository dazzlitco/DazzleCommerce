import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "El Corte Inglés Seller Management | Spain Premium Retail",
  description: "Sell on El Corte Inglés in Spain: curated marketplace and brand routes, Spanish content, rebajas and Navidad trading, service standards and returns.",
  alternates: { canonical: "https://dazzlecommerce.com/el-corte-ingles-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/el-corte-ingles-seller-management/",
    siteName: "Dazzle Commerce",
    title: "El Corte Inglés Seller Management | Spain Premium Retail",
    description: "Sell on El Corte Inglés in Spain: curated marketplace and brand routes, Spanish content, rebajas and Navidad trading, service standards and returns.",
  },
  twitter: {
    card: "summary_large_image",
    title: "El Corte Inglés Seller Management | Spain Premium Retail",
    description: "Sell on El Corte Inglés in Spain: curated marketplace and brand routes, Spanish content, rebajas and Navidad trading, service standards and returns.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "How to sell on El Corte Inglés?",
    "a": "Apply through its marketplace or commercial teams with your company, brands, catalogue, Spanish delivery and returns capability. Acceptance depends on category fit and service standards. We prepare the case, data and Spanish content, then manage trading if accepted."
  },
  {
    "q": "What does El Corte Inglés charge sellers?",
    "a": "Marketplace commission and any service or marketing costs are agreed by category and contract rather than published as one tariff. Confirm commission, payment terms, returns and campaign contributions in writing before ranging."
  },
  {
    "q": "Who is eligible?",
    "a": "Established brands and retailers in fashion, beauty, home, sport, technology, toys and gourmet with Spanish-language service, reliable delivery and products that fit a premium department store. Grey imports and no-name bargains do not."
  },
  {
    "q": "Who fulfils orders and takes returns?",
    "a": "It depends on the model agreed; many third-party sellers ship themselves to El Corte Inglés service standards, with returns routes shoppers expect to be painless. Delivery to Balearics, Canaries, Ceuta and Melilla needs explicit pricing and tax handling."
  },
  {
    "q": "What about the Canary Islands and tax?",
    "a": "The Canaries sit outside EU VAT, with IGIC and customs paperwork; mainland Spain is Spanish VAT, often via OSS for EU sellers. Packaging and EPR rules apply too. We map this before listings promise delivery everywhere."
  },
  {
    "q": "Why do premium listings underperform here?",
    "a": "Machine-translated Spanish, thin specifications, missing size or ingredient data and delivery times worse than the host. El Corte Inglés shoppers pay for certainty; uncertainty sends them to the own range."
  },
  {
    "q": "When are the big trading moments?",
    "a": "January and July rebajas, vuelta al cole, Black Friday, Navidad and Reyes on 6 January, plus Día de la Madre and communion season in relevant categories. Stock and content are planned a season ahead."
  },
  {
    "q": "El Corte Inglés, Amazon.es or Fnac?",
    "a": "Amazon.es is scale and price comparison, Fnac is culture and technology, MediaMarkt is electricals. El Corte Inglés is premium trust and gifting; many brands use it to protect image while Amazon does volume."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-store",
    "value": "Spain",
    "label": "Department-store institution"
  },
  {
    "icon": "fa-solid fa-gem",
    "value": "Curated",
    "label": "Selected brands and sellers"
  },
  {
    "icon": "fa-solid fa-bag-shopping",
    "value": "Rebajas",
    "label": "January and July sales"
  },
  {
    "icon": "fa-solid fa-star",
    "value": "Tarjeta",
    "label": "Loyal card customers"
  }
];

const heroChecks = [
  "El Corte Inglés is trust in Spanish retail — green pennant, department stores from Madrid to Sevilla, tarjeta de compra loyalty — and third-party routes onto elcorteingles.es are curated, not self-service",
  "Spanish content, premium imagery and service that survives comparison with the store's own counters, because shoppers blame El Corte Inglés, not you",
  "Rebajas, Black Friday, Navidad and Reyes planned as Spanish retail actually trades, including the 5 January gift panic"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "Marketplace tactics, department store",
    "body": "Expecting self-service registration instead of a curated commercial case."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "Spanish by machine",
    "body": "Product copy no madrileña would trust with a gift for her mother."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Delivery slower than the host",
    "body": "Own-range parcels in two days, yours in six, rating accordingly."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Canaries promised, customs forgotten",
    "body": "IGIC and paperwork discovered after the first Tenerife order."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Rebajas stock improvised",
    "body": "January sale depth decided in December with nothing ring-fenced."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Reyes ignored",
    "body": "Campaigns ending at Christmas while Spain buys gifts until 5 January."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Beauty data incomplete",
    "body": "Ingredients, shade and skin-type fields blank beside pharmacy-grade rivals."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Home products without dimensions",
    "body": "Sofas and cookware sold on lifestyle photos alone."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Price undercutting your own counters",
    "body": "Online offers angering Spanish stockists and the host alike."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Returns that feel third-party",
    "body": "Shoppers expecting El Corte Inglés ease meeting your PDF form."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "Vuelta al cole missed",
    "body": "Uniforms, backpacks and shoes arriving after term starts."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Tarjeta customer misunderstood",
    "body": "Loyal, service-led, gift-heavy shoppers treated as bargain hunters."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "El Corte Inglés Partner Management",
    "body": "Commercial case, onboarding and seasonal trading with the category team.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Premium Spanish Catalogue",
    "body": "Specifications, sizes, ingredients and dimensions written in real Spanish."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Spanish Search Optimisation",
    "body": "Regalo, comunión, vuelta al cole and brand terms shoppers type.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Rebajas and Campaign Trading",
    "body": "Sale, Black Friday, Navidad and Reyes priced after commission and returns.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Season and Gifting Planning",
    "body": "Mother's Day, communions, weddings and Christmas ranges prepared early."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Department-Store Photography",
    "body": "Imagery that belongs beside the store's own counters.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Service and Conversion Work",
    "body": "Delivery promises, returns clarity and gift options that reassure.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Spanish Channel Planning",
    "body": "El Corte Inglés beside Amazon.es, Fnac and your store without price chaos.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Category Case",
    "items": [
      "Gap beside the own range identified",
      "Premium price architecture tested",
      "Spanish service capability evidenced"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Product Data",
    "items": [
      "Full specifications in Spanish",
      "Sizes, ingredients or dimensions by department",
      "EANs, brand and warranty details",
      "GPSR and labelling where required"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Gift-Ready Listings",
    "items": [
      "Occasion and recipient language",
      "Delivery dates for Navidad and Reyes",
      "Returns explained reassuringly",
      "Beauty shades and home scale shown"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Seasonal Maintenance",
    "items": [
      "Rebajas prices and reference rules",
      "Vuelta al cole ranges in August",
      "Island delivery settings checked",
      "Return reasons reviewed by department"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Orders and dispatch to host standards",
    "Balearics and Canaries handled explicitly",
    "Stock protected for campaign weeks"
  ],
  [
    "Returns processed without shopper friction",
    "Spanish customer questions answered",
    "Warranty and repair routes clear"
  ],
  [
    "Commission and campaign costs reconciled",
    "Prices checked against Amazon.es and Fnac",
    "Weekly note before rebajas and Reyes"
  ]
];

const organicLists: string[][] = [
  [
    "Spanish keywords by department and occasion",
    "Brand plus regalo and comunión terms",
    "Filters completed for size, shade and material"
  ],
  [
    "Category placement checked seasonally",
    "Gift guides and campaign edits targeted",
    "Reviews earned on hero lines"
  ],
  [
    "Vuelta al cole content in August",
    "Own-range comparison watched",
    "Catalan and regional demand noted where relevant"
  ]
];

const paidLists: string[][] = [
  [
    "Rebajas depth by style, not blanket cuts",
    "Black Friday offers agreed early",
    "Sponsored or campaign visibility where offered"
  ],
  [
    "Navidad and Reyes gift sets",
    "Día de la Madre beauty and home",
    "Communion and wedding seasons"
  ],
  [
    "Discounts net of commission and returns",
    "No undercutting Spanish stockists",
    "Outlet lines separated from premium heroes"
  ]
];

const healthLists: string[][] = [
  [
    "Dispatch and delivery versus host promise",
    "Listing rejections and data gaps",
    "Returns by department and reason"
  ],
  [
    "Island orders and customs issues",
    "Ratings and service complaints",
    "Stock age before rebajas"
  ],
  [
    "VAT, IGIC and EPR documents current",
    "Price errors before campaigns",
    "Exception list every week"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/fsh-hero.webp",
    "alt": "Rails of colourful garments in a fashion boutique",
    "title": "Fashion counters"
  },
  {
    "img": "/images/fur-merchandising.webp",
    "alt": "A styled living room with a white sofa and armchairs",
    "title": "Beauty and fragrance"
  },
  {
    "img": "/images/bty-hero.webp",
    "alt": "Shelves stocked with skincare and cosmetics products",
    "title": "Home and cookware"
  },
  {
    "img": "/images/jwl-gifting.webp",
    "alt": "A gift box lined with white tissue paper",
    "title": "Reyes gifting"
  },
  {
    "img": "/images/case-kitchenary.webp",
    "alt": "Red cookware on a hob in a bright kitchen",
    "title": "Vuelta al cole"
  },
  {
    "img": "/images/case-studies-lumen-atelier.webp",
    "alt": "Rail of neutral-toned garments in a bright clothing studio",
    "title": "Communion season"
  },
  {
    "img": "/images/case-studies-sabaa-beauty.webp",
    "alt": "Skincare oil bottles and a cream jar among dried leaves",
    "title": "Sport and outdoor"
  },
  {
    "img": "/images/fur-delivery.webp",
    "alt": "A delivery driver unloading furniture from the back of a truck",
    "title": "Gourmet hampers"
  }
];

const creativeLists: string[][] = [
  [
    "Premium studio imagery, honest colour",
    "Beauty shade and texture accuracy",
    "Home products with dimensions",
    "Fashion on model with size stated"
  ],
  [
    "Gift wrapping and hamper presentation",
    "Rebajas creative without cheapening the brand",
    "Spanish seasonal campaigns",
    "Short demonstration clips for technology"
  ]
];

const journeyLabels = [
  "Trusted store",
  "Gift chosen",
  "Delivery promised",
  "Reyes morning"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Certainty",
    "items": [
      "Delivery dates shoppers can plan gifts around",
      "Returns as easy as the host implies",
      "Warranty and service in Spanish"
    ]
  },
  {
    "title": "Premium Presentation",
    "items": [
      "Specifications complete",
      "Imagery beside own counters without embarrassment",
      "Brand story told briefly"
    ]
  },
  {
    "title": "Gifting",
    "items": [
      "Occasion ranges and sets",
      "Navidad and Reyes cut-offs clear",
      "Mother's Day and communion edits"
    ]
  },
  {
    "title": "Price",
    "items": [
      "Premium architecture protected",
      "Rebajas planned, not permanent",
      "Tarjeta shopper value beyond discount"
    ]
  }
];

const campaignTimeline = [
  "Category case",
  "Onboarding",
  "Vuelta al cole",
  "Black Friday",
  "Navidad y Reyes",
  "Rebajas"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Rebajas",
    "items": [
      "January and July depth planned a season out",
      "Reference-price rules respected",
      "Stock ring-fenced before Christmas"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Navidad and Reyes",
    "items": [
      "Gifts until 5 January",
      "Delivery cut-offs by region and islands",
      "Toys, beauty and gourmet peaks"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Spanish Moments",
    "items": [
      "Día de la Madre and communions",
      "Vuelta al cole in August and September",
      "Wedding and summer home seasons"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "After the Sale",
    "items": [
      "January returns staffed",
      "Aged stock cleared with dignity",
      "Spring range ready as rebajas end"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Fit test",
    "body": "Would the category team see a premium gap your brand fills in Spain?"
  },
  {
    "num": "02",
    "title": "Economics",
    "body": "Commission, service, returns, islands and rebajas modelled before ranging."
  },
  {
    "num": "03",
    "title": "Commercial case",
    "body": "Range, Spanish service, delivery and campaign commitment presented properly."
  },
  {
    "num": "04",
    "title": "Catalogue build",
    "body": "Spanish data, imagery and compliance to department-store standard."
  },
  {
    "num": "05",
    "title": "Trade a season",
    "body": "Vuelta al cole or Navidad run closely, service metrics watched daily."
  },
  {
    "num": "06",
    "title": "Widen departments",
    "body": "Adjacent categories once trust is earned."
  }
];

const fitRows = [
  {
    "goal": "Get accepted in Spain",
    "fit": "A curated case, not a marketplace application form."
  },
  {
    "goal": "Protect premium image",
    "fit": "Department-store placement beside Amazon volume."
  },
  {
    "goal": "Win gifting",
    "fit": "Navidad, Reyes, Mother's Day and communion ranges."
  },
  {
    "goal": "Sell beauty properly",
    "fit": "Ingredients, shades and routine content in Spanish."
  },
  {
    "goal": "Home and cookware",
    "fit": "Dimensions, materials and delivery certainty."
  },
  {
    "goal": "Handle the islands",
    "fit": "Balearics and Canaries priced and taxed correctly."
  },
  {
    "goal": "Plan rebajas",
    "fit": "Depth and stock without permanent sale."
  },
  {
    "goal": "Balance Fnac and Amazon.es",
    "fit": "Each channel given a deliberate role."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-store",
    "title": "Curated Retail, Not Marketplace Tricks",
    "body": "Category teams and service standards, respected."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Real Spanish",
    "body": "Copy a Sevilla shopper trusts with a gift."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Reyes in the Calendar",
    "body": "Spanish gifting ends on 6 January, not 25 December."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "Island Competence",
    "body": "IGIC, customs and delivery promises handled explicitly."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Premium Price Discipline",
    "body": "Rebajas as strategy, stockists not undercut."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Service as Marketing",
    "body": "Delivery and returns worthy of the green pennant."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Department Breadth",
    "body": "Fashion, beauty, home, toys and gourmet understood separately."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Honest Fit Advice",
    "body": "If Amazon.es suits the range better, we will say so."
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
    "name": "Illustrative: Fragrance gift sets",
    "sub": "El Corte Inglés scenario — beauty",
    "img": "/images/jwl-acquisition.webp",
    "alt": "A diamond necklace displayed on a mannequin bust",
    "gallery": "Navidad and Reyes plan",
    "challenge": "A hypothetical beauty brand ends campaigns at Christmas and misses Reyes.",
    "services": "Gifting calendar, Spanish content, stock.",
    "strategy": "Gift sets through 5 January, cut-offs by region, shade and ingredient data complete.",
    "result": "Illustrative outcome: present for the whole Spanish gift season; no client figures claimed.",
    "metrics": [
      {
        "value": "Through",
        "label": "Reyes"
      },
      {
        "value": "Complete",
        "label": "Beauty data"
      },
      {
        "value": "Clear",
        "label": "Cut-offs"
      }
    ]
  },
  {
    "name": "Illustrative: Cookware without dimensions",
    "sub": "El Corte Inglés scenario — home",
    "img": "/images/fur-acquisition.webp",
    "alt": "A furnished living room with artwork on the wall",
    "gallery": "Specification rebuild",
    "challenge": "An imagined cookware range sells on lifestyle photos and returns on size.",
    "services": "Data, photography, delivery promise.",
    "strategy": "Diameters, hob compatibility and scale imagery on every line.",
    "result": "Illustrative outcome: certainty a premium shopper can pay for.",
    "metrics": [
      {
        "value": "Full",
        "label": "Specs"
      },
      {
        "value": "Scale",
        "label": "Photos"
      },
      {
        "value": "Fewer",
        "label": "Returns"
      }
    ]
  },
  {
    "name": "Illustrative: Back-to-school shoes",
    "sub": "El Corte Inglés scenario — vuelta al cole",
    "img": "/images/bty-conversion.webp",
    "alt": "Three skincare products arranged on a white table",
    "gallery": "August range",
    "challenge": "A sample children's brand delivers school shoes in late September.",
    "services": "Season planning, sizing, stock depth.",
    "strategy": "August range, foot-length guidance, core sizes protected.",
    "result": "Illustrative outcome: ready when Spanish parents shop.",
    "metrics": [
      {
        "value": "Ready",
        "label": "August"
      },
      {
        "value": "Deeper",
        "label": "Core sizes"
      },
      {
        "value": "Clear",
        "label": "Sizing"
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
    <div className="eci-card-head">
      <span className="eci-tile eci-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="eci-list-card">
      <div className="eci-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function ElCorteInglesSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero eci-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">El Corte Inglés Seller Management</Pill>
              <h1>El Corte Inglés Seller Management for Premium Brands in Spain</h1>
              <p className="lead">El Corte Inglés is where Spain buys gifts it cannot afford to get wrong: fashion, beauty, home, toys, technology and gourmet, backed by department stores and the tarjeta de compra. We help selected brands earn and keep a place on elcorteingles.es with Spanish content, service standards and a calendar that runs to Reyes.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row eci-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book your El Corte Inglés audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="eci-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/jwl-hero.webp"
                  alt="A jewellery display case filled with rings and necklaces"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="eci-hero-stats">
                {heroStats.map((s) => (
                  <div className="eci-hero-stat" key={s.label}>
                    <span className="eci-hero-stat-icon">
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
      <section className="section eci-page">
        <div className="container">
          <div className="eci-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Why brands disappoint the green pennant</h2>
            <p className="lead">Machine Spanish, slow delivery and campaigns that end at Christmas.</p>
          </div>
          <div className="eci-prob-grid">
            {problems.map((pr) => (
              <article className="eci-prob-card" key={pr.title}>
                <span className="eci-tile eci-tile-orange eci-tile-lg">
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
      <section className="section section-soft eci-page">
        <div className="container">
          <div className="eci-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Services for a curated department store</h2>
            <p className="lead">Commercial case, catalogue, search, rebajas and gifting, built for curated retail.</p>
          </div>
          <div className="eci-services-grid">
            {services.map((sv) => (
              <article className="eci-service-card" key={sv.num}>
                <p className="eci-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="eci-closing">Weighing Spanish channels? Compare <Link href="/fnac-seller-management/">Fnac</Link> or see <Link href="/platforms/">all platforms we manage</Link>.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft eci-page">
        <div className="container">
          <div className="eci-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Dispatch, islands and painless returns</h2>
            <p className="lead">Mainland, Balearics and Canaries each handled correctly, returns without friction.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="eci-closing">Service discipline from our <Link href="/ecommerce-management/">eCommerce management</Link> practice.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section eci-page">
        <div className="container">
          <div className="eci-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Spanish catalogue to counter standard</h2>
            <p className="lead">Specifications, shades, dimensions and warranties in real Spanish.</p>
          </div>
          <div className="eci-ops-grid">
            {catalogCards.map((c) => (
              <article className="eci-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="eci-closing">A missing diameter can return a pan; a missing delivery date can lose Reyes.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft eci-page">
        <div className="container">
          <div className="eci-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Found for regalos, rebajas and vuelta al cole</h2>
            <p className="lead">Occasion search matters here: regalo, comunión, vuelta al cole, Reyes.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="eci-closing">Spanish keyword work follows our <Link href="/ecommerce-seo/">eCommerce SEO</Link> method.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  eci-page">
        <div className="container">
          <div className="eci-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Campaigns without cheapening the brand</h2>
            <p className="lead">Rebajas and Black Friday planned a season out, premium image intact.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="eci-closing">Campaign economics as set out on <Link href="/ecommerce-ppc/">PPC and paid advertising</Link>.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft eci-page">
        <div className="container">
          <div className="eci-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Photography for premium shelves</h2>
            <p className="lead">Imagery that can sit beside the store's own counters.</p>
          </div>
          <div className="eci-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="eci-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="eci-bullets-card">
            <div className="eci-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="eci-closing">Studio process: <Link href="/ecommerce-creative-content/">creative and content</Link>.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section eci-page eci-navy">
        <div className="container">
          <div className="eci-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Certainty is the conversion rate</h2>
            <p className="lead">Shoppers pay El Corte Inglés for certainty. Delivery dates and returns are the product.</p>
          </div>
          <div className="eci-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="eci-journey-item">
                <h4 className="eci-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right eci-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="eci-conv-grid">
            {conversionCards.map((c) => (
              <article className="eci-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list eci-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="eci-closing eci-closing-navy">Premium shoppers forgive price sooner than uncertainty.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  eci-page">
        <div className="container">
          <div className="eci-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Service metrics and stock age</h2>
            <p className="lead">Service versus the host promise, island issues and stock age, weekly.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section eci-page">
        <div className="container">
          <div className="eci-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Rebajas to Reyes</h2>
            <p className="lead">January rebajas, communions, vuelta al cole, Navidad and Reyes.</p>
          </div>
          <div className="eci-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="eci-timeline-item">
                <h4 className="eci-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right eci-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="eci-ops-grid">
            {campaignCards.map((c) => (
              <article className="eci-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="eci-closing">Spain is still buying gifts on 5 January. Be there.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft eci-page">
        <div className="container">
          <div className="eci-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Category case to first season</h2>
            <p className="lead">Fit, economics, category case, catalogue, then a season traded properly.</p>
          </div>
          <div className="eci-steps-grid">
            {steps.map((st) => (
              <article className="eci-step-card" key={st.num}>
                <p className="eci-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="eci-closing">Curated means somebody must be persuaded. We prepare that case.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section eci-page">
        <div className="container">
          <div className="eci-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>What El Corte Inglés does best</h2>
            <p className="lead">Acceptance, gifting, beauty, home or the islands.</p>
          </div>
          <div className="eci-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`eci-compare-row${i % 2 === 1 ? " eci-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft eci-page">
        <div className="container">
          <div className="eci-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why Spanish brands use us</h2>
            <p className="lead">Curated retail, real Spanish and 6 January in the plan.</p>
          </div>
          <div className="eci-why-grid">
            {whyUs.map((w) => (
              <article className="eci-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section eci-page">
        <div className="container">
          <div className="eci-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Illustrative El Corte Inglés scenarios</h2>
            <p className="lead">Worked examples of typical situations. Illustrative scenarios, not named client results.</p>
          </div>
          <div className="eci-case-grid">
            {cases.map((c) => (
              <article className="eci-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="eci-case-sub">{c.sub}</p>
                <Image className="eci-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="eci-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="eci-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="eci-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="eci-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="eci-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="eci-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="eci-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row eci-case-btns">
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
      <section className="section eci-page">
        <div className="container">
          <div className="eci-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>El Corte Inglés seller FAQs</h2>
            <p className="lead">Commission, Canaries and rebajas answered. More on <Link href="/faqs/">our FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section eci-page final-cta-blue eci-cta">
        <div className="container">
          <h2>Would your brand earn a counter?</h2>
          <p className="lead">Share your range, Spanish stockists and delivery capability. We will say whether the category team is likely to bite, and what to fix first.</p>
          <div className="btn-row eci-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book your El Corte Inglés audit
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

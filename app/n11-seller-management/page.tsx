import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "n11 Seller Management | Türkiye Marketplace Agency",
  description: "Sell on n11 in Türkiye: Mağaza seller store, Turkish listings, KDV and e-fatura, n11 campaigns, 11.11, cargo, returns and lira pricing managed.",
  alternates: { canonical: "https://dazzlecommerce.com/n11-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/n11-seller-management/",
    siteName: "Dazzle Commerce",
    title: "n11 Seller Management | Türkiye Marketplace Agency",
    description: "Sell on n11 in Türkiye: Mağaza seller store, Turkish listings, KDV and e-fatura, n11 campaigns, 11.11, cargo, returns and lira pricing managed.",
  },
  twitter: {
    card: "summary_large_image",
    title: "n11 Seller Management | Türkiye Marketplace Agency",
    description: "Sell on n11 in Türkiye: Mağaza seller store, Turkish listings, KDV and e-fatura, n11 campaigns, 11.11, cargo, returns and lira pricing managed.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "How to sell on n11?",
    "a": "Apply as a business seller with Turkish company and tax details, open your mağaza, configure cargo, returns and e-fatura, then publish catalogue directly or through an integrator. We set up the store, categories and campaign readiness in Turkish."
  },
  {
    "q": "What does n11 charge sellers?",
    "a": "Generally category commission, with campaign, advertising, cargo-support and service costs depending on programmes you join. Confirm current rates in the seller panel and model KDV, cargo, returns and discount funding before pricing."
  },
  {
    "q": "Can a foreign brand sell on n11 directly?",
    "a": "In practice you need a Turkish company, tax number, local bank and e-fatura capability, or a Turkish importer or distributor as seller. Customs, product compliance and Turkish labelling come with that decision."
  },
  {
    "q": "Who handles cargo and returns?",
    "a": "Sellers typically dispatch through contracted cargo companies such as Yurtiçi, Aras, MNG or PTT routes offered in the panel, with returns under Turkish distance-selling rules. Same-day dispatch and clear cargo cut-offs protect store score."
  },
  {
    "q": "How does inflation change n11 trading?",
    "a": "Lira prices, cargo tariffs and campaign discounts move quickly. We review price lists, commission and replacement cost frequently, and avoid long campaign commitments at stale prices."
  },
  {
    "q": "What categories fit n11?",
    "a": "Electronics, home, cosmetics, fashion, mother and baby, sport and supermarket-style essentials. Branded, warranty-backed goods with Turkish service outperform grey imports on trust."
  },
  {
    "q": "What is special about 11.11 on n11?",
    "a": "The date is the platform's name and biggest identity moment, alongside Efsane Cuma, Ramadan and Bayram campaigns. Stock, discount funding and cargo capacity are negotiated well ahead."
  },
  {
    "q": "n11, Trendyol or Hepsiburada?",
    "a": "Trendyol leads fashion and scale, Hepsiburada is strong in electronics and premium service, Amazon.com.tr grows with Prime habits. n11 offers general-marketplace reach and campaign moments; most Turkish brands run several with deliberate roles."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-store",
    "value": "Türkiye",
    "label": "Turkish language and lira"
  },
  {
    "icon": "fa-solid fa-ticket",
    "value": "Mağaza",
    "label": "Your n11 seller store"
  },
  {
    "icon": "fa-solid fa-truck-fast",
    "value": "11.11",
    "label": "The name is the campaign"
  },
  {
    "icon": "fa-solid fa-star",
    "value": "e-Fatura",
    "label": "Electronic invoicing"
  }
];

const heroChecks = [
  "n11 — pronounced en on bir — is a Turkish general marketplace where your mağaza, campaign participation and cargo speed compete with Trendyol, Hepsiburada and Amazon.com.tr",
  "Lira pricing under inflation, KDV, e-fatura and Turkish consumer returns are operational facts, so prices and margins are reviewed far more often than in Europe",
  "11.11 is not a borrowed festival here; it is the brand itself, with Ramadan, Bayram, back-to-school and Black Friday around it"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-building",
    "title": "No Turkish entity, no mağaza",
    "body": "Foreign brands discovering tax, bank and e-fatura requirements late."
  },
  {
    "icon": "fa-solid fa-language",
    "title": "Prices stale in lira",
    "body": "Campaign prices locked while replacement cost and cargo tariffs move."
  },
  {
    "icon": "fa-solid fa-ticket",
    "title": "Turkish copy by machine",
    "body": "Listings missing the words shoppers type, from çeyiz to anne bebek."
  },
  {
    "icon": "fa-solid fa-truck-fast",
    "title": "Cargo cut-offs missed",
    "body": "Same-day dispatch promised, parcels handed over tomorrow."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Grey imports beside warranty stock",
    "body": "Trust and store score damaged by unclear guarantee."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "KDV and e-fatura errors",
    "body": "Invoice and tax configuration blocking clean dispatch."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "11.11 stock guessed",
    "body": "The biggest campaign supplied like a normal week."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Returns treated as insult",
    "body": "Turkish distance-selling rights and cargo costs unplanned."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Electronics without Turkish service",
    "body": "Warranty, plug and manual questions unanswered."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Integrator duplicates across marketplaces",
    "body": "Trendyol, Hepsiburada and n11 stock disagreeing hourly."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Ramadan and Bayram ignored",
    "body": "Food, gifts, clothing and home demand missed by a Western calendar."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "Store score neglected",
    "body": "Late cargo, cancellations and unanswered questions quietly burying listings."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "n11 Mağaza Management",
    "body": "Seller panel, catalogue, campaigns and store score run in Turkish.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Turkish Catalogue and Compliance",
    "body": "KDV, e-fatura, labelling and category data configured correctly."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Turkish Search Optimisation",
    "body": "Çeyiz, anne bebek, küçük ev aletleri and brand terms shoppers use.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "n11 Ads and Campaigns",
    "body": "Sponsored visibility, coupons and campaign funding judged net of cargo.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Turkish Retail Calendar",
    "body": "11.11, Efsane Cuma, Ramadan, Bayram and school season planned ahead."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Photography and Product Content",
    "body": "Warranty, dimensions and in-the-box clarity in Turkish.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Cargo and Conversion Work",
    "body": "Dispatch cut-offs, delivery promises and returns that protect score.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Türkiye Channel Planning",
    "body": "n11 beside Trendyol, Hepsiburada and Amazon.com.tr on one stock pool.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Entry and Tax",
    "items": [
      "Turkish company or distributor decided",
      "KDV and e-fatura routine agreed",
      "Customs and labelling checked by category"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Product Data",
    "items": [
      "Turkish titles with brand and model",
      "Warranty and service network stated",
      "Dimensions, voltage and compatibility",
      "Barcode and category attributes complete"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Price Architecture",
    "items": [
      "Lira prices reviewed frequently",
      "Campaign and coupon funding modelled",
      "Cargo thresholds and free-shipping maths",
      "Replacement cost, not historic cost"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Maintenance",
    "items": [
      "Store score causes fixed weekly",
      "Stock synced across marketplaces",
      "Campaign stock ring-fenced",
      "Return reasons by category reviewed"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Orders, e-fatura and cargo labels daily",
    "Cut-offs matched to Yurtiçi, Aras or MNG runs",
    "Questions answered in Turkish, fast"
  ],
  [
    "Returns inspected and refunded to rules",
    "Cancellations and late cargo investigated",
    "Stock across Trendyol and Hepsiburada synced"
  ],
  [
    "Commission, cargo and ads reconciled",
    "KDV records with your Turkish accountant",
    "Weekly note in English, detail in Turkish"
  ]
];

const organicLists: string[][] = [
  [
    "Turkish keywords, including dotless spellings shoppers type",
    "Çeyiz, anne bebek and seasonal terms",
    "Category filters completed fully"
  ],
  [
    "Store score, delivery and price competitiveness",
    "Reviews and questions handled well",
    "Campaign and coupon visibility"
  ],
  [
    "11.11 and Bayram content early",
    "Trendyol and Hepsiburada prices watched",
    "Branded warranty terms in titles"
  ]
];

const paidLists: string[][] = [
  [
    "n11 advertising where margin survives cargo",
    "Coupons and basket discounts modelled",
    "Campaign funding negotiated, not accepted blindly"
  ],
  [
    "11.11 depth and stock agreed early",
    "Ramadan and Bayram gift ranges",
    "Back-to-school and çeyiz seasons"
  ],
  [
    "Lira prices checked before every campaign",
    "No discount at stale replacement cost",
    "Clearance before models age"
  ]
];

const healthLists: string[][] = [
  [
    "Store score, cancellations and late cargo",
    "e-Fatura and KDV errors",
    "Delivery times beyond Istanbul and Ankara"
  ],
  [
    "Returns and refund speed",
    "Stockouts in campaign hours",
    "Listing blocks and compliance gaps"
  ],
  [
    "Commission and ad spend versus margin",
    "Integrator sync failures",
    "Exception list every week"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/elc-specification.webp",
    "alt": "A laptop, mouse and phone laid out on a desk for comparison",
    "title": "Electronics with warranty"
  },
  {
    "img": "/images/case-kitchenary.webp",
    "alt": "Red cookware on a hob in a bright kitchen",
    "title": "Çeyiz and home"
  },
  {
    "img": "/images/bty-hero.webp",
    "alt": "Shelves stocked with skincare and cosmetics products",
    "title": "Anne bebek"
  },
  {
    "img": "/images/fur-merchandising.webp",
    "alt": "A styled living room with a white sofa and armchairs",
    "title": "Cosmetics and care"
  },
  {
    "img": "/images/sft-merchandising.webp",
    "alt": "Dumbbells and a resistance band laid out on a wooden surface",
    "title": "11.11 campaign stock"
  },
  {
    "img": "/images/fsh-hero.webp",
    "alt": "Rails of colourful garments in a fashion boutique",
    "title": "Bayram gifting"
  },
  {
    "img": "/images/case-studies-verdano-foods.webp",
    "alt": "Shelves of jars and pouches of pantry foods in a shop",
    "title": "Cargo-ready packaging"
  },
  {
    "img": "/images/uk-journey-deliver.webp",
    "alt": "A courier handing a parcel to a customer beside a delivery van",
    "title": "Turkish manuals"
  }
];

const creativeLists: string[][] = [
  [
    "Product, scale and in-the-box photos",
    "Turkish infographics and dimensions",
    "Warranty and service badges used honestly",
    "Home and çeyiz sets shown complete"
  ],
  [
    "Cosmetics shade and ingredient clarity",
    "Campaign creative for 11.11",
    "Mother-and-baby safety details",
    "Short demonstration clips for appliances"
  ]
];

const journeyLabels = [
  "Turkish search",
  "Coupon checked",
  "Cargo promised",
  "Store scored"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Price in Motion",
    "items": [
      "Lira prices current, coupons clear",
      "Free-cargo thresholds deliberate",
      "Instalment presentation where relevant"
    ]
  },
  {
    "title": "Cargo",
    "items": [
      "Same-day dispatch that is true",
      "Anatolia delivery honest",
      "Returns route clear before purchase"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Turkish warranty and e-fatura",
      "Branded stock, no grey ambiguity",
      "Questions answered in Turkish"
    ]
  },
  {
    "title": "Mağaza",
    "items": [
      "Store page that looks established",
      "Campaigns and coupons tidy",
      "Reviews earned and protected"
    ]
  }
];

const campaignTimeline = [
  "Entity and tax",
  "Mağaza live",
  "Ramadan and Bayram",
  "School season",
  "11.11",
  "Efsane Cuma"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "11.11",
    "items": [
      "The platform's own festival, stocked properly",
      "Discount funding and cargo capacity agreed",
      "Hourly stock watching in peak"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Ramadan and Bayram",
    "items": [
      "Food, home, clothing and gifts",
      "Delivery cut-offs before holidays",
      "Regional demand beyond Istanbul"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Turkish Moments",
    "items": [
      "Back-to-school and university starts",
      "Çeyiz and wedding season",
      "Mother's Day and New Year gifts"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Inflation Discipline",
    "items": [
      "Prices reviewed before commitments",
      "Cargo tariffs checked monthly",
      "Margin on replacement cost"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Entry structure",
    "body": "Turkish company or distributor, KDV, e-fatura and customs settled."
  },
  {
    "num": "02",
    "title": "Economics",
    "body": "Commission, cargo, returns, coupons and lira movement modelled."
  },
  {
    "num": "03",
    "title": "Mağaza build",
    "body": "Turkish catalogue, cargo and integrator tested with real orders."
  },
  {
    "num": "04",
    "title": "Score building",
    "body": "Dispatch, questions and returns excellent before campaign scale."
  },
  {
    "num": "05",
    "title": "Campaign proof",
    "body": "A seasonal moment traded before 11.11 volume."
  },
  {
    "num": "06",
    "title": "Multi-marketplace Türkiye",
    "body": "Trendyol, Hepsiburada or Amazon.com.tr added deliberately."
  }
];

const fitRows = [
  {
    "goal": "Enter Türkiye properly",
    "fit": "Entity or distributor, tax and compliance first."
  },
  {
    "goal": "Open a credible mağaza",
    "fit": "Turkish catalogue, warranty and store score."
  },
  {
    "goal": "Win 11.11",
    "fit": "Stock, funding and cargo planned months ahead."
  },
  {
    "goal": "Fix store score",
    "fit": "Cargo, cancellations and questions repaired."
  },
  {
    "goal": "Price under inflation",
    "fit": "Frequent lira reviews on replacement cost."
  },
  {
    "goal": "Sell electronics with trust",
    "fit": "Turkish warranty and service clarity."
  },
  {
    "goal": "Clean integrator stock",
    "fit": "One pool across Turkish marketplaces."
  },
  {
    "goal": "Balance Trendyol dependence",
    "fit": "n11 and Hepsiburada given clear roles."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-store",
    "title": "Turkish Trading",
    "body": "Copy, questions and campaigns in the shoppers' language."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Inflation-Aware Pricing",
    "body": "Replacement cost and cargo tariffs reviewed constantly."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Cargo Discipline",
    "body": "Cut-offs and store score treated as revenue."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "Calendar Literacy",
    "body": "11.11, Ramadan, Bayram, çeyiz and school season."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Tax and Invoice Order",
    "body": "KDV and e-fatura configured with local accountants."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Warranty Trust",
    "body": "Branded, serviced stock distinguished from grey imports."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Integrator Governance",
    "body": "Stock that agrees across marketplaces."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Distributor Protection",
    "body": "Brand and catalogue safeguards in local deals."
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
    "name": "Illustrative: Small appliances for çeyiz",
    "sub": "n11 scenario — home",
    "img": "/images/elc-acquisition-2.webp",
    "alt": "Wireless headphones beside a closed laptop",
    "gallery": "Wedding-season sets",
    "challenge": "A hypothetical appliance brand lists single items while shoppers build çeyiz sets.",
    "services": "Bundles, Turkish content, campaigns.",
    "strategy": "Set offers, warranty clarity, cargo thresholds modelled.",
    "result": "Illustrative outcome: baskets that match Turkish buying habits; no client figures claimed.",
    "metrics": [
      {
        "value": "Set",
        "label": "Offers"
      },
      {
        "value": "Clear",
        "label": "Warranty"
      },
      {
        "value": "Modelled",
        "label": "Cargo"
      }
    ]
  },
  {
    "name": "Illustrative: 11.11 electronics stock",
    "sub": "n11 scenario — campaign peak",
    "img": "/images/fur-acquisition.webp",
    "alt": "A furnished living room with artwork on the wall",
    "gallery": "Hourly stock plan",
    "challenge": "An imagined seller funds deep discounts at last month's lira cost.",
    "services": "Pricing, stock, cargo capacity.",
    "strategy": "Replacement-cost pricing, ring-fenced stock, dispatch staffing.",
    "result": "Illustrative outcome: campaign volume without margin or score damage.",
    "metrics": [
      {
        "value": "Current",
        "label": "Lira prices"
      },
      {
        "value": "Ring-fenced",
        "label": "Stock"
      },
      {
        "value": "Protected",
        "label": "Score"
      }
    ]
  },
  {
    "name": "Illustrative: Foreign cosmetics brand",
    "sub": "n11 scenario — distributor route",
    "img": "/images/bty-conversion.webp",
    "alt": "Three skincare products arranged on a white table",
    "gallery": "Compliance-first entry",
    "challenge": "A sample brand wants listings before Turkish labelling and importer are settled.",
    "services": "Entry, compliance, mağaza build.",
    "strategy": "Distributor, registrations and Turkish content before launch.",
    "result": "Illustrative outcome: legal, trusted stock shoppers can reorder.",
    "metrics": [
      {
        "value": "Local",
        "label": "Distributor"
      },
      {
        "value": "Turkish",
        "label": "Labels"
      },
      {
        "value": "Clean",
        "label": "e-Fatura"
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
    <div className="n11-card-head">
      <span className="n11-tile n11-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="n11-list-card">
      <div className="n11-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function N11SellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero n11-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">n11 Seller Management</Pill>
              <h1>n11 Seller Management for Brands Selling in Türkiye</h1>
              <p className="lead">n11 is Türkiye's general marketplace with a date for a name: electronics, home, cosmetics, fashion and anne bebek, traded in lira through seller mağazas, coupons and cargo promises. We manage entity and tax setup, Turkish catalogue, store score and campaigns from Ramadan to 11.11.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row n11-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book your n11 audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="n11-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/elc-acquisition.webp"
                  alt="A shopper browsing electronics in a brightly lit store"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="n11-hero-stats">
                {heroStats.map((s) => (
                  <div className="n11-hero-stat" key={s.label}>
                    <span className="n11-hero-stat-icon">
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
      <section className="section n11-page">
        <div className="container">
          <div className="n11-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Lira, cargo and store score</h2>
            <p className="lead">Stale lira prices, missed cargo cut-offs and grey-import trust problems.</p>
          </div>
          <div className="n11-prob-grid">
            {problems.map((pr) => (
              <article className="n11-prob-card" key={pr.title}>
                <span className="n11-tile n11-tile-orange n11-tile-lg">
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
      <section className="section section-soft n11-page">
        <div className="container">
          <div className="n11-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>n11 services for your mağaza</h2>
            <p className="lead">Mağaza, compliance, search, ads, calendar and cargo discipline.</p>
          </div>
          <div className="n11-services-grid">
            {services.map((sv) => (
              <article className="n11-service-card" key={sv.num}>
                <p className="n11-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="n11-closing">Sequencing Türkiye? Compare <Link href="/hepsiburada-seller-management/">Hepsiburada</Link> or see <Link href="/platforms/">all platforms we manage</Link>.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft n11-page">
        <div className="container">
          <div className="n11-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>e-Fatura, dispatch and Turkish service</h2>
            <p className="lead">e-Fatura issued, parcels handed over on time, questions answered in Turkish.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="n11-closing">Operating discipline from our <Link href="/ecommerce-management/">eCommerce management</Link> practice.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section n11-page">
        <div className="container">
          <div className="n11-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Catalogue shoppers can trust</h2>
            <p className="lead">Warranty, dimensions, compatibility and category data complete.</p>
          </div>
          <div className="n11-ops-grid">
            {catalogCards.map((c) => (
              <article className="n11-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="n11-closing">A warranty badge shoppers believe outsells a small discount they do not.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft n11-page">
        <div className="container">
          <div className="n11-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Found in Turkish, chosen on cargo</h2>
            <p className="lead">Çeyiz and küçük ev aletleri are search markets, not translations.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="n11-closing">Turkish keyword work follows our <Link href="/ecommerce-seo/">eCommerce SEO</Link> method.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  n11-page">
        <div className="container">
          <div className="n11-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Coupons, ads and campaign funding</h2>
            <p className="lead">Coupons and campaign funding modelled after commission, cargo and inflation.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="n11-closing">Ad economics as set out on <Link href="/ecommerce-ppc/">PPC and paid advertising</Link>.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft n11-page">
        <div className="container">
          <div className="n11-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Content with warranty clarity</h2>
            <p className="lead">In the box, Turkish manuals and service badges, shown clearly.</p>
          </div>
          <div className="n11-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="n11-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="n11-bullets-card">
            <div className="n11-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="n11-closing">Studio process: <Link href="/ecommerce-creative-content/">creative and content</Link>.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section n11-page n11-navy">
        <div className="container">
          <div className="n11-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Current prices, fast cargo, good score</h2>
            <p className="lead">Checkout is theirs; current prices, dispatch truth and trust are yours.</p>
          </div>
          <div className="n11-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="n11-journey-item">
                <h4 className="n11-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right n11-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="n11-conv-grid">
            {conversionCards.map((c) => (
              <article className="n11-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list n11-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="n11-closing n11-closing-navy">In lira trading, last month's price is a historical document.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  n11-page">
        <div className="container">
          <div className="n11-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Score, tax errors and Anatolia delivery</h2>
            <p className="lead">Store score, cancellations and delivery beyond Istanbul, weekly.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section n11-page">
        <div className="container">
          <div className="n11-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Ramadan to 11.11</h2>
            <p className="lead">Ramadan, Bayram, school, çeyiz, 11.11 and Efsane Cuma.</p>
          </div>
          <div className="n11-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="n11-timeline-item">
                <h4 className="n11-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right n11-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="n11-ops-grid">
            {campaignCards.map((c) => (
              <article className="n11-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="n11-closing">11.11 stock guessed in November was decided by nobody.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft n11-page">
        <div className="container">
          <div className="n11-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Entity first, festival later</h2>
            <p className="lead">Entity and economics, mağaza, score, then festival scale.</p>
          </div>
          <div className="n11-steps-grid">
            {steps.map((st) => (
              <article className="n11-step-card" key={st.num}>
                <p className="n11-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="n11-closing">Store score is the rent you pay for visibility.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section n11-page">
        <div className="container">
          <div className="n11-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Jobs n11 does well</h2>
            <p className="lead">Entry, 11.11, score repair or inflation pricing.</p>
          </div>
          <div className="n11-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`n11-compare-row${i % 2 === 1 ? " n11-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft n11-page">
        <div className="container">
          <div className="n11-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why brands use us for Türkiye</h2>
            <p className="lead">Turkish trading, cargo discipline and replacement-cost maths.</p>
          </div>
          <div className="n11-why-grid">
            {whyUs.map((w) => (
              <article className="n11-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section n11-page">
        <div className="container">
          <div className="n11-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Illustrative n11 scenarios</h2>
            <p className="lead">Worked examples of typical situations. Illustrative scenarios, not named client results.</p>
          </div>
          <div className="n11-case-grid">
            {cases.map((c) => (
              <article className="n11-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="n11-case-sub">{c.sub}</p>
                <Image className="n11-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="n11-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="n11-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="n11-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="n11-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="n11-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="n11-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="n11-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row n11-case-btns">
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
      <section className="section n11-page">
        <div className="container">
          <div className="n11-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>n11 seller FAQs</h2>
            <p className="lead">KDV, e-fatura, fees and 11.11 answered. More on <Link href="/faqs/">our FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section n11-page final-cta-blue n11-cta">
        <div className="container">
          <h2>Ready for 11.11 in lira?</h2>
          <p className="lead">Tell us your category, Turkish partner status and stock location. We will map entity, tax, cargo and campaign sequence before 11.11 planning starts.</p>
          <div className="btn-row n11-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book your n11 audit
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

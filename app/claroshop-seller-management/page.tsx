import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Claroshop Seller Management | Mexico Marketplace Agency",
  description: "Claroshop seller management for Mexico: América Móvil marketplace, Spanish listings, RFC and facturación, local fulfilment, instalments and an honest role beside Mercado Libre and Amazon Mexico.",
  alternates: { canonical: "https://dazzlecommerce.com/claroshop-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/claroshop-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Claroshop Seller Management | Mexico Marketplace Agency",
    description: "Claroshop seller management for Mexico: América Móvil marketplace, Spanish listings, RFC and facturación, local fulfilment, instalments and an honest role beside Mercado Libre and Amazon Mexico.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Claroshop Seller Management | Mexico Marketplace Agency",
    description: "Claroshop seller management for Mexico: América Móvil marketplace, Spanish listings, RFC and facturación, local fulfilment, instalments and an honest role beside Mercado Libre and Amazon Mexico.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "How big is Claroshop, honestly?",
    "a": "It is América Móvil's Mexican marketplace, with the reach of a telecom group behind it — and it is still smaller than Mercado Libre and Amazon Mexico. We position it as a worthwhile additional channel, not a replacement for the giants."
  },
  {
    "q": "What does a seller need in Mexico?",
    "a": "Generally Mexican tax registration with RFC, the ability to issue facturas, local stock or fulfilment, Spanish service and a Mexican way to be paid. We verify current seller requirements before planning."
  },
  {
    "q": "Do listings need to be in Spanish?",
    "a": "Yes — Mexican Spanish, local size and product terms, warranty and shipping language buyers actually search and trust."
  },
  {
    "q": "How do fees generally work?",
    "a": "Expect marketplace commission that can vary by category, plus shipping, payment and promotional costs. Meses sin intereses and other instalment habits shape conversion. We model the whole stack and check current terms."
  },
  {
    "q": "Who handles fulfilment?",
    "a": "Models can include seller dispatch and platform-supported logistics depending on category and agreement. Either way, stock inside Mexico, honest delivery promises and returns handling decide ratings."
  },
  {
    "q": "What sells well here?",
    "a": "Electronics, phones and accessories, home, appliances, beauty and general retail lines where a telecom-adjacent audience and instalments help — tested SKU by SKU, not assumed."
  },
  {
    "q": "Should we launch here before Mercado Libre?",
    "a": "Usually no, unless your category or partnership says otherwise. Most brands earn more sequencing the giants first and adding Claroshop with a proven catalogue. We will tell you plainly."
  },
  {
    "q": "What about warranties and returns?",
    "a": "Mexican consumer law, garantía clarity, factura discipline and reverse logistics are part of retail. Clear policies in Spanish prevent expensive disputes."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-tower-cell",
    "value": "América Móvil",
    "label": "Telecom-backed retail"
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "value": "RFC & factura",
    "label": "Mexican setup"
  },
  {
    "icon": "fa-solid fa-credit-card",
    "value": "Instalments",
    "label": "Meses sin intereses"
  },
  {
    "icon": "fa-solid fa-scale-balanced",
    "value": "Honest scale",
    "label": "Smaller than the giants"
  }
];

const heroChecks = [
  "Honest channel role: América Móvil's marketplace, useful and telecom-backed, but smaller than Mercado Libre and Amazon Mexico",
  "Mexican setup verified — RFC, facturación, local stock and fulfilment, Spanish service",
  "Spanish catalogue with garantía, delivery and instalment clarity, sequenced with your bigger channels"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "Launched as the whole Mexico plan",
    "body": "A smaller channel asked to do Mercado Libre's job alone."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "No RFC or facturas",
    "body": "A launch announced without the Mexican tax setup."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Catalogue copied in English",
    "body": "US listings pasted south and left unsearched."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Stock outside Mexico",
    "body": "Cross-border delays sold as local delivery."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Instalments ignored",
    "body": "Cash prices while buyers compare meses sin intereses."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Garantía left foggy",
    "body": "Warranty origin unclear until the first failure."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Same prices, different fees",
    "body": "Channel economics never modelled SKU by SKU."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Buen Fin planned in November",
    "body": "Mexico's big sale met with empty shelves."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Returns with no local route",
    "body": "Parcels and disputes wandering without an address."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Phones without compatibility",
    "body": "Bands, SIM and carrier detail missing on a telecom shop."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "Promotions bought by habit",
    "body": "Visibility spend on SKUs with no stock or margin."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "No channel learning loop",
    "body": "Claroshop data never compared with the giants."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Claroshop Seller Approval & Account Management",
    "body": "RFC route, category approval, tax and factura settings and the daily rhythm once accepted.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Spanish Catalogue Management",
    "body": "Titles, specs, garantía and delivery terms for electronics, home, appliances, beauty and general retail."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Claroshop Search & Discovery",
    "body": "Mexican Spanish terms, brands, models and filters buyers actually use.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Promotions & Retail Media",
    "body": "Campaign and visibility spend where stock and margin justify it.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Buen Fin & Seasonal Calendar",
    "body": "Hot Sale, Buen Fin, back-to-school, Christmas and Mother's Day planned with stock."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Product Creative & Content",
    "body": "Photography, scale, compatibility and what-is-in-the-box clarity.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Pricing, Instalments & Conversion",
    "body": "Fee-aware pricing, instalment presentation and delivery promises that win comparisons.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Channel Choice",
    "body": "Margin by SKU and an honest sequence with Mercado Libre, Amazon Mexico and your store.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Mexican Spanish demand by category, brand and model",
      "Price comparison against Mercado Libre and Amazon Mexico",
      "Rules mapping: approval, RFC, facturación, garantía and fees"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Product Content",
    "items": [
      "Titles with brand, model and decisive detail up front",
      "Specs, compatibility, sizes and voltage where relevant",
      "Garantía length, origin and what is included",
      "Delivery, returns and factura terms before purchase"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Stock Structure",
    "items": [
      "Hero SKUs proven on bigger channels first",
      "Bundles and accessories for phones and home",
      "Local stock separated from anything cross-border",
      "Seasonal lines rotated deliberately"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Views, conversion and returns tracked per SKU",
      "Prices adjusted on fees, freight and competitor evidence",
      "Repeated questions fed back into Spanish content",
      "Warranty and dispute causes reviewed weekly"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Account management — approval file, tax settings and category rules",
    "Catalogue, stock and price hygiene daily",
    "Pricing in Mexican pesos (MXN) with commission and freight included"
  ],
  [
    "Spanish customer messages and technical questions",
    "Factura, packing and dispatch within promise",
    "Warranty and reverse logistics handled to policy"
  ],
  [
    "Promotion spend controlled per SKU",
    "Reporting on margin, sell-through and returns",
    "Exceptions — stockouts, disputes, delays — escalated weekly"
  ]
];

const organicLists: string[][] = [
  [
    "Mexican Spanish terms and model numbers buyers type",
    "Brand and decisive spec in the title",
    "Category and attribute completeness"
  ],
  [
    "First image showing the real product clearly",
    "Instalment and delivery competitiveness",
    "Stock and dispatch speed as ranking reality"
  ],
  [
    "Giant-channel prices tracked per SKU",
    "Seasonal terms ready before Hot Sale and Buen Fin",
    "No keyword stuffing or blurred condition"
  ]
];

const paidLists: string[][] = [
  [
    "Visibility reserved for stocked SKUs with margin",
    "Buen Fin and Hot Sale campaigns booked early",
    "Bundles promoted where baskets make sense"
  ],
  [
    "Campaigns around back-to-school, Christmas and Mother's Day",
    "Category and freight economics chosen before budget",
    "Creative refreshed with real products"
  ],
  [
    "Commission, freight, instalments and returns in the model",
    "Budget split honestly with Mercado Libre and Amazon",
    "Measured on margin, never on clicks"
  ]
];

const healthLists: string[][] = [
  [
    "Flagged listings and approval risks monitored",
    "Warranty, return and dispute causes logged",
    "Dispatch speed and stock accuracy tracked"
  ],
  [
    "Factura and tax errors caught early",
    "Fraud and high-value order checks",
    "Seller performance warnings watched"
  ],
  [
    "Compliance: RFC, Mexican consumer law, garantía and import rules",
    "Privacy and platform rules kept current",
    "Operational reporting with an exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/usa-ind-electronics.webp",
    "alt": "Shelves of headphones and cameras in a dark electronics retail display",
    "title": "Electronics"
  },
  {
    "img": "/images/elc-hero.webp",
    "alt": "A retail display of headphones, audio devices and a speaker",
    "title": "Audio & headphones"
  },
  {
    "img": "/images/uk-ind-home.webp",
    "alt": "Bright living room with a grey sofa, shelving and garden views",
    "title": "Home"
  },
  {
    "img": "/images/bty-hero.webp",
    "alt": "Shelves stocked with skincare and cosmetics products",
    "title": "Beauty"
  },
  {
    "img": "/images/can-ind-fashion.webp",
    "alt": "Boutique interior with rails of patterned garments",
    "title": "Fashion"
  },
  {
    "img": "/images/elc-specification.webp",
    "alt": "A laptop, mouse and phone laid out on a desk for comparison",
    "title": "Laptops & phones"
  },
  {
    "img": "/images/aus-ind-b2b.webp",
    "alt": "Forklift moving wrapped pallets down a tall warehouse aisle of boxed building supplies",
    "title": "Local warehouse"
  },
  {
    "img": "/images/fsh-returns.webp",
    "alt": "Folded clothing packed into a box ready for delivery or return",
    "title": "Packed orders"
  }
];

const creativeLists: string[][] = [
  [
    "Real product, ports and connectors shown close",
    "Scale and dimensions buyers can judge",
    "What is in the box in one frame",
    "Compatibility and voltage labelled in Spanish"
  ],
  [
    "Home and beauty shown in real use",
    "Colour kept honest across screens and fabric",
    "Garantía and factura reassurance without clutter",
    "No US packaging shots for Mexican stock"
  ]
];

const journeyLabels = [
  "Spanish search",
  "Price & instalments",
  "Delivery promise",
  "Factura & garantía"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Prices with commission, freight and instalments",
      "Proven SKUs, not the whole warehouse",
      "Bundles where the giants are thin"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Specs and compatibility up front",
      "Garantía stated plainly",
      "Stock and delivery kept current"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Factura on every order",
      "Local returns route",
      "Honest condition and origin"
    ]
  },
  {
    "title": "Follow-through",
    "items": [
      "Spanish answers, fast",
      "Warranty handled without a fight",
      "Seasonal buyers remembered"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "Approval & RFC",
  "Catalogue ready",
  "Hot Sale",
  "Buen Fin",
  "Post-peak"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Mexico Calendar",
    "items": [
      "Hot Sale, Buen Fin, back-to-school, Mother's Day and Christmas",
      "Stock and factura routines ready early",
      "Carrier capacity planned for peak"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Pricing Mechanics",
    "items": [
      "Instalment-aware prices and bundle logic",
      "Promotions only where margin survives fees",
      "Channel prices compared with the giants"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Marketplace Traffic",
    "items": [
      "Visibility by category and model",
      "Telecom-adjacent audiences for phones and tech",
      "No invented scarcity or fake discounts"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Peak",
    "items": [
      "Net margin after commission, freight and returns",
      "Sell-through by SKU and season",
      "Catalogue decisions shared across channels"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Approval fit, RFC, stock, margins and honest channel sequence. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "SKU economics against the giants, plus a margin model with returns in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month Hot Sale and Buen Fin calendar, channel choice per line."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Spanish content, factura and dispatch routines fixed first."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Seasonal campaigns and selective visibility inside platform rules."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Warranty, disputes and margin monitored weekly, then more lines where proven."
  }
];

const fitRows = [
  {
    "goal": "Find out if it fits your sequence",
    "fit": "Honest review first: Claroshop is smaller than Mercado Libre and Amazon Mexico — often the right second or third channel."
  },
  {
    "goal": "Set up Mexico properly",
    "fit": "RFC, facturación, local stock and Spanish service."
  },
  {
    "goal": "Win the instalment comparison",
    "fit": "Prices, meses sin intereses and delivery made clear."
  },
  {
    "goal": "Survive Buen Fin",
    "fit": "Stock and carrier planning months earlier."
  },
  {
    "goal": "Sell phones and tech well",
    "fit": "Compatibility, garantía and accessories done properly."
  },
  {
    "goal": "Cut dispute pain",
    "fit": "Factura discipline and a local returns route."
  },
  {
    "goal": "Stay lawful in Mexico",
    "fit": "Tax, consumer and import rules with proper advice."
  },
  {
    "goal": "Choose the right channel",
    "fit": "Claroshop alongside the giants, each line where it earns."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-basket-shopping",
    "title": "Mexico-First Thinking",
    "body": "We run Claroshop as Mexican retail, not a translated US catalogue."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About Scale",
    "body": "Smaller than the giants, useful anyway — stated first."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Catalogue Discipline",
    "body": "Spanish specs and garantía treated as the product."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "We Protect Standing",
    "body": "Disputes, factura errors and performance monitored weekly."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Calendar Discipline",
    "body": "Hot Sale and Buen Fin planned while stock exists."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "Margin by SKU drives decisions, not clicks."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Net proceeds after commission, freight and returns."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "Claroshop, Mercado Libre, Amazon Mexico and your store in sequence."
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
    "name": "Phone accessories seller",
    "sub": "Claroshop — tech & accessories",
    "img": "/images/elc-lifecycle.webp",
    "alt": "Cables, chargers and a mouse packed in an organiser case",
    "gallery": "Telecom-adjacent, used well",
    "challenge": "A proven catalogue sitting only on the giants.",
    "services": "SKU selection, compatibility content and instalment pricing.",
    "strategy": "Phones-adjacent lines first, bundles and garantía clarity.",
    "result": "An additional channel that earns without cannibalising.",
    "metrics": [
      {
        "value": "Useful",
        "label": "Extra channel"
      },
      {
        "value": "Fewer",
        "label": "Compatibility returns"
      },
      {
        "value": "Clearer",
        "label": "Garantía"
      }
    ]
  },
  {
    "name": "Home retailer",
    "sub": "Claroshop — home & appliances",
    "img": "/images/fur-merchandising.webp",
    "alt": "A styled living room with a white sofa and armchairs",
    "gallery": "Local stock, honest delivery",
    "challenge": "Cross-border delays damaging ratings.",
    "services": "Local fulfilment, Spanish content and Buen Fin planning.",
    "strategy": "Stock inside Mexico, factura routines and seasonal heroes.",
    "result": "Delivery promises kept at peak.",
    "metrics": [
      {
        "value": "Faster",
        "label": "Delivery"
      },
      {
        "value": "Fewer",
        "label": "Disputes"
      },
      {
        "value": "Steadier",
        "label": "Peak sales"
      }
    ]
  },
  {
    "name": "Beauty brand",
    "sub": "Claroshop — beauty & care",
    "img": "/images/bty-merchandising.webp",
    "alt": "Skincare products and a jade roller laid out as a daily routine",
    "gallery": "Sequenced, not scattered",
    "challenge": "Every channel launched at once, none run well.",
    "services": "Channel sequencing and proven-SKU rollout.",
    "strategy": "Giants first, Claroshop with winners and bundles.",
    "result": "Growth the team could actually operate.",
    "metrics": [
      {
        "value": "Cleaner",
        "label": "Operations"
      },
      {
        "value": "Better",
        "label": "Basket fit"
      },
      {
        "value": "Less",
        "label": "Wasted spend"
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
    <div className="clr-card-head">
      <span className="clr-tile clr-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="clr-list-card">
      <div className="clr-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function ClaroshopSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero clr-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Claroshop Seller Management</Pill>
              <h1>Claroshop Seller Management for the Mexican Marketplace</h1>
              <p className="lead">Claroshop is América Móvil's shop window in Mexico: phones and electronics beside home, appliances and beauty, instalments read as carefully as prices, and a telecom group behind the brand. It is also, honestly, smaller than Mercado Libre and Amazon Mexico — which makes it a good additional channel for a proven catalogue, not a substitute for one. We manage Claroshop in that sequence, with RFC, facturas, local stock and Spanish content done properly.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row clr-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Claroshop audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="clr-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/lazada-hero.webp"
                  alt="Shoppers walking through a busy outdoor market"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="clr-hero-stats">
                {heroStats.map((s) => (
                  <div className="clr-hero-stat" key={s.label}>
                    <span className="clr-hero-stat-icon">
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
      <section className="section clr-page">
        <div className="container">
          <div className="clr-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Claroshop seller challenges we solve</h2>
            <p className="lead">Most disappointed sellers here asked a smaller channel to do a giant's job, or arrived without Mexican setup. Buyers will forgive a plain photograph; they will not forgive slow delivery or foggy garantía.</p>
          </div>
          <div className="clr-prob-grid">
            {problems.map((pr) => (
              <article className="clr-prob-card" key={pr.title}>
                <span className="clr-tile clr-tile-orange clr-tile-lg">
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
      <section className="section section-soft clr-page">
        <div className="container">
          <div className="clr-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Claroshop services</h2>
            <p className="lead">Eight services in the order this channel judges you: approval and RFC, Spanish catalogue, then seasons, instalments and dispatch.</p>
          </div>
          <div className="clr-services-grid">
            {services.map((sv) => (
              <article className="clr-service-card" key={sv.num}>
                <p className="clr-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="clr-closing">Selling through Mercado Libre and Amazon Mexico too? See <Link href="/platforms/">all platforms we support</Link> for the wider picture.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft clr-page">
        <div className="container">
          <div className="clr-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Mexico marketplace account management</h2>
            <p className="lead">Daily operations for Mexican retail — facturas issued, stock local, Spanish questions answered fast.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="clr-closing">The same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, with a Mexican tax gate in front of it.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section clr-page">
        <div className="container">
          <div className="clr-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Catalogue, specs &amp; garantía optimization</h2>
            <p className="lead">Specs, compatibility, garantía and delivery are the listing. Missing detail is not a conversion leak; it is the dispute, scheduled.</p>
          </div>
          <div className="clr-ops-grid">
            {catalogCards.map((c) => (
              <article className="clr-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="clr-closing">On many catalogues we review, garantía truth lives only in an operations head. Putting it in Spanish is safer and better converting.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft clr-page">
        <div className="container">
          <div className="clr-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Claroshop search &amp; Spanish discovery</h2>
            <p className="lead">Discovery is Mexican Spanish search, brands and models. Terms must match how buyers actually look.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="clr-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  clr-page">
        <div className="container">
          <div className="clr-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Claroshop promotions &amp; retail media</h2>
            <p className="lead">Paid visibility supports stocked SKUs with margin. A correct instalment price usually beats spend.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="clr-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page; here, channel sequence sets the budget.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft clr-page">
        <div className="container">
          <div className="clr-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product photography &amp; creative</h2>
            <p className="lead">Creative must show the real product, scale and what is in the box. Eight asset types below — illustrative pool photography, not platform screenshots — in the order they usually matter.</p>
          </div>
          <div className="clr-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="clr-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="clr-bullets-card">
            <div className="clr-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="clr-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section clr-page clr-navy">
        <div className="container">
          <div className="clr-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion from comparison to order</h2>
            <p className="lead">Conversion is the comparison: price with instalments and freight, garantía, stock and delivery against the giants.</p>
          </div>
          <div className="clr-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="clr-journey-item">
                <h4 className="clr-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right clr-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="clr-conv-grid">
            {conversionCards.map((c) => (
              <article className="clr-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list clr-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="clr-closing clr-closing-navy">A proven SKU shipped locally with factura earns its place. Delivery and garantía quietly out-earn discounts.</p>
        </div>
      </section>

      {/* 10. Trust and Safety */}
      <section className="section  clr-page">
        <div className="container">
          <div className="clr-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Trust &amp; Safety
            </Pill>
            <h2>Operations, warranty &amp; seller performance</h2>
            <p className="lead">The monitoring layer. Warranty, disputes, factura errors and stock accuracy affect margin far more than clicks.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section clr-page">
        <div className="container">
          <div className="clr-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Hot Sale, Buen Fin &amp; Mexican peaks</h2>
            <p className="lead">The calendar runs on Hot Sale, Buen Fin, back-to-school, Mother's Day and Christmas — planned with stock months ahead.</p>
          </div>
          <div className="clr-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="clr-timeline-item">
                <h4 className="clr-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right clr-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="clr-ops-grid">
            {campaignCards.map((c) => (
              <article className="clr-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="clr-closing">Buen Fin is won on stock planning months earlier, not on promotions improvised in November.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft clr-page">
        <div className="container">
          <div className="clr-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Claroshop growth process</h2>
            <p className="lead">Six steps, with RFC and channel sequence deliberately first. Promoting unproven SKUs here is spend in the wrong order.</p>
          </div>
          <div className="clr-steps-grid">
            {steps.map((st) => (
              <article className="clr-step-card" key={st.num}>
                <p className="clr-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="clr-closing">Promoting an unstocked SKU only buys disputes faster. Setup and sequence come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section clr-page">
        <div className="container">
          <div className="clr-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Claroshop services by business goal</h2>
            <p className="lead">Start from the outcome: a lawful Mexican setup, an earning extra channel, or a Buen Fin that ships.</p>
          </div>
          <div className="clr-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`clr-compare-row${i % 2 === 1 ? " clr-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft clr-page">
        <div className="container">
          <div className="clr-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Claroshop</h2>
            <p className="lead">Eight reasons you can check. Ask us when we would tell you to do Mercado Libre first — that answer tells you more than a portfolio.</p>
          </div>
          <div className="clr-why-grid">
            {whyUs.map((w) => (
              <article className="clr-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section clr-page">
        <div className="container">
          <div className="clr-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Claroshop results &amp; case studies</h2>
            <p className="lead">Three illustrative engagement patterns for Mexican retail — directional outcomes only, never guaranteed approval, prices or sales. Full write-ups on the case studies page.</p>
          </div>
          <div className="clr-case-grid">
            {cases.map((c) => (
              <article className="clr-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="clr-case-sub">{c.sub}</p>
                <Image className="clr-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="clr-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="clr-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="clr-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="clr-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="clr-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="clr-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="clr-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row clr-case-btns">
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
      <section className="section clr-page">
        <div className="container">
          <div className="clr-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Claroshop FAQs</h2>
            <p className="lead">Eight questions that come up in most Claroshop conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section clr-page final-cta-blue clr-cta">
        <div className="container">
          <h2>Add a Mexican channel that actually earns</h2>
          <p className="lead">Book a Claroshop audit. We will review RFC and approval fit, catalogue, instalment economics, fees and fulfilment, and tell you which lines belong here, which belong on the giants and which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row clr-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Claroshop audit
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

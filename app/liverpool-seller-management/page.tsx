import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Liverpool Seller Management Agency | Mexico Department Store",
  description: "Liverpool seller management in Mexico: sell on Liverpool — premium department-store marketplace, Venta Nocturna, brand presentation and service.",
  alternates: { canonical: "https://dazzlecommerce.com/liverpool-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/liverpool-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Liverpool Seller Management Agency | Mexico Department Store",
    description: "Liverpool seller management in Mexico: sell on Liverpool — premium department-store marketplace, Venta Nocturna, brand presentation and service.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Liverpool Seller Management Agency | Mexico Department Store",
    description: "Liverpool seller management in Mexico: sell on Liverpool — premium department-store marketplace, Venta Nocturna, brand presentation and service.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "How to sell on Liverpool in Mexico?",
    "a": "Through its marketplace and brand routes, subject to curation, category fit and Mexican documentation. Liverpool protects a premium assortment, so the brand case and service capability matter as much as the products. Approval is the store’s decision."
  },
  {
    "q": "What are Liverpool seller fees?",
    "a": "Commissions and any logistics or promotional charges vary by category and agreement, and events or meses sin intereses have their own economics. We model margin on actual offered terms, never on invented percentages."
  },
  {
    "q": "Who is eligible to sell on Liverpool?",
    "a": "Brands and businesses that can invoice in Mexico, meet labelling rules, and deliver premium service reliably. Value ranges may fit Suburbia better, and we will say so early."
  },
  {
    "q": "What is Venta Nocturna and why does it matter?",
    "a": "Liverpool’s famous late-night sale events, held through the year, when cardholders and loyal customers concentrate big purchases. Stock, offers and service must be ready long before the night itself."
  },
  {
    "q": "How do the Liverpool card and meses sin intereses affect sellers?",
    "a": "They shape how customers finance considered purchases and when they buy. Pricing and event offers should be planned with interest-free instalments and card benefits in mind."
  },
  {
    "q": "Can marketplace products join mesas de regalos?",
    "a": "Registry mechanics depend on Liverpool’s current programme and category, but home, baby and gifting ranges should always be presented registry-ready, with dimensions and gift packaging sorted."
  },
  {
    "q": "What service standard does Liverpool expect?",
    "a": "Fast dispatch, elegant packaging, graceful returns and Spanish care that matches the store. Marketplace sellers are judged against the shop floor, not against other marketplaces."
  },
  {
    "q": "Can Liverpool sit beside Mercado Libre and our own boutique?",
    "a": "Yes, if price and event discipline hold. Liverpool should be the premium, full-price expression of the brand, not the discount outlet."
  },
  {
    "q": "Does click and collect matter for Liverpool marketplace sellers?",
    "a": "Where available for your category, very much. Liverpool customers blend store and online habits, and collection suits gifting deadlines and considered fashion purchases. Stock accuracy and elegant packaging decide whether that convenience feels like Liverpool or like an ordinary marketplace."
  },
  {
    "q": "How should a brand price between Liverpool and Suburbia?",
    "a": "Deliberately, and usually not with the same range in both. Liverpool carries the premium, full-price expression; Suburbia serves a value-conscious customer. We map collections and price architecture across the group so the fascias stop competing with each other."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-store",
    "value": "Premium",
    "label": "Department-store bar"
  },
  {
    "icon": "fa-solid fa-shirt",
    "value": "Venta Nocturna",
    "label": "Event-led demand"
  },
  {
    "icon": "fa-solid fa-language",
    "value": "Card",
    "label": "Loyal Liverpool shoppers"
  },
  {
    "icon": "fa-solid fa-chart-line",
    "value": "Gifting",
    "label": "Registries & occasions"
  }
];

const heroChecks = [
  "A brand case judged against the labels already on Liverpool’s floor, including where Suburbia or Fábricas de Francia might fit better",
  "Editorial Spanish catalogue: fit, fabric, shade, ingredients, dimensions and care on every line",
  "Venta Nocturna, meses sin intereses and Liverpool-card moments planned without cheapening the label"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "Bazaar copy in a department store",
    "body": "Shouted discounts and keyword stuffing beside composed brand pages."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "Photography below the floor’s standard",
    "body": "Flat packshots where Liverpool customers expect editorial imagery."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Fit and fabric left to guesswork",
    "body": "Fashion returns caused by missing measurements and composition."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Beauty shades that lie",
    "body": "Colour-inaccurate images and no ingredient or skin-type guidance."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Slow dispatch, premium promise",
    "body": "Marketplace fulfilment embarrassing the store’s service reputation."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Venta Nocturna treated as a normal weekend",
    "body": "Hero lines gone in the first hours of the event customers waited for."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Meses sin intereses ignored",
    "body": "Big-ticket pricing with no thought for interest-free instalment behaviour."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Registries overlooked",
    "body": "Home and baby ranges never presented for mesas de regalos."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Packaging that ruins the gift",
    "body": "Premium products arriving in battered, anonymous boxes."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Returns argued, not absorbed",
    "body": "Service friction a Liverpool customer simply does not expect."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "Wrong group fascia",
    "body": "A value range pitched to Liverpool when Suburbia was the honest home."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Seasonal drops arriving late",
    "body": "Fashion and home collections missing the department’s calendar."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Liverpool Brand & Marketplace Onboarding",
    "body": "Brand case, documentation and category placement inside the store.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Editorial Catalogue Management",
    "body": "Fit, fabric, shade, ingredients, dimensions and care in elegant Spanish."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Liverpool Department & Search Visibility",
    "body": "Correct architecture for brand browsers and searchers alike.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Venta Nocturna & Card-Aware Promotion",
    "body": "Events and meses sin intereses without discount damage.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Seasonal & Registry Trading",
    "body": "Madres, weddings, babies, Buen Fin and Navidad prepared early."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Photography & Brand Content",
    "body": "Editorial imagery, colour truth and gift-ready presentation.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Considered-Purchase Conversion",
    "body": "Confidence detail, delivery certainty and registry readiness.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Brand Analytics & Mexico Advice",
    "body": "Sell-through by department and event, plus fascia and channel guidance.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Department Research",
    "items": [
      "Labels and price architecture already on the floor",
      "Seasonal collection calendar by department",
      "Registry and gifting demand in your category"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Product Pages with Manners",
    "items": [
      "Fit, measurements, fabric and care for fashion",
      "Shade, finish and ingredients for beauty",
      "Dimensions, materials and assembly for home",
      "Spanish that sounds like Liverpool, not a translation"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Architecture",
    "items": [
      "Brand, department and collection placement correct",
      "Variants by talla, colour and shade as shoppers choose",
      "Complete-the-look and room-set relationships",
      "Registry-friendly lines easy to find and gift"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Collection Care",
    "items": [
      "Returns traced to fit, shade or dimension gaps",
      "Seasonal drops loaded before the department turns",
      "Slow lines handled through events, not permanent markdown",
      "Imagery refreshed as collections change"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Stock accuracy worthy of click-and-collect expectations",
    "Dispatch speed matched to premium service",
    "Gift-ready packaging standards checked"
  ],
  [
    "Spanish customer care with department-store manners",
    "Returns and exchanges absorbed gracefully",
    "Registry and gift orders watched closely"
  ],
  [
    "Event calendars, staffing and stock on one page",
    "Reporting by department, event and full-price mix",
    "Weekly fixes ranked by brand risk"
  ]
];

const organicLists: string[][] = [
  [
    "Brand and department placement before keyword tactics",
    "Mexican Spanish terms shoppers actually use",
    "Attributes completed for talla, shade and material filters"
  ],
  [
    "Editorial first images that hold a premium grid",
    "Ratings protected by fit and colour honesty",
    "Collection and occasion terms refreshed in season"
  ],
  [
    "Mesa de regalos and gifting discovery considered",
    "Price architecture legible beside incumbent labels",
    "Past-season lines tidied with dignity"
  ]
];

const paidLists: string[][] = [
  [
    "Venta Nocturna offers that feel like an event, not a fire sale",
    "Liverpool-card and meses sin intereses moments planned in",
    "Sponsored visibility where offered, in the store’s tone"
  ],
  [
    "Madres, Hot Sale, Buen Fin and Navidad separated by manners",
    "New collections launched at full price first",
    "Registry seasons supported without discounting gifts"
  ],
  [
    "Margin tested after returns and premium packaging",
    "Spend weighed across Mexican channels by brand fit",
    "Judged on full-price mix as well as revenue"
  ]
];

const healthLists: string[][] = [
  [
    "Reviews and complaints read as brand risk weekly",
    "Listing and documentation flags cleared fast",
    "Dispatch, delivery and collection performance tracked"
  ],
  [
    "Returns coded by fit, shade, damage and occasion",
    "Stock age by collection, not just by SKU",
    "Incumbent label price and event movement watched"
  ],
  [
    "Mexican labelling and product documents current",
    "Venta Nocturna and wedding-season awareness",
    "Exceptions with owners and deadlines"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/aus-ind-fashion.webp",
    "alt": "Colourful clothing rails inside a bright fashion store",
    "title": "Fashion range presentation"
  },
  {
    "img": "/images/uk-ind-home.webp",
    "alt": "Bright living room with a grey sofa, shelving and garden views",
    "title": "Home & living imagery"
  },
  {
    "img": "/images/bty-hero.webp",
    "alt": "Shelves stocked with skincare and cosmetics products",
    "title": "Beauty department range"
  },
  {
    "img": "/images/elc-hero.webp",
    "alt": "A retail display of headphones, audio devices and a speaker",
    "title": "Technology & audio range"
  },
  {
    "img": "/images/fur-merchandising.webp",
    "alt": "A styled living room with a white sofa and armchairs",
    "title": "Furniture lifestyle imagery"
  },
  {
    "img": "/images/usa-ind-beauty.webp",
    "alt": "Pastel beauty bottles and jars on wooden shelves",
    "title": "Beauty shelf presentation"
  },
  {
    "img": "/images/dub-commerce-mobile.webp",
    "alt": "Smartphone used for mobile shopping",
    "title": "Mobile-first product pages"
  },
  {
    "img": "/images/lon-channel-store.webp",
    "alt": "A seller packing online orders among stacked boxes",
    "title": "Order packing & dispatch"
  }
];

const creativeLists: string[][] = [
  [
    "Editorial fashion imagery with true fit and movement",
    "Colour-accurate beauty shades on real skin",
    "Room sets for home, with dimensions available",
    "Fabric, stitching and material close-ups"
  ],
  [
    "Gift and registry presentation where it matters",
    "Seasonal collection stories in Spanish",
    "Size and fit graphics customers can trust",
    "Packaging photographed when it is part of the gift"
  ]
];

const journeyLabels = [
  "Browse the department",
  "Compare labels",
  "Choose with confidence",
  "Gift or keep"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Belonging",
    "items": [
      "A label that looks at home on the floor",
      "Price architecture beside incumbents",
      "Events without cheapness"
    ]
  },
  {
    "title": "Confidence",
    "items": [
      "Fit, shade and dimension certainty",
      "Care, ingredients and materials stated",
      "Reviews from shoppers like them"
    ]
  },
  {
    "title": "Service",
    "items": [
      "Fast, elegant delivery or collection",
      "Returns without argument",
      "Meses sin intereses where they help"
    ]
  },
  {
    "title": "Occasions",
    "items": [
      "Registries, weddings and babies",
      "Madres and Navidad gifting",
      "Collections worth returning for"
    ]
  }
];

const campaignTimeline = [
  "Brand case",
  "Catalogue & creative",
  "Service proof",
  "Collection launch",
  "Venta Nocturna",
  "Season review"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Liverpool’s Year",
    "items": [
      "Venta Nocturna events customers plan around",
      "Día de las Madres and wedding season",
      "Buen Fin, Navidad and January rebajas"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Event Manners",
    "items": [
      "Card and instalment benefits foregrounded",
      "Limited, credible offers rather than blanket cuts",
      "Price integrity across your Mexican channels"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Peak Service",
    "items": [
      "Stock depth for event hero lines",
      "Packaging and dispatch staffed for gifting",
      "Spanish care ready for occasion deadlines"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "After the Event",
    "items": [
      "Full-price mix and returns, not revenue alone",
      "Which collections earned more space",
      "Lessons for the next Venta Nocturna"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Brand Verdict",
    "body": "Fit against Liverpool’s floor — or an honest Suburbia conversation."
  },
  {
    "num": "02",
    "title": "Documentation",
    "body": "Mexican paperwork, labelling and marketplace requirements."
  },
  {
    "num": "03",
    "title": "Editorial Build",
    "body": "Catalogue, imagery and Spanish brand voice line by line."
  },
  {
    "num": "04",
    "title": "Service Proof",
    "body": "Dispatch, packaging and returns tested on real orders."
  },
  {
    "num": "05",
    "title": "Event Trading",
    "body": "Venta Nocturna and seasonal occasions layered in."
  },
  {
    "num": "06",
    "title": "Earn More Floor",
    "body": "Collections widened where sell-through justifies it."
  }
];

const fitRows = [
  {
    "goal": "Launch a label at Liverpool",
    "fit": "Brand case, editorial catalogue and service proof."
  },
  {
    "goal": "Cut fashion or beauty returns",
    "fit": "Fit, fabric, shade and ingredient honesty."
  },
  {
    "goal": "Be discovered in the department",
    "fit": "Architecture, attributes and collection placement."
  },
  {
    "goal": "Win a Venta Nocturna",
    "fit": "Hero stock, card moments and event staffing."
  },
  {
    "goal": "Sell registries and gifts",
    "fit": "Mesa de regalos readiness and gift packaging."
  },
  {
    "goal": "Protect full-price sales",
    "fit": "Event discipline instead of permanent markdown."
  },
  {
    "goal": "Raise service to store standard",
    "fit": "Dispatch, returns and Spanish care."
  },
  {
    "goal": "Place the brand in the right fascia",
    "fit": "Liverpool, Fábricas de Francia or Suburbia advice."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-store",
    "title": "Department-Store Manners",
    "body": "Copy, service and promotion in Liverpool’s accent."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest Fascia Advice",
    "body": "We will say when Suburbia fits better than Liverpool."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Editorial Standards",
    "body": "Imagery and Spanish that belong on a premium floor."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "Event Fluency",
    "body": "Venta Nocturna and card behaviour planned, not improvised."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Gifting Intelligence",
    "body": "Registries and occasions built into the range."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Returns Read by Cause",
    "body": "Fit, shade and dimension gaps fixed at source."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Full-Price Reporting",
    "body": "Mix and margin, not just event revenue."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Brand Protection",
    "body": "No discount tactic that cheapens the label."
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
    "name": "Illustrative: fashion label",
    "sub": "Liverpool — womenswear scenario",
    "img": "/images/case-kitchenary.webp",
    "alt": "Red enamel pots on a gas hob in a bright kitchen",
    "gallery": "Fit and editorial rebuild",
    "challenge": "Strong collection photographed flatly, with no measurements, fabric or care detail.",
    "services": "Editorial creative, catalogue and seasonal trading.",
    "strategy": "True-fit imagery, talla guidance, collection drops timed to the department calendar.",
    "result": "The intended direction: a label that looks at home and returns for fit falling away.",
    "metrics": [
      {
        "value": "Fewer",
        "label": "Fit returns"
      },
      {
        "value": "Stronger",
        "label": "Full-price mix"
      },
      {
        "value": "Earlier",
        "label": "Collection drops"
      }
    ]
  },
  {
    "name": "Illustrative: beauty brand",
    "sub": "Liverpool — beauty counter scenario",
    "img": "/images/case-studies-lumen-atelier.webp",
    "alt": "Fashion studio with a clothing rack and styled garments",
    "gallery": "Shade truth and guidance",
    "challenge": "Shades rendered inaccurately, ingredients missing, customers buying safer incumbent labels.",
    "services": "Colour-true creative and product content.",
    "strategy": "Shades on real skin, finish and skin-type guidance, Madres gifting sets.",
    "result": "The intended direction: beauty bought with counter-level confidence online.",
    "metrics": [
      {
        "value": "Clearer",
        "label": "Shades"
      },
      {
        "value": "Higher",
        "label": "Gift baskets"
      },
      {
        "value": "Steadier",
        "label": "Ratings"
      }
    ]
  },
  {
    "name": "Illustrative: home collection",
    "sub": "Liverpool — registry scenario",
    "img": "/images/case-studies-sabaa-beauty.webp",
    "alt": "Skincare oil bottles and a cream jar among dried leaves",
    "gallery": "Mesa de regalos readiness",
    "challenge": "Wedding-worthy home lines invisible to registries and shipped in anonymous packaging.",
    "services": "Architecture, gifting and service.",
    "strategy": "Registry-friendly placement, room sets with dimensions, gift-ready packaging.",
    "result": "The intended direction: occasions and registries carrying the range between events.",
    "metrics": [
      {
        "value": "More",
        "label": "Registry orders"
      },
      {
        "value": "Better",
        "label": "Presentation"
      },
      {
        "value": "Calmer",
        "label": "Peaks"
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
    <div className="liv-card-head">
      <span className="liv-tile liv-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="liv-list-card">
      <div className="liv-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function LiverpoolSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero liv-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Liverpool Seller Management</Pill>
              <h1>Liverpool Seller Management for Brands in Mexico</h1>
              <p className="lead">El Puerto de Liverpool is Mexico’s department-store benchmark: flagship stores from Polanco outward, Fábricas de Francia and Suburbia in the same group, the Liverpool card in affluent wallets, mesas de regalos for weddings and babies, and Venta Nocturna events customers plan their year around. Its marketplace extends that shop floor, it does not replace its standards. Brands that sell on Liverpool are judged beside the labels already in the store — we manage them to that bar.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row liv-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Liverpool audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="liv-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/dub-commerce-mall.webp"
                  alt="Interior of a large multi-level shopping mall"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="liv-hero-stats">
                {heroStats.map((s) => (
                  <div className="liv-hero-stat" key={s.label}>
                    <span className="liv-hero-stat-icon">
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
      <section className="section liv-page">
        <div className="container">
          <div className="liv-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Liverpool shoppers expect a department store, online too</h2>
            <p className="lead">Liverpool customers pay for assortment, service and confidence. A marketplace seller with slow dispatch, thin photography or discount-bazaar copy does not just lose sales; it looks out of place.</p>
          </div>
          <div className="liv-prob-grid">
            {problems.map((pr) => (
              <article className="liv-prob-card" key={pr.title}>
                <span className="liv-tile liv-tile-orange liv-tile-lg">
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
      <section className="section section-soft liv-page">
        <div className="container">
          <div className="liv-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Brand-grade Liverpool marketplace services</h2>
            <p className="lead">Fashion, beauty, home, electronics and gifting, handled as a digital concession inside a premium store rather than as anonymous marketplace listings.</p>
          </div>
          <div className="liv-services-grid">
            {services.map((sv) => (
              <article className="liv-service-card" key={sv.num}>
                <p className="liv-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="liv-closing">Liverpool is the premium leg of a Mexican mix — see <Link href="/platforms/">all platforms we support</Link> for the rest.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft liv-page">
        <div className="container">
          <div className="liv-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Managing a Liverpool concession, digitally</h2>
            <p className="lead">Concession discipline online: immaculate stock data, elegant Spanish, fast dispatch, click-and-collect awareness and returns handled without argument.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="liv-closing">The backbone is our <Link href="/ecommerce-management/">eCommerce management</Link> service, dressed for a department store.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section liv-page">
        <div className="container">
          <div className="liv-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Liverpool catalogue: fashion, beauty and home done properly</h2>
            <p className="lead">Sizes, fabrics, shades, ingredients, dimensions and care — the detail a Liverpool sales associate would give in person, written into every product page.</p>
          </div>
          <div className="liv-ops-grid">
            {catalogCards.map((c) => (
              <article className="liv-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="liv-closing">A beauty listing without shade accuracy or a dress without fabric and fit detail asks Liverpool customers to guess. They will choose a label that does not.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft liv-page">
        <div className="container">
          <div className="liv-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Being discovered among Liverpool’s brands</h2>
            <p className="lead">Shoppers browse brands, departments and events as much as they search. Discovery means sitting correctly in Liverpool’s architecture, not shouting keywords.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="liv-closing">Department-store discovery and Google Mexico are separate crafts; our web method is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  liv-page">
        <div className="container">
          <div className="liv-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Venta Nocturna, Liverpool card and paid visibility</h2>
            <p className="lead">Venta Nocturna, Liverpool-card benefits, meses sin intereses and seasonal sales are the promotional grammar here. Paid visibility should sound like the store, not a clearance warehouse.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="liv-closing">Event media belongs in a considered plan — see <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link>.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft liv-page">
        <div className="container">
          <div className="liv-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Editorial imagery for the Liverpool customer</h2>
            <p className="lead">Editorial, colour-true and generous: the imagery has to carry the fitting room, the beauty counter and the home department at once.</p>
          </div>
          <div className="liv-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="liv-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="liv-bullets-card">
            <div className="liv-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="liv-closing">Editorial photography and Spanish brand content come from our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> team.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section liv-page liv-navy">
        <div className="container">
          <div className="liv-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>From Liverpool browsing to a gift-wrapped basket</h2>
            <p className="lead">Liverpool baskets are often gifts, registry purchases or considered wardrobe and home decisions. Confidence, presentation and delivery certainty close them.</p>
          </div>
          <div className="liv-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="liv-journey-item">
                <h4 className="liv-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right liv-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="liv-conv-grid">
            {conversionCards.map((c) => (
              <article className="liv-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list liv-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="liv-closing liv-closing-navy">Permanent discounting cheapens a label inside Liverpool faster than anywhere else in Mexico. Events should feel like events.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  liv-page">
        <div className="container">
          <div className="liv-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Service levels a premium store will not forgive</h2>
            <p className="lead">A premium retailer protects its name first. Dispatch, packaging, returns and complaint handling are monitored as brand risk, and we monitor them the same way.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section liv-page">
        <div className="container">
          <div className="liv-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Venta Nocturna to Navidad: Liverpool’s calendar</h2>
            <p className="lead">Venta Nocturna several times a year, Día de las Madres, Hot Sale, Buen Fin, Navidad and wedding season underneath. Each asks for different stock and different manners.</p>
          </div>
          <div className="liv-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="liv-timeline-item">
                <h4 className="liv-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right liv-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="liv-ops-grid">
            {campaignCards.map((c) => (
              <article className="liv-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="liv-closing">Venta Nocturna stock and staffing are decided long before the doors stay open late.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft liv-page">
        <div className="container">
          <div className="liv-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Earning and keeping a place at Liverpool</h2>
            <p className="lead">Brand case, catalogue, service proof, then events. Six stages, in the order a department store respects.</p>
          </div>
          <div className="liv-steps-grid">
            {steps.map((st) => (
              <article className="liv-step-card" key={st.num}>
                <p className="liv-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="liv-closing">Brand, service and presentation first; promotion in the store’s own accent afterwards.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section liv-page">
        <div className="container">
          <div className="liv-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Liverpool help by brand objective</h2>
            <p className="lead">Launch a label, rescue conversion, or prepare a Venta Nocturna — the objective decides the work.</p>
          </div>
          <div className="liv-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`liv-compare-row${i % 2 === 1 ? " liv-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft liv-page">
        <div className="container">
          <div className="liv-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why premium brands work with us on Liverpool</h2>
            <p className="lead">We will not run Liverpool like a discount marketplace, and we will tell you if your brand belongs in Suburbia’s world or elsewhere instead.</p>
          </div>
          <div className="liv-why-grid">
            {whyUs.map((w) => (
              <article className="liv-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section liv-page">
        <div className="container">
          <div className="liv-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Liverpool scenarios, not invented case studies</h2>
            <p className="lead">Illustrative scenarios only: typical Liverpool situations and the work they require. No fabricated clients and no precise results claimed.</p>
          </div>
          <div className="liv-case-grid">
            {cases.map((c) => (
              <article className="liv-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="liv-case-sub">{c.sub}</p>
                <Image className="liv-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="liv-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="liv-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="liv-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="liv-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="liv-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="liv-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="liv-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row liv-case-btns">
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
      <section className="section liv-page">
        <div className="container">
          <div className="liv-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Liverpool seller questions, answered plainly</h2>
            <p className="lead">Curation, card benefits and registries raise the questions below. General agency matters are on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section liv-page final-cta-blue liv-cta">
        <div className="container">
          <h2>Would your brand sit comfortably at Liverpool?</h2>
          <p className="lead">If you hope to sell on Liverpool, send the lookbook, Mexican prices and service capability. We will judge the brand the way the store would, and say so honestly.</p>
          <div className="btn-row liv-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Liverpool audit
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

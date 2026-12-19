import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Elektra Seller Management Agency | Mexico Electronics & Home Growth",
  description: "Elektra seller management: sell on Elektra in Mexico — Banco Azteca credit buyers, appliances and electronics listings, delivery and installation.",
  alternates: { canonical: "https://dazzlecommerce.com/elektra-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/elektra-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Elektra Seller Management Agency | Mexico Electronics & Home Growth",
    description: "Elektra seller management: sell on Elektra in Mexico — Banco Azteca credit buyers, appliances and electronics listings, delivery and installation.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Elektra Seller Management Agency | Mexico Electronics & Home Growth",
    description: "Elektra seller management: sell on Elektra in Mexico — Banco Azteca credit buyers, appliances and electronics listings, delivery and installation.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "How to sell on Elektra in Mexico?",
    "a": "Through Elektra’s seller and supplier routes, with Mexican business documentation, category approval and a catalogue that meets its technical and labelling standards. We prepare the file; Elektra decides on acceptance."
  },
  {
    "q": "What are Elektra seller fees?",
    "a": "Commissions and any logistics, service or promotional charges depend on category and agreement, and financed offers change the economics again. We model margin on the actual terms offered rather than quoting invented percentages."
  },
  {
    "q": "Who is eligible to sell on Elektra?",
    "a": "Businesses able to invoice in Mexico, meet NOM and labelling requirements where they apply, and deliver and service products nationwide. Foreign brands typically need a Mexican entity or local partner."
  },
  {
    "q": "How does Banco Azteca credit affect Elektra sellers?",
    "a": "Many customers buy on weekly credit payments through the Grupo Salinas ecosystem, so the payment amount, product reliability and after-sales service matter as much as the sticker price."
  },
  {
    "q": "What categories fit Elektra best?",
    "a": "Televisions, línea blanca, phones, electronics, furniture and moto-adjacent lines — financed, practical products households plan around, with Italika traffic in stores."
  },
  {
    "q": "Who handles installation and garantía on Elektra orders?",
    "a": "It depends on category and agreement, but somebody must, visibly. We make installation terms and service coverage explicit on listings and track cases to closure."
  },
  {
    "q": "When are Elektra’s biggest peaks?",
    "a": "Hot Sale, El Buen Fin, Mother’s Day, Navidad and television demand around major football. Heavy-goods stock for those windows is decided months ahead."
  },
  {
    "q": "Can Elektra sit alongside Coppel and Mercado Libre?",
    "a": "Yes. Elektra’s bank-led, big-ticket customer differs from both, provided weekly-payment offers and cash prices are planned so channels do not contradict each other."
  },
  {
    "q": "Can moto accessories sell through Elektra's Italika traffic?",
    "a": "Helmets, security, covers and rider accessories are a natural adjacency where category rules allow, because Italika brings motorcycle households into Elektra stores and onto its site. Fitment, safety standards and garantia must be explicit; safety equipment sold vaguely is a liability, not a listing."
  },
  {
    "q": "How should Elektra sellers handle air-conditioning season?",
    "a": "Stock, installers and regional demand are planned before the heat arrives, with capacity explained by room size and installation terms on the page. In much of Mexico air conditioning is a financed necessity, and the brand that can deliver and install in the hot week wins the household for years."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-store",
    "value": "Weekly",
    "label": "Credit payments"
  },
  {
    "icon": "fa-solid fa-tv",
    "value": "Big-ticket",
    "label": "Appliances & tech"
  },
  {
    "icon": "fa-solid fa-language",
    "value": "In-store",
    "label": "Banco Azteca network"
  },
  {
    "icon": "fa-solid fa-credit-card",
    "value": "Nationwide",
    "label": "Cities and towns"
  }
];

const heroChecks = [
  "Weekly-payment modelling for Crédito Elektra and Banco Azteca customers, not just sticker-price discounts",
  "Technical Spanish listings: capacity, dimensions, energy use, connections, warranty and installation terms",
  "Heavy-goods delivery, damage and service-network planning across Mexican cities and towns"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "Treating Elektra as a normal marketplace",
    "body": "Ignoring the bank, the weekly payment and the store relationship behind every order."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "Television specs left fuzzy",
    "body": "Panel, resolution, refresh and apps unclear while rivals state them precisely."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Refrigerators that do not fit",
    "body": "Doorway, depth and ventilation dimensions missing until the truck arrives."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "No installation answer",
    "body": "Air conditioning and línea blanca sold with nobody explaining who installs what."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Warranty nobody can claim",
    "body": "Garantía promised online, service centres absent where customers live."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Phones with wrong details",
    "body": "Storage, bands or dual-SIM information copied from another market."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Damage on long routes",
    "body": "Appliance packaging designed for a warehouse, not Mexican roads and handling."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Hot Sale without stock",
    "body": "Late-spring demand advertised against inventory still on the water."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Weekly payment unmoved",
    "body": "Promotions that cut margin and barely change what the family pays."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Italika-adjacent ranges ignored",
    "body": "Helmets, accessories and moto-adjacent lines never merchandised to that traffic."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "TV Azteca promises unmatched online",
    "body": "Offer heard on television, different terms found on the listing."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Unbanked customers patronised",
    "body": "Copy and service that forget who Elektra was built to serve."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Elektra Seller Onboarding",
    "body": "Mexican documentation, category approval and seller setup in sequence.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Technical Catalogue Management",
    "body": "Specifications, dimensions, energy and warranty data verified per model."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Elektra Discovery & Categories",
    "body": "Placement for store-led, television-led and search-led shoppers alike.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Credit-Led Promotion Design",
    "body": "Weekly-payment offers for Hot Sale, Buen Fin and everyday trading.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Heavy-Goods Logistics Coordination",
    "body": "Packaging, delivery, installation and damage reduction."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Specification Creative",
    "body": "Dimension, capacity, connection and installation graphics in Spanish.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Big-Ticket Conversion",
    "body": "Payment clarity, guarantee proof and service-network reassurance.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Performance & Channel Advice",
    "body": "Damage, returns and regional sell-through, plus where Elektra fits next.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Model-Level Research",
    "items": [
      "Rival televisions, appliances and phones compared spec by spec",
      "Weekly payments households accept in each category",
      "Service coverage mapped against where demand lives"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Technical Listing Content",
    "items": [
      "Capacity, dimensions, power and energy consumption",
      "Connections, compatibility and what is in the box",
      "Garantía length, service route and installation terms",
      "Mexican Spanish, with units customers actually use"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Range Structure",
    "items": [
      "Televisions by size and panel as shoppers choose",
      "Línea blanca by capacity and household size",
      "Phones by storage and payment level",
      "Accessories attached: mounts, regulators, cases"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Data Maintenance",
    "items": [
      "Model changes updated before they cause returns",
      "Damage and complaint themes traced to listings",
      "Discontinued models removed, successors linked",
      "Seasonal lines prepared for Hot Sale and Buen Fin"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Stock and dispatch accuracy for heavy, financed goods",
    "Delivery appointments and exceptions chased daily",
    "Installation partners coordinated where the category needs them"
  ],
  [
    "Spanish after-sales that protects the credit relationship",
    "Damage claims and replacements tracked to closure",
    "Warranty cases routed to real service centres"
  ],
  [
    "Campaign stock locked before Hot Sale and Buen Fin",
    "Reporting on damage, returns and kept orders",
    "Weekly fixes ranked by truck journeys saved"
  ]
];

const organicLists: string[][] = [
  [
    "Model numbers and Mexican product terms both covered",
    "Category placement for browsers coming from stores and TV",
    "Filters fed with size, capacity and brand attributes"
  ],
  [
    "First image showing true scale of screens and appliances",
    "Ratings defended through accurate specifications",
    "Weekly payment legible wherever Elektra displays it"
  ],
  [
    "Tournament, Hot Sale and Buen Fin terms refreshed in season",
    "Accessories surfaced beside the machines they fit",
    "Dead models tidied so shoppers land on live stock"
  ]
];

const paidLists: string[][] = [
  [
    "Offers engineered from the weekly payment backwards",
    "Sponsored placements where Elektra offers them, tested by category",
    "Bundles: television and mount, washer and installation"
  ],
  [
    "Hot Sale and Buen Fin separated from everyday credit trading",
    "Television-event demand planned around football calendars",
    "Mother’s Day appliance offers built early"
  ],
  [
    "Margin tested after damage, freight and installation",
    "Spend weighed against Coppel, Mercado Libre and direct",
    "Judged on kept, installed orders — not clicks"
  ]
];

const healthLists: string[][] = [
  [
    "Complaint and rating themes read in Spanish weekly",
    "Listing flags and document requests cleared quickly",
    "Delivery and installation completion tracked"
  ],
  [
    "Damage rate by route, carrier and model",
    "Warranty case ageing watched closely",
    "Stock age before model years turn over"
  ],
  [
    "Mexican labelling, NOM and energy documents current",
    "Football, Hot Sale and holiday calendar awareness",
    "Exceptions owned by named people"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/elc-hero.webp",
    "alt": "A retail display of headphones, audio devices and a speaker",
    "title": "Audio & TV range"
  },
  {
    "img": "/images/elc-acquisition.webp",
    "alt": "A shopper browsing electronics in a brightly lit store",
    "title": "Electronics retail presentation"
  },
  {
    "img": "/images/fur-hero.webp",
    "alt": "A modern living room furnished around a large window",
    "title": "Furniture & living imagery"
  },
  {
    "img": "/images/case-kitchenary.webp",
    "alt": "Red enamel pots on a gas hob in a bright kitchen",
    "title": "Kitchen & appliance range"
  },
  {
    "img": "/images/elc-lifecycle.webp",
    "alt": "Cables, chargers and a mouse packed in an organiser case",
    "title": "Cables & accessories"
  },
  {
    "img": "/images/fur-delivery.webp",
    "alt": "A delivery driver unloading furniture from the back of a truck",
    "title": "Bulky-goods delivery"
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
    "Screen-size graphics against sofas and walls",
    "Refrigerator and washer dimension diagrams",
    "Connection panels and controls photographed clearly",
    "Capacity shown with real family shopping and laundry"
  ],
  [
    "Installation steps for air conditioning and línea blanca",
    "Phone detail: cameras, ports, in-the-box contents",
    "Moto accessory fitment imagery where relevant",
    "Spanish text on graphics, never English leftovers"
  ]
];

const journeyLabels = [
  "See the offer",
  "Check weekly payment",
  "Confirm installation",
  "Delivered home"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "The Payment",
    "items": [
      "Weekly amount a household can sustain",
      "Term and total explained honestly",
      "Bundles that finance sensibly"
    ]
  },
  {
    "title": "The Product",
    "items": [
      "Exact model, exact specifications",
      "New, guaranteed and serviceable",
      "Dimensions that fit the home"
    ]
  },
  {
    "title": "The Arrival",
    "items": [
      "Delivery window customers can plan around",
      "Installation answered before checkout",
      "Packaging that survives the route"
    ]
  },
  {
    "title": "The Relationship",
    "items": [
      "Weekly store visits reinforcing trust",
      "Service that honours the garantía",
      "Next appliance bought in the same place"
    ]
  }
];

const campaignTimeline = [
  "Documents",
  "Technical catalogue",
  "Logistics proof",
  "Launch",
  "Hot Sale / Buen Fin",
  "Service review"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Elektra’s Demand Calendar",
    "items": [
      "Hot Sale in late spring",
      "Mother’s Day appliances and phones",
      "Buen Fin and Navidad big-ticket volume"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Financed Mechanics",
    "items": [
      "Weekly-payment offers modelled first",
      "Bundle and installation incentives",
      "Price integrity across Mexican channels"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Event Operations",
    "items": [
      "Trucks, installers and service ready for volume",
      "Regional stock beyond the largest metros",
      "Spanish care staffed for delivery questions"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "After the Event",
    "items": [
      "Kept and installed orders, damage included",
      "Which payments households accepted",
      "Model lessons for the next peak"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Payment Test",
    "body": "Prices converted to weekly payments and judged against Elektra categories."
  },
  {
    "num": "02",
    "title": "Paperwork & Service Map",
    "body": "Mexican documents plus warranty and installation coverage."
  },
  {
    "num": "03",
    "title": "Technical Build",
    "body": "Specifications, dimensions and Spanish graphics per model."
  },
  {
    "num": "04",
    "title": "Logistics Proof",
    "body": "Packaging and delivery tested on real routes."
  },
  {
    "num": "05",
    "title": "Peak Trading",
    "body": "Hot Sale, Buen Fin and football demand stocked early."
  },
  {
    "num": "06",
    "title": "Widen Carefully",
    "body": "Categories and regions added where service can follow."
  }
];

const fitRows = [
  {
    "goal": "Start selling appliances or tech",
    "fit": "Documentation, technical catalogue and logistics proof."
  },
  {
    "goal": "Cut damaged deliveries",
    "fit": "Packaging, route analysis and dimension accuracy."
  },
  {
    "goal": "Make credit offers convert",
    "fit": "Weekly-payment engineering and bundle design."
  },
  {
    "goal": "Win Hot Sale or Buen Fin",
    "fit": "Stock, trucks and installers planned months ahead."
  },
  {
    "goal": "Sell televisions in tournament years",
    "fit": "Size ladder, mounts and football-timed stock."
  },
  {
    "goal": "Fix warranty complaints",
    "fit": "Service-network clarity and case tracking."
  },
  {
    "goal": "Reach underbanked Mexico",
    "fit": "Respectful Spanish content and nationwide delivery."
  },
  {
    "goal": "Balance Elektra with other channels",
    "fit": "Prices and financed offers kept coherent."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-store",
    "title": "Bank-Aware Retail",
    "body": "We remember a Banco Azteca relationship sits behind the order."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Weekly-Payment Fluency",
    "body": "Offers built from the payment, not the discount headline."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Technical Accuracy",
    "body": "Model-level specifications verified, never copied between markets."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "Heavy-Goods Realism",
    "body": "Trucks, doorways, installation and damage in every plan."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Service Before Scale",
    "body": "No region widened faster than garantía coverage."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Spanish After-Sales",
    "body": "Customers answered in their language, quickly."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Kept-Order Economics",
    "body": "Damage, freight and installation inside the result."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Respect for the Customer",
    "body": "Elektra shoppers treated as households, not a segment label."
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
    "name": "Illustrative: television brand",
    "sub": "Elektra — screens scenario",
    "img": "/images/elc-acquisition-2.webp",
    "alt": "Wireless headphones beside a closed laptop and phone",
    "gallery": "Size ladder and spec rebuild",
    "challenge": "Panels listed with fuzzy resolution and app detail, mounts never attached, tournament demand unplanned.",
    "services": "Technical catalogue, bundles and peak stock.",
    "strategy": "Exact specifications, screen-scale graphics, mount bundles and football-timed inventory.",
    "result": "The intended direction: televisions chosen confidently and delivered before the matches.",
    "metrics": [
      {
        "value": "Clearer",
        "label": "Specifications"
      },
      {
        "value": "Larger",
        "label": "Baskets"
      },
      {
        "value": "Earlier",
        "label": "Peak stock"
      }
    ]
  },
  {
    "name": "Illustrative: línea blanca maker",
    "sub": "Elektra — appliances scenario",
    "img": "/images/lon-case-kitchenary.webp",
    "alt": "A bright kitchen with red cookware on a gas hob and open shelves",
    "gallery": "Dimensions and installation fix",
    "challenge": "Refrigerators returned for doorway fit and washers sold with no installation answer.",
    "services": "Listing data, logistics and service mapping.",
    "strategy": "Dimension diagrams, installation terms on the page, packaging upgraded by route.",
    "result": "The intended direction: fewer failed deliveries and warranty complaints.",
    "metrics": [
      {
        "value": "Fewer",
        "label": "Failed deliveries"
      },
      {
        "value": "Lower",
        "label": "Damage"
      },
      {
        "value": "Stronger",
        "label": "Trust"
      }
    ]
  },
  {
    "name": "Illustrative: phone accessories range",
    "sub": "Elektra — mobile scenario",
    "img": "/images/fur-merchandising.webp",
    "alt": "A styled living room with a white sofa and armchairs",
    "gallery": "Compatibility and payment bundles",
    "challenge": "Cases and chargers listed without model fit, invisible beside the phones they belonged with.",
    "services": "Catalogue structure and promotion.",
    "strategy": "Model-level compatibility, bundles financed with handsets, Spanish graphics.",
    "result": "The intended direction: accessories riding the phone sale instead of trailing it.",
    "metrics": [
      {
        "value": "Higher",
        "label": "Attachment"
      },
      {
        "value": "Fewer",
        "label": "Wrong-fit returns"
      },
      {
        "value": "Steadier",
        "label": "Margin"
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
    <div className="ele-card-head">
      <span className="ele-tile ele-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="ele-list-card">
      <div className="ele-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function ElektraSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero ele-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Elektra Seller Management</Pill>
              <h1>Elektra Seller Management for Brands in Mexico</h1>
              <p className="lead">Elektra belongs to Grupo Salinas, and that explains everything: Banco Azteca branches inside the stores, TV Azteca advertising the offers, Italika motorcycles by the door, and millions of Mexican customers — many of them outside traditional banking — buying televisions, refrigerators, phones and furniture on weekly credit payments. To sell on Elektra is to sell a financed appliance to a household that will visit that store every week. We manage brands with that reality in the foreground.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row ele-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Elektra audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="ele-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/uk-ind-electronics.webp"
                  alt="Headphones and round speakers arranged on slatted wooden shelving"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="ele-hero-stats">
                {heroStats.map((s) => (
                  <div className="ele-hero-stat" key={s.label}>
                    <span className="ele-hero-stat-icon">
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
      <section className="section ele-page">
        <div className="container">
          <div className="ele-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Elektra is a bank with a shop attached — act accordingly</h2>
            <p className="lead">Elektra customers commit to a payment schedule, so a vague specification or a failed delivery is not a minor eCommerce hiccup. It is a family paying weekly for something that disappointed them.</p>
          </div>
          <div className="ele-prob-grid">
            {problems.map((pr) => (
              <article className="ele-prob-card" key={pr.title}>
                <span className="ele-tile ele-tile-orange ele-tile-lg">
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
      <section className="section section-soft ele-page">
        <div className="container">
          <div className="ele-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Elektra work: big tickets, weekly payments</h2>
            <p className="lead">Appliances, electronics, phones, motorcycles and home goods dominate, so our services are weighted toward specification accuracy, installation and after-sales rather than fashion merchandising.</p>
          </div>
          <div className="ele-services-grid">
            {services.map((sv) => (
              <article className="ele-service-card" key={sv.num}>
                <p className="ele-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="ele-closing">Elektra usually complements rather than replaces other Mexican routes — see <Link href="/platforms/">all platforms we support</Link>.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft ele-page">
        <div className="container">
          <div className="ele-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Day-to-day Elektra seller operations</h2>
            <p className="lead">Seller operations here mean heavy, fragile, financed products arriving intact in cities and towns across Mexico — and somebody answering in Spanish when they do not.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="ele-closing">The operating backbone is our <Link href="/ecommerce-management/">eCommerce management</Link> service, hardened for heavy goods.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section ele-page">
        <div className="container">
          <div className="ele-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Elektra listings for televisions, refrigerators and phones</h2>
            <p className="lead">A television listing must settle screen size, resolution and apps; a refrigerator, capacity and whether it fits the doorway; a phone, bands, storage and warranty. Elektra content is technical content.</p>
          </div>
          <div className="ele-ops-grid">
            {catalogCards.map((c) => (
              <article className="ele-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="ele-closing">One wrong dimension on a refrigerator listing can cost a truck journey, a return and a credit customer’s trust.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft ele-page">
        <div className="container">
          <div className="ele-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>How Elektra shoppers actually find products</h2>
            <p className="lead">Shoppers arrive from television offers, store visits and category browsing as much as from search boxes. We make sure the online listing matches the promise they already heard.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="ele-closing">Elektra discovery and Google Mexico are different jobs; our web approach lives on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  ele-page">
        <div className="container">
          <div className="ele-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Crédito Elektra, Hot Sale and promotional spend</h2>
            <p className="lead">Crédito Elektra and Banco Azteca financing do the heavy lifting in promotion. Discounts, Hot Sale and Buen Fin mechanics only work when the weekly payment moves enough to notice.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="ele-closing">Financed offers still need media discipline — see <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link>.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft ele-page">
        <div className="container">
          <div className="ele-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Showing size, power and installation on Elektra</h2>
            <p className="lead">Nobody should guess whether a washing machine fits a laundry patio. Dimensions, connections, capacity and installation imagery prevent the most expensive returns in Mexican retail.</p>
          </div>
          <div className="ele-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="ele-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="ele-bullets-card">
            <div className="ele-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="ele-closing">Dimension graphics and installation visuals come from our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> team.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section ele-page ele-navy">
        <div className="container">
          <div className="ele-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Why Elektra baskets stall, and how we unstall them</h2>
            <p className="lead">Elektra conversion turns on three anxieties: the weekly payment, whether the product is genuinely new and guaranteed, and who installs or services it. We answer all three on the listing.</p>
          </div>
          <div className="ele-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="ele-journey-item">
                <h4 className="ele-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right ele-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="ele-conv-grid">
            {conversionCards.map((c) => (
              <article className="ele-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list ele-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="ele-closing ele-closing-navy">A deeper discount that leaves the weekly payment almost unchanged persuades nobody. Engineer the payment.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  ele-page">
        <div className="container">
          <div className="ele-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Delivery, installation and service after the sale</h2>
            <p className="lead">A bank notices default and complaint patterns. Seller performance at Elektra is read through delivery, installation and service outcomes, so we monitor them like credit risk.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section ele-page">
        <div className="container">
          <div className="ele-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Elektra peaks: Hot Sale, Buen Fin, World Cup televisions</h2>
            <p className="lead">Hot Sale in late spring, El Buen Fin in November, Mother’s Day appliances, and television demand whenever Mexico plays. Big-ticket stock cannot be improvised for any of them.</p>
          </div>
          <div className="ele-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="ele-timeline-item">
                <h4 className="ele-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right ele-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="ele-ops-grid">
            {campaignCards.map((c) => (
              <article className="ele-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="ele-closing">Television stock for a tournament summer is decided long before the first match. Elektra peaks reward early freight.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft ele-page">
        <div className="container">
          <div className="ele-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Launching on Elektra without the usual stalls</h2>
            <p className="lead">Documentation, technical catalogue, logistics proof, then promotion. Six stages sequenced for financed goods.</p>
          </div>
          <div className="ele-steps-grid">
            {steps.map((st) => (
              <article className="ele-step-card" key={st.num}>
                <p className="ele-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="ele-closing">Specification, service network and delivery proof first. Promotion amplifies whatever is already true.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section ele-page">
        <div className="container">
          <div className="ele-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Elektra support by commercial objective</h2>
            <p className="lead">Entry, fewer damaged deliveries, or a Hot Sale that actually converts — pick the objective and the work follows.</p>
          </div>
          <div className="ele-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`ele-compare-row${i % 2 === 1 ? " ele-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft ele-page">
        <div className="container">
          <div className="ele-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>What we understand about Grupo Salinas retail</h2>
            <p className="lead">Grupo Salinas built Elektra for customers other retailers and banks overlooked. We treat that customer with respect and price, write and deliver accordingly.</p>
          </div>
          <div className="ele-why-grid">
            {whyUs.map((w) => (
              <article className="ele-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section ele-page">
        <div className="container">
          <div className="ele-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Elektra scenarios, labelled as scenarios</h2>
            <p className="lead">Illustrative scenarios, not client results: typical Elektra problems, the intervention each needs, and what improvement should look like. No invented statistics.</p>
          </div>
          <div className="ele-case-grid">
            {cases.map((c) => (
              <article className="ele-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="ele-case-sub">{c.sub}</p>
                <Image className="ele-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="ele-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="ele-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="ele-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="ele-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="ele-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="ele-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="ele-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row ele-case-btns">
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
      <section className="section ele-page">
        <div className="container">
          <div className="ele-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Elektra questions from appliance and electronics brands</h2>
            <p className="lead">Banco Azteca credit, installation and eligibility raise specific questions. General ones sit on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section ele-page final-cta-blue ele-cta">
        <div className="container">
          <h2>Put your big-ticket range in front of Elektra buyers</h2>
          <p className="lead">Want to sell on Elektra? Send the range, Mexican prices and service network you have. We will test the weekly payment, the delivery map and the warranty story before onboarding begins.</p>
          <div className="btn-row ele-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Elektra audit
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

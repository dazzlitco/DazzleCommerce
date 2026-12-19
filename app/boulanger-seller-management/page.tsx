import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Boulanger Seller Management Agency | France Appliance & Electronics Growth",
  description: "Boulanger seller management in France: sell on Boulanger — marketplace onboarding, French appliance listings, energy labels and soldes trading.",
  alternates: { canonical: "https://dazzlecommerce.com/boulanger-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/boulanger-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Boulanger Seller Management Agency | France Appliance & Electronics Growth",
    description: "Boulanger seller management in France: sell on Boulanger — marketplace onboarding, French appliance listings, energy labels and soldes trading.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Boulanger Seller Management Agency | France Appliance & Electronics Growth",
    description: "Boulanger seller management in France: sell on Boulanger — marketplace onboarding, French appliance listings, energy labels and soldes trading.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "How to sell on Boulanger in France?",
    "a": "Through its marketplace and supplier routes, subject to category fit, French business and tax requirements and complete product compliance. We prepare the dossier and catalogue; Boulanger decides on acceptance."
  },
  {
    "q": "What are Boulanger seller fees?",
    "a": "Commissions and any logistics or promotional charges vary by category and agreement, with éco-participation and service costs on top for appliances. We model margin on actual offered terms, never invented rates."
  },
  {
    "q": "Who is eligible to sell on Boulanger?",
    "a": "Businesses that can trade and invoice properly for France, meet labelling and safety rules, and deliver and service products reliably. Heavy appliances also need credible installation and reprise answers."
  },
  {
    "q": "Why do energy labels and the indice de réparabilité matter so much?",
    "a": "They are mandatory or expected information in France and real comparison tools for shoppers. Missing or wrong data can block listings and certainly loses trust."
  },
  {
    "q": "How do French soldes rules affect Boulanger sellers?",
    "a": "Sale periods and reference prices are legally framed, so discounts must be built lawfully and in advance. French Days and Black Friday sit alongside, with their own mechanics."
  },
  {
    "q": "Who installs appliances and removes the old one?",
    "a": "It depends on category and agreement, but customers expect livraison, installation and reprise to be answered on the listing. We make the route explicit and track outcomes."
  },
  {
    "q": "What sells best at Boulanger?",
    "a": "Électroménager, televisions, computing, phones, small appliances and the services and accessories around them — considered purchases where advice beats impulse."
  },
  {
    "q": "Can Boulanger sit beside Amazon.fr and Cdiscount?",
    "a": "Yes. Boulanger is the specialist, service-led expression of the range, provided prices and soldes discipline stay coherent across channels."
  },
  {
    "q": "What about rental, reconditioned and second-life lines at Boulanger?",
    "a": "Boulanger has leaned into services, repair, rental and reconditioned products alongside new ranges, reflecting French durability expectations. If your brand can support parts, refurbishment or long guarantees, that story belongs in the range case, with condition and warranty stated without ambiguity."
  },
  {
    "q": "How important is retrait en magasin on Boulanger.fr?",
    "a": "Important for multimedia and small appliances especially. French shoppers check store availability before travelling, so stock data, collection times and store-level accuracy are conversion work, not logistics footnotes."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-store",
    "value": "Specialist",
    "label": "Électroménager & multimédia"
  },
  {
    "icon": "fa-solid fa-bolt",
    "value": "Advice",
    "label": "In store and online"
  },
  {
    "icon": "fa-solid fa-chart-line",
    "value": "Services",
    "label": "Installation & reprise"
  },
  {
    "icon": "fa-solid fa-star",
    "value": "Regulated",
    "label": "Labels & repairability"
  }
];

const heroChecks = [
  "French product sheets with classe énergétique, indice de réparabilité, capacity, noise and dimensions complete",
  "Delivery, installation, reprise of the old appliance and guarantee answers on every heavy line",
  "Soldes, French Days and Black Friday planned inside French promotional rules, éco-participation included"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "Energy label missing or outdated",
    "body": "Appliances blocked or distrusted because mandatory information is wrong."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "Repairability index ignored",
    "body": "French shoppers compare indice de réparabilité; blank fields lose the argument."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Dimensions in the wrong spirit",
    "body": "Depth, door swing and staircase access never considered until delivery day."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "No installation or reprise answer",
    "body": "Customers unsure who connects the machine and removes the old one."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "English leftovers in French sheets",
    "body": "Programme names, units and warnings copied from another market."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Noise and capacity buried",
    "body": "The two facts apartment dwellers filter by, hidden in prose."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Soldes rules treated casually",
    "body": "Reference prices and sale periods handled as if France had no law."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Television specs without usage",
    "body": "Panel and refresh stated, gaming, sport and room size never advised."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Student rentrée missed",
    "body": "Laptops, small appliances and first-flat lines arriving after September."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Spare parts silence",
    "body": "No parts availability story in a country that legislates for repair."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "Reconditioned lines confused with new",
    "body": "Condition and guarantee unclear beside Boulanger’s own offers."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Retrait en magasin forgotten",
    "body": "Availability written only for home delivery shoppers."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Boulanger Marketplace Onboarding",
    "body": "French business, tax and category requirements handled in order.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Technical French Catalogue",
    "body": "Energy, repairability, capacity, noise and dimension data verified."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Boulanger Filters & Discovery",
    "body": "Attributes and categories matched to how France shops appliances.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Lawful Promotion Design",
    "body": "Soldes, French Days and Black Friday inside French rules.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Installation & Reprise Coordination",
    "body": "Heavy delivery, connection and old-appliance removal."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Advice-Grade Creative",
    "body": "Scale, interior, controls and connection imagery in French.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Considered-Purchase Conversion",
    "body": "Ten-year confidence: guarantee, parts and repairability.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "French Channel Analytics",
    "body": "Sell-through by season and service outcome, plus next steps.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Specialist Research",
    "items": [
      "Rival machines compared on capacity, noise and energy",
      "French household sizes and apartment constraints",
      "Price points after éco-participation"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Fiches Produits in French",
    "items": [
      "Classe énergétique and indice de réparabilité displayed",
      "Dimensions, weight, programmes and consumption",
      "Guarantee, spare parts and installation terms",
      "Manufacturer documentation matched exactly"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Architecture",
    "items": [
      "Filters fed: width, capacity, energy, brand",
      "New, reconditioned and rental-adjacent lines kept clear",
      "Accessories attached: hoses, mounts, filters",
      "Student and first-flat groupings for la rentrée"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Compliance Care",
    "items": [
      "Label and regulation changes applied promptly",
      "Model successors linked, dead models retired",
      "Returns traced to dimension or advice gaps",
      "Seasonal sheets refreshed before each peak"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Stock and delivery slots accurate for heavy goods",
    "Installation and reprise partners coordinated",
    "Retrait en magasin expectations kept honest"
  ],
  [
    "French customer care for delivery and guarantee questions",
    "Damage and failed-installation cases tracked",
    "Spare-parts and repair routes signposted"
  ],
  [
    "Soldes and rentrée calendars on one operating page",
    "Reporting on kept, installed orders",
    "Weekly fixes ranked by staircase failures avoided"
  ]
];

const organicLists: string[][] = [
  [
    "French product terms and model references both covered",
    "Every filterable attribute completed, because filters are search",
    "Energy and repairability data present where shoppers compare"
  ],
  [
    "First image showing true scale in a French home",
    "Ratings protected by accurate noise and capacity claims",
    "Rentrée, heating and cooling terms in season"
  ],
  [
    "Accessories surfaced beside the machines they fit",
    "Reconditioned condition stated without ambiguity",
    "Discontinued models tidied so advice stays current"
  ]
];

const paidLists: string[][] = [
  [
    "Soldes offers built on lawful reference prices",
    "French Days and Black Friday mechanics separated by intent",
    "Bundles with installation, reprise and extended guarantee"
  ],
  [
    "Student and first-flat campaigns before la rentrée",
    "Television demand around sport and Black Friday",
    "Energy-saving angles where the label earns them"
  ],
  [
    "Margin tested after delivery, installation and éco-participation",
    "Spend weighed across French specialist and generalist channels",
    "Judged on installed orders, not clicks"
  ]
];

const healthLists: string[][] = [
  [
    "Reviews read for noise, reliability and service themes",
    "Compliance flags and label requests cleared fast",
    "Delivery, installation and reprise completion tracked"
  ],
  [
    "Damage by carrier, region and model",
    "Guarantee and repair case ageing watched",
    "Stock age before model years and labels change"
  ],
  [
    "French regulatory changes monitored continuously",
    "Soldes, rentrée and weather calendar awareness",
    "Exceptions with named owners"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/case-kitchenary.webp",
    "alt": "Red cookware on a hob in a bright kitchen",
    "title": "Kitchen appliances"
  },
  {
    "img": "/images/elc-specification.webp",
    "alt": "A smartphone, mouse and stylus on a desk beside a keyboard",
    "title": "Computing & phones"
  },
  {
    "img": "/images/uk-ind-electronics.webp",
    "alt": "Headphones and round speakers arranged on slatted wooden shelving",
    "title": "Audio & TV accessories"
  },
  {
    "img": "/images/fur-insight-retention.webp",
    "alt": "A living room with an orange sofa and a wall-mounted TV",
    "title": "Home entertainment"
  },
  {
    "img": "/images/elc-acquisition-2.webp",
    "alt": "Wireless headphones beside a closed laptop and phone",
    "title": "Audio range presentation"
  },
  {
    "img": "/images/lon-case-vac.webp",
    "alt": "Black over-ear headphones against a yellow background",
    "title": "Headphone hero imagery"
  },
  {
    "img": "/images/uk-journey-deliver.webp",
    "alt": "A courier handing a parcel to a customer beside a delivery van",
    "title": "Delivery service"
  },
  {
    "img": "/images/fur-delivery.webp",
    "alt": "A delivery truck being unloaded outside a stone building",
    "title": "Large-appliance logistics"
  }
];

const creativeLists: string[][] = [
  [
    "Machines at scale in French kitchens and laundry rooms",
    "Interior, drum, shelf and control-panel detail",
    "Dimension and door-swing diagrams",
    "Connection and installation photography"
  ],
  [
    "Television size against sofas and room distances",
    "Noise, capacity and energy graphics in French",
    "Student first-flat sets where relevant",
    "Reconditioned condition shown honestly"
  ]
];

const journeyLabels = [
  "Filter by need",
  "Compare labels",
  "Book delivery",
  "Installed at home"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "The Right Machine",
    "items": [
      "Capacity and dimensions for the household",
      "Noise and energy for apartment life",
      "Programmes people will actually use"
    ]
  },
  {
    "title": "Ten-Year Confidence",
    "items": [
      "Repairability index and spare parts",
      "Guarantee explained in French",
      "Brand service network visible"
    ]
  },
  {
    "title": "Arrival Without Drama",
    "items": [
      "Delivery slot, staircase and installation",
      "Old appliance taken away",
      "Packaging and connection handled"
    ]
  },
  {
    "title": "Living With It",
    "items": [
      "Filters, accessories and care products",
      "Repair rather than replacement",
      "Next appliance bought with advice"
    ]
  }
];

const campaignTimeline = [
  "Compliance",
  "French catalogue",
  "Logistics proof",
  "Launch",
  "Rentrée / soldes",
  "Service review"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "The French Specialist Year",
    "items": [
      "La rentrée: laptops and first flats",
      "Black Friday televisions and multimedia",
      "January and summer soldes, lawfully run"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotional Rules",
    "items": [
      "Reference prices and sale periods respected",
      "Éco-participation clear in every price",
      "Installation and reprise bundles over blunt cuts"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Peak Operations",
    "items": [
      "Two-person delivery and installers booked for volume",
      "Regional stock, north to south",
      "French care staffed for delivery questions"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "After the Peak",
    "items": [
      "Installed orders once returns settle",
      "Which labels and indices shoppers chose",
      "Range lessons for the next season"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Compliance Audit",
    "body": "Labels, repairability, documents and French obligations checked."
  },
  {
    "num": "02",
    "title": "Seller Setup",
    "body": "Business, tax and marketplace requirements assembled."
  },
  {
    "num": "03",
    "title": "Advice-Grade Build",
    "body": "Fiches produits, diagrams and French creative per model."
  },
  {
    "num": "04",
    "title": "Logistics Proof",
    "body": "Delivery, installation and reprise tested for real."
  },
  {
    "num": "05",
    "title": "Seasonal Trading",
    "body": "Rentrée, Black Friday and soldes layered in."
  },
  {
    "num": "06",
    "title": "Widen the Range",
    "body": "Categories added where service can follow."
  }
];

const fitRows = [
  {
    "goal": "Enter the Boulanger marketplace",
    "fit": "French compliance, catalogue and logistics proof."
  },
  {
    "goal": "Fix blocked appliance listings",
    "fit": "Energy labels, repairability and attribute completion."
  },
  {
    "goal": "Be found in the filters",
    "fit": "Capacity, width, noise and energy data."
  },
  {
    "goal": "Run lawful soldes",
    "fit": "Reference prices, stock and French rules."
  },
  {
    "goal": "Win la rentrée",
    "fit": "Student and first-flat ranges stocked in summer."
  },
  {
    "goal": "Cut failed deliveries",
    "fit": "Dimensions, staircase checks and installation clarity."
  },
  {
    "goal": "Sell repairability",
    "fit": "Index, spare parts and guarantee storytelling."
  },
  {
    "goal": "Balance French channels",
    "fit": "Specialist and generalist prices kept coherent."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-store",
    "title": "Specialist Respect",
    "body": "Boulanger managed as an adviser, not a bazaar."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "French Compliance Fluency",
    "body": "Labels, indices, éco-participation and soldes law in the plan."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Advice-Grade Content",
    "body": "Product sheets that answer a vendeur’s questions."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "Heavy-Goods Realism",
    "body": "Staircases, installation and reprise considered early."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Repair Culture Understood",
    "body": "Spare parts and longevity sold as virtues."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Seasonal French Timing",
    "body": "Rentrée and soldes prepared, not chased."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Installed-Order Reporting",
    "body": "Delivery and service outcomes included."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Honest Range Advice",
    "body": "Lines that cannot be serviced are flagged first."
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
    "name": "Illustrative: laundry brand",
    "sub": "Boulanger — washing machines scenario",
    "img": "/images/elc-insight-seo.webp",
    "alt": "A desk with a monitor, keyboard and headphones under pink light",
    "gallery": "Labels and filter rebuild",
    "challenge": "Capable machines invisible in filters, energy and repairability data incomplete, noise buried.",
    "services": "Compliance, technical catalogue and creative.",
    "strategy": "Complete French fiches, dimension diagrams and installation-plus-reprise bundles.",
    "result": "The intended direction: machines found, compared fairly and installed without drama.",
    "metrics": [
      {
        "value": "Complete",
        "label": "Labels"
      },
      {
        "value": "Fewer",
        "label": "Failed deliveries"
      },
      {
        "value": "Stronger",
        "label": "Filter visibility"
      }
    ]
  },
  {
    "name": "Illustrative: television range",
    "sub": "Boulanger — multimédia scenario",
    "img": "/images/uk-case-kitchenary.webp",
    "alt": "Red cookware on a hob in a bright kitchen with wooden shelves",
    "gallery": "Room-size advice and Black Friday",
    "challenge": "Panels sold on inches alone, no gaming or sport guidance, mounts unattached.",
    "services": "Advice content, bundles and peak stock.",
    "strategy": "Viewing-distance graphics, usage-led French copy and mount bundles before Black Friday.",
    "result": "The intended direction: right-sized televisions and larger, calmer baskets.",
    "metrics": [
      {
        "value": "Clearer",
        "label": "Advice"
      },
      {
        "value": "Larger",
        "label": "Baskets"
      },
      {
        "value": "Fewer",
        "label": "Size returns"
      }
    ]
  },
  {
    "name": "Illustrative: small-appliance maker",
    "sub": "Boulanger — rentrée scenario",
    "img": "/images/lon-case-kitchenary.webp",
    "alt": "A bright kitchen with red cookware on a gas hob",
    "gallery": "First-flat range",
    "challenge": "Kettles, coffee and cooking lines never grouped for students or stocked for September.",
    "services": "Seasonal range, creative and operations.",
    "strategy": "First-flat sets, rentrée timing and retrait-aware availability.",
    "result": "The intended direction: September met ready instead of apologised for.",
    "metrics": [
      {
        "value": "Earlier",
        "label": "Rentrée readiness"
      },
      {
        "value": "Better",
        "label": "Sets"
      },
      {
        "value": "Steadier",
        "label": "Availability"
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
    <div className="blg-card-head">
      <span className="blg-tile blg-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="blg-list-card">
      <div className="blg-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function BoulangerSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero blg-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Boulanger Seller Management</Pill>
              <h1>Boulanger Seller Management for Appliance Brands in France</h1>
              <p className="lead">Boulanger grew out of the north of France, within the Mulliez family orbit that also produced Auchan, Decathlon and Leroy Merlin, and it still behaves like a specialist: électroménager and multimédia sold with advice, installation, reprise of the old machine, repair, rental and reconditioned lines alongside new ones. Shoppers come to choose a washing machine or television properly, not to gamble on a listing. If you sell on Boulanger, your French product sheet must advise as well as an in-store vendeur — that is the standard we work to.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row blg-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Boulanger audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="blg-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/elc-hero.webp"
                  alt="A retail display of headphones, audio devices and speakers on shelves"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="blg-hero-stats">
                {heroStats.map((s) => (
                  <div className="blg-hero-stat" key={s.label}>
                    <span className="blg-hero-stat-icon">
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
      <section className="section blg-page">
        <div className="container">
          <div className="blg-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>What French appliance brands get wrong at Boulanger</h2>
            <p className="lead">French appliance buying is regulated, considered and service-heavy. Missing energy labels, vague dimensions or no installation answer do not merely hurt conversion; they can keep a product off the site.</p>
          </div>
          <div className="blg-prob-grid">
            {problems.map((pr) => (
              <article className="blg-prob-card" key={pr.title}>
                <span className="blg-tile blg-tile-orange blg-tile-lg">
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
      <section className="section section-soft blg-page">
        <div className="container">
          <div className="blg-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Boulanger marketplace services, advice included</h2>
            <p className="lead">Marketplace onboarding, technical French content, compliance, seasonal trading and after-sales coordination for appliances, multimedia and the home.</p>
          </div>
          <div className="blg-services-grid">
            {services.map((sv) => (
              <article className="blg-service-card" key={sv.num}>
                <p className="blg-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="blg-closing">Boulanger is the specialist leg of a French mix — see <Link href="/platforms/">all platforms we support</Link> for the generalists.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft blg-page">
        <div className="container">
          <div className="blg-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Running a Boulanger seller account properly</h2>
            <p className="lead">A Boulanger order may involve a two-person delivery, installation, removal of the old appliance and a guarantee conversation. Operations are planned around the staircase, not just the warehouse.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="blg-closing">The backbone is our <Link href="/ecommerce-management/">eCommerce management</Link> service, adapted to heavy French goods.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section blg-page">
        <div className="container">
          <div className="blg-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>French product sheets Boulanger advisers would approve</h2>
            <p className="lead">Capacité, niveau sonore, classe énergétique, indice de réparabilité, dimensions and programme detail — complete, in French, and consistent with the manufacturer’s own documentation.</p>
          </div>
          <div className="blg-ops-grid">
            {catalogCards.map((c) => (
              <article className="blg-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="blg-closing">A washing machine without noise level, capacity or energy class cannot be filtered, advised on or confidently bought.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft blg-page">
        <div className="container">
          <div className="blg-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Discovery on Boulanger.fr: filters, labels, advice</h2>
            <p className="lead">Boulanger.fr shoppers filter hard: capacity, width, energy class, brand, price and availability for retrait en magasin. Complete attributes are visibility.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="blg-closing">Boulanger.fr filters and Google France reward different work; our web method is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  blg-page">
        <div className="container">
          <div className="blg-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Soldes, French Days and Boulanger promotions</h2>
            <p className="lead">Soldes are legally framed in France, French Days and Black Friday add their own peaks, and éco-participation sits in the price. Promotion needs French rules in the room.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="blg-closing">Soldes and French Days media belong in a lawful plan — see <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link>.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft blg-page">
        <div className="container">
          <div className="blg-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Photography for kitchens, laundry and living rooms</h2>
            <p className="lead">Show the machine in a French kitchen or laundry room, at scale, with controls, interior and connections visible. Glamour matters less than certainty.</p>
          </div>
          <div className="blg-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="blg-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="blg-bullets-card">
            <div className="blg-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="blg-closing">Dimension diagrams and French graphics come from our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> team.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section blg-page blg-navy">
        <div className="container">
          <div className="blg-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Helping a Boulanger shopper choose once, well</h2>
            <p className="lead">The Boulanger customer wants the right appliance for ten years, delivered, installed and repairable. We optimise for that confidence rather than impulse.</p>
          </div>
          <div className="blg-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="blg-journey-item">
                <h4 className="blg-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right blg-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="blg-conv-grid">
            {conversionCards.map((c) => (
              <article className="blg-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list blg-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="blg-closing blg-closing-navy">French shoppers keep appliances for years. Repairability and spare parts outsell a slightly deeper discount.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  blg-page">
        <div className="container">
          <div className="blg-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Energy labels, repairability and seller health</h2>
            <p className="lead">Energy and repairability information, delivery performance, installation outcomes and returns are monitored because French regulators and customers both care.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section blg-page">
        <div className="container">
          <div className="blg-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Rentrée, Black Friday and the Boulanger year</h2>
            <p className="lead">Rentrée for students and laptops, autumn heating and cooking, Black Friday televisions, January soldes, spring home projects. Stock follows French life.</p>
          </div>
          <div className="blg-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="blg-timeline-item">
                <h4 className="blg-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right blg-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="blg-ops-grid">
            {campaignCards.map((c) => (
              <article className="blg-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="blg-closing">Student laptops for la rentrée are stocked in summer, not discovered in September.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft blg-page">
        <div className="container">
          <div className="blg-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>From SIRET to first Boulanger order</h2>
            <p className="lead">French business and product compliance first, catalogue second, campaigns third. Six stages without regulatory surprises.</p>
          </div>
          <div className="blg-steps-grid">
            {steps.map((st) => (
              <article className="blg-step-card" key={st.num}>
                <p className="blg-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="blg-closing">Compliance, advice-grade content and installation first; promotion afterwards.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section blg-page">
        <div className="container">
          <div className="blg-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Boulanger support matched to your objective</h2>
            <p className="lead">Entry, compliance rescue, or a soldes that clears without breaking rules — choose the objective.</p>
          </div>
          <div className="blg-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`blg-compare-row${i % 2 === 1 ? " blg-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft blg-page">
        <div className="container">
          <div className="blg-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>A northern, service-led retailer — managed that way</h2>
            <p className="lead">We manage Boulanger as a service-led specialist, not as a generalist marketplace with appliances attached.</p>
          </div>
          <div className="blg-why-grid">
            {whyUs.map((w) => (
              <article className="blg-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section blg-page">
        <div className="container">
          <div className="blg-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Boulanger scenarios, clearly illustrative</h2>
            <p className="lead">Illustrative scenarios only: typical Boulanger situations and the work they need. No invented clients or precise statistics.</p>
          </div>
          <div className="blg-case-grid">
            {cases.map((c) => (
              <article className="blg-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="blg-case-sub">{c.sub}</p>
                <Image className="blg-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="blg-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="blg-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="blg-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="blg-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="blg-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="blg-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="blg-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row blg-case-btns">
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
      <section className="section blg-page">
        <div className="container">
          <div className="blg-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Boulanger seller questions from brands</h2>
            <p className="lead">Marketplace eligibility, labels and French sale rules prompt the questions below. General matters are on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section blg-page final-cta-blue blg-cta">
        <div className="container">
          <h2>Bring your appliances to Boulanger’s customers</h2>
          <p className="lead">To sell on Boulanger, send your range, French documentation and delivery capability. We will check labels, repairability data and installation answers before onboarding.</p>
          <div className="btn-row blg-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Boulanger audit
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

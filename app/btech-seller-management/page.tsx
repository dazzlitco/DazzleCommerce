import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "B.TECH Seller Management | Egypt Electronics & Appliances",
  description: "B.TECH seller management for Egypt electronics and appliances: curated seller approval, Arabic listings, EGP pricing, tax and import compliance, warranty, cash on delivery and bulky delivery.",
  alternates: { canonical: "https://dazzlecommerce.com/btech-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/btech-seller-management/",
    siteName: "Dazzle Commerce",
    title: "B.TECH Seller Management | Egypt Electronics & Appliances",
    description: "B.TECH seller management for Egypt electronics and appliances: curated seller approval, Arabic listings, EGP pricing, tax and import compliance, warranty, cash on delivery and bulky delivery.",
  },
  twitter: {
    card: "summary_large_image",
    title: "B.TECH Seller Management | Egypt Electronics & Appliances",
    description: "B.TECH seller management for Egypt electronics and appliances: curated seller approval, Arabic listings, EGP pricing, tax and import compliance, warranty, cash on delivery and bulky delivery.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "What is B.TECH, exactly?",
    "a": "One of Egypt's best-known electronics and home-appliance retailers, selling online alongside a physical store presence, with a marketplace or seller route for third parties in selected categories. That retailer-first heritage matters: shoppers arrive expecting genuine goods, warranty and service, and sellers are judged against that expectation."
  },
  {
    "q": "Can anyone open a seller account and list?",
    "a": "Do not plan on it. Treat the seller route as curated and approved, category by category, with current terms, documents and commercial conditions to be verified before stock is bought for the channel. We confirm the route in writing first — who may sell what, on what fees, with what service obligations — because an assumed open marketplace is how Egypt plans go wrong."
  },
  {
    "q": "What does selling in Egypt require legally?",
    "a": "In practice an Egyptian commercial presence or a properly structured local partner: tax registration and e-invoicing, VAT handling, import and customs compliance for anything brought in, and product rules that vary by category. Requirements change, so we verify the current position with your advisers rather than recycling last year's checklist."
  },
  {
    "q": "How important are warranty and after-sales service?",
    "a": "For electronics and appliances, they are the product. Egyptian buyers ask who fixes the fridge, where the service centre is, and whether the warranty is the agent's or a shop promise. Grey stock with vague cover may list cheaper and return dearer. We put warranty terms in the listing, in Arabic, before a buyer has to ask."
  },
  {
    "q": "How do fees and payment generally work?",
    "a": "Expect commission or commercial terms under the current seller agreement, varying by category, plus delivery, returns and payment costs. Cash on delivery remains a strong habit in Egypt, with the refusals and cash-handling that come with it, alongside cards and instalment expectations for big-ticket items. We model net in Egyptian pounds after all of it, including currency movement on imported stock."
  },
  {
    "q": "What about bulky appliances?",
    "a": "Fridges, washers, cookers and air conditioners are logistics projects: delivery windows, stairs and lifts, installation, old-unit removal where offered, and damage on the way. A cheap delivery promise that fails in a Cairo tower block costs more than the margin. We plan bulky fulfilment area by area, honestly."
  },
  {
    "q": "Do listings need to be in Arabic?",
    "a": "Yes, properly. Arabic titles, specifications, warranty and installation details, with model numbers exact, because Egyptian buyers compare models across retailers before committing. Machine-translated specifications for a washing machine read as a warning, not a listing."
  },
  {
    "q": "What sells best here?",
    "a": "Recognisable electronics and appliance brands with real warranty, fairly priced in pounds, in stock, and deliverable where the buyer lives. Seasonal lines — cooling before summer, screens around big football, small appliances around Ramadan — reward sellers who planned months earlier."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-tv",
    "value": "Electronics",
    "label": "Appliances & devices"
  },
  {
    "icon": "fa-solid fa-user-check",
    "value": "Approved",
    "label": "Curated seller route"
  },
  {
    "icon": "fa-solid fa-screwdriver-wrench",
    "value": "Warranty",
    "label": "Service is the product"
  },
  {
    "icon": "fa-solid fa-money-bill-wave",
    "value": "COD",
    "label": "Cash habits, in EGP"
  }
];

const heroChecks = [
  "Seller route and current terms verified in writing before stock is bought — curated and approved, never assumed open",
  "Arabic listings with exact models, warranty and service stated plainly, priced in Egyptian pounds after tax, delivery and returns",
  "Bulky and cash-on-delivery realities planned properly: installation, tower-block delivery, refusals and currency movement in every model"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "Open marketplace assumed",
    "body": "Stock bought before the approved seller route is confirmed."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "Warranty left vague",
    "body": "Agent cover, shop promise or nothing — buyers left guessing."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Grey imports, local problems",
    "body": "Cheap stock with no service centre behind it."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Machine-translated Arabic",
    "body": "Specifications that read as a warning label."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Model numbers nearly right",
    "body": "The one detail Egyptian buyers compare, wrong."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "COD refusals unbudgeted",
    "body": "Cash on delivery treated as free money."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Bulky delivery promised blindly",
    "body": "A fridge, six floors, no lift, no plan."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Pound prices left stale",
    "body": "Currency moved; the listing did not."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Tax and e-invoicing improvised",
    "body": "Commercial selling ahead of the paperwork."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Cooling listed in July",
    "body": "Air conditioners arriving after the heat."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "Instalment expectations ignored",
    "body": "Big-ticket buyers given no way to pay monthly."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Returns without analysis",
    "body": "The same models coming back for the same reasons."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "B.TECH Seller Approval & Account",
    "href": "/ecommerce-management/",
    "body": "Current seller terms, categories and documents verified, then the account run inside them."
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Electronics Catalogue & Warranty",
    "body": "Exact models, Arabic specifications and service terms stated before buyers ask."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "B.TECH Search & Discovery",
    "href": "/ecommerce-seo/",
    "body": "Brands, models and Arabic terms Egyptian shoppers actually search."
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "EGP Pricing & Promotions",
    "href": "/ecommerce-ppc/",
    "body": "Pound pricing after fees, tax, delivery, COD and currency movement."
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Egypt Seasonal Trading",
    "body": "Ramadan, summer cooling, back to school and football peaks planned ahead."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Product Photography & Creative",
    "href": "/ecommerce-creative-content/",
    "body": "Scale, controls, energy labels and installation made legible."
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Listing & Checkout Conversion",
    "href": "/conversion-rate-optimization/",
    "body": "Warranty, delivery areas and payment options that close big tickets."
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Channel Choice",
    "href": "/ecommerce-marketing/",
    "body": "Net per model after returns, and honest routing between B.TECH, marketplaces and direct."
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Category demand and competitor models in Egypt",
      "Current seller terms, fees and service obligations",
      "Import, tax and product rules by category"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Product Content",
    "items": [
      "Exact model, capacity and energy details",
      "Arabic specifications written by a person",
      "Warranty holder, length and service route",
      "Installation and delivery conditions stated"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalogue Structure",
    "items": [
      "Brands and categories separated cleanly",
      "Stock matched to deliverable areas",
      "Discontinued models removed promptly",
      "Accessories attached to the machines they fit"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Returns and refusals by model and area",
      "Pound prices reviewed as currency moves",
      "Slow lines repriced or withdrawn",
      "Recurring questions answered in the listing"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Approved categories and terms confirmed first",
    "Stock in Egypt, compliant, warranty-backed",
    "EGP pricing with tax and delivery included"
  ],
  [
    "Bulky delivery planned by area and building",
    "COD, cards and instalments handled cleanly",
    "Arabic service answers before and after sale"
  ],
  [
    "Fees, delivery, refusals and returns reconciled",
    "Reporting on net per model, not revenue",
    "Exceptions — damage, service cases — escalated weekly"
  ]
];

const organicLists: string[][] = [
  [
    "Exact brand and model terms, in Arabic and Latin",
    "Capacity, size and energy facts in every listing",
    "Seasonal words Egyptian buyers search"
  ],
  [
    "Price positioned against rival retailers",
    "In-stock honesty, area by area",
    "Warranty as a visible reason to buy"
  ],
  [
    "Competitor models and prices tracked",
    "Currency and demand movement watched",
    "No grey stock dressed as agent stock"
  ]
];

const paidLists: string[][] = [
  [
    "Promotion only where offered and economical",
    "Price and warranty fixed before visibility",
    "Seasonal demand met with landed stock, not adverts"
  ],
  [
    "Ramadan, cooling and football campaigns planned early",
    "Big tickets supported with payment options",
    "Dead models cleared, not promoted"
  ],
  [
    "Fees, COD refusals and delivery in the model",
    "Budget judged on net pounds, not clicks",
    "Instalment costs counted where they apply"
  ]
];

const healthLists: string[][] = [
  [
    "Returns, refusals and service cases monitored",
    "Warranty claims logged by model",
    "Counterfeit and grey risk quarantined, never listed"
  ],
  [
    "Cash handling and delivery proof disciplined",
    "Damage documented before bulky dispatch",
    "Customer data and payments kept clean"
  ],
  [
    "Egyptian tax, e-invoicing and import rules kept current",
    "Fee and policy changes reviewed as they land",
    "Operational reporting with an exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/dub-case-kitchenary.webp",
    "alt": "A white kitchen with open shelves, red cookware and a hob",
    "title": "Kitchen appliances"
  },
  {
    "img": "/images/elc-hero.webp",
    "alt": "Wall shelves displaying headphones, small speakers and audio devices",
    "title": "Audio & devices"
  },
  {
    "img": "/images/elc-insight-seo.webp",
    "alt": "A desk with a monitor, keyboard and headphones under pink light",
    "title": "Screens & computing"
  },
  {
    "img": "/images/elc-insight-conversion.webp",
    "alt": "Shelves of boxed smart plugs and bulbs in an electronics store",
    "title": "Small electronics"
  },
  {
    "img": "/images/noon-tile-main.webp",
    "alt": "A white games controller with colourful buttons on a plain background",
    "title": "Gaming"
  },
  {
    "img": "/images/uk-case-kitchenary.webp",
    "alt": "Red cookware on a hob beneath open wooden kitchen shelves",
    "title": "Cooking & home"
  },
  {
    "img": "/images/fur-delivery.webp",
    "alt": "A delivery truck being unloaded on a city street",
    "title": "Bulky delivery"
  },
  {
    "img": "/images/international-ecommerce-expansion-marketplace-eu-warehouse.webp",
    "alt": "A long warehouse aisle stacked with boxed stock",
    "title": "Stock & fulfilment"
  }
];

const creativeLists: string[][] = [
  [
    "Front, controls, labels and connections",
    "Capacity and dimensions shown with scale",
    "Energy and model plates legible",
    "What is in the box, exactly"
  ],
  [
    "Installation space and clearances",
    "Warranty and service information visible",
    "Colour kept truthful on a phone screen",
    "No render standing in for the real model"
  ]
];

const journeyLabels = [
  "Model search",
  "Warranty & price",
  "Delivered & installed",
  "Serviced & rated"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Pound price against rival retailers",
      "Instalments and COD made clear",
      "Models Egyptians are actually comparing"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Exact model and capacity, in Arabic",
      "Warranty holder named plainly",
      "Delivery areas and conditions stated"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Genuine, compliant, invoiced stock",
      "Service route a buyer can find",
      "Damage and returns handled without argument"
    ]
  },
  {
    "title": "Follow-through",
    "items": [
      "Bulky delivery that arrives as promised",
      "Installation done properly",
      "After-sales answers in Arabic"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "Land stock",
  "List & verify",
  "Season peak",
  "Service & clearance",
  "Post-peak"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Egyptian Calendar",
    "items": [
      "Ramadan and Eid, summer cooling, back to school, football, November offers",
      "Imports landed months before demand",
      "Delivery and installation capacity booked early"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Pricing Mechanics",
    "items": [
      "EGP pricing with currency and tax floors",
      "Instalment and COD costs included",
      "Seasonal offers on real stock only"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Store Traffic",
    "items": [
      "Recognisable brands and warranty leading",
      "Areas matched to what can be delivered",
      "No phantom stock or bait models"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Peak",
    "items": [
      "Net after fees, delivery, refusals and returns",
      "Service cases by model and area",
      "Learnings fed into the next import"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Seller route, compliance, warranty position and net per model. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Category demand and fee economics, plus a model with COD and currency in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A seasonal calendar, with B.TECH, marketplaces and direct decided per line."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Arabic catalogue, warranty and bulky delivery fixed before volume."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Seasonal trading on landed, compliant stock."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Returns, service and net monitored weekly, then more categories only where approved."
  }
];

const fitRows = [
  {
    "goal": "Enter Egypt electronics properly",
    "fit": "Approved route, tax and import position verified first."
  },
  {
    "goal": "Sell appliances with confidence",
    "fit": "Warranty and installation stated in Arabic."
  },
  {
    "goal": "Survive cash on delivery",
    "fit": "Refusals and cash handling in the model."
  },
  {
    "goal": "Deliver bulky goods well",
    "fit": "Areas, buildings and installers planned honestly."
  },
  {
    "goal": "Protect pound margins",
    "fit": "Prices reviewed as currency and costs move."
  },
  {
    "goal": "Win summer cooling",
    "fit": "Stock landed before the heat, not during it."
  },
  {
    "goal": "Reduce returns",
    "fit": "Exact models and expectations set before checkout."
  },
  {
    "goal": "Choose the right channel",
    "fit": "B.TECH for trusted retail, marketplaces for breadth."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-basket-shopping",
    "title": "Retailer-First Thinking",
    "body": "We run B.TECH as a trusted Egyptian retailer, not an open bazaar."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About Approval",
    "body": "Curated categories verified in writing before you buy stock."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Warranty Discipline",
    "body": "Service treated as the product, because for appliances it is."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "We Protect the Account",
    "body": "Returns, refusals and service cases monitored weekly."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Calendar Discipline",
    "body": "Ramadan and cooling planned while imports can still land."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "Net pounds per model drive decisions, not clicks."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Proceeds after fees, delivery and COD — less flattering, more useful."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "B.TECH, regional marketplaces and direct, each used for what it is good at."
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
    "name": "Appliance brand distributor",
    "sub": "B.TECH — major appliances",
    "img": "/images/elc-specification.webp",
    "alt": "A smartphone, mouse, stylus and keyboard laid out on a desk",
    "gallery": "Warranty made visible",
    "challenge": "Good machines listed thinly, buyers unsure who would service them.",
    "services": "Seller terms verified, Arabic catalogue and service terms in every listing.",
    "strategy": "Exact models, installation conditions and area-honest delivery.",
    "result": "Firmer conversion and calmer after-sales.",
    "metrics": [
      {
        "value": "Firmer",
        "label": "Conversion"
      },
      {
        "value": "Calmer",
        "label": "Service"
      },
      {
        "value": "Fewer",
        "label": "Returns"
      }
    ]
  },
  {
    "name": "Consumer electronics seller",
    "sub": "B.TECH — devices & audio",
    "img": "/images/international-ecommerce-expansion-marketplace-cairo-bazaar.webp",
    "alt": "A lantern-lit bazaar arcade crowded with stalls and shoppers",
    "gallery": "Pounds priced properly",
    "challenge": "Imported devices priced once, then left while the currency moved.",
    "services": "EGP repricing discipline, COD refusal analysis and seasonal stock planning.",
    "strategy": "Cooling and screens landed early, dead models cleared.",
    "result": "Better net per model and less dead stock.",
    "metrics": [
      {
        "value": "Better",
        "label": "Net per model"
      },
      {
        "value": "Less",
        "label": "Dead stock"
      },
      {
        "value": "Earlier",
        "label": "Seasons"
      }
    ]
  },
  {
    "name": "Small appliances line",
    "sub": "B.TECH — kitchen & home",
    "img": "/images/tsb-packing.webp",
    "alt": "Hands sealing a cardboard parcel with tape on a wooden table",
    "gallery": "Ramadan planned ahead",
    "challenge": "Kitchen lines promoted during Ramadan with stock still in transit.",
    "services": "Calendar, import timing and Arabic creative fixed months earlier.",
    "strategy": "Real stock, honest offers and delivery capacity booked.",
    "result": "Safer peaks and protected ratings.",
    "metrics": [
      {
        "value": "Safer",
        "label": "Peaks"
      },
      {
        "value": "Fewer",
        "label": "Refusals"
      },
      {
        "value": "Protected",
        "label": "Ratings"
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
    <div className="btc-card-head">
      <span className="btc-tile btc-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="btc-list-card">
      <div className="btc-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function BtechSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero btc-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">B.TECH Seller Management</Pill>
              <h1>B.TECH Seller Management for Electronics in Egypt</h1>
              <p className="lead">B.TECH is a name Egyptian households already trust for electronics and appliances, online and in store — which is precisely why its seller route should be treated as curated and approved, not as an open marketplace anyone can flood. Buyers compare exact models in Arabic, ask who honours the warranty, often pay cash on delivery or in instalments, and expect a fridge to arrive up real stairs. Tax, e-invoicing, import rules and a moving currency sit behind every pound of margin. We verify the route first, then run the catalogue, service promise and bulky logistics to retailer standard.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row btc-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a B.TECH audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="btc-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/elc-acquisition.webp"
                  alt="A shopper in a blue jacket browsing glass cases in an electronics store"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="btc-hero-stats">
                {heroStats.map((s) => (
                  <div className="btc-hero-stat" key={s.label}>
                    <span className="btc-hero-stat-icon">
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
      <section className="section btc-page">
        <div className="container">
          <div className="btc-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>B.TECH seller challenges we solve</h2>
            <p className="lead">Most losses here are warranty, compliance and delivery problems dressed up as marketing ones. Egyptian buyers forgive a fair price; they do not forgive a grey import with no service centre or a washer that never reaches the flat.</p>
          </div>
          <div className="btc-prob-grid">
            {problems.map((pr) => (
              <article className="btc-prob-card" key={pr.title}>
                <span className="btc-tile btc-tile-orange btc-tile-lg">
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
      <section className="section section-soft btc-page">
        <div className="container">
          <div className="btc-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our B.TECH services</h2>
            <p className="lead">Eight services in the order this retailer judges you: approval and compliance, exact Arabic catalogue, then pricing, seasons and channel mix.</p>
          </div>
          <div className="btc-services-grid">
            {services.map((sv) => (
              <article className="btc-service-card" key={sv.num}>
                <p className="btc-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="btc-closing">Selling across the region too? Compare <Link href="/noon-seller-management/">noon</Link>, <Link href="/jumia-seller-management/">Jumia</Link>, <Link href="/sharaf-dg-seller-management/">Sharaf DG</Link> and <Link href="/amazon-agency/">Amazon</Link>, or see <Link href="/platforms/">all 484 platforms we support</Link>.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft btc-page">
        <div className="container">
          <div className="btc-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Egypt electronics operations</h2>
            <p className="lead">Daily operations for big tickets — compliant stock in Egypt, bulky delivery by area, cash and instalments handled cleanly, service answered in Arabic.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="btc-closing">The same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, with a compliance and warranty gate in front of it.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section btc-page">
        <div className="container">
          <div className="btc-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Catalogue, model &amp; warranty optimization</h2>
            <p className="lead">Model, capacity, energy, warranty and installation are the listing. In appliances, a small specification omission is not a conversion leak; it is a return on a truck.</p>
          </div>
          <div className="btc-ops-grid">
            {catalogCards.map((c) => (
              <article className="btc-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="btc-closing">On many catalogues we review, the real warranty position lives in one person's head. Writing it into every Arabic listing is safer and better converting.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft btc-page">
        <div className="container">
          <div className="btc-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>B.TECH search &amp; discovery</h2>
            <p className="lead">Discovery is brand and model. Shoppers compare the same machine across retailers, so exact terms and a visible warranty matter more than volume.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="btc-closing">Retailer search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  btc-page">
        <div className="container">
          <div className="btc-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>B.TECH pricing, COD &amp; promotions</h2>
            <p className="lead">Visibility matters less than a pound price that survives fees, tax, delivery, COD refusals and currency movement.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="btc-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page; here, pound economics are the skill.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft btc-page">
        <div className="container">
          <div className="btc-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product photography &amp; creative</h2>
            <p className="lead">Photographs must answer size, controls and installation. Eight asset types below — illustrative pool photography, not platform screenshots — in the order they usually matter.</p>
          </div>
          <div className="btc-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="btc-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="btc-bullets-card">
            <div className="btc-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="btc-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section btc-page btc-navy">
        <div className="container">
          <div className="btc-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion from model search to installed appliance</h2>
            <p className="lead">Conversion is being the seller whose model is exact, warranty is real, price is fair and appliance is installed as promised.</p>
          </div>
          <div className="btc-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="btc-journey-item">
                <h4 className="btc-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right btc-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="btc-conv-grid">
            {conversionCards.map((c) => (
              <article className="btc-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list btc-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="btc-closing btc-closing-navy">A named service centre is worth more than a discount nobody trusts. Warranty quietly out-earns visibility.</p>
        </div>
      </section>

      {/* 10. Trust and Safety */}
      <section className="section  btc-page">
        <div className="container">
          <div className="btc-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Trust &amp; Safety
            </Pill>
            <h2>Operations, service &amp; seller performance</h2>
            <p className="lead">The monitoring layer. Returns, refusals, damage and service cases affect proceeds far more than clicks.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section btc-page">
        <div className="container">
          <div className="btc-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Ramadan, cooling &amp; Egypt peaks</h2>
            <p className="lead">The calendar runs on Ramadan and Eid, summer cooling, back to school, football and November — planned with imports landed before demand.</p>
          </div>
          <div className="btc-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="btc-timeline-item">
                <h4 className="btc-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right btc-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="btc-ops-grid">
            {campaignCards.map((c) => (
              <article className="btc-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="btc-closing">Season peaks are won on stock landed months earlier, not on air conditioners ordered during the heatwave.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft btc-page">
        <div className="container">
          <div className="btc-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our B.TECH growth process</h2>
            <p className="lead">Six steps, with approval and compliance deliberately first. Promoting stock you may not be allowed to sell is effort spent in the wrong order.</p>
          </div>
          <div className="btc-steps-grid">
            {steps.map((st) => (
              <article className="btc-step-card" key={st.num}>
                <p className="btc-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="btc-closing">Listing more models only helps if each one is approved, compliant and serviceable. Route and net come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section btc-page">
        <div className="container">
          <div className="btc-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>B.TECH services by business goal</h2>
            <p className="lead">Start from the outcome: a proper Egypt entry, appliances sold with service, or pound margins protected.</p>
          </div>
          <div className="btc-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`btc-compare-row${i % 2 === 1 ? " btc-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft btc-page">
        <div className="container">
          <div className="btc-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for B.TECH</h2>
            <p className="lead">Eight reasons you can check. Ask us which categories we would refuse to list until the route is confirmed, and why — that answer tells you more than a portfolio.</p>
          </div>
          <div className="btc-why-grid">
            {whyUs.map((w) => (
              <article className="btc-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section btc-page">
        <div className="container">
          <div className="btc-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>B.TECH results &amp; case studies</h2>
            <p className="lead">Three illustrative engagement patterns for appliances, devices and kitchen lines — directional outcomes only, never guaranteed approval, sales or ratings. Full write-ups on the case studies page.</p>
          </div>
          <div className="btc-case-grid">
            {cases.map((c) => (
              <article className="btc-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="btc-case-sub">{c.sub}</p>
                <Image className="btc-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="btc-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="btc-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="btc-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="btc-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="btc-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="btc-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="btc-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row btc-case-btns">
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
      <section className="section btc-page">
        <div className="container">
          <div className="btc-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>B.TECH FAQs</h2>
            <p className="lead">Eight questions that come up in most B.TECH conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section btc-page final-cta-blue btc-cta">
        <div className="container">
          <h2>Sell electronics in Egypt the compliant way</h2>
          <p className="lead">Book a B.TECH audit. We will review the seller route, compliance, Arabic catalogue, warranty, COD and bulky delivery economics, and tell you which lines belong here, which belong on a broader marketplace, and which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row btc-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a B.TECH audit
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

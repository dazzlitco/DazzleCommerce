import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "eXtra Seller Management | Saudi Electronics Retail",
  description: "eXtra seller and supplier management in Saudi Arabia: retailer-first curated route verified per category, Arabic listings, SAR pricing, VAT, SASO and SABER compliance, warranty and installation.",
  alternates: { canonical: "https://dazzlecommerce.com/extra-saudi-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/extra-saudi-seller-management/",
    siteName: "Dazzle Commerce",
    title: "eXtra Seller Management | Saudi Electronics Retail",
    description: "eXtra seller and supplier management in Saudi Arabia: retailer-first curated route verified per category, Arabic listings, SAR pricing, VAT, SASO and SABER compliance, warranty and installation.",
  },
  twitter: {
    card: "summary_large_image",
    title: "eXtra Seller Management | Saudi Electronics Retail",
    description: "eXtra seller and supplier management in Saudi Arabia: retailer-first curated route verified per category, Arabic listings, SAR pricing, VAT, SASO and SABER compliance, warranty and installation.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "What is eXtra, exactly?",
    "a": "The electronics and home-appliance retail brand of United Electronics Company in Saudi Arabia: large stores and an online shop selling screens, phones, computing, gaming and major appliances, with delivery, installation and after-sales built into the promise. It is a retailer first, and shoppers judge everything sold under its name by retailer standards."
  },
  {
    "q": "Is eXtra an open marketplace we can simply join?",
    "a": "Do not assume so — this is the most important answer on the page. Any seller or supplier route should be treated as curated and verified per category, in writing, before stock, compliance work or forecasts are committed. Routes, terms and category appetite change. If the route for your line is wholesale supply, a limited seller programme or closed entirely, we will tell you that plainly and plan the Saudi channel mix accordingly."
  },
  {
    "q": "What does Saudi compliance involve?",
    "a": "In practice: Saudi VAT and invoicing, customs, and product compliance through SASO standards and the SABER platform where categories require it, plus energy, safety and labelling rules that bite hardest on appliances and electronics. Requirements vary by product and change over time, so we verify the current position with qualified local advisers rather than promising a generic checklist."
  },
  {
    "q": "Do we need Arabic and a Saudi presence?",
    "a": "For any serious route, effectively yes: Arabic listings and service, riyal pricing, stock that can be delivered and installed in the Kingdom, warranty honoured locally, and a commercial structure that can invoice and be held responsible. Saudi electronics retail is not a cross-border parcel exercise."
  },
  {
    "q": "How important are warranty and installation?",
    "a": "Decisive for major appliances and large screens. Buyers ask who installs the air conditioner, who services the washer, and how fast someone comes in Riyadh, Jeddah or Dammam. A listing that is silent on warranty and installation loses to one that answers, even at a higher price."
  },
  {
    "q": "How do commercial terms generally work?",
    "a": "Under whatever current supplier or seller agreement applies to the category — margins, fees, promotional contributions, delivery and returns responsibilities all negotiated or specified, not a public commission table to guess from. We model net in riyals after VAT, compliance, delivery, installation, returns and promotion, before anyone celebrates a listing."
  },
  {
    "q": "What about bulky delivery in the Kingdom?",
    "a": "Distances are large, buildings vary, and air conditioning is seasonal and installation-heavy. Delivery windows, villa and apartment access, old-unit handling where offered and installer capacity in summer decide whether a sale stays sold. We plan coverage city by city, honestly, rather than promising the whole map."
  },
  {
    "q": "What sells best here?",
    "a": "Recognisable electronics and appliance brands, compliant and warrantied, priced fairly in riyals and in stock before the peaks: cooling well before summer, screens and kitchen lines around Ramadan, devices for back to school, and November and National Day offers on real inventory."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-tv",
    "value": "Electronics",
    "label": "Saudi retail, appliances"
  },
  {
    "icon": "fa-solid fa-user-check",
    "value": "Curated",
    "label": "Route verified per category"
  },
  {
    "icon": "fa-solid fa-file-circle-check",
    "value": "SASO / SABER",
    "label": "Compliance first"
  },
  {
    "icon": "fa-solid fa-screwdriver-wrench",
    "value": "Installed",
    "label": "Warranty & service"
  }
];

const heroChecks = [
  "No open marketplace assumed: the seller or supplier route for your category verified in writing before stock or forecasts",
  "Saudi VAT, customs, SASO and SABER compliance treated as the entry ticket, with Arabic listings and local warranty",
  "Bulky delivery and installation planned city by city, priced in riyals after every real cost"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "Open marketplace assumed",
    "body": "Forecasts built on a route that may not exist for the category."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "SABER discovered at customs",
    "body": "Compliance learned about with stock already shipped."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Warranty left vague",
    "body": "Nobody named to fix the washer in Jeddah."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "English-first listings",
    "body": "Specifications Saudi households should not have to decode."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Model numbers nearly right",
    "body": "The detail buyers compare across retailers, wrong."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Whole Kingdom promised",
    "body": "Delivery and installation coverage that exists on a slide."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Cooling planned in May",
    "body": "Air conditioners and installers both arriving late."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Grey stock, local problems",
    "body": "Regional variants with compliance and service gaps."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Promotion contributions unbudgeted",
    "body": "Retail terms celebrated before they are costed."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Energy and labels ignored",
    "body": "Appliance rules treated as design details."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "Returns without analysis",
    "body": "The same models coming back on the same trucks."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "VAT and invoicing improvised",
    "body": "Commercial selling ahead of the Saudi paperwork."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "eXtra Route & Account Management",
    "href": "/ecommerce-management/",
    "body": "Seller or supplier route verified per category, terms understood, then the relationship run properly."
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Electronics Catalogue & Compliance",
    "body": "Exact models, Arabic specifications, SASO and SABER position documented."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "eXtra Search & Discovery",
    "href": "/ecommerce-seo/",
    "body": "Brands, models and Arabic terms Saudi shoppers actually search."
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "SAR Pricing & Promotions",
    "href": "/ecommerce-ppc/",
    "body": "Riyal pricing after VAT, compliance, delivery, installation and retail terms."
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Saudi Seasonal Trading",
    "body": "Ramadan, summer cooling, National Day, school and November planned ahead."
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
    "body": "Warranty, coverage and payment options that close big tickets."
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Channel Choice",
    "href": "/ecommerce-marketing/",
    "body": "Net per model after returns, and honest routing between eXtra, marketplaces and direct."
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Category appetite and the real route in, verified",
      "Competitor models and riyal prices in Saudi retail",
      "SASO, SABER, energy and labelling by product"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Product Content",
    "items": [
      "Exact model, capacity and voltage details",
      "Arabic specifications written by a person",
      "Warranty holder, length and service cities",
      "Installation and delivery conditions stated"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalogue Structure",
    "items": [
      "Brands and categories separated cleanly",
      "Stock matched to covered cities",
      "Non-compliant variants kept out entirely",
      "Accessories attached to the machines they fit"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Returns and service cases by model and city",
      "Riyal prices reviewed against rival retailers",
      "Slow lines repriced or withdrawn",
      "Recurring questions answered in the listing"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Route and category terms confirmed first",
    "Compliant stock in the Kingdom, warrantied",
    "SAR pricing with VAT and installation included"
  ],
  [
    "Bulky delivery planned city by city",
    "Installers booked before summer, not during it",
    "Arabic service before and after sale"
  ],
  [
    "Retail terms, delivery and returns reconciled",
    "Reporting on net per model, not revenue",
    "Exceptions — damage, service — escalated weekly"
  ]
];

const organicLists: string[][] = [
  [
    "Exact brand and model terms, Arabic and Latin",
    "Capacity, size and energy facts in every listing",
    "Seasonal words Saudi buyers search"
  ],
  [
    "Price positioned against rival Saudi retailers",
    "In-stock honesty, city by city",
    "Warranty as a visible reason to buy"
  ],
  [
    "Competitor models and offers tracked",
    "Compliance and demand changes watched",
    "No grey variants dressed as Saudi stock"
  ]
];

const paidLists: string[][] = [
  [
    "Promotion only under agreed retail terms",
    "Price and warranty fixed before visibility",
    "Peaks met with landed stock, not adverts"
  ],
  [
    "Ramadan, cooling and National Day planned early",
    "Big tickets supported with payment options",
    "Dead models cleared, not promoted"
  ],
  [
    "Contributions, delivery and returns in the model",
    "Budget judged on net riyals, not clicks",
    "Instalment costs counted where they apply"
  ]
];

const healthLists: string[][] = [
  [
    "Returns, damage and service cases monitored",
    "Warranty claims logged by model and city",
    "Non-compliant stock quarantined, never listed"
  ],
  [
    "Delivery and installation proof disciplined",
    "Damage documented before bulky dispatch",
    "Customer data and payments kept clean"
  ],
  [
    "VAT, customs, SASO and SABER kept current",
    "Term and policy changes reviewed as they land",
    "Operational reporting with an exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/can-ind-electronics.webp",
    "alt": "Headphones and round speakers on wooden shelves beneath an audio sign",
    "title": "Audio & devices"
  },
  {
    "img": "/images/noon-tile-lifestyle.webp",
    "alt": "A woman opening a kitchen drawer of neatly organised homeware",
    "title": "Kitchen & home"
  },
  {
    "img": "/images/noon-tile-spec.webp",
    "alt": "A man studying technical drawings on a large monitor",
    "title": "Screens & computing"
  },
  {
    "img": "/images/aus-ind-electronics.webp",
    "alt": "Shelves of headphones in a bright retail display with wooden slats",
    "title": "Retail display"
  },
  {
    "img": "/images/walmart-tile-video.webp",
    "alt": "A smartphone on a gimbal filming a product demonstration",
    "title": "Demonstrations"
  },
  {
    "img": "/images/case-vac-vacuums.webp",
    "alt": "Black over-ear headphones photographed on a yellow background",
    "title": "Product detail"
  },
  {
    "img": "/images/uk-journey-deliver.webp",
    "alt": "A courier handing a parcel to a customer beside a delivery van",
    "title": "Delivery"
  },
  {
    "img": "/images/dub-commerce-mall.webp",
    "alt": "An ornate arched shopping mall interior with shoppers below",
    "title": "Retail presence"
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
    "No render standing in for the Saudi model"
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
      "Riyal price against rival Saudi retailers",
      "Instalments and offers made clear",
      "Models households are actually comparing"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Exact model and capacity, in Arabic",
      "Warranty holder named plainly",
      "Covered cities and conditions stated"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Compliant, invoiced, Saudi-specification stock",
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
  "Comply & land",
  "List & verify",
  "Season peak",
  "Service & clearance",
  "Post-peak"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Saudi Calendar",
    "items": [
      "Ramadan and Eid, summer cooling, National Day, back to school, November",
      "Compliance and imports finished months early",
      "Installer capacity booked before the heat"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Pricing Mechanics",
    "items": [
      "SAR pricing with VAT and retail-term floors",
      "Promotion contributions included, not discovered",
      "Seasonal offers on real stock only"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Retail Traffic",
    "items": [
      "Recognisable brands and warranty leading",
      "Cities matched to real coverage",
      "No phantom stock or bait models"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Peak",
    "items": [
      "Net after terms, delivery and returns",
      "Service cases by model and city",
      "Learnings fed into the next range review"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "The real route in, compliance, warranty and net per model. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Category appetite and retail economics, plus a model with installation in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A seasonal calendar, with eXtra, marketplaces and direct decided per line."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "SASO and SABER, Arabic catalogue and coverage fixed before volume."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Seasonal trading on compliant, landed stock."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Service and net monitored weekly, then more categories only where the route allows."
  }
];

const fitRows = [
  {
    "goal": "Find the real route in",
    "fit": "Seller, supplier or closed — verified per category, plainly."
  },
  {
    "goal": "Enter Saudi electronics cleanly",
    "fit": "VAT, customs, SASO and SABER before stock ships."
  },
  {
    "goal": "Sell appliances with confidence",
    "fit": "Warranty and installation stated in Arabic."
  },
  {
    "goal": "Survive summer cooling",
    "fit": "Stock and installers ready before the heat."
  },
  {
    "goal": "Protect riyal margins",
    "fit": "Retail terms and promotions costed up front."
  },
  {
    "goal": "Cover cities honestly",
    "fit": "Delivery promised only where it can be kept."
  },
  {
    "goal": "Reduce bulky returns",
    "fit": "Exact models and expectations set before checkout."
  },
  {
    "goal": "Choose the right channel",
    "fit": "eXtra for trusted retail, marketplaces for breadth."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-basket-shopping",
    "title": "Retailer-First Thinking",
    "body": "We treat eXtra as a Saudi retail institution, not an open bazaar."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About the Route",
    "body": "If your category is closed, we say so before you spend."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Compliance Discipline",
    "body": "SASO and SABER treated as the entry ticket, because they are."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "We Protect the Relationship",
    "body": "Returns, service and terms monitored weekly."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Calendar Discipline",
    "body": "Cooling and Ramadan planned while compliance can still finish."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "Net riyals per model drive decisions, not clicks."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Proceeds after terms, delivery and installation — less flattering, more useful."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "eXtra, Gulf marketplaces and direct, each used for what it is good at."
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
    "name": "Major appliance distributor",
    "sub": "eXtra — appliances & cooling",
    "img": "/images/fur-delivery.webp",
    "alt": "A delivery truck being unloaded on a city street",
    "gallery": "Installed, not just sold",
    "challenge": "Good machines, unclear route in, compliance started far too late.",
    "services": "Category route verified, SASO and SABER sequenced, Arabic catalogue built.",
    "strategy": "City-honest coverage, installers booked before summer.",
    "result": "Calmer peaks and fewer bulky returns.",
    "metrics": [
      {
        "value": "Calmer",
        "label": "Peaks"
      },
      {
        "value": "Fewer",
        "label": "Returns"
      },
      {
        "value": "Clearer",
        "label": "Coverage"
      }
    ]
  },
  {
    "name": "Consumer electronics brand",
    "sub": "eXtra — screens & devices",
    "img": "/images/elc-insight-seo.webp",
    "alt": "A desk with a monitor, keyboard and headphones under pink light",
    "gallery": "Terms costed properly",
    "challenge": "Listings celebrated before promotion contributions and returns were counted.",
    "services": "Riyal net model, exact models and warranty in every listing.",
    "strategy": "Ramadan and November traded on landed, compliant stock.",
    "result": "Better net per model and less dead stock.",
    "metrics": [
      {
        "value": "Better",
        "label": "Net"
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
    "name": "Kitchen and home line",
    "sub": "eXtra — kitchen & small appliances",
    "img": "/images/dub-case-kitchenary.webp",
    "alt": "A white kitchen with open shelves, red cookware and a hob",
    "gallery": "Channel mix made honest",
    "challenge": "A line forced toward a curated retailer when breadth belonged elsewhere.",
    "services": "Route verified per category, range split between retail and marketplaces.",
    "strategy": "Hero lines retail-ready, long tail sold where it fits.",
    "result": "Safer spending and protected relationships.",
    "metrics": [
      {
        "value": "Safer",
        "label": "Spending"
      },
      {
        "value": "Clearer",
        "label": "Mix"
      },
      {
        "value": "Protected",
        "label": "Trust"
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
    <div className="exs-card-head">
      <span className="exs-tile exs-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="exs-list-card">
      <div className="exs-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function ExtraSaudiSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero exs-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">eXtra Seller Management</Pill>
              <h1>eXtra Seller Management for Saudi Electronics</h1>
              <p className="lead">eXtra, United Electronics' retail brand, is where Saudi households buy screens, phones and major appliances with delivery, installation and service attached. The first thing to understand is what it is not: do not assume an open marketplace. Any seller or supplier route is curated and must be verified per category, in writing, before stock ships or forecasts harden. Behind that gate sit Saudi VAT, customs, SASO and SABER compliance, Arabic listings, local warranty and bulky installation across large distances. We verify the route, sequence the compliance, and tell you plainly if a line belongs on a marketplace instead.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row exs-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book an eXtra audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="exs-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/ind-ind-electronics.webp"
                  alt="An audio display of headphones and speakers inside a bright electronics store"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="exs-hero-stats">
                {heroStats.map((s) => (
                  <div className="exs-hero-stat" key={s.label}>
                    <span className="exs-hero-stat-icon">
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
      <section className="section exs-page">
        <div className="container">
          <div className="exs-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>eXtra seller challenges we solve</h2>
            <p className="lead">Most losses here are route, compliance and installation problems dressed up as marketing ones. Saudi buyers forgive a fair price; they do not forgive a non-compliant variant or an air conditioner nobody will install.</p>
          </div>
          <div className="exs-prob-grid">
            {problems.map((pr) => (
              <article className="exs-prob-card" key={pr.title}>
                <span className="exs-tile exs-tile-orange exs-tile-lg">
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
      <section className="section section-soft exs-page">
        <div className="container">
          <div className="exs-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our eXtra services</h2>
            <p className="lead">Eight services in the order Saudi retail judges you: the real route and compliance first, then Arabic catalogue, pricing, seasons and channel mix.</p>
          </div>
          <div className="exs-services-grid">
            {services.map((sv) => (
              <article className="exs-service-card" key={sv.num}>
                <p className="exs-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="exs-closing">Planning the wider Saudi and Gulf mix? Compare <Link href="/noon-seller-management/">noon</Link>, <Link href="/sharaf-dg-seller-management/">Sharaf DG</Link>, <Link href="/haraj-seller-management/">Haraj</Link> and <Link href="/amazon-agency/">Amazon</Link>, or see <Link href="/platforms/">all 484 platforms we support</Link>.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft exs-page">
        <div className="container">
          <div className="exs-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Saudi electronics operations</h2>
            <p className="lead">Daily operations for big tickets — compliant stock in the Kingdom, bulky delivery city by city, installers booked early, service answered in Arabic.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="exs-closing">The same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, with a route and compliance gate in front of it.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section exs-page">
        <div className="container">
          <div className="exs-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Catalogue, compliance &amp; warranty optimization</h2>
            <p className="lead">Model, capacity, energy, compliance, warranty and installation are the listing. In appliances, a small omission is not a conversion leak; it is a return on a truck.</p>
          </div>
          <div className="exs-ops-grid">
            {catalogCards.map((c) => (
              <article className="exs-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="exs-closing">On many ranges we review, the real compliance position lives in one person's head. Documenting it model by model is safer and better converting.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft exs-page">
        <div className="container">
          <div className="exs-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>eXtra search &amp; discovery</h2>
            <p className="lead">Discovery is brand and model. Households compare the same machine across Saudi retailers, so exact Arabic terms and a visible warranty matter more than volume.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="exs-closing">Retailer search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  exs-page">
        <div className="container">
          <div className="exs-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>eXtra pricing, terms &amp; promotions</h2>
            <p className="lead">Visibility matters less than a riyal price that survives VAT, retail terms, delivery, installation, promotion and returns.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="exs-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page; here, riyal retail economics are the skill.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft exs-page">
        <div className="container">
          <div className="exs-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product photography &amp; creative</h2>
            <p className="lead">Photographs must answer size, controls and installation. Eight asset types below — illustrative pool photography, not platform screenshots — in the order they usually matter.</p>
          </div>
          <div className="exs-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="exs-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="exs-bullets-card">
            <div className="exs-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="exs-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section exs-page exs-navy">
        <div className="container">
          <div className="exs-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion from model search to installed appliance</h2>
            <p className="lead">Conversion is being the brand whose model is exact, compliance is clean, warranty is real and appliance is installed as promised.</p>
          </div>
          <div className="exs-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="exs-journey-item">
                <h4 className="exs-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right exs-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="exs-conv-grid">
            {conversionCards.map((c) => (
              <article className="exs-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list exs-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="exs-closing exs-closing-navy">A named service city is worth more than a discount nobody trusts. Installation quietly out-earns visibility.</p>
        </div>
      </section>

      {/* 10. Trust and Safety */}
      <section className="section  exs-page">
        <div className="container">
          <div className="exs-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Trust &amp; Safety
            </Pill>
            <h2>Operations, service &amp; performance</h2>
            <p className="lead">The monitoring layer. Returns, damage, service cases and term changes affect proceeds far more than clicks.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section exs-page">
        <div className="container">
          <div className="exs-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Ramadan, cooling &amp; Saudi peaks</h2>
            <p className="lead">The calendar runs on Ramadan and Eid, summer cooling, National Day, back to school and November — planned with compliance finished before demand.</p>
          </div>
          <div className="exs-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="exs-timeline-item">
                <h4 className="exs-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right exs-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="exs-ops-grid">
            {campaignCards.map((c) => (
              <article className="exs-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="exs-closing">Summer is won on compliance finished months earlier, not on air conditioners clearing customs during the heatwave.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft exs-page">
        <div className="container">
          <div className="exs-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our eXtra growth process</h2>
            <p className="lead">Six steps, with route and compliance deliberately first. Promoting stock you may not be allowed to sell is effort spent in the wrong order.</p>
          </div>
          <div className="exs-steps-grid">
            {steps.map((st) => (
              <article className="exs-step-card" key={st.num}>
                <p className="exs-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="exs-closing">Listing more models only helps if each one is allowed, compliant and serviceable. Route and net come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section exs-page">
        <div className="container">
          <div className="exs-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>eXtra services by business goal</h2>
            <p className="lead">Start from the outcome: the real route in, a clean Saudi entry, or appliances sold with service.</p>
          </div>
          <div className="exs-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`exs-compare-row${i % 2 === 1 ? " exs-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft exs-page">
        <div className="container">
          <div className="exs-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for eXtra</h2>
            <p className="lead">Eight reasons you can check. Ask us which categories we would refuse to forecast until the route is confirmed, and why — that answer tells you more than a portfolio.</p>
          </div>
          <div className="exs-why-grid">
            {whyUs.map((w) => (
              <article className="exs-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section exs-page">
        <div className="container">
          <div className="exs-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>eXtra results &amp; case studies</h2>
            <p className="lead">Three illustrative engagement patterns for appliances, devices and kitchen lines — directional outcomes only, never guaranteed access, approval or sales. Full write-ups on the case studies page.</p>
          </div>
          <div className="exs-case-grid">
            {cases.map((c) => (
              <article className="exs-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="exs-case-sub">{c.sub}</p>
                <Image className="exs-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="exs-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="exs-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="exs-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="exs-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="exs-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="exs-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="exs-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row exs-case-btns">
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
      <section className="section exs-page">
        <div className="container">
          <div className="exs-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>eXtra FAQs</h2>
            <p className="lead">Eight questions that come up in most eXtra conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section exs-page final-cta-blue exs-cta">
        <div className="container">
          <h2>Approach Saudi retail with the route verified</h2>
          <p className="lead">Book an eXtra audit. We will verify the route for your category, review compliance, Arabic catalogue, warranty, installation and riyal economics, and tell you which lines belong here, which belong on a marketplace, and which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row exs-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book an eXtra audit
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

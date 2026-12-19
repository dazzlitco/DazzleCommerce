import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Cartlow Seller Management | Gulf Refurbished Electronics",
  description: "Cartlow seller management for refurbished and pre-owned electronics in the UAE and Gulf: honest grading, warranty, battery and IMEI checks, data wiping, VAT, customs and counterfeit risk.",
  alternates: { canonical: "https://dazzlecommerce.com/cartlow-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/cartlow-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Cartlow Seller Management | Gulf Refurbished Electronics",
    description: "Cartlow seller management for refurbished and pre-owned electronics in the UAE and Gulf: honest grading, warranty, battery and IMEI checks, data wiping, VAT, customs and counterfeit risk.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Cartlow Seller Management | Gulf Refurbished Electronics",
    description: "Cartlow seller management for refurbished and pre-owned electronics in the UAE and Gulf: honest grading, warranty, battery and IMEI checks, data wiping, VAT, customs and counterfeit risk.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "What is Cartlow, exactly?",
    "a": "A UAE-born retailer and marketplace built around refurbished, pre-owned and open-box electronics — phones, laptops, tablets, gaming and appliances — sold across the Gulf on a promise of checked devices, warranty and lower prices than new. Shoppers arrive trading a little cosmetic perfection for value, and they punish any seller who makes that trade feel like a gamble."
  },
  {
    "q": "Can any seller list refurbished stock?",
    "a": "Treat the route as approved and conditional, and verify current seller terms, categories and quality requirements before buying stock for the channel. Refurbished retail lives on trust, so grading standards, warranty obligations and returns handling are likely to be specified — and meeting them is the entry ticket, not paperwork afterwards."
  },
  {
    "q": "How honest must grading be?",
    "a": "Completely, and to a written standard. Screen marks, frame dents, replaced parts, battery health, Face ID or fingerprint faults, camera spots and missing accessories belong in the grade and the listing. A device graded excellent that arrives tired does not produce a discount conversation; it produces a return, a refund and a rating."
  },
  {
    "q": "What checks matter before a phone is listed?",
    "a": "IMEI and serial verification, activation and account locks cleared, network and SIM behaviour, battery health measured rather than guessed, cameras, speakers, buttons and charging tested, and the previous owner's data properly wiped. We build that checklist into intake, because one locked or unwiped phone costs more than a week of testing."
  },
  {
    "q": "How do warranty and returns generally work?",
    "a": "Under the current platform and seller terms, with refurbished warranty expectations at the centre. The commercial question is who funds repairs, replacements and return shipping, and how fast. We model warranty cost by model and grade from your own failure history, never as an afterthought."
  },
  {
    "q": "What about Gulf VAT, customs and grey imports?",
    "a": "Devices move across UAE, Saudi and wider GCC borders with VAT, customs and product-compliance consequences that vary by country and category, and grey or regionally mismatched stock can bring warranty, network and plug problems with it. We verify the current position per destination with your advisers before stock moves."
  },
  {
    "q": "How serious is counterfeit risk?",
    "a": "Real, especially in accessories, parts and fashionable devices. Counterfeit screens, batteries and chargers, cloned serials and resealed tired stock all circulate in refurbished supply chains. Provenance, parts discipline and quarantine rules protect the account; a cheap intake batch is expensive if it ends the channel."
  },
  {
    "q": "What sells best here?",
    "a": "Recognisable phones and laptops in genuinely good grades, honestly priced against new, with battery health and warranty stated up front. Anonymous accessories and tired devices in optimistic grades compete on price alone and usually lose to their own return rate."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-mobile-screen",
    "value": "Refurbished",
    "label": "Phones, laptops, gaming"
  },
  {
    "icon": "fa-solid fa-list-check",
    "value": "Graded",
    "label": "Condition to a standard"
  },
  {
    "icon": "fa-solid fa-shield-halved",
    "value": "Warranty",
    "label": "Trust is the product"
  },
  {
    "icon": "fa-solid fa-globe",
    "value": "Gulf",
    "label": "UAE & GCC, VAT-aware"
  }
];

const heroChecks = [
  "Grading honesty as the operating system: battery health measured, faults and replaced parts stated, IMEI and locks checked before listing",
  "Data wiping, provenance and parts discipline built into intake — counterfeit and grey risk quarantined, never listed",
  "Approved seller route, warranty cost and GCC VAT and customs verified per destination before stock moves"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "Grades by optimism",
    "body": "Tired devices listed excellent, discovered on delivery."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "Battery health guessed",
    "body": "The number phone buyers ask first, invented."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Locked phones in intake",
    "body": "Activation and account locks found by the customer."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Data not properly wiped",
    "body": "A stranger's photos as your quality control."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Counterfeit parts, real returns",
    "body": "Cheap screens and batteries failing in weeks."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Grey stock, wrong region",
    "body": "Network, plug and warranty surprises across borders."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Warranty cost unmodelled",
    "body": "Repairs funded from margin that never existed."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Open marketplace assumed",
    "body": "Stock bought before approved terms are confirmed."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "VAT and customs improvised",
    "body": "Gulf borders treated as one country."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Accessories missing, unmentioned",
    "body": "Charger and cable argued about after delivery."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "New-price comparison ignored",
    "body": "Refurbished priced where new makes more sense."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Failures without analysis",
    "body": "The same models returning for the same faults."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Cartlow Seller Approval & Account",
    "href": "/ecommerce-management/",
    "body": "Current seller terms, grading and warranty requirements verified, then run inside them."
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Refurbished Catalogue & Grading",
    "body": "Devices tested, wiped, graded and described to a written standard."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Cartlow Search & Discovery",
    "href": "/ecommerce-seo/",
    "body": "Models, storage, grades and terms Gulf buyers actually search."
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Pricing Against New",
    "href": "/ecommerce-ppc/",
    "body": "Grade pricing after fees, warranty, returns and VAT."
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Launch & Seasonal Timing",
    "body": "New-model launches, Ramadan, back to school and November planned ahead."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Condition Photography & Creative",
    "href": "/ecommerce-creative-content/",
    "body": "Screens, frames and faults shown in honest light."
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Listing Conversion & Trust",
    "href": "/conversion-rate-optimization/",
    "body": "Battery health, warranty and checks that close cautious buyers."
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Channel Choice",
    "href": "/ecommerce-marketing/",
    "body": "Net by model and grade, and honest routing between Cartlow, marketplaces and direct."
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Model and grade demand across the Gulf",
      "Current seller, grading and warranty terms",
      "VAT, customs and compliance by destination"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Device Content",
    "items": [
      "Model, storage, colour and region exact",
      "Battery health and replaced parts stated",
      "Faults photographed, grade explained",
      "What is in the box, precisely"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalogue Structure",
    "items": [
      "Grades separated, never blended",
      "Serial-level stock where condition varies",
      "Locked or suspect units quarantined",
      "Dead models repriced or withdrawn"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Returns and warranty by model and grader",
      "Prices moved when new models land",
      "Slow grades bundled or cleared",
      "Testing escapes traced and fixed"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Intake tested, wiped and graded to standard",
    "IMEI, locks and provenance checked",
    "Prices set against new, by grade"
  ],
  [
    "Dispatch documented serial by serial",
    "Warranty and returns answered fast",
    "Arabic and English support where buyers need it"
  ],
  [
    "Fees, repairs, returns and VAT reconciled",
    "Reporting on net by model and grade",
    "Exceptions — locks, failures — escalated weekly"
  ]
];

const organicLists: string[][] = [
  [
    "Exact model, storage and grade terms",
    "Battery and warranty facts in every listing",
    "Arabic and English search habits respected"
  ],
  [
    "Price believable against new and rival refurbishers",
    "Fresh grades before launch season",
    "A seller identity buyers can trust again"
  ],
  [
    "Competing refurbishers tracked model by model",
    "Launch and price-drop timing watched",
    "No grade inflation or serial baiting"
  ]
];

const paidLists: string[][] = [
  [
    "Promotion only where offered and economical",
    "Grade and price fixed before visibility",
    "Launch demand met with tested stock, not adverts"
  ],
  [
    "Ramadan, school and November campaigns planned",
    "Strong grades featured honestly",
    "Tired stock cleared, not promoted"
  ],
  [
    "Fees, warranty and returns in the margin model",
    "Budget judged on net per device",
    "Measured on kept sales, never on clicks"
  ]
];

const healthLists: string[][] = [
  [
    "Returns, warranty claims and ratings monitored",
    "Failures logged by model, part and grader",
    "Counterfeit suspicion quarantined, never listed"
  ],
  [
    "Data wiping evidenced at intake",
    "IMEI and serial records kept clean",
    "Valuable devices documented before dispatch"
  ],
  [
    "GCC VAT, customs and product rules kept current",
    "Fee and policy changes reviewed as they land",
    "Operational reporting with an exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/elc-acquisition-2.webp",
    "alt": "Black headphones, a phone, a smartwatch and a closed laptop on white",
    "title": "Phones & laptops"
  },
  {
    "img": "/images/elc-lifecycle.webp",
    "alt": "Cables, chargers and a mouse packed in a black organiser case",
    "title": "Accessories & checks"
  },
  {
    "img": "/images/walmart-tile-main.webp",
    "alt": "A games controller with colourful buttons photographed close up",
    "title": "Gaming devices"
  },
  {
    "img": "/images/ecommerce-creative-content-cadence-audio-product.webp",
    "alt": "White wired earbuds photographed on a plain background",
    "title": "Audio & parts"
  },
  {
    "img": "/images/elc-insight-retention.webp",
    "alt": "Three orange braided USB cables against a blue background",
    "title": "Cables & charging"
  },
  {
    "img": "/images/noon-tile-video.webp",
    "alt": "A phone on a tripod filming a city skyline at night",
    "title": "Cameras tested"
  },
  {
    "img": "/images/ecs-technical.webp",
    "alt": "Hands typing on a laptop showing code and analytics charts",
    "title": "Testing & data"
  },
  {
    "img": "/images/trk-packing.webp",
    "alt": "Hands packing a parcel beside a laptop and checklist",
    "title": "Dispatch"
  }
];

const creativeLists: string[][] = [
  [
    "Screen on and off, frame and ports",
    "Every mark photographed in honest light",
    "Battery health shown, not just claimed",
    "Model and storage legible"
  ],
  [
    "Replaced parts disclosed plainly",
    "Accessories included, pictured exactly",
    "Scale context for laptops and tablets",
    "No stock render standing in for condition"
  ]
];

const journeyLabels = [
  "Model search",
  "Grade & battery",
  "Warranty check",
  "Delivered & kept"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Price against new, with a floor by grade",
      "Models Gulf buyers are hunting",
      "Offers handled with rules, not panic"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Faults shown before they are found",
      "Battery, locks and parts stated",
      "Warranty explained in plain language"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Grades kept consistent, grader by grader",
      "Data wiped and evidenced",
      "Serial records behind every sale"
    ]
  },
  {
    "title": "Follow-through",
    "items": [
      "Fast dispatch, protective packaging",
      "Repairs and returns without argument",
      "Ratings protected device by device"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "Test & grade",
  "List before peak",
  "Launch peak",
  "Warranty & clearance",
  "Post-peak"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Refurbished Calendar",
    "items": [
      "New-model launches, Ramadan and Eid, back to school, November",
      "Trade-in and intake planned before launches",
      "Testing capacity booked for surges"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Pricing Mechanics",
    "items": [
      "Grade floors with warranty and returns included",
      "Repricing when new models drop",
      "Bundles for accessories that stop moving"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Store Traffic",
    "items": [
      "Strong grades and warranty leading",
      "Destinations matched to VAT and delivery reality",
      "No phantom serials or bait grades"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Peak",
    "items": [
      "Net after fees, repairs and returns",
      "Failure rates by model and part",
      "Learnings fed into the next intake"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Seller terms, grading, testing and warranty cost. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Model demand and fee economics, plus a model with failures in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A launch and seasonal calendar, with Cartlow, marketplaces and direct per line."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Testing, wiping and grading fixed before volume."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Honest grades traded at the right moments in the launch cycle."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Returns and warranty monitored weekly, then more intake only where the model works."
  }
];

const fitRows = [
  {
    "goal": "Stop condition returns",
    "fit": "Faults photographed and graded to a written standard."
  },
  {
    "goal": "Sell phones on trust",
    "fit": "Battery, IMEI and locks checked and stated."
  },
  {
    "goal": "Fund warranty properly",
    "fit": "Failure cost modelled by model and grade."
  },
  {
    "goal": "Trade launch season",
    "fit": "Intake and testing ready before new models land."
  },
  {
    "goal": "Avoid counterfeit trouble",
    "fit": "Provenance and parts discipline at intake."
  },
  {
    "goal": "Sell across the Gulf cleanly",
    "fit": "VAT and customs verified per destination."
  },
  {
    "goal": "Clear open-box stock",
    "fit": "Honest grades without damaging the main brand."
  },
  {
    "goal": "Choose the right channel",
    "fit": "Cartlow for refurbished trust, marketplaces for breadth."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-basket-shopping",
    "title": "Refurbished-First Thinking",
    "body": "We run Cartlow as checked devices and warranty, not new retail at a discount."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About Grades",
    "body": "No excellent labels on tired stock; we say the condition plainly."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Testing Discipline",
    "body": "Battery, locks and data treated as the product, because they are."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "We Protect Ratings",
    "body": "Returns, warranty and failures monitored weekly."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Calendar Discipline",
    "body": "Launches planned while testing capacity can still be booked."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "Net per device after repairs drives decisions, not clicks."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Proceeds after fees, warranty and returns — less flattering, more useful."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "Cartlow, Gulf marketplaces and direct, each used for what it is good at."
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
    "name": "Refurbished phone seller",
    "sub": "Cartlow — phones & tablets",
    "img": "/images/usa-ind-electronics.webp",
    "alt": "Dark shelving filled with headphones and cameras in an electronics store",
    "gallery": "Grades buyers believe",
    "challenge": "Good phones graded optimistically, condition returns every week.",
    "services": "Written grading standard, battery and IMEI checks, fault photography.",
    "strategy": "Serial-level listings, warranty cost in every price.",
    "result": "Firmer prices and calmer returns.",
    "metrics": [
      {
        "value": "Firmer",
        "label": "Prices"
      },
      {
        "value": "Fewer",
        "label": "Returns"
      },
      {
        "value": "Clearer",
        "label": "Grades"
      }
    ]
  },
  {
    "name": "Open-box electronics line",
    "sub": "Cartlow — open-box & gaming",
    "img": "/images/dub-commerce-mobile.webp",
    "alt": "A paper shopping bag, smartphone and payment card on a teal background",
    "gallery": "Intake disciplined",
    "challenge": "Mixed open-box stock listed fast, locks and missing accessories found by buyers.",
    "services": "Testing and wiping checklist, quarantine rules and box-content honesty.",
    "strategy": "Only checked units listed, suspect stock held back.",
    "result": "Safer sales and protected ratings.",
    "metrics": [
      {
        "value": "Safer",
        "label": "Sales"
      },
      {
        "value": "Fewer",
        "label": "Disputes"
      },
      {
        "value": "Protected",
        "label": "Ratings"
      }
    ]
  },
  {
    "name": "Laptop refurbisher",
    "sub": "Cartlow — laptops & computing",
    "img": "/images/tvv-warehouse.webp",
    "alt": "A warehouse worker checking stock with a clipboard beside shelving",
    "gallery": "Warranty funded",
    "challenge": "Laptops priced against rivals with repairs treated as surprises.",
    "services": "Failure analysis by model, parts discipline and GCC destination planning.",
    "strategy": "Grade floors that include warranty, launches timed properly.",
    "result": "Better net per device and less dead stock.",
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
        "value": "Cleaner",
        "label": "Intake"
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
    <div className="crl-card-head">
      <span className="crl-tile crl-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="crl-list-card">
      <div className="crl-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function CartlowSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero crl-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Cartlow Seller Management</Pill>
              <h1>Cartlow Seller Management for Refurbished Electronics</h1>
              <p className="lead">Cartlow built its name in the UAE and Gulf on a simple trade: refurbished, pre-owned and open-box electronics, checked and warrantied, for less than new. Everything about selling there follows from the word checked. Battery health, IMEI and activation locks, replaced parts, wiped data and an honest grade are not quality extras; they are the product, and warranty failures are a cost line, not bad luck. Add approved seller terms, GCC VAT and customs, and counterfeit parts circulating in supply chains, and this is an operations discipline long before it is a marketing one.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row crl-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Cartlow audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="crl-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/elc-specification.webp"
                  alt="A smartphone with a gradient screen beside a mouse, stylus and keyboard"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="crl-hero-stats">
                {heroStats.map((s) => (
                  <div className="crl-hero-stat" key={s.label}>
                    <span className="crl-hero-stat-icon">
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
      <section className="section crl-page">
        <div className="container">
          <div className="crl-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Cartlow seller challenges we solve</h2>
            <p className="lead">Most losses here are grading, testing and warranty problems dressed up as marketing ones. Gulf buyers forgive a scratch they were shown; they punish a tired battery they discover, in returns and ratings.</p>
          </div>
          <div className="crl-prob-grid">
            {problems.map((pr) => (
              <article className="crl-prob-card" key={pr.title}>
                <span className="crl-tile crl-tile-orange crl-tile-lg">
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
      <section className="section section-soft crl-page">
        <div className="container">
          <div className="crl-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Cartlow services</h2>
            <p className="lead">Eight services in the order refurbished retail judges you: approved terms and testing first, then grades, pricing, launches and channel mix.</p>
          </div>
          <div className="crl-services-grid">
            {services.map((sv) => (
              <article className="crl-service-card" key={sv.num}>
                <p className="crl-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="crl-closing">Comparing refurbished and Gulf channels? See <Link href="/back-market-seller-management/">Back Market</Link>, <Link href="/refurbed-seller-management/">refurbed</Link>, <Link href="/swappa-seller-management/">Swappa</Link> and <Link href="/noon-seller-management/">noon</Link>, or see <Link href="/platforms/">all 484 platforms we support</Link>.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft crl-page">
        <div className="container">
          <div className="crl-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Refurbished device operations</h2>
            <p className="lead">Daily operations for individual devices — intake tested and wiped, serials documented, warranty answered fast, borders handled cleanly.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="crl-closing">The same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, with a testing and grading gate in front of it.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section crl-page">
        <div className="container">
          <div className="crl-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Grading, testing &amp; listing optimization</h2>
            <p className="lead">Model, storage, battery, parts and faults are the listing. In refurbished electronics, a small condition omission is not a conversion leak; it is a refund with shipping attached.</p>
          </div>
          <div className="crl-ops-grid">
            {catalogCards.map((c) => (
              <article className="crl-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="crl-closing">On many intakes we review, the real grading standard lives in one technician's head. Writing it down is safer and better converting.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft crl-page">
        <div className="container">
          <div className="crl-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Cartlow search &amp; discovery</h2>
            <p className="lead">Discovery is model, storage and grade. Buyers hunt specific devices and compare against new, so exact terms and visible checks matter more than volume.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="crl-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  crl-page">
        <div className="container">
          <div className="crl-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Cartlow pricing, warranty &amp; visibility</h2>
            <p className="lead">Visibility matters less than a grade price that survives fees, warranty repairs, returns and VAT in the destination country.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="crl-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page; here, device economics are the skill.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft crl-page">
        <div className="container">
          <div className="crl-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Condition photography &amp; creative</h2>
            <p className="lead">Photographs are the condition report. Eight asset types below — illustrative pool photography, not platform screenshots — in the order they usually matter.</p>
          </div>
          <div className="crl-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="crl-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="crl-bullets-card">
            <div className="crl-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="crl-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section crl-page crl-navy">
        <div className="container">
          <div className="crl-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion from model search to kept device</h2>
            <p className="lead">Conversion is being the seller whose grade is believed, battery is real, warranty is clear and device arrives exactly as described.</p>
          </div>
          <div className="crl-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="crl-journey-item">
                <h4 className="crl-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right crl-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="crl-conv-grid">
            {conversionCards.map((c) => (
              <article className="crl-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list crl-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="crl-closing crl-closing-navy">An honest scratch photographed well is worth more than an excellent grade nobody believes. Trust quietly out-earns visibility.</p>
        </div>
      </section>

      {/* 10. Trust and Safety */}
      <section className="section  crl-page">
        <div className="container">
          <div className="crl-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Trust &amp; Safety
            </Pill>
            <h2>Operations, counterfeits &amp; seller performance</h2>
            <p className="lead">The monitoring layer. Returns, warranty claims, counterfeit risk and testing escapes affect proceeds far more than clicks.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section crl-page">
        <div className="container">
          <div className="crl-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Launches, Ramadan &amp; Gulf peaks</h2>
            <p className="lead">The calendar runs on new-model launches, Ramadan and Eid, back to school and November — planned with intake tested before demand.</p>
          </div>
          <div className="crl-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="crl-timeline-item">
                <h4 className="crl-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right crl-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="crl-ops-grid">
            {campaignCards.map((c) => (
              <article className="crl-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="crl-closing">Launch peaks are won on devices tested weeks earlier, not on intake graded during the rush.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft crl-page">
        <div className="container">
          <div className="crl-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Cartlow growth process</h2>
            <p className="lead">Six steps, with testing and grading deliberately first. Promoting devices that come back is effort spent in the wrong order.</p>
          </div>
          <div className="crl-steps-grid">
            {steps.map((st) => (
              <article className="crl-step-card" key={st.num}>
                <p className="crl-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="crl-closing">Listing more devices only helps if each one stays sold. Testing and net per device come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section crl-page">
        <div className="container">
          <div className="crl-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Cartlow services by business goal</h2>
            <p className="lead">Start from the outcome: fewer condition returns, phones sold on trust, or warranty funded properly.</p>
          </div>
          <div className="crl-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`crl-compare-row${i % 2 === 1 ? " crl-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft crl-page">
        <div className="container">
          <div className="crl-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Cartlow</h2>
            <p className="lead">Eight reasons you can check. Ask us which intake batches we would refuse to list at all, and why — that answer tells you more than a portfolio.</p>
          </div>
          <div className="crl-why-grid">
            {whyUs.map((w) => (
              <article className="crl-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section crl-page">
        <div className="container">
          <div className="crl-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Cartlow results &amp; case studies</h2>
            <p className="lead">Three illustrative engagement patterns for phones, open-box and laptops — directional outcomes only, never guaranteed approval, sales or failure rates. Full write-ups on the case studies page.</p>
          </div>
          <div className="crl-case-grid">
            {cases.map((c) => (
              <article className="crl-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="crl-case-sub">{c.sub}</p>
                <Image className="crl-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="crl-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="crl-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="crl-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="crl-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="crl-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="crl-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="crl-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row crl-case-btns">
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
      <section className="section crl-page">
        <div className="container">
          <div className="crl-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Cartlow FAQs</h2>
            <p className="lead">Eight questions that come up in most Cartlow conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section crl-page final-cta-blue crl-cta">
        <div className="container">
          <h2>Sell refurbished electronics buyers can trust</h2>
          <p className="lead">Book a Cartlow audit. We will review seller terms, testing, grading, battery and lock checks, warranty cost, GCC tax and counterfeit exposure, and tell you which stock belongs here, which belongs elsewhere, and which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row crl-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Cartlow audit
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

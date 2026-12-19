import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Kufar Seller Management | Belarus Classifieds",
  description: "Kufar seller management for Belarus classifieds: Russian and Belarusian listings, local C2C realities, sanctions and payment restrictions, scam prevention, no escrow assumed, and lawful planning.",
  alternates: { canonical: "https://dazzlecommerce.com/kufar-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/kufar-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Kufar Seller Management | Belarus Classifieds",
    description: "Kufar seller management for Belarus classifieds: Russian and Belarusian listings, local C2C realities, sanctions and payment restrictions, scam prevention, no escrow assumed, and lawful planning.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Kufar Seller Management | Belarus Classifieds",
    description: "Kufar seller management for Belarus classifieds: Russian and Belarusian listings, local C2C realities, sanctions and payment restrictions, scam prevention, no escrow assumed, and lawful planning.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "What is Kufar?",
    "a": "Belarus's best-known classifieds platform: used and new goods, cars, property, jobs and services listed by private people and local businesses, searched by city, in Russian with Belarusian present in the market. It is classifieds at heart — listings, messages, phone calls and meetings — not a checkout marketplace with fulfilment attached."
  },
  {
    "q": "Can a foreign business sell there?",
    "a": "Assume not until proven otherwise, lawfully. Belarus is subject to extensive sanctions, banking and payment restrictions are severe, card, courier and platform access are limited, and local entity, tax, language and consumer rules apply. Take specialist legal advice in your own jurisdiction first. We do not help evade sanctions, route payments through intermediaries, or disguise origin or ownership — ever."
  },
  {
    "q": "Who is this page actually for?",
    "a": "Businesses and sellers already lawfully operating inside Belarus, and companies assessing honestly whether the channel is open to them at all. For most international brands the correct answer today is to sell in open markets instead, and we will say so plainly."
  },
  {
    "q": "Is there escrow or buyer protection?",
    "a": "Do not assume any. Classifieds transactions are typically arranged between the parties — meeting, inspecting, cash or local transfer, or domestic delivery under whatever current platform features exist. Verify what is actually offered today, and design every process as if the platform will not hold the money, because usually it will not."
  },
  {
    "q": "How do fees generally work?",
    "a": "Listing, promotion and business-account charges under the current local terms, varying by category — cars, property and jobs are different economies from used goods. We model cost per genuine enquiry and per completed local sale, including staff time answering messages, which is where classifieds budgets quietly die."
  },
  {
    "q": "What about scams?",
    "a": "They are the daily risk: fake payment and delivery links, overpayment stories, phishing messages imitating the platform, stolen-goods and document problems in cars and electronics, and meetings that should never happen alone with valuables. Keep communication documented, never enter card details into links sent in chat, verify payment in your own banking app, and meet safely."
  },
  {
    "q": "What language and locality are needed?",
    "a": "Russian first, Belarusian respected and used where your buyers use it, prices in Belarusian rubles, and city-level reality: Minsk is not the whole country, and delivery, inspection and trust all work locally. Machine-translated listings from abroad convince nobody."
  },
  {
    "q": "What sells well, and what should stay off?",
    "a": "Cars, property, electronics, furniture, clothing, tools and local services with honest condition and good photographs. Anything sanctioned, restricted, counterfeit, undocumented or impossible to inspect and deliver locally should not be listed at all."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-list",
    "value": "Classifieds",
    "label": "Goods, cars, property"
  },
  {
    "icon": "fa-solid fa-location-dot",
    "value": "Local",
    "label": "City by city in Belarus"
  },
  {
    "icon": "fa-solid fa-scale-balanced",
    "value": "Restricted",
    "label": "Sanctions & payments"
  },
  {
    "icon": "fa-solid fa-shield-halved",
    "value": "No escrow",
    "label": "Assumed, ever"
  }
];

const heroChecks = [
  "Lawfulness first: sanctions, banking, payment and eligibility assessed before any listing, with no evasion of any kind",
  "Classifieds economics counted properly — listing and promotion costs, message-handling time, no-shows and local delivery",
  "Scam prevention as an operating system: no escrow assumed, payment verified independently, meetings kept safe"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "Foreign access assumed",
    "body": "Plans built before sanctions and banking reality is checked."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "Escrow imagined",
    "body": "Money expected from a platform that never held it."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Fake delivery links",
    "body": "Card details entered into chat-sent phishing pages."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Condition by optimism",
    "body": "Defects discovered at the meeting, sale lost."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Message time uncounted",
    "body": "Staff hours spent on enquiries that never buy."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion without maths",
    "body": "Boosted listings in categories that cannot pay."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Photographs in the dark",
    "body": "Cars, rooms and goods guessed at by buyers."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Minsk treated as Belarus",
    "body": "Regional buyers, prices and delivery ignored."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Documents untested",
    "body": "Cars and electronics with papers nobody checked."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Meetings handled casually",
    "body": "Valuables and cash with strangers, alone."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "Stale listings left live",
    "body": "Sold items still generating calls and distrust."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "No-shows without analysis",
    "body": "The same time-wasters every week."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Kufar Account & Compliance Management",
    "href": "/ecommerce-management/",
    "body": "Eligibility, local entity, current terms and business account."
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Classifieds Listings & Condition",
    "body": "Honest Russian listings, documents, defects and city detail."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Kufar Search & Discovery",
    "href": "/ecommerce-seo/",
    "body": "Category, city, brand and terms Belarusian buyers search."
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Pricing & Promotion Economics",
    "href": "/ecommerce-ppc/",
    "body": "Ruble pricing and boosts judged per genuine enquiry."
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Seasonal & Category Timing",
    "body": "Cars, property, study, winter and holiday demand planned."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Listing Photography & Creative",
    "href": "/ecommerce-creative-content/",
    "body": "Daylight, defects shown, scale and documents legible."
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Enquiry Conversion",
    "href": "/conversion-rate-optimization/",
    "body": "Fast answers, inspection arranged, no-shows reduced."
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Channel Choice",
    "href": "/ecommerce-marketing/",
    "body": "Cost per completed sale, and honest routing between Kufar, local retail and direct."
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Eligibility, sanctions and payment position first",
      "Demand by category and city",
      "Current listing and promotion charges"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Condition, defects and documents in Russian",
      "Price in rubles, negotiability stated",
      "City, inspection and delivery reality",
      "Photographs of the actual item, today"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Account Structure",
    "items": [
      "Categories and cities kept clean",
      "Sold listings removed immediately",
      "Business and private stock never confused",
      "Dead listings repriced or retired"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Enquiries, no-shows and sales by listing",
      "Promotion judged per completed sale",
      "Prices reviewed against local comparables",
      "Scam patterns briefed and logged"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Lawful local presence, banking and tax position",
    "Items inspected and documented before listing",
    "Safe meeting and payment procedures written"
  ],
  [
    "Messages and calls answered fast in Russian",
    "Inspections arranged, no-shows chased once",
    "Payment verified in your own banking app"
  ],
  [
    "Listing, promotion and staff time reconciled",
    "Reporting on cost per completed sale",
    "Exceptions — scams, disputes, documents — escalated weekly"
  ]
];

const organicLists: string[][] = [
  [
    "Exact category, brand and city terms",
    "Condition and documents in every listing",
    "Russian search language, Belarusian where used"
  ],
  [
    "Fresh listings, sold ones removed",
    "A local seller identity worth trusting",
    "Prices positioned against real comparables"
  ],
  [
    "Competing listings tracked city by city",
    "Seasonal demand watched",
    "No bait pricing or phantom items"
  ]
];

const paidLists: string[][] = [
  [
    "Promotion only where the category can pay",
    "Price and photographs fixed before boosts",
    "Peak demand met with real stock, not adverts"
  ],
  [
    "Cars, property and seasonal moments",
    "Best-documented items leading",
    "Tired listings repriced, not boosted"
  ],
  [
    "Listing, promotion and staff time in the model",
    "Budget kept honest against local demand",
    "Measured on completed sales, never on views"
  ]
];

const healthLists: string[][] = [
  [
    "Scam attempts, disputes and no-shows monitored",
    "Document and condition claims logged",
    "Counterfeit or restricted goods never listed"
  ],
  [
    "Sanctions, banking and platform changes watched",
    "No payment workarounds, ever",
    "Meetings and valuables handled safely"
  ],
  [
    "Tax and consumer duties kept correct locally",
    "Fee and policy changes reviewed as they land",
    "Operational reporting with an exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/aut-catalog.webp",
    "alt": "A vehicle parked beside warehouse shelves stacked with boxes",
    "title": "Cars & documents"
  },
  {
    "img": "/images/elc-acquisition-2.webp",
    "alt": "Wireless headphones beside a closed laptop",
    "title": "Electronics"
  },
  {
    "img": "/images/fur-merchandising.webp",
    "alt": "A styled living room with a white sofa and armchairs",
    "title": "Furniture & home"
  },
  {
    "img": "/images/uk-ind-fashion.webp",
    "alt": "Clothing rails of colourful dresses and shirts in a fashion studio",
    "title": "Clothing"
  },
  {
    "img": "/images/case-kitchenary.webp",
    "alt": "Red enamel pots on a gas hob in a bright kitchen",
    "title": "Home goods"
  },
  {
    "img": "/images/trk-packing.webp",
    "alt": "Hands packing a parcel beside a laptop and checklist",
    "title": "Local delivery"
  },
  {
    "img": "/images/fsh-insight-retention.webp",
    "alt": "A hand holding a phone showing a shopping app",
    "title": "Messages & calls"
  },
  {
    "img": "/images/uk-ind-home.webp",
    "alt": "Bright living room with a grey sofa, shelving and garden views",
    "title": "Property"
  }
];

const creativeLists: string[][] = [
  [
    "Actual item, today, in daylight",
    "Every defect photographed plainly",
    "Documents and serials where safe",
    "Scale and dimensions made clear"
  ],
  [
    "Cars from all sides, interior and dash",
    "Rooms wide, bright and unretouched",
    "No borrowed or catalogue photographs",
    "Nothing between buyer and condition"
  ]
];

const journeyLabels = [
  "City search",
  "Condition & price",
  "Message & inspection",
  "Paid & collected"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Price against local comparables",
      "Negotiability stated, floor known",
      "Categories your city actually buys"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Defects shown before they are found",
      "Documents and history ready",
      "Russian answers that settle questions"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "No escrow assumed, payment verified",
      "Safe meetings, documented handover",
      "Scam links recognised and refused"
    ]
  },
  {
    "title": "Follow-through",
    "items": [
      "Item as described at inspection",
      "Sold listings removed at once",
      "Local reputation protected sale by sale"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "Inspect & document",
  "List",
  "Seasonal peak",
  "Enquiries & sales",
  "Post-peak"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Local Calendar",
    "items": [
      "Cars, property, study, winter and holidays",
      "Stock documented before demand",
      "Regional timing, not only Minsk"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Pricing Mechanics",
    "items": [
      "Ruble pricing with staff time inside",
      "Promotion caps by category",
      "No bait prices or phantom bargains"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Listing Traffic",
    "items": [
      "Best-documented items leading",
      "Local trust addressed specifically",
      "Fresh listings, dead ones removed"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Peak",
    "items": [
      "Cost per completed sale, honestly",
      "No-shows and scams by category",
      "Learnings fed into the next listings"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Eligibility, sanctions and payment position, categories and cost per sale. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "City demand and promotion economics, plus a model with staff time in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A local calendar, with Kufar, retail and direct decided per category."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Condition, documents and photography fixed before volume."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Seasonal listings and local identity, at classifieds scale."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Scams, no-shows and net monitored weekly, then more listings only where sales complete."
  }
];

const fitRows = [
  {
    "goal": "Know if you may sell at all",
    "fit": "Sanctions, banking and eligibility assessed first, lawfully."
  },
  {
    "goal": "Stop scam losses",
    "fit": "No escrow assumed, links refused, payment verified."
  },
  {
    "goal": "Sell cars with papers",
    "fit": "Documents, defects and history presented properly."
  },
  {
    "goal": "Cut message waste",
    "fit": "Listings that answer questions before they are asked."
  },
  {
    "goal": "Price promotion properly",
    "fit": "Boosts judged per completed sale."
  },
  {
    "goal": "Reach beyond Minsk",
    "fit": "City-level pricing, delivery and trust."
  },
  {
    "goal": "Keep listings clean",
    "fit": "Sold items removed, reputation protected."
  },
  {
    "goal": "Choose the right channel",
    "fit": "Kufar for local classifieds, other routes for retail scale."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-basket-shopping",
    "title": "Classifieds-First Thinking",
    "body": "We run Kufar as local listings and meetings, not checkout retail."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Lawful, Without Exception",
    "body": "No sanctions evasion, no payment workarounds, no disguised origin."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Condition Discipline",
    "body": "Defects and documents treated as the product, because they are."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "We Protect Sellers",
    "body": "Scams, no-shows and disputes monitored weekly."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Calendar Discipline",
    "body": "Seasons planned while stock can be documented."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "Cost per completed sale drives decisions, not views."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Proceeds after promotion and staff time — less flattering, more useful."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "Classifieds, local retail and direct, each used lawfully for what it is good at."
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
    "name": "Local car seller",
    "sub": "Kufar — cars & documents",
    "img": "/images/aut-hero.webp",
    "alt": "A mechanic inspecting a car engine in a workshop",
    "gallery": "Papers before promotion",
    "challenge": "Good cars losing buyers to vague listings and untested documents.",
    "services": "Document checks, defect photography and city pricing.",
    "strategy": "Promotion only on cars ready to inspect.",
    "result": "Fewer wasted viewings.",
    "metrics": [
      {
        "value": "Fewer",
        "label": "No-shows"
      },
      {
        "value": "Cleaner",
        "label": "Documents"
      },
      {
        "value": "Firmer",
        "label": "Prices"
      }
    ]
  },
  {
    "name": "Furniture and home seller",
    "sub": "Kufar — local goods",
    "img": "/images/fur-acquisition.webp",
    "alt": "A furnished living room with artwork on the wall",
    "gallery": "Messages that convert",
    "challenge": "Staff hours spent answering questions listings should have settled.",
    "services": "Dimensions, condition and delivery stated in Russian.",
    "strategy": "Sold listings removed, safe handover procedures.",
    "result": "Better cost per sale.",
    "metrics": [
      {
        "value": "Better",
        "label": "Cost per sale"
      },
      {
        "value": "Faster",
        "label": "Answers"
      },
      {
        "value": "Safer",
        "label": "Handovers"
      }
    ]
  },
  {
    "name": "Foreign brand assessment",
    "sub": "Kufar — eligibility review",
    "img": "/images/lon-channel-store.webp",
    "alt": "A seller packing online orders among stacked boxes",
    "gallery": "The honest no",
    "challenge": "An international seller assuming classifieds meant easy access.",
    "services": "Sanctions, banking and payment review with legal referral.",
    "strategy": "Channel paused lawfully, budget routed to open markets.",
    "result": "Money and risk saved.",
    "metrics": [
      {
        "value": "Lawful",
        "label": "Decision"
      },
      {
        "value": "Saved",
        "label": "Budget"
      },
      {
        "value": "Open",
        "label": "Markets"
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
    <div className="kuf-card-head">
      <span className="kuf-tile kuf-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="kuf-list-card">
      <div className="kuf-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function KufarSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero kuf-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Kufar Seller Management</Pill>
              <h1>Kufar Seller Management for Local Classifieds in Belarus</h1>
              <p className="lead">Kufar is Belarus's classifieds marketplace: goods, cars, property, jobs and services listed by private people and local businesses, searched city by city, and completed through messages, inspections and meetings — with no escrow to assume. Before any listing comes law. Sanctions, banking and payment restrictions mean most foreign businesses cannot operate there in any normal lawful way, and we will not help evade that. For sellers lawfully inside Belarus, the work is honest Russian listings, documents and defects shown, scam-proof procedures, and promotion judged per completed sale rather than per view.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row kuf-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Kufar audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="kuf-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/uk-channel-market.webp"
                  alt="A warehouse worker reaching for boxes on tall red shelving"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="kuf-hero-stats">
                {heroStats.map((s) => (
                  <div className="kuf-hero-stat" key={s.label}>
                    <span className="kuf-hero-stat-icon">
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
      <section className="section kuf-page">
        <div className="container">
          <div className="kuf-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Kufar seller challenges we solve</h2>
            <p className="lead">Most losses here are eligibility, scam and condition problems dressed up as marketing ones. A boosted listing that ends in a phishing link or a failed inspection is not a traffic problem.</p>
          </div>
          <div className="kuf-prob-grid">
            {problems.map((pr) => (
              <article className="kuf-prob-card" key={pr.title}>
                <span className="kuf-tile kuf-tile-orange kuf-tile-lg">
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
      <section className="section section-soft kuf-page">
        <div className="container">
          <div className="kuf-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Kufar services</h2>
            <p className="lead">Eight services in the order this channel judges you: lawfulness and safety, documented listings, then promotion, seasons and channel mix.</p>
          </div>
          <div className="kuf-services-grid">
            {services.map((sv) => (
              <article className="kuf-service-card" key={sv.num}>
                <p className="kuf-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="kuf-closing">Comparing classifieds and regional routes? See <Link href="/olx-seller-management/">OLX</Link>, <Link href="/avito-seller-management/">Avito</Link>, <Link href="/kaspi-seller-management/">Kaspi</Link> and <Link href="/allegro-seller-management/">Allegro</Link>, or see <Link href="/platforms/">all 484 platforms we support</Link>.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft kuf-page">
        <div className="container">
          <div className="kuf-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Local classifieds operations</h2>
            <p className="lead">Daily operations for classifieds — items inspected before listing, Russian messages answered fast, payment verified independently, meetings kept safe.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="kuf-closing">The same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, with a lawfulness-and-safety gate in front of it.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section kuf-page">
        <div className="container">
          <div className="kuf-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Listing, condition &amp; document optimization</h2>
            <p className="lead">Condition, defects, documents and city are the listing. In classifieds, a small omission is not a conversion leak; it is a wasted journey.</p>
          </div>
          <div className="kuf-ops-grid">
            {catalogCards.map((c) => (
              <article className="kuf-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="kuf-closing">On many accounts we review, the real condition standard lives in one person's head. Writing it down is safer and better converting.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft kuf-page">
        <div className="container">
          <div className="kuf-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Kufar search &amp; city discovery</h2>
            <p className="lead">Discovery is category, brand, city and price. Buyers hunt something near them today, so accurate Russian terms matter more than volume.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="kuf-closing">Classifieds search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  kuf-page">
        <div className="container">
          <div className="kuf-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Kufar pricing, promotion &amp; enquiries</h2>
            <p className="lead">Promotion matters less than a ruble price and a listing that survive staff time, no-shows and local comparables.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="kuf-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page; here, cost per completed sale is the skill.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft kuf-page">
        <div className="container">
          <div className="kuf-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Listing photography &amp; creative</h2>
            <p className="lead">Photographs must show the actual item, defects included. Eight asset types below — illustrative pool photography, not platform screenshots — in the order they usually matter.</p>
          </div>
          <div className="kuf-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="kuf-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="kuf-bullets-card">
            <div className="kuf-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="kuf-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section kuf-page kuf-navy">
        <div className="container">
          <div className="kuf-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion from city search to a safe handover</h2>
            <p className="lead">Conversion is being the local seller whose condition is believed, documents are ready and handover is safe.</p>
          </div>
          <div className="kuf-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="kuf-journey-item">
                <h4 className="kuf-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right kuf-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="kuf-conv-grid">
            {conversionCards.map((c) => (
              <article className="kuf-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list kuf-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="kuf-closing kuf-closing-navy">An honest defect photographed well is worth more than a perfect claim nobody believes at inspection. Trust quietly out-earns visibility.</p>
        </div>
      </section>

      {/* 10. Trust and Safety */}
      <section className="section  kuf-page">
        <div className="container">
          <div className="kuf-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Trust &amp; Safety
            </Pill>
            <h2>Operations, scams &amp; seller performance</h2>
            <p className="lead">The monitoring layer. Scam attempts, sanctions and banking changes, no-shows and disputes affect proceeds far more than views.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section kuf-page">
        <div className="container">
          <div className="kuf-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Cars, property &amp; seasonal demand</h2>
            <p className="lead">The calendar runs on cars, property, study, winter and holidays — with stock documented before demand, city by city.</p>
          </div>
          <div className="kuf-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="kuf-timeline-item">
                <h4 className="kuf-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right kuf-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="kuf-ops-grid">
            {campaignCards.map((c) => (
              <article className="kuf-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="kuf-closing">Seasonal peaks are won on stock documented weeks earlier, not on listings rushed up during demand.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft kuf-page">
        <div className="container">
          <div className="kuf-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Kufar growth process</h2>
            <p className="lead">Six steps, with lawfulness and scam prevention deliberately first. Promoting listings you cannot lawfully or safely complete is effort in the wrong order.</p>
          </div>
          <div className="kuf-steps-grid">
            {steps.map((st) => (
              <article className="kuf-step-card" key={st.num}>
                <p className="kuf-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="kuf-closing">More listings only help if sales complete safely and lawfully. Eligibility and cost per sale come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section kuf-page">
        <div className="container">
          <div className="kuf-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Kufar services by business goal</h2>
            <p className="lead">Start from the outcome: eligibility known, scams stopped, or promotion finally judged per completed sale.</p>
          </div>
          <div className="kuf-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`kuf-compare-row${i % 2 === 1 ? " kuf-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft kuf-page">
        <div className="container">
          <div className="kuf-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Kufar</h2>
            <p className="lead">Eight reasons you can check. Ask us which items we would refuse to list at all, and why — that answer tells you more than a portfolio.</p>
          </div>
          <div className="kuf-why-grid">
            {whyUs.map((w) => (
              <article className="kuf-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section kuf-page">
        <div className="container">
          <div className="kuf-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Kufar results &amp; case studies</h2>
            <p className="lead">Three illustrative engagement patterns for car, home and eligibility work — directional outcomes only, never guaranteed sales or access. Full write-ups on the case studies page.</p>
          </div>
          <div className="kuf-case-grid">
            {cases.map((c) => (
              <article className="kuf-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="kuf-case-sub">{c.sub}</p>
                <Image className="kuf-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="kuf-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="kuf-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="kuf-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="kuf-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="kuf-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="kuf-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="kuf-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row kuf-case-btns">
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
      <section className="section kuf-page">
        <div className="container">
          <div className="kuf-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Kufar FAQs</h2>
            <p className="lead">Eight questions that come up in most Kufar conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section kuf-page final-cta-blue kuf-cta">
        <div className="container">
          <h2>Sell locally in Belarus, lawfully and safely</h2>
          <p className="lead">Book a Kufar audit. We will review eligibility, sanctions and payment position, listings, documents, scam exposure and promotion costs, and tell you whether the channel is lawfully open to you at all — and if it is, which two things to fix first.</p>
          <div className="btn-row kuf-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Kufar audit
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

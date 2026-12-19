import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Swappa Seller Management | Used Phones & Tech Marketplace",
  description: "Swappa seller management for used phones and tech: ESN and IMEI checks, no broken devices, honest grading, carrier and unlock status, pricing and buyer protection.",
  alternates: { canonical: "https://dazzlecommerce.com/swappa-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/swappa-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Swappa Seller Management | Used Phones & Tech Marketplace",
    description: "Swappa seller management for used phones and tech: ESN and IMEI checks, no broken devices, honest grading, carrier and unlock status, pricing and buyer protection.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Swappa Seller Management | Used Phones & Tech Marketplace",
    description: "Swappa seller management for used phones and tech: ESN and IMEI checks, no broken devices, honest grading, carrier and unlock status, pricing and buyer protection.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "What makes Swappa different from general marketplaces?",
    "a": "It is built for used phones and tech, with device checks and rules against broken, blacklisted or financed devices. Buyers pay for that confidence, and sellers who treat grading casually lose it quickly."
  },
  {
    "q": "Why do ESN and IMEI checks matter?",
    "a": "They help show a device is not blacklisted, reported lost or still tied to money owed. We check identifiers before listing and keep the evidence, because a device that cannot activate is a refund with shipping both ways."
  },
  {
    "q": "Can we sell broken or for-parts devices?",
    "a": "No — that is against the point of the marketplace. Cracked, faulty and parts-only stock belongs on channels that allow it, labelled exactly that way. We triage it out before it costs you an account."
  },
  {
    "q": "How should condition be graded?",
    "a": "Conservatively, with battery health, screen marks, frame wear, camera and port function, repairs and replaced parts disclosed and photographed. Grade inflation is the fastest route to returns and bad feedback."
  },
  {
    "q": "What about carrier locks and financing?",
    "a": "Unlock status, carrier compatibility and paid-off status must be verified, not assumed from a settings screen glance. A phone locked to the wrong network is not a bargain, it is a dispute."
  },
  {
    "q": "How do fees generally work?",
    "a": "Expect a sale fee under current platform terms, plus payment and shipping costs. We model net proceeds by model and storage size, including testing time, returns and price decay while a device sits."
  },
  {
    "q": "How does buyer protection affect sellers?",
    "a": "Buyers are protected when a device is not as described, which means your description, photographs and test records are your defence. Accurate listings are cheaper than winning disputes."
  },
  {
    "q": "Can a refurbisher sell at volume?",
    "a": "Yes, if testing, grading and identifier checks are genuinely per-device. Volume built on sampling and hope shows up in returns within a month."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-mobile-screen",
    "value": "Used tech",
    "label": "Phones first"
  },
  {
    "icon": "fa-solid fa-barcode",
    "value": "IMEI checked",
    "label": "Clean identifiers"
  },
  {
    "icon": "fa-solid fa-battery-three-quarters",
    "value": "Graded",
    "label": "Battery disclosed"
  },
  {
    "icon": "fa-solid fa-shield-halved",
    "value": "Protected",
    "label": "As described, or else"
  }
];

const heroChecks = [
  "Every device checked before listing: ESN or IMEI status, blacklist and financing risk, activation locks and carrier unlock — no exceptions for volume",
  "No broken, cracked or for-parts stock here; we triage it to channels that allow it instead of risking the account",
  "Conservative grading with battery health, repairs and replaced parts disclosed, because buyer protection makes optimism expensive"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "Identifiers checked after the sale",
    "body": "A blacklisted or financed phone discovered by the buyer, not by you."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "Broken stock in a working marketplace",
    "body": "Cracked screens and faulty ports listed where they are not allowed."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Grade inflation",
    "body": "Mint in the title, pocket wear and a tired battery in the box."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Battery health omitted",
    "body": "The number every used-phone buyer asks for, left to messages."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Unlock status assumed",
    "body": "Carrier-locked devices sold as unlocked on a hunch."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Activation lock still on",
    "body": "A wiped phone still tied to someone else's account."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Repairs and parts hidden",
    "body": "Aftermarket screens and batteries disclosed nowhere."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Storage and model muddled",
    "body": "Variants listed loosely until the wrong phone ships."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Priced against new, not used",
    "body": "Asking near-retail for last year's model in a falling market."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Price decay ignored",
    "body": "Devices sitting through a launch, worth less every week."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "Accessories promised vaguely",
    "body": "Chargers, cables and boxes argued about after delivery."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Serial evidence not kept",
    "body": "No record of what shipped when a swap claim arrives."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Swappa Account & Compliance Management",
    "body": "Seller setup, device rules and the per-device check routine that keeps blacklisted, financed and broken stock out.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Listing & Grading Management",
    "body": "Model, storage, carrier, unlock status, battery health, repairs and defects for phones, tablets, laptops, wearables and consoles."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Swappa Search & Discovery",
    "body": "Titles and attributes built on model, storage, carrier and condition filters buyers actually use.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Pricing & Visibility",
    "body": "Used-market pricing by model and grade, planned reductions and any visibility options only where offered and worthwhile.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Launch-Cycle Timing",
    "body": "Stock timed around new phone launches, trade-in waves, back-to-school and holiday gifting."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Actual-Device Photography",
    "body": "The real device, screen on and off, marks and battery screen included — never a press render.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Offer & Checkout Conversion",
    "body": "Complete answers on battery, locks and accessories that turn watchers into buyers.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Channel Choice",
    "body": "Net proceeds by model after fees, testing and returns, and honest routing for broken or low-value stock.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Used prices by model, storage, carrier and grade",
      "Launch and trade-in calendars that move prices",
      "Rules mapping: device eligibility, checks and protection"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Model, storage, colour and carrier up front",
      "Battery health, cycles where known, and function tests",
      "Repairs, replaced parts and defects disclosed",
      "Accessories included, and what is not"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Inventory Structure",
    "items": [
      "Per-device records tied to identifiers",
      "Grades separated honestly, never blended",
      "Broken and parts stock routed elsewhere",
      "Aging stock flagged before the next launch"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Views, watchers, offers and sales by model",
      "Price moves against a decaying used market",
      "Repeated questions fed back into listings",
      "Returns analysed by grade and tester"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Identifier, lock and activation checks on every device",
    "Testing, wiping and grading to a written standard",
    "Pricing in US dollars against live used comparables"
  ],
  [
    "Buyer questions answered with test results, not reassurance",
    "Tracked, insured shipping with serial evidence",
    "Returns inspected against the device that shipped"
  ],
  [
    "Fees, payment and shipping reconciled per sale",
    "Reporting on net by model and days to sell",
    "Exceptions — blacklist hits, swaps, disputes — escalated weekly"
  ]
];

const organicLists: string[][] = [
  [
    "Model, storage and carrier words buyers filter by",
    "Unlock status and condition attributes complete",
    "Battery health where buyers can see it"
  ],
  [
    "First photograph of the actual device, screen lit",
    "Price positioned within its grade, not above it",
    "Freshness as prices decay"
  ],
  [
    "Competing listings tracked model by model",
    "Launch-cycle words refreshed",
    "No grade inflation or variant baiting"
  ]
];

const paidLists: string[][] = [
  [
    "Visibility only where offered and margin allows",
    "Reductions timed to launches and paydays",
    "Slow models repriced before they are promoted"
  ],
  [
    "Campaigns around trade-in waves, back-to-school and holidays",
    "Photography and battery evidence fixed first",
    "High-demand storage sizes prioritised"
  ],
  [
    "Fees, testing, shipping and returns in the margin model",
    "Budget split between Swappa and general marketplaces",
    "Measured on devices kept, not devices shipped"
  ]
];

const healthLists: string[][] = [
  [
    "Flagged listings and account warnings monitored",
    "Blacklist, financing and lock hits logged",
    "Return and dispute rate by grade tracked"
  ],
  [
    "Disputes answered with test and serial evidence",
    "Swap and empty-box claims documented properly",
    "Stolen, recalled or unsafe devices never listed"
  ],
  [
    "Sales tax and reporting under current US rules",
    "Platform policy and fee changes reviewed",
    "Operational reporting with an exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/uk-ind-electronics.webp",
    "alt": "Headphones and round speakers arranged on slatted wooden shelving",
    "title": "Phones & audio"
  },
  {
    "img": "/images/elc-hero.webp",
    "alt": "A retail display of headphones, audio devices and a speaker",
    "title": "Audio & wearables"
  },
  {
    "img": "/images/elc-acquisition-2.webp",
    "alt": "Wireless headphones beside a closed laptop",
    "title": "Headphones"
  },
  {
    "img": "/images/walmart-tile-main.webp",
    "alt": "A white game controller with colourful buttons photographed close up",
    "title": "Consoles & gaming"
  },
  {
    "img": "/images/elc-lifecycle.webp",
    "alt": "Cables, chargers and a mouse packed in an organiser case",
    "title": "Cables & accessories"
  },
  {
    "img": "/images/elc-insight-seo.webp",
    "alt": "A desk with a monitor, keyboard and headphones under pink light",
    "title": "Desk tech"
  },
  {
    "img": "/images/trk-packing.webp",
    "alt": "Seller packing a parcel beside a laptop and checklist",
    "title": "Tested & packed"
  },
  {
    "img": "/images/uk-journey-deliver.webp",
    "alt": "A courier handing a parcel to a customer beside a delivery van",
    "title": "Tracked delivery"
  }
];

const creativeLists: string[][] = [
  [
    "The actual device, screen on and off",
    "Marks, dents and screen wear photographed close",
    "Battery health and settings screens shown",
    "Ports, cameras and buttons in frame"
  ],
  [
    "Accessories included in one honest photograph",
    "Colour kept true under neutral light",
    "Model and storage evidence where safe",
    "No press render passed off as a used device"
  ]
];

const journeyLabels = [
  "Model search",
  "IMEI & grade",
  "Checkout",
  "Tested delivery"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Price within grade against live used stock",
      "Storage sizes priced as different products",
      "Reductions before launches, not after"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Actual-device photographs with marks visible",
      "Battery and function results up front",
      "Accessories stated exactly"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Clean identifier and unlock status verified",
      "Repairs and parts declared",
      "Protection explained without overselling"
    ]
  },
  {
    "title": "Follow-through",
    "items": [
      "Questions answered with test data",
      "Fast tracked dispatch",
      "Returns handled against evidence"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "Device checks",
  "Stock graded",
  "Launch wave",
  "Peak",
  "Post-peak"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Tech Calendar",
    "items": [
      "New phone launches, trade-in waves, back-to-school, holiday gifting",
      "Devices tested and graded before demand arrives",
      "Shipping capacity planned for peak weeks"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Pricing Mechanics",
    "items": [
      "Used-market prices with live evidence",
      "Reduction cadence as models age",
      "Visibility only where margin survives"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Model Traffic",
    "items": [
      "Attention on models and storage sizes in demand",
      "Carrier and unlock attributes kept exact",
      "No duplicate or bait listings"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Peak",
    "items": [
      "Net after fees, testing, shipping and returns",
      "Sell-through by model and grade",
      "Learnings fed into the next launch cycle"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Device eligibility, identifier hygiene, grading and return causes. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Used prices and decay curves, plus a net model with testing, fees and returns in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A launch-cycle calendar, with Swappa, general marketplaces or parts channels decided per device."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Check routines, grading standards and listings fixed before volume."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Seasonal timing and selective visibility, inside device rules."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Returns, disputes and days to sell monitored weekly, then more models where the model works."
  }
];

const fitRows = [
  {
    "goal": "Stop blacklisted surprises",
    "fit": "ESN or IMEI, financing and activation-lock checks on every device before listing."
  },
  {
    "goal": "Cut returns",
    "fit": "Conservative grading, battery disclosure and actual-device photographs."
  },
  {
    "goal": "Sell refurbished volume",
    "fit": "Per-device testing records that survive buyer-protection claims."
  },
  {
    "goal": "Price a decaying market",
    "fit": "Live used comparables and reductions timed to launches."
  },
  {
    "goal": "Move trade-in stock",
    "fit": "Grading and listing fast enough to beat price decay."
  },
  {
    "goal": "Route broken devices",
    "fit": "Parts and faulty stock to channels that allow it, labelled honestly."
  },
  {
    "goal": "Defend disputes",
    "fit": "Serial, test and shipping evidence kept per device."
  },
  {
    "goal": "Choose the right channel",
    "fit": "Swappa for clean working tech, elsewhere for the rest."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-basket-shopping",
    "title": "Device-First Thinking",
    "body": "We run Swappa as checked used tech, not as a general marketplace with phones in it."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About the Rules",
    "body": "No broken, blacklisted or financed devices, and no pretending otherwise."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Grading Discipline",
    "body": "Battery, marks and repairs treated as the product, not fine print."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "We Protect Standing",
    "body": "Returns, disputes and warnings monitored weekly."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Calendar Discipline",
    "body": "Launch cycles planned while stock still holds value."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "Net by model and days to sell drive decisions, not views."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Proceeds after testing, fees and returns — less flattering, more useful."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "Specialist, general and parts channels, each used for what it is good at."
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
    "name": "Phone refurbisher",
    "sub": "Swappa — graded phones",
    "img": "/images/elc-acquisition.webp",
    "alt": "A shopper browsing electronics in a brightly lit store",
    "gallery": "Per-device records",
    "challenge": "Returns blamed on buyers, caused by grades.",
    "services": "Identifier checks, battery disclosure and conservative grading.",
    "strategy": "Every device tested to a written standard, marks photographed, prices moved with the used market.",
    "result": "Fewer returns and disputes that evidence could settle.",
    "metrics": [
      {
        "value": "Fewer",
        "label": "Returns"
      },
      {
        "value": "Cleaner",
        "label": "Identifiers"
      },
      {
        "value": "Faster",
        "label": "Sell-through"
      }
    ]
  },
  {
    "name": "Trade-in stock seller",
    "sub": "Swappa — launch waves",
    "img": "/images/lon-channel-store.webp",
    "alt": "A seller packing online orders among stacked boxes",
    "gallery": "Speed before decay",
    "challenge": "Trade-ins graded slowly while prices fell.",
    "services": "Triage, fast testing and launch-timed pricing.",
    "strategy": "Clean devices listed first, broken stock routed out, reductions planned before launch day.",
    "result": "Better net per device and less aging stock.",
    "metrics": [
      {
        "value": "Better",
        "label": "Net proceeds"
      },
      {
        "value": "Less",
        "label": "Aging stock"
      },
      {
        "value": "Clearer",
        "label": "Triage"
      }
    ]
  },
  {
    "name": "Laptop and tablet reseller",
    "sub": "Swappa — tablets & laptops",
    "img": "/images/elc-insight-conversion.webp",
    "alt": "Shelves of boxed smart plugs and bulbs in an electronics store",
    "gallery": "Specs buyers trust",
    "challenge": "Vague specs and stock photographs.",
    "services": "Actual-device photography, battery and function reporting.",
    "strategy": "Cycles, repairs and accessories stated exactly, serial evidence kept per shipment.",
    "result": "Firmer prices and calmer support inboxes.",
    "metrics": [
      {
        "value": "Firmer",
        "label": "Prices"
      },
      {
        "value": "Fewer",
        "label": "Disputes"
      },
      {
        "value": "Clearer",
        "label": "Specs"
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
    <div className="swa-card-head">
      <span className="swa-tile swa-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="swa-list-card">
      <div className="swa-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function SwappaSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero swa-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Swappa Seller Management</Pill>
              <h1>Swappa Seller Management for Used Phones and Tech</h1>
              <p className="lead">Swappa buyers are the people who got burned elsewhere: they want a used phone that activates, a battery that lasts the day and a grade that means something, and the marketplace is built around device checks and a ban on broken stock. That confidence commands better buyers than a general listing, but only for sellers whose testing is real. We manage Swappa per device — identifiers, locks, battery, repairs and evidence — because in used tech, one blacklisted phone undoes a month of good pricing.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row swa-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Swappa audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="swa-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/elc-specification.webp"
                  alt="A laptop, mouse and phone laid out on a desk for comparison"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="swa-hero-stats">
                {heroStats.map((s) => (
                  <div className="swa-hero-stat" key={s.label}>
                    <span className="swa-hero-stat-icon">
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
      <section className="section swa-page">
        <div className="container">
          <div className="swa-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Swappa seller challenges we solve</h2>
            <p className="lead">Most losses here are grading and identifier problems dressed up as marketing ones. Buyers comparing model, storage and battery will pay fairly for honest wear; they will not forgive a locked or financed device.</p>
          </div>
          <div className="swa-prob-grid">
            {problems.map((pr) => (
              <article className="swa-prob-card" key={pr.title}>
                <span className="swa-tile swa-tile-orange swa-tile-lg">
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
      <section className="section section-soft swa-page">
        <div className="container">
          <div className="swa-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Swappa services</h2>
            <p className="lead">Eight services in the order this channel judges you: device checks, conservative grading, then discovery, pricing and protected sales.</p>
          </div>
          <div className="swa-services-grid">
            {services.map((sv) => (
              <article className="swa-service-card" key={sv.num}>
                <p className="swa-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="swa-closing">Selling through general marketplaces and your own store too? See <Link href="/platforms/">all platforms we support</Link> for the wider picture.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft swa-page">
        <div className="container">
          <div className="swa-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Used tech account management</h2>
            <p className="lead">Daily operations for used tech — every identifier checked, every device tested and wiped, serial evidence kept and returns inspected against what shipped.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="swa-closing">The same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, with a device-check gate in front of it.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section swa-page">
        <div className="container">
          <div className="swa-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Listings, IMEI checks &amp; grading optimization</h2>
            <p className="lead">Model, storage, carrier, battery health and repairs are the listing. In used phones, missing detail is not a conversion leak; it is the buyer-protection claim, scheduled.</p>
          </div>
          <div className="swa-ops-grid">
            {catalogCards.map((c) => (
              <article className="swa-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="swa-closing">On many listings we review, the battery health and repair history live only on a test bench. Putting them in the listing is safer and better converting.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft swa-page">
        <div className="container">
          <div className="swa-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Swappa search &amp; model discovery</h2>
            <p className="lead">Discovery is model search and filters for storage, carrier and condition. Attributes must be exact, because buyers here filter like engineers.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="swa-closing">Marketplace filters and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  swa-page">
        <div className="container">
          <div className="swa-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Swappa pricing &amp; paid visibility</h2>
            <p className="lead">Visibility matters less than being priced correctly inside your grade while the used market decays. A timely reduction usually beats spend.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="swa-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page; here, correct grade pricing is the skill.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft swa-page">
        <div className="container">
          <div className="swa-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Actual-device photography &amp; creative</h2>
            <p className="lead">Photographs must show the actual device, marks and battery screen included. Eight asset types below — illustrative pool photography, not platform screenshots — in the order they usually matter.</p>
          </div>
          <div className="swa-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="swa-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="swa-bullets-card">
            <div className="swa-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="swa-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section swa-page swa-navy">
        <div className="container">
          <div className="swa-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion from watcher to kept device</h2>
            <p className="lead">Conversion is confidence: clean identifiers, a grade a buyer believes, battery evidence and accessories stated exactly, at a price the live used market supports.</p>
          </div>
          <div className="swa-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="swa-journey-item">
                <h4 className="swa-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right swa-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="swa-conv-grid">
            {conversionCards.map((c) => (
              <article className="swa-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list swa-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="swa-closing swa-closing-navy">A fairly graded phone kept by its buyer is worth more than an inflated grade shipped twice. Evidence quietly out-earns visibility.</p>
        </div>
      </section>

      {/* 10. Trust and Safety */}
      <section className="section  swa-page">
        <div className="container">
          <div className="swa-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Trust &amp; Safety
            </Pill>
            <h2>Operations, protection &amp; seller performance</h2>
            <p className="lead">The monitoring layer. Blacklist hits, returns, swaps and disputes affect proceeds far more than view counts.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section swa-page">
        <div className="container">
          <div className="swa-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Launch cycles &amp; tech peaks</h2>
            <p className="lead">The calendar runs on phone launches, trade-in waves, back-to-school and holiday gifting — planned with devices tested and graded before prices move.</p>
          </div>
          <div className="swa-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="swa-timeline-item">
                <h4 className="swa-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right swa-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="swa-ops-grid">
            {campaignCards.map((c) => (
              <article className="swa-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="swa-closing">Launch season is won on devices tested weeks earlier, not on grading done while prices fall.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft swa-page">
        <div className="container">
          <div className="swa-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Swappa growth process</h2>
            <p className="lead">Six steps, with device checks deliberately first. Promoting stock you have not verified is money spent in the wrong order.</p>
          </div>
          <div className="swa-steps-grid">
            {steps.map((st) => (
              <article className="swa-step-card" key={st.num}>
                <p className="swa-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="swa-closing">Promoting an unchecked device only gets it returned faster. Identifiers and evidence come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section swa-page">
        <div className="container">
          <div className="swa-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Swappa services by business goal</h2>
            <p className="lead">Start from the outcome: fewer returns, trade-in stock moved before decay, or refurbished volume that survives protection claims.</p>
          </div>
          <div className="swa-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`swa-compare-row${i % 2 === 1 ? " swa-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft swa-page">
        <div className="container">
          <div className="swa-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Swappa</h2>
            <p className="lead">Eight reasons you can check. Ask us which devices we would refuse to list here, and why — that answer tells you more than a portfolio.</p>
          </div>
          <div className="swa-why-grid">
            {whyUs.map((w) => (
              <article className="swa-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section swa-page">
        <div className="container">
          <div className="swa-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Swappa results &amp; case studies</h2>
            <p className="lead">Three illustrative engagement patterns for phones, tablets, laptops, wearables and consoles — directional outcomes only, never guaranteed prices, sales or account standing. Full write-ups on the case studies page.</p>
          </div>
          <div className="swa-case-grid">
            {cases.map((c) => (
              <article className="swa-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="swa-case-sub">{c.sub}</p>
                <Image className="swa-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="swa-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="swa-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="swa-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="swa-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="swa-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="swa-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="swa-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row swa-case-btns">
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
      <section className="section swa-page">
        <div className="container">
          <div className="swa-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Swappa FAQs</h2>
            <p className="lead">Eight questions that come up in most Swappa conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section swa-page final-cta-blue swa-cta">
        <div className="container">
          <h2>Sell used tech to buyers who check the battery</h2>
          <p className="lead">Book a Swappa audit. We will review identifier hygiene, grading, battery disclosure, pricing against the live used market, fees and return causes, and tell you which stock belongs here, which belongs on parts channels, and which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row swa-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Swappa audit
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

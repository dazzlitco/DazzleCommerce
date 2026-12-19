import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Basalam Seller Management | Iran Local Products Marketplace",
  description: "Basalam seller management for local Iranian producers only: Persian listings for regional food and handmade goods, local logistics — with sanctions and payment restrictions stated first.",
  alternates: { canonical: "https://dazzlecommerce.com/basalam-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/basalam-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Basalam Seller Management | Iran Local Products Marketplace",
    description: "Basalam seller management for local Iranian producers only: Persian listings for regional food and handmade goods, local logistics — with sanctions and payment restrictions stated first.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Basalam Seller Management | Iran Local Products Marketplace",
    description: "Basalam seller management for local Iranian producers only: Persian listings for regional food and handmade goods, local logistics — with sanctions and payment restrictions stated first.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Can a foreign business sell on Basalam, or export through it?",
    "a": "Assume no. Iran is under extensive international sanctions with severe banking, payment and trade restrictions, and Basalam is a domestic Persian-language marketplace connecting local producers with local buyers. It is not an export route, foreign cards and normal cross-border settlement should not be assumed, and any supposed exception needs specific legal advice. We do not help evade sanctions, disguise origin or route payments around restrictions."
  },
  {
    "q": "Who is this page for?",
    "a": "Lawfully operating local Iranian producers, workshops and small brands selling domestically — and any engagement with us remains subject to sanctions and legal review that may make it impossible. That review comes first, however good the products are."
  },
  {
    "q": "What makes Basalam different from a general marketplace?",
    "a": "Its centre of gravity is regional and local: food and produce from particular places, handmade and small-producer goods, and sellers whose story is part of the product. Buyers are often choosing origin and trust, not just the lowest price for a commodity — which rewards honest provenance and punishes vague claims."
  },
  {
    "q": "How do payments and fees generally work?",
    "a": "Locally, under the platform's current Persian terms: expect commissions or service charges, local payment and settlement, and delivery arrangements that change over time and must be verified. Nothing should be modelled on international cards, foreign accounts or getting proceeds out of Iran. We model net per order in local currency, including packaging, breakage and delivery."
  },
  {
    "q": "What about food safety and labelling?",
    "a": "Local rules apply whether the producer is large or small: permits, hygiene, ingredients, allergens, weight, production and expiry dates, and storage instructions, stated in Persian. Home-made is a selling point; undocumented is a liability. Current platform and regulatory requirements must be checked before listing."
  },
  {
    "q": "How does local logistics really behave?",
    "a": "Fragile jars, heavy produce, perishables and long domestic distances are the whole challenge. Packaging, dispatch days, temperature sensitivity and honest delivery promises matter more than any campaign. Some products should only be sold within a radius they can survive, and we will say which."
  },
  {
    "q": "What scams and disputes should producers expect?",
    "a": "Off-platform payment requests, fake receipts, copied photographs and provenance claims, weight and freshness disputes, and breakage arguments. Keep orders and payment inside the platform's current process, photograph batches and packing, and state net weight and dates so clearly there is little to argue about."
  },
  {
    "q": "What sells best here?",
    "a": "Products with a place and a person behind them: regional specialities in season, well-packaged pantry goods, handmade items with real dimensions and materials, and small brands that answer in Persian like neighbours. Anonymous commodity stock at a markup usually belongs somewhere else."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-wheat-awn",
    "value": "Regional",
    "label": "Local food & produce"
  },
  {
    "icon": "fa-solid fa-hands",
    "value": "Small producers",
    "label": "Handmade & homegrown"
  },
  {
    "icon": "fa-solid fa-scale-balanced",
    "value": "Sanctions",
    "label": "Local entities only"
  },
  {
    "icon": "fa-solid fa-language",
    "value": "Persian",
    "label": "Story and specification"
  }
];

const heroChecks = [
  "Sanctions stated before saffron: extensive international restrictions, local Iranian entities and buyers only, and no help evading any of it",
  "Regional products sold on provenance buyers can verify — origin, harvest, ingredients, weight and shelf life in proper Persian",
  "Local logistics planned for fragile, perishable and heavy goods, with payment and fees understood in local terms only"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "Sanctions treated as paperwork",
    "body": "Export plans built before a lawyer was asked."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "Provenance as poetry",
    "body": "Origin claimed, never documented."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Weights and dates vague",
    "body": "Freshness disputes in every other order."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Permits and labels missing",
    "body": "Home-made confused with unregulated."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Fragile goods, thin packaging",
    "body": "Jars arriving as evidence, not food."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Perishables sent too far",
    "body": "A radius the product cannot survive."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Seasons missed",
    "body": "Harvest listed after demand has passed."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Photographs borrowed",
    "body": "Copied images and claims buyers see through."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Off-platform payment",
    "body": "Orders moved where no process protects anyone."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Prices stale in inflation",
    "body": "Margins quietly eaten between batches."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "Batch variation unexplained",
    "body": "Natural difference read as dishonesty."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Delivery promised optimistically",
    "body": "Local distances treated as an afterthought."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Basalam Eligibility & Shop Review",
    "href": "/ecommerce-management/",
    "body": "Sanctions and legal review first; local entity, permits and current platform rules in Persian."
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Regional Product Listings",
    "body": "Origin, ingredients, weight, dates and materials stated precisely."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Basalam Search & Provenance Discovery",
    "href": "/ecommerce-seo/",
    "body": "Place names and product terms Persian buyers actually search."
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Pricing & Promotion",
    "href": "/ecommerce-ppc/",
    "body": "Local-currency pricing after fees, packaging and breakage; promotion in season."
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Harvest & Festival Calendar",
    "body": "Nowruz, Yalda, Ramadan and harvests planned around real supply."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Producer Photography & Story",
    "href": "/ecommerce-creative-content/",
    "body": "Hands, place and process photographed honestly, labels legible."
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Listing & Trust Conversion",
    "href": "/conversion-rate-optimization/",
    "body": "Dates, weights and delivery promises that remove doubt."
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Channel Honesty",
    "href": "/ecommerce-marketing/",
    "body": "Net per order and breakage by product — and plain advice on what not to ship."
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Legal, sanctions and permit position first",
      "Regional demand and seasonal supply",
      "Current fees, payment and delivery terms"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Product Content",
    "items": [
      "Origin, producer and batch or harvest",
      "Ingredients, allergens, net weight and dates",
      "Materials and dimensions for handmade",
      "Storage and delivery limits stated"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Shop Structure",
    "items": [
      "Regional lines and seasons separated",
      "Sold-out harvests marked honestly",
      "Bundles that survive the journey",
      "Packaging standard per product"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Breakage and disputes by product",
      "Prices refreshed as costs move",
      "Slow lines bundled or retired",
      "Batch feedback into the next production"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Local entity, permits and labels verified",
    "Batches dated, weighed and photographed",
    "Packaging tested for the real journey"
  ],
  [
    "Dispatch days matched to perishability",
    "Persian messages answered like a neighbour",
    "Orders and payment kept in-platform"
  ],
  [
    "Fees, delivery and breakage reconciled",
    "Reporting on net per order",
    "Disputes and copied listings escalated weekly"
  ]
];

const organicLists: string[][] = [
  [
    "Place and product terms in Persian",
    "Origin and producer in every listing",
    "Weight, dates and ingredients buyers check"
  ],
  [
    "Seasonal terms before the harvest peaks",
    "Fresh batches listed promptly",
    "Titles for search, story in the body"
  ],
  [
    "Comparable regional sellers tracked",
    "Nowruz and Yalda demand watched",
    "No invented origin or health claims"
  ]
];

const paidLists: string[][] = [
  [
    "Promotion only under current local terms, in season",
    "Price and packaging fixed before promotion",
    "Regional specialities featured at their peak"
  ],
  [
    "Festival bundles planned with supply",
    "Perishables promoted within a safe radius",
    "Stale batches never boosted"
  ],
  [
    "Fees, breakage and delivery in the model",
    "Local-currency, inflation-aware budgets",
    "Measured on net per order, never views"
  ]
];

const healthLists: string[][] = [
  [
    "Sanctions boundaries reviewed, never bent",
    "No export workarounds or disguised origin",
    "Permits, labels and dates kept current"
  ],
  [
    "Breakage and freshness disputes logged",
    "Copied photographs and claims reported",
    "Off-platform payment refused"
  ],
  [
    "Local tax and licensing correct",
    "Fee and policy changes read in Persian",
    "Exception reporting, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/fdb-hero.webp",
    "alt": "Rows of packaged pantry pouches on retail shelves",
    "title": "Pantry & packaged goods"
  },
  {
    "img": "/images/fdb-insight-cro.webp",
    "alt": "Fresh vegetables including cabbage, carrots and courgettes laid out flat",
    "title": "Regional produce"
  },
  {
    "img": "/images/etsy-tile-process.webp",
    "alt": "Hands holding a clay vessel on a pottery wheel",
    "title": "Handmade process"
  },
  {
    "img": "/images/jwl-gifting.webp",
    "alt": "Jewellery pieces displayed in a lit glass case",
    "title": "Craft & gifting"
  },
  {
    "img": "/images/fdb-subscription.webp",
    "alt": "A gift box of croissants, strawberries and cheese on pink linen",
    "title": "Festival bundles"
  },
  {
    "img": "/images/etsy-tile-variation.webp",
    "alt": "Hands holding a fanned colour swatch book over a work desk",
    "title": "Materials & colour"
  },
  {
    "img": "/images/noon-tile-lifestyle.webp",
    "alt": "A woman opening a drawer in a bright kitchen",
    "title": "Home producers"
  },
  {
    "img": "/images/fdb-freshness.webp",
    "alt": "A man carrying a box of fresh vegetables outdoors",
    "title": "Harvest & dispatch"
  }
];

const creativeLists: string[][] = [
  [
    "Product, label and net weight legible",
    "Producer, place and process shown honestly",
    "Batch and date information where relevant",
    "Scale and dimensions made obvious"
  ],
  [
    "Packaging buyers will actually receive",
    "Natural variation shown, not hidden",
    "No borrowed or stock provenance",
    "Colour kept truthful on a phone"
  ]
];

const journeyLabels = [
  "Place search",
  "Provenance & dates",
  "Order in season",
  "Delivered intact"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Origin buyers can verify",
      "Seasonal supply, honestly limited",
      "Price after packaging and delivery"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Ingredients, weight and dates plain",
      "Hands and place behind the product",
      "Persian text that answers doubt"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Permits and labels in order",
      "Payment kept in-platform",
      "Delivery radius the product survives"
    ]
  },
  {
    "title": "Follow-through",
    "items": [
      "Batches packed to a standard",
      "Dispatch days kept",
      "Repeat buyers treated like neighbours"
    ]
  }
];

const campaignTimeline = [
  "Legal review",
  "Harvest & pack",
  "List in season",
  "Festival peak",
  "Bundles & clearance",
  "Post-peak"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Local Calendar",
    "items": [
      "Nowruz, Yalda, Ramadan and harvests",
      "Supply planned before demand",
      "Packaging stocked ahead of peaks"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Pricing Mechanics",
    "items": [
      "Local floors after fees and breakage",
      "Festival bundles with real margins",
      "Prices refreshed as costs move"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Regional Traffic",
    "items": [
      "Place names and producers leading",
      "Seasonal specialities at their moment",
      "No invented origin stories"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Peak",
    "items": [
      "Net after delivery and breakage",
      "Sell-through by batch and region",
      "Learnings into the next harvest"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Legal Audit",
    "body": "Sanctions, entity, permits and payment reality first. If it is not lawful, it stops."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Regional demand, seasons and delivery radius, with breakage in the model."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A domestic calendar for a local producer — no export fiction anywhere."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Labels, weights, dates and packaging fixed before volume."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Harvest and festival listing, within a radius products survive."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Breakage, disputes and net weekly; more batches only where quality holds."
  }
];

const fitRows = [
  {
    "goal": "Check lawfulness first",
    "fit": "Sanctions and permit review before marketing."
  },
  {
    "goal": "Sell a regional speciality",
    "fit": "Provenance documented, season timed."
  },
  {
    "goal": "Package fragile goods properly",
    "fit": "Jars that arrive as food, not evidence."
  },
  {
    "goal": "Set a safe delivery radius",
    "fit": "Perishables sold where they survive."
  },
  {
    "goal": "Label food correctly",
    "fit": "Ingredients, allergens, weight and dates in Persian."
  },
  {
    "goal": "Build repeat local buyers",
    "fit": "Batches and seasons buyers return for."
  },
  {
    "goal": "Price through inflation",
    "fit": "Local margins refreshed between batches."
  },
  {
    "goal": "Hear an honest no",
    "fit": "Not lawful, or not shippable — we say either."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-basket-shopping",
    "title": "Law Before Marketing",
    "body": "Sanctions review is step one."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "No Evasion, Ever",
    "body": "No export workarounds or disguised origin."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Provenance Discipline",
    "body": "Origin documented, not decorated."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "Packaging Realism",
    "body": "The journey is part of the product."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Seasonal Calendar",
    "body": "Harvests and festivals planned with supply."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "Net and breakage per order drive decisions."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Local-currency proceeds after fees and losses."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Small-Producer Respect",
    "body": "Batch limits treated as truth, not a problem to fake."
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
    "name": "Regional pantry producer",
    "sub": "Basalam — local food",
    "img": "/images/cs-verdano-hero.webp",
    "alt": "Shelves of jars and packaged food products in a store",
    "gallery": "Dates and weights plain",
    "challenge": "Freshness and weight disputes on good products.",
    "services": "Labelling, batch and packaging standard.",
    "strategy": "Net weight, dates and origin in every Persian listing.",
    "result": "Fewer disputes and steadier repeat orders.",
    "metrics": [
      {
        "value": "Fewer",
        "label": "Disputes"
      },
      {
        "value": "Steadier",
        "label": "Repeats"
      },
      {
        "value": "Clearer",
        "label": "Labels"
      }
    ]
  },
  {
    "name": "Handmade workshop",
    "sub": "Basalam — craft goods",
    "img": "/images/etsy-case-aurelia.webp",
    "alt": "A pottery workbench with tools, bowls and a spinning wheel",
    "gallery": "Variation explained",
    "challenge": "Natural batch difference read as inconsistency.",
    "services": "Process photography and dimension standards.",
    "strategy": "Hands, materials and variation shown honestly.",
    "result": "Better-matched buyers and calmer messages.",
    "metrics": [
      {
        "value": "Better",
        "label": "Buyers"
      },
      {
        "value": "Calmer",
        "label": "Messages"
      },
      {
        "value": "Clearer",
        "label": "Craft"
      }
    ]
  },
  {
    "name": "Festival bundle seller",
    "sub": "Basalam — seasonal bundles",
    "img": "/images/etsy-case-harvest.webp",
    "alt": "Hands opening a black presentation box on woven fabric",
    "gallery": "Packed for the journey",
    "challenge": "Festival demand met with fragile, late packaging.",
    "services": "Bundle, radius and dispatch planning.",
    "strategy": "Supply and packaging ready before the peak.",
    "result": "Intact deliveries and cleaner margins.",
    "metrics": [
      {
        "value": "Intact",
        "label": "Deliveries"
      },
      {
        "value": "Cleaner",
        "label": "Margins"
      },
      {
        "value": "Earlier",
        "label": "Readiness"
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
    <div className="bas-card-head">
      <span className="bas-tile bas-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="bas-list-card">
      <div className="bas-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function BasalamSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero bas-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Basalam Seller Management</Pill>
              <h1>Basalam Seller Management for Iran's Regional Producers — Sanctions First</h1>
              <p className="lead">Before the regional specialities, the boundary: Iran is under extensive international sanctions, with severe banking, payment and trade restrictions. Basalam is a domestic, Persian-language marketplace where local producers — regional food, produce, handmade and small-brand goods — sell to local buyers. It is not an export channel for foreign businesses or Iranian goods, and we will not help anyone evade sanctions, disguise origin or route payments around restrictions. For lawfully operating local producers, subject to sanctions and legal review that may make any engagement impossible, the work is provenance buyers can verify, labels and dates in order, and packaging and local logistics that get fragile, seasonal products there intact.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row bas-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Basalam eligibility audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="bas-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/etsy-hero.webp"
                  alt="Hands shaping wet clay on a pottery wheel"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="bas-hero-stats">
                {heroStats.map((s) => (
                  <div className="bas-hero-stat" key={s.label}>
                    <span className="bas-hero-stat-icon">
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
      <section className="section bas-page">
        <div className="container">
          <div className="bas-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Basalam seller challenges we solve</h2>
            <p className="lead">Legal eligibility and permits first; then the producer problems — vague weights and dates, fragile packaging, perishables sent too far and harvests listed after the season.</p>
          </div>
          <div className="bas-prob-grid">
            {problems.map((pr) => (
              <article className="bas-prob-card" key={pr.title}>
                <span className="bas-tile bas-tile-orange bas-tile-lg">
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
      <section className="section section-soft bas-page">
        <div className="container">
          <div className="bas-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Basalam services</h2>
            <p className="lead">Eight services in a defensible order: sanctions and permit review, regional listings, then seasons, packaging and local delivery economics.</p>
          </div>
          <div className="bas-services-grid">
            {services.map((sv) => (
              <article className="bas-service-card" key={sv.num}>
                <p className="bas-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="bas-closing">Comparing lawful local options? See <Link href="/digikala-seller-management/">Digikala</Link>, <Link href="/divar-seller-management/">Divar</Link>, <Link href="/etsy-shop-management/">Etsy</Link> and <Link href="/olx-seller-management/">OLX</Link>, or see <Link href="/platforms/">all 484 platforms we support</Link>.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft bas-page">
        <div className="container">
          <div className="bas-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Small-producer marketplace operations</h2>
            <p className="lead">Daily operations for batches, not infinite stock — dated, weighed, packed to a standard, dispatched on days perishables can survive, and answered in Persian.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="bas-closing">The same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, with a sanctions, permit and packaging gate in front of it.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section bas-page">
        <div className="container">
          <div className="bas-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Provenance, label &amp; batch optimization</h2>
            <p className="lead">Origin, ingredients, net weight, dates and materials are the listing. For regional food, a vague date is not a conversion leak; it is a freshness dispute.</p>
          </div>
          <div className="bas-ops-grid">
            {catalogCards.map((c) => (
              <article className="bas-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="bas-closing">On many shops we review, the real batch standard lives in one person's head. Writing it down protects both producer and buyer.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft bas-page">
        <div className="container">
          <div className="bas-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Basalam search &amp; regional discovery</h2>
            <p className="lead">Discovery is place plus product, in Persian, in season. Buyers looking for a region's speciality reward documented origin over loud claims.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="bas-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  bas-page">
        <div className="container">
          <div className="bas-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Basalam pricing, fees &amp; promotion</h2>
            <p className="lead">Promotion matters less than a local-currency price that survives fees, packaging, breakage and delivery — and a batch that is actually in season.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="bas-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page; here, lawful local producer economics are the skill.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft bas-page">
        <div className="container">
          <div className="bas-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Producer photography &amp; creative</h2>
            <p className="lead">Photographs carry the provenance. Eight asset types below — illustrative pool photography, not platform screenshots — in the order they usually matter.</p>
          </div>
          <div className="bas-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="bas-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="bas-bullets-card">
            <div className="bas-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="bas-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section bas-page bas-navy">
        <div className="container">
          <div className="bas-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion from place search to an intact delivery</h2>
            <p className="lead">Conversion is a verified origin, a clear label, a fair local price and a parcel that arrives as food or craft, not evidence.</p>
          </div>
          <div className="bas-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="bas-journey-item">
                <h4 className="bas-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right bas-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="bas-conv-grid">
            {conversionCards.map((c) => (
              <article className="bas-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list bas-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="bas-closing bas-closing-navy">A documented batch photographed honestly out-sells a poetic origin story nobody can check.</p>
        </div>
      </section>

      {/* 10. Trust and Safety */}
      <section className="section  bas-page">
        <div className="container">
          <div className="bas-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Trust &amp; Safety
            </Pill>
            <h2>Sanctions, permits &amp; seller performance</h2>
            <p className="lead">The monitoring layer. Legal boundaries, labels, breakage, freshness disputes and copied claims matter more than views.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section bas-page">
        <div className="container">
          <div className="bas-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Harvests, Nowruz &amp; Yalda peaks</h2>
            <p className="lead">The calendar runs on harvests, Nowruz, Yalda and Ramadan — planned with real supply and packaging stocked before demand.</p>
          </div>
          <div className="bas-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="bas-timeline-item">
                <h4 className="bas-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right bas-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="bas-ops-grid">
            {campaignCards.map((c) => (
              <article className="bas-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="bas-closing">Seasonal peaks are won in the packing room weeks earlier, not in a campaign on the day.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft bas-page">
        <div className="container">
          <div className="bas-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Basalam process</h2>
            <p className="lead">Six steps, with sanctions, permits and packaging deliberately before promotion.</p>
          </div>
          <div className="bas-steps-grid">
            {steps.map((st) => (
              <article className="bas-step-card" key={st.num}>
                <p className="bas-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="bas-closing">More orders only help if each batch arrives intact and lawful. That order of operations is the service.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section bas-page">
        <div className="container">
          <div className="bas-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Basalam services by business goal</h2>
            <p className="lead">Start from the outcome — including the honest outcome, for export plans, that this channel is not a way around sanctions.</p>
          </div>
          <div className="bas-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`bas-compare-row${i % 2 === 1 ? " bas-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft bas-page">
        <div className="container">
          <div className="bas-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Basalam</h2>
            <p className="lead">Eight reasons you can check. Ask us which products we would refuse to ship, and what we would never do to reach foreign buyers.</p>
          </div>
          <div className="bas-why-grid">
            {whyUs.map((w) => (
              <article className="bas-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section bas-page">
        <div className="container">
          <div className="bas-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Basalam results &amp; case studies</h2>
            <p className="lead">Three illustrative engagement patterns for lawful local producers — directional outcomes only, never guaranteed sales, margins or eligibility. Full write-ups on the case studies page.</p>
          </div>
          <div className="bas-case-grid">
            {cases.map((c) => (
              <article className="bas-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="bas-case-sub">{c.sub}</p>
                <Image className="bas-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="bas-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="bas-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="bas-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="bas-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="bas-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="bas-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="bas-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row bas-case-btns">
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
      <section className="section bas-page">
        <div className="container">
          <div className="bas-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Basalam FAQs</h2>
            <p className="lead">Eight questions that come up in most Basalam conversations, sanctions first. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section bas-page final-cta-blue bas-cta">
        <div className="container">
          <h2>Legal review first, then regional products sold honestly at home</h2>
          <p className="lead">Book a Basalam eligibility audit. We will review the sanctions and legal position, permits and labels, provenance, packaging, delivery radius, fees and net per order — and if the plan depends on exports, foreign payment or a workaround, we will tell you plainly that we will not build it.</p>
          <div className="btn-row bas-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Basalam eligibility audit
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

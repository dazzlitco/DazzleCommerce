import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Complex Shop Seller Management | Streetwear & Drops",
  description: "Complex Shop seller management for curated streetwear, sneakers and collectibles: brand approval readiness, editorial drops, allocation, fulfilment and resale risk. NTWRK's successor, honestly assessed.",
  alternates: { canonical: "https://dazzlecommerce.com/complex-shop-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/complex-shop-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Complex Shop Seller Management | Streetwear & Drops",
    description: "Complex Shop seller management for curated streetwear, sneakers and collectibles: brand approval readiness, editorial drops, allocation, fulfilment and resale risk. NTWRK's successor, honestly assessed.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Complex Shop Seller Management | Streetwear & Drops",
    description: "Complex Shop seller management for curated streetwear, sneakers and collectibles: brand approval readiness, editorial drops, allocation, fulfilment and resale risk. NTWRK's successor, honestly assessed.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Is Complex Shop the same as NTWRK?",
    "a": "Not exactly, and the distinction matters. NTWRK acquired Complex, then shut down its own app and marketplace on 20 November 2024 — the official seller notice put the last sale day at 19 November 2024 — with commerce merged into Complex Shop. Any agency still selling you NTWRK listings is selling a closed platform."
  },
  {
    "q": "Can any brand list on Complex Shop?",
    "a": "Assume not. This is curated, editorially led commerce, not a self-serve marketplace with open seller registration. Approved brands and selected product only, and selection is Complex's decision. We prepare a credible case; we never promise a listing or a drop slot."
  },
  {
    "q": "What makes a brand credible here?",
    "a": "Cultural fit first: streetwear, sneakers, collectibles or adjacent product with a real audience, clean rights, reliable production and something worth an editorial moment. A generic catalogue with a logo on it is not a drop."
  },
  {
    "q": "How do drops and limited releases generally work?",
    "a": "Expect curated releases, collaborations and timed moments under current partner terms rather than always-on shelf space. Allocation, timing, pricing and fulfilment responsibilities are agreed per partnership, so we model each release on its actual terms, not on folklore."
  },
  {
    "q": "What do fees and margins look like?",
    "a": "Commercial terms are negotiated and programme-specific, so beware anyone quoting you a standard rate card from memory. We model net after platform terms, production, freight, returns, content and the inventory risk of limited runs."
  },
  {
    "q": "Will a drop sell out?",
    "a": "Nobody honest can promise that. Sell-through depends on product, price, quantity, timing and the audience you bring as well as the one Complex brings. We size runs conservatively and plan for the unsold case as carefully as the sold-out one."
  },
  {
    "q": "What about bots, resale and authentication?",
    "a": "Limited product attracts bots, resellers and counterfeits. Purchase limits, release mechanics and fraud controls sit largely with the platform, while provenance, packaging and authentication cues sit with you. We plan both sides before a release, not during one."
  },
  {
    "q": "Should this be our only channel?",
    "a": "Almost never. A curated drop is a moment, not a business. Your own store, wholesale and selected marketplaces carry the catalogue; Complex Shop, if you are accepted, carries the story."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-layer-group",
    "value": "Curated",
    "label": "Approved brands only"
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "value": "Editorial",
    "label": "Commerce with a magazine"
  },
  {
    "icon": "fa-solid fa-boxes-stacked",
    "value": "Drops",
    "label": "Moments, not shelf space"
  },
  {
    "icon": "fa-solid fa-chart-line",
    "value": "Post-NTWRK",
    "label": "NTWRK closed Nov 2024"
  }
];

const heroChecks = [
  "Honest starting point: NTWRK shut down on 20 November 2024 and merged into Complex Shop, so we plan for the curated shop that exists, not the app that closed",
  "Brand and product readiness before any approach — cultural fit, clean rights, production reliability and a release worth covering, with no promised listing or drop slot",
  "Drop economics modelled on actual partner terms: allocation, returns, freight, content cost and the inventory risk of limited runs"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "Planning for NTWRK",
    "body": "Budgets aimed at a marketplace that closed in November 2024."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "Assuming self-serve listing",
    "body": "Treating a curated editorial shop like an open seller portal."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "No cultural case",
    "body": "Product with no audience, story or reason to be covered."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Catalogue instead of a drop",
    "body": "Forty ordinary SKUs where one sharp release was needed."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Rights not cleared",
    "body": "Collaborations, artwork and licences assumed rather than documented."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Runs sized on hype",
    "body": "Limited quantities guessed from social likes, not demand."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Production that slips",
    "body": "A timed release waiting on a factory that was never booked."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Pricing against resale",
    "body": "Retail prices set without looking at the secondary market."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Bots and fraud unplanned",
    "body": "Release mechanics and purchase limits discussed after launch."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Returns as an afterthought",
    "body": "Sizing, exchanges and damaged collectibles with no agreed route."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "Content left to the platform",
    "body": "Arriving at an editorial shop with packshots and no story."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "No plan for unsold stock",
    "body": "A drop that does not clear, with nowhere respectable to go."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Complex Shop Brand & Partner Readiness",
    "body": "Fit assessment, brand case, rights and production readiness before any approach — selection remains Complex's call.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Drop & Release Planning",
    "body": "Release concepts, allocation, sizing curves, timing and contingency for stock that does not clear."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Editorial Discovery & Search",
    "body": "Product naming, descriptions and story that work inside the shop and in web search around a release.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Release Marketing & Paid Support",
    "body": "Audience warming, creator and paid support around a moment, measured on net sell-through rather than noise.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Collaboration & Calendar Timing",
    "body": "Releases timed to cultural moments, fashion calendar, sneaker cycles and your own production reality."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Streetwear & Collectibles Creative",
    "body": "Editorial-grade photography, on-body and detail shots, and packaging that survives unboxing scrutiny.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Drop Conversion & Checkout Readiness",
    "body": "Sizing information, release communication and stock honesty that reduce panic, returns and chargebacks.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Channel Choice",
    "body": "Net per release after terms, freight and returns, and honest routing between drops, your store and wholesale.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Cultural fit and comparable brands already carried",
      "Resale prices and demand signals for similar product",
      "Partner terms, timelines and fulfilment duties, current version"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Release Content",
    "items": [
      "Product story an editor could actually use",
      "Materials, fit, sizing and edition details stated plainly",
      "Collaboration and licence credits documented",
      "No invented scarcity or edition claims"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Assortment Structure",
    "items": [
      "One sharp release before a wide catalogue",
      "Size curves built from your real sales",
      "Collectibles separated from apparel logic",
      "Allocation reserved for returns and exchanges"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Sell-through by size, colourway and price point",
      "Returns traced to fit, quality or expectation",
      "Unsold stock routed without cheapening the brand",
      "Learnings carried into the next release case"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Partner communication and release timelines kept",
    "Production, freight and inbound dates tracked",
    "Pricing agreed against retail and resale reality"
  ],
  [
    "Fulfilment duties confirmed per partnership terms",
    "Packaging and authentication cues to standard",
    "Returns and exchanges answered to an agreed route"
  ],
  [
    "Terms, freight and returns reconciled per release",
    "Reporting on net sell-through, not gross hype",
    "Exceptions — delays, damage, fraud — escalated early"
  ]
];

const organicLists: string[][] = [
  [
    "Product names fans actually search for",
    "Edition, collaboration and colourway details complete",
    "Release pages ready before announcement day"
  ],
  [
    "Editorial story that earns coverage, not just listing",
    "Your own audience pointed at the moment",
    "Archive and sold-out pages kept useful"
  ],
  [
    "Comparable drops and resale chatter watched",
    "Search demand around releases measured",
    "No fake scarcity, countdowns or edition numbers"
  ]
];

const paidLists: string[][] = [
  [
    "Spend warmed up before the release, not during it",
    "Creators and community before broad prospecting",
    "No advertising stock you cannot ship"
  ],
  [
    "Campaigns built around the drop calendar",
    "Retargeting your own audience first",
    "Sold-out moments redirected to your store, honestly"
  ],
  [
    "Partner terms, freight and returns in the margin model",
    "Budget split between moment and always-on channels",
    "Measured on net sell-through, never on impressions"
  ]
];

const healthLists: string[][] = [
  [
    "Production and inbound milestones monitored",
    "Fraud, bots and chargeback signals watched with the platform",
    "Counterfeit listings elsewhere reported and documented"
  ],
  [
    "Returns analysed by size, fit and quality cause",
    "Damaged collectibles handled to an agreed standard",
    "Customer communication kept honest when dates move"
  ],
  [
    "Rights, licences and collaboration approvals on file",
    "Partner term changes reviewed as they land",
    "Release reporting with an exception list, not a highlight reel"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/fsh-merchandising.webp",
    "alt": "Flat lay of a folded shirt, wallet, glasses, watch and a shoe",
    "title": "Product flat lays"
  },
  {
    "img": "/images/ecommerce-creative-content-hero.webp",
    "alt": "Silhouette of a person adjusting studio lighting against a white backdrop",
    "title": "Editorial studio shoot"
  },
  {
    "img": "/images/fsh-acquisition.webp",
    "alt": "Woman in a white T-shirt sitting before a camera on a tripod at home",
    "title": "Creator-led content"
  },
  {
    "img": "/images/etsy-case-harvest.webp",
    "alt": "Hands opening a black presentation box on woven fabric",
    "title": "Collectibles packaging"
  },
  {
    "img": "/images/fsh-returns.webp",
    "alt": "Folded neutral clothing stacked in an open cardboard box",
    "title": "Folded apparel & returns"
  },
  {
    "img": "/images/fsh-conversion.webp",
    "alt": "Two women looking at a phone and a payment card over coffee",
    "title": "Drop-day buying"
  },
  {
    "img": "/images/ret-unbox.webp",
    "alt": "Hands opening a cardboard delivery box lined with tissue paper",
    "title": "Unboxing standard"
  },
  {
    "img": "/images/uk-journey-deliver.webp",
    "alt": "A courier handing a parcel to a customer beside a white delivery van",
    "title": "Tracked delivery"
  }
];

const creativeLists: string[][] = [
  [
    "On-body and on-foot photography, not only packshots",
    "Fabric, stitching, print and hardware in detail",
    "Colourways shown truthfully under honest light",
    "Edition and collaboration marks legible"
  ],
  [
    "Sizing and fit shown on real bodies",
    "Packaging photographed as it ships",
    "Editorial images a magazine could run",
    "No renders passed off as production samples"
  ]
];

const journeyLabels = [
  "Editorial moment",
  "Release page",
  "Drop checkout",
  "Delivered & kept"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "A release with a reason to exist",
      "Price set against retail and resale",
      "Quantities sized to real demand"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Story, materials and edition stated plainly",
      "Fit and sizing impossible to misread",
      "Photography at editorial standard"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Clean rights and honest scarcity",
      "Authentication and packaging cues",
      "Dates communicated when they move"
    ]
  },
  {
    "title": "Follow-through",
    "items": [
      "Fulfilment ready before the moment",
      "Returns route agreed in advance",
      "Unsold stock handled without brand damage"
    ]
  }
];

const campaignTimeline = [
  "Brand case",
  "Production",
  "Editorial build",
  "Drop day",
  "Fulfilment",
  "Post-drop"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Cultural Calendar",
    "items": [
      "Fashion weeks, sneaker cycles, music and sport moments",
      "Production booked before dates are promised",
      "Your own launches kept out of the drop's way"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Release Mechanics",
    "items": [
      "Allocation, limits and timing agreed with the platform",
      "Size curves from evidence, not optimism",
      "Contingency for both sell-out and slow stock"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Audience Traffic",
    "items": [
      "Your community warmed before announcement",
      "Creators briefed with real product",
      "No bought hype or fake queue theatre"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Drop",
    "items": [
      "Net after terms, freight, returns and content",
      "Sell-through by size and colourway",
      "Evidence assembled for the next release case"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Fit, rights, production and past sell-through assessed honestly. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Comparable drops, resale signals and a margin model on realistic partner terms."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A release concept and calendar, with drops, your store and wholesale given separate jobs."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Product, content, sizing and fulfilment made ready before any approach is made."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Audience warmed and the brand case presented — selection remains Complex's decision."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Sell-through, returns and net per release monitored, then the next moment planned from evidence."
  }
];

const fitRows = [
  {
    "goal": "Get taken seriously by a curated shop",
    "fit": "A brand case built on cultural fit, rights and production — never a promised slot."
  },
  {
    "goal": "Replace a dead NTWRK plan",
    "fit": "Commerce re-planned around Complex Shop and channels that still exist."
  },
  {
    "goal": "Run a drop that ships on time",
    "fit": "Production, freight and content locked before dates are announced."
  },
  {
    "goal": "Size limited runs sensibly",
    "fit": "Quantities from demand evidence, with a plan for stock that remains."
  },
  {
    "goal": "Protect the brand from resale chaos",
    "fit": "Pricing, limits and authentication planned with the platform."
  },
  {
    "goal": "Make editorial work for you",
    "fit": "Story and photography a magazine-led shop can actually use."
  },
  {
    "goal": "Reduce returns on apparel",
    "fit": "Fit, sizing and fabric information that prevents the exchange."
  },
  {
    "goal": "Choose the right channel mix",
    "fit": "Drops for moments, your store and wholesale for the catalogue."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-basket-shopping",
    "title": "Culture-First Thinking",
    "body": "We run Complex Shop as editorial commerce, not as another open marketplace."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About Selection",
    "body": "No promised listing, drop slot or sell-out; we prepare the case and say so plainly."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Current, Not Nostalgic",
    "body": "We plan for the shop that exists after NTWRK closed in November 2024."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "We Protect the Brand",
    "body": "Scarcity, pricing and unsold stock handled without cheapening the label."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Calendar Discipline",
    "body": "Production booked while a release date can still be kept."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "Sell-through by size and colourway drives the next run, not likes."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Net per release after terms, freight and returns — less flattering, more useful."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "Curated drops, your own store, wholesale and resale awareness in one plan."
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
    "name": "Streetwear label",
    "sub": "Complex Shop — curated release",
    "img": "/images/uk-ind-fashion.webp",
    "alt": "Clothing rails and fashion sketches in an industrial-style store",
    "gallery": "One sharp drop",
    "challenge": "A wide catalogue pitched where one release was wanted.",
    "services": "Brand case, release concept and editorial creative.",
    "strategy": "Assortment cut to a story, size curves from real sales, production locked early.",
    "result": "A credible case and a cleaner release plan.",
    "metrics": [
      {
        "value": "Sharper",
        "label": "Release"
      },
      {
        "value": "Cleaner",
        "label": "Rights"
      },
      {
        "value": "Ready",
        "label": "Production"
      }
    ]
  },
  {
    "name": "Collectibles maker",
    "sub": "Complex Shop — limited editions",
    "img": "/images/b2b-capabilities.webp",
    "alt": "Stacked cardboard boxes and packaging materials on wooden pallets",
    "gallery": "Editions with provenance",
    "challenge": "Edition claims and packaging that would not survive collectors.",
    "services": "Provenance, packaging and allocation planning.",
    "strategy": "Numbering documented, damage-proof packing, returns route agreed.",
    "result": "Firmer collector trust and fewer damage claims.",
    "metrics": [
      {
        "value": "Firmer",
        "label": "Trust"
      },
      {
        "value": "Fewer",
        "label": "Damage claims"
      },
      {
        "value": "Clearer",
        "label": "Editions"
      }
    ]
  },
  {
    "name": "Former NTWRK seller",
    "sub": "Complex Shop — channel rebuild",
    "img": "/images/ind-channel-store.webp",
    "alt": "A seller packing parcels at a desk with a laptop and boxes",
    "gallery": "After the app closed",
    "challenge": "A sales plan still pointed at NTWRK after November 2024.",
    "services": "Channel audit, drop planning and own-store routing.",
    "strategy": "Moments aimed at curated commerce, catalogue carried by the brand's own store.",
    "result": "A plan built on platforms that exist.",
    "metrics": [
      {
        "value": "Current",
        "label": "Channels"
      },
      {
        "value": "Clearer",
        "label": "Routing"
      },
      {
        "value": "Less",
        "label": "Dead spend"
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
    <div className="cpx-card-head">
      <span className="cpx-tile cpx-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="cpx-list-card">
      <div className="cpx-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function ComplexShopSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero cpx-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Complex Shop Seller Management</Pill>
              <h1>Complex Shop Seller Management for Streetwear, Sneakers and Collectibles</h1>
              <p className="lead">Complex Shop is curated, editorially led commerce — the shop that remained after NTWRK, which had acquired Complex, shut down its own marketplace on 20 November 2024 and merged commerce into Complex. That history defines the channel: approved brands, selected product and release moments attached to a magazine audience, not self-serve listings for anyone with stock. We prepare brands to be taken seriously there, plan drops that ship on time, and say plainly when a label is not ready or not a fit.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row cpx-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Complex Shop audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="cpx-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/fsh-hero.webp"
                  alt="Clothing rails of colourful garments in a loft-style retail store with a staircase"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="cpx-hero-stats">
                {heroStats.map((s) => (
                  <div className="cpx-hero-stat" key={s.label}>
                    <span className="cpx-hero-stat-icon">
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
      <section className="section cpx-page">
        <div className="container">
          <div className="cpx-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Complex Shop seller challenges we solve</h2>
            <p className="lead">Most failures here happen before any product is listed: no cultural case, unclear rights, production that cannot meet a date, or a plan still aimed at NTWRK. Curation rewards preparation and ignores persistence.</p>
          </div>
          <div className="cpx-prob-grid">
            {problems.map((pr) => (
              <article className="cpx-prob-card" key={pr.title}>
                <span className="cpx-tile cpx-tile-orange cpx-tile-lg">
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
      <section className="section section-soft cpx-page">
        <div className="container">
          <div className="cpx-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Complex Shop services</h2>
            <p className="lead">Eight services in the order this channel judges you: fit and readiness, the release itself, then editorial content, audience and fulfilment.</p>
          </div>
          <div className="cpx-services-grid">
            {services.map((sv) => (
              <article className="cpx-service-card" key={sv.num}>
                <p className="cpx-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="cpx-closing">Weighing curated drops against print-on-demand or your own store? See <Link href="/platforms/">all 484 platforms we support</Link> and our <Link href="/spreadshop-seller-management/">Spreadshop management</Link> for the opposite end of the spectrum.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft cpx-page">
        <div className="container">
          <div className="cpx-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Curated drop and partner management</h2>
            <p className="lead">Daily operations for a partner brand — timelines kept, production tracked, fulfilment duties confirmed and returns answered to an agreed route.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="cpx-closing">The same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, with a curation and production gate in front of it.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section cpx-page">
        <div className="container">
          <div className="cpx-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Release assortment &amp; product optimization</h2>
            <p className="lead">In a curated shop the assortment is the pitch. One sharp, well-documented release says more than a catalogue, and sizing errors return as exchanges.</p>
          </div>
          <div className="cpx-ops-grid">
            {catalogCards.map((c) => (
              <article className="cpx-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="cpx-closing">On many labels we review, the drop exists in a group chat and the factory has not been booked. Writing the release plan down is the first fix.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft cpx-page">
        <div className="container">
          <div className="cpx-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Complex Shop editorial discovery &amp; search</h2>
            <p className="lead">Discovery is editorial first and search second. Fans arrive from coverage and community, then search exact product, colourway and edition names.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="cpx-closing">Editorial discovery and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  cpx-page">
        <div className="container">
          <div className="cpx-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Complex Shop release marketing &amp; visibility</h2>
            <p className="lead">Spend works before a moment, warming an audience that already cares. Advertising a drop nobody wanted, on the day, rarely rescues it.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="cpx-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page; here, timing and audience are the skill.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft cpx-page">
        <div className="container">
          <div className="cpx-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Streetwear and collectibles creative</h2>
            <p className="lead">Photography has to sit beside magazine content without embarrassment. Eight asset types below — illustrative pool photography, not Complex Shop imagery or screenshots — in the order they usually matter.</p>
          </div>
          <div className="cpx-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="cpx-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="cpx-bullets-card">
            <div className="cpx-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="cpx-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section cpx-page cpx-navy">
        <div className="container">
          <div className="cpx-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion from editorial moment to kept product</h2>
            <p className="lead">Conversion is a release worth wanting, sized honestly, communicated clearly and delivered without drama. Hype without fulfilment converts into chargebacks.</p>
          </div>
          <div className="cpx-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="cpx-journey-item">
                <h4 className="cpx-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right cpx-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="cpx-conv-grid">
            {conversionCards.map((c) => (
              <article className="cpx-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list cpx-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="cpx-closing cpx-closing-navy">A drop that ships on time and fits as described builds the next invitation. A chaotic sell-out often does the opposite.</p>
        </div>
      </section>

      {/* 10. Trust and Safety */}
      <section className="section  cpx-page">
        <div className="container">
          <div className="cpx-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Trust &amp; Safety
            </Pill>
            <h2>Operations, fraud &amp; brand protection</h2>
            <p className="lead">The monitoring layer. Production slips, bots, counterfeits and returns decide whether a curated moment helps or hurts the label.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section cpx-page">
        <div className="container">
          <div className="cpx-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Drops, collaborations &amp; cultural peaks</h2>
            <p className="lead">The calendar runs on fashion, sneaker, music and sport moments — planned with production booked and content ready, not announced first.</p>
          </div>
          <div className="cpx-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="cpx-timeline-item">
                <h4 className="cpx-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right cpx-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="cpx-ops-grid">
            {campaignCards.map((c) => (
              <article className="cpx-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="cpx-closing">Drop day is won in the factory booking and the size curve, weeks earlier, not in the announcement post.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft cpx-page">
        <div className="container">
          <div className="cpx-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Complex Shop growth process</h2>
            <p className="lead">Six steps, with fit and readiness deliberately first. Approaching a curated shop before the product can ship is effort spent in the wrong order.</p>
          </div>
          <div className="cpx-steps-grid">
            {steps.map((st) => (
              <article className="cpx-step-card" key={st.num}>
                <p className="cpx-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="cpx-closing">No agency can sell you a slot that Complex has not offered. Readiness is the only honest lever.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section cpx-page">
        <div className="container">
          <div className="cpx-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Complex Shop services by business goal</h2>
            <p className="lead">Start from the outcome: a credible brand case, a release that ships, or a channel plan that no longer depends on a closed app.</p>
          </div>
          <div className="cpx-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`cpx-compare-row${i % 2 === 1 ? " cpx-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft cpx-page">
        <div className="container">
          <div className="cpx-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Complex Shop</h2>
            <p className="lead">Eight reasons you can check. Ask us whether your label is ready for curation at all, and why — that answer tells you more than a portfolio.</p>
          </div>
          <div className="cpx-why-grid">
            {whyUs.map((w) => (
              <article className="cpx-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section cpx-page">
        <div className="container">
          <div className="cpx-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Complex Shop results &amp; case studies</h2>
            <p className="lead">Three illustrative engagement patterns for streetwear, collectibles and former NTWRK sellers — directional outcomes only, never guaranteed acceptance, drop slots, sell-outs or sales. Full write-ups on the case studies page.</p>
          </div>
          <div className="cpx-case-grid">
            {cases.map((c) => (
              <article className="cpx-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="cpx-case-sub">{c.sub}</p>
                <Image className="cpx-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="cpx-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="cpx-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="cpx-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="cpx-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="cpx-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="cpx-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="cpx-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row cpx-case-btns">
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
      <section className="section cpx-page">
        <div className="container">
          <div className="cpx-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Complex Shop FAQs</h2>
            <p className="lead">Eight questions that come up in most Complex Shop conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section cpx-page final-cta-blue cpx-cta">
        <div className="container">
          <h2>Earn the moment, then ship it properly</h2>
          <p className="lead">Book a Complex Shop audit. We will assess cultural fit, rights, production, release economics and your wider channel mix, and tell you whether to approach now, prepare first, or spend the money elsewhere — whether or not you hire us.</p>
          <div className="btn-row cpx-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Complex Shop audit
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

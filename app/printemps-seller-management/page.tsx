import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Printemps Seller Management Agency | French Luxury Department Store",
  description: "Printemps brand and seller management for approved luxury and premium labels: concession readiness, French catalogue, authenticity, VAT, EPR, GPSR and clienteling.",
  alternates: { canonical: "https://dazzlecommerce.com/printemps-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/printemps-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Printemps Seller Management Agency | French Luxury Department Store",
    description: "Printemps brand and seller management for approved luxury and premium labels: concession readiness, French catalogue, authenticity, VAT, EPR, GPSR and clienteling.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Printemps Seller Management Agency | French Luxury Department Store",
    description: "Printemps brand and seller management for approved luxury and premium labels: concession readiness, French catalogue, authenticity, VAT, EPR, GPSR and clienteling.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Can anyone sell on Printemps?",
    "a": "No. Printemps is a curated luxury department store. Brands arrive through buying, concession or approved partnership routes, and placement is entirely its decision — never guaranteed, whatever an agency promises."
  },
  {
    "q": "What does a credible approach need?",
    "a": "A maison case: brand and clientele, current distribution, price architecture, hero range, campaign imagery with rights, authenticity evidence and service standards."
  },
  {
    "q": "Is discounting expected?",
    "a": "Luxury trading is full-price first. Any sales activity must sit within French law, store policy and your brand rules; permanent promotion usually disqualifies the conversation."
  },
  {
    "q": "What compliance applies?",
    "a": "Depending on products and structure: French VAT, EPR, GPSR, textile and cosmetics labelling, precious-material rules and consumer law. We map exact duties before onboarding."
  },
  {
    "q": "How do commercial terms generally work?",
    "a": "Concession, wholesale and online arrangements differ, and terms are negotiated with the store. We model margin under your actual terms rather than quoting invented rates."
  },
  {
    "q": "Who handles delivery, returns and repairs?",
    "a": "Work to your agreement, planned at luxury standard: insured tracked delivery, inspected returns, authenticity checks and a clear repair and aftercare route."
  },
  {
    "q": "Does the catalogue need native French?",
    "a": "Yes. Maison voice, French sizing, materials and care in French are part of the luxury standard, not localisation garnish."
  },
  {
    "q": "Can you manage other luxury channels too?",
    "a": "Yes — your boutique and selected partners, with distribution kept deliberately narrow and prices coherent."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-gem",
    "value": "Luxury",
    "label": "Maisons & designers"
  },
  {
    "icon": "fa-solid fa-handshake",
    "value": "Partnership",
    "label": "Concession or approved range"
  },
  {
    "icon": "fa-solid fa-certificate",
    "value": "Authenticity",
    "label": "Provenance evidenced"
  },
  {
    "icon": "fa-solid fa-language",
    "value": "En français",
    "label": "Maison voice, native copy"
  }
];

const heroChecks = [
  "Honest model first: Printemps selects brands — there is no open seller listing, and placement, format and timing are never guaranteed",
  "Luxury evidence before approach: distribution, price architecture, authenticity, imagery rights and service standards a buyer can verify",
  "Full-price discipline, French copy, VAT, EPR and GPSR obligations handled as brand protection, not admin"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "Assuming an open marketplace",
    "body": "Approaching a luxury department store as if registration equals listing."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "No maison case",
    "body": "A product list instead of heritage, distribution, clientele and why this store, now."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Price architecture that leaks",
    "body": "The same bag discounted on generalist sites while asking for luxury placement."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Authenticity left implicit",
    "body": "Provenance, serial, materials and authorised-distribution evidence unavailable."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Imagery below the house standard",
    "body": "Packshots and grey backgrounds beside campaign-level luxury editorial."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Translated luxury copy",
    "body": "English marketing pushed into French, losing the maison's voice entirely."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Materials described vaguely",
    "body": "Leather, stone, metal and fibre detail too thin for a considered purchase."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Sizing and fit uncertainty",
    "body": "Designer sizing without measurements, model detail or alteration guidance."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Soldes thinking in luxury",
    "body": "Markdown habits that damage the brand and the partnership at once."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Service unworthy of the price",
    "body": "Slow French client care, plain packaging and unclear repairs or returns."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "Stock spread too thin",
    "body": "Hero references out of stock in key sizes while tail lines sit."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Compliance as an afterthought",
    "body": "VAT, EPR, GPSR, labelling and cosmetics duties found during onboarding."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Printemps Partnership Management",
    "body": "Readiness, maison case and the trading rhythm for an approved concession, wholesale or online range.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "French Luxury Catalogue",
    "body": "Native French product stories, materials, measurements, care and provenance for fashion, leather goods, jewellery, beauty and home."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Printemps Discovery & SEO",
    "body": "Brand, designer, material, occasion and gift searches in French, without keyword-stuffing a luxury page.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Campaigns & Client Moments",
    "body": "Collection launches, gifting and store moments where invited — visibility that protects full price.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Season & Collection Management",
    "body": "Fashion weeks, new collections, Noël gifting, wedding and resort seasons planned collection by collection."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Campaign Photography & Creative",
    "body": "Editorial, detail and craftsmanship imagery to house standard, with rights cleared.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Conversion & Clienteling",
    "body": "Confidence at a considered price: fit, materials, authenticity, delivery and aftercare.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Distribution Coherence",
    "body": "Sell-through by reference and size, with distribution and pricing kept coherent everywhere.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "The rails and maisons you would sit beside, and the gap your brand credibly fills",
      "French luxury search language — maison, matière, occasion, cadeau — used with restraint",
      "Compliance and evidence map: VAT, EPR, GPSR, labelling, cosmetics, precious-material and consumer rules where applicable"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Maison Content",
    "items": [
      "French product stories in the brand's voice, not translated ad copy",
      "Materials, construction, origin, measurements and care stated precisely",
      "Authenticity, warranty, repairs and aftercare explained before purchase",
      "Designer sizing with garment measurements and fit intent"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Range Architecture",
    "items": [
      "Hero, core and seasonal references chosen for this store, not the whole warehouse",
      "Size and colour depth where demand actually sits",
      "Gift and entry pieces that recruit clients without diluting the maison",
      "Online range aligned with boutique and concession presence"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Sell-through and returns by reference, size and material",
      "Client questions turned into content fixes",
      "Collection learnings carried into the next buy",
      "Price and distribution leakage checked continuously"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Partnership file maintained — range, standards and service commitments",
    "French catalogue updated collection by collection",
    "Price and distribution coherence monitored across channels"
  ],
  [
    "French client-care coordination at luxury response standards",
    "Insured, tracked delivery and discreet packaging where required",
    "Returns inspected for wear and authenticity, recovered carefully"
  ],
  [
    "Launch and gifting moments prepared with stock committed",
    "Reporting on full-price sell-through, returns and net margin",
    "Weekly exceptions escalated before they become buyer conversations"
  ]
];

const organicLists: string[][] = [
  [
    "Maison and designer searches owned in French",
    "Material, occasion and gift terms woven into elegant copy",
    "Complete attributes: size, material, colour, occasion, stone, shade"
  ],
  [
    "Correct department and designer placement",
    "Campaign imagery as the click factor in a luxury grid",
    "Reviews and ratings protected by accuracy, not volume chasing"
  ],
  [
    "Full-price position defended against discount leakage",
    "Collection content refreshed ahead of launches and Noël",
    "Neighbouring maisons tracked with respect and precision"
  ]
];

const paidLists: string[][] = [
  [
    "Launch support for collections, not perpetual promotion",
    "Sponsored or featured visibility only where the store invites it",
    "Gift edits and client moments instead of percentage cuts"
  ],
  [
    "Timing around fashion weeks, Noël, weddings and resort",
    "Campaign creative in French, rights-cleared",
    "Entry and gift pieces used to recruit, heroes protected"
  ],
  [
    "Any markdown modelled for brand cost as well as margin",
    "Budget balanced across store, own boutique and approved partners",
    "Success judged on full-price sell-through and clientele"
  ]
];

const healthLists: string[][] = [
  [
    "Client feedback and French service monitoring",
    "Listing status — imagery, materials or compliance gaps",
    "Delivery, insurance and signature performance"
  ],
  [
    "Returns inspected by reason, wear and authenticity",
    "Hero-reference and key-size availability weekly",
    "Discount and grey-market leakage checks"
  ],
  [
    "Compliance maintenance: VAT, EPR, GPSR, labelling, cosmetics, consumer law",
    "Collection, gifting and fashion-week calendar readiness",
    "Reporting a maison and a buyer can both use"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/jwl-acquisition.webp",
    "alt": "A pearl necklace on a black bust beside a perfume bottle",
    "title": "Jewellery & fragrance"
  },
  {
    "img": "/images/dub-ind-fashion.webp",
    "alt": "Red and rust garments on rails against a floral boutique wall",
    "title": "Designer fashion"
  },
  {
    "img": "/images/bty-acquisition.webp",
    "alt": "Hands holding an open powder compact with a mirrored lid",
    "title": "Luxury beauty"
  },
  {
    "img": "/images/jwl-insight-seo.webp",
    "alt": "Gold rings arranged on rows of pale display cones",
    "title": "Fine jewellery detail"
  },
  {
    "img": "/images/fsh-merchandising.webp",
    "alt": "A folded shirt with glasses, wallet, watch and shoe in a flat lay",
    "title": "Leather & accessories"
  },
  {
    "img": "/images/jwl-insight-cro.webp",
    "alt": "A jeweller soldering a piece at a workshop bench",
    "title": "Craftsmanship"
  },
  {
    "img": "/images/bty-insight-conversion.webp",
    "alt": "Dark shelves of amber bottles and tubes in a perfumery",
    "title": "Fragrance & care"
  },
  {
    "img": "/images/jwl-insight-retention.webp",
    "alt": "A gold pendant necklace on a pale mannequin bust",
    "title": "Gifting & aftercare"
  }
];

const creativeLists: string[][] = [
  [
    "Campaign-level editorial, rights cleared for the store",
    "Leather grain, stitching, setting and hardware macro detail",
    "On-model drape, scale and fit imagery",
    "Materials and measurement information, elegantly presented"
  ],
  [
    "Fragrance and beauty texture and ritual photography",
    "Gift packaging and unboxing to house standard",
    "Craftsmanship and atelier stories where true",
    "Short films for movement, light and finish"
  ]
];

const journeyLabels = [
  "Desire",
  "Maison",
  "Materials & fit",
  "Client for life"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "A range chosen for Printemps, not dumped on it",
      "Hero, core and gift architecture",
      "Full price as the default, always"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Editorial imagery beside maisons",
      "Materials, measurements and provenance",
      "Key sizes available when desire peaks"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Authenticity and authorised distribution",
      "French client care, repairs and aftercare",
      "Insured delivery and clear returns"
    ]
  },
  {
    "title": "Retention",
    "items": [
      "Collections clients return for",
      "Beauty replenishment and gifting rituals",
      "Clienteling, not couponing"
    ]
  }
];

const campaignTimeline = [
  "Maison case",
  "Partnership",
  "French catalogue",
  "Collection launch",
  "Noël / peak",
  "Clienteling"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Luxury Calendar",
    "items": [
      "Fashion weeks, collection drops, Noël gifting, wedding and resort seasons planned ahead",
      "Hero references and gift pieces committed early",
      "Client-care and delivery capacity for considered purchases"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Price Discipline",
    "items": [
      "Full price protected; any sales activity within French law and brand rules",
      "No blanket markdown beside maisons",
      "Leakage on other channels closed before peak"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Store Moments",
    "items": [
      "Launches and edits where invited by the store",
      "French creative refreshed collection by collection",
      "Entry pieces recruit while heroes hold value"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Peak",
    "items": [
      "Full-price sell-through and clientele quality",
      "Returns and repair learnings",
      "Next collection buy sharpened by reference"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Maison Audit",
    "body": "Would a Printemps buyer take this seriously — brand, distribution, price architecture, imagery and service? If not yet, we say what must change."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Neighbouring maisons, French demand and a margin model with terms, VAT, EPR, insured freight and returns."
  },
  {
    "num": "03",
    "title": "Build the Case",
    "body": "Partnership file for concession, wholesale or approved range, with a collection calendar."
  },
  {
    "num": "04",
    "title": "French Catalogue",
    "body": "Maison-voice copy, materials, provenance and campaign imagery to house standard."
  },
  {
    "num": "05",
    "title": "Launch & Trade",
    "body": "Collection moments and gifting, full price defended."
  },
  {
    "num": "06",
    "title": "Clientele & Scale",
    "body": "Service, aftercare and next-collection planning before any wider distribution."
  }
];

const fitRows = [
  {
    "goal": "Assess luxury readiness",
    "fit": "An honest maison audit before any approach is made."
  },
  {
    "goal": "Prepare a partnership case",
    "fit": "Distribution, clientele, range and compliance evidence a buyer can verify."
  },
  {
    "goal": "Rebuild the French catalogue",
    "fit": "Maison voice, materials, measurements and provenance."
  },
  {
    "goal": "Protect full price",
    "fit": "Distribution and discount-leakage control across channels."
  },
  {
    "goal": "Win Noël gifting",
    "fit": "Gift architecture, packaging and delivery cut-offs prepared early."
  },
  {
    "goal": "Reduce considered-purchase returns",
    "fit": "Fit, material and scale clarity at source."
  },
  {
    "goal": "Run an approved range well",
    "fit": "Client care, stock and collection trading, weekly."
  },
  {
    "goal": "Expand without diluting",
    "fit": "Printemps alongside your boutique and selected partners only."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-basket-shopping",
    "title": "We Know It Is Not Open Listing",
    "body": "Partnership and curation first — we never sell you a registration that does not exist."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About the Bar",
    "body": "If the brand is not ready for Printemps, the audit says so and names the gap."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Maison Voice in French",
    "body": "Native copy that sounds like the house, not a translation engine."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "Authenticity as Evidence",
    "body": "Provenance, materials and authorised distribution documented."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Full-Price Discipline",
    "body": "Margin and brand equity protected together."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Reference-Level Data",
    "body": "Sell-through by hero, size and material."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Net margin after terms, VAT, freight and returns."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Distribution Coherence",
    "body": "Store, boutique and partners kept at one defensible price."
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
    "name": "Premium leather-goods label",
    "sub": "Printemps — accessories",
    "img": "/images/dub-ind-jewelry.webp",
    "alt": "Gold chains and bracelets arranged in dark display trays",
    "gallery": "Maison case rebuild",
    "challenge": "Good product, weak case: no distribution story and discount leakage online.",
    "services": "Audit, price coherence and French catalogue.",
    "strategy": "Range narrowed to heroes, leakage closed, materials and provenance evidenced.",
    "result": "A brand a luxury buyer could assess on its merits.",
    "metrics": [
      {
        "value": "Clearer",
        "label": "Maison case"
      },
      {
        "value": "Protected",
        "label": "Full price"
      },
      {
        "value": "Stronger",
        "label": "Evidence"
      }
    ]
  },
  {
    "name": "Designer womenswear",
    "sub": "Printemps — fashion",
    "img": "/images/can-ind-fashion.webp",
    "alt": "Bright pink and purple garments on rails in a multi-level boutique",
    "gallery": "Collection presentation",
    "challenge": "Campaign imagery existed; measurements, fabric and French copy did not.",
    "services": "Catalogue, sizing and launch planning.",
    "strategy": "Designer sizing explained, fabric stories written in French, key sizes deepened.",
    "result": "Fewer fit questions at a considered price.",
    "metrics": [
      {
        "value": "Fewer",
        "label": "Fit returns"
      },
      {
        "value": "Richer",
        "label": "Product stories"
      },
      {
        "value": "Steadier",
        "label": "Sell-through"
      }
    ]
  },
  {
    "name": "Fragrance house",
    "sub": "Printemps — beauty",
    "img": "/images/bty-insight-retention.webp",
    "alt": "A mint gift box, lipstick and beauty products arranged on marble",
    "gallery": "Gifting architecture",
    "challenge": "Beautiful bottles with no gift, ritual or ingredient structure for Noël.",
    "services": "Compliance, content and gifting.",
    "strategy": "Notes, warnings and rituals in French, gift sets and cut-offs planned.",
    "result": "A gifting range ready before the season, not during it.",
    "metrics": [
      {
        "value": "Ready",
        "label": "Noël range"
      },
      {
        "value": "Complete",
        "label": "Labelling"
      },
      {
        "value": "Higher",
        "label": "Confidence"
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
    <div className="prt-card-head">
      <span className="prt-tile prt-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="prt-list-card">
      <div className="prt-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function PrintempsSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero prt-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Printemps Seller Management</Pill>
              <h1>Printemps Seller Management for Approved Luxury &amp; Premium Brands</h1>
              <p className="lead">Printemps is not a marketplace you join with a feed. It is a French luxury department store built on maisons, designers and carefully chosen premium brands, where placement is a buying and partnership decision — concession, wholesale or approved online range — and presentation standards are unforgiving. We work only with brands that can plausibly meet that bar: sharpening the maison case, the French catalogue, authenticity and service evidence, and the full-price trading discipline luxury requires.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row prt-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Printemps audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="prt-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/jwl-gifting.webp"
                  alt="Necklaces and rings lit inside a dark glass luxury display case"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="prt-hero-stats">
                {heroStats.map((s) => (
                  <div className="prt-hero-stat" key={s.label}>
                    <span className="prt-hero-stat-icon">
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
      <section className="section prt-page">
        <div className="container">
          <div className="prt-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Printemps brand challenges we solve</h2>
            <p className="lead">Luxury placement is earned on brand, distribution and standards. Most approaches fail before price is discussed.</p>
          </div>
          <div className="prt-prob-grid">
            {problems.map((pr) => (
              <article className="prt-prob-card" key={pr.title}>
                <span className="prt-tile prt-tile-orange prt-tile-lg">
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
      <section className="section section-soft prt-page">
        <div className="container">
          <div className="prt-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Printemps services</h2>
            <p className="lead">Eight services from the maison audit to clienteling — for approved brands and brands honestly preparing to be.</p>
          </div>
          <div className="prt-services-grid">
            {services.map((sv) => (
              <article className="prt-service-card" key={sv.num}>
                <p className="prt-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="prt-closing">Considering other French routes too? See <Link href="/platforms/">all platforms we support</Link> — and which ones fit a luxury brand.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft prt-page">
        <div className="container">
          <div className="prt-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Partnership &amp; concession management</h2>
            <p className="lead">The weekly work behind an approved range: key sizes, French client care and price coherence.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="prt-closing">Same operating discipline as our <Link href="/ecommerce-management/">eCommerce management</Link> service, at maison standard.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section prt-page">
        <div className="container">
          <div className="prt-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>French luxury listings &amp; catalog optimization</h2>
            <p className="lead">Every reference is judged beside maisons. Materials, provenance and French voice carry the price.</p>
          </div>
          <div className="prt-ops-grid">
            {catalogCards.map((c) => (
              <article className="prt-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="prt-closing">Thin materials and provenance copy is where considered purchases stall. Precision here is conversion.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft prt-page">
        <div className="container">
          <div className="prt-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Printemps discovery &amp; organic visibility</h2>
            <p className="lead">Discovery is brand, department, occasion and gifting — handled with restraint, not keyword stuffing.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="prt-closing">Web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>; luxury discovery is handled more quietly.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  prt-page">
        <div className="container">
          <div className="prt-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Collection campaigns &amp; client moments</h2>
            <p className="lead">Visibility here means collection launches and store moments where invited, not perpetual promotion.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="prt-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft prt-page">
        <div className="container">
          <div className="prt-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Campaign content &amp; luxury creative</h2>
            <p className="lead">Campaign imagery and macro detail are the boutique window online. Eight asset types, in order.</p>
          </div>
          <div className="prt-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="prt-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="prt-bullets-card">
            <div className="prt-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="prt-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section prt-page prt-navy">
        <div className="container">
          <div className="prt-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion at a considered price</h2>
            <p className="lead">At a considered price, conversion is confidence: fit, materials, authenticity, delivery and aftercare.</p>
          </div>
          <div className="prt-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="prt-journey-item">
                <h4 className="prt-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right prt-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="prt-conv-grid">
            {conversionCards.map((c) => (
              <article className="prt-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list prt-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="prt-closing prt-closing-navy">Discounting recruits bargain hunters and dismisses clients. In luxury, full-price credibility is the growth strategy.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  prt-page">
        <div className="container">
          <div className="prt-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Operations &amp; client performance</h2>
            <p className="lead">Service failures cost more in luxury than stockouts. Both are monitored weekly.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section prt-page">
        <div className="container">
          <div className="prt-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Collections, Noël &amp; luxury peaks</h2>
            <p className="lead">Fashion weeks, collections, Noël, weddings and resort — planned collection by collection, full price intact.</p>
          </div>
          <div className="prt-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="prt-timeline-item">
                <h4 className="prt-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right prt-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="prt-ops-grid">
            {campaignCards.map((c) => (
              <article className="prt-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="prt-closing">Noël is won on gift architecture and hero stock committed months ahead, not December improvisation.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft prt-page">
        <div className="container">
          <div className="prt-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Printemps growth process</h2>
            <p className="lead">Six steps, starting with an honest readiness audit. Nothing is approached before the case is real.</p>
          </div>
          <div className="prt-steps-grid">
            {steps.map((st) => (
              <article className="prt-step-card" key={st.num}>
                <p className="prt-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="prt-closing">Approaching before the maison case is ready burns the introduction. Preparation comes first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section prt-page">
        <div className="container">
          <div className="prt-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Printemps services by business goal</h2>
            <p className="lead">Start from the outcome you need this collection. Most maisons need two of these, not eight.</p>
          </div>
          <div className="prt-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`prt-compare-row${i % 2 === 1 ? " prt-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft prt-page">
        <div className="container">
          <div className="prt-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Printemps</h2>
            <p className="lead">Eight reasons you can check rather than take on trust.</p>
          </div>
          <div className="prt-why-grid">
            {whyUs.map((w) => (
              <article className="prt-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section prt-page">
        <div className="container">
          <div className="prt-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Printemps results &amp; case studies</h2>
            <p className="lead">Three illustrative engagement patterns for luxury and premium brands in France — directional outcomes, not guaranteed placement or results.</p>
          </div>
          <div className="prt-case-grid">
            {cases.map((c) => (
              <article className="prt-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="prt-case-sub">{c.sub}</p>
                <Image className="prt-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="prt-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="prt-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="prt-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="prt-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="prt-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="prt-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="prt-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row prt-case-btns">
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
      <section className="section prt-page">
        <div className="container">
          <div className="prt-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Printemps FAQs</h2>
            <p className="lead">Eight questions that come up in most Printemps conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section prt-page final-cta-blue prt-cta">
        <div className="container">
          <h2>Find out whether your maison is ready for Printemps</h2>
          <p className="lead">Book a Printemps audit. We will assess maison readiness, distribution, French catalogue and service, and tell you plainly what stands between you and a credible approach.</p>
          <div className="btn-row prt-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Printemps audit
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

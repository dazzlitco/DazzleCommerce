import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Galeries Lafayette Seller Management Agency | French Department Store",
  description: "Galeries Lafayette marketplace seller management for approved fashion, beauty and home brands: French catalogue, curation case, VAT, EPR, GPSR and seasonal trading.",
  alternates: { canonical: "https://dazzlecommerce.com/galeries-lafayette-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/galeries-lafayette-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Galeries Lafayette Seller Management Agency | French Department Store",
    description: "Galeries Lafayette marketplace seller management for approved fashion, beauty and home brands: French catalogue, curation case, VAT, EPR, GPSR and seasonal trading.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Galeries Lafayette Seller Management Agency | French Department Store",
    description: "Galeries Lafayette marketplace seller management for approved fashion, beauty and home brands: French catalogue, curation case, VAT, EPR, GPSR and seasonal trading.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Can any seller list on Galeries Lafayette?",
    "a": "No. It is a curated department store, and brands and ranges are selected on fit, quality, price architecture and service. We prepare the case; acceptance, categories and timing are Galeries Lafayette's decision and never guaranteed."
  },
  {
    "q": "Does the catalogue really need to be in French?",
    "a": "Yes — native French, French sizing and centimetres. Shoppers search, filter and judge care and ingredient information in French, and translated feeds show it in conversion and returns."
  },
  {
    "q": "What compliance applies in France?",
    "a": "Typically French VAT, EPR registrations such as packaging and textiles where applicable, GPSR product safety, cosmetics and textile labelling, and French consumer and sales law. Exact duties depend on your products and structure, so we map them before onboarding."
  },
  {
    "q": "How do the soldes change pricing?",
    "a": "Winter and summer soldes are regulated sales periods with rules on reference prices and eligible stock. We plan markdown cadence and price files early instead of improvising discounts."
  },
  {
    "q": "How do fees generally work?",
    "a": "Under your commercial terms, typically commission by category plus freight, returns, EPR and promotional investment. We model delivered margin by size curve rather than quoting a headline rate."
  },
  {
    "q": "Who handles delivery and returns?",
    "a": "Work to your agreement, and plan for fashion try-on returns: inspection, fast return to stock and sizing fixes, plus honest Christmas cut-offs."
  },
  {
    "q": "Who owns the brand assets and catalogue?",
    "a": "Your business — French copy, imagery and product data included. We document it so it remains an asset across channels."
  },
  {
    "q": "Can you run La Redoute or Zalando alongside?",
    "a": "Yes, from one French catalogue and price architecture, adapted per channel so the curated store is never undercut by your own feed."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-landmark",
    "value": "Grand magasin",
    "label": "Curated French retail"
  },
  {
    "icon": "fa-solid fa-list-check",
    "value": "Approved brands",
    "label": "Selection, not open listing"
  },
  {
    "icon": "fa-solid fa-language",
    "value": "En français",
    "label": "Copy, sizing and care"
  },
  {
    "icon": "fa-solid fa-gift",
    "value": "Gifting",
    "label": "Beauty, fashion and home"
  }
];

const heroChecks = [
  "Honest model first: Galeries Lafayette curates its brands and marketplace ranges — acceptance, categories and timing are its decision and never guaranteed",
  "French-first catalogue: native copy, French sizing, fibre and care labelling, beauty ingredients and shade names a Paris shopper recognises",
  "VAT, EPR, GPSR, cosmetics and textile obligations evidenced before a single reference is proposed"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "Treating curation as a form",
    "body": "Applying with a generic feed instead of a brand, range and service case a buyer can defend."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "English copy in a French store",
    "body": "Machine-translated titles, care notes and shade names that read as imported, not selected."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Sizing nobody can trust",
    "body": "UK or US sizes without French equivalents, garment measurements or fit guidance."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Beauty without evidence",
    "body": "INCI lists, responsible-person detail, warnings or period-after-opening information missing."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Fibre content left vague",
    "body": "Composition, origin and care symbols absent on textiles that need them in France."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Discounting the brand away",
    "body": "Permanent promotion beside full-price department-store ranges, eroding the reason to be there."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Soldes planned in the soldes",
    "body": "Winter and summer sales stock, prices and legal reference prices improvised at the deadline."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Returns treated as failure",
    "body": "Fashion try-on returns unmodelled, uninspected and never fed back into sizing content."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Packshots without styling",
    "body": "Flat supplier images next to editorial fashion, beauty and home presentation."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Gift readiness ignored",
    "body": "No gift sets, wrapping information or Christmas delivery cut-offs for a gifting destination."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "EPR discovered late",
    "body": "Packaging, textile and other French extended-producer-responsibility registrations left until onboarding."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Price incoherence across channels",
    "body": "The same dress cheaper on a generalist marketplace than in the curated store."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Galeries Lafayette Account Management",
    "body": "Brand-readiness case, buyer-facing range plan and the weekly trading rhythm once a range is approved and live.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "French Listing & Catalog Management",
    "body": "Native French titles, attributes, sizing, composition, ingredients and imagery for fashion, beauty, accessories, children and home."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Galeries Lafayette SEO & Discovery",
    "body": "Discovery built on French occasion, material, silhouette, shade, skin-concern and gift searches — not translated English keywords.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Campaigns & Retail Media",
    "body": "Soldes, private-sale style moments and sponsored visibility where eligible, protected by brand-price rules.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "French Season Management",
    "body": "Rentrée, autumn fashion, Christmas gifting, winter and summer soldes, Mother's Day and wedding season stocked in advance."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Editorial Photography & Creative",
    "body": "On-model, detail, texture and gift imagery that can sit beside department-store editorial.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Conversion & Basket Optimization",
    "body": "Fit confidence, shade clarity, complete-the-look and gift attachment without cheapening the brand.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Channel Expansion",
    "body": "Sell-through by size, shade and season, plus a coherent route across French fashion retail and your own store.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "French search language for silhouette, occasion, matière, shade, routine and cadeau intent",
      "Department-store competitor ranges: which brands, price architecture and sizes already hold the rail",
      "Compliance map — French VAT, EPR for packaging and textiles where applicable, GPSR, cosmetics, labelling and consumer law"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "French Listing Content",
    "items": [
      "Titles a French shopper would write, with brand, cut, material and key detail up front",
      "French sizes with garment measurements, model height and fit notes; INCI and warnings for beauty",
      "Composition, care, origin and delivery and returns information stated before purchase",
      "Copy written in French first, never pushed through a translator from a supplier feed"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalogue Structure",
    "items": [
      "Colour and size variants grouped so a sold-out size never hides the whole style",
      "Category and occasion placement matched to Galeries Lafayette architecture",
      "Core, seasonal and gift ranges separated so soldes never swallow new collection",
      "Size-curve depth planned by reference, not spread evenly and hoped over"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Sell-through and returns by size, colour and shade, read together",
      "Returns reasons turned into measurement, fabric and shade fixes",
      "End-of-season markdown and re-presentation within French sales rules",
      "New-season refresh documented collection by collection"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Approved-brand file maintained — range, pricing architecture and service commitments",
    "French catalogue maintenance as collections drop and sizes sell through",
    "Price coherence checked against your other French channels"
  ],
  [
    "French customer-service coordination within agreed response standards",
    "Dispatch and delivery promises kept through soldes and Christmas",
    "Fashion returns inspected, steamed or quarantined and returned to stock fast"
  ],
  [
    "Campaign and soldes price files prepared and checked before deadlines",
    "Reporting on sell-through by size curve, returns and net margin",
    "Weekly fixes queued by revenue and rating impact"
  ]
];

const organicLists: string[][] = [
  [
    "French keyword research — robe de cérémonie, matière, coupe, teinte and cadeau terms",
    "Titles with the words French shoppers filter and search by",
    "Complete attributes: size, colour, material, occasion, skin type, shade"
  ],
  [
    "Category and occasion placement done properly, not dumped in nouveautés",
    "Editorial imagery as the click factor in a curated grid",
    "Ratings and review volume protected through sizing honesty"
  ],
  [
    "Full-price position defended against generalist-marketplace leakage",
    "Seasonal content refreshed ahead of rentrée, Christmas and soldes",
    "Competitor rails tracked across French department stores and fashion retail"
  ]
];

const paidLists: string[][] = [
  [
    "Campaign offers built by margin, size-curve health and brand rules",
    "Sponsored placements where eligible, tested by department",
    "Gift sets and complete-the-look bundles instead of blunt percentage cuts"
  ],
  [
    "Timing built around rentrée, Christmas, soldes, Mother's Day and wedding season",
    "Editorial-grade creative for every event, in French",
    "New-collection launch support kept separate from clearance"
  ],
  [
    "Discount depth modelled with commission, VAT, freight and fashion returns",
    "Budget split across Galeries Lafayette and adjacent French channels",
    "Promotion judged on net margin and brand equity, not headline revenue"
  ]
];

const healthLists: string[][] = [
  [
    "Ratings, reviews and French customer-service monitoring",
    "Listing status — rejected references, missing composition or INCI data",
    "Dispatch, tracking and delivery performance through peak"
  ],
  [
    "Returns by size and reason, with sizing content fixed at source",
    "Size-curve and shade availability monitored weekly",
    "Price coherence across French channels checked, not assumed"
  ],
  [
    "Compliance maintenance: VAT, EPR, GPSR, cosmetics, textile labelling, consumer law",
    "Soldes and gifting calendar awareness with legal price references ready",
    "Exception reporting a buyer or brand manager can act on"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/fsh-hero.webp",
    "alt": "Colourful clothing rails inside a bright multi-level fashion store",
    "title": "Fashion rails & collections"
  },
  {
    "img": "/images/bty-hero.webp",
    "alt": "Blue and white skincare bottles arranged on pale shelves",
    "title": "Beauty & skincare"
  },
  {
    "img": "/images/jwl-hero.webp",
    "alt": "Gold necklaces and rings displayed on stands in a warm boutique",
    "title": "Jewellery & accessories"
  },
  {
    "img": "/images/fsh-merchandising.webp",
    "alt": "A folded shirt with glasses, wallet, watch and shoe in a flat lay",
    "title": "Complete-the-look styling"
  },
  {
    "img": "/images/bty-merchandising.webp",
    "alt": "Skincare tubes, jars and a jade roller arranged on linen",
    "title": "Routines & ingredients"
  },
  {
    "img": "/images/uk-ind-home.webp",
    "alt": "A grey sofa and shelving in a glass-walled living room",
    "title": "Home & living"
  },
  {
    "img": "/images/jwl-merchandising.webp",
    "alt": "A jeweller working at a bench in a bright atelier",
    "title": "Jewellery craftsmanship"
  },
  {
    "img": "/images/fsh-returns.webp",
    "alt": "Folded neutral garments packed neatly in an open cardboard box",
    "title": "Delivery & returns"
  }
];

const creativeLists: string[][] = [
  [
    "On-model and editorial hero imagery, not supplier packshots",
    "Fabric, stitching, lining and hardware close-ups",
    "Size and measurement graphics in French, in centimetres",
    "Shade swatches photographed honestly, not colour-shifted"
  ],
  [
    "Beauty texture, application and routine imagery",
    "Gift-set and packaging photography before Christmas",
    "Home ranges styled in rooms, with dimensions stated",
    "Short clips for drape, movement and application"
  ]
];

const journeyLabels = [
  "Occasion",
  "Curation",
  "Fit & shade check",
  "Gift or keep"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Price architecture that belongs in a grand magasin",
      "Core, seasonal and gift ranges kept distinct",
      "Soldes planned, full price defended the rest of the year"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Editorial imagery beside curated neighbours",
      "French sizing, composition and shade clarity",
      "Size availability kept honest in peak"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "French service, ratings and clear returns",
      "Ingredients, warnings and care stated up front",
      "Delivery cut-offs published before gifting peaks"
    ]
  },
  {
    "title": "Retention",
    "items": [
      "New collections shoppers return to see",
      "Beauty replenishment and gift occasions",
      "Loyalty built on selection, not only markdown"
    ]
  }
];

const campaignTimeline = [
  "Collection plan",
  "Compliance",
  "French catalogue",
  "Season launch",
  "Soldes / Noël",
  "Post-peak"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "French Retail Calendar",
    "items": [
      "Rentrée, autumn fashion, Christmas gifting, winter and summer soldes, Mother's Day and weddings planned ahead",
      "Ranges built around occasion and weather, not warehouse leftovers",
      "Stock by size curve and carrier capacity committed early"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion Mechanics",
    "items": [
      "Soldes pricing with lawful reference prices and modelled margin",
      "Markdown by size-curve health, not blanket cuts",
      "Channel price coherence checked during every event"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Campaign Traffic",
    "items": [
      "Visibility scaled for gifting and soldes windows",
      "French titles and imagery refreshed ahead of peak",
      "New collection protected from clearance traffic"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Peak",
    "items": [
      "Net margin after commission, VAT, freight and returns",
      "Size and shade learnings fed into the next collection",
      "Returns stock recovered and re-presented fast"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Brand Audit",
    "body": "Curation fit, range, price architecture, French readiness, imagery and service. You keep the document either way — including if the answer is not yet."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "French search and competitor-rail analysis, plus a margin model with commission, VAT, EPR, freight and fashion returns in it."
  },
  {
    "num": "03",
    "title": "Build the Case",
    "body": "The approved-brand file and a twelve-month plan around rentrée, Noël and the soldes, with named owners."
  },
  {
    "num": "04",
    "title": "French Catalogue",
    "body": "Native copy, sizing, composition, INCI and editorial imagery built before any promotion."
  },
  {
    "num": "05",
    "title": "Trade the Season",
    "body": "Campaigns and visibility timed to the French calendar, full price defended between peaks."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Size curves, returns and ratings weekly, then more departments or adjacent French channels."
  }
];

const fitRows = [
  {
    "goal": "Get ready for curation",
    "fit": "Brand case, range plan and compliance file: VAT, EPR, GPSR, cosmetics and textile labelling."
  },
  {
    "goal": "Fix a catalogue that reads translated",
    "fit": "French-first copy, sizing, composition and shade data rebuilt reference by reference."
  },
  {
    "goal": "Improve discovery",
    "fit": "French search, occasion placement and attribute completeness."
  },
  {
    "goal": "Sell more at full price",
    "fit": "Editorial presentation and price coherence before any discounting."
  },
  {
    "goal": "Win Noël and the soldes",
    "fit": "Gift ranges, size-curve stock and lawful sales pricing prepared early."
  },
  {
    "goal": "Cut fashion returns",
    "fit": "Measurements, fit notes and returns-reason fixes at source."
  },
  {
    "goal": "Clear end of season cleanly",
    "fit": "Markdown cadence within French sales rules, new collection protected."
  },
  {
    "goal": "Expand in France",
    "fit": "Galeries Lafayette alongside La Redoute, Zalando, Amazon France and your own store on one price architecture."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-basket-shopping",
    "title": "Curation, Not Feed-Dumping",
    "body": "We build the case a buyer can defend — brand, rail fit and service — instead of uploading everything and hoping."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About the Bar",
    "body": "Selection is Galeries Lafayette's decision. If the range is not ready, we say so before you spend."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "French First",
    "body": "Native copy, French sizes and centimetres, because translated catalogues convert like translated catalogues."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "We Protect Ratings",
    "body": "Sizing honesty, dispatch discipline and fast returns recovery, monitored weekly."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Calendar Discipline",
    "body": "Rentrée, Noël and both soldes planned collection by collection."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Size-Curve Thinking",
    "body": "Sell-through read by size, colour and shade — where fashion margin actually leaks."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Net margin after commission, VAT, freight and returns."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Coherence",
    "body": "Department store, fashion marketplaces and your own store kept at one defensible price."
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
    "name": "Womenswear label",
    "sub": "Galeries Lafayette — fashion",
    "img": "/images/uk-ind-fashion.webp",
    "alt": "Patterned dresses on rails beneath a staircase in a fashion boutique",
    "gallery": "French sizing rebuild",
    "challenge": "A strong label proposing English copy and UK sizes to a French curated store.",
    "services": "Brand case, French catalogue and imagery.",
    "strategy": "Native copy, French size curves, garment measurements and editorial styling.",
    "result": "A range a buyer could assess seriously, with fewer sizing questions.",
    "metrics": [
      {
        "value": "Clearer",
        "label": "Size guidance"
      },
      {
        "value": "Stronger",
        "label": "Brand case"
      },
      {
        "value": "Fewer",
        "label": "Size returns"
      }
    ]
  },
  {
    "name": "Skincare brand",
    "sub": "Galeries Lafayette — beauty",
    "img": "/images/dub-ind-beauty.webp",
    "alt": "White and blue skincare bottles lined on bright shelves",
    "gallery": "Ingredients and routines",
    "challenge": "Beauty claims with no INCI, warnings or routine structure behind them.",
    "services": "Compliance file, content and gifting.",
    "strategy": "Responsible-person and labelling evidence, concern-led French copy and gift sets.",
    "result": "Listings that answer the questions beauty shoppers actually ask.",
    "metrics": [
      {
        "value": "Complete",
        "label": "INCI data"
      },
      {
        "value": "Higher",
        "label": "Confidence"
      },
      {
        "value": "Ready",
        "label": "Gift sets"
      }
    ]
  },
  {
    "name": "Home accessories range",
    "sub": "Galeries Lafayette — home",
    "img": "/images/dub-ind-home.webp",
    "alt": "A pale sofa and coffee table before full-height garden windows",
    "gallery": "Occasion merchandising",
    "challenge": "Home lines buried as products instead of wedding, gifting and seasonal stories.",
    "services": "Catalogue structure and seasonal trading.",
    "strategy": "Occasion collections, room-styled imagery and dimension clarity.",
    "result": "Steadier full-price sell-through between peaks.",
    "metrics": [
      {
        "value": "Steadier",
        "label": "Sell-through"
      },
      {
        "value": "Clearer",
        "label": "Dimensions"
      },
      {
        "value": "Healthier",
        "label": "Net margin"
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
    <div className="glf-card-head">
      <span className="glf-tile glf-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="glf-list-card">
      <div className="glf-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function GaleriesLafayetteSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero glf-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Galeries Lafayette Seller Management</Pill>
              <h1>Galeries Lafayette Seller Management for Curated Fashion, Beauty &amp; Home Brands</h1>
              <p className="lead">Galeries Lafayette is a name French shoppers associate with the grand magasin — fashion, beauty, accessories, children and the home, chosen rather than accumulated. That curation is the commercial point and the barrier: an anonymous catalogue feed, English copy and discount-first pricing look wrong here before anyone checks a spreadsheet. We prepare approved-brand cases, French product content and department-store service standards, then trade the range around the French fashion calendar.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row glf-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Galeries Lafayette audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="glf-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/dub-commerce-mall.webp"
                  alt="A grand multi-level department-store atrium with arched galleries and shoppers below"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="glf-hero-stats">
                {heroStats.map((s) => (
                  <div className="glf-hero-stat" key={s.label}>
                    <span className="glf-hero-stat-icon">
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
      <section className="section glf-page">
        <div className="container">
          <div className="glf-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Galeries Lafayette seller challenges we solve</h2>
            <p className="lead">A curated store judges the brand before the shopper judges the product. Most stalled approaches fail on rail fit, French content or service evidence — not on price.</p>
          </div>
          <div className="glf-prob-grid">
            {problems.map((pr) => (
              <article className="glf-prob-card" key={pr.title}>
                <span className="glf-tile glf-tile-orange glf-tile-lg">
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
      <section className="section section-soft glf-page">
        <div className="container">
          <div className="glf-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Galeries Lafayette services</h2>
            <p className="lead">Eight services from the curation case to the soldes. Selection, French catalogue quality and size-curve discipline gate everything else.</p>
          </div>
          <div className="glf-services-grid">
            {services.map((sv) => (
              <article className="glf-service-card" key={sv.num}>
                <p className="glf-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="glf-closing">Selling elsewhere in France too? See <Link href="/platforms/">all platforms we support</Link> for the wider picture.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft glf-page">
        <div className="container">
          <div className="glf-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Curated account &amp; brand management</h2>
            <p className="lead">The weekly work once approved: size availability, French service and price coherence are what hold a department-store range back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="glf-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to a curated French department store.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section glf-page">
        <div className="container">
          <div className="glf-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>French product listings &amp; catalog optimization</h2>
            <p className="lead">Catalogue work is front-loaded here, because buyers, compliance checks and curated neighbours all judge the listing before a shopper clicks.</p>
          </div>
          <div className="glf-ops-grid">
            {catalogCards.map((c) => (
              <article className="glf-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="glf-closing">On many ranges we review, French sizing, composition and ingredients are missing or translated. Fixing that is usually free conversion and fewer returns.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft glf-page">
        <div className="container">
          <div className="glf-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Galeries Lafayette search &amp; organic visibility</h2>
            <p className="lead">Discovery mixes site search, department browsing, occasions and seasonal edits. French keywords alone address one of four.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="glf-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  glf-page">
        <div className="container">
          <div className="glf-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Galeries Lafayette campaigns &amp; paid growth</h2>
            <p className="lead">Paid and promotional levers centre on campaigns, gifting moments and sponsored visibility where eligible — timed to France, not to a global media plan.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="glf-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft glf-page">
        <div className="container">
          <div className="glf-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Editorial content &amp; marketplace creative</h2>
            <p className="lead">Presentation is the storefront when your dress sits beside established French labels. Eight asset types, in the order they usually matter.</p>
          </div>
          <div className="glf-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="glf-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="glf-bullets-card">
            <div className="glf-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="glf-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section glf-page glf-navy">
        <div className="container">
          <div className="glf-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control checkout, so optimization means everything upstream: fit confidence, shade honesty, gifting clarity and trust.</p>
          </div>
          <div className="glf-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="glf-journey-item">
                <h4 className="glf-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right glf-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="glf-conv-grid">
            {conversionCards.map((c) => (
              <article className="glf-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list glf-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="glf-closing glf-closing-navy">A brand that only trades in the soldes trains French shoppers to wait. Full-price credibility in a grand magasin is worth more than deeper markdown.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  glf-page">
        <div className="container">
          <div className="glf-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Marketplace operations &amp; seller performance</h2>
            <p className="lead">Ratings, delivery through peak and returns outcomes decide whether a curated range keeps its place.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section glf-page">
        <div className="container">
          <div className="glf-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Rentrée, Noël, soldes &amp; French peaks</h2>
            <p className="lead">The year turns on rentrée, Christmas gifting, both soldes, Mother's Day and wedding season. Size-curve stock planned around them decides a large share of margin.</p>
          </div>
          <div className="glf-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="glf-timeline-item">
                <h4 className="glf-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right glf-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="glf-ops-grid">
            {campaignCards.map((c) => (
              <article className="glf-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="glf-closing">Peak is won on size curves and gift readiness, not last-minute price cuts. Treating Noël or the soldes as a normal week is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft glf-page">
        <div className="container">
          <div className="glf-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Galeries Lafayette growth process</h2>
            <p className="lead">Six steps, with curation fit and the French catalogue at the front — nothing else can start until the brand is approved and shoppable.</p>
          </div>
          <div className="glf-steps-grid">
            {steps.map((st) => (
              <article className="glf-step-card" key={st.num}>
                <p className="glf-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="glf-closing">Promoting a translated catalogue harder is the most common wasted effort here. The French foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section glf-page">
        <div className="container">
          <div className="glf-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Galeries Lafayette services by business goal</h2>
            <p className="lead">Start from the outcome you need this season. Most brands need two of these, not eight.</p>
          </div>
          <div className="glf-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`glf-compare-row${i % 2 === 1 ? " glf-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft glf-page">
        <div className="container">
          <div className="glf-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Galeries Lafayette</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="glf-why-grid">
            {whyUs.map((w) => (
              <article className="glf-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section glf-page">
        <div className="container">
          <div className="glf-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Galeries Lafayette results &amp; case studies</h2>
            <p className="lead">Three illustrative engagement patterns for fashion, beauty and home brands in France — directional outcomes, not guaranteed results. Full write-ups on the case studies page.</p>
          </div>
          <div className="glf-case-grid">
            {cases.map((c) => (
              <article className="glf-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="glf-case-sub">{c.sub}</p>
                <Image className="glf-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="glf-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="glf-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="glf-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="glf-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="glf-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="glf-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="glf-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row glf-case-btns">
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
      <section className="section glf-page">
        <div className="container">
          <div className="glf-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Galeries Lafayette FAQs</h2>
            <p className="lead">Eight questions that come up in most Galeries Lafayette conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section glf-page final-cta-blue glf-cta">
        <div className="container">
          <h2>Find out whether your brand belongs at Galeries Lafayette</h2>
          <p className="lead">Book a Galeries Lafayette audit. We will review curation fit, range, French catalogue, compliance, pricing and service, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row glf-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Galeries Lafayette audit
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

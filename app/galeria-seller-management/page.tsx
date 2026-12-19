import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "GALERIA Marketplace Seller Management Agency | Germany",
  description: "GALERIA marketplace seller management in Germany: curated department-store range, German listings, VAT and packaging EPR, seasonal campaigns and returns discipline.",
  alternates: { canonical: "https://dazzlecommerce.com/galeria-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/galeria-seller-management/",
    siteName: "Dazzle Commerce",
    title: "GALERIA Marketplace Seller Management Agency | Germany",
    description: "GALERIA marketplace seller management in Germany: curated department-store range, German listings, VAT and packaging EPR, seasonal campaigns and returns discipline.",
  },
  twitter: {
    card: "summary_large_image",
    title: "GALERIA Marketplace Seller Management Agency | Germany",
    description: "GALERIA marketplace seller management in Germany: curated department-store range, German listings, VAT and packaging EPR, seasonal campaigns and returns discipline.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Can anyone sell on the GALERIA marketplace?",
    "a": "No. GALERIA curates partner ranges to complement its department-store edit. Category fit, brand, quality and service are assessed, and acceptance and timing are GALERIA's decision — never guaranteed by an agency."
  },
  {
    "q": "Do listings have to be in German?",
    "a": "In practice, yes — and properly. German shoppers search in German, sizes and composition follow German conventions, and consumer information must be clear. We write listings in German rather than machine-translating an English feed."
  },
  {
    "q": "What is packaging EPR in Germany?",
    "a": "Under the Verpackungsgesetz, businesses putting packaged goods on the German market generally must register with LUCID and license their packaging volumes. Marketplaces check this. Confirm your exact obligations before launch; missing EPR can block listings."
  },
  {
    "q": "Do I need German VAT registration?",
    "a": "Often, depending on where stock sits and how you sell into Germany; OSS may cover some cross-border B2C sales, but German-held stock usually changes the answer. Take tax advice for your structure — we plan the catalogue around the confirmed position."
  },
  {
    "q": "How do GALERIA marketplace fees work?",
    "a": "Expect category-dependent commission under your partner terms, plus fulfilment, returns, EPR and any campaign investment. We model net margin in euros after VAT, not headline revenue."
  },
  {
    "q": "Who delivers and handles returns?",
    "a": "Plan on partner-led dispatch unless your terms say otherwise, with tracked German delivery and a returns route German shoppers will actually use. Slow cross-border returns are a rating problem, not just a cost."
  },
  {
    "q": "Who owns the account and catalogue?",
    "a": "Your business does — partner relationship, German product data and history. We operate with granted access and document everything for handover."
  },
  {
    "q": "Can you run GALERIA beside other German channels?",
    "a": "Yes, with one governed German catalogue adapted for GALERIA, Amazon.de, OTTO and Kaufland, and pricing kept coherent across them."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-store",
    "value": "Curated",
    "label": "Department-store edit"
  },
  {
    "icon": "fa-solid fa-language",
    "value": "German",
    "label": "Listings written, not translated"
  },
  {
    "icon": "fa-solid fa-recycle",
    "value": "EPR-ready",
    "label": "Verpackungsgesetz & LUCID"
  },
  {
    "icon": "fa-solid fa-gift",
    "value": "Seasonal",
    "label": "Weihnachten-led calendar"
  }
];

const heroChecks = [
  "Honest model first: GALERIA curates its marketplace range — category fit decides approval, and no agency can guarantee a place in the edit",
  "German catalogue written for German shoppers: sizes, composition, search terms and service copy, never a machine-translated feed",
  "VAT, packaging EPR registration and product safety settled before launch, not after a listing is blocked"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "No curated-range case",
    "body": "A catalogue dump sent where a department store expects an edit that fits its floors."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "Packaging EPR missing",
    "body": "No LUCID registration or packaging licensing, so Germany can stop the listings."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Machine-translated German",
    "body": "Titles no German shopper would search, with composition and care garbled."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "UK sizes in Germany",
    "body": "Sizing and measurements left in home-market conventions, and returns follow."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "VAT treated as admin",
    "body": "German VAT and invoicing discovered after the first sales, not before."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Returns with no German route",
    "body": "Shoppers asked to post parcels abroad at their own expense and patience."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Imagery below store standard",
    "body": "Supplier packshots beside department-store editorial."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "GPSR and labelling gaps",
    "body": "Responsible-person, safety and labelling detail missing for the EU market."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Sale-only trading",
    "body": "Full-price seasons ignored, then margin given away in Black Week."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Weihnachten started late",
    "body": "Stock, German content and gift sets left until November."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "Price copied from home",
    "body": "Home-market price plus shipping, uncompetitive against German ranges."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "One channel in isolation",
    "body": "GALERIA priced without reference to Amazon.de, OTTO or your own German store."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "GALERIA Marketplace Account Management",
    "body": "Readiness and range case, German catalogue, and the weekly trading rhythm once approved and live.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Listing & Catalogue Management",
    "body": "Product data, titles, attributes and imagery prepared for fashion, beauty, home, kitchen, toys and gifting — complete enough for German department-store shoppers to decide without guessing."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "GALERIA SEO & Discovery",
    "body": "Research built on German product, material, size and occasion terms — written as Germans search, not translated word for word, then mapped to titles, categories and filters rather than stuffed into copy.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Campaigns & Retail Media",
    "body": "Seasonal campaigns and sponsored visibility where GALERIA offers them to partners, modelled against net margin.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Seasonal Trading Management",
    "body": "Frühjahr and Easter, summer sale, back-to-school, autumn new season, Black Week and Weihnachten planned backwards from stock, content deadlines and carrier capacity."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Photography & Creative",
    "body": "Imagery that earns the click beside competing fashion, beauty, home, kitchen, toys and gifting and answers scale, finish and detail questions.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Conversion & Basket Optimisation",
    "body": "German delivery times, shipping costs and returns process explained, availability and complete outfits, home sets, gift wrapping and matching accessories treated as revenue levers, not footnotes.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Channel Expansion",
    "body": "Sell-through, returns and margin by line, with a sequenced route across Amazon.de, OTTO, Kaufland, Zalando where eligible and your own German store.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Demand research from German product, material, size and occasion terms — written as Germans search, not translated word for word",
      "Competing range, price and presentation review in Germany",
      "Category and compliance mapping: German VAT, packaging EPR registration and licensing (Verpackungsgesetz / LUCID), GPSR product safety, labelling, textiles composition and German consumer law"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Titles that put product, material or brand and the decisive detail first for German department-store shoppers",
      "Sizes in German conventions, materials composition, care, age guidance and safety detail in full",
      "German delivery times, shipping costs and returns process before checkout",
      "Copy written for this shopper, never lifted from a supplier feed"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalogue Structure",
    "items": [
      "Variants grouped as shoppers filter — size, colour, finish or pack",
      "Category placement matched to GALERIA architecture",
      "Imagery order set by the questions each category raises",
      "Core lines separated from seasonal and promotional heroes"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimisation",
    "items": [
      "Sell-through tracked by line, variant and price band",
      "Returns reasons turned into listing corrections",
      "End-of-season re-presentation before markdown",
      "Documented update cycle, so data never quietly rots"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Partner account management — range, brand presentation and German service standards",
    "Catalogue maintenance and seasonal refreshes on a fixed rhythm",
    "Price and competitor monitoring across Germany"
  ],
  [
    "Customer questions answered inside GALERIA expectations",
    "Dispatch and delivery monitoring — partner dispatch inside Germany with tracked delivery and a workable German returns address",
    "Returns logged by cause, not just counted"
  ],
  [
    "Campaign and promotion upkeep where eligible",
    "Reporting on sell-through, returns and net margin",
    "Weekly optimisation queue ranked by commercial impact"
  ]
];

const organicLists: string[][] = [
  [
    "Keyword research from German product, material, size and occasion terms — written as Germans search, not translated word for word",
    "Decisive terms placed early in titles",
    "Complete attributes, because filters cannot surface blank fields"
  ],
  [
    "Correct category and variant structure",
    "Grid imagery tested for click-through, not just beauty",
    "Reviews and service record protected as visibility inputs"
  ],
  [
    "Price position in Germany checked delivery-inclusive",
    "Seasonal content refreshed before demand arrives",
    "Adjacent channels watched for range and price moves"
  ]
];

const paidLists: string[][] = [
  [
    "Seasonal campaign participation prepared to department-store deadlines",
    "Sponsored placements where eligible, tested by category in German",
    "Bundles and sets built around complete outfits, home sets, gift wrapping and matching accessories"
  ],
  [
    "Timing aligned to Frühjahr and Easter, summer sale, back-to-school, autumn new season, Black Week and Weihnachten",
    "Creative and copy prepared to retail standard for each moment",
    "New-line launch support kept separate from evergreen trading"
  ],
  [
    "Offer depth modelled against commission, German VAT, packaging EPR, fulfilment, payment and returns",
    "Budget balanced across this channel and adjacent routes",
    "Success judged on net margin, not headline sales"
  ]
];

const healthLists: string[][] = [
  [
    "Ratings, reviews and customer-service monitoring",
    "Rejected, flagged or incomplete listings chased down",
    "Dispatch, tracking and delivery performance"
  ],
  [
    "Returns cause analysis by product",
    "Stock cover and sell-through by season",
    "Pricing checks against Germany competitors"
  ],
  [
    "Compliance upkeep: German VAT, packaging EPR registration and licensing (Verpackungsgesetz / LUCID), GPSR product safety, labelling, textiles composition and German consumer law",
    "Peak calendar and cut-off awareness",
    "Exception reporting — what needs a decision, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/fur-merchandising.webp",
    "alt": "Bright minimalist living space with curved white seating",
    "title": "Home & living"
  },
  {
    "img": "/images/bty-conversion.webp",
    "alt": "Skincare bottle, dropper, compact and jade roller flat lay",
    "title": "Beauty detail"
  },
  {
    "img": "/images/uk-ind-home.webp",
    "alt": "Grey sofa and shelving in a glass-walled living room",
    "title": "Furniture context"
  },
  {
    "img": "/images/case-kitchenary.webp",
    "alt": "Red cookware on a gas hob in a bright tiled kitchen",
    "title": "Kitchen & cookware"
  },
  {
    "img": "/images/fsh-returns.webp",
    "alt": "Folded neutral clothing packed in an open cardboard box",
    "title": "Returns-ready dispatch"
  },
  {
    "img": "/images/bty-acquisition.webp",
    "alt": "Hands holding an open powder compact with mirror",
    "title": "Beauty close-up"
  },
  {
    "img": "/images/fur-hero.webp",
    "alt": "Spacious living room with grey sectional and garden views",
    "title": "Seasonal home sets"
  },
  {
    "img": "/images/uk-ind-beauty.webp",
    "alt": "Blue and white beauty bottles on bathroom shelves",
    "title": "Range presentation"
  }
];

const creativeLists: string[][] = [
  [
    "Department-store hero imagery, not supplier packshots",
    "Scale and measurement graphics that prevent disappointment",
    "Detail and finish close-ups at honest colour",
    "Context imagery for fashion, beauty, home, kitchen, toys and gifting"
  ],
  [
    "Consistent treatment across every variant",
    "Campaign creative for Weihnachten and Black Week",
    "Brand presentation held to GALERIA standard",
    "Short clips where movement or process sells the product"
  ]
];

const journeyLabels = [
  "Intent",
  "German discovery",
  "Delivery check",
  "Seasonal return"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Price judged against comparable Germany ranges, delivery included",
      "Core, hero and seasonal lines given distinct jobs",
      "Promotion depth planned in advance"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Imagery that survives a crowded grid",
      "Sizes in German conventions, materials composition, care, age guidance and safety detail in full",
      "Availability kept honest through peak"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Reviews earned through service, then answered",
      "German delivery times, shipping costs and returns process before purchase",
      "Returns explained in plain language"
    ]
  },
  {
    "title": "Retention",
    "items": [
      "Seasonal reasons for German department-store shoppers to return",
      "Complete outfits, home sets, gift wrapping and matching accessories",
      "Habit built on reliability, not permanent discounting"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "Range & compliance",
  "Catalogue ready",
  "Season launch",
  "Peak",
  "Post-peak"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "German Department-Store Calendar",
    "items": [
      "Frühjahr and Easter, summer sale, back-to-school, autumn new season, Black Week and Weihnachten planned well ahead",
      "Ranges shaped to each moment rather than rebadged",
      "Stock and carrier capacity reserved against forecast"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion Mechanics",
    "items": [
      "Offers built from modelled net margin",
      "Markdown by line and stock age, never blanket",
      "Cross-channel price checks during events"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Campaign Traffic",
    "items": [
      "Visibility concentrated in eligible event windows",
      "Titles and imagery refreshed before peak",
      "New lines introduced inside existing demand"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Peak",
    "items": [
      "Net margin after commission, German VAT, packaging EPR, fulfilment, payment and returns",
      "Quality of event buyers and their returns",
      "Learnings written into the next season plan"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Category fit for a curated edit, German catalogue quality, VAT and packaging EPR position, pricing, imagery, fulfilment and returns in Germany. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Search demand, competing ranges and a margin model containing commission, German VAT, packaging EPR, fulfilment, payment and returns."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan around Frühjahr and Easter, summer sale, back-to-school, autumn new season, Black Week and Weihnachten, with named owners and target metrics."
  },
  {
    "num": "04",
    "title": "Optimise & Implement",
    "body": "Catalogue, imagery and delivery information fixed before visibility is pushed."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Department-store campaigns and seasonal visibility timed to the German calendar, where your range is eligible."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Service, returns and sell-through reviewed weekly, then expansion across Amazon.de, OTTO, Kaufland, Zalando where eligible and your own German store where it earns its place."
  }
];

const fitRows = [
  {
    "goal": "Get ready and launch in Germany",
    "fit": "Curated-range case plus German catalogue, VAT, packaging EPR (LUCID) and product-safety file."
  },
  {
    "goal": "Fix listings that do not convert",
    "fit": "Catalogue management — attributes, imagery, variants and delivery clarity."
  },
  {
    "goal": "Improve discovery",
    "fit": "GALERIA search work plus category placement and complete attributes."
  },
  {
    "goal": "Sell more at full price",
    "fit": "Presentation and catalogue depth first, promotions second."
  },
  {
    "goal": "Win peak season",
    "fit": "Stock, content and offer planning for Weihnachten and Black Week."
  },
  {
    "goal": "Protect your rating",
    "fit": "Responsive care, dispatch discipline and promises kept."
  },
  {
    "goal": "Clear end-of-season stock",
    "fit": "Markdown cadence, re-presentation and set offers for aged lines."
  },
  {
    "goal": "Expand beyond GALERIA",
    "fit": "One governed catalogue adapted across Amazon.de, OTTO, Kaufland, Zalando where eligible and your own German store, with pricing kept coherent."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-basket-shopping",
    "title": "Shopper-First Listings",
    "body": "We build for German department-store shoppers and the decision they are actually making, not generic marketplace traffic."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About the Bar",
    "body": "GALERIA curates its marketplace edit and Germany requires VAT, packaging EPR and German-language compliance. Approval is the store's decision; we say what is missing before you spend."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Catalogue Discipline",
    "body": "Product data and delivery detail treated as conversion work, not admin."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "We Protect Ratings",
    "body": "Dispatch, tracking and returns monitored weekly, because service decides standing."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Calendar Discipline",
    "body": "Frühjahr and Easter, summer sale, back-to-school, autumn new season, Black Week and Weihnachten planned ahead rather than chased."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Decisions",
    "body": "Sell-through, returns reasons and stock age drive the queue."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Margin after commission, German VAT, packaging EPR, fulfilment, payment and returns — less flattering, far more useful."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "GALERIA alongside Amazon.de, OTTO, Kaufland, Zalando where eligible and your own German store, catalogue and pricing in harmony."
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
    "name": "Home and kitchen brand",
    "sub": "GALERIA — home & kitchen",
    "img": "/images/fur-insight-retention.webp",
    "alt": "Living room with an orange sofa and tropical wall panels",
    "gallery": "German catalogue rebuild",
    "challenge": "Machine-translated listings, UK measurements and no composition detail beside department-store ranges.",
    "services": "German catalogue, imagery and compliance.",
    "strategy": "Listings rewritten in German, sizes and materials corrected, EPR and safety file completed, gift sets for Weihnachten.",
    "result": "Found in German search and returned less often.",
    "metrics": [
      {
        "value": "Higher",
        "label": "Conversion"
      },
      {
        "value": "Fewer",
        "label": "Returns"
      },
      {
        "value": "Clearer",
        "label": "German listings"
      }
    ]
  },
  {
    "name": "Fashion label entering Germany",
    "sub": "GALERIA — fashion",
    "img": "/images/fsh-insight-retention.webp",
    "alt": "Hand holding a phone showing a clothing shopping grid in a mall",
    "gallery": "Sizing and returns reset",
    "challenge": "Home-market sizes and a returns route that asked German shoppers to post abroad.",
    "services": "Catalogue, sizing and operations.",
    "strategy": "German size conventions with fit notes, local returns handling, full-price seasonal presentation.",
    "result": "Fewer fit returns and steadier ratings.",
    "metrics": [
      {
        "value": "Fewer",
        "label": "Fit returns"
      },
      {
        "value": "Steadier",
        "label": "Ratings"
      },
      {
        "value": "Higher",
        "label": "Full-price sales"
      }
    ]
  },
  {
    "name": "Kitchen and gifting range",
    "sub": "GALERIA — kitchen & gifts",
    "img": "/images/ecommerce-creative-content-kitchenary.webp",
    "alt": "Black saucepans and frying pans against a marble wall",
    "gallery": "Seasonal gift sets",
    "challenge": "Single lines with no gift sets, and Christmas content begun in November.",
    "services": "Seasonal planning, sets and campaigns.",
    "strategy": "Gift architecture built in autumn, campaign deadlines worked backwards, margin modelled after commission and EPR.",
    "result": "Larger seasonal baskets without blanket discounting.",
    "metrics": [
      {
        "value": "Larger",
        "label": "Basket size"
      },
      {
        "value": "Earlier",
        "label": "Peak readiness"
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
    <div className="gal-card-head">
      <span className="gal-tile gal-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="gal-list-card">
      <div className="gal-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function GaleriaSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero gal-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">GALERIA Marketplace Seller Management</Pill>
              <h1>GALERIA Marketplace Seller Management for Brands Selling in Germany</h1>
              <p className="lead">GALERIA is Germany's department-store name, and its online marketplace extends that curated, city-centre edit with selected partner ranges — fashion, beauty, home, kitchen, toys and gifting bought by shoppers who trust the store to have chosen well. It is curated rather than open, and Germany adds obligations an English-language feed never meets: German listings, VAT, packaging EPR under the Verpackungsgesetz, product safety and consumer law. We build the range case and the German catalogue together, so approval, discovery and returns are handled as one operation.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row gal-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a GALERIA audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="gal-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/fsh-conversion.webp"
                  alt="Two shoppers at a cafe table buying together on a smartphone"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="gal-hero-stats">
                {heroStats.map((s) => (
                  <div className="gal-hero-stat" key={s.label}>
                    <span className="gal-hero-stat-icon">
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
      <section className="section gal-page">
        <div className="container">
          <div className="gal-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>GALERIA seller challenges we solve</h2>
            <p className="lead">GALERIA rewards brands that fit a department-store edit and can trade properly in German. Most stalled sellers have a curation, language or compliance problem long before price matters.</p>
          </div>
          <div className="gal-prob-grid">
            {problems.map((pr) => (
              <article className="gal-prob-card" key={pr.title}>
                <span className="gal-tile gal-tile-orange gal-tile-lg">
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
      <section className="section section-soft gal-page">
        <div className="container">
          <div className="gal-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our GALERIA services</h2>
            <p className="lead">Eight services covering the whole GALERIA operation. Curated approval, German catalogue quality and EPR compliance gate everything else — so that is where the work starts.</p>
          </div>
          <div className="gal-services-grid">
            {services.map((sv) => (
              <article className="gal-service-card" key={sv.num}>
                <p className="gal-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="gal-closing">Selling elsewhere in Germany too? See <Link href="/platforms/">all platforms we support</Link> for the wider picture.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft gal-page">
        <div className="container">
          <div className="gal-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">The daily operating work behind fashion, beauty, home, kitchen, toys and gifting. Availability at peak and delivery reliability are what most often hold a range back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="gal-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to GALERIA.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section gal-page">
        <div className="container">
          <div className="gal-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Catalogue work comes first here, because GALERIA shoppers compare your listing against established ranges before they read a word of brand story.</p>
          </div>
          <div className="gal-ops-grid">
            {catalogCards.map((c) => (
              <article className="gal-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="gal-closing">On many ranges we review, German listings are machine-translated with UK sizes and no composition detail. Fixing language and sizing is usually free conversion and fewer returns.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft gal-page">
        <div className="container">
          <div className="gal-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>GALERIA search &amp; organic visibility</h2>
            <p className="lead">GALERIA discovery mixes German site search, category browsing, campaigns and the store's own seasonal storytelling. An English feed with German prices addresses none of them properly.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="gal-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  gal-page">
        <div className="container">
          <div className="gal-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>GALERIA campaigns &amp; paid growth</h2>
            <p className="lead">Paid and promotional levers centre on seasonal campaigns, sale moments and sponsored visibility where eligible. Timing them to the German calendar — and having German content ready — matters more than spend.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="gal-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft gal-page">
        <div className="container">
          <div className="gal-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">Presentation is the storefront when fashion, beauty, home, kitchen, toys and gifting sit in a grid. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="gal-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="gal-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="gal-bullets-card">
            <div className="gal-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="gal-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section gal-page gal-navy">
        <div className="container">
          <div className="gal-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control checkout, so optimisation means everything upstream — and on GALERIA, german delivery times, shipping costs and returns process explained, price and trust do much of the selling.</p>
          </div>
          <div className="gal-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="gal-journey-item">
                <h4 className="gal-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right gal-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="gal-conv-grid">
            {conversionCards.map((c) => (
              <article className="gal-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list gal-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="gal-closing gal-closing-navy">A brand that only trades on sale moments trains department-store shoppers to wait. Full-price presentation in proper German is worth more than deeper discounts.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  gal-page">
        <div className="container">
          <div className="gal-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Marketplace operations &amp; seller performance</h2>
            <p className="lead">The monitoring layer. Ratings, delivery performance and returns outcomes shape buyer trust and standing directly.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section gal-page">
        <div className="container">
          <div className="gal-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; regional peaks</h2>
            <p className="lead">The calendar concentrates around Frühjahr and Easter, summer sale, back-to-school, autumn new season, Black Week and Weihnachten. Planning range, stock and capacity around those moments decides a large share of the year.</p>
          </div>
          <div className="gal-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="gal-timeline-item">
                <h4 className="gal-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right gal-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="gal-ops-grid">
            {campaignCards.map((c) => (
              <article className="gal-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="gal-closing">Weihnachten is won on catalogue, stock and EPR paperwork finished in autumn. Treating Black Week as the moment to start is the common foreign-seller mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft gal-page">
        <div className="container">
          <div className="gal-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our GALERIA growth process</h2>
            <p className="lead">Six steps. Curated approval, German catalogue quality and EPR compliance gate everything else, so nothing else can start until products are eligible, compliant and shoppable.</p>
          </div>
          <div className="gal-steps-grid">
            {steps.map((st) => (
              <article className="gal-step-card" key={st.num}>
                <p className="gal-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="gal-closing">Promoting a thin catalogue harder is the most common wasted effort here. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section gal-page">
        <div className="container">
          <div className="gal-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>GALERIA services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most brands need two of these, not eight.</p>
          </div>
          <div className="gal-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`gal-compare-row${i % 2 === 1 ? " gal-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft gal-page">
        <div className="container">
          <div className="gal-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for GALERIA</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="gal-why-grid">
            {whyUs.map((w) => (
              <article className="gal-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section gal-page">
        <div className="container">
          <div className="gal-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>GALERIA results &amp; case studies</h2>
            <p className="lead">Three illustrative engagement patterns for fashion, beauty, home, kitchen, toys and gifting in Germany — directional outcomes, not guaranteed results. Full write-ups on the case studies page.</p>
          </div>
          <div className="gal-case-grid">
            {cases.map((c) => (
              <article className="gal-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="gal-case-sub">{c.sub}</p>
                <Image className="gal-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="gal-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="gal-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="gal-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="gal-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="gal-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="gal-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="gal-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row gal-case-btns">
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
      <section className="section gal-page">
        <div className="container">
          <div className="gal-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>GALERIA FAQs</h2>
            <p className="lead">Eight questions that come up in most GALERIA conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section gal-page final-cta-blue gal-cta">
        <div className="container">
          <h2>Find out what your brand could do on GALERIA</h2>
          <p className="lead">Book a GALERIA audit. We will review category fit, German catalogue, VAT and packaging EPR, pricing, imagery and returns, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row gal-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a GALERIA audit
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

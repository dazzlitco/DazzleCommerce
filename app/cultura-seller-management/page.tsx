import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Cultura Seller Management Agency | Books, Creative & Culture France",
  description: "Cultura marketplace seller management in France: books under prix unique, ISBN data, beaux-arts and loisirs créatifs, French catalogue, VAT, EPR, GPSR and rentrée trading.",
  alternates: { canonical: "https://dazzlecommerce.com/cultura-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/cultura-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Cultura Seller Management Agency | Books, Creative & Culture France",
    description: "Cultura marketplace seller management in France: books under prix unique, ISBN data, beaux-arts and loisirs créatifs, French catalogue, VAT, EPR, GPSR and rentrée trading.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Cultura Seller Management Agency | Books, Creative & Culture France",
    description: "Cultura marketplace seller management in France: books under prix unique, ISBN data, beaux-arts and loisirs créatifs, French catalogue, VAT, EPR, GPSR and rentrée trading.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Can we discount new books on Cultura?",
    "a": "No — new books in France sell under the prix unique, with strictly limited discounting and rules on delivery pricing. We plan book growth on discovery, availability and series completion, and keep promotions for categories where they are lawful."
  },
  {
    "q": "Is Cultura open to every seller?",
    "a": "No. Ranges are selected around books, creativity and culture, with catalogue and service standards. Acceptance and categories are Cultura's decision and never guaranteed."
  },
  {
    "q": "Why does ISBN accuracy matter so much?",
    "a": "The same title exists in many editions, formats and languages. Exact ISBN, publisher, date and series position decide discovery, the right delivery and the review that follows."
  },
  {
    "q": "What compliance applies?",
    "a": "Prix unique for books, VAT at the rate each product carries, EPR, GPSR, toy and kit safety with French instructions, chemical rules for some art materials, and consumer law — mapped per range."
  },
  {
    "q": "How do fees generally work?",
    "a": "Typically category commission under your terms, plus EPR, freight, damage and returns. Books on fixed prices need availability and basket economics, not discount maths."
  },
  {
    "q": "Who handles delivery and damage?",
    "a": "Work to your agreement, with packaging by class — books, frames, canvases and instruments — and book-delivery pricing kept within French rules."
  },
  {
    "q": "Does metadata need to be in French?",
    "a": "Yes: summaries, ages, instructions and technique terms in French, even when the book itself is in another language — stated clearly."
  },
  {
    "q": "Can you run Fnac alongside?",
    "a": "Yes, from one edition-accurate French catalogue, with pricing legality and safety data governed centrally."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-book-open",
    "value": "Books & manga",
    "label": "Prix unique respected"
  },
  {
    "icon": "fa-solid fa-palette",
    "value": "Beaux-arts",
    "label": "Creative materials"
  },
  {
    "icon": "fa-solid fa-barcode",
    "value": "ISBN data",
    "label": "Right edition, first time"
  },
  {
    "icon": "fa-solid fa-language",
    "value": "En français",
    "label": "Titles, ages, instructions"
  }
];

const heroChecks = [
  "Honest model first: Cultura selects marketplace ranges around culture and creativity — acceptance and categories are its decision, never guaranteed",
  "Prix unique built into the plan: new-book pricing and delivery follow French book law, so growth comes from discovery and availability, not discounting",
  "ISBN, edition, age, safety, VAT, EPR and GPSR evidence completed before a reference is listed"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "Discounting books illegally",
    "body": "Promotion plans that ignore the prix unique and French book-delivery rules."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "Wrong edition, right title",
    "body": "ISBN, format, publisher, language and publication date muddled across listings."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Manga series in chaos",
    "body": "Volumes, series order and French editions impossible to follow or complete."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Age guidance missing",
    "body": "Games, kits and children's books sold without age or reading-level clarity."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Safety marks absent",
    "body": "CE, warnings, small parts and French instructions missing on toys and kits."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Art materials underspecified",
    "body": "Pigment, paper weight, brush size and compatibility left to guesswork."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Rentrée stocked in September",
    "body": "Papeterie, school lists and creative kits arriving after families have bought."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Rentrée littéraire missed",
    "body": "New-season publishing moments treated as ordinary weeks."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Kits without contents",
    "body": "What's in the box, skill level and time never shown for loisirs créatifs."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "English metadata",
    "body": "Titles, summaries and instructions untranslated for French readers and parents."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "Fragile and flat packed alike",
    "body": "Books, canvases, frames and instruments damaged by generic packaging."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Gifting ignored",
    "body": "No age, occasion or passion-led gift structure for Christmas and birthdays."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Cultura Account Management",
    "body": "Seller readiness, cultural-range planning and the weekly rhythm once approved in France.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "French Listing & Catalog Management",
    "body": "ISBN and edition data, ages, contents, materials and safety for books, beaux-arts, kits, games and papeterie."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Cultura SEO & Discovery",
    "body": "French author, series, technique, age, occasion and passion searches, edition-accurate.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Campaigns & Retail Media",
    "body": "Seasonal visibility where eligible — and lawful: no discount mechanics books cannot carry.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Cultural Season Management",
    "body": "Rentrée, rentrée littéraire, Noël gifting, sales, holidays and creative resolutions stocked early."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Photography & Creative",
    "body": "Covers, spreads, materials, finished projects and contents imagery that answers the buyer's question.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Conversion & Basket Optimization",
    "body": "Series completion, materials attachment and gift confidence without illegal price games.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Channel Expansion",
    "body": "Sell-through by series, age and season, plus Fnac and your own store on one governed catalogue.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "French searches by author, series, volume, technique, age and occasion",
      "Competitor ranges across books, beaux-arts and loisirs créatifs",
      "Compliance map — prix unique for books, VAT rates by product, EPR, GPSR, toy and chemical safety, labelling and consumer law where applicable"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Exact ISBN or EAN, publisher, edition, format, language and date for books",
      "French summaries, age and reading level, series position and volume order",
      "Contents, skill level, time, materials and safety warnings for kits and games",
      "Paper weight, pigment, sizes and compatibility for beaux-arts"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalogue Structure",
    "items": [
      "Series and volumes linked so readers can complete a shelf",
      "Age, technique, room and occasion placement matched to Cultura architecture",
      "Books, creative, games and papeterie governed under their own rules",
      "New releases, backlist and seasonal ranges kept distinct"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Availability and sell-through by series, volume and age band",
      "Damage and returns reasons into packaging and content fixes",
      "Backlist rediscovery around adaptations, prizes and seasons",
      "Rentrée and Noël range reviews documented yearly"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Seller file, range and legal pricing rules maintained",
    "ISBN, edition and availability data kept exact",
    "Price checks that respect prix unique, not fight it"
  ],
  [
    "French customer service for editions, ages and gifts",
    "Packaging by fragility — books, frames, canvases, instruments",
    "Returns inspected for damage, completeness and resale"
  ],
  [
    "Rentrée and Noël stock and carrier capacity committed",
    "Reporting on series sell-through, damage and net margin",
    "Weekly fixes queued by discovery and rating impact"
  ]
];

const organicLists: string[][] = [
  [
    "Author, series, volume and technique keywords in French",
    "Titles edition-accurate, never keyword-stuffed",
    "Complete attributes: ISBN, age, format, language, materials"
  ],
  [
    "Series, age and occasion placement done properly",
    "Covers and finished-project imagery as the click factor",
    "Ratings protected by right-edition accuracy"
  ],
  [
    "Availability as the ranking lever books can legally pull",
    "Rentrée littéraire and gifting content refreshed early",
    "Competitor shelves tracked across French cultural retail"
  ]
];

const paidLists: string[][] = [
  [
    "Visibility for new releases and seasonal edits where eligible",
    "No discount mechanics on books the prix unique forbids",
    "Kits, materials and games promoted on modelled margin"
  ],
  [
    "Timing around rentrée, rentrée littéraire, Noël and holidays",
    "French creative by age, passion and occasion",
    "Series completion and materials attachment over price cuts"
  ],
  [
    "Spend modelled with commission, VAT, EPR, freight and damage",
    "Budget split across Cultura and adjacent French channels",
    "Promotion judged on discovery and net margin"
  ]
];

const healthLists: string[][] = [
  [
    "Ratings and wrong-edition complaint monitoring",
    "Listing status — ISBN, safety or labelling gaps",
    "Dispatch and delivery through rentrée and Noël"
  ],
  [
    "Damage and returns by packaging class",
    "Series and volume availability weekly",
    "Legal price and delivery-rule checks on books"
  ],
  [
    "Compliance: prix unique, VAT, EPR, GPSR, toy safety, consumer law",
    "Publishing and school calendar awareness",
    "Exceptions with owners, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/etsy-tile-detail.webp",
    "alt": "Hands shaping a clay pot on a pottery wheel",
    "title": "Loisirs créatifs"
  },
  {
    "img": "/images/ebay-tile-swatches.webp",
    "alt": "Fanned colour swatch books in green, blue, purple and red",
    "title": "Colour & beaux-arts"
  },
  {
    "img": "/images/etsy-case-aurelia.webp",
    "alt": "A maker's bench scattered with tools, pigments and clay",
    "title": "Materials & tools"
  },
  {
    "img": "/images/ebay-tile-branding.webp",
    "alt": "A desk with a laptop, drawing tablet and colour swatches",
    "title": "Papeterie & design"
  },
  {
    "img": "/images/etsy-tile-process.webp",
    "alt": "Hands raising a clay vessel on a wheel in a studio",
    "title": "Technique & process"
  },
  {
    "img": "/images/etsy-case-harvest.webp",
    "alt": "Hands opening a black presentation box on linen",
    "title": "Gifts & kits"
  },
  {
    "img": "/images/elc-hero.webp",
    "alt": "Shelves of headphones and small speakers in a bright store",
    "title": "Music & culture tech"
  },
  {
    "img": "/images/etsy-tile-scale.webp",
    "alt": "A yellow tape measure extended on a white background",
    "title": "Sizes & contents"
  }
];

const creativeLists: string[][] = [
  [
    "Covers, spines and spreads, edition-accurate",
    "Finished projects beside the kit that makes them",
    "Contents flat lays — everything in the box",
    "Pigment, paper and brush detail at true colour"
  ],
  [
    "Age, skill and time graphics in French",
    "Series and volume order visuals",
    "Gift presentation by passion and occasion",
    "Short technique clips for materials and kits"
  ]
];

const journeyLabels = [
  "Passion",
  "Right edition",
  "Age & contents",
  "Read, make, return"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Availability and accuracy where price is fixed by law",
      "New releases, backlist and seasonal architecture",
      "Creative ranges promoted on margin, books on discovery"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Edition, age and contents clarity",
      "Finished projects and true-colour materials",
      "Series order nobody has to guess"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Safety marks and French instructions",
      "Damage-proof packaging by class",
      "Honest release and delivery dates"
    ]
  },
  {
    "title": "Retention",
    "items": [
      "Next volume, next technique, next kit",
      "Materials replenishment",
      "Rentrée and gifting habits"
    ]
  }
];

const campaignTimeline = [
  "Range plan",
  "Legal & safety",
  "French catalogue",
  "Rentrée / releases",
  "Noël peak",
  "Backlist"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Cultural Calendar",
    "items": [
      "Rentrée and school lists, rentrée littéraire, Noël, holidays and creative resolutions planned ahead",
      "Release dates and series availability committed early",
      "Carrier capacity for fragile and flat peak orders"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Lawful Mechanics",
    "items": [
      "Prix unique and book-delivery rules respected in every offer",
      "Kits and materials promoted on delivered margin",
      "Gift and series bundles where the law allows"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Campaign Traffic",
    "items": [
      "Visibility scaled for releases, rentrée and gifting",
      "French metadata and imagery refreshed early",
      "Age and passion edits for gift buyers"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Peak",
    "items": [
      "Net margin after commission, VAT, EPR, freight and damage",
      "Series and age-band learnings",
      "Backlist and materials replenishment plans"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Cultural fit, ISBN data, safety, pricing legality, packaging and returns. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "French reader and maker demand, plus margin with commission, VAT by product, EPR, freight and damage."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "Twelve months around rentrée, releases and Noël, with legal rules written in."
  },
  {
    "num": "04",
    "title": "French Catalogue",
    "body": "Edition-accurate metadata, ages, contents and safety before promotion."
  },
  {
    "num": "05",
    "title": "Promote Lawfully",
    "body": "Discovery and seasonal visibility — never discount mechanics books cannot carry."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Series availability, damage and ratings weekly, then more categories or Fnac."
  }
];

const fitRows = [
  {
    "goal": "Get ready and launch",
    "fit": "Seller case plus prix unique, VAT, EPR, GPSR and safety evidence."
  },
  {
    "goal": "Fix edition chaos",
    "fit": "ISBN, format, series and volume data rebuilt."
  },
  {
    "goal": "Improve discovery",
    "fit": "French author, technique, age and occasion search."
  },
  {
    "goal": "Grow without discounting books",
    "fit": "Availability, series completion and backlist rediscovery."
  },
  {
    "goal": "Win the rentrée",
    "fit": "Papeterie, school and creative stock committed in summer."
  },
  {
    "goal": "Cut damage and returns",
    "fit": "Packaging by class, ages and contents clarity."
  },
  {
    "goal": "Sell kits properly",
    "fit": "Finished projects, contents and skill guidance."
  },
  {
    "goal": "Expand in France",
    "fit": "Cultura alongside Fnac, Amazon France where lawful, and your own store."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-basket-shopping",
    "title": "We Know the Prix Unique",
    "body": "Book growth planned inside French law, not around it."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About the Bar",
    "body": "Selection and safety standards are real; we say so first."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Edition Accuracy",
    "body": "ISBN and series data treated as conversion work."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "Age and Safety Fluency",
    "body": "Warnings, instructions and reading levels in French."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Calendar Discipline",
    "body": "Rentrée, releases and Noël planned seasons ahead."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Series-Level Data",
    "body": "Volumes, age bands and techniques, not just SKUs."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Margin after commission, VAT, EPR, freight and damage."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "One governed French catalogue across cultural retail."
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
    "name": "Manga and graphic-novel range",
    "sub": "Cultura — books",
    "img": "/images/artcat-hero.webp",
    "alt": "A laptop showing a product catalogue beside coffee and notebooks",
    "gallery": "Series and edition rebuild",
    "challenge": "Volumes listed out of order with mixed French editions and missing ISBNs.",
    "services": "Metadata, series structure and availability.",
    "strategy": "Edition-accurate data, volume order and release-date discipline.",
    "result": "Readers who can find and complete a series.",
    "metrics": [
      {
        "value": "Exact",
        "label": "Editions"
      },
      {
        "value": "Clearer",
        "label": "Series order"
      },
      {
        "value": "Steadier",
        "label": "Availability"
      }
    ]
  },
  {
    "name": "Beaux-arts materials brand",
    "sub": "Cultura — creative",
    "img": "/images/etsy-hero.webp",
    "alt": "Hands centring clay on a spinning pottery wheel",
    "gallery": "Specification content",
    "challenge": "Paints and paper sold without pigment, weight or compatibility detail.",
    "services": "French catalogue and true-colour creative.",
    "strategy": "Specifications, technique content and materials attachment.",
    "result": "Confident baskets from makers who know what they need.",
    "metrics": [
      {
        "value": "Richer",
        "label": "Specifications"
      },
      {
        "value": "Larger",
        "label": "Baskets"
      },
      {
        "value": "Fewer",
        "label": "Returns"
      }
    ]
  },
  {
    "name": "Children's kits and games",
    "sub": "Cultura — loisirs créatifs",
    "img": "/images/etsy-tile-lifestyle.webp",
    "alt": "Hands shaping a small clay cup at a workshop table",
    "gallery": "Age and safety reset",
    "challenge": "Kits with no age, contents or French safety information before Noël.",
    "services": "Compliance, content and gifting.",
    "strategy": "Age bands, contents flat lays, warnings and gift edits.",
    "result": "Gift buyers who can choose without guessing.",
    "metrics": [
      {
        "value": "Clearer",
        "label": "Age guidance"
      },
      {
        "value": "Complete",
        "label": "Safety data"
      },
      {
        "value": "Ready",
        "label": "Noël"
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
    <div className="cul-card-head">
      <span className="cul-tile cul-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="cul-list-card">
      <div className="cul-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function CulturaSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero cul-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Cultura Seller Management</Pill>
              <h1>Cultura Seller Management for Books, Creative &amp; Cultural Brands</h1>
              <p className="lead">Cultura is where France goes to read, draw, play and make — books and manga, beaux-arts, loisirs créatifs, papeterie, games, music and gifts, in large stores and online. It is also a market with rules generalist sellers trip over: new books sell under the prix unique, so discounting is not a strategy; ISBN and edition data decide whether the right book is found; and a paint, game or kit without age, safety and French instructions is a return waiting to happen. We build catalogue accuracy and seasonal trading around the French cultural calendar.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row cul-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Cultura audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="cul-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/etsy-tile-variation.webp"
                  alt="Hands fanning a circular colour chart over a craft table"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="cul-hero-stats">
                {heroStats.map((s) => (
                  <div className="cul-hero-stat" key={s.label}>
                    <span className="cul-hero-stat-icon">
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
      <section className="section cul-page">
        <div className="container">
          <div className="cul-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Cultura seller challenges we solve</h2>
            <p className="lead">France protects its books and expects accuracy from everyone else. Legal pricing, edition data and safety decide this marketplace.</p>
          </div>
          <div className="cul-prob-grid">
            {problems.map((pr) => (
              <article className="cul-prob-card" key={pr.title}>
                <span className="cul-tile cul-tile-orange cul-tile-lg">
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
      <section className="section section-soft cul-page">
        <div className="container">
          <div className="cul-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Cultura services</h2>
            <p className="lead">Eight services from ISBN governance to Noël gifting — law and catalogue first, promotion where it is allowed.</p>
          </div>
          <div className="cul-services-grid">
            {services.map((sv) => (
              <article className="cul-service-card" key={sv.num}>
                <p className="cul-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="cul-closing">Selling culture elsewhere in France too? See <Link href="/platforms/">all platforms we support</Link>.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft cul-page">
        <div className="container">
          <div className="cul-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; cultural-range management</h2>
            <p className="lead">Availability by volume, fragile packaging and French service are the daily work.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="cul-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, inside French book and safety law.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section cul-page">
        <div className="container">
          <div className="cul-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>ISBN, French listings &amp; catalog optimization</h2>
            <p className="lead">A catalogue judged by readers who know exactly which edition they ordered.</p>
          </div>
          <div className="cul-ops-grid">
            {catalogCards.map((c) => (
              <article className="cul-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="cul-closing">Wrong-edition listings cost more than weak advertising: the reader ordered a specific book, not a title.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft cul-page">
        <div className="container">
          <div className="cul-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Cultura search &amp; organic visibility</h2>
            <p className="lead">Discovery mixes author, series, age, technique and occasion. Keywords alone address one of five.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="cul-closing">Marketplace and web search differ; our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  cul-page">
        <div className="container">
          <div className="cul-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Lawful campaigns &amp; paid growth</h2>
            <p className="lead">Visibility timed to releases and rentrée, with no mechanics the prix unique forbids.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="cul-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft cul-page">
        <div className="container">
          <div className="cul-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Cover, kit &amp; marketplace creative</h2>
            <p className="lead">Covers, contents and finished projects answer the buyer's real question. Eight asset types, in order.</p>
          </div>
          <div className="cul-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="cul-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="cul-bullets-card">
            <div className="cul-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="cul-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section cul-page cul-navy">
        <div className="container">
          <div className="cul-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion without discounting books</h2>
            <p className="lead">When price is fixed by law, conversion is accuracy, availability and confidence.</p>
          </div>
          <div className="cul-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="cul-journey-item">
                <h4 className="cul-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right cul-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="cul-conv-grid">
            {conversionCards.map((c) => (
              <article className="cul-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list cul-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="cul-closing cul-closing-navy">Readers return for the next volume and makers for the next technique. Availability beats discounting — and for books, it is the only lawful lever.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  cul-page">
        <div className="container">
          <div className="cul-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Operations &amp; seller performance</h2>
            <p className="lead">Wrong editions, damage and release-date failures show up in ratings fast.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section cul-page">
        <div className="container">
          <div className="cul-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Rentrée, releases, Noël &amp; cultural peaks</h2>
            <p className="lead">Rentrée, rentrée littéraire, Noël and holidays concentrate reading, school and making.</p>
          </div>
          <div className="cul-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="cul-timeline-item">
                <h4 className="cul-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right cul-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="cul-ops-grid">
            {campaignCards.map((c) => (
              <article className="cul-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="cul-closing">The rentrée is won with summer stock commitments, not September apologies.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft cul-page">
        <div className="container">
          <div className="cul-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Cultura growth process</h2>
            <p className="lead">Six steps, with legality and metadata at the front.</p>
          </div>
          <div className="cul-steps-grid">
            {steps.map((st) => (
              <article className="cul-step-card" key={st.num}>
                <p className="cul-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="cul-closing">Promoting a catalogue with muddled ISBNs simply delivers the wrong edition faster. Foundations first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section cul-page">
        <div className="container">
          <div className="cul-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Cultura services by business goal</h2>
            <p className="lead">Start from the outcome you need this season. Most cultural brands need two of these, not eight.</p>
          </div>
          <div className="cul-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`cul-compare-row${i % 2 === 1 ? " cul-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft cul-page">
        <div className="container">
          <div className="cul-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Cultura</h2>
            <p className="lead">Eight reasons you can check rather than take on trust.</p>
          </div>
          <div className="cul-why-grid">
            {whyUs.map((w) => (
              <article className="cul-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section cul-page">
        <div className="container">
          <div className="cul-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Cultura results &amp; case studies</h2>
            <p className="lead">Three illustrative engagement patterns for books, beaux-arts and creative brands in France — directional outcomes, not guaranteed results.</p>
          </div>
          <div className="cul-case-grid">
            {cases.map((c) => (
              <article className="cul-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="cul-case-sub">{c.sub}</p>
                <Image className="cul-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="cul-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="cul-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="cul-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="cul-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="cul-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="cul-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="cul-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row cul-case-btns">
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
      <section className="section cul-page">
        <div className="container">
          <div className="cul-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Cultura FAQs</h2>
            <p className="lead">Eight questions that come up in most Cultura conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section cul-page final-cta-blue cul-cta">
        <div className="container">
          <h2>Find out what your cultural brand could do on Cultura</h2>
          <p className="lead">Book a Cultura audit. We will review cultural fit, ISBN data, prix unique readiness, safety, packaging and seasons, and name the two fixes that matter first.</p>
          <div className="btn-row cul-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Cultura audit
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

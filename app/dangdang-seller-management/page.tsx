import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Dangdang Seller Management Agency | China Books & Media Growth",
  description: "Dangdang seller management in China: Chinese book and media listings, local entity or partner readiness, publisher catalogue discipline, campaigns and compliance.",
  alternates: { canonical: "https://dazzlecommerce.com/dangdang-seller-management/" },
  openGraph: { images: ogDefaultImages, type: "article", locale: "en_US", url: "https://dazzlecommerce.com/dangdang-seller-management/", siteName: "Dazzle Commerce", title: "Dangdang Seller Management Agency | China Books & Media Growth", description: "Dangdang seller management in China: Chinese book and media listings, local entity or partner readiness, publisher catalogue discipline, campaigns and compliance." },
  twitter: { card: "summary_large_image", title: "Dangdang Seller Management Agency | China Books & Media Growth", description: "Dangdang seller management in China: Chinese book and media listings, local entity or partner readiness, publisher catalogue discipline, campaigns and compliance." },
  other: { "twitter:label1": "Time to read", "twitter:data1": "Less than a minute" },
};

const faqs: Faq[] = [
  {
    "q": "Can a foreign publisher sell directly on Dangdang?",
    "a": "Domestic selling in China generally requires a Chinese entity or a qualified local partner, with local payment, logistics, tax and Chinese-language service. Books add publishing, import and licensing questions. We check your rights and route against current requirements before any catalogue work."
  },
  {
    "q": "What is Dangdang best for?",
    "a": "Books first — literature, children's, education and exams — plus media and adjacent categories, alongside a wider general range. Its heritage audience comes to read, so category fit matters more than catalogue size."
  },
  {
    "q": "Why not just use Tmall or JD?",
    "a": "Many brands should use them too, and some should start there. Dangdang earns its place where reader intent, subject browsing and book campaigns suit your catalogue. We will tell you plainly if it does not."
  },
  {
    "q": "How do Dangdang fees work?",
    "a": "Plan around platform fees or commission under your seller or partner terms, plus discount contributions, logistics, packaging and returns. Terms vary by model and category, so we model net margin per title on actual terms."
  },
  {
    "q": "What catalogue data matters most?",
    "a": "Chinese title, author, publisher, ISBN, edition, publication date, subject, grade or reading age, contents and covers. Readers check they are buying the right edition; inaccurate data loses the sale and the review."
  },
  {
    "q": "How do campaigns and discounts work?",
    "a": "Book festivals, 618, Double 11, term and exam promotions and featured visibility where offered. Chinese book discounting can be aggressive, so frontlist, backlist and sets need different rules."
  },
  {
    "q": "Who owns the store and catalogue?",
    "a": "That depends on your entity or partner structure, which is exactly why it must be documented before launch — account, data, reviews and exit rights included. We flag this in the audit, not after."
  },
  {
    "q": "Can you run Dangdang alongside JD, Tmall and Douyin?",
    "a": "Yes. One accurate bibliographic catalogue can serve several Chinese channels, with pricing, campaigns and content adapted to each platform and its rules."
  }
];
const heroStats = [
  {
    "icon": "fa-solid fa-book-open",
    "value": "Books",
    "label": "Heritage category"
  },
  {
    "icon": "fa-solid fa-language",
    "value": "Chinese",
    "label": "Listings and service"
  },
  {
    "icon": "fa-solid fa-building",
    "value": "Local",
    "label": "Entity or partner needed"
  },
  {
    "icon": "fa-solid fa-graduation-cap",
    "value": "Education",
    "label": "Exams and school terms"
  }
];
const heroChecks = [
  "Honest model first: selling domestically in China generally needs a Chinese entity or a qualified local partner, Chinese-language service, local payment and logistics, and publishing or import compliance where it applies",
  "Listings in simplified Chinese by title, author, series, ISBN and edition, because readers search for a specific book, not a vibe",
  "Category fit before catalogue size: books, education, children's, media and adjacent lines first, general merchandise only where demand proves it"
];
type ProblemCard = { icon: string; title: string; body: string };
const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "No local route",
    "body": "Trying to trade domestically without a Chinese entity or qualified partner, payment and logistics."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "Rights and compliance gaps",
    "body": "Publishing, import, ISBN or licensing documents missing for the catalogue you want to sell."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Titles readers cannot find",
    "body": "English or abbreviated titles instead of Chinese title, author and series terms."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Thumbnail covers",
    "body": "Low-resolution covers with no contents, sample pages or set visuals."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Edition confusion",
    "body": "Revised, older and imported editions merged, then returns and angry reviews."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Discount dependence",
    "body": "Sales only in deep-discount festivals because backlist never earned discovery."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Term and exam peaks missed",
    "body": "School and exam dates arriving with no stock or updated editions."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Returns and damage",
    "body": "Poor packaging and wrong editions eating thin book margins."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Slow Chinese care",
    "body": "Parent and reader questions answered late or in English."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "General catalogue dump",
    "body": "Lines with no reading or education fit, lost against Tmall and JD."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "No title-level view",
    "body": "Frontlist, backlist and dead stock never separated in reporting."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Series unattached",
    "body": "Volumes, workbooks and companion editions never sold as a shelf."
  }
];
type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };
const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Dangdang Account Management",
    "body": "Store, publisher brands and the weekly trading rhythm once locally ready.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Listing & Catalog Management",
    "body": "Chinese bibliographic data, covers, contents and series structure done properly."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Dangdang SEO & Discovery",
    "body": "Keyword research for how readers search by title, author, grade and exam.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Campaigns & Book Promotions",
    "body": "Book festivals and platform campaigns, modelled against publisher margin.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Peak Season Management",
    "body": "School terms, exams, 618 and Double 11 planned with stock ready."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Photography & Creative",
    "body": "Covers, sample pages and set visuals that prove the edition.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Conversion & Basket Optimization",
    "body": "Series attachment, sets and reading lists that complete the shelf.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Channel Expansion",
    "body": "Sell-through by title and subject, plus a route across Chinese channels.",
    "href": "/ecommerce-marketing/"
  }
];
type OpsCard = { icon: string; title: string; items: string[] };
const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Keyword research in simplified Chinese, from how readers and parents in China actually search",
      "Competitor range and price analysis across books, education, children's reading and media",
      "Category, attribute and eligibility requirement mapping"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Simplified Chinese titles with author, series, publisher and edition clear",
      "ISBN, publication date, page count, language and age or grade detail",
      "Contents, sample pages and author introduction where rights allow",
      "Copy for a reader or parent checking this is the right edition"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalogue Structure",
    "items": [
      "Series, sets and single volumes structured without duplication",
      "Category placement by subject, grade, exam and reading age",
      "New, revised and older editions never confused",
      "Frontlist, backlist and evergreen education lines separated"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Performance tracking by title, variant and price band",
      "Returns and edition-complaint analysis feeding listing fixes",
      "Seasonal refresh, markdown and re-presentation cycle",
      "Continuous updates on a documented weekly cycle"
    ]
  }
];
const operationsLists: string[][] = [
  [
    "Account management — store, publisher brands and catalogue rights",
    "Catalogue maintenance and seasonal refreshes included",
    "Pricing and competitor monitoring across Dangdang, JD, Tmall and Douyin"
  ],
  [
    "Customer communication in simplified Chinese, inside platform response standards",
    "Operational monitoring — dispatch, logistics, delivery and reviews",
    "Returns and damaged or wrong-edition cases handled cleanly"
  ],
  [
    "Platform campaigns and book promotions maintenance and eligibility checks",
    "Performance reporting on sell-through, costs and net margin",
    "Ongoing optimization queued weekly and prioritised by revenue impact"
  ]
];
const organicLists: string[][] = [
  [
    "Keyword research in simplified Chinese, including local synonyms and spellings",
    "Titles with title, author, series and edition terms up front",
    "Attribute completeness, which feeds search filters"
  ],
  [
    "Category placement and variant structure done properly",
    "Imagery quality as a click-through factor in results grids",
    "Reviews, edition accuracy and dispatch speed as standing visibility inputs"
  ],
  [
    "Price position against comparable Chinese offers, delivery included where it applies",
    "Seasonal content refreshed ahead of school terms and Double 11",
    "Competitor tracking across the channels your buyers compare"
  ]
];
const paidLists: string[][] = [
  [
    "Platform campaigns and book promotions constructed by margin and stock position",
    "Sponsored or featured visibility where the platform offers it, tested by category",
    "Series sets, workbooks and companion editions that complete the shelf"
  ],
  [
    "Campaign timing built around school terms, exam seasons, 618, Double 11 and reading festivals",
    "Local-language creative and copy for every event",
    "Launch support separated from evergreen trading activity"
  ],
  [
    "Spend modelled against commission or platform fees, discounts, logistics and returns",
    "Channel-level budget split so one platform never starves the rest",
    "Promotion measured against net margin and qualified demand, not clicks alone"
  ]
];
const healthLists: string[][] = [
  [
    "Reviews, edition accuracy and dispatch speed and customer-message monitoring",
    "Listing status — rejected, flagged, expired or non-compliant items",
    "Dispatch, logistics, delivery and reviews tracking"
  ],
  [
    "Returns tracking with cause analysis by title",
    "Stock, availability and sell-through monitoring by line and season",
    "Pricing monitoring across Dangdang, JD, Tmall and Douyin"
  ],
  [
    "Chinese publishing, import, ISBN and advertising and data maintenance",
    "Peak and seasonal calendar awareness",
    "Operational reporting with an exception list, not a data dump"
  ]
];
type CreativeTile = { img: string; alt: string; title: string };
const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/tca-read.webp",
    "alt": "Reading material presented for book buyers",
    "title": "Cover presentation"
  },
  {
    "img": "/images/hlt-education.webp",
    "alt": "Education and learning material in use",
    "title": "Education and exams"
  },
  {
    "img": "/images/etsy-tile-lifestyle.webp",
    "alt": "An illustrated product shown in a home setting",
    "title": "Children's reading"
  },
  {
    "img": "/images/how-we-work-reading-result.webp",
    "alt": "A person reading results and documents",
    "title": "Contents and sample pages"
  },
  {
    "img": "/images/tbr-read.webp",
    "alt": "Books and reading content arranged for browsing",
    "title": "Series and sets"
  },
  {
    "img": "/images/aliexpress-tile-lifestyle.webp",
    "alt": "Lifestyle products shown in everyday use",
    "title": "Media and adjacent lines"
  },
  {
    "img": "/images/tmd-read.webp",
    "alt": "Reading content presented in detail",
    "title": "Backlist discovery"
  },
  {
    "img": "/images/1688-tile-packaging.webp",
    "alt": "Products packed carefully for shipment",
    "title": "Protective packaging"
  }
];
const creativeLists: string[][] = [
  [
    "Sharp covers, spines and back covers, not thumbnails",
    "Contents and sample-page imagery where rights allow",
    "Set and series visuals showing every volume",
    "Age, grade and exam graphics parents can scan"
  ],
  [
    "Author and illustrator presentation in Chinese",
    "618, Double 11 and reading-festival campaign creative",
    "Comparison graphics for revised editions",
    "Short clips of children's and illustrated books in hand"
  ]
];
const journeyLabels = [
  "Title search",
  "Edition check",
  "Reviews",
  "Next volume"
];
type ConversionCard = { title: string; items: string[] };
const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Price against comparable Chinese offers, total cost included",
      "Price and discount against JD and Tmall for the same edition",
      "Promotion depth planned, not panicked"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Imagery that survives grid comparison on a phone",
      "Cover, contents, sample pages and edition clarity",
      "Availability kept honest, especially in peak"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Authentic, licensed editions with correct ISBN data",
      "Reviews and responsive Chinese customer service",
      "Dispatch and packaging that protect books in transit"
    ]
  },
  {
    "title": "Retention",
    "items": [
      "Series readers who return for the next volume",
      "Parents buying by term, grade and exam",
      "Reading lists and publisher collections"
    ]
  }
];
const campaignTimeline = [
  "Plan",
  "Rights and stock",
  "Catalogue ready",
  "Term launch",
  "Double 11",
  "Post-peak"
];
const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Chinese Reading Calendar",
    "items": [
      "School terms, exam seasons, 618, double 11 and reading festivals planned well ahead",
      "Ranges built around textbooks, exam preparation, children's sets and gifting",
      "Print, stock and warehouse capacity planned against term and exam dates"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion Mechanics",
    "items": [
      "Offer construction with modelled net margin",
      "Markdown cadence by line, not blanket cuts",
      "Price monitoring across competing channels during events"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Campaign Traffic",
    "items": [
      "Visibility scaled for event windows",
      "Imagery and title refresh ahead of peak",
      "New lines introduced inside event traffic, not after it"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Peak",
    "items": [
      "Net margin after commission or platform fees, discounts, logistics and returns",
      "Buyer quality and repeat behaviour from event traffic",
      "Learnings written into the next peak plan"
    ]
  }
];
type Step = { num: string; title: string; body: string };
const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Chinese entity or partner readiness, rights and compliance, category fit, catalogue data, pricing, imagery and logistics. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Simplified chinese keyword research, competitor analysis, plus a margin model with commission or platform fees, discounts, logistics and returns in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan around school terms, exam seasons, 618, Double 11 and reading festivals, with named owners and target metrics."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Fix ISBN data, editions, covers and series structure before joining campaigns."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Platform campaigns and book promotions and visibility timed to demand, scaled only where the margin holds."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Reviews, dispatch and returns monitored weekly, then scaling — more subjects, or adjacent Chinese channels."
  }
];
const fitRows = [
  {
    "goal": "Enter China properly",
    "fit": "Entity or partner, rights, compliance and catalogue readiness."
  },
  {
    "goal": "Fix listings that do not convert",
    "fit": "ISBN data, covers, contents, editions and series structure."
  },
  {
    "goal": "Be found by readers",
    "fit": "Chinese SEO by title, author, subject, grade and exam."
  },
  {
    "goal": "Grow backlist",
    "fit": "Reading lists, sets and subject discovery beyond frontlist."
  },
  {
    "goal": "Win term and exam season",
    "fit": "Updated editions, stock and campaigns planned to fixed dates."
  },
  {
    "goal": "Protect reviews",
    "fit": "Edition accuracy, packaging and fast Chinese care."
  },
  {
    "goal": "Clear slow stock",
    "fit": "Sets, bundles and honest markdowns for older lines."
  },
  {
    "goal": "Expand across China",
    "fit": "Dangdang alongside JD, Tmall and Douyin on one catalogue."
  }
];
const whyUs = [
  {
    "icon": "fa-solid fa-store",
    "title": "Reader-First Thinking",
    "body": "Buyers search for a title and check the edition. We build data that way."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About Local",
    "body": "Entity, partner, rights and compliance stated before you spend."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Catalogue Discipline",
    "body": "Bibliographic accuracy treated as conversion work, not admin."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "We Protect Reviews",
    "body": "Edition, damage and dispatch issues monitored weekly."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Chinese Calendar Discipline",
    "body": "Terms, exams, 618 and Double 11 planned well ahead."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "Title, subject and stock-age data drive decisions."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Net margin after fees, discounts, logistics and returns."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "Dangdang alongside JD, Tmall and Douyin, in harmony."
  }
];
type CaseStudy = { name: string; href?: string; sub: string; img: string; alt: string; gallery: string; challenge: string; services: string; strategy: string; result: string; metrics: { value: string; label: string }[] };
const cases: CaseStudy[] = [
  {
    "name": "Harbour Children's Books",
    "sub": "Dangdang — children's, illustrative",
    "img": "/images/etsy-hero.webp",
    "alt": "Illustrated and crafted products in a studio",
    "gallery": "Series catalogue rebuild",
    "challenge": "Volumes listed separately with thumbnail covers and no reading-age data.",
    "services": "Catalogue, imagery and term planning.",
    "strategy": "Series sets, age graphics, sample pages and school-term campaigns.",
    "result": "Better set conversion and steadier term sales.",
    "metrics": [
      {
        "value": "Higher",
        "label": "Set conversion"
      },
      {
        "value": "Fewer",
        "label": "Edition returns"
      },
      {
        "value": "Steadier",
        "label": "Term sales"
      }
    ]
  },
  {
    "name": "Meridian Education",
    "sub": "Dangdang — exams, illustrative",
    "img": "/images/tav-read.webp",
    "alt": "Learning and education material in use",
    "gallery": "Exam-season range edit",
    "challenge": "Older editions still live after syllabus changes, reviews suffering.",
    "services": "Compliance, range operations and campaigns.",
    "strategy": "Edition clean-up, grade and exam structure, stock planned to exam dates.",
    "result": "Fewer complaints and cleaner peak sell-through.",
    "metrics": [
      {
        "value": "Fewer",
        "label": "Complaints"
      },
      {
        "value": "Higher",
        "label": "Peak sell-through"
      },
      {
        "value": "Lower",
        "label": "Dead stock"
      }
    ]
  },
  {
    "name": "Northlight Media",
    "sub": "Dangdang — media and backlist, illustrative",
    "img": "/images/tcn-hero.webp",
    "alt": "Media and content products presented online",
    "gallery": "Reading-festival creative",
    "challenge": "Sales only on deep discounts, backlist invisible the rest of the year.",
    "services": "Merchandising, discovery and campaigns.",
    "strategy": "Reading lists, author pages in Chinese and backlist bundles.",
    "result": "Steadier full-price mix and larger baskets.",
    "metrics": [
      {
        "value": "Larger",
        "label": "Basket size"
      },
      {
        "value": "Steadier",
        "label": "Full-price mix"
      },
      {
        "value": "More",
        "label": "Backlist sales"
      }
    ]
  }
];

function CheckList({ items }: { items: string[] }) {
  return (<ul className="check-list check-list-blue">{items.map((item) => (<li key={item}>{item}</li>))}</ul>);
}
function CardHead({ icon, title, href }: { icon: string; title: string; href?: string }) {
  return (<div className="dgd-card-head"><span className="dgd-tile dgd-tile-blue"><i className={icon} aria-hidden="true" /></span><h3>{href ? <Link href={href}>{title}</Link> : title}</h3></div>);
}
function ListCard({ lists }: { lists: string[][] }) {
  return (<div className="dgd-list-card"><div className="dgd-list-grid">{lists.map((items, i) => (<CheckList key={i} items={items} />))}</div></div>);
}
function Head({ icon, pill, title, lead, dark }: { icon: string; pill: string; title: string; lead: string; dark?: boolean }) {
  return (<div className="dgd-head">{dark ? <Pill icon={icon} center tone="dark">{pill}</Pill> : <Pill icon={icon} center>{pill}</Pill>}<h2>{title}</h2><p className="lead">{lead}</p></div>);
}

export default function DangdangSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero dgd-page"><div className="container"><div className="hero-grid">
        <div>
          <Pill icon="fa-solid fa-store">Dangdang Seller Management</Pill>
          <h1>Dangdang Seller Management for Publishers and Media Brands in China</h1>
          <p className="lead">Dangdang is one of China's original e-commerce names, built on books and still defined by them: publishers, education, children's reading, media and a wider general range bought by readers who search by title, author, ISBN and exam. That heritage is the opportunity and the filter. A general catalogue dumped here will lose to Tmall and JD; a disciplined Chinese book, education or media catalogue can meet buyers who came specifically to read. We plan it that way, with local entity reality stated first.</p>
          <ul className="check-list">{heroChecks.map((c) => (<li key={c}>{c}</li>))}</ul>
          <div className="btn-row dgd-hero-btns">
            <Link className="btn" href="/ecommerce-audit/"><i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Dangdang audit</Link>
            <Link className="btn btn-outline" href="/pricing/">See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" /></Link>
          </div>
        </div>
        <div className="dgd-hero-imgcol">
          <div className="hero-img"><Image src="/images/tcn-read.webp" alt="A reader browsing books and reading material" width={1920} height={1280} priority /></div>
          <div className="dgd-hero-stats">{heroStats.map((s) => (<div className="dgd-hero-stat" key={s.label}><span className="dgd-hero-stat-icon"><i className={s.icon} aria-hidden="true" /></span><div><strong>{s.value}</strong><span>{s.label}</span></div></div>))}</div>
        </div>
      </div></div></section>

      {/* 2. The Problem */}
      <section className="section dgd-page"><div className="container">
        <Head icon="fa-solid fa-triangle-exclamation" pill="The Problem" title="Dangdang seller challenges we solve" lead="Dangdang rewards accurate, licensed catalogues in categories readers trust it for. Most stalled stores have an entity, rights, edition or category-fit problem long before price." />
        <div className="dgd-prob-grid">{problems.map((pr) => (<article className="dgd-prob-card" key={pr.title}><span className="dgd-tile dgd-tile-orange dgd-tile-lg"><i className={pr.icon} aria-hidden="true" /></span><div><h3>{pr.title}</h3><p>{pr.body}</p></div></article>))}</div>
      </div></section>

      {/* 3. What We Do — Services */}
      <section className="section section-soft dgd-page"><div className="container">
        <Head icon="fa-solid fa-layer-group" pill="What We Do" title="Our Dangdang services" lead="Eight services covering the whole China books and media operation. Local readiness, catalogue accuracy and category fit gate everything else, so that is where the work starts." />
        <div className="dgd-services-grid">{services.map((sv) => (<article className="dgd-service-card" key={sv.num}><p className="dgd-service-num">{sv.num}</p><CardHead icon={sv.icon} title={sv.title} href={sv.href} /><p>{sv.body}</p></article>))}</div>
        <p className="dgd-closing">Selling elsewhere in China too? See <Link href="/platforms/">all platforms we support</Link> for the wider picture.</p>
      </div></section>

      {/* 4. Operations */}
      <section className="section section-soft dgd-page"><div className="container">
        <Head icon="fa-solid fa-globe" pill="Operations" title="Marketplace account & store management" lead="The daily operational work. Edition accuracy and dispatch reliability are the two things that most often hold a store back." />
        <ListCard lists={operationsLists} />
        <p className="dgd-closing">Same operating discipline as our <Link href="/ecommerce-management/">eCommerce management</Link> service, adapted to Dangdang rather than copied onto it.</p>
      </div></section>

      {/* 5. Catalog */}
      <section className="section dgd-page"><div className="container">
        <Head icon="fa-solid fa-box-open" pill="Catalog" title="Product listings & catalog optimization" lead="Readers search for a specific title and check the edition before buying. Bibliographic accuracy is not metadata here; it is the product." />
        <div className="dgd-ops-grid">{catalogCards.map((c) => (<article className="dgd-ops-card" key={c.title}><CardHead icon={c.icon} title={c.title} /><CheckList items={c.items} /></article>))}</div>
        <p className="dgd-closing">The most common leak we find is duplicate and confused editions. One wrong ISBN can send reviews, returns and search ranking to the wrong listing.</p>
      </div></section>

      {/* 6. Organic */}
      <section className="section section-soft dgd-page"><div className="container">
        <Head icon="fa-solid fa-magnifying-glass" pill="Organic" title="Dangdang search & organic visibility" lead="Discovery mixes title and author search, subject and grade browsing, reading lists and campaigns. Keywords alone address one of four." />
        <ListCard lists={organicLists} />
        <p className="dgd-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
      </div></section>

      {/* 7. Paid */}
      <section className="section dgd-page"><div className="container">
        <Head icon="fa-solid fa-bullseye" pill="Paid" title="Dangdang advertising & paid growth" lead="Promotional levers centre on platform campaigns, book festivals and featured visibility where offered. Discount depth in Chinese books needs publisher margin discipline, not bravado." />
        <ListCard lists={paidLists} />
        <p className="dgd-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
      </div></section>

      {/* 8. Creative */}
      <section className="section section-soft dgd-page"><div className="container">
        <Head icon="fa-solid fa-camera" pill="Creative" title="Product content & marketplace creative" lead="The cover earns the click and the contents page earns the purchase. Eight asset types below, in the order they usually matter." />
        <div className="dgd-tiles-grid">{creativeTiles.map((t) => (<div className="dgd-tile-card" key={t.title}><Image src={t.img} alt={t.alt} width={1920} height={1280} /><h4>{t.title}</h4></div>))}</div>
        <div className="dgd-bullets-card"><div className="dgd-bullets-grid">{creativeLists.map((items, i) => (<CheckList key={i} items={items} />))}</div></div>
        <p className="dgd-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
      </div></section>

      {/* 9. Conversion — navy */}
      <section className="section dgd-page dgd-navy"><div className="container">
        <Head dark icon="fa-solid fa-arrow-trend-up" pill="Conversion" title="Conversion & marketplace performance optimization" lead="You do not control checkout, so optimization means everything upstream — and here edition certainty, reviews and price against JD and Tmall do most of the selling." />
        <div className="dgd-journey" aria-label="Customer journey">{journeyLabels.map((label, i) => (<span key={label} className="dgd-journey-item"><h4 className="dgd-journey-chip">{label}</h4>{i < journeyLabels.length - 1 ? (<i className="fa-solid fa-arrow-right dgd-journey-arrow" aria-hidden="true" />) : null}</span>))}</div>
        <div className="dgd-conv-grid">{conversionCards.map((c) => (<article className="dgd-conv-card" key={c.title}><h3>{c.title}</h3><ul className="check-list dgd-check-navy">{c.items.map((item) => (<li key={item}>{item}</li>))}</ul></article>))}</div>
        <p className="dgd-closing dgd-closing-navy">Deep discounting a frontlist title can buy rank and destroy publisher economics. Sets, backlist and reading lists often grow margin more safely.</p>
      </div></section>

      {/* 10. Health */}
      <section className="section dgd-page"><div className="container">
        <Head icon="fa-solid fa-shield-halved" pill="Health" title="Marketplace operations & seller performance" lead="The monitoring layer. Reviews, edition complaints, dispatch and returns affect buyer trust and standing directly." />
        <ListCard lists={healthLists} />
      </div></section>

      {/* 11. Campaigns */}
      <section className="section dgd-page"><div className="container">
        <Head icon="fa-solid fa-compass" pill="Campaigns" title="Campaigns, promotions & regional peaks" lead="The calendar concentrates around school terms, exam seasons, 618, Double 11 and reading festivals. Print, stock and warehouse capacity must be planned around dates that do not move." />
        <div className="dgd-timeline" aria-label="Campaign timeline">{campaignTimeline.map((label, i) => (<span key={label} className="dgd-timeline-item"><h4 className="dgd-timeline-chip">{label}</h4>{i < campaignTimeline.length - 1 ? (<i className="fa-solid fa-arrow-right dgd-timeline-arrow" aria-hidden="true" />) : null}</span>))}</div>
        <div className="dgd-ops-grid">{campaignCards.map((c) => (<article className="dgd-ops-card" key={c.title}><CardHead icon={c.icon} title={c.title} /><CheckList items={c.items} /></article>))}</div>
        <p className="dgd-closing">Exam season is won months earlier, on stock and accurate edition data. A revised syllabus makes yesterday's inventory a liability.</p>
      </div></section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft dgd-page"><div className="container">
        <Head icon="fa-solid fa-diagram-project" pill="How It Works" title="Our Dangdang growth process" lead="Six steps. Local readiness, rights and catalogue accuracy sit at the front, because nothing else can start until the store can legally and accurately trade." />
        <div className="dgd-steps-grid">{steps.map((st) => (<article className="dgd-step-card" key={st.num}><p className="dgd-step-num">{st.num}</p><h3>{st.title}</h3><p>{st.body}</p></article>))}</div>
        <p className="dgd-closing">Promoting a thin catalogue harder is the most common wasted effort here. The foundations come first.</p>
      </div></section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section dgd-page"><div className="container">
        <Head icon="fa-solid fa-map-location-dot" pill="Fit" title="Dangdang services by business goal" lead="Start from the outcome you need this quarter. Most sellers need two of these, not eight." />
        <div className="dgd-compare-head"><h4>Business goal</h4><h4>How we help</h4></div>
        {fitRows.map((r, i) => (<div className={`dgd-compare-row${i % 2 === 1 ? " dgd-compare-row-alt" : ""}`} key={r.goal}><h4>{r.goal}</h4><p>{r.fit}</p></div>))}
      </div></section>

      {/* 14. Why Us */}
      <section className="section section-soft dgd-page"><div className="container">
        <Head icon="fa-solid fa-award" pill="Why Us" title="Why choose us for Dangdang" lead="Eight reasons you can check rather than take on trust. Ask us for evidence on any of them." />
        <div className="dgd-why-grid">{whyUs.map((w) => (<article className="dgd-why-card" key={w.title}><CardHead icon={w.icon} title={w.title} /><p>{w.body}</p></article>))}</div>
      </div></section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section dgd-page"><div className="container">
        <Head icon="fa-solid fa-chart-line" pill="Proof" title="Dangdang results & case studies" lead="Three illustrative China publishing scenarios showing the baseline, the work and the direction of outcome. Full write-ups on the case studies page." />
        <div className="dgd-case-grid">{cases.map((c) => (
          <article className="dgd-case-card" key={c.name}>
            <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
            <p className="dgd-case-sub">{c.sub}</p>
            <Image className="dgd-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
            <h4 className="dgd-case-gallery">{c.gallery}</h4>
            <div><p className="dgd-case-label">CHALLENGE</p><p>{c.challenge}</p></div>
            <div><p className="dgd-case-label">SERVICES</p><p>{c.services}</p></div>
            <div><p className="dgd-case-label">STRATEGY</p><p>{c.strategy}</p></div>
            <div><p className="dgd-case-label">RESULT</p><p>{c.result}</p></div>
            <div className="dgd-case-metrics">{c.metrics.map((m) => (<div className="dgd-metric" key={m.label}><strong>{m.value}</strong><span>{m.label}</span></div>))}</div>
          </article>))}</div>
        <div className="btn-row dgd-case-btns">
          <Link className="btn" href="/case-studies/">Read the full case studies</Link>
          <Link className="btn btn-outline" href="/portfolio/">See the portfolio <i className="fa-solid fa-arrow-right" aria-hidden="true" /></Link>
        </div>
      </div></section>

      {/* 16. FAQs */}
      <section className="section dgd-page"><div className="container">
        <div className="dgd-head"><Pill icon="fa-solid fa-circle-question" center>FAQs</Pill><h2>Dangdang FAQs</h2><p className="lead">Eight questions that come up in most Dangdang conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p></div>
        <FaqAccordion faqs={faqs} rotateIcon />
      </div></section>

      {/* 17. Final CTA */}
      <section className="section dgd-page final-cta-blue dgd-cta"><div className="container">
        <h2>Find out what your catalogue could do on Dangdang</h2>
        <p className="lead">Book a Dangdang audit. We will review local entity or partner readiness, rights, category fit, catalogue data, pricing, imagery and logistics, and tell you which two things to fix first — whether or not you hire us.</p>
        <div className="btn-row dgd-cta-btns">
          <Link className="btn btn-light" href="/ecommerce-audit/"><i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Dangdang audit</Link>
          <Link className="btn" href="/pricing/" style={{ background: "transparent", borderColor: "#fff" }}>See pricing and packages <i className="fa-solid fa-arrow-right" aria-hidden="true" /></Link>
        </div>
      </div></section>
    </>
  );
}

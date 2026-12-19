import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "1stDibs Seller Management Agency | Luxury Dealer Growth",
  description: "1stDibs seller management for vetted dealers: curated onboarding readiness, luxury furniture, art and jewellery listings, provenance copy, pricing, shipping and collector trust.",
  alternates: { canonical: "https://dazzlecommerce.com/1stdibs-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/1stdibs-seller-management/",
    siteName: "Dazzle Commerce",
    title: "1stDibs Seller Management Agency | Luxury Dealer Growth",
    description: "1stDibs seller management for vetted dealers: curated onboarding readiness, luxury furniture, art and jewellery listings, provenance copy, pricing, shipping and collector trust.",
  },
  twitter: {
    card: "summary_large_image",
    title: "1stDibs Seller Management Agency | Luxury Dealer Growth",
    description: "1stDibs seller management for vetted dealers: curated onboarding readiness, luxury furniture, art and jewellery listings, provenance copy, pricing, shipping and collector trust.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Can anyone sell on 1stDibs?",
    "a": "No. 1stDibs is a curated marketplace of vetted dealers and galleries, and admission, category access and standards sit with 1stDibs. We prepare the application, inventory presentation and compliance file so you present credibly, but we cannot guarantee acceptance or a start date."
  },
  {
    "q": "How do 1stDibs fees work?",
    "a": "Dealers generally pay a subscription plus commission on sales, with terms varying by plan, category and region, and specialist shipping costs on top. We model net margin per piece on the actual terms offered before inventory is committed."
  },
  {
    "q": "What categories fit 1stDibs best?",
    "a": "Fine and antique furniture, art, jewellery, watches, vintage fashion and design objects with a story — provenance, maker, period. Commodity stock, however good, is not what its buyers come for."
  },
  {
    "q": "Why are our pieces visible but not selling?",
    "a": "Usually presentation and evidence: thin provenance, missing dimensions or condition detail, photography below gallery standard, or pricing without comparable support. Collectors and designers shortlist on detail."
  },
  {
    "q": "Who handles shipping and returns?",
    "a": "You do, as the dealer, often with specialist art and furniture shippers, within 1stDibs policies. We coordinate crating, insurance, delivery performance and returns so promises on the listing are kept."
  },
  {
    "q": "What standards does 1stDibs enforce?",
    "a": "Expect authenticity, condition disclosure, response times and fulfilment standards to be monitored, with dealer standing at stake. We map them for your inventory before applying rather than discovering gaps mid-process."
  },
  {
    "q": "Who owns the 1stDibs account and listings?",
    "a": "You do, always. The dealer account, listings and reputation sit with your business. We operate with the access you grant, and documentation stays with you."
  },
  {
    "q": "Can you run 1stDibs alongside Chairish and our gallery?",
    "a": "Yes. One inventory can serve curated channels and your own gallery, with pricing and availability kept consistent so a unique piece is never promised twice. See our platforms page for the wider picture."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-gem",
    "value": "Vetted",
    "label": "Dealer admission"
  },
  {
    "icon": "fa-solid fa-landmark",
    "value": "Gallery",
    "label": "Grade presentation"
  },
  {
    "icon": "fa-solid fa-globe",
    "value": "Global",
    "label": "Collector demand"
  },
  {
    "icon": "fa-solid fa-star",
    "value": "Trusted",
    "label": "Provenance & care"
  }
];

const heroChecks = [
  "Honest model first: 1stDibs vets its dealers — we build the application, inventory case and standards file, and 1stDibs decides who is admitted",
  "Listings written for collectors and designers comparing provenance, condition and dimensions, not just photographs",
  "Pricing modelled after commission and specialist shipping, so a landmark sale is also a profitable one"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "No admission strategy",
    "body": "Applying with a generic deck and no inventory-fit case, then hearing nothing back."
  },
  {
    "icon": "fa-solid fa-scroll",
    "title": "Thin provenance",
    "body": "Maker, period and history unstated beside dealers who document every piece."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Photography below gallery bar",
    "body": "Phone snapshots beside studio imagery, quietly losing every shortlist."
  },
  {
    "icon": "fa-solid fa-ruler",
    "title": "Missing dimensions",
    "body": "Designers unable to specify a piece because measurements were never listed."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Pricing without evidence",
    "body": "Asking prices unsupported by comparables, stalling negotiation."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Specialist shipping unplanned",
    "body": "Crating, insurance and white-glove delivery improvised after the sale."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Slow collector replies",
    "body": "Enquiries about condition answered after the buyer moved on."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Returns on condition surprises",
    "body": "Restoration or wear undisclosed, coming back at dealer expense."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Titles buyers cannot search",
    "body": "Dealer jargon instead of maker, period and form terms collectors type."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Design-season moments missed",
    "body": "Fair weeks and designer projects arriving with no featured inventory ready."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "No sell-through view",
    "body": "Slow pieces never re-presented, capital stuck in the wrong stock."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Collections unmerchandised",
    "body": "Related pieces never grouped for designers furnishing a whole room."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "1stDibs Account Management",
    "body": "Admission case, inventory planning and the weekly dealer rhythm once live.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Listing & Catalog Management",
    "body": "Provenance, dimensions, condition and imagery completed to gallery standard."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "1stDibs SEO & Discovery",
    "body": "Keyword research for how collectors and designers search maker, period and form.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Promotions & Featured Placement",
    "body": "Featured visibility and offer strategy where eligible, modelled against net margin.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Fair & Design Season Management",
    "body": "Art fairs, design weeks and project seasons planned with inventory ready."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Photography & Creative",
    "body": "Gallery-grade imagery and detail photography that proves condition.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Conversion & Enquiry Optimization",
    "body": "Provenance clarity, dimension completeness and response speed that close sales.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Channel Expansion",
    "body": "Sell-through by category and price band, plus routes across luxury channels.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Keyword research from collector and designer search behaviour",
      "Comparable price and provenance analysis per category",
      "Admission and listing-standard requirement mapping"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Titles with maker, period and form clear",
      "Full dimensions, materials and condition detail",
      "Provenance, restoration and authenticity stated plainly",
      "Copy written for collectors comparing dealers"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalogue Structure",
    "items": [
      "Inventory grouped by period, maker and room use",
      "Category placement matched to 1stDibs architecture",
      "Imagery standards for gallery comparison",
      "Core versus featured inventory architecture"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Sell-through tracking by piece, category and price band",
      "Enquiry and returns analysis feeding listing fixes",
      "Slow piece re-presentation and repricing cycle",
      "Continuous updates on a documented cycle"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Account management — admission file, dealer profile and standards",
    "Listing maintenance, dimensions and seasonal refreshes included",
    "Pricing and comparable monitoring across luxury channels"
  ],
  [
    "Collector and designer enquiry coordination within response standards",
    "Operational monitoring — shipping, insurance and dealer standing",
    "Returns handling and root-cause tracking by piece"
  ],
  [
    "Featured placement and promotion maintenance",
    "Performance reporting on sell-through, returns and net margin",
    "Ongoing optimization queued weekly and prioritised by revenue impact"
  ]
];

const organicLists: string[][] = [
  [
    "Keyword research from collector and designer search behaviour",
    "Title optimization with maker, period and form up front",
    "Attribute completeness, which feeds search filtering"
  ],
  [
    "Category placement and collection structure done properly",
    "Imagery quality as a shortlist factor in grids",
    "Dealer reputation as a standing visibility input"
  ],
  [
    "Price position against comparable pieces",
    "Seasonal content refreshed ahead of fairs and design weeks",
    "Competitor tracking across curated luxury marketplaces"
  ]
];

const paidLists: string[][] = [
  [
    "Offer construction by margin and stock position",
    "Featured placements where eligible, tested by category",
    "Collection pricing that furnishes whole rooms"
  ],
  [
    "Campaign timing built around fairs and design seasons",
    "Gallery-grade creative and copy for every push",
    "New-inventory support separated from evergreen trading"
  ],
  [
    "Discount depth modelled against shipping and returns",
    "Channel-level budget split across curated channels",
    "Promotion measured against net margin, not headline revenue"
  ]
];

const healthLists: string[][] = [
  [
    "Dealer standing, reviews and enquiry monitoring",
    "Listing status — flagged or non-compliant pieces",
    "Response time and fulfilment performance tracking"
  ],
  [
    "Returns tracking with cause analysis by piece",
    "Stock and sell-through monitoring by category",
    "Pricing monitoring against comparable dealers"
  ],
  [
    "Authenticity and condition-disclosure maintenance",
    "Fair and design-season calendar awareness",
    "Operational reporting with an exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/fur-merchandising.webp",
    "alt": "A white curved sofa and sculptural chairs in a bright minimal room",
    "title": "Gallery room presentation"
  },
  {
    "img": "/images/jwl-hero.webp",
    "alt": "Gold bracelets arranged on display stands in a jewellery shop",
    "title": "Fine jewellery display"
  },
  {
    "img": "/images/jwl-gifting.webp",
    "alt": "Rings and a necklace in a lit glass display case at night",
    "title": "Showcase presentation"
  },
  {
    "img": "/images/fur-insight-retention.webp",
    "alt": "An orange sectional sofa in a living room with botanical wallpaper",
    "title": "Designer room schemes"
  },
  {
    "img": "/images/etsy-tile-scale.webp",
    "alt": "A yellow tape measure extended on a white background",
    "title": "Dimension accuracy"
  },
  {
    "img": "/images/fur-delivery.webp",
    "alt": "A removal truck being loaded with boxed furniture on a city street",
    "title": "Specialist furniture delivery"
  },
  {
    "img": "/images/uk-ind-jewelry.webp",
    "alt": "Gold bangles and rings arranged on cushions",
    "title": "Jewellery detail"
  },
  {
    "img": "/images/jwl-acquisition.webp",
    "alt": "A pearl necklace on a black display bust beside a perfume bottle",
    "title": "Necklace presentation"
  }
];

const creativeLists: string[][] = [
  [
    "Gallery-grade hero imagery, not snapshots",
    "Detail and condition close-ups that prevent returns",
    "Scale and room-context visuals for designers",
    "Maker marks, signatures and hallmarks photographed"
  ],
  [
    "Colour-accurate imagery across every piece",
    "Fair-season campaign and featured creative",
    "Dealer presentation maintained to gallery standard",
    "Short walkaround clips for statement pieces"
  ]
];

const journeyLabels = [
  "Maker search",
  "Piece page",
  "Enquiry",
  "Repeat collector"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Price against comparable pieces and periods",
      "Provenance and rarity stated with evidence",
      "Featured inventory beside evergreen stock"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Imagery that survives grid comparison",
      "Dimension and condition clarity",
      "Availability kept honest across channels"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Dealer reputation and responsive care",
      "Insured specialist delivery promised and kept",
      "Returns process explained before purchase"
    ]
  },
  {
    "title": "Retention",
    "items": [
      "New-arrival drops collectors return for",
      "Designer relationships that repeat by project",
      "Condition honesty that earns the second purchase"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "Admission & standards",
  "Catalogue ready",
  "Season launch",
  "Fair week",
  "Post-season"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Luxury Calendar",
    "items": [
      "Art fairs, design weeks and project seasons planned ahead",
      "Inventory built around seasonal demand",
      "Shipping capacity planned against peak demand"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion Mechanics",
    "items": [
      "Offer construction with modelled net margin",
      "Repricing cadence by piece, not blanket cuts",
      "Price monitoring across luxury channels during events"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Campaign Traffic",
    "items": [
      "Visibility scaled for fair and design windows",
      "Imagery and title refresh ahead of peak",
      "New-inventory support inside event traffic"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Season",
    "items": [
      "Net margin after commission, shipping and returns",
      "Sell-through quality from event buyers",
      "Learnings fed into the next season plan"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Admission readiness, inventory fit, listing quality, pricing, imagery and shipping. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Collector keyword research, comparable analysis, plus a margin model with commission and shipping in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan around fairs and design seasons, with named owners and target metrics."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Fix provenance, dimensions and imagery before pushing featured placement."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Featured visibility timed to fairs and project seasons, scaled into demand."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Standing, enquiries and returns monitored weekly, then scaling — more categories, or adjacent curated channels."
  }
];

const fitRows = [
  {
    "goal": "Get admitted and launch",
    "fit": "Admission readiness — inventory case, standards file and dealer profile."
  },
  {
    "goal": "Fix listings that do not convert",
    "fit": "Catalogue management — provenance, dimensions, imagery and condition."
  },
  {
    "goal": "Improve discovery",
    "fit": "1stDibs SEO plus category placement and attribute completeness."
  },
  {
    "goal": "Increase full-price sales",
    "fit": "Catalogue optimization plus presentation plus offers, in that order."
  },
  {
    "goal": "Win fair and design season",
    "fit": "Inventory, content and featured planning for peak windows."
  },
  {
    "goal": "Protect dealer standing",
    "fit": "Enquiry care, fulfilment discipline and condition honesty."
  },
  {
    "goal": "Move slow pieces",
    "fit": "Repricing, re-presentation and collection offers for aged stock."
  },
  {
    "goal": "Expand across luxury channels",
    "fit": "Multi-channel strategy across 1stDibs, Chairish and your gallery on one inventory plan."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-gem",
    "title": "Luxury Dealer Focus",
    "body": "Collectors compare provenance, condition and dimensions, and we build listings that win that comparison."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About Curation",
    "body": "Admission sits with 1stDibs; we prepare you properly and say so before you spend anything."
  },
  {
    "icon": "fa-solid fa-scroll",
    "title": "Provenance Discipline",
    "body": "Maker, period and history treated as conversion work, not admin."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "We Protect Standing",
    "body": "Enquiries, shipping and returns monitored weekly, because reputation gates repeat buying."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Season Calendar Discipline",
    "body": "Fairs and design weeks planned well ahead rather than reactively."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "Sell-through, enquiry quality and stock age drive decisions."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Net margin after commission and shipping — less flattering, more useful."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "1stDibs alongside Chairish and your gallery, with inventory kept in harmony."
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
    "name": "Marlowe & Finch",
    "sub": "1stDibs — antique furniture",
    "img": "/images/fur-hero.webp",
    "alt": "A grey sectional sofa in a bright living room with garden views",
    "gallery": "Marlowe room-set rebuild",
    "challenge": "Fine pieces, thin listings: no dimensions, snapshot photography, designers unable to specify.",
    "services": "Catalogue, imagery and season planning.",
    "strategy": "Rebuild listings with provenance, dimensions and gallery photography, then feature ahead of design season.",
    "result": "Enquiries and full-price sales up, returns down.",
    "metrics": [
      {
        "value": "Higher",
        "label": "Enquiries"
      },
      {
        "value": "Fewer",
        "label": "Returns"
      },
      {
        "value": "Steadier",
        "label": "Full-price sales"
      }
    ]
  },
  {
    "name": "Aurelia Estate Jewels",
    "sub": "1stDibs — fine jewellery",
    "img": "/images/jwl-insight-retention.webp",
    "alt": "A gold pendant necklace on a white display bust",
    "gallery": "Aurelia hallmark photography",
    "challenge": "Estate pieces losing shortlists because hallmarks and condition were never shown.",
    "services": "Merchandising, creative and analytics.",
    "strategy": "Detail photography, provenance copy and comparable-led pricing across the estate range.",
    "result": "Shortlist rate and margin per piece improved.",
    "metrics": [
      {
        "value": "Higher",
        "label": "Shortlist rate"
      },
      {
        "value": "Higher",
        "label": "Margin/piece"
      },
      {
        "value": "More",
        "label": "Repeat collectors"
      }
    ]
  },
  {
    "name": "Gallery Nordhaus",
    "sub": "1stDibs — art & design objects",
    "img": "/images/fur-insight-seo.webp",
    "alt": "A spacious living room at dusk with mountain artwork on the wall",
    "gallery": "Nordhaus fair-week edit",
    "challenge": "Fair weeks missed because featured inventory was never ready in time.",
    "services": "Campaigns, availability and promotions.",
    "strategy": "Seasonal inventory planning, featured placement and enquiry response discipline.",
    "result": "Steadier sales through fair season.",
    "metrics": [
      {
        "value": "Steadier",
        "label": "Season sales"
      },
      {
        "value": "Faster",
        "label": "Enquiry replies"
      },
      {
        "value": "Higher",
        "label": "Featured sell-through"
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
    <div className="dib-card-head">
      <span className="dib-tile dib-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="dib-list-card">
      <div className="dib-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function OneStdibsSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero dib-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-gem">1stDibs Seller Management</Pill>
              <h1>1stDibs Seller Management for Luxury Dealers &amp; Galleries</h1>
              <p className="lead">1stDibs is the curated end of online luxury: vetted dealers and galleries selling fine furniture, art, jewellery, watches and fashion to collectors and interior designers who expect provenance, condition honesty and white-glove delivery. Admission is selective and standards are enforced. We prepare dealers for that bar and run listings like a gallery window — researched, photographed and priced with evidence.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row dib-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a 1stDibs audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="dib-hero-imgcol">
              <div className="hero-img">
                <Image src="/images/fur-acquisition.webp" alt="An elegant living room with a sofa, sculptural chairs and a gilt-framed portrait" width={1920} height={1280} priority />
              </div>
              <div className="dib-hero-stats">
                {heroStats.map((s) => (
                  <div className="dib-hero-stat" key={s.label}>
                    <span className="dib-hero-stat-icon">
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
      <section className="section dib-page">
        <div className="container">
          <div className="dib-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>The Problem</Pill>
            <h2>1stDibs seller challenges we solve</h2>
            <p className="lead">1stDibs rewards vetted dealers who document and present like galleries. Most stalled dealers have a provenance, photography or shipping problem long before price is the issue.</p>
          </div>
          <div className="dib-prob-grid">
            {problems.map((pr) => (
              <article className="dib-prob-card" key={pr.title}>
                <span className="dib-tile dib-tile-orange dib-tile-lg">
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
      <section className="section section-soft dib-page">
        <div className="container">
          <div className="dib-head">
            <Pill icon="fa-solid fa-layer-group" center>What We Do</Pill>
            <h2>Our 1stDibs services</h2>
            <p className="lead">Eight services covering the whole dealer operation. On 1stDibs, admission, provenance and presentation gate everything else, so that is where the work starts.</p>
          </div>
          <div className="dib-services-grid">
            {services.map((sv) => (
              <article className="dib-service-card" key={sv.num}>
                <p className="dib-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="dib-closing">Selling curated design elsewhere too? See <Link href="/chairish-seller-management/">Chairish</Link> or <Link href="/platforms/">all platforms we support</Link>.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft dib-page">
        <div className="container">
          <div className="dib-head">
            <Pill icon="fa-solid fa-globe" center>Operations</Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">The daily operational work. Enquiry speed and specialist shipping are the two things that most often hold a dealer back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="dib-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to 1stDibs.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section dib-page">
        <div className="container">
          <div className="dib-head">
            <Pill icon="fa-solid fa-box-open" center>Catalog</Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Catalogue work is unusually front-loaded, because curated admission and collector comparison both judge the listing before the buyer does.</p>
          </div>
          <div className="dib-ops-grid">
            {catalogCards.map((c) => (
              <article className="dib-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="dib-closing">On the last few dealers we took on, most listings had no dimensions. Adding them is usually free designer enquiries.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft dib-page">
        <div className="container">
          <div className="dib-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>Organic</Pill>
            <h2>1stDibs search &amp; organic visibility</h2>
            <p className="lead">1stDibs discovery mixes maker search, category browsing, featured placement and designer projects. Keywords alone address one of four.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="dib-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  dib-page">
        <div className="container">
          <div className="dib-head">
            <Pill icon="fa-solid fa-bullseye" center>Paid</Pill>
            <h2>1stDibs advertising &amp; paid growth</h2>
            <p className="lead">Paid and promotional levers around 1stDibs centre on featured visibility where eligible, offers and seasonal demand. Timing them to fairs and design weeks matters more than spend.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="dib-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft dib-page">
        <div className="container">
          <div className="dib-head">
            <Pill icon="fa-solid fa-camera" center>Creative</Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">Presentation is the gallery window in luxury comparison. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="dib-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="dib-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="dib-bullets-card">
            <div className="dib-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="dib-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section dib-page dib-navy">
        <div className="container">
          <div className="dib-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">Conversion</Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control checkout, so optimization means everything upstream — and on 1stDibs, provenance, condition and dimensions do much of the selling.</p>
          </div>
          <div className="dib-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="dib-journey-item">
                <h4 className="dib-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right dib-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="dib-conv-grid">
            {conversionCards.map((c) => (
              <article className="dib-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list dib-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="dib-closing dib-closing-navy">A dealer who discounts landmark pieces quietly trains collectors to wait. Building full-price credibility is often worth more.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  dib-page">
        <div className="container">
          <div className="dib-head">
            <Pill icon="fa-solid fa-shield-halved" center>Health</Pill>
            <h2>Marketplace operations &amp; seller performance</h2>
            <p className="lead">The monitoring layer. Dealer standing, response performance and returns outcomes affect buyer trust directly.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section dib-page">
        <div className="container">
          <div className="dib-head">
            <Pill icon="fa-solid fa-compass" center>Campaigns</Pill>
            <h2>Campaigns, promotions &amp; regional peaks</h2>
            <p className="lead">The luxury calendar concentrates around art fairs, design weeks and interior project seasons. Planning inventory around them decides a large share of the year.</p>
          </div>
          <div className="dib-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="dib-timeline-item">
                <h4 className="dib-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right dib-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="dib-ops-grid">
            {campaignCards.map((c) => (
              <article className="dib-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="dib-closing">Peak moments are won on catalogue and shipping preparation, not last-minute price cuts. Treating fair week as a normal week is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft dib-page">
        <div className="container">
          <div className="dib-head">
            <Pill icon="fa-solid fa-diagram-project" center>How It Works</Pill>
            <h2>Our 1stDibs growth process</h2>
            <p className="lead">Six steps. Admission, inventory fit and listing quality sit at the front, because nothing else can start until the dealer is approved and pieces are shoppable.</p>
          </div>
          <div className="dib-steps-grid">
            {steps.map((st) => (
              <article className="dib-step-card" key={st.num}>
                <p className="dib-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="dib-closing">Promoting thin listings harder is the most common wasted effort on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section dib-page">
        <div className="container">
          <div className="dib-head">
            <Pill icon="fa-solid fa-map-location-dot" center>Fit</Pill>
            <h2>1stDibs services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most sellers need two of these, not eight.</p>
          </div>
          <div className="dib-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`dib-compare-row${i % 2 === 1 ? " dib-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft dib-page">
        <div className="container">
          <div className="dib-head">
            <Pill icon="fa-solid fa-award" center>Why Us</Pill>
            <h2>Why choose us for 1stDibs</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="dib-why-grid">
            {whyUs.map((w) => (
              <article className="dib-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section dib-page">
        <div className="container">
          <div className="dib-head">
            <Pill icon="fa-solid fa-chart-line" center>Proof</Pill>
            <h2>1stDibs results &amp; case studies</h2>
            <p className="lead">Three dealers with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="dib-case-grid">
            {cases.map((c) => (
              <article className="dib-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="dib-case-sub">{c.sub}</p>
                <Image className="dib-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="dib-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="dib-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="dib-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="dib-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="dib-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="dib-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="dib-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row dib-case-btns">
            <Link className="btn" href="/case-studies/">Read the full case studies</Link>
            <Link className="btn btn-outline" href="/portfolio/">
              See the portfolio <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 16. FAQs */}
      <section className="section dib-page">
        <div className="container">
          <div className="dib-head">
            <Pill icon="fa-solid fa-circle-question" center>FAQs</Pill>
            <h2>1stDibs FAQs</h2>
            <p className="lead">Eight questions that come up in most 1stDibs conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section dib-page final-cta-blue dib-cta">
        <div className="container">
          <h2>Find out what your inventory could do on 1stDibs</h2>
          <p className="lead">Book a 1stDibs audit. We will review admission readiness, inventory fit, listing quality, pricing, imagery and shipping, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row dib-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a 1stDibs audit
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

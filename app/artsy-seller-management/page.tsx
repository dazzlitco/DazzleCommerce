import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Artsy Seller Management Agency | Gallery & Art Market Growth",
  description: "Artsy seller management for galleries and art sellers: partner onboarding readiness, artwork listings, provenance and condition detail, pricing, fairs and collector demand.",
  alternates: { canonical: "https://dazzlecommerce.com/artsy-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/artsy-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Artsy Seller Management Agency | Gallery & Art Market Growth",
    description: "Artsy seller management for galleries and art sellers: partner onboarding readiness, artwork listings, provenance and condition detail, pricing, fairs and collector demand.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Artsy Seller Management Agency | Gallery & Art Market Growth",
    description: "Artsy seller management for galleries and art sellers: partner onboarding readiness, artwork listings, provenance and condition detail, pricing, fairs and collector demand.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Can an individual artist sell directly on Artsy?",
    "a": "Generally no. Artsy is a partner platform for galleries, auction houses and fairs, and individual artists typically reach it through a representing gallery. We help galleries present rosters well, and advise artists honestly on the gallery route rather than promising a shop that does not exist."
  },
  {
    "q": "How do Artsy fees and terms work?",
    "a": "Partner terms vary by plan and arrangement, and may combine subscription-style fees with commission on sales. We model net margin per artwork on the actual terms offered before inventory is committed."
  },
  {
    "q": "What work fits Artsy best?",
    "a": "Contemporary and modern art with a coherent roster, documented provenance and gallery-grade presentation. Editioned prints and works on paper can perform alongside paintings when data is complete."
  },
  {
    "q": "Why are our artworks visible but not selling?",
    "a": "Usually data and signals: missing dimensions or medium detail, weak installation imagery, opaque pricing with no enquiry path, or stale availability. Collectors shortlist on completeness and confidence."
  },
  {
    "q": "Who handles shipping and returns?",
    "a": "The gallery does, usually with specialist art shippers, within Artsy partner policies. We coordinate crating, insurance, delivery performance and returns so promises on the listing are kept."
  },
  {
    "q": "What standards does Artsy enforce?",
    "a": "Expect artwork data quality, response times, availability accuracy and fulfilment standards to be monitored for partners. We map them for your roster before applying."
  },
  {
    "q": "Who owns the Artsy presence and listings?",
    "a": "Your gallery does. The partner presence, artwork data and collector relationships sit with your business. We operate with the access you grant, and documentation stays with you."
  },
  {
    "q": "Can you run Artsy alongside fairs and our own site?",
    "a": "Yes. One artwork inventory can serve Artsy, fairs and your gallery site, with availability kept consistent so a unique work is never promised twice. See our platforms page for the wider picture."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-palette",
    "value": "Partner",
    "label": "Gallery model"
  },
  {
    "icon": "fa-solid fa-landmark",
    "value": "Curated",
    "label": "Collector audience"
  },
  {
    "icon": "fa-solid fa-globe",
    "value": "Global",
    "label": "Art demand"
  },
  {
    "icon": "fa-solid fa-star",
    "value": "Trusted",
    "label": "Provenance & care"
  }
];

const heroChecks = [
  "Honest model first: Artsy works through gallery and partner relationships — we prepare the partner case and artwork file, and Artsy decides who joins",
  "Listings written for collectors comparing artist, medium, dimensions and provenance, with price transparency handled deliberately",
  "Pricing and shipping modelled after partner terms and specialist art handling, so an enquiry becomes a profitable sale"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "No partner strategy",
    "body": "Approaching Artsy without a roster case or presentation standard, then hearing nothing back."
  },
  {
    "icon": "fa-solid fa-scroll",
    "title": "Thin provenance",
    "body": "Exhibition history and provenance unstated beside galleries who document every work."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Imagery below gallery bar",
    "body": "Glare and crooked crops beside installation views that sell scale."
  },
  {
    "icon": "fa-solid fa-ruler",
    "title": "Missing dimensions",
    "body": "Collectors unable to judge scale because measurements were never listed."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Pricing signals mishandled",
    "body": "Price on request everywhere, or prices exposed with no enquiry path."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Art shipping unplanned",
    "body": "Crating, insurance and customs improvised after the sale."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Slow collector replies",
    "body": "Enquiries answered after the collector bought elsewhere."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Returns on condition surprises",
    "body": "Framing or surface issues undisclosed, coming back at gallery expense."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Titles buyers cannot search",
    "body": "Missing artist, medium and movement terms collectors type."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Fair season missed",
    "body": "Art weeks arriving with no featured works or viewing-room plan."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "No enquiry view",
    "body": "Slow works never re-presented, wall space stuck on the wrong inventory."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Roster unmerchandised",
    "body": "Artists never grouped into collections collectors can follow."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Artsy Account Management",
    "body": "Partner readiness, roster planning and the weekly gallery rhythm.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Listing & Catalog Management",
    "body": "Artist, medium, dimensions and provenance completed work by work."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Artsy SEO & Discovery",
    "body": "Keyword research for how collectors search artist, medium and movement.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Promotions & Featured Placement",
    "body": "Featured and fair visibility where eligible, modelled against net margin.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Fair & Art Season Management",
    "body": "Art fairs, biennales and viewing-room moments planned with works ready."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Photography & Creative",
    "body": "Gallery-grade imagery and installation views that prove scale and surface.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Conversion & Enquiry Optimization",
    "body": "Provenance clarity, pricing signals and response speed that close sales.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Channel Expansion",
    "body": "Enquiries by artist and price band, plus routes across art channels.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Keyword research from collector search behaviour",
      "Comparable price and auction-result analysis per artist",
      "Partner and listing-standard requirement mapping"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Titles with artist, year and medium clear",
      "Full dimensions, edition and condition detail",
      "Provenance, exhibition history and authenticity stated plainly",
      "Copy written for collectors comparing galleries"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalogue Structure",
    "items": [
      "Inventory grouped by artist, medium and collection",
      "Category placement matched to Artsy architecture",
      "Imagery standards for gallery comparison",
      "Core versus featured work architecture"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Enquiry tracking by artist, medium and price band",
      "Returns analysis feeding condition-report fixes",
      "Slow work re-presentation and repricing cycle",
      "Continuous updates on a documented cycle"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Account management — partner profile, roster and standards",
    "Artwork maintenance, availability and seasonal refreshes included",
    "Pricing and comparable monitoring across art channels"
  ],
  [
    "Collector enquiry coordination within response standards",
    "Operational monitoring — shipping, insurance and partner standing",
    "Returns handling and root-cause tracking by artwork"
  ],
  [
    "Featured and fair placement maintenance",
    "Performance reporting on enquiries, sales and net margin",
    "Ongoing optimization queued weekly and prioritised by revenue impact"
  ]
];

const organicLists: string[][] = [
  [
    "Keyword research from collector search behaviour",
    "Title optimization with artist, medium and year up front",
    "Attribute completeness, which feeds search filtering"
  ],
  [
    "Category placement and collection structure done properly",
    "Imagery quality as a shortlist factor in grids",
    "Gallery reputation as a standing visibility input"
  ],
  [
    "Price position against comparable works",
    "Seasonal content refreshed ahead of fairs",
    "Competitor tracking across art platforms and galleries"
  ]
];

const paidLists: string[][] = [
  [
    "Offer construction by margin and stock position",
    "Featured placements where eligible, tested by artist",
    "Collection pricing that builds collector relationships"
  ],
  [
    "Campaign timing built around fairs and art weeks",
    "Gallery-grade creative and copy for every push",
    "New-work support separated from evergreen inventory"
  ],
  [
    "Discount depth modelled against shipping and returns",
    "Channel-level budget split across Artsy, fairs and your site",
    "Promotion measured against net margin, not headline revenue"
  ]
];

const healthLists: string[][] = [
  [
    "Partner standing, reviews and enquiry monitoring",
    "Listing status — flagged or unavailable works",
    "Response time and fulfilment performance tracking"
  ],
  [
    "Returns tracking with cause analysis by artwork",
    "Stock and enquiry monitoring by artist and medium",
    "Pricing monitoring against comparable galleries"
  ],
  [
    "Provenance and condition-disclosure maintenance",
    "Fair and art-season calendar awareness",
    "Operational reporting with an exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/fur-acquisition.webp",
    "alt": "An elegant living room with a sofa, sculptural chairs and a gilt-framed portrait",
    "title": "Installation context"
  },
  {
    "img": "/images/etsy-hero.webp",
    "alt": "Hands shaping clay on a pottery wheel",
    "title": "Studio practice"
  },
  {
    "img": "/images/etsy-tile-process.webp",
    "alt": "Hands holding a clay vessel on a pottery wheel",
    "title": "Work in progress"
  },
  {
    "img": "/images/jwl-merchandising.webp",
    "alt": "A woman crafting jewellery at a workbench",
    "title": "Artist at work"
  },
  {
    "img": "/images/etsy-tile-scale.webp",
    "alt": "A yellow tape measure extended on a white background",
    "title": "Dimension accuracy"
  },
  {
    "img": "/images/fur-delivery.webp",
    "alt": "A removal truck being loaded with boxed furniture on a city street",
    "title": "Specialist art delivery"
  },
  {
    "img": "/images/ecommerce-creative-content-aurelia-studio.webp",
    "alt": "A woman in striped trousers against a teal wall",
    "title": "Editorial presentation"
  },
  {
    "img": "/images/case-studies-lumen-atelier.webp",
    "alt": "A clothing rail of neutral garments beside a tall mirror",
    "title": "Gallery viewing space"
  }
];

const creativeLists: string[][] = [
  [
    "Gallery-grade hero imagery, not snapshots",
    "Surface, signature and framing close-ups",
    "Installation views that prove scale",
    "Edition and certificate documentation photographed"
  ],
  [
    "Colour-accurate imagery across every work",
    "Fair-season campaign and viewing-room creative",
    "Gallery presentation maintained to partner standard",
    "Short studio clips for featured artists"
  ]
];

const journeyLabels = [
  "Artist search",
  "Artwork page",
  "Enquiry",
  "Repeat collector"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Price against comparable works and results",
      "Provenance and exhibition history with evidence",
      "Featured works beside evergreen inventory"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Imagery that survives grid comparison",
      "Dimension, medium and condition clarity",
      "Availability kept honest across channels"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Gallery reputation and responsive care",
      "Insured specialist delivery promised and kept",
      "Returns process explained before purchase"
    ]
  },
  {
    "title": "Retention",
    "items": [
      "New-work drops collectors return for",
      "Artist followings that repeat by series",
      "Condition honesty that earns the second purchase"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "Partner & standards",
  "Catalogue ready",
  "Season launch",
  "Fair week",
  "Post-season"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Art Calendar",
    "items": [
      "Art fairs, biennales and viewing-room moments planned ahead",
      "Inventory built around seasonal collector demand",
      "Shipping capacity planned against peak demand"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion Mechanics",
    "items": [
      "Offer construction with modelled net margin",
      "Repricing cadence by work, not blanket cuts",
      "Price monitoring across art channels during events"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Campaign Traffic",
    "items": [
      "Visibility scaled for fair and art-week windows",
      "Imagery and title refresh ahead of peak",
      "New-work support inside event traffic"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Season",
    "items": [
      "Net margin after terms, shipping and returns",
      "Enquiry quality from event collectors",
      "Learnings fed into the next season plan"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Partner readiness, roster fit, artwork data, pricing, imagery and shipping. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Collector keyword research, comparable analysis, plus a margin model with partner terms and shipping in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan around fairs and art seasons, with named owners and target metrics."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Fix provenance, dimensions and imagery before pushing featured placement."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Featured visibility timed to fairs and viewing rooms, scaled into demand."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Standing, enquiries and returns monitored weekly, then scaling — more artists, or adjacent art channels."
  }
];

const fitRows = [
  {
    "goal": "Join as a partner gallery",
    "fit": "Partner readiness — roster case, standards file and gallery profile."
  },
  {
    "goal": "Fix listings that do not convert",
    "fit": "Catalogue management — provenance, dimensions, imagery and condition."
  },
  {
    "goal": "Improve discovery",
    "fit": "Artsy SEO plus category placement and attribute completeness."
  },
  {
    "goal": "Increase full-price sales",
    "fit": "Catalogue optimization plus presentation plus offers, in that order."
  },
  {
    "goal": "Win fair season",
    "fit": "Inventory, content and featured planning for art weeks."
  },
  {
    "goal": "Protect partner standing",
    "fit": "Enquiry care, fulfilment discipline and condition honesty."
  },
  {
    "goal": "Move slow works",
    "fit": "Repricing, re-presentation and collection offers for aged inventory."
  },
  {
    "goal": "Expand across art channels",
    "fit": "Multi-channel strategy across Artsy, fairs and your site on one inventory plan."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-palette",
    "title": "Gallery Focus",
    "body": "Collectors compare artist, medium, dimensions and provenance, and we build listings that win that comparison."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About the Model",
    "body": "Artsy is a partner platform, not an open shop; we say so before you spend anything."
  },
  {
    "icon": "fa-solid fa-scroll",
    "title": "Provenance Discipline",
    "body": "Exhibition history and authenticity treated as conversion work, not admin."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "We Protect Standing",
    "body": "Enquiries, shipping and returns monitored weekly, because reputation gates repeat buying."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Season Calendar Discipline",
    "body": "Fairs and art weeks planned well ahead rather than reactively."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "Enquiries, sell-through and stock age drive decisions."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Net margin after partner terms and shipping — less flattering, more useful."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "Artsy alongside fairs and your site, with inventory kept in harmony."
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
    "name": "Gallery Meridian",
    "sub": "Artsy — contemporary painting",
    "img": "/images/fur-hero.webp",
    "alt": "A grey sectional sofa in a bright living room with garden views",
    "gallery": "Meridian installation rebuild",
    "challenge": "Strong roster, thin data: no dimensions, glare photography, collectors unable to shortlist.",
    "services": "Catalogue, imagery and season planning.",
    "strategy": "Rebuild listings with provenance, dimensions and installation views, then feature ahead of fair season.",
    "result": "Enquiries and full-price sales up.",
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
    "name": "Atelier Row",
    "sub": "Artsy — works on paper & editions",
    "img": "/images/etsy-tile-lifestyle.webp",
    "alt": "Hands shaping a small clay cup on a pottery wheel",
    "gallery": "Atelier edition data",
    "challenge": "Editioned works losing buyers because edition and framing detail was never stated.",
    "services": "Merchandising, creative and analytics.",
    "strategy": "Edition documentation, detail photography and comparable-led pricing.",
    "result": "Shortlist rate and margin per work improved.",
    "metrics": [
      {
        "value": "Higher",
        "label": "Shortlist rate"
      },
      {
        "value": "Higher",
        "label": "Margin/work"
      },
      {
        "value": "More",
        "label": "Repeat collectors"
      }
    ]
  },
  {
    "name": "Nordhaus Contemporary",
    "sub": "Artsy — sculpture & design art",
    "img": "/images/etsy-tile-detail.webp",
    "alt": "Hands shaping a clay vessel on a pottery wheel",
    "gallery": "Nordhaus fair-week edit",
    "challenge": "Fair weeks missed because featured works were never ready in time.",
    "services": "Campaigns, availability and promotions.",
    "strategy": "Seasonal inventory planning, featured placement and enquiry discipline.",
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
    <div className="art-card-head">
      <span className="art-tile art-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="art-list-card">
      <div className="art-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function ArtsySellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero art-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-palette">Artsy Seller Management</Pill>
              <h1>Artsy Seller Management for Galleries &amp; Art Sellers</h1>
              <p className="lead">Artsy connects galleries, auction houses and art fairs with collectors worldwide — a partner model, not an open marketplace. Artists do not simply open a shop; work reaches buyers through galleries and partners whose presentation meets the platform standard. We help galleries run that presence properly: complete artwork data, honest pricing signals and fair-season timing that turns browsing into enquiries.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row art-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Artsy audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="art-hero-imgcol">
              <div className="hero-img">
                <Image src="/images/fur-insight-seo.webp" alt="A spacious living room at dusk with mountain artwork above a pale sofa" width={1920} height={1280} priority />
              </div>
              <div className="art-hero-stats">
                {heroStats.map((s) => (
                  <div className="art-hero-stat" key={s.label}>
                    <span className="art-hero-stat-icon">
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
      <section className="section art-page">
        <div className="container">
          <div className="art-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>The Problem</Pill>
            <h2>Artsy seller challenges we solve</h2>
            <p className="lead">Artsy rewards partner galleries who document and present like institutions. Most stalled galleries have a data, imagery or enquiry problem long before price is the issue.</p>
          </div>
          <div className="art-prob-grid">
            {problems.map((pr) => (
              <article className="art-prob-card" key={pr.title}>
                <span className="art-tile art-tile-orange art-tile-lg">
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
      <section className="section section-soft art-page">
        <div className="container">
          <div className="art-head">
            <Pill icon="fa-solid fa-layer-group" center>What We Do</Pill>
            <h2>Our Artsy services</h2>
            <p className="lead">Eight services covering the whole gallery operation. On Artsy, partner fit, provenance and presentation gate everything else, so that is where the work starts.</p>
          </div>
          <div className="art-services-grid">
            {services.map((sv) => (
              <article className="art-service-card" key={sv.num}>
                <p className="art-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="art-closing">Selling art and design elsewhere too? See <Link href="/1stdibs-seller-management/">1stDibs</Link> or <Link href="/platforms/">all platforms we support</Link>.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft art-page">
        <div className="container">
          <div className="art-head">
            <Pill icon="fa-solid fa-globe" center>Operations</Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">The daily operational work. Enquiry speed and specialist shipping are the two things that most often hold a gallery back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="art-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to Artsy.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section art-page">
        <div className="container">
          <div className="art-head">
            <Pill icon="fa-solid fa-box-open" center>Catalog</Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Catalogue work is unusually front-loaded, because partner standards and collector comparison both judge the listing before the buyer does.</p>
          </div>
          <div className="art-ops-grid">
            {catalogCards.map((c) => (
              <article className="art-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="art-closing">On the last few galleries we took on, most listings had no dimensions. Adding them is usually free collector enquiries.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft art-page">
        <div className="container">
          <div className="art-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>Organic</Pill>
            <h2>Artsy search &amp; organic visibility</h2>
            <p className="lead">Artsy discovery mixes artist search, category browsing, featured placement and fair demand. Keywords alone address one of four.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="art-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  art-page">
        <div className="container">
          <div className="art-head">
            <Pill icon="fa-solid fa-bullseye" center>Paid</Pill>
            <h2>Artsy advertising &amp; paid growth</h2>
            <p className="lead">Paid and promotional levers around Artsy centre on featured visibility where eligible, viewing rooms and seasonal demand. Timing them to fairs matters more than spend.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="art-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft art-page">
        <div className="container">
          <div className="art-head">
            <Pill icon="fa-solid fa-camera" center>Creative</Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">Presentation is the gallery wall in collector comparison. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="art-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="art-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="art-bullets-card">
            <div className="art-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="art-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section art-page art-navy">
        <div className="container">
          <div className="art-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">Conversion</Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control checkout, so optimization means everything upstream — and on Artsy, provenance, dimensions and pricing signals do much of the selling.</p>
          </div>
          <div className="art-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="art-journey-item">
                <h4 className="art-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right art-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="art-conv-grid">
            {conversionCards.map((c) => (
              <article className="art-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list art-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="art-closing art-closing-navy">A gallery that hides prices without an enquiry path trains collectors to browse elsewhere. Deliberate transparency is worth more.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  art-page">
        <div className="container">
          <div className="art-head">
            <Pill icon="fa-solid fa-shield-halved" center>Health</Pill>
            <h2>Marketplace operations &amp; seller performance</h2>
            <p className="lead">The monitoring layer. Partner standing, response performance and returns outcomes affect collector trust directly.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section art-page">
        <div className="container">
          <div className="art-head">
            <Pill icon="fa-solid fa-compass" center>Campaigns</Pill>
            <h2>Campaigns, promotions &amp; regional peaks</h2>
            <p className="lead">The art calendar concentrates around fairs, biennales and viewing-room moments. Planning inventory around them decides a large share of the year.</p>
          </div>
          <div className="art-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="art-timeline-item">
                <h4 className="art-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right art-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="art-ops-grid">
            {campaignCards.map((c) => (
              <article className="art-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="art-closing">Peak moments are won on catalogue and shipping preparation, not last-minute price cuts. Treating fair week as a normal week is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft art-page">
        <div className="container">
          <div className="art-head">
            <Pill icon="fa-solid fa-diagram-project" center>How It Works</Pill>
            <h2>Our Artsy growth process</h2>
            <p className="lead">Six steps. Partner fit and artwork quality sit at the front, because nothing else can start until the gallery is accepted and works are shoppable.</p>
          </div>
          <div className="art-steps-grid">
            {steps.map((st) => (
              <article className="art-step-card" key={st.num}>
                <p className="art-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="art-closing">Promoting thin listings harder is the most common wasted effort on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section art-page">
        <div className="container">
          <div className="art-head">
            <Pill icon="fa-solid fa-map-location-dot" center>Fit</Pill>
            <h2>Artsy services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most sellers need two of these, not eight.</p>
          </div>
          <div className="art-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`art-compare-row${i % 2 === 1 ? " art-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft art-page">
        <div className="container">
          <div className="art-head">
            <Pill icon="fa-solid fa-award" center>Why Us</Pill>
            <h2>Why choose us for Artsy</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="art-why-grid">
            {whyUs.map((w) => (
              <article className="art-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section art-page">
        <div className="container">
          <div className="art-head">
            <Pill icon="fa-solid fa-chart-line" center>Proof</Pill>
            <h2>Artsy results &amp; case studies</h2>
            <p className="lead">Three galleries with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="art-case-grid">
            {cases.map((c) => (
              <article className="art-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="art-case-sub">{c.sub}</p>
                <Image className="art-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="art-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="art-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="art-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="art-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="art-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="art-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="art-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row art-case-btns">
            <Link className="btn" href="/case-studies/">Read the full case studies</Link>
            <Link className="btn btn-outline" href="/portfolio/">
              See the portfolio <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 16. FAQs */}
      <section className="section art-page">
        <div className="container">
          <div className="art-head">
            <Pill icon="fa-solid fa-circle-question" center>FAQs</Pill>
            <h2>Artsy FAQs</h2>
            <p className="lead">Eight questions that come up in most Artsy conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section art-page final-cta-blue art-cta">
        <div className="container">
          <h2>Find out what your roster could do on Artsy</h2>
          <p className="lead">Book an Artsy audit. We will review partner readiness, artwork data, pricing signals, imagery and shipping, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row art-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Artsy audit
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

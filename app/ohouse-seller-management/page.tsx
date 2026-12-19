import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Ohouse Seller Management Agency | Today's House Korea Home & Interior",
  description: "Ohouse (Today's House) seller management in Korea: interior community content, Korean furniture and home listings, delivery and installation, promotions and local-entity guidance.",
  alternates: { canonical: "https://dazzlecommerce.com/ohouse-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/ohouse-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Ohouse Seller Management Agency | Today's House Korea Home & Interior",
    description: "Ohouse (Today's House) seller management in Korea: interior community content, Korean furniture and home listings, delivery and installation, promotions and local-entity guidance.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ohouse Seller Management Agency | Today's House Korea Home & Interior",
    description: "Ohouse (Today's House) seller management in Korea: interior community content, Korean furniture and home listings, delivery and installation, promotions and local-entity guidance.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Can a foreign home brand sell on Ohouse directly?",
    "a": "Usually not without a Korean footing. Expect Korean business registration, local settlement, Korean customer service and domestic delivery, installation and returns. Most overseas brands use a Korean entity, importer or operating partner; we map that route honestly first."
  },
  {
    "q": "What is Ohouse, exactly?",
    "a": "Ohouse, known in Korea as Today's House, is Bucketplace's home and interior platform combining community content — house tours, photos and know-how — with commerce across furniture, decor, kitchen, appliances and lifestyle categories."
  },
  {
    "q": "Why does community content matter so much?",
    "a": "Because shoppers discover products inside styled rooms and real homes, then check reviews and photos before buying bulky items. A catalogue with no room context competes on price alone, which is rarely where furniture margin lives."
  },
  {
    "q": "How do Ohouse fees work?",
    "a": "Plan in general terms around category-dependent commission, optional advertising and promotion costs, plus your own delivery, installation and returns. Terms vary by category and seller, so we model net margin per product on your actual terms."
  },
  {
    "q": "Who delivers and installs furniture?",
    "a": "The seller or your Korean partner, to the promises on the listing. Korean apartment access, lift booking, installation, packaging removal and damage handling need planning before launch, not after the first sofa order."
  },
  {
    "q": "Do listings need to be in Korean?",
    "a": "Yes. Dimensions, materials, care, delivery regions and installation terms all need natural Korean, written for Korean apartment sizes and floor plans. Translated listings lose trust on exactly the details bulky purchases depend on."
  },
  {
    "q": "Who owns the Ohouse store and content?",
    "a": "Your business, or the Korean entity holding the seller account — partner contracts should say so clearly. We operate with the access you grant, and documentation stays with you."
  },
  {
    "q": "Can you run Ohouse alongside Coupang, Naver and SSG?",
    "a": "Yes. One Korean catalogue and stock pool can serve several channels, with Ohouse carrying the room-led range and pricing kept in harmony. See our platforms page for the wider picture."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-couch",
    "value": "Home-first",
    "label": "Interior & lifestyle"
  },
  {
    "icon": "fa-solid fa-people-group",
    "value": "Community",
    "label": "Real-room content"
  },
  {
    "icon": "fa-solid fa-language",
    "value": "Korean",
    "label": "Language & homes"
  },
  {
    "icon": "fa-solid fa-truck-fast",
    "value": "Seller-led",
    "label": "Delivery & install"
  }
];

const heroChecks = [
  "Honest model first: Ohouse is Korean and Korean-language — Korean business registration, local settlement, domestic delivery and, for furniture, installation and returns handling are normally required",
  "Listings and content built for room inspiration first, with dimensions, materials and styled photography Korean households can plan around",
  "Margin modelled after platform commission, bulky delivery, installation, returns and damage, so a busy moving season is also a profitable one"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "No Korean entity route",
    "body": "Trying to sell furniture from overseas with no registration, settlement or installation partner."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "Catalogue without rooms",
    "body": "Packshots only, never shown in a styled Korean apartment or community context."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Translated listings",
    "body": "Literal translations instead of the interior terms Korean households search."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Imagery below the bar",
    "body": "Flat supplier photos beside house-tour photography, quietly losing every comparison."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Dimensions unclear",
    "body": "No centimetre drawings or room-fit guidance, so sofas arrive too big for the lift."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion dependence",
    "body": "Sales only on sale events because full-price listings never earned community exposure."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Moving season missed",
    "body": "Spring and autumn moves, weddings and year-end refresh arriving with no stock plan."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Bulky returns unplanned",
    "body": "Damage, installation failures and returns never priced into the range."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Slow Korean customer care",
    "body": "Delivery-date and installation questions answered late, damaging reviews."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Availability gaps",
    "body": "Hero sofas out of stock in peak while slow finishes tie up the warehouse."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "No sell-through view",
    "body": "Seasonal decor never marked down or re-styled, cash stuck after the season."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Rooms never completed",
    "body": "Rugs, lighting, cushions and storage never merchandised with the main piece."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Ohouse Account Management",
    "body": "Store setup through your Korean entity or partner, range planning and weekly trading rhythm.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Listing & Catalog Management",
    "body": "Korean titles, dimensions, materials and delivery terms completed to platform standard."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Ohouse SEO & Discovery",
    "body": "Korean interior keyword research for search, categories and community exposure.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Promotions & Advertising",
    "body": "Sale events, coupons and sponsored visibility where eligible, modelled against net margin.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Seasonal & Moving-Season Management",
    "body": "Spring and autumn moves, weddings and year-end refresh planned with stock ready."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Photography & Creative",
    "body": "Styled room photography and dimension content that survives house-tour comparison.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Conversion & Basket Optimization",
    "body": "Room completion, delivery clarity and availability that finish a home, not one item.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Channel Expansion",
    "body": "Sell-through by line and season, plus a route across Korean home channels.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Korean interior keyword and style research",
      "Competitor range and price analysis in your category",
      "Category, attribute and safety-labelling mapping"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Natural Korean titles with material, size and style clear",
      "Full dimensions, materials, care and assembly detail",
      "Delivery regions, installation and returns explained up front",
      "Copy written for Korean apartment living, not translated"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalogue Structure",
    "items": [
      "Size and finish variants grouped the way shoppers filter",
      "Category placement matched to Ohouse home architecture",
      "Room and detail imagery standards for community comparison",
      "Range architecture, core pieces versus seasonal decor"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Sell-through tracking by line, finish and price band",
      "Damage and returns analysis feeding listing fixes",
      "End-of-season markdown and re-styling cycle",
      "Continuous updates on a documented cycle"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Store management — entity file, brand presentation and range",
    "Catalogue maintenance and seasonal refreshes included",
    "Pricing and competitor monitoring across Korean home retail"
  ],
  [
    "Korean customer service coordination within response standards",
    "Operational monitoring — dispatch, installation, reviews",
    "Returns and damage handling tracked by product"
  ],
  [
    "Promotion and sale-event maintenance",
    "Reporting on sell-through, returns and net margin",
    "Weekly optimization prioritised by revenue impact"
  ]
];

const organicLists: string[][] = [
  [
    "Korean keyword research from interior search behaviour",
    "Title optimization with style and size terms up front",
    "Attribute completeness, which feeds search filtering"
  ],
  [
    "Category placement and variant structure done properly",
    "Room imagery and community photos as click-through factors",
    "Reviews and photo volume as standing visibility inputs"
  ],
  [
    "Price position against comparable Korean ranges, delivery included",
    "Seasonal content refreshed ahead of moving peaks",
    "Competitor tracking across Ohouse, Coupang and Naver"
  ]
];

const paidLists: string[][] = [
  [
    "Sale-offer construction by margin and stock position",
    "Sponsored placements where eligible, tested by category",
    "Room-bundle pricing that attaches decor and lighting"
  ],
  [
    "Campaign timing built around moves, weddings and year-end",
    "Room-grade creative and copy for every event",
    "New-line support separated from evergreen trading"
  ],
  [
    "Discount depth modelled against commission and bulky delivery",
    "Budget split across Ohouse and other Korean channels",
    "Promotion measured against net margin, not headline revenue"
  ]
];

const healthLists: string[][] = [
  [
    "Reviews, photos and customer-service monitoring",
    "Listing status — rejected, flagged or non-compliant items",
    "Dispatch, delivery and installation performance tracking"
  ],
  [
    "Damage and returns tracking with cause analysis",
    "Stock and sell-through monitoring by line and season",
    "Pricing monitoring across Korean home competitors"
  ],
  [
    "Safety, labelling and product-data maintenance",
    "Korean moving and holiday calendar awareness",
    "Operational reporting with an exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/uk-ind-home.webp",
    "alt": "Grey sectional sofa in a living room with garden views",
    "title": "Living-room styling"
  },
  {
    "img": "/images/can-ind-home.webp",
    "alt": "Light sofa and wooden shelving in a calm apartment",
    "title": "Storage & shelving"
  },
  {
    "img": "/images/usa-ind-home.webp",
    "alt": "Apartment living room with city views through tall windows",
    "title": "Apartment-scale pieces"
  },
  {
    "img": "/images/dub-ind-home.webp",
    "alt": "Bright lounge with shelving, plants and garden windows",
    "title": "Decor & greenery"
  },
  {
    "img": "/images/aus-ind-home.webp",
    "alt": "Grey sofa, coffee table and arc lamp in a modern room",
    "title": "Lighting & tables"
  },
  {
    "img": "/images/fur-merchandising.webp",
    "alt": "Minimal cream living room with curved sofa and chairs",
    "title": "Minimal Korean interiors"
  },
  {
    "img": "/images/fur-delivery.webp",
    "alt": "Delivery crew unloading boxed furniture from a truck",
    "title": "Delivery & installation"
  },
  {
    "img": "/images/ind-ind-home.webp",
    "alt": "Warm living room with beige sofas and tall curtains",
    "title": "Soft furnishing looks"
  }
];

const creativeLists: string[][] = [
  [
    "Styled room imagery, not just packshots",
    "Dimension and room-fit graphics that prevent returns",
    "Material, joinery and finish close-ups",
    "Apartment-scale context for bulky pieces"
  ],
  [
    "Colour-accurate imagery across every finish",
    "Moving-season and sale campaign creative",
    "Brand presentation maintained to community standard",
    "Short room-tour and assembly clips for hero lines"
  ]
];

const journeyLabels = [
  "House tour",
  "Room inspiration",
  "Size check",
  "Home completed"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Price against comparable Korean ranges, delivery included",
      "Range architecture, core pieces beside seasonal decor",
      "Promotion depth planned, not panicked"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Room imagery that survives community comparison",
      "Dimension, material and installation clarity",
      "Stock availability kept honest in moving peak"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Photo reviews and responsive Korean care",
      "Delivery and installation explained before purchase",
      "Damage and returns process made simple and visible"
    ]
  },
  {
    "title": "Retention",
    "items": [
      "Seasonal decor households return for",
      "Lighting, textile and storage add-ons",
      "A home identity shoppers build room by room"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "Entity & logistics",
  "Catalogue ready",
  "Moving season",
  "Year-end peak",
  "Post-peak"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Korean Home Calendar",
    "items": [
      "Spring and autumn moves, weddings, Chuseok and year-end planned ahead",
      "Ranges built around Korean housing and holiday demand",
      "Stock, delivery and installation capacity planned against peak"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion Mechanics",
    "items": [
      "Deal construction with modelled net margin",
      "Markdown cadence by line, not blanket cuts",
      "Price monitoring across Korean channels during events"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Campaign Traffic",
    "items": [
      "Community and sale visibility scaled for event windows",
      "Room imagery refresh ahead of peak",
      "New-line support inside event traffic"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Peak",
    "items": [
      "Net margin after commission, delivery and damage",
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
    "body": "Entity route, category fit, catalogue quality, pricing, imagery, delivery and installation. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Korean interior keyword research, competitor analysis, plus a margin model with commission and bulky delivery in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan around the Korean home calendar, with named owners and target metrics."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Fix catalogue, room imagery and delivery information before pushing promotions."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Community content, sale events and visibility timed to moving peaks."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Reviews, installation and returns monitored weekly, then scaling — more rooms, or adjacent Korean channels."
  }
];

const fitRows = [
  {
    "goal": "Enter Korea on Ohouse",
    "fit": "Entity or partner route, logistics case and Korean catalogue file."
  },
  {
    "goal": "Fix listings that do not convert",
    "fit": "Catalogue management — dimensions, room imagery and delivery clarity."
  },
  {
    "goal": "Improve discovery",
    "fit": "Ohouse SEO plus community-ready content and attributes."
  },
  {
    "goal": "Increase full-price sales",
    "fit": "Room content plus presentation plus promotions, in that order."
  },
  {
    "goal": "Win moving season",
    "fit": "Stock, installation capacity and deal planning for peak moves."
  },
  {
    "goal": "Protect reviews",
    "fit": "Responsive Korean care and delivery promises kept."
  },
  {
    "goal": "Clear end-of-season stock",
    "fit": "Markdown cadence, re-styling and room bundles for aged lines."
  },
  {
    "goal": "Expand across Korea",
    "fit": "Multi-channel strategy across Ohouse, Coupang and Naver on one plan."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-couch",
    "title": "Room-First Focus",
    "body": "Ohouse shoppers plan homes, not SKUs; we build listings and content for that behaviour."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About Local Setup",
    "body": "Registration, delivery and installation come first, and we say so before you spend anything."
  },
  {
    "icon": "fa-solid fa-language",
    "title": "Real Korean Content",
    "body": "Interior vocabulary, apartment sizing and care in natural Korean."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "We Protect Reviews",
    "body": "Delivery, installation and damage monitored weekly, because photo reviews sell furniture."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Korean Calendar Discipline",
    "body": "Moves, weddings and year-end planned well ahead rather than reactively."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "Sell-through, damage reasons and stock age drive decisions."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Net margin after commission, delivery and returns — less flattering, more useful."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "Ohouse alongside Coupang, Naver and SSG, with catalogue and pricing kept in harmony."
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
    "name": "Itaewon Living",
    "sub": "Ohouse — furniture",
    "img": "/images/fur-acquisition.webp",
    "alt": "Moody living room with beige sofa, wooden chairs and art",
    "gallery": "Furniture room rebuild",
    "challenge": "Strong sofas, thin content: no dimensions, unclear installation and packshots only.",
    "services": "Catalogue, room imagery and peak planning.",
    "strategy": "Rebuild with room photography, dimension graphics and delivery clarity, then plan moving-season stock.",
    "result": "Conversion and peak sell-through up, with damage returns down on core lines.",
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
        "value": "Steadier",
        "label": "Full-price sales"
      }
    ]
  },
  {
    "name": "Busan Kitchen Co.",
    "sub": "Ohouse — kitchen & dining",
    "img": "/images/ecommerce-creative-content-kitchenary.webp",
    "alt": "Black pans and pots arranged on a marble surface",
    "gallery": "Kitchen seasonal edit",
    "challenge": "Slow finishes tying up cash and wedding-home moments missed because sets were never ready.",
    "services": "Range operations, campaigns and analytics.",
    "strategy": "Variant-level markdown, wedding sets planned ahead, and bundles on aged stock.",
    "result": "Aged stock cleared faster and margin per season improved on the same range.",
    "metrics": [
      {
        "value": "Lower",
        "label": "Stock age"
      },
      {
        "value": "Higher",
        "label": "Margin/season"
      },
      {
        "value": "More",
        "label": "Repeat buyers"
      }
    ]
  },
  {
    "name": "Jeju Decor Studio",
    "sub": "Ohouse — decor & lighting",
    "img": "/images/fur-insight-conversion.webp",
    "alt": "Colourful upholstery and soft-furnishing fabric samples",
    "gallery": "Decor room creative",
    "challenge": "Sales only on sale events, with decor unattached to the rooms it completed.",
    "services": "Merchandising, availability and promotions.",
    "strategy": "Room completion, peak availability planning, and promotion timing matched to Korean seasons.",
    "result": "Steadier full-price sales and larger baskets through peak.",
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
        "value": "Higher",
        "label": "Peak availability"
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
    <div className="oho-card-head">
      <span className="oho-tile oho-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="oho-list-card">
      <div className="oho-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function OhouseSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero oho-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Ohouse Seller Management</Pill>
              <h1>Ohouse Seller Management for Home Brands in Korea</h1>
              <p className="lead">Ohouse — Today's House, from Bucketplace — is South Korea's home and interior platform where shopping starts with real rooms: house tours, styled photos and community advice sit directly beside furniture, decor, appliances and lifestyle products. Shoppers arrive planning a move, a wedding home or a room refresh, not hunting a part number. We help home brands earn a place in those rooms, in Korean, with delivery and installation promises they can actually keep.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row oho-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Ohouse audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="oho-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/fur-hero.webp"
                  alt="Calm modern living room with a grey sofa, shelving and garden windows"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="oho-hero-stats">
                {heroStats.map((s) => (
                  <div className="oho-hero-stat" key={s.label}>
                    <span className="oho-hero-stat-icon">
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
      <section className="section oho-page">
        <div className="container">
          <div className="oho-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Ohouse seller challenges we solve</h2>
            <p className="lead">Ohouse rewards brands that look at home in Korean apartments and can deliver and install without drama. Most stalled sellers have a logistics, language or room-content problem long before price is the issue.</p>
          </div>
          <div className="oho-prob-grid">
            {problems.map((pr) => (
              <article className="oho-prob-card" key={pr.title}>
                <span className="oho-tile oho-tile-orange oho-tile-lg">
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
      <section className="section section-soft oho-page">
        <div className="container">
          <div className="oho-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Ohouse services</h2>
            <p className="lead">Eight services covering the whole Korean home operation. On Ohouse, local setup, room content and delivery capability gate everything else, so that is where the work starts.</p>
          </div>
          <div className="oho-services-grid">
            {services.map((sv) => (
              <article className="oho-service-card" key={sv.num}>
                <p className="oho-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="oho-closing">Selling elsewhere in Korea too? See <Link href="/platforms/">all platforms we support</Link> for the wider Korean and global picture.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft oho-page">
        <div className="container">
          <div className="oho-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">The daily operational work. Availability in moving season and delivery and installation reliability are the two things that most often hold a seller back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="oho-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to Ohouse.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section oho-page">
        <div className="container">
          <div className="oho-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Catalogue work is unusually detailed, because households judge dimensions, materials and installation terms before committing to bulky purchases.</p>
          </div>
          <div className="oho-ops-grid">
            {catalogCards.map((c) => (
              <article className="oho-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="oho-closing">On the last few home brands we took on, most listings never showed the piece in a Korean-scale room. Fixing that is usually free conversion and fewer returns.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft oho-page">
        <div className="container">
          <div className="oho-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Ohouse search &amp; organic visibility</h2>
            <p className="lead">Ohouse discovery mixes community content, search, categories and sale events. Keywords alone address one of four.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="oho-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  oho-page">
        <div className="container">
          <div className="oho-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Ohouse advertising &amp; paid growth</h2>
            <p className="lead">Paid and promotional levers on Ohouse centre on sale events, coupons and sponsored visibility where eligible. Timing them to moves and weddings matters more than spend.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="oho-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft oho-page">
        <div className="container">
          <div className="oho-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">Presentation is the storefront when your sofa sits beside real house tours. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="oho-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="oho-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="oho-bullets-card">
            <div className="oho-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="oho-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section oho-page oho-navy">
        <div className="container">
          <div className="oho-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control checkout, so optimization means everything upstream — and on Ohouse, room context, dimensions and delivery trust do much of the selling.</p>
          </div>
          <div className="oho-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="oho-journey-item">
                <h4 className="oho-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right oho-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="oho-conv-grid">
            {conversionCards.map((c) => (
              <article className="oho-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list oho-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="oho-closing oho-closing-navy">A brand that only trades on sale events quietly trains households to wait. Building full-price room demand is often worth more than deeper discounts.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  oho-page">
        <div className="container">
          <div className="oho-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Marketplace operations &amp; seller performance</h2>
            <p className="lead">The monitoring layer. Photo reviews, installation performance and damage outcomes affect buyer trust and seller standing directly.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section oho-page">
        <div className="container">
          <div className="oho-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; regional peaks</h2>
            <p className="lead">The Korean home calendar concentrates around spring and autumn moves, weddings and year-end refresh. Planning range, stock and installation capacity around them decides a large share of the year.</p>
          </div>
          <div className="oho-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="oho-timeline-item">
                <h4 className="oho-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right oho-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="oho-ops-grid">
            {campaignCards.map((c) => (
              <article className="oho-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="oho-closing">Peak moments are won on catalogue and logistics preparation, not last-minute price cuts. Treating moving season as a normal week is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft oho-page">
        <div className="container">
          <div className="oho-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Ohouse growth process</h2>
            <p className="lead">Six steps. Local setup, logistics and Korean catalogue quality sit at the front, because nothing else can start until the store can deliver and products are shoppable.</p>
          </div>
          <div className="oho-steps-grid">
            {steps.map((st) => (
              <article className="oho-step-card" key={st.num}>
                <p className="oho-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="oho-closing">Promoting a packshot catalogue harder is the most common wasted effort on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section oho-page">
        <div className="container">
          <div className="oho-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Ohouse services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most brands need two of these, not eight.</p>
          </div>
          <div className="oho-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`oho-compare-row${i % 2 === 1 ? " oho-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft oho-page">
        <div className="container">
          <div className="oho-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Ohouse</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="oho-why-grid">
            {whyUs.map((w) => (
              <article className="oho-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section oho-page">
        <div className="container">
          <div className="oho-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Ohouse results &amp; case studies</h2>
            <p className="lead">Three home and interior sellers in Korea with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="oho-case-grid">
            {cases.map((c) => (
              <article className="oho-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="oho-case-sub">{c.sub}</p>
                <Image className="oho-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="oho-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="oho-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="oho-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="oho-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="oho-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="oho-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="oho-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row oho-case-btns">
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
      <section className="section oho-page">
        <div className="container">
          <div className="oho-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Ohouse FAQs</h2>
            <p className="lead">Eight questions that come up in most Ohouse conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section oho-page final-cta-blue oho-cta">
        <div className="container">
          <h2>Find out what your brand could do on Ohouse</h2>
          <p className="lead">Book an Ohouse audit. We will review your Korean entity route, category fit, catalogue quality, pricing, room imagery, delivery and installation, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row oho-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Ohouse audit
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

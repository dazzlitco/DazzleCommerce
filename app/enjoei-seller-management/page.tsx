import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Enjoei Seller Management | Brazil Secondhand Fashion Agency",
  description: "Enjoei seller management for Brazil: Portuguese secondhand fashion listings, CPF/CNPJ and pro-seller limits, condition grading, local logistics, returns and honest resale pricing.",
  alternates: { canonical: "https://dazzlecommerce.com/enjoei-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/enjoei-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Enjoei Seller Management | Brazil Secondhand Fashion Agency",
    description: "Enjoei seller management for Brazil: Portuguese secondhand fashion listings, CPF/CNPJ and pro-seller limits, condition grading, local logistics, returns and honest resale pricing.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Enjoei Seller Management | Brazil Secondhand Fashion Agency",
    description: "Enjoei seller management for Brazil: Portuguese secondhand fashion listings, CPF/CNPJ and pro-seller limits, condition grading, local logistics, returns and honest resale pricing.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Is Enjoei a marketplace for new retail stock?",
    "a": "Primarily no. It is Brazil's well-known secondhand fashion community — people and small sellers reselling clothes, shoes and accessories. New-with-tags pieces exist, but bulk retail dumping misunderstands the audience and can break seller rules."
  },
  {
    "q": "Do we need a CPF or CNPJ?",
    "a": "Selling from Brazil generally means Brazilian identity and tax registration — CPF for individuals, CNPJ for businesses — plus a local way to receive money and ship. We verify current eligibility before promising anything; a foreign seller without a Brazilian setup usually cannot simply open shop."
  },
  {
    "q": "Are there limits for professional sellers?",
    "a": "Yes, in spirit and often in rules: account types, listing volumes, categories and commercial behaviour can be restricted or require a pro route. We check current terms and never run a warehouse through a personal closet account."
  },
  {
    "q": "How do fees generally work?",
    "a": "Expect commission on sales that can vary by plan or seller type, plus shipping arrangements and possible promotional costs. We model commission, freight, packaging and returns per garment and check current terms rather than quoting old percentages."
  },
  {
    "q": "Do listings need to be in Portuguese?",
    "a": "Absolutely. Natural Brazilian Portuguese, local size language, brand spellings and condition terms are how buyers search, negotiate and decide."
  },
  {
    "q": "How does shipping work across Brazil?",
    "a": "Through platform-arranged or seller-arranged local logistics depending on the sale, across a continental country where São Paulo to Manaus is not a detail. Dispatch speed, packaging and honest prazos matter."
  },
  {
    "q": "What about authenticity?",
    "a": "Branded secondhand lives or dies on it. Labels, stitching, serials where relevant and provenance must be photographed, and anything doubtful must not be listed — counterfeits end accounts and reputations."
  },
  {
    "q": "Can prices be negotiated?",
    "a": "Offers and questions are part of the culture. We set floor prices, reply templates in Portuguese and bundle logic so negotiation sells stock without giving away margin."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-shirt",
    "value": "Secondhand first",
    "label": "Closets, not warehouses"
  },
  {
    "icon": "fa-solid fa-language",
    "value": "Portuguese",
    "label": "Sizes & condition terms"
  },
  {
    "icon": "fa-solid fa-id-card",
    "value": "CPF / CNPJ",
    "label": "Brazilian setup"
  },
  {
    "icon": "fa-solid fa-truck",
    "value": "Local logistics",
    "label": "A continental country"
  }
];

const heroChecks = [
  "Secondhand community, not a retail mall: C2C roots, pro-seller limits and account rules verified before volume is planned",
  "Brazilian setup honestly assessed — CPF or CNPJ, local payments, tax and shipping from inside Brazil",
  "Portuguese listings with condition, measurements, flaws and authenticity evidence, because resale buyers inspect like auditors"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "Warehouse stock in a closet account",
    "body": "Commercial volume through a personal profile until limits or rules object."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "No Brazilian setup",
    "body": "No CPF, CNPJ, local account or dispatch point, yet a launch date announced."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Condition graded by optimism",
    "body": "'Seminovo' attached to pilling, stains and a tired zip."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Measurements missing",
    "body": "Brazilian sizes vary by brand; buyers cannot gamble on a letter."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Authenticity asserted, not shown",
    "body": "Designer prices with no label, stitching or provenance photographs."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Priced like new retail",
    "body": "Secondhand buyers know the mall sale price better than you do."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Offers answered days late",
    "body": "The buyer found the same dress in another closet yesterday."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Freight treated as an afterthought",
    "body": "Continental distances and slow dispatch eating margin and ratings."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Returns handled as insults",
    "body": "Size and condition disputes argued instead of prevented."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Photos from the brand website",
    "body": "Stock images for a used garment with its own history."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "Counterfeit risk ignored",
    "body": "One doubtful bag endangering the whole account."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Sold pieces left live",
    "body": "Weeks of questions about a dress already in Recife."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Enjoei Account & Eligibility Management",
    "body": "CPF or CNPJ route, account type, pro-seller limits and the daily rhythm once eligibility in Brazil is confirmed.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Secondhand Listing Management",
    "body": "Portuguese titles, condition, measurements, flaws and authenticity for clothing, shoes, bags and accessories."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Enjoei Search & Discovery",
    "body": "Brazilian search words, brands, sizes, styles and the filters resale buyers actually use.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Promotions & Paid Visibility",
    "body": "Platform visibility and price actions only where garment value and demand justify them.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Seasonal Closet Calendar",
    "body": "Summer, winter in the south, Carnival, festas juninas, Black Friday and wardrobe clear-outs planned properly."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Actual-Garment Photography",
    "body": "The real piece, every side, labels and flaws included — the trust currency of resale.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Pricing, Offers & Conversion",
    "body": "Resale price logic, floors, bundles and fast Portuguese replies that close sales.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Channel Choice",
    "body": "Sell-through by brand and size, and an honest route to Mercado Livre, Shopee or your store where they fit better.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Portuguese keyword research by brand, style, size and era",
      "Resale price comparison across comparable closets",
      "Rules mapping: eligibility, pro limits, prohibited items, tax and fees"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Titles in Portuguese with brand, piece, size and condition up front",
      "Condition graded honestly, flaws named and photographed",
      "Measurements in centimetres, fabric and fit notes",
      "Authenticity evidence and what is not included"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Stock Structure",
    "items": [
      "Unique pieces listed singly; low-value items bundled sensibly",
      "Categories, sizes and filters matched to how buyers browse",
      "Seasonal closets rotated rather than left to stale",
      "Sold pieces closed promptly, relists deliberate"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Views, favourites, offers and sales tracked per piece",
      "Price drops timed, not panicked",
      "Repeated questions fed back into listings",
      "Return and dispute causes reviewed weekly"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Account management — eligibility file and seller limits in Brazil",
    "Listing, refresh and sold-item hygiene",
    "Pricing in Brazilian reais (BRL) against resale comparables"
  ],
  [
    "Portuguese messages and offers answered fast",
    "Packing and dispatch within promised prazos",
    "Returns and condition disputes handled to policy"
  ],
  [
    "Promotion spend controlled per piece",
    "Reporting on sell-through, fees and net proceeds",
    "Exceptions — disputes, flagged listings, delays — escalated weekly"
  ]
];

const organicLists: string[][] = [
  [
    "Brazilian search terms, brand spellings and style words buyers use",
    "Brand, size and condition in the title, not buried",
    "Category and filter completeness"
  ],
  [
    "First photograph that earns the click honestly",
    "Price positioned against the resale feed",
    "Freshness and seasonal timing by category"
  ],
  [
    "Comparable closets tracked by brand",
    "Seasonal words added before Carnival and winter",
    "No keyword stuffing, fake brands or misleading condition"
  ]
];

const paidLists: string[][] = [
  [
    "Visibility reserved for pieces whose margin can carry it",
    "Price actions timed to paydays and seasons",
    "Promotions tested by brand, not bought by habit"
  ],
  [
    "Campaigns around Carnival, winter, Black Friday and clear-outs",
    "Audience and category chosen before budget",
    "Creative refreshed when a listing goes stale"
  ],
  [
    "Commission, freight, packaging and returns in the margin model",
    "Budget split between Enjoei and checkout marketplaces",
    "Measured on sold pieces, never on favourites alone"
  ]
];

const healthLists: string[][] = [
  [
    "Flagged, removed or duplicated listings monitored",
    "Authenticity and condition complaints logged by cause",
    "Reply and dispatch speed tracked"
  ],
  [
    "Returns and disputes by cause, with listing fixes",
    "Counterfeit and prohibited-item checks before listing",
    "Seller-limit and account-standing warnings watched"
  ],
  [
    "Compliance: Brazilian tax for CPF or CNPJ sellers, consumer rights and nota obligations where they apply",
    "Privacy and platform rules kept current",
    "Operational reporting with an exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/aus-ind-fashion.webp",
    "alt": "Colourful clothing rails inside a bright fashion store",
    "title": "Colourful rails"
  },
  {
    "img": "/images/fsh-merchandising.webp",
    "alt": "Flat lay of apparel and accessories styled for a product shoot",
    "title": "Styled flat lay"
  },
  {
    "img": "/images/fsh-insight-seo.webp",
    "alt": "Sneakers beside a folded hoodie on a plain background",
    "title": "Sneakers & hoodie"
  },
  {
    "img": "/images/jwl-hero.webp",
    "alt": "A jewellery display case filled with rings and necklaces",
    "title": "Accessories"
  },
  {
    "img": "/images/can-ind-fashion.webp",
    "alt": "Boutique interior with rails of patterned garments",
    "title": "Boutique closet"
  },
  {
    "img": "/images/fsh-returns.webp",
    "alt": "Folded clothing packed into a box ready for delivery or return",
    "title": "Packed to ship"
  },
  {
    "img": "/images/uk-ind-fashion.webp",
    "alt": "Clothing rails of colourful dresses and shirts in a fashion studio",
    "title": "Dresses & shirts"
  },
  {
    "img": "/images/bty-hero.webp",
    "alt": "Shelves stocked with skincare and cosmetics products",
    "title": "Beauty & accessories"
  }
];

const creativeLists: string[][] = [
  [
    "The actual garment from every side, in daylight",
    "Flaws, pilling, stains and repairs photographed close",
    "Labels, size tags and authenticity detail",
    "Measurements shown, not merely claimed"
  ],
  [
    "Colour kept honest across fabric and leather",
    "Shoes shot for soles, heels and creasing",
    "Bags shot for corners, lining and hardware",
    "No brand stock photos passed off as the used piece"
  ]
];

const journeyLabels = [
  "Resale search",
  "Condition & photos",
  "Offer or buy",
  "Shipped across Brazil"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Prices in reais against the resale feed, fees included",
      "Bundles where single pieces cannot carry freight",
      "Floors decided before offers arrive"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Actual-garment photographs with flaws visible",
      "Measurements and fabric up front",
      "Seasonal closets kept fresh"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Honest grading and authenticity evidence",
      "Seller status and limits respected",
      "Dispatch promises kept"
    ]
  },
  {
    "title": "Follow-through",
    "items": [
      "Fast replies in Portuguese",
      "Offers answered with a plan",
      "Sold pieces closed and buyers thanked"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "Eligibility & stock",
  "Listings ready",
  "Season launch",
  "Peak",
  "Post-peak"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Brazil Calendar",
    "items": [
      "Summer, Carnival, festas juninas, southern winter, Black Friday and January clear-outs",
      "Stock photographed and priced before demand arrives",
      "Packing and carrier capacity planned for peak"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Pricing Mechanics",
    "items": [
      "Resale asking prices with evidence",
      "Price-drop and offer cadence by brand",
      "Promotions only where margin survives"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Community Traffic",
    "items": [
      "Visibility by brand, size and style",
      "Seasonal words and photographs refreshed",
      "No duplicate listings or fake scarcity"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Peak",
    "items": [
      "Net proceeds after commission, freight and returns",
      "Sell-through by brand, size and season",
      "Sourcing decisions fed by what actually sold"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Eligibility, CPF or CNPJ route, stock fit, limits, fees and logistics in Brazil. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Resale prices and sell-through, plus a margin model with commission, freight and returns in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month closet calendar, with channel choice decided per line."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Portuguese listings, actual-garment photography and dispatch routines fixed first."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Seasonal timing and selective visibility, inside seller rules."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Disputes, limits and sell-through monitored weekly, then more categories where the model works."
  }
];

const fitRows = [
  {
    "goal": "Find out if you may sell here",
    "fit": "Eligibility review first: CPF or CNPJ, account type and pro-seller limits — Enjoei is a secondhand community, not an open retail mall."
  },
  {
    "goal": "Clear quality closet stock",
    "fit": "Resale pricing, honest grading and listings buyers trust."
  },
  {
    "goal": "Stop time-wasting questions",
    "fit": "Measurements, flaws and authenticity in the listing, in Portuguese."
  },
  {
    "goal": "Price like the resale feed",
    "fit": "Evidence from comparable closets, in reais."
  },
  {
    "goal": "Win a season",
    "fit": "Stock ready for Carnival, winter, Black Friday and clear-outs."
  },
  {
    "goal": "Protect the account",
    "fit": "Authenticity discipline and respect for seller limits."
  },
  {
    "goal": "Stay lawful in Brazil",
    "fit": "Tax, consumer rights and prohibited-item checks for your setup."
  },
  {
    "goal": "Choose the right channel",
    "fit": "Enjoei for secondhand fashion, Mercado Livre or your store for repeatable new goods."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-basket-shopping",
    "title": "Resale-First Thinking",
    "body": "We run Enjoei as a secondhand community, not a pretend department store."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About Limits",
    "body": "CPF, CNPJ and pro-seller limits stated first, not discovered later."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Condition Discipline",
    "body": "Grading, measurements and flaws treated as the product."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "We Protect Standing",
    "body": "Disputes, flagged listings and authenticity risk monitored weekly."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Calendar Discipline",
    "body": "Brazilian seasons planned while stock can still be photographed."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "Offers and sold pieces drive decisions, not favourites."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Net proceeds after commission, freight and returns."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "Enjoei, Mercado Livre, Shopee and your store, each used for what it is good at."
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
    "name": "Designer closet seller",
    "sub": "Enjoei — branded secondhand",
    "img": "/images/jwl-acquisition.webp",
    "alt": "A diamond necklace displayed on a mannequin bust",
    "gallery": "Authenticity, shown",
    "challenge": "Good labels priced bravely with no evidence in the photographs.",
    "services": "Portuguese listing rebuild, authenticity detail and resale pricing.",
    "strategy": "Labels, stitching, corners and flaws on camera; floors set before offers.",
    "result": "More confident buyers and fewer condition disputes.",
    "metrics": [
      {
        "value": "Fewer",
        "label": "Disputes"
      },
      {
        "value": "Clearer",
        "label": "Authenticity"
      },
      {
        "value": "Steadier",
        "label": "Sell-through"
      }
    ]
  },
  {
    "name": "Small resale boutique",
    "sub": "Enjoei — curated fashion",
    "img": "/images/usa-ind-fashion.webp",
    "alt": "Rails of patterned garments beside sketches on a studio wall",
    "gallery": "Curated, within limits",
    "challenge": "Commercial habits colliding with community seller rules.",
    "services": "Eligibility and limits review, seasonal closets and dispatch rhythm.",
    "strategy": "Right account route, curated drops and prazos kept.",
    "result": "A sustainable closet instead of a warning waiting to happen.",
    "metrics": [
      {
        "value": "Safer",
        "label": "Account"
      },
      {
        "value": "Faster",
        "label": "Dispatch"
      },
      {
        "value": "Better",
        "label": "Curation"
      }
    ]
  },
  {
    "name": "Sneaker reseller",
    "sub": "Enjoei — shoes & streetwear",
    "img": "/images/fsh-insight-conversion.webp",
    "alt": "Folded shirt styled with a phone, watch and sneakers",
    "gallery": "Soles and all",
    "challenge": "Sneakers photographed from the flattering angle only.",
    "services": "Condition grading, sole photography and size detail.",
    "strategy": "Creasing, soles and box status stated; bundles for apparel.",
    "result": "Fewer returns and offers that close.",
    "metrics": [
      {
        "value": "Fewer",
        "label": "Returns"
      },
      {
        "value": "Clearer",
        "label": "Condition"
      },
      {
        "value": "Faster",
        "label": "Offers closed"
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
    <div className="enj-card-head">
      <span className="enj-tile enj-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="enj-list-card">
      <div className="enj-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function EnjoeiSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero enj-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Enjoei Seller Management</Pill>
              <h1>Enjoei Seller Management for Brazilian Secondhand Fashion</h1>
              <p className="lead">Enjoei is Brazil going through each other's closets: the dress worn once in São Paulo, designer bags with their dust bags, sneakers, vintage denim and children's clothes outgrown at speed. Buyers inspect condition like auditors, negotiate in Portuguese and know exactly what the mall charged. It is a secondhand community with C2C roots and limits for professional sellers — not a warehouse outlet. We manage Enjoei on those terms, with a Brazilian setup, honest grading and logistics that respect a continental country.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row enj-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book an Enjoei audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="enj-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/ind-ind-fashion.webp"
                  alt="Rails of brightly coloured garments in a fashion store"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="enj-hero-stats">
                {heroStats.map((s) => (
                  <div className="enj-hero-stat" key={s.label}>
                    <span className="enj-hero-stat-icon">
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
      <section className="section enj-page">
        <div className="container">
          <div className="enj-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Enjoei seller challenges we solve</h2>
            <p className="lead">Most stalled sellers here have a trust or eligibility problem dressed up as a marketing one. Resale buyers will forgive a plain background; they will not forgive a hidden stain or a doubtful label.</p>
          </div>
          <div className="enj-prob-grid">
            {problems.map((pr) => (
              <article className="enj-prob-card" key={pr.title}>
                <span className="enj-tile enj-tile-orange enj-tile-lg">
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
      <section className="section section-soft enj-page">
        <div className="container">
          <div className="enj-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Enjoei services</h2>
            <p className="lead">Eight services in the order this channel judges you: eligibility and limits, honest Portuguese listings, then discovery, offers and dispatch.</p>
          </div>
          <div className="enj-services-grid">
            {services.map((sv) => (
              <article className="enj-service-card" key={sv.num}>
                <p className="enj-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="enj-closing">Selling through Mercado Livre and your own store too? See <Link href="/platforms/">all platforms we support</Link> for the wider picture.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft enj-page">
        <div className="container">
          <div className="enj-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Brazil resale account management</h2>
            <p className="lead">Daily operations for resale in Brazil — offers answered fast, prazos kept, disputes prevented in the listing rather than argued afterwards.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="enj-closing">The same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, with a resale trust gate in front of it.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section enj-page">
        <div className="container">
          <div className="enj-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Listings, condition &amp; authenticity optimization</h2>
            <p className="lead">Condition, measurements, flaws and authenticity are the listing. In secondhand fashion, missing detail is not a conversion leak; it is the return, scheduled.</p>
          </div>
          <div className="enj-ops-grid">
            {catalogCards.map((c) => (
              <article className="enj-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="enj-closing">On many listings we review, the flaws and measurements live only in the seller's head. Putting them in Portuguese is safer and better converting.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft enj-page">
        <div className="container">
          <div className="enj-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Enjoei search &amp; closet visibility</h2>
            <p className="lead">Discovery is Brazilian Portuguese search, brands, sizes and filters. Words must match how buyers actually look for a piece.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="enj-closing">Resale search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  enj-page">
        <div className="container">
          <div className="enj-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Enjoei promotions &amp; paid visibility</h2>
            <p className="lead">Paid visibility supports pieces with margin; timing, price and the first photograph usually beat spend.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="enj-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page; here, restraint is the skill.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft enj-page">
        <div className="container">
          <div className="enj-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Actual-garment photography &amp; creative</h2>
            <p className="lead">Photographs must show the actual garment, flaws included. Eight asset types below — illustrative pool photography, not platform screenshots — in the order they usually matter.</p>
          </div>
          <div className="enj-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="enj-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="enj-bullets-card">
            <div className="enj-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="enj-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section enj-page enj-navy">
        <div className="container">
          <div className="enj-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion from favourite to sold piece</h2>
            <p className="lead">Conversion is upstream of checkout: the right price against the resale feed, complete condition detail and a reply while the buyer still cares.</p>
          </div>
          <div className="enj-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="enj-journey-item">
                <h4 className="enj-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right enj-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="enj-conv-grid">
            {conversionCards.map((c) => (
              <article className="enj-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list enj-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="enj-closing enj-closing-navy">A fairly priced piece shipped tomorrow is worth more than a proud price and forty favourites. Honest condition quietly out-earns promotion.</p>
        </div>
      </section>

      {/* 10. Trust and Safety */}
      <section className="section  enj-page">
        <div className="container">
          <div className="enj-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Trust &amp; Safety
            </Pill>
            <h2>Operations, disputes &amp; seller performance</h2>
            <p className="lead">The monitoring layer. Authenticity, disputes, seller limits and dispatch speed affect proceeds far more than favourites.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section enj-page">
        <div className="container">
          <div className="enj-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Seasons, closets &amp; Brazilian peaks</h2>
            <p className="lead">The calendar runs on summer, Carnival, festas juninas, southern winter, Black Friday and clear-outs — planned with stock photographed and packing ready.</p>
          </div>
          <div className="enj-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="enj-timeline-item">
                <h4 className="enj-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right enj-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="enj-ops-grid">
            {campaignCards.map((c) => (
              <article className="enj-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="enj-closing">Carnival and winter peaks are won on stock photographed weeks earlier, not on listings written during the rush.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft enj-page">
        <div className="container">
          <div className="enj-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Enjoei growth process</h2>
            <p className="lead">Six steps, with eligibility and seller limits deliberately first. Photographing stock you may not sell at volume is money spent in the wrong order.</p>
          </div>
          <div className="enj-steps-grid">
            {steps.map((st) => (
              <article className="enj-step-card" key={st.num}>
                <p className="enj-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="enj-closing">Promoting a vague or doubtful listing only gets it flagged faster. Eligibility and authenticity come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section enj-page">
        <div className="container">
          <div className="enj-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Enjoei services by business goal</h2>
            <p className="lead">Start from the outcome: a lawful account, trusted listings, or offers that close.</p>
          </div>
          <div className="enj-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`enj-compare-row${i % 2 === 1 ? " enj-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft enj-page">
        <div className="container">
          <div className="enj-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Enjoei</h2>
            <p className="lead">Eight reasons you can check. Ask us what we would refuse to list here, and why — that answer tells you more than a portfolio.</p>
          </div>
          <div className="enj-why-grid">
            {whyUs.map((w) => (
              <article className="enj-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section enj-page">
        <div className="container">
          <div className="enj-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Enjoei results &amp; case studies</h2>
            <p className="lead">Three illustrative engagement patterns for secondhand fashion in Brazil — directional outcomes only, never guaranteed eligibility, prices or sales. Full write-ups on the case studies page.</p>
          </div>
          <div className="enj-case-grid">
            {cases.map((c) => (
              <article className="enj-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="enj-case-sub">{c.sub}</p>
                <Image className="enj-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="enj-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="enj-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="enj-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="enj-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="enj-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="enj-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="enj-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row enj-case-btns">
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
      <section className="section enj-page">
        <div className="container">
          <div className="enj-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Enjoei FAQs</h2>
            <p className="lead">Eight questions that come up in most Enjoei conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section enj-page final-cta-blue enj-cta">
        <div className="container">
          <h2>Sell secondhand fashion where Brazil actually looks</h2>
          <p className="lead">Book an Enjoei audit. We will review CPF or CNPJ eligibility, seller limits, stock, Portuguese listings, resale pricing, fees and logistics, and tell you which lines belong here, which belong on Mercado Livre and which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row enj-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book an Enjoei audit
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

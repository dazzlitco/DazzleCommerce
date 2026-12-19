import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Fressnapf Seller Management Agency | Pet Retail Germany & Europe",
  description: "Fressnapf seller management for pet brands in Germany and Europe: retailer-first and curated partner routes, pet food regulation, heavy delivery, subscriptions, VAT and EPR.",
  alternates: { canonical: "https://dazzlecommerce.com/fressnapf-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/fressnapf-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Fressnapf Seller Management Agency | Pet Retail Germany & Europe",
    description: "Fressnapf seller management for pet brands in Germany and Europe: retailer-first and curated partner routes, pet food regulation, heavy delivery, subscriptions, VAT and EPR.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Fressnapf Seller Management Agency | Pet Retail Germany & Europe",
    description: "Fressnapf seller management for pet brands in Germany and Europe: retailer-first and curated partner routes, pet food regulation, heavy delivery, subscriptions, VAT and EPR.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Is Fressnapf an open marketplace?",
    "a": "No. It is a specialist retailer first, with stores, own brands and curated buying, and any partner or marketplace route depends on category and country. We verify the realistic route before building anything; acceptance and timing are Fressnapf's decision and never guaranteed."
  },
  {
    "q": "What documentation does pet food need?",
    "a": "Feed-law labelling and evidence: composition, analytical constituents, additives, species and life stage, feeding guidance, batch traceability and best-before handling, plus establishment and import requirements where relevant. Veterinary diets and health claims carry extra rules."
  },
  {
    "q": "How do we compete with own brands?",
    "a": "Not on price per kilo alone. A defensible recipe, a species or life-stage gap, sustainability or regional sourcing, and repeat economics a buyer can model usually matter more than matching a house label."
  },
  {
    "q": "Who delivers litter, large sacks and aquariums?",
    "a": "Whoever your agreement says, planned by product: weight and carrier limits, palletised or two-person bulky delivery, glass and liquid protection, and a damaged-sack process that does not argue with the customer."
  },
  {
    "q": "How do fees and terms generally work?",
    "a": "Retail margin, commission or hybrid terms depending on the route and category, plus freight, promotions, returns, damaged stock and subscription discounting. Heavy lines need delivered-margin modelling, not headline rates."
  },
  {
    "q": "Are subscriptions worth it?",
    "a": "For staple food and litter, often — if availability is reliable and the discount is funded from retention rather than hope. We model churn, skip rates and pack size before recommending a repeat mechanic."
  },
  {
    "q": "What about live animals, medicines and biocides?",
    "a": "Treat them as separate, heavily regulated worlds. Parasite treatments, biocides and veterinary lines have country-specific rules, and live animals are not an ordinary eCommerce listing at all."
  },
  {
    "q": "Can you run zooplus, Amazon and our own store alongside?",
    "a": "Yes, from one governed catalogue with channel rules for pack, price and promotion, so a marketplace discount does not undermine a specialist listing."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-paw",
    "value": "Pets only",
    "label": "Food, care and habitat"
  },
  {
    "icon": "fa-solid fa-store",
    "value": "Stores & online",
    "label": "Retailer first, by design"
  },
  {
    "icon": "fa-solid fa-weight-hanging",
    "value": "Heavy baskets",
    "label": "Litter, kibble, aquariums"
  },
  {
    "icon": "fa-solid fa-rotate",
    "value": "Repeat",
    "label": "Routines bought monthly"
  }
];

const heroChecks = [
  "Honest model first: Fressnapf is a specialist retailer with stores, own brands and an online shop, so partner and marketplace routes are curated and must be verified per category and country — listing is never guaranteed",
  "Pet food is regulated feed, not grocery copy: composition, analytical constituents, additives, species and life stage documented before a line is presented",
  "Heavy, bulky and repeat economics modelled up front — litter and large kibble bags, damaged sacks, subscription discounting, EU VAT, EPR and GPSR"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "Assuming an open marketplace",
    "body": "A catalogue built before anyone checked the route for that category."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "Recipe copy instead of feed data",
    "body": "Composition and analytical constituents replaced by marketing adjectives."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Health claims a feed cannot carry",
    "body": "Joint, skin or digestion promises beyond what the product may state."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Price per bag, never per kilo",
    "body": "Owners comparing own brands while your pack architecture hides the answer."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Life stage and breed size silence",
    "body": "Puppy, senior, sterilised and large-breed needs left to guesswork."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Sacks that split in transit",
    "body": "Packaging designed for a shelf, shipped like a parcel."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Litter priced like a toy",
    "body": "Weight, carrier limits and damage found after the promotion."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Best-before discovered at home",
    "body": "Short-dated food sent to the most label-literate shoppers in retail."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Recipe changes unannounced",
    "body": "A reformulation discovered by a cat, then by the reviews."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Aquarium and habitat vagueness",
    "body": "Volume, compatibility, lighting and livestock needs unstated."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "Subscription discount without retention",
    "body": "Repeat pricing funded by margin nobody modelled."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "German shoppers, English labels",
    "body": "Feeding guides and warnings not localised for the market."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Fressnapf Account & Buyer Management",
    "body": "Route verification, range presentation and the trading rhythm once a category is open to you.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Listing & Catalog Management",
    "body": "Composition, feeding guides, life stage, pack sizes and imagery for dog, cat, small animal, bird, fish and horse."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Fressnapf SEO & Discovery",
    "body": "Research built on species, breed size, life stage, recipe, sensitivity and pack terms.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Promotions & Retail Media",
    "body": "Trial, multipack and campaign visibility where eligible, modelled against net margin.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Seasonal Pet Management",
    "body": "Puppy and kitten time, parasites and moulting, summer travel, autumn habitat projects and Christmas."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Photography & Creative",
    "body": "Pack, kibble, texture and in-use imagery that survives comparison with own brands.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Conversion & Basket Optimization",
    "body": "Right pack, credible recipe and sensible attachment of care and treats.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Channel Expansion",
    "body": "Repeat rate and price per kilo by line, plus a route across pet specialists, marketplaces and your own store.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Keyword research from species, life stage, breed size, recipe and sensitivity terms",
      "Own-brand and competitor analysis on price per kilo and recipe",
      "Regulatory mapping: feed labelling, additives, biocides where relevant, GPSR, EPR, VAT and German labelling"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Titles with brand, species, life stage, recipe and weight clear",
      "Composition, analytical constituents, additives and feeding guide in full",
      "Transition guidance, storage and best-before handling explained",
      "Copy written for owners who read labels, in the language of the market"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalogue Structure",
    "items": [
      "Variants grouped by recipe and pack size the way owners filter",
      "Category placement matched to species architecture",
      "Trial, staple and multipack sizes kept distinct",
      "Food, care and habitat ranges connected without confusion"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Repeat rate, churn and stockouts tracked by line and pack",
      "Complaint and returns reasons feeding listing and packaging fixes",
      "Recipe and pack changes communicated before they ship",
      "Continuous updates on a documented cycle"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Account management — route file, range and brand presentation",
    "Catalogue and seasonal refreshes included",
    "Price-per-kilo monitoring across specialists and marketplaces"
  ],
  [
    "Customer care coordination that knows species and escalates health questions properly",
    "Dispatch and damage monitoring on heavy and fragile baskets",
    "Returns and damaged-sack handling with root-cause tracking"
  ],
  [
    "Promotion and repeat-mechanic maintenance",
    "Reporting on repeat rate, stockouts and net margin",
    "Optimization queued weekly and prioritised by staple lines first"
  ]
];

const organicLists: string[][] = [
  [
    "Search terms from species, life stage, recipe and sensitivity",
    "Titles with product and weight up front",
    "Attribute completeness, because filters are how pet shops are shopped"
  ],
  [
    "Category and species placement done properly",
    "Pack and texture imagery as a click-through factor",
    "Ratings and review volume as standing visibility inputs"
  ],
  [
    "Price per kilo against own brands and competitors, delivery included",
    "Seasonal content refreshed ahead of parasite and travel time",
    "Competitor tracking across adjacent channels"
  ]
];

const paidLists: string[][] = [
  [
    "Trial and multipack offers by margin and stock position",
    "Sponsored or campaign placements where eligible",
    "Bundles that attach treats, care and litter to food"
  ],
  [
    "Timing built around puppy season, parasites, summer travel, Black Week and Christmas",
    "Specialist-grade creative for every event",
    "Launch trial separated from repeat-purchase activity"
  ],
  [
    "Discount depth modelled against terms, VAT, freight and damage",
    "Budget split across Fressnapf and adjacent channels",
    "Promotion measured on repeat and net margin, not first bags"
  ]
];

const healthLists: string[][] = [
  [
    "Ratings, complaints and recipe-feedback monitoring",
    "Listing status — rejected, flagged or undocumented lines",
    "Dispatch, tracking and heavy-delivery performance"
  ],
  [
    "Damaged packaging and returns tracking by product",
    "Batch, best-before and staple availability monitoring",
    "Price-per-kilo monitoring across European competitors"
  ],
  [
    "Compliance maintenance: feed law, labelling, GPSR, EPR and VAT",
    "Pet seasonal calendar awareness",
    "Operational reporting with an exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/fdb-hero.webp",
    "alt": "Shelves stacked with sealed pouches in neat rows",
    "title": "Range & shelf presence"
  },
  {
    "img": "/images/fdb-acquisition-2.webp",
    "alt": "A plain white paper bag standing on a pale surface",
    "title": "Pack clarity"
  },
  {
    "img": "/images/international-ecommerce-expansion-marketplace-eu-warehouse.webp",
    "alt": "A long warehouse aisle of tall racking and cartons",
    "title": "Heavy stock & availability"
  },
  {
    "img": "/images/tvv-warehouse.webp",
    "alt": "A woman with a clipboard checking boxes and sacks in a stockroom",
    "title": "Batch & best-before checks"
  },
  {
    "img": "/images/ret-unbox.webp",
    "alt": "Hands opening a tissue-lined cardboard delivery box",
    "title": "Unboxing & damage control"
  },
  {
    "img": "/images/tli-feed.webp",
    "alt": "A tablet showing sales charts beside a notebook and coffee",
    "title": "Repeat-rate reporting"
  },
  {
    "img": "/images/aus-journey-delivery.webp",
    "alt": "A courier handing a parcel to a customer at her front door",
    "title": "Doorstep delivery"
  },
  {
    "img": "/images/ecommerce-creative-content-product-images.webp",
    "alt": "A white photography studio with lights, chair and plants",
    "title": "Pack photography"
  }
];

const creativeLists: string[][] = [
  [
    "Legible pack shots, front and label side",
    "Kibble, texture and portion graphics",
    "Feeding-guide and transition visuals",
    "In-use context for food, care, habitat and accessories"
  ],
  [
    "Consistent imagery across pack sizes",
    "Puppy, travel, parasite-season and Christmas creative",
    "Brand presentation held to specialist standard",
    "Short clips for feeders, filters, toys and habitat"
  ]
];

const journeyLabels = [
  "Pet & life stage",
  "Recipe check",
  "Pack & price per kilo",
  "Monthly reorder"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Price per kilo against own brands, delivery included",
      "Trial packs beside staples and multipacks",
      "Promotion depth planned, not panicked"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Pack and label imagery that survives comparison",
      "Composition and feeding guide in plain sight",
      "Staple availability kept honest every month"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Feed documentation you can evidence",
      "Transition and storage guidance before purchase",
      "Damaged-sack process made simple and visible"
    ]
  },
  {
    "title": "Retention",
    "items": [
      "Repeat and subscription mechanics that pay",
      "Treats, care and litter attached to food",
      "Habit built on availability, not only discounts"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "Route & feed file",
  "Catalogue ready",
  "Season launch",
  "Peak",
  "Post-peak"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Pet Retail Calendar",
    "items": [
      "Puppy and kitten time, parasites and moulting, summer travel, autumn habitat, Black Week and Christmas",
      "Ranges built around species and season",
      "Stock and heavy-carrier capacity planned against peak"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion Mechanics",
    "items": [
      "Trial and multipack offers with modelled net margin",
      "Repeat discounting funded from retention",
      "Price-per-kilo monitoring during events"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Campaign Traffic",
    "items": [
      "Visibility scaled for eligible categories",
      "Imagery and label refresh ahead of peak",
      "New recipes supported with trial, not just banners"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Peak",
    "items": [
      "Net margin after terms, VAT, freight and damage",
      "Repeat rate from event buyers",
      "Learnings fed into the next season"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Realistic route, feed file, pack architecture, pricing, imagery and fulfilment. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Species and competitor analysis, plus a margin model with freight, damage, returns and repeat discounting."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan around pet seasons and staple availability, with named owners."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Catalogue, labels and packaging fixed before promotions are pushed."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Trial, campaigns and repeat mechanics timed to season."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Stockouts, complaints and repeat monitored weekly, then more species or countries where the route allows."
  }
];

const fitRows = [
  {
    "goal": "Get a first listing considered",
    "fit": "Route verification, feed file and a range case a specialist buyer can model."
  },
  {
    "goal": "Fix listings owners distrust",
    "fit": "Composition, feeding guides, life stage and label imagery."
  },
  {
    "goal": "Improve specialist discovery",
    "fit": "Search, species filters and attribute completeness."
  },
  {
    "goal": "Grow the monthly reorder",
    "fit": "Staple availability, pack architecture and repeat mechanics."
  },
  {
    "goal": "Win a pet season",
    "fit": "Stock and content ready before parasites, travel or Christmas."
  },
  {
    "goal": "Stop damaged deliveries",
    "fit": "Packaging, carrier rules and a no-argument replacement process."
  },
  {
    "goal": "Defend against own brands",
    "fit": "Recipe differentiation and honest price-per-kilo positioning."
  },
  {
    "goal": "Expand across Europe",
    "fit": "One governed catalogue across specialists, marketplaces and your own store."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-basket-shopping",
    "title": "Specialist-Shelf Thinking",
    "body": "We build for a buyer with own brands and stores, not for an open search page."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About the Bar",
    "body": "Curated routes and feed law are real gates; we verify them before you spend."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Catalogue Discipline",
    "body": "Composition and feeding data treated as conversion work, not admin."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "We Protect the Staple",
    "body": "Availability, best-before and damage monitored weekly."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Calendar Discipline",
    "body": "Pet seasons planned while stock can still be made."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "Repeat rate, churn and complaint causes drive decisions."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Net margin after freight, damage and discounts — less flattering, more useful."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "Specialists, marketplaces and your own store kept in harmony."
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
    "name": "Dog food brand",
    "sub": "Fressnapf — dry food",
    "img": "/images/cs-kit-shipping.webp",
    "alt": "A warehouse worker with a clipboard beside shelving of cartons",
    "gallery": "Feed file and pack reset",
    "challenge": "A good recipe presented with marketing copy and no price-per-kilo logic.",
    "services": "Documentation, catalogue and pack architecture.",
    "strategy": "Full feed data, life-stage structure and trial-to-staple packs.",
    "result": "A range a buyer could model and owners could compare.",
    "metrics": [
      {
        "value": "Clearer",
        "label": "Price per kilo"
      },
      {
        "value": "Higher",
        "label": "Repeat rate"
      },
      {
        "value": "Fewer",
        "label": "Complaints"
      }
    ]
  },
  {
    "name": "Cat litter seller",
    "sub": "Fressnapf — litter",
    "img": "/images/ecommerce-audit-marketplace.webp",
    "alt": "A man taping a cardboard carton in a warehouse",
    "gallery": "Heavy delivery fix",
    "challenge": "Split sacks and promotions that lost money on freight.",
    "services": "Packaging, fulfilment and promotion modelling.",
    "strategy": "Stronger sacks, carrier rules by weight and multipacks priced on delivered margin.",
    "result": "Fewer damaged orders and steadier reordering.",
    "metrics": [
      {
        "value": "Fewer",
        "label": "Damaged orders"
      },
      {
        "value": "Healthier",
        "label": "Net margin"
      },
      {
        "value": "Steadier",
        "label": "Ratings"
      }
    ]
  },
  {
    "name": "Small-animal and habitat range",
    "sub": "Fressnapf — habitat",
    "img": "/images/ret-hero.webp",
    "alt": "A woman packing a small box at a desk with a laptop",
    "gallery": "Habitat guidance",
    "challenge": "Cages and bedding sold without species, size or compatibility detail.",
    "services": "Product data, seasonal planning and creative.",
    "strategy": "Species guidance, dimensions and autumn project content.",
    "result": "Fewer returns and larger habitat baskets.",
    "metrics": [
      {
        "value": "Fewer",
        "label": "Returns"
      },
      {
        "value": "Larger",
        "label": "Basket size"
      },
      {
        "value": "Earlier",
        "label": "Season readiness"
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
    <div className="frs-card-head">
      <span className="frs-tile frs-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="frs-list-card">
      <div className="frs-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function FressnapfSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero frs-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Fressnapf Seller Management</Pill>
              <h1>Fressnapf Seller Management for Pet Food &amp; Pet Care Brands</h1>
              <p className="lead">Fressnapf is where German and European pet owners already go — stores they can walk into with the dog, staff who keep fish and rabbits themselves, and an online shop carrying food, litter, aquaristics, small-animal, bird and horse ranges beside strong own brands. A new label is not competing with a search results page; it is competing with that habit. We build the regulatory file, the catalogue and the repeat-purchase plan that give a buyer a reason to make room.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row frs-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Fressnapf audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="frs-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/portfolio-petzz.webp"
                  alt="A kraft delivery box printed with a paw print on a table"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="frs-hero-stats">
                {heroStats.map((s) => (
                  <div className="frs-hero-stat" key={s.label}>
                    <span className="frs-hero-stat-icon">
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
      <section className="section frs-page">
        <div className="container">
          <div className="frs-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Fressnapf seller challenges we solve</h2>
            <p className="lead">Pet owners are loyal and unforgiving in equal measure. A vague recipe, a split sack or a stockout on the one food the cat will eat ends the relationship, however good the promotion was.</p>
          </div>
          <div className="frs-prob-grid">
            {problems.map((pr) => (
              <article className="frs-prob-card" key={pr.title}>
                <span className="frs-tile frs-tile-orange frs-tile-lg">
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
      <section className="section section-soft frs-page">
        <div className="container">
          <div className="frs-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Fressnapf services</h2>
            <p className="lead">Eight services in buyer order: route and regulation first, catalogue and feeding data next, then discovery, campaigns and the monthly reorder.</p>
          </div>
          <div className="frs-services-grid">
            {services.map((sv) => (
              <article className="frs-service-card" key={sv.num}>
                <p className="frs-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="frs-closing">Selling through other European pet specialists and marketplaces too? See <Link href="/platforms/">all platforms we support</Link> for the wider picture.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft frs-page">
        <div className="container">
          <div className="frs-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Retailer &amp; partner account management</h2>
            <p className="lead">The daily work behind a specialist shelf — availability of staple lines, batch and best-before discipline, store and online consistency and care that knows species.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="frs-closing">The same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, adapted to a retailer-first shelf.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section frs-page">
        <div className="container">
          <div className="frs-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Composition, feeding guide, life stage and pack size are the listing. Owners read labels the way other shoppers read reviews, and regulators read them too.</p>
          </div>
          <div className="frs-ops-grid">
            {catalogCards.map((c) => (
              <article className="frs-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="frs-closing">On many pet ranges we review, the feeding guide and analytical constituents never make it into the listing. Owners notice, and so do buyers.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft frs-page">
        <div className="container">
          <div className="frs-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Fressnapf search &amp; organic visibility</h2>
            <p className="lead">Discovery mixes site search, species and life-stage filters, brand pages, store habit and seasonal moments. Keywords alone address one of five.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="frs-closing">Specialist search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  frs-page">
        <div className="container">
          <div className="frs-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Fressnapf advertising &amp; paid growth</h2>
            <p className="lead">Promotional levers depend on the route you trade through and the category. Trial, multipack and repeat mechanics usually matter more than a louder banner.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="frs-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft frs-page">
        <div className="container">
          <div className="frs-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; pet creative</h2>
            <p className="lead">A sack photograph does not sell a recipe. Eight asset types below, in the order they usually decide whether an owner switches food.</p>
          </div>
          <div className="frs-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="frs-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="frs-bullets-card">
            <div className="frs-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="frs-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section frs-page frs-navy">
        <div className="container">
          <div className="frs-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; repeat-basket optimization</h2>
            <p className="lead">You do not control checkout or the store, so conversion is upstream: the right species and life stage, a credible recipe, a sane price per kilo and stock every month.</p>
          </div>
          <div className="frs-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="frs-journey-item">
                <h4 className="frs-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right frs-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="frs-conv-grid">
            {conversionCards.map((c) => (
              <article className="frs-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list frs-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="frs-closing frs-closing-navy">Winning a first bag is marketing; winning the twelfth is availability, an unchanged recipe and a price per kilo the owner still trusts.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  frs-page">
        <div className="container">
          <div className="frs-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Operations &amp; seller performance</h2>
            <p className="lead">The monitoring layer. Best-before dates, damaged packaging, delivery of heavy baskets and complaint handling decide standing with a specialist retailer.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section frs-page">
        <div className="container">
          <div className="frs-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, seasons &amp; pet peaks</h2>
            <p className="lead">The year runs on puppy and kitten seasons, parasite and moulting time, summer travel and cooling, autumn aquarium and indoor projects, Black Week and Christmas for pets.</p>
          </div>
          <div className="frs-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="frs-timeline-item">
                <h4 className="frs-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right frs-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="frs-ops-grid">
            {campaignCards.map((c) => (
              <article className="frs-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="frs-closing">Parasite season and Christmas are won on stock and catalogue prepared months earlier, not on discounts invented in the week.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft frs-page">
        <div className="container">
          <div className="frs-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Fressnapf growth process</h2>
            <p className="lead">Six steps, with the route to shelf and the feed file deliberately first. Beautiful listings for a category that is closed to partners help nobody.</p>
          </div>
          <div className="frs-steps-grid">
            {steps.map((st) => (
              <article className="frs-step-card" key={st.num}>
                <p className="frs-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="frs-closing">Promoting an undocumented recipe harder only invites questions faster. The feed file and the route to shelf come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section frs-page">
        <div className="container">
          <div className="frs-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Fressnapf services by business goal</h2>
            <p className="lead">Start from the outcome: a first listing, a defended staple, or a subscription base that reorders without being chased.</p>
          </div>
          <div className="frs-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`frs-compare-row${i % 2 === 1 ? " frs-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft frs-page">
        <div className="container">
          <div className="frs-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Fressnapf</h2>
            <p className="lead">Eight reasons you can check. Ask us how we would handle a recipe change and a split sack, not just a launch.</p>
          </div>
          <div className="frs-why-grid">
            {whyUs.map((w) => (
              <article className="frs-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section frs-page">
        <div className="container">
          <div className="frs-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Fressnapf results &amp; case studies</h2>
            <p className="lead">Three illustrative engagement patterns for pet food, litter and accessories in Germany and Europe — directional outcomes only, never guaranteed results or guaranteed listing. Full write-ups on the case studies page.</p>
          </div>
          <div className="frs-case-grid">
            {cases.map((c) => (
              <article className="frs-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="frs-case-sub">{c.sub}</p>
                <Image className="frs-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="frs-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="frs-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="frs-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="frs-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="frs-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="frs-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="frs-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row frs-case-btns">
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
      <section className="section frs-page">
        <div className="container">
          <div className="frs-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Fressnapf FAQs</h2>
            <p className="lead">Eight questions pet brands ask before approaching a specialist retailer. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section frs-page final-cta-blue frs-cta">
        <div className="container">
          <h2>Find out whether your pet brand earns the shelf</h2>
          <p className="lead">Book a Fressnapf audit. We will review the realistic route for your category, feed documentation, pack and price-per-kilo architecture, heavy delivery and repeat economics, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row frs-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Fressnapf audit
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

import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Palmstreet Seller Management | Live Plant & Collectibles Selling",
  description: "Palmstreet seller management: seller approval, live shows for plants, crystals and collectibles, exact-plant listings, weather-safe shipping of live plants, community trust and repeat buyers.",
  alternates: { canonical: "https://dazzlecommerce.com/palmstreet-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/palmstreet-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Palmstreet Seller Management | Live Plant & Collectibles Selling",
    description: "Palmstreet seller management: seller approval, live shows for plants, crystals and collectibles, exact-plant listings, weather-safe shipping of live plants, community trust and repeat buyers.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Palmstreet Seller Management | Live Plant & Collectibles Selling",
    description: "Palmstreet seller management: seller approval, live shows for plants, crystals and collectibles, exact-plant listings, weather-safe shipping of live plants, community trust and repeat buyers.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Can anyone start selling on Palmstreet?",
    "a": "No. Sellers generally apply and are approved, and categories and live-selling privileges can be gated. We prepare the application, identity and shop evidence properly, but approval is Palmstreet's decision and never something we can guarantee."
  },
  {
    "q": "Is Palmstreet only for plants?",
    "a": "Plants are its heartland, but the community also buys crystals, pottery, ceramics, art, crafts and other hobby collectibles. The common thread is enthusiasts buying specific, often one-of-a-kind pieces from sellers they come to know."
  },
  {
    "q": "Do we have to sell live?",
    "a": "Listings matter, but live shows are where much of the discovery and loyalty happens. A seller who never goes live is usually leaving the main stage empty; we build a show rhythm your team can actually sustain."
  },
  {
    "q": "How do fees generally work?",
    "a": "Expect a marketplace commission and payment processing on sales, with terms that can vary and change. We model fees, packaging, heat packs, carrier cost and losses before pricing, and check current terms rather than quoting old numbers."
  },
  {
    "q": "What is hardest about shipping live plants?",
    "a": "Weather at both ends, time in a dark box, and packaging that protects roots and leaves without crushing them. Heat and cold holds, insulation, secure potting or bare-root decisions and honest dispatch days prevent most damage."
  },
  {
    "q": "Can we sell plants across state or national borders?",
    "a": "Carefully. Plant pests, soil, invasive-species rules, nursery licensing and import permits can all apply, and some plants simply must not travel. We flag the questions; you need proper regulatory advice for your stock."
  },
  {
    "q": "Should buyers get the exact plant pictured?",
    "a": "Wherever the listing implies it, yes. Collectors pay for that variegation, that node and that root system. If stock is grower's choice, say so plainly and show a representative range."
  },
  {
    "q": "Can you run our shows for us?",
    "a": "We can plan line-ups, pricing, run sheets, listings, promotion and post-show follow-up, and coach hosts. The face collectors trust should usually be yours, and we will say so rather than rent you a stranger."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-video",
    "value": "Live shows",
    "label": "The main stage"
  },
  {
    "icon": "fa-solid fa-leaf",
    "value": "Exact plant",
    "label": "That node, that leaf"
  },
  {
    "icon": "fa-solid fa-temperature-half",
    "value": "Weather-gated",
    "label": "Heat and cold holds"
  },
  {
    "icon": "fa-solid fa-users",
    "value": "Community",
    "label": "Collectors return weekly"
  }
];

const heroChecks = [
  "Seller approval first: application, category fit and shop evidence prepared properly, with no promise of acceptance we do not control",
  "Exact-plant listings and live line-ups — variegation, nodes, roots, pot size and flaws shown, because collectors buy the individual specimen",
  "Live-plant shipping treated as biology, not parcels: weather holds, insulation, dispatch days and arrival care that keep a plant alive and a review kind"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "Applying with a vague shop",
    "body": "No clear category, stock evidence or selling plan, then surprise when approval stalls."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "Listings with no live presence",
    "body": "Static plants waiting politely while competitors sell in shows collectors actually attend."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Grower's choice sold as exact",
    "body": "The photographed variegation was never the plant in the box."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Roots and nodes never shown",
    "body": "Collectors asked to pay specimen money for a leaf and a hope."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Shipping into a freeze or heatwave",
    "body": "A healthy plant dispatched on Friday into weather no heat pack can fix."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Auction prices with no floor",
    "body": "Rare stock given away in a quiet room because reserves were never thought through."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Shows with no run sheet",
    "body": "Forty plants, no order, no prices ready, energy gone by item twelve."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Damage claims handled defensively",
    "body": "A melted leaf becomes an argument instead of a policy stated in advance."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Chat ignored between shows",
    "body": "Questions about care and arrivals left until the buyer asks the community instead."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Pests shipped with the plant",
    "body": "No quarantine or inspection routine, and one infested order tells the whole hobby."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "Restricted plants listed anyway",
    "body": "Invasive, protected or permit-only stock treated as ordinary inventory."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "No reason to come back",
    "body": "Every show a first date: no series, no previews, no collector memory."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Palmstreet Seller Approval & Account Management",
    "body": "Application, category positioning, shop policies and the operating rhythm once Palmstreet approves you.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Exact-Plant & Collectible Listings",
    "body": "Species and cultivar names, pot size, nodes, roots, variegation, flaws and care notes for plants, crystals, pottery and hobby pieces."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Palmstreet Search & Discovery",
    "body": "Botanical names, common names, cultivar spellings and collector vocabulary buyers genuinely search.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Live Show Planning & Promotion",
    "body": "Show calendars, previews, line-up order and promotion inside platform rules, measured on sell-through.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Seasonal Growing & Shipping Calendar",
    "body": "Spring growth, summer heat holds, autumn repotting, winter shipping limits and gift seasons planned around living stock."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Specimen Photography & Video",
    "body": "The actual plant in daylight, roots and new growth included, plus show lighting that keeps colour honest.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Pricing, Auctions & Show Conversion",
    "body": "Fixed price versus auction, floors, bundles and pacing that turn viewers into collectors.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Channel Choice",
    "body": "Sell-through per show, loss and refund rates, and an honest split with Etsy, your store and in-person sales.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Cultivar demand, price history and how fast comparable specimens move",
      "Collector vocabulary: botanical, common and trade names, plus misspellings",
      "Rules mapping: approval, restricted plants, licensing, soil and shipping limits"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Species, cultivar, pot size and exact-plant status up front",
      "Variegation, nodes, roots, new growth and flaws described honestly",
      "Light, water and acclimation notes a new owner can follow",
      "Weather-hold, dispatch and live-arrival policy before purchase"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Stock Structure",
    "items": [
      "One-of-a-kind specimens listed singly, plugs and starters batched",
      "Live-show stock separated from always-on listings",
      "Quarantine and inspection status tracked per batch",
      "Sold specimens closed immediately, never relisted by accident"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Views, saves, show bids and sales tracked per cultivar",
      "Prices adjusted on evidence, not on one quiet evening",
      "Repeated care questions fed back into listings",
      "Damage and refund causes reviewed after every shipping week"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Account management — approval file, policies and category rules",
    "Listing and show line-up preparation each week",
    "Pricing with fees, packaging, heat packs and losses included"
  ],
  [
    "Collector messages answered with real care knowledge",
    "Weather checks at both ends before every dispatch",
    "Packing standards for roots, leaves, crystals and ceramics"
  ],
  [
    "Show promotion and preview content on schedule",
    "Reporting on sell-through, losses and repeat buyers",
    "Exceptions — damage, pests, delays — escalated weekly"
  ]
];

const organicLists: string[][] = [
  [
    "Botanical and common names, cultivar in quotes where collectors expect it",
    "Variegation type, pot size and maturity in the title",
    "Category and attribute completeness"
  ],
  [
    "First photograph showing the actual specimen honestly",
    "Show titles that name the draw, not just 'live sale'",
    "Consistent show times collectors can plan around"
  ],
  [
    "Competitor shows and prices tracked by cultivar",
    "Seasonal terms added before spring demand",
    "No keyword stuffing, fake rarity or mislabelled hybrids"
  ]
];

const paidLists: string[][] = [
  [
    "Promotion reserved for shows with stock worth travelling for",
    "Previews timed to when collectors are actually browsing",
    "Featured options tested by category where offered"
  ],
  [
    "Campaigns around spring growth, repotting season, collector drops and gifting",
    "Budget set after the line-up, never before it",
    "Creative refreshed with the real specimens on offer"
  ],
  [
    "Fees, packaging, carrier and loss rates in the margin model",
    "Spend split between Palmstreet, social previews and your store",
    "Measured on sold specimens and repeat buyers, not viewers"
  ]
];

const healthLists: string[][] = [
  [
    "Flagged listings and restricted-plant risks monitored",
    "Pest, damage and dead-on-arrival cases logged by cause",
    "Reply speed and show attendance tracked"
  ],
  [
    "Refunds and replacements handled to a stated live-arrival policy",
    "Quarantine and inspection before stock is listed",
    "Weather holds communicated before buyers have to ask"
  ],
  [
    "Compliance: nursery licensing, plant movement, soil and invasive-species rules checked for your stock",
    "Tax and consumer obligations kept current",
    "Operational reporting with an exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/ind-ind-home.webp",
    "alt": "A calm living room with a sofa, rug and large windows",
    "title": "Plants at home"
  },
  {
    "img": "/images/etsy-hero.webp",
    "alt": "Hands shaping clay on a pottery wheel in a maker workshop",
    "title": "Handmade pottery"
  },
  {
    "img": "/images/etsy-tile-detail.webp",
    "alt": "Hands shaping a clay pot on a pottery wheel",
    "title": "Ceramics in process"
  },
  {
    "img": "/images/jwl-hero.webp",
    "alt": "A jewellery display case filled with rings and necklaces",
    "title": "Crystals & jewellery"
  },
  {
    "img": "/images/etsy-tile-scale.webp",
    "alt": "A yellow tape measure extended on a white background",
    "title": "Scale & size"
  },
  {
    "img": "/images/tiktok-tile-live.webp",
    "alt": "A camera recording a live studio session",
    "title": "Live show set"
  },
  {
    "img": "/images/fsh-returns.webp",
    "alt": "Folded clothing packed into a box ready for delivery or return",
    "title": "Careful packing"
  },
  {
    "img": "/images/etsy-case-harvest.webp",
    "alt": "Hands opening a black presentation box on woven fabric",
    "title": "Unboxing moment"
  }
];

const creativeLists: string[][] = [
  [
    "The actual specimen in daylight, every leaf that matters",
    "Roots, nodes, new growth and flaws photographed close",
    "Pot size and scale shown against something known",
    "Colour kept honest — no saturated variegation"
  ],
  [
    "Short turns on camera for live shows, roots included",
    "Crystal and ceramic pieces shot for inclusions and glaze",
    "Packing and arrival-care clips that reduce anxiety",
    "No stock photos passed off as the plant for sale"
  ]
];

const journeyLabels = [
  "Show preview",
  "Live specimen",
  "Bid or buy",
  "Alive on arrival"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Prices set against comparable specimens, fees and losses included",
      "Auction floors decided before the room fills",
      "Starter plants that recruit, specimens that earn"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Exact plant, roots and flaws visible",
      "Cultivar and care detail up front",
      "Show order that builds rather than exhausts"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Live-arrival and weather-hold policy stated plainly",
      "Pest inspection and quarantine taken seriously",
      "Mislabelled stock corrected, never defended"
    ]
  },
  {
    "title": "Follow-through",
    "items": [
      "Dispatch and weather messages before buyers worry",
      "Arrival care in the box and in chat",
      "Collectors remembered at the next show"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "Approval & stock",
  "Listings ready",
  "Show season",
  "Peak",
  "Post-peak"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Growing Calendar",
    "items": [
      "Spring growth and repotting, summer heat, autumn settling, winter shipping limits and gifting",
      "Stock propagated and photographed before demand arrives",
      "Packing and heat-pack capacity planned for peak"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Pricing Mechanics",
    "items": [
      "Fixed price for known value, auction where collectors compete",
      "Floors and bundle logic by cultivar",
      "Discounts that do not train buyers to wait"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Community Traffic",
    "items": [
      "Previews, series and consistent show times",
      "Collector drops announced with real line-ups",
      "No fake scarcity on plants you have forty of"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Peak",
    "items": [
      "Net proceeds after fees, packaging, losses and time",
      "Sell-through by cultivar and show slot",
      "Propagation decisions fed by what actually sold"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Approval fit, stock, shipping biology, fees and rules. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Cultivar prices and show demand, plus a margin model with losses and packaging in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month growing and show calendar, with channel choice decided per line."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Exact-plant listings, photography and shipping standards fixed before promotion."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Consistent shows, previews and collector drops inside platform rules."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Damage, pests and sell-through monitored weekly, then more shows or categories where the model works."
  }
];

const fitRows = [
  {
    "goal": "Get approved to sell",
    "fit": "Approval review first: category fit, stock evidence and shop policies prepared properly — Palmstreet decides, and we never promise acceptance."
  },
  {
    "goal": "Make live shows pay",
    "fit": "Line-ups, floors, pacing and previews built around collectors, not hope."
  },
  {
    "goal": "Stop dead-on-arrival claims",
    "fit": "Weather holds, insulation, dispatch days and a clear live-arrival policy."
  },
  {
    "goal": "Price rare stock properly",
    "fit": "Evidence from comparable specimens and show results, not one auction."
  },
  {
    "goal": "Win spring",
    "fit": "Propagation, photography and shows ready before growth season demand."
  },
  {
    "goal": "Protect your reputation",
    "fit": "Pest discipline, honest labels and damage handled to policy."
  },
  {
    "goal": "Stay lawful with living stock",
    "fit": "Licensing, plant movement, soil and restricted-species questions flagged early."
  },
  {
    "goal": "Choose the right channel",
    "fit": "Palmstreet for community and live, your store and other marketplaces where they fit better."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-basket-shopping",
    "title": "Live-First Thinking",
    "body": "We run Palmstreet as a live-selling community, not a static catalogue."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About Approval",
    "body": "Seller approval and category access are Palmstreet's call; we say so first."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Specimen Discipline",
    "body": "Exact plant, roots and flaws treated as the product, not admin."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "We Protect Standing",
    "body": "Damage, pests, refunds and flagged listings monitored weekly."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Calendar Discipline",
    "body": "Growing and shipping seasons planned while stock can still be propagated."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "Sell-through and repeat collectors drive decisions, not viewer counts."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Net proceeds after fees, packaging and losses — less flattering, more useful."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "Palmstreet, Etsy, your store and in-person sales, each used for what it is good at."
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
    "name": "Aroid grower",
    "sub": "Palmstreet — live plant shows",
    "img": "/images/uk-ind-home.webp",
    "alt": "Bright living room with a grey sofa, shelving and garden views",
    "gallery": "Exact plants, live",
    "challenge": "Beautiful variegated stock selling slowly from static listings alone.",
    "services": "Approval file, show rhythm and exact-plant listings.",
    "strategy": "Weekly shows with roots on camera, floors set in advance and weather-gated dispatch.",
    "result": "Stronger sell-through and collectors who return for the next drop.",
    "metrics": [
      {
        "value": "Higher",
        "label": "Sell-through"
      },
      {
        "value": "Fewer",
        "label": "Damage claims"
      },
      {
        "value": "Repeat",
        "label": "Collectors"
      }
    ]
  },
  {
    "name": "Pottery studio",
    "sub": "Palmstreet — ceramics & planters",
    "img": "/images/etsy-tile-process.webp",
    "alt": "Hands shaping a clay pot on a pottery wheel",
    "gallery": "Made for collectors",
    "challenge": "Planters listed like homeware to an audience that buys for specific plants.",
    "services": "Category positioning, sizing detail and show pairings.",
    "strategy": "Drainage, diameter and glaze shown honestly; pots sold alongside the plants they suit.",
    "result": "Better basket fit and fewer size surprises.",
    "metrics": [
      {
        "value": "Better",
        "label": "Basket fit"
      },
      {
        "value": "Fewer",
        "label": "Returns"
      },
      {
        "value": "Clearer",
        "label": "Sizing"
      }
    ]
  },
  {
    "name": "Crystal seller",
    "sub": "Palmstreet — crystals & collectibles",
    "img": "/images/jwl-insight-seo.webp",
    "alt": "An assortment of jewellery laid out on a table",
    "gallery": "One of a kind, honestly",
    "challenge": "Unique pieces photographed so generically buyers could not tell them apart.",
    "services": "Specimen photography, pricing and show order.",
    "strategy": "Inclusions, weight and scale per piece, auctions only where collectors compete.",
    "result": "More confident bidding and less post-sale disappointment.",
    "metrics": [
      {
        "value": "Clearer",
        "label": "Specimens"
      },
      {
        "value": "Fewer",
        "label": "Disputes"
      },
      {
        "value": "Steadier",
        "label": "Show sales"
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
    <div className="plm-card-head">
      <span className="plm-tile plm-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="plm-list-card">
      <div className="plm-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function PalmstreetSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero plm-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Palmstreet Seller Management</Pill>
              <h1>Palmstreet Seller Management for Live Plants &amp; Collectibles</h1>
              <p className="lead">Palmstreet is where plant people already are: collectors watching a grower turn a variegated monstera to the light, checking the roots, asking about the next node, then bidding before someone in the chat does. Crystals, pottery and hobby pieces sell the same way — specific objects, known sellers, live trust. There is no anonymous basket doing this for you. Approval, the show, the exact specimen and a plant that arrives alive are the whole funnel. We manage Palmstreet as a live community, not a catalogue with leaves.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row plm-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Palmstreet audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="plm-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/fur-insight-retention.webp"
                  alt="An orange sectional sofa in a living room with botanical wallpaper"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="plm-hero-stats">
                {heroStats.map((s) => (
                  <div className="plm-hero-stat" key={s.label}>
                    <span className="plm-hero-stat-icon">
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
      <section className="section plm-page">
        <div className="container">
          <div className="plm-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Palmstreet seller challenges we solve</h2>
            <p className="lead">Most stalled sellers here have a trust or biology problem dressed up as a marketing one. Collectors will forgive a plain backdrop; they will not forgive a mislabelled cultivar, hidden root rot or a plant cooked in transit.</p>
          </div>
          <div className="plm-prob-grid">
            {problems.map((pr) => (
              <article className="plm-prob-card" key={pr.title}>
                <span className="plm-tile plm-tile-orange plm-tile-lg">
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
      <section className="section section-soft plm-page">
        <div className="container">
          <div className="plm-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Palmstreet services</h2>
            <p className="lead">Eight services in the order this channel judges you: approval and rules, honest specimen listings, then shows, shipping discipline and community.</p>
          </div>
          <div className="plm-services-grid">
            {services.map((sv) => (
              <article className="plm-service-card" key={sv.num}>
                <p className="plm-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="plm-closing">Selling through Etsy and your own store too? See <Link href="/platforms/">all platforms we support</Link> for the wider picture.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft plm-page">
        <div className="container">
          <div className="plm-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Live-selling account management</h2>
            <p className="lead">Daily operations for live selling — line-ups ready, weather checked at both ends, collectors answered by someone who knows what a node is.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="plm-closing">The same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, with a live-shipping gate in front of it.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section plm-page">
        <div className="container">
          <div className="plm-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Listings, specimens &amp; condition optimization</h2>
            <p className="lead">Species, cultivar, roots, variegation, flaws and shipping terms are the listing. With living, one-of-a-kind stock, missing detail is not a conversion leak; it is the refund, scheduled.</p>
          </div>
          <div className="plm-ops-grid">
            {catalogCards.map((c) => (
              <article className="plm-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="plm-closing">On many listings we review, the roots and flaws live only in the grower's head. Putting them on camera is safer and better converting.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft plm-page">
        <div className="container">
          <div className="plm-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Palmstreet search &amp; show discovery</h2>
            <p className="lead">Discovery is collector vocabulary, categories and the live schedule. Names must match how hobbyists actually search, botanical and common alike.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="plm-closing">Community search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  plm-page">
        <div className="container">
          <div className="plm-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Palmstreet promotion &amp; paid visibility</h2>
            <p className="lead">Paid visibility here supports shows and drops; it is not a media plan. A good line-up at a consistent time usually beats spend.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="plm-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page; here, the line-up is the media.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft plm-page">
        <div className="container">
          <div className="plm-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Specimen photography &amp; creative</h2>
            <p className="lead">Photographs must show the actual specimen, flaws included. Eight asset types below — illustrative pool photography, not platform screenshots — in the order they usually matter.</p>
          </div>
          <div className="plm-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="plm-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="plm-bullets-card">
            <div className="plm-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="plm-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section plm-page plm-navy">
        <div className="container">
          <div className="plm-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion from viewer to collector</h2>
            <p className="lead">You do not control the weather or the room, so conversion is upstream: the right specimens, honest floors, complete detail and a host collectors trust.</p>
          </div>
          <div className="plm-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="plm-journey-item">
                <h4 className="plm-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right plm-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="plm-conv-grid">
            {conversionCards.map((c) => (
              <article className="plm-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list plm-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="plm-closing plm-closing-navy">A plant that arrives alive and exactly as shown earns the next ten orders. Honest specimens and weather discipline quietly out-earn promotion.</p>
        </div>
      </section>

      {/* 10. Trust and Safety */}
      <section className="section  plm-page">
        <div className="container">
          <div className="plm-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Trust &amp; Safety
            </Pill>
            <h2>Operations, live arrival &amp; seller performance</h2>
            <p className="lead">The monitoring layer. Pests, damage, flagged listings and refunds affect proceeds far more than viewer counts.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section plm-page">
        <div className="container">
          <div className="plm-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Seasons, drops &amp; show peaks</h2>
            <p className="lead">The calendar runs on spring growth, repotting, summer heat holds, winter shipping limits and gifting — planned with stock propagated and packing capacity ready.</p>
          </div>
          <div className="plm-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="plm-timeline-item">
                <h4 className="plm-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right plm-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="plm-ops-grid">
            {campaignCards.map((c) => (
              <article className="plm-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="plm-closing">Spring peaks are won on propagation and photography weeks earlier, not on shows improvised during the rush.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft plm-page">
        <div className="container">
          <div className="plm-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Palmstreet growth process</h2>
            <p className="lead">Six steps, with approval and shipping biology deliberately first. Promoting a show for plants you cannot ship alive is money spent in the wrong order.</p>
          </div>
          <div className="plm-steps-grid">
            {steps.map((st) => (
              <article className="plm-step-card" key={st.num}>
                <p className="plm-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="plm-closing">Promoting a vague listing or an unshippable plant only gets it refunded faster. Approval and biology come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section plm-page">
        <div className="container">
          <div className="plm-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Palmstreet services by business goal</h2>
            <p className="lead">Start from the outcome: approval, shows that pay, or plants that arrive alive.</p>
          </div>
          <div className="plm-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`plm-compare-row${i % 2 === 1 ? " plm-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft plm-page">
        <div className="container">
          <div className="plm-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Palmstreet</h2>
            <p className="lead">Eight reasons you can check. Ask us what we would refuse to ship in January, and why — that answer tells you more than a portfolio.</p>
          </div>
          <div className="plm-why-grid">
            {whyUs.map((w) => (
              <article className="plm-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section plm-page">
        <div className="container">
          <div className="plm-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Palmstreet results &amp; case studies</h2>
            <p className="lead">Three illustrative engagement patterns for plants, crystals, pottery and hobby collectibles — directional outcomes only, never guaranteed approval, prices or sales. Full write-ups on the case studies page.</p>
          </div>
          <div className="plm-case-grid">
            {cases.map((c) => (
              <article className="plm-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="plm-case-sub">{c.sub}</p>
                <Image className="plm-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="plm-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="plm-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="plm-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="plm-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="plm-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="plm-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="plm-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row plm-case-btns">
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
      <section className="section plm-page">
        <div className="container">
          <div className="plm-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Palmstreet FAQs</h2>
            <p className="lead">Eight questions that come up in most Palmstreet conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section plm-page final-cta-blue plm-cta">
        <div className="container">
          <h2>Sell living stock where collectors already gather</h2>
          <p className="lead">Book a Palmstreet audit. We will review approval fit, stock, listings, show rhythm, pricing, fees and live-plant shipping, and tell you which lines belong here, which belong in your own store and which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row plm-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Palmstreet audit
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

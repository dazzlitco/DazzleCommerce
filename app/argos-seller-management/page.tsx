import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Argos Seller Management Agency | UK Retail & Marketplace Growth",
  description: "Argos seller management: how UK brands sell on Argos — curated onboarding, click-and-collect readiness, catalogue, Nectar-era promotions and peak trading.",
  alternates: { canonical: "https://dazzlecommerce.com/argos-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/argos-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Argos Seller Management Agency | UK Retail & Marketplace Growth",
    description: "Argos seller management: how UK brands sell on Argos — curated onboarding, click-and-collect readiness, catalogue, Nectar-era promotions and peak trading.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Argos Seller Management Agency | UK Retail & Marketplace Growth",
    description: "Argos seller management: how UK brands sell on Argos — curated onboarding, click-and-collect readiness, catalogue, Nectar-era promotions and peak trading.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "How to sell on Argos as a third-party brand?",
    "a": "There is no open self-service door comparable to Amazon. Routes are curated supplier and, where offered, marketplace-style arrangements, and Argos decides on range fit, category need and service capability. We prepare the range case, data and compliance file, but acceptance and timing sit with Argos."
  },
  {
    "q": "What are Argos seller fees and trading terms?",
    "a": "They depend on the route and the agreement: supplier terms, any commission or marketplace charges, delivery, returns and promotional contributions all vary by category. We do not quote invented rates; we model your net margin on the actual terms offered before stock is committed."
  },
  {
    "q": "Who is eligible to sell on Argos?",
    "a": "Generally established brands and suppliers whose products fit the range, meet UK safety and labelling rules, and can service collection and delivery standards reliably. A UK trading presence and dependable supply usually make the conversation far easier."
  },
  {
    "q": "Does selling on Argos mean stocking Sainsbury’s stores?",
    "a": "Not necessarily. Argos collection points sit inside many Sainsbury’s supermarkets, but how your stock is held and moved depends on the model agreed. We clarify that operationally before pricing anything."
  },
  {
    "q": "Why do Argos listings live or die on specifications?",
    "a": "Because shoppers compare structured tables under time pressure and cannot inspect the product first. Missing dimensions, capacity or compatibility lose the sale or create a counter return."
  },
  {
    "q": "How important are Nectar and own brands like Tu and Habitat?",
    "a": "Very. Nectar shapes loyalty and offer behaviour across Sainsbury’s and Argos, while Tu, Habitat, Bush and Chad Valley set the price and presentation bar your range is judged against."
  },
  {
    "q": "What compliance should a UK brand have ready for Argos?",
    "a": "Product safety evidence, correct UK labelling, energy information where relevant, and category documents for electricals, toys and similar lines — assembled before onboarding, not during it."
  },
  {
    "q": "Can Argos sit alongside eBay and our own UK store?",
    "a": "Yes, and usually should. One stock pool can serve all three if pricing, events and availability are planned together so channels do not undercut each other."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-store",
    "value": "Curated",
    "label": "Range acceptance"
  },
  {
    "icon": "fa-solid fa-bolt",
    "value": "Same-day",
    "label": "Click and collect"
  },
  {
    "icon": "fa-solid fa-chart-line",
    "value": "Nectar",
    "label": "Loyal UK shoppers"
  },
  {
    "icon": "fa-solid fa-star",
    "value": "Peak-ready",
    "label": "Toys to garden"
  }
];

const heroChecks = [
  "A buyer-style range case: what your products displace beside Tu, Habitat, Bush and the national brands already listed",
  "Collection economics modelled honestly — store availability, home delivery, returns at the counter and January markdown risk",
  "UK compliance file ready before anyone asks: product safety, labelling, energy information and category evidence"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "Approaching Argos like Amazon",
    "body": "Sending a full catalogue and expecting self-service signup, when a buyer wants a tight, justified range."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "No answer to “why you?”",
    "body": "Own brands and incumbents already cover the price points, and the pitch never says what changes."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Collection stock in the wrong places",
    "body": "Listed nationally, unavailable locally, so the shopper who needed it today buys a rival."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Specifications with holes in them",
    "body": "Wattage, dimensions, compatibility or age guidance missing from the comparison table."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Tu and Habitat set the visual bar",
    "body": "Supplier packshots looking tired beside Sainsbury’s-group own-brand photography."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Returns at the counter",
    "body": "Size, colour and “not as described” returns that better data would have prevented."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Weather peaks missed",
    "body": "Fans, heaters, paddling pools and garden lines arriving after the British weather moved on."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Christmas toys planned in October",
    "body": "Toy and gift ranges need stock and content decisions far earlier than most brands expect."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "January markdown shock",
    "body": "Seasonal stock with no clearance plan, discovered when the sales event is already running."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Nectar shoppers ignored",
    "body": "Pricing and offers planned without the loyalty behaviour Argos and Sainsbury’s share."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "Compliance evidence scattered",
    "body": "Test reports, UK labelling and safety documents hunted down mid-onboarding."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "One hero line, no ladder",
    "body": "A single price point with no good-better-best structure for the grid to sell against."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Argos Range & Onboarding Case",
    "body": "Buyer-ready range rationale, price architecture and the compliance file behind it.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Argos Catalogue & Product Data",
    "body": "Structured specifications, attributes and comparison-table completeness for every line."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Argos Search Visibility",
    "body": "Product terms, category placement and filters matched to hurried UK shoppers.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Deal Events & Nectar-Aware Promotion",
    "body": "Event offers modelled after returns and markdown, not on headline discount.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Seasonal & Weather Peak Planning",
    "body": "Toys, garden, student, Black Friday and January stock triggers agreed in advance."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Retail Photography & Scale Graphics",
    "body": "Imagery that answers size, finish and in-the-box questions before collection.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Availability & Conversion Work",
    "body": "Local stock, ladder pricing and accessory attachment for click-and-collect baskets.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Supplier Reporting & UK Expansion",
    "body": "Sell-through, returns reasons and a sensible route into adjacent UK channels.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Range Architecture",
    "items": [
      "Good-better-best ladder against own brands and incumbents",
      "Price points Argos shoppers already accept",
      "Lines cut before a buyer cuts them for you"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Structured Product Data",
    "items": [
      "Dimensions, weight, capacity and power in the right fields",
      "Compatibility, age guidance and safety warnings stated",
      "What is in the box, and what is sold separately",
      "Energy and labelling information where the category requires it"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Grids and Filters",
    "items": [
      "Variants grouped by size, colour and capacity as shoppers filter",
      "Category placement inside Argos range architecture",
      "Titles leading with product and key specification",
      "Seasonal lines separated from the core range"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Keeping Data Honest",
    "items": [
      "Returns reasons traced back to the field that misled people",
      "Specification changes updated when factories change them",
      "Slow lines re-presented or marked down deliberately",
      "A documented refresh cycle, not annual panic"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Availability checked where shoppers actually collect",
    "Range and price changes prepared for buyer conversations",
    "Competitor and own-brand price movement watched weekly"
  ],
  [
    "Counter returns and complaints reviewed by root cause",
    "Delivery and collection promise failures escalated early",
    "Customer questions answered in plain UK English"
  ],
  [
    "Event stock and content locked ahead of each peak",
    "Reporting on sell-through, returns and net margin",
    "Fixes queued by revenue at risk, not by noise"
  ]
];

const organicLists: string[][] = [
  [
    "Titles written for “air fryer 5 litre”, not internal model codes",
    "Every filterable attribute completed, because filters are search",
    "Category terms matched to Argos navigation"
  ],
  [
    "Local availability treated as a ranking input you can influence",
    "Ratings protected, since hurried shoppers sort by them",
    "Imagery that reads clearly at grid thumbnail size"
  ],
  [
    "Seasonal terms refreshed before garden, student and toy peaks",
    "Price ladder kept legible against Bush, Habitat and national brands",
    "Discontinued lines tidied so they stop wasting clicks"
  ]
];

const paidLists: string[][] = [
  [
    "Deal offers built from margin and stock, not from a discount target",
    "Sponsored visibility used only where eligible and proven",
    "Bundles that attach cases, cables, filters and care plans"
  ],
  [
    "Black Friday and Christmas activity separated from everyday trading",
    "Nectar-linked moments planned with Sainsbury’s traffic in mind",
    "New lines launched outside the noisiest event weeks where possible"
  ],
  [
    "Markdown depth tested against January clearance risk",
    "Argos spend weighed against eBay and your own store",
    "Every event judged on net margin after returns"
  ]
];

const healthLists: string[][] = [
  [
    "Ratings and review themes read weekly, not just counted",
    "Listing rejections and data flags cleared quickly",
    "Collection and delivery performance tracked by line"
  ],
  [
    "Returns coded by cause: size, fault, description, change of mind",
    "Stock age watched before January makes it urgent",
    "Own-brand and rival price changes logged"
  ],
  [
    "Safety, labelling and energy information kept current",
    "Weather and event calendar on the same page as stock",
    "One exception list each week, with owners"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/elc-acquisition.webp",
    "alt": "A shopper browsing electronics in a brightly lit store",
    "title": "Electronics retail presentation"
  },
  {
    "img": "/images/elc-specification.webp",
    "alt": "A laptop, mouse and phone laid out on a desk for comparison",
    "title": "Specification comparison"
  },
  {
    "img": "/images/fur-merchandising.webp",
    "alt": "A styled living room with a white sofa and armchairs",
    "title": "Home & furniture imagery"
  },
  {
    "img": "/images/case-kitchenary.webp",
    "alt": "Red cookware on a hob in a bright kitchen",
    "title": "Kitchen & appliances"
  },
  {
    "img": "/images/uk-ind-electronics.webp",
    "alt": "Headphones and round speakers arranged on slatted wooden shelving",
    "title": "Tech category edit"
  },
  {
    "img": "/images/uk-ind-home.webp",
    "alt": "Bright living room with a grey sofa, shelving and garden views",
    "title": "Home lifestyle imagery"
  },
  {
    "img": "/images/uk-journey-deliver.webp",
    "alt": "A courier handing a parcel to a customer beside a delivery van",
    "title": "Fast home delivery"
  },
  {
    "img": "/images/lon-channel-store.webp",
    "alt": "A seller packing online orders among stacked boxes",
    "title": "UK retail operations"
  }
];

const creativeLists: string[][] = [
  [
    "Hero images that survive a small Argos grid thumbnail",
    "Scale graphics for furniture, appliances and luggage",
    "Connections, controls and in-the-box shots for tech",
    "Room sets that hold their own beside Habitat"
  ],
  [
    "Colour accuracy across Tu-adjacent clothing and home lines",
    "Christmas, garden and student campaign versions",
    "Short feature clips where a mechanism needs showing",
    "Packaging shots when giftability matters"
  ]
];

const journeyLabels = [
  "Need it today",
  "Check local stock",
  "Compare specifications",
  "Collect in store"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "The Ladder",
    "items": [
      "A clear step up and step down in price",
      "Own-brand comparison answered, not avoided",
      "Offers that do not collapse the ladder"
    ]
  },
  {
    "title": "The Minute Test",
    "items": [
      "Right model confirmed from title and key specs",
      "Dimensions visible without hunting",
      "Collection availability obvious"
    ]
  },
  {
    "title": "Trust at the Counter",
    "items": [
      "Ratings earned by accurate descriptions",
      "Returns process shoppers already understand",
      "Warranty and care terms stated plainly"
    ]
  },
  {
    "title": "Coming Back",
    "items": [
      "Consumables and accessories easy to reorder",
      "Seasonal ranges worth a return visit",
      "Nectar habits reinforcing the next purchase"
    ]
  }
];

const campaignTimeline = [
  "Range agreed",
  "Data & compliance",
  "Stock positioned",
  "Seasonal launch",
  "Event peak",
  "Clearance"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "A Very British Calendar",
    "items": [
      "Garden and outdoor from the first warm spell",
      "Student and back-to-school in late summer",
      "Toys, gifts and tech into Christmas"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Event Mechanics",
    "items": [
      "Black Friday offers with stock behind them",
      "January clearance planned in autumn",
      "Price integrity across your other UK channels"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Weather Triggers",
    "items": [
      "Heatwave and cold-snap stock agreed in advance",
      "Content ready before the forecast turns",
      "Local availability checked when demand spikes"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "After the Peak",
    "items": [
      "Net margin once counter returns settle",
      "What sold at full price, and why",
      "Range lessons carried into the next buyer meeting"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Range Verdict",
    "body": "We assess fit against the current Argos shelf and tell you plainly if the case is weak."
  },
  {
    "num": "02",
    "title": "Evidence File",
    "body": "Compliance, product data, imagery and margin model assembled before approach."
  },
  {
    "num": "03",
    "title": "Buyer Case",
    "body": "A tight range, price ladder and seasonal plan presented the way Argos buys."
  },
  {
    "num": "04",
    "title": "Listing Build",
    "body": "Structured data, comparison tables and photography completed line by line."
  },
  {
    "num": "05",
    "title": "Trade the Peaks",
    "body": "Events, weather triggers and availability managed through the year."
  },
  {
    "num": "06",
    "title": "Review and Widen",
    "body": "Sell-through evidence used to argue for more space, or to cut lines honestly."
  }
];

const fitRows = [
  {
    "goal": "Get a range accepted",
    "fit": "Buyer-style case, price ladder and compliance evidence."
  },
  {
    "goal": "Fix counter returns",
    "fit": "Dimensions, scale graphics and honest in-the-box detail."
  },
  {
    "goal": "Be found by hurried shoppers",
    "fit": "Product terms, filters and local availability."
  },
  {
    "goal": "Stop living on deal events",
    "fit": "A ladder that sells at full price between promotions."
  },
  {
    "goal": "Win Christmas or garden",
    "fit": "Stock triggers and content agreed a season ahead."
  },
  {
    "goal": "Clear January stock calmly",
    "fit": "Markdown cadence planned before the sales begin."
  },
  {
    "goal": "Protect ratings",
    "fit": "Accurate data, availability and fast customer answers."
  },
  {
    "goal": "Add Argos to UK channels",
    "fit": "One stock pool across Argos, eBay and your store, prices kept coherent."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-store",
    "title": "We Think Like the Buyer",
    "body": "Ranges justified against own brands and incumbents, not presented in a vacuum."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About Curation",
    "body": "Argos decides who trades. We prepare the case and never promise acceptance."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Collection Economics",
    "body": "Local stock, counter returns and markdown risk in every margin model."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "Structured-Data Discipline",
    "body": "Comparison tables completed field by field, because Argos shoppers use them."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Weather-Aware Planning",
    "body": "British seasons planned with triggers, not hopeful dates."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Returns Read Properly",
    "body": "Every return code traced to the listing field that caused it."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Net-Margin Reporting",
    "body": "After fees, delivery, returns and clearance — the number that matters."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "UK Multi-Channel Sense",
    "body": "Argos, eBay and your own store priced so they stop undercutting each other."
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
    "name": "Illustrative: small-appliance brand",
    "sub": "Argos — kitchen electricals scenario",
    "img": "/images/elc-acquisition-2.webp",
    "alt": "Wireless headphones beside a closed laptop",
    "gallery": "Specification and scale rebuild",
    "challenge": "A capable air fryer whose capacity, dimensions and basket size were buried, beside own-brand lines that stated everything.",
    "services": "Product data, imagery and event planning.",
    "strategy": "Complete the comparison table, add scale and in-the-box graphics, and build a good-better-best ladder before Black Friday.",
    "result": "The intended direction: fewer “smaller than expected” returns and a listing that can be chosen in a minute.",
    "metrics": [
      {
        "value": "Fewer",
        "label": "Description returns"
      },
      {
        "value": "Clearer",
        "label": "Price ladder"
      },
      {
        "value": "Steadier",
        "label": "Full-price mix"
      }
    ]
  },
  {
    "name": "Illustrative: home and furniture range",
    "sub": "Argos — seasonal home scenario",
    "img": "/images/fur-acquisition.webp",
    "alt": "A furnished living room with artwork on the wall",
    "gallery": "Garden and student range edit",
    "challenge": "Garden lines arriving after the warm spell and student bedding never ready for September moves.",
    "services": "Range operations, stock triggers and campaigns.",
    "strategy": "Agree weather triggers, position stock regionally, and plan January clearance while autumn stock is ordered.",
    "result": "The intended direction: peaks met with stock in the right stores and less distressed clearance.",
    "metrics": [
      {
        "value": "Earlier",
        "label": "Peak readiness"
      },
      {
        "value": "Lower",
        "label": "Stock age"
      },
      {
        "value": "Calmer",
        "label": "January"
      }
    ]
  },
  {
    "name": "Illustrative: toy and gift supplier",
    "sub": "Argos — Christmas scenario",
    "img": "/images/uk-case-kitchenary.webp",
    "alt": "Red cookware on a hob in a bright kitchen with wooden shelves",
    "gallery": "Toy peak preparation",
    "challenge": "Giftable products with no age guidance in the data, thin imagery and hero lines unavailable locally in December.",
    "services": "Compliance evidence, creative and availability.",
    "strategy": "Safety and age information completed early, gift-led imagery, and local availability watched daily through peak.",
    "result": "The intended direction: a Christmas range parents can trust and actually collect.",
    "metrics": [
      {
        "value": "Complete",
        "label": "Safety data"
      },
      {
        "value": "Higher",
        "label": "Local availability"
      },
      {
        "value": "Stronger",
        "label": "Gift conversion"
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
    <div className="arg-card-head">
      <span className="arg-tile arg-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="arg-list-card">
      <div className="arg-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function ArgosSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero arg-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Argos Seller Management</Pill>
              <h1>Argos Seller Management for UK Retail Brands</h1>
              <p className="lead">Argos is not an open marketplace you simply sign up to. It is Sainsbury’s general-merchandise arm — catalogue heritage, collection counters inside Sainsbury’s supermarkets as well as standalone stores, same-day click and collect, Nectar in shoppers’ pockets, and own brands from Tu clothing to Habitat, Bush and Chad Valley already occupying the shelf. If you want to sell on Argos, your range has to justify displacing something. We build that case, then trade the listing at the speed Argos customers expect.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row arg-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book an Argos audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="arg-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/elc-hero.webp"
                  alt="A retail display of headphones, audio devices and a speaker"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="arg-hero-stats">
                {heroStats.map((s) => (
                  <div className="arg-hero-stat" key={s.label}>
                    <span className="arg-hero-stat-icon">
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
      <section className="section arg-page">
        <div className="container">
          <div className="arg-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Why Argos turns good UK brands away</h2>
            <p className="lead">Argos shoppers rarely browse for pleasure. They arrive with a broken kettle, a birthday on Saturday or a student flat to furnish, check stock at their nearest store, and collect. Brands fail here on range fit, availability and specification detail far more often than on price.</p>
          </div>
          <div className="arg-prob-grid">
            {problems.map((pr) => (
              <article className="arg-prob-card" key={pr.title}>
                <span className="arg-tile arg-tile-orange arg-tile-lg">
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
      <section className="section section-soft arg-page">
        <div className="container">
          <div className="arg-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>What we actually do for Argos suppliers</h2>
            <p className="lead">Acceptance comes before optimisation, and availability comes before advertising. These eight services follow that order, from the first range conversation to January clearance.</p>
          </div>
          <div className="arg-services-grid">
            {services.map((sv) => (
              <article className="arg-service-card" key={sv.num}>
                <p className="arg-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="arg-closing">Argos rarely works as a lone UK channel. We also run <Link href="/ebay-store-management/">eBay</Link> and <Link href="/platforms/">all platforms we support</Link> from one stock pool.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft arg-page">
        <div className="container">
          <div className="arg-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Running an Argos range day to day</h2>
            <p className="lead">An Argos listing is a promise about a specific store, a specific day and a product that must match its description when the box is opened at the counter. Daily management is mostly keeping that promise true.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="arg-closing">The discipline behind it is our <Link href="/ecommerce-management/">eCommerce management</Link> service, tuned to collection-led retail.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section arg-page">
        <div className="container">
          <div className="arg-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Argos product pages built for collection, not browsing</h2>
            <p className="lead">Print catalogue discipline never really left Argos. Product data is structured, comparable and unforgiving of gaps — which is good news for brands willing to complete every field properly.</p>
          </div>
          <div className="arg-ops-grid">
            {catalogCards.map((c) => (
              <article className="arg-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="arg-closing">A missing dimension is not a small omission at Argos: it is a sofa that will not fit, a return at the counter, and a rating that follows the listing.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft arg-page">
        <div className="container">
          <div className="arg-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Being found in Argos search and category grids</h2>
            <p className="lead">Most Argos journeys start with a product term and a postcode, then narrow by what can be collected today. Visibility therefore depends on stock position as much as on keywords.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="arg-closing">Argos search rewards complete structured data; Google rewards something else entirely. Our web approach is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  arg-page">
        <div className="container">
          <div className="arg-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Argos promotions, Nectar shoppers and deal events</h2>
            <p className="lead">Argos promotional power sits in deal events, seasonal campaigns, Nectar-linked offers and the traffic Sainsbury’s sends it. Paid visibility, where a supplier is eligible, should amplify a range that already converts.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="arg-closing">Deal-event economics sit inside a wider media plan — see <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link>.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft arg-page">
        <div className="container">
          <div className="arg-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Imagery that survives an Argos comparison table</h2>
            <p className="lead">Customers cannot pick your product up in an Argos store before buying, so the images carry the whole inspection: size, finish, connections, and what is actually in the box.</p>
          </div>
          <div className="arg-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="arg-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="arg-bullets-card">
            <div className="arg-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="arg-closing">Packshots, scale graphics and seasonal creative come from our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> team.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section arg-page arg-navy">
        <div className="container">
          <div className="arg-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>From Argos search to same-day collection</h2>
            <p className="lead">Checkout belongs to Argos. What you control is whether a shopper in a hurry can confirm, in under a minute, that this is the right model and it is available near them.</p>
          </div>
          <div className="arg-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="arg-journey-item">
                <h4 className="arg-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right arg-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="arg-conv-grid">
            {conversionCards.map((c) => (
              <article className="arg-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list arg-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="arg-closing arg-closing-navy">Discounting every event teaches Argos shoppers to wait for the next one. A range with a clear good-better-best ladder keeps full-price lines moving between deals.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  arg-page">
        <div className="container">
          <div className="arg-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Service standards Argos will hold you to</h2>
            <p className="lead">A supermarket-group retailer measures suppliers the way supermarkets do: availability, accuracy, returns and complaints. We watch those numbers before Argos has to raise them with you.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section arg-page">
        <div className="container">
          <div className="arg-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>The Argos year: toys, garden, Black Friday, January</h2>
            <p className="lead">Toys before Christmas, garden furniture in the first warm week, fans in a heatwave, bedding in September student moves. Argos demand is spiky, weather-led and very British, so stock plans need triggers, not just dates.</p>
          </div>
          <div className="arg-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="arg-timeline-item">
                <h4 className="arg-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right arg-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="arg-ops-grid">
            {campaignCards.map((c) => (
              <article className="arg-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="arg-closing">Heatwaves and cold snaps do not respect media plans. The brands that win Argos peaks agreed stock triggers months earlier.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft arg-page">
        <div className="container">
          <div className="arg-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>How an Argos launch runs with us</h2>
            <p className="lead">Six stages, deliberately front-loaded. There is no point polishing promotions for a range Argos has not agreed to carry.</p>
          </div>
          <div className="arg-steps-grid">
            {steps.map((st) => (
              <article className="arg-step-card" key={st.num}>
                <p className="arg-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="arg-closing">Acceptance, data and availability first; promotion last. Reversing that order is the expensive way to learn how Argos works.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section arg-page">
        <div className="container">
          <div className="arg-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Argos help matched to the job in hand</h2>
            <p className="lead">Pick the problem you have this quarter. A brand chasing acceptance needs different work from one clearing January stock.</p>
          </div>
          <div className="arg-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`arg-compare-row${i % 2 === 1 ? " arg-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft arg-page">
        <div className="container">
          <div className="arg-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why brands trust us with a Sainsbury’s-group listing</h2>
            <p className="lead">We will tell you if Argos is the wrong channel. That honesty is worth more than a retainer built on an application that was never going to land.</p>
          </div>
          <div className="arg-why-grid">
            {whyUs.map((w) => (
              <article className="arg-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section arg-page">
        <div className="container">
          <div className="arg-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Argos scenarios: what good looks like</h2>
            <p className="lead">Illustrative scenarios, not client claims: three typical Argos situations, the work each one needs, and the direction that work is meant to move. We do not invent client results or precise statistics.</p>
          </div>
          <div className="arg-case-grid">
            {cases.map((c) => (
              <article className="arg-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="arg-case-sub">{c.sub}</p>
                <Image className="arg-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="arg-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="arg-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="arg-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="arg-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="arg-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="arg-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="arg-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row arg-case-btns">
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
      <section className="section arg-page">
        <div className="container">
          <div className="arg-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Selling on Argos: questions UK brands ask us</h2>
            <p className="lead">Curated access, collection economics and Sainsbury’s-group standards raise specific questions. The general ones live on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section arg-page final-cta-blue arg-cta">
        <div className="container">
          <h2>Could your range earn its place at Argos?</h2>
          <p className="lead">Send us the range you would sell on Argos and we will assess it the way a buyer would: what it displaces, whether it can be collected profitably, and what compliance evidence is missing — before you spend on an application.</p>
          <div className="btn-row arg-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book an Argos audit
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

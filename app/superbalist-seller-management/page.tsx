import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Superbalist Seller Management | South African Fashion",
  description: "Superbalist brand management in South Africa: curated range fit, size curves, editorial imagery, payday and Black Friday trading, returns discipline.",
  alternates: { canonical: "https://dazzlecommerce.com/superbalist-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/superbalist-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Superbalist Seller Management | South African Fashion",
    description: "Superbalist brand management in South Africa: curated range fit, size curves, editorial imagery, payday and Black Friday trading, returns discipline.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Superbalist Seller Management | South African Fashion",
    description: "Superbalist brand management in South Africa: curated range fit, size curves, editorial imagery, payday and Black Friday trading, returns discipline.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "How to sell on Superbalist — is it an open marketplace?",
    "a": "Not in the Takealot sense of listing anything with a barcode. Superbalist is the Takealot group's fashion and lifestyle shop, and its range is bought and curated like an edit: brand fit, price architecture, imagery and service capability decide who gets in. We prepare labels for that conversation and run the trading afterwards, but acceptance is Superbalist's call and nobody honest can guarantee it."
  },
  {
    "q": "Who is eligible to sell through Superbalist?",
    "a": "Typically an established label or distributor that can supply South African customers properly: registered business, tax and import paperwork in order where stock is imported, consistent size curves, barcode and catalogue data to standard, and the ability to replenish and absorb returns. A beautiful lookbook with three units per size is not yet a retail range."
  },
  {
    "q": "What are Superbalist seller fees?",
    "a": "There is no public tariff we can responsibly quote. Commercials are agreed brand by brand and generally involve the retail margin or commission, promotional funding, and who carries fulfilment, delivery and returns costs under the arrangement. Fashion maths must also include markdown and return rates, so we model net per kept garment — not per dispatched one — before terms are signed."
  },
  {
    "q": "How does Superbalist differ from Takealot itself?",
    "a": "Same group, different shopper mind. Takealot is search-and-compare general merchandise; Superbalist is browsing, edits, new drops and how a garment looks on a body. A listing style that wins a Takealot spec comparison will look lifeless in a fashion feed, and vice versa. Brands in both need two catalogues with one stock truth."
  },
  {
    "q": "Why do returns matter so much here?",
    "a": "Because fit is the product. Shoppers order sizes to try, returns windows are a reason people buy fashion online at all, and every returned garment costs courier, checking and often markdown. Size guides, honest fabric notes and model measurements are not copywriting niceties — they are margin protection."
  },
  {
    "q": "When does South African fashion actually sell?",
    "a": "Around payday at month end, Black Friday and the festive season, winter's first cold snap, and summer drops that land while the northern hemisphere is buying coats. Seasons are reversed and regional: a Cape Town winter and a Durban one are different ranges. Planning to a European calendar is a reliable way to miss."
  },
  {
    "q": "Do pay-later options change pricing?",
    "a": "They change what a basket can hold. Pay-later and card options at checkout let shoppers commit to the full outfit rather than one item, which rewards complete looks and sensible price ladders. It does not rescue a garment priced beyond its fabric and finish."
  },
  {
    "q": "Can an international brand enter South Africa through Superbalist?",
    "a": "It can be a sensible first shelf, provided duties, VAT, labelling, sizing conventions and returns logistics are solved before the pitch. South African shoppers know international brands well and compare prices globally, so landed-cost honesty matters more than launch noise."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-shirt",
    "value": "Curated",
    "label": "An edit, not a warehouse list"
  },
  {
    "icon": "fa-solid fa-bag-shopping",
    "value": "Takealot group",
    "label": "Fashion sibling, different shopper"
  },
  {
    "icon": "fa-solid fa-camera",
    "value": "Payday",
    "label": "When baskets get serious"
  },
  {
    "icon": "fa-solid fa-chart-line",
    "value": "Kept, not sent",
    "label": "How we count a sale"
  }
];

const heroChecks = [
  "Curation respected: Superbalist buys an edit for South African shoppers, so range fit and imagery earn the meeting — acceptance is never ours to promise",
  "Size curves, fit notes and returns economics built in from the first range plan, because a dispatched garment is not yet a sale",
  "Southern-hemisphere seasons, payday and Black Friday traded deliberately, not copied from a northern retail calendar"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "A lookbook instead of a range",
    "body": "Beautiful samples with no size depth, replenishment plan or price ladder a buyer can actually range."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "Sizes gone by the second week",
    "body": "Core sizes sold through while extremes linger, so the edit looks stocked and sells like it is not."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Imagery below the edit",
    "body": "Flat supplier photos beside editorial content, quietly telling shoppers the brand does not belong."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Fit information missing",
    "body": "No model measurements, fabric behaviour or true-to-size guidance — then surprise at the returns rate."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Northern seasons, southern shop",
    "body": "Coats promoted into a Cape summer because a global calendar said so."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Payday treated as any Friday",
    "body": "Stock and visibility flat across the month while South African baskets swell at month end."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Black Friday or nothing",
    "body": "A year of waiting for one discount weekend, training shoppers never to pay full price."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Price beyond the fabric",
    "body": "Imported landed costs passed on without the quality story that might justify them."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Takealot copy in a fashion feed",
    "body": "Spec-sheet titles and bullet points where shoppers are browsing looks, occasions and new drops."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Returns as an afterthought",
    "body": "No plan for checking, reconditioning and re-ranging returned garments while they still have season left."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "One range for every climate",
    "body": "Durban, Joburg and Cape Town offered identical winter weights and colour stories."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Markdown by panic",
    "body": "Price cuts made when the season is already lost, instead of a planned exit while sizes remain."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Superbalist Range & Brand Pitch",
    "body": "Edit fit, price architecture, size curves and service capability assembled the way fashion buyers judge them.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Catalogue, Sizes & Fit Content",
    "body": "Garment data, measurements, fabric notes and size guidance that reduce both hesitation and returns."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Browse, Search & Edit Visibility",
    "body": "Category, occasion and brand-page presence for shoppers who scroll looks rather than type SKUs.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Promotions & Paid Visibility",
    "body": "Payday, sale and Black Friday mechanics funded against net per kept garment, not dispatch volume.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Season & Drop Management",
    "body": "Southern-hemisphere drops, winter snaps and festive dressing planned with stock behind them."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Editorial Photography & Styling",
    "body": "On-body imagery, detail shots and campaign creative that can sit inside a curated edit.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Fit, Basket & Outfit Conversion",
    "body": "Complete-look merchandising and price ladders that suit pay-later baskets.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Sell-Through & Returns Analytics",
    "body": "Size, colour and return-reason reporting that feeds the next range, not just the next report.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Read the edit first",
    "items": [
      "Where your label sits among local and international brands",
      "Price points South African shoppers accept by category",
      "Climate and occasion differences across provinces"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Describe the garment honestly",
    "items": [
      "Fabric, weight, stretch and care in plain English",
      "Model height, size worn and true-to-size guidance",
      "Colour names shoppers recognise, not factory codes",
      "Occasion language: work, wedding, weekend, festival"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Build a range, not a pile",
    "items": [
      "Size curves weighted to real demand",
      "Core, fashion and statement pieces in proportion",
      "Barcode and catalogue data to Superbalist standard",
      "Replenishment triggers for core sizes"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Trade it weekly",
    "items": [
      "Broken size curves spotted before the edit looks empty",
      "Slow colours marked down while season remains",
      "Return reasons fed back into fit notes",
      "New drops sequenced, not dumped"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "1. Qualify — business, tax and import paperwork; stock depth by size",
    "2. Pitch the edit: brand fit, price ladder, imagery, service plan",
    "3. Agree commercials, fulfilment and who carries returns"
  ],
  [
    "4. Build the catalogue — measurements, fabrics, barcodes, photography",
    "5. Land the first drop complete, core sizes deepest",
    "6. Watch sell-through and returns by size from week one"
  ],
  [
    "7. Earn edit and category presence with availability and imagery",
    "8. Trade payday, drops and sale moments deliberately",
    "9. Expand categories only where kept sales proved the case"
  ]
];

const organicLists: string[][] = [
  [
    "Occasion and style language shoppers browse by",
    "Size, colour and fabric filters completed in full",
    "Brand page kept current with each drop"
  ],
  [
    "Core sizes in stock — the quiet ranking condition",
    "New-in and edit placement earned by imagery quality",
    "Ratings protected by honest fit information"
  ],
  [
    "Price positioned against the labels beside you",
    "First image that works in a scrolling feed",
    "Rival drops and sale moves tracked weekly"
  ]
];

const paidLists: string[][] = [
  [
    "Negotiated margin or commission, agreed brand by brand",
    "Promotional funding for payday, sale and Black Friday",
    "Fulfilment, delivery and returns costs per the arrangement"
  ],
  [
    "Sponsored or featured visibility where Superbalist offers it",
    "Markdown planned as a cost, not discovered as one",
    "Photography and campaign creative to edit standard"
  ],
  [
    "Returns checking, reconditioning and unsaleable stock",
    "Duties and VAT inside landed cost for imported labels",
    "Net per kept garment modelled first — no public fee card exists"
  ]
];

const healthLists: string[][] = [
  [
    "Size-curve health and broken ranges, weekly",
    "Sell-through by colour, size and province",
    "Return rate and reasons, garment by garment"
  ],
  [
    "Delivery and returns turnaround under your arrangement",
    "Ratings read for fit and fabric patterns",
    "Ageing stock while it still has season to sell in"
  ],
  [
    "Markdown depth against plan, not against hope",
    "Price gaps versus comparable labels in the edit",
    "An exception list before payday, not after it"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/aus-ind-fashion.webp",
    "alt": "Colourful clothing rails inside a bright fashion store",
    "title": "The rail shoppers imagine"
  },
  {
    "img": "/images/can-ind-fashion.webp",
    "alt": "Boutique interior with rails of patterned garments",
    "title": "Boutique-level presentation"
  },
  {
    "img": "/images/usa-ind-fashion.webp",
    "alt": "Rails of patterned garments beside sketches on a studio wall",
    "title": "Studio and sketch story"
  },
  {
    "img": "/images/bty-acquisition.webp",
    "alt": "Beauty shopper holding an open compact",
    "title": "Beauty beside the outfit"
  },
  {
    "img": "/images/bty-merchandising.webp",
    "alt": "Skincare products and a jade roller laid out as a daily routine",
    "title": "Skincare in the edit"
  },
  {
    "img": "/images/dub-ind-fashion.webp",
    "alt": "Rails of colourful garments in a fashion boutique",
    "title": "Colour stories by season"
  },
  {
    "img": "/images/aus-ind-sports.webp",
    "alt": "A group training together in a gym",
    "title": "Active and athleisure"
  },
  {
    "img": "/images/dub-commerce-mobile.webp",
    "alt": "Smartphone used for mobile shopping",
    "title": "The phone feed where it sells"
  }
];

const creativeLists: string[][] = [
  [
    "On-body first image, movement where fabric needs it",
    "Detail shots: stitching, lining, hardware, drape",
    "True colour under consistent light",
    "Size and fit graphics shoppers actually read"
  ],
  [
    "Complete looks rather than orphan garments",
    "Local light and settings, not borrowed northern winter",
    "Campaign creative for payday, festive and sale",
    "Beauty and accessory styling that lifts the basket"
  ]
];

const journeyLabels = [
  "Scroll the edit",
  "Check the fit",
  "Order the look",
  "Keep it — or return"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Belong in the edit",
    "items": [
      "Imagery at the standard around you",
      "Price ladder a shopper can read",
      "Drops that feel current, locally"
    ]
  },
  {
    "title": "Remove fit doubt",
    "items": [
      "Measurements and model sizing",
      "Fabric behaviour stated plainly",
      "Honest true-to-size guidance"
    ]
  },
  {
    "title": "Complete the outfit",
    "items": [
      "Shoes, beauty and layers merchandised together",
      "Pay-later-friendly basket architecture",
      "Occasion bundles without forced discounts"
    ]
  },
  {
    "title": "Keep the garment",
    "items": [
      "Quality that matches the photograph",
      "Returns handled without friction",
      "Next drop ready when payday returns"
    ]
  }
];

const campaignTimeline = [
  "Range bought",
  "Stock landed",
  "Drop live",
  "Payday push",
  "Black Friday",
  "Markdown exit"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "A southern calendar",
    "items": [
      "Month-end payday and long weekends",
      "Black Friday into festive dressing",
      "Winter snaps, summer drops, wedding season"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Mechanics with margin",
    "items": [
      "Sale depth set by stock age and size health",
      "Outfit and threshold offers over blanket cuts",
      "Full-price newness protected during sale noise"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Visibility in the feed",
    "items": [
      "Edit and category presence for peak browsing",
      "Creative refreshed per drop and occasion",
      "Local creators and looks where they genuinely fit"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "After the returns land",
    "items": [
      "Kept sales versus dispatched, honestly separated",
      "Return reasons converted into fit fixes",
      "Markdown lessons carried into the next buy"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Range readiness review",
    "body": "Brand fit, size depth, imagery, landed costs and returns capability tested against a curated edit's standards."
  },
  {
    "num": "02",
    "title": "Shopper and shelf research",
    "body": "Comparable labels, accepted price points, provincial climates and the occasions your garments serve."
  },
  {
    "num": "03",
    "title": "Pitch, calendar and economics",
    "body": "A buyer-ready range proposal, southern-season trading calendar and net-per-kept-garment maths."
  },
  {
    "num": "04",
    "title": "Catalogue and first drop",
    "body": "Measurements, photography and data completed; first drop landed whole, core sizes deepest."
  },
  {
    "num": "05",
    "title": "Trade payday and peaks",
    "body": "Visibility and promotions timed to month end, drops and Black Friday — behind real size cover."
  },
  {
    "num": "06",
    "title": "Learn, markdown, expand",
    "body": "Return reasons and sell-through shape the next buy; categories added only where kept sales earned them."
  }
];

const fitRows = [
  {
    "goal": "Get into the edit",
    "fit": "Range fit, imagery and a buyer-ready pitch with service capability proved."
  },
  {
    "goal": "Stop broken size curves",
    "fit": "Size-weighted buying, replenishment triggers and weekly curve checks."
  },
  {
    "goal": "Cut returns",
    "fit": "Fit notes, measurements and fabric honesty at listing level."
  },
  {
    "goal": "Sell full price longer",
    "fit": "Drops, edit presence and payday timing instead of permanent sale."
  },
  {
    "goal": "Survive Black Friday profitably",
    "fit": "Stock, markdown plan and returns capacity set months ahead."
  },
  {
    "goal": "Enter South Africa",
    "fit": "Landed cost, duties, sizing and returns logistics solved before launch."
  },
  {
    "goal": "Clear ageing stock",
    "fit": "Planned markdown while sizes and season remain."
  },
  {
    "goal": "Trade Takealot and Superbalist",
    "fit": "Two catalogues, one stock truth, no channel undermining the other."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-store",
    "title": "Fashion, not general merchandise",
    "body": "We manage edits, drops and size curves — not barcode listings with prettier pictures."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Kept sales are the metric",
    "body": "Dispatches flatter. Net per kept garment is what we report and plan against."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Southern seasons, local paydays",
    "body": "Cape winter, Durban summer and month-end baskets shape every calendar we write."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "No acceptance promises",
    "body": "Curation means Superbalist chooses. We make the case strong and say so plainly."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Fit content as margin work",
    "body": "Measurements and fabric notes treated as returns prevention, because they are."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Imagery to edit standard",
    "body": "Photography judged against the labels beside you, not against your old lookbook."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Markdown with a plan",
    "body": "Exits scheduled while sizes remain, instead of panic at season's end."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Group-aware channel thinking",
    "body": "Superbalist and Takealot given different jobs under one stock and price truth."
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
    "name": "Illustrative: a local womenswear label",
    "sub": "Superbalist — first curated shelf",
    "img": "/images/daraz-case-aurelia.webp",
    "alt": "Womenswear styled for marketplace campaign photography",
    "gallery": "From lookbook to range",
    "challenge": "Strong Instagram following, shallow size runs and photography that would sit uneasily inside a curated edit.",
    "services": "Range planning, editorial imagery and pitch preparation.",
    "strategy": "Deepen core sizes, build a price ladder, reshoot on body, and pitch a tight first drop.",
    "result": "An illustrative scenario, not a client result: a label a buyer can range without betting on three units per size.",
    "metrics": [
      {
        "value": "Core sizes",
        "label": "Depth first"
      },
      {
        "value": "On body",
        "label": "Imagery standard"
      },
      {
        "value": "No promises",
        "label": "Curation respected"
      }
    ]
  },
  {
    "name": "Illustrative: a beauty brand",
    "sub": "Superbalist — beside the outfit",
    "img": "/images/shopee-case-aurelia.webp",
    "alt": "Beauty products styled for campaign photography",
    "gallery": "Basket, not aisle",
    "challenge": "Skincare described like a pharmacy shelf, in a shop where beauty is bought as part of a look.",
    "services": "Catalogue content, styling and outfit merchandising.",
    "strategy": "Rewrite around occasions and routines, pair with fashion drops, and time visibility to payday.",
    "result": "Illustrative only: beauty that belongs in the feed shoppers are already scrolling.",
    "metrics": [
      {
        "value": "The look",
        "label": "Merchandising unit"
      },
      {
        "value": "Payday",
        "label": "Visibility timing"
      },
      {
        "value": "Routines",
        "label": "Copy angle"
      }
    ]
  },
  {
    "name": "Illustrative: an imported label",
    "sub": "Superbalist — South African entry",
    "img": "/images/case-studies-lumen-atelier.webp",
    "alt": "Fashion studio with a clothing rack and styled garments",
    "gallery": "Landed cost, honestly",
    "challenge": "International pricing copied across, northern seasons intact, and returns logistics unplanned.",
    "services": "Entry economics, season replanning and returns design.",
    "strategy": "Reprice from landed cost, flip the calendar, and build checking and re-ranging into the model.",
    "result": "An example of method, not measured results: an entry case that survives its first returns cycle.",
    "metrics": [
      {
        "value": "Landed",
        "label": "Price basis"
      },
      {
        "value": "Flipped",
        "label": "Season calendar"
      },
      {
        "value": "Planned",
        "label": "Returns loop"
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
    <div className="sup-card-head">
      <span className="sup-tile sup-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="sup-list-card">
      <div className="sup-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function SuperbalistSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero sup-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Superbalist, curated</Pill>
              <h1>Superbalist Seller Management for Fashion Brands in South Africa</h1>
              <p className="lead">Superbalist is the Takealot group's fashion and lifestyle destination — an edit South African shoppers browse for looks, drops and occasions, not a warehouse they search by barcode. Labels earn their place on range fit, imagery, size depth and service. We prepare brands for that judgement and trade the seasons that follow.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row sup-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Request a Superbalist range review
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  Pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="sup-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/uk-ind-fashion.webp"
                  alt="Clothing rails of colourful dresses and shirts in a fashion studio"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="sup-hero-stats">
                {heroStats.map((s) => (
                  <div className="sup-hero-stat" key={s.label}>
                    <span className="sup-hero-stat-icon">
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
      <section className="section sup-page">
        <div className="container">
          <div className="sup-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>Where labels stall</Pill>
            <h2>Why good labels go quiet in a curated edit</h2>
            <p className="lead">Curation is unforgiving in a specific way: broken sizes, flat photography and missing fit notes do not look like small faults here. They look like a brand that does not belong.</p>
          </div>
          <div className="sup-prob-grid">
            {problems.map((pr) => (
              <article className="sup-prob-card" key={pr.title}>
                <span className="sup-tile sup-tile-orange sup-tile-lg">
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
      <section className="section section-soft sup-page">
        <div className="container">
          <div className="sup-head">
            <Pill icon="fa-solid fa-layer-group" center>Fashion work</Pill>
            <h2>Superbalist services, from range pitch to returns</h2>
            <p className="lead">Eight services in fashion order — range and fit before promotion, because discounting a broken size curve only sells the sizes nobody wanted.</p>
          </div>
          <div className="sup-services-grid">
            {services.map((sv) => (
              <article className="sup-service-card" key={sv.num}>
                <p className="sup-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="sup-closing">Selling elsewhere in South Africa too? See <Link href="/platforms/">every platform we support</Link> for how Superbalist and Takealot divide the work.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft sup-page">
        <div className="container">
          <div className="sup-head">
            <Pill icon="fa-solid fa-globe" center>Earning the edit</Pill>
            <h2>How to sell on Superbalist, curation and all</h2>
            <p className="lead">There is no open registration that lists you by Friday. Buyers, edits and service standards stand at the door — here is the honest route through it.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="sup-closing">The weekly discipline comes from our <Link href="/ecommerce-management/">eCommerce management</Link> service, retimed to drops and paydays.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section sup-page">
        <div className="container">
          <div className="sup-head">
            <Pill icon="fa-solid fa-box-open" center>Garments & data</Pill>
            <h2>A catalogue of garments, sizes and honest fit</h2>
            <p className="lead">Every garment carries measurements, fabric behaviour and a size curve behind it. Catalogue work here is returns prevention wearing good clothes.</p>
          </div>
          <div className="sup-ops-grid">
            {catalogCards.map((c) => (
              <article className="sup-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="sup-closing">The quietest margin leak we find is fit information nobody wrote. One honest size note outperforms a sale banner.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft sup-page">
        <div className="container">
          <div className="sup-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>Seen in the feed</Pill>
            <h2>Browse, edits and new drops: being seen</h2>
            <p className="lead">Shoppers scroll edits, filter by size and check new drops. Visibility is earned by imagery and availability as much as keywords.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="sup-closing">Google shopping is a different rail; our method there is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  sup-page">
        <div className="container">
          <div className="sup-head">
            <Pill icon="fa-solid fa-bullseye" center>Margins & markdown</Pill>
            <h2>Superbalist seller fees, markdown and kept sales</h2>
            <p className="lead">No public seller-fee table exists to quote. Margin, promotion funding, fulfilment and returns are agreed brand by brand — and markdown belongs in the same calculation. Here is the whole bill.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="sup-closing">Wider paid-media thinking lives on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft sup-page">
        <div className="container">
          <div className="sup-head">
            <Pill icon="fa-solid fa-camera" center>Editorial standard</Pill>
            <h2>Photography that can sit inside the edit</h2>
            <p className="lead">Your first image is judged against editorial content, not supplier catalogues. Eight kinds of imagery that hold their place in that feed.</p>
          </div>
          <div className="sup-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="sup-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="sup-bullets-card">
            <div className="sup-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="sup-closing">See the studio process behind it on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section sup-page sup-navy">
        <div className="container">
          <div className="sup-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">Fit and feeling</Pill>
            <h2>Conversion when fit is the product</h2>
            <p className="lead">Superbalist owns checkout and the customer relationship. You own the look, the fit information and whether the garment that arrives matches the photograph.</p>
          </div>
          <div className="sup-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="sup-journey-item">
                <h4 className="sup-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right sup-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="sup-conv-grid">
            {conversionCards.map((c) => (
              <article className="sup-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list sup-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="sup-closing sup-closing-navy">A returned garment was never a sale. Managing fit and quality upstream is worth more than any traffic you can buy.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  sup-page">
        <div className="container">
          <div className="sup-head">
            <Pill icon="fa-solid fa-shield-halved" center>Size discipline</Pill>
            <h2>Size curves, returns and season discipline</h2>
            <p className="lead">The weekly monitoring that keeps a range alive: size curves, return reasons and stock age against the season left.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section sup-page">
        <div className="container">
          <div className="sup-head">
            <Pill icon="fa-solid fa-compass" center>Payday to Black Friday</Pill>
            <h2>Payday, Black Friday and southern seasons</h2>
            <p className="lead">Month-end payday, Black Friday, festive dressing and a winter that arrives in July — South African fashion has its own clock, and stock must be bought to it.</p>
          </div>
          <div className="sup-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="sup-timeline-item">
                <h4 className="sup-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right sup-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="sup-ops-grid">
            {campaignCards.map((c) => (
              <article className="sup-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="sup-closing">Black Friday is won in the buy, months earlier. Panic markdown on broken sizes is just an expensive confession.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft sup-page">
        <div className="container">
          <div className="sup-head">
            <Pill icon="fa-solid fa-diagram-project" center>Sequence</Pill>
            <h2>How we would run your Superbalist label</h2>
            <p className="lead">Six stages from range readiness to the next buy, sequenced so promotion never runs ahead of size cover.</p>
          </div>
          <div className="sup-steps-grid">
            {steps.map((st) => (
              <article className="sup-step-card" key={st.num}>
                <p className="sup-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="sup-closing">Advertising sizes you no longer hold is fashion's most common waste. Our order of work prevents it.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section sup-page">
        <div className="container">
          <div className="sup-head">
            <Pill icon="fa-solid fa-map-location-dot" center>Your label</Pill>
            <h2>Match the work to your label's actual problem</h2>
            <p className="lead">Pick the row that sounds like your label this season. Most need two fixes before they need eight services.</p>
          </div>
          <div className="sup-compare-head">
            <h4>Your label's problem</h4>
            <h4>The fashion work</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`sup-compare-row${i % 2 === 1 ? " sup-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft sup-page">
        <div className="container">
          <div className="sup-head">
            <Pill icon="fa-solid fa-award" center>Our edge</Pill>
            <h2>Why fashion brands hand us the edit</h2>
            <p className="lead">Eight reasons you can test in a first conversation — starting with kept sales over dispatches.</p>
          </div>
          <div className="sup-why-grid">
            {whyUs.map((w) => (
              <article className="sup-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section sup-page">
        <div className="container">
          <div className="sup-head">
            <Pill icon="fa-solid fa-chart-line" center>Illustrative scenarios</Pill>
            <h2>What Superbalist work looks like in practice</h2>
            <p className="lead">Three illustrative scenarios, clearly labelled. Method shown honestly beats percentages invented confidently.</p>
          </div>
          <div className="sup-case-grid">
            {cases.map((c) => (
              <article className="sup-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="sup-case-sub">{c.sub}</p>
                <Image className="sup-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="sup-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="sup-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="sup-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="sup-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="sup-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="sup-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="sup-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row sup-case-btns">
            <Link className="btn" href="/case-studies/">
              Read our case studies
            </Link>
            <Link className="btn btn-outline" href="/portfolio/">
              Browse the portfolio <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 16. FAQs */}
      <section className="section sup-page">
        <div className="container">
          <div className="sup-head">
            <Pill icon="fa-solid fa-circle-question" center>Straight answers</Pill>
            <h2>Superbalist questions, without a tariff card</h2>
            <p className="lead">Curation, fees, returns and seasons, answered plainly. Broader questions live on <Link href="/faqs/">our FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section sup-page final-cta-blue sup-cta">
        <div className="container">
          <h2>Find out whether your label belongs in the edit</h2>
          <p className="lead">Ask for a Superbalist range review. We will judge edit fit, size depth, imagery, landed costs and returns readiness, and tell you whether to pitch now or rebuild the range first.</p>
          <div className="btn-row sup-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Request a Superbalist range review
            </Link>
            <Link className="btn" href="/pricing/" style={{ background: "transparent", borderColor: "#fff" }}>
              See engagement pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

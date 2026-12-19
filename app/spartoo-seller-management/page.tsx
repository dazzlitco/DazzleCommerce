import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Spartoo Seller Management | EU Footwear Marketplace Agency",
  description: "Sell shoes and fashion on Spartoo across Europe: Grenoble marketplace application, parent-child size data, localised feeds, dropship and returns managed.",
  alternates: { canonical: "https://dazzlecommerce.com/spartoo-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/spartoo-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Spartoo Seller Management | EU Footwear Marketplace Agency",
    description: "Sell shoes and fashion on Spartoo across Europe: Grenoble marketplace application, parent-child size data, localised feeds, dropship and returns managed.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Spartoo Seller Management | EU Footwear Marketplace Agency",
    description: "Sell shoes and fashion on Spartoo across Europe: Grenoble marketplace application, parent-child size data, localised feeds, dropship and returns managed.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "How to sell on Spartoo?",
    "a": "Apply to Spartoo's marketplace team rather than self-registering a shop. Send your company details, brand list, catalogue size, countries you can deliver to and sample product data; an account manager agrees terms and enables markets. We prepare that file, the feed mapping and the first country launch."
  },
  {
    "q": "What does Spartoo charge sellers?",
    "a": "Generally a monthly subscription, sometimes per targeted country, plus category commission on the sale including shipping, with terms varying by brand type and contract. Confirm the current rate card in writing; we then model it against delivery, returns and VAT country by country."
  },
  {
    "q": "Who is eligible for the Spartoo marketplace?",
    "a": "Professional fashion sellers with a credible branded range, enough depth to stay in stock, EANs, clean imagery and reliable European delivery. A handful of unbranded SKUs or a general-store catalogue usually will not pass selection."
  },
  {
    "q": "Do I need separate accounts for Spartoo France, Germany and Spain?",
    "a": "No. Products can be published to several enabled countries from one instance, though language, price, delivery promise and returns address still need setting market by market. Some language domains also serve neighbouring countries."
  },
  {
    "q": "Who ships Spartoo orders and takes returns?",
    "a": "The standard model is seller dropship: you pick, pack and dispatch, while Spartoo runs the shopfront, payment and much of the customer contact. Returns arrangements and who funds them depend on country and contract, so they belong in the margin model."
  },
  {
    "q": "What VAT and compliance does cross-border Spartoo trading need?",
    "a": "EU distance-selling VAT, often through the One Stop Shop, textile and footwear labelling, GPSR responsible-person details where required, and packaging or EPR registrations in markets such as France and Germany. We map this before launch, not after a listing is blocked."
  },
  {
    "q": "Why do Spartoo listings get rejected?",
    "a": "Broken parent-child relationships, missing size or colour values, reused EANs, images with watermarks, and materials left blank are the usual culprits. Fashion taxonomies are unforgiving about variant data."
  },
  {
    "q": "Spartoo, Zalando or La Redoute for footwear?",
    "a": "Zalando has the bigger fashion audience and stricter partner programme; La Redoute is a French home-and-fashion name; Spartoo is the shoe-led specialist with broad country coverage from one account. Many brands use Spartoo first to prove European demand."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-store",
    "value": "Grenoble",
    "label": "French fashion specialist"
  },
  {
    "icon": "fa-solid fa-shoe-prints",
    "value": "30+ markets",
    "label": "Localised Spartoo sites"
  },
  {
    "icon": "fa-solid fa-globe",
    "value": "Dropship",
    "label": "Seller ships the order"
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "value": "Parent-child",
    "label": "Size and colour families"
  }
];

const heroChecks = [
  "One Spartoo seller account can open many European countries, but only the markets Spartoo enables for you — we sequence France, Germany, Italy, Spain and the rest by margin, not enthusiasm",
  "Footwear data done properly: EU sizes, widths, heel height, upper and lining materials, so a boot in Lyon is not returned for a surprise in Munich",
  "Subscription plus category commission, delivery and two-way size returns costed per country before a single SKU goes live"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "Application sent, silence back",
    "body": "A generic brand deck with no SKU count, delivery map or sample feed gives Grenoble nothing to approve."
  },
  {
    "icon": "fa-solid fa-ruler",
    "title": "Every country switched on at once",
    "body": "Polish, Greek and Portuguese orders arrive before returns addresses, prices or translations exist."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Parent-child families in pieces",
    "body": "Each size listed as its own product, so the 42 never benefits from reviews earned by the 40."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "EU sizes translated badly",
    "body": "UK 8, US 9 and EU 42 muddled in one feed, producing returns that look like quality problems."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "French copy pasted everywhere",
    "body": "German shoppers meet machine French, missing chaussures versus Schuhe search language entirely."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Heel, width and lining blank",
    "body": "Filters cannot surface wide-fit boots or leather-lined court shoes when attributes are empty."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Commission on shipping forgotten",
    "body": "Margin calculated on product price alone, then delivery charges quietly take their cut."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Soldes stock promised twice",
    "body": "The same January sale pairs allocated to Spartoo, your site and a French outlet."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Dropship dispatch too slow",
    "body": "A warehouse tuned for weekly wholesale picks misses marketplace dispatch windows."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Returns arriving from twelve countries",
    "body": "No consolidation, inspection or relisting routine for worn, boxed and unboxed pairs."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "Children's shoes sized like adults",
    "body": "No age, foot-length or growth-room guidance for parents buying rentree shoes."
  },
  {
    "icon": "fa-solid fa-globe",
    "title": "Price parity across currencies",
    "body": "Euro prices copied into non-euro markets with no eye on local competitors or delivery cost."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Spartoo Application and Account Management",
    "body": "The Grenoble application, enabled-country plan, seller backend and account-manager relationship run week to week.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Footwear Feed and Catalogue Build",
    "body": "Parent-child variants, EANs, size systems and materials mapped through API, CSV or a feed tool such as ChannelEngine or Lengow."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Spartoo SEO in Each Language",
    "body": "Baskets, bottines, Stiefeletten and zapatillas researched separately, because shoe vocabulary does not translate word for word.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Soldes and Promotional Trading",
    "body": "French winter and summer soldes, Black Friday and country campaigns priced after commission and returns.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Country-by-Country Expansion",
    "body": "France first or Germany first decided on delivery cost, return behaviour and where your brands already have demand."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Shoe Photography and Fit Content",
    "body": "Side, sole, heel and on-foot views plus width and sizing notes that stop bracketing.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Size Availability and Conversion",
    "body": "Core 39 to 44 depth protected, fringe sizes cleared, and bags or care products attached sensibly.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "European Fashion Channel Planning",
    "body": "Spartoo beside Zalando, La Redoute and Amazon with one stock pool and deliberate price differences.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Range Audit",
    "items": [
      "Which brands Spartoo already carries in your shoe type",
      "Price ladders in France, Germany, Italy and Spain",
      "SKU depth checked against selection expectations"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Variant Data",
    "items": [
      "Parent style with colour and size children",
      "EU size, width, heel height and fastening",
      "Upper, lining, sole and country-of-origin fields",
      "EAN per variant, never borrowed"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Localised Listings",
    "items": [
      "Titles written in each market's shoe vocabulary",
      "Material and care text translated by humans",
      "Size tables with foot length in centimetres",
      "GPSR and labelling details where required"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Feed Maintenance",
    "items": [
      "Stock synchronised before soldes weekends",
      "Rejected SKUs diagnosed by error code",
      "Seasonal styles retired, carry-over lines kept",
      "Return reasons fed back into fit notes"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Seller backend orders checked against your WMS",
    "Dispatch cut-offs matched to carrier collections",
    "Enabled countries reviewed before each expansion"
  ],
  [
    "Tracking uploaded for every parcel",
    "Returns inspected, reboxed or written off",
    "Customer questions answered with Spartoo support"
  ],
  [
    "Price files updated per country",
    "Subscription and commission invoices reconciled",
    "Weekly note on sizes running low"
  ]
];

const organicLists: string[][] = [
  [
    "Shoe-type keywords per language, not translations",
    "Brand plus model terms shoppers actually type",
    "Occasion words: wedding, hiking, school, office"
  ],
  [
    "Filters filled for material, width and heel",
    "Category placement checked against Spartoo taxonomy",
    "Colour names standardised across the feed"
  ],
  [
    "Reviews earned on the parent style",
    "New-season drops timed to search demand",
    "Competitor ranges watched on Zalando and Sarenza successors"
  ]
];

const paidLists: string[][] = [
  [
    "Soldes discounts built style by style",
    "Sponsored or newsletter visibility where offered",
    "Outlet lines separated from full-price heroes"
  ],
  [
    "Rentree children's shoe offers in August",
    "Boot campaigns when temperatures drop, by country",
    "Sandal stock pushed before southern holidays"
  ],
  [
    "Discount depth net of commission on shipping",
    "Budgets split France versus expansion markets",
    "Clearance judged on cash recovered, not units"
  ]
];

const healthLists: string[][] = [
  [
    "Late dispatch and cancellation rates",
    "Rejected or suppressed variant counts",
    "Return rate by size and country"
  ],
  [
    "Delivery times into Italy, Spain and the Nordics",
    "Customer ratings and complaint themes",
    "Stock accuracy between feed and warehouse"
  ],
  [
    "VAT, EPR and labelling documents kept current",
    "Price errors caught before campaigns",
    "Exception list sent weekly, in plain English"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/fsh-insight-seo.webp",
    "alt": "Folded sweatshirt, sunglasses, cap and navy trainers on a pink background",
    "title": "Trainers on foot"
  },
  {
    "img": "/images/fsh-merchandising.webp",
    "alt": "Shirt, wallet, glasses, watch and suede shoe arranged as a flat lay",
    "title": "Leather boot detail"
  },
  {
    "img": "/images/fsh-insight-conversion.webp",
    "alt": "Grey trainers, wallet, sunglasses and folded tee on a dark surface",
    "title": "Sandals for southern summer"
  },
  {
    "img": "/images/aus-ind-fashion.webp",
    "alt": "Clothing rails with colourful garments in a bright boutique",
    "title": "Children's rentree shoes"
  },
  {
    "img": "/images/fsh-returns.webp",
    "alt": "Folded shirts packed neatly in an open cardboard box",
    "title": "Bags that attach to shoes"
  },
  {
    "img": "/images/uk-ind-sports.webp",
    "alt": "People training with resistance bands in a fitness class",
    "title": "Sole and tread views"
  },
  {
    "img": "/images/jwl-merchandising.webp",
    "alt": "Gold bracelets displayed on stands in a jewellery boutique",
    "title": "Heel-height comparison"
  },
  {
    "img": "/images/fsh-insight-retention.webp",
    "alt": "Hand holding a phone showing a fashion shopping app",
    "title": "Mobile size selection"
  }
];

const creativeLists: string[][] = [
  [
    "Clean side profile on the required background",
    "Sole, tread and heel photographs",
    "On-foot shot showing ankle and trouser break",
    "Leather grain and stitching close-ups"
  ],
  [
    "Colour true across every colourway",
    "Size-table graphic in centimetres",
    "Soldes banners without cluttered product images",
    "Short fit clips for boots and heels"
  ]
];

const journeyLabels = [
  "Shoe search",
  "Filter by size",
  "Check the fit",
  "Keep or return"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Fit Confidence",
    "items": [
      "Runs small or true to size stated plainly",
      "Width and calf measurements for boots",
      "Foot-length table beside EU sizes"
    ]
  },
  {
    "title": "Assortment",
    "items": [
      "Core sizes deep, odd sizes honest",
      "Carry-over bestsellers never starved",
      "Local brands where they matter"
    ]
  },
  {
    "title": "Delivery Promise",
    "items": [
      "Realistic times from your warehouse to Palermo",
      "Returns route explained per country",
      "Tracking that works in the buyer's language"
    ]
  },
  {
    "title": "Price Architecture",
    "items": [
      "Country prices, not one euro price everywhere",
      "Soldes depth planned in October",
      "Care products and laces as add-ons"
    ]
  }
];

const campaignTimeline = [
  "Range sign-off",
  "Feed test",
  "France live",
  "Soldes",
  "New countries",
  "Season review"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "French Soldes",
    "items": [
      "January and June dates watched annually",
      "Stock ring-fenced before the first demarque",
      "Legal reference-price rules respected"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Seasonal Shoes",
    "items": [
      "Boots for northern autumn, sandals earlier in Spain",
      "Rentree children's ranges ready in August",
      "Wedding heels through spring"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Country Moments",
    "items": [
      "Black Friday depth varies by market",
      "Italian saldi and Spanish rebajas noted",
      "Christmas cut-offs by destination"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "After the Sale",
    "items": [
      "Returns wave staffed in January",
      "Unsold sizes moved to outlet routes",
      "Fit complaints turned into data fixes"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Eligibility check",
    "body": "Brands, SKU depth, EANs, warehouse location and delivery map tested against what Spartoo selects."
  },
  {
    "num": "02",
    "title": "Country economics",
    "body": "Subscription, commission, carriage, returns and VAT modelled for France and the next three markets."
  },
  {
    "num": "03",
    "title": "Application",
    "body": "The file Grenoble needs, with sample data and a realistic launch range rather than your whole warehouse."
  },
  {
    "num": "04",
    "title": "Feed build",
    "body": "Parent-child catalogue, translations, images and stock sync tested before anything is visible."
  },
  {
    "num": "05",
    "title": "Launch and learn",
    "body": "One or two countries traded hard through a season, return reasons read pair by pair."
  },
  {
    "num": "06",
    "title": "Widen the map",
    "body": "New Spartoo markets added only where delivery and returns still leave margin."
  }
];

const fitRows = [
  {
    "goal": "Get accepted by Spartoo",
    "fit": "Application, sample feed and delivery evidence prepared for the account team."
  },
  {
    "goal": "Test Europe without local shops",
    "fit": "One account, sequenced countries, no leases in Lyon or Hamburg."
  },
  {
    "goal": "Stop size returns",
    "fit": "Fit notes, width data and honest size tables on every style."
  },
  {
    "goal": "Clear end-of-line footwear",
    "fit": "Soldes and outlet planning that protects full-price lines."
  },
  {
    "goal": "Sell children's shoes",
    "fit": "Rentree timing, foot-length guidance and durable-school-shoe content."
  },
  {
    "goal": "Expand beyond France",
    "fit": "German, Italian and Spanish listings built as markets, not translations."
  },
  {
    "goal": "Fix a rejected feed",
    "fit": "Variant, EAN and attribute errors worked through to publication."
  },
  {
    "goal": "Add bags and accessories",
    "fit": "Adjacent categories once the shoe range earns its place."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-shoe-prints",
    "title": "Shoe Data, Not Generic Fashion",
    "body": "Heel pitch, last width and lining are conversion fields to us, not spreadsheet decoration."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "One Account, Many Tax Regimes",
    "body": "We plan OSS VAT, French EPR and German packaging before expansion, not during it."
  },
  {
    "icon": "fa-solid fa-ruler",
    "title": "Dropship Discipline",
    "body": "Your warehouse is the fulfilment centre, so cut-offs and tracking get engineered properly."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "Soldes Literacy",
    "body": "French sale law and demarque rhythm built into the calendar from October."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Honest Country Sequencing",
    "body": "Some Spartoo markets will lose you money on carriage; we will name them."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Feed Tooling Fluency",
    "body": "API, CSV, ChannelEngine, Lengow or Koongo — whichever fits your stack."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Returns Read as Data",
    "body": "A returned 41 tells us about your last, your table or your translation."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Specialist Channel Mix",
    "body": "Spartoo positioned against Zalando and La Redoute, not treated as another Amazon."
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
    "name": "Illustrative: Portuguese trainer label",
    "sub": "Spartoo scenario — France then Spain",
    "img": "/images/case-studies-lumen-atelier.webp",
    "alt": "Neutral clothing rail beside a bright window in a calm studio",
    "gallery": "Parent-child rebuild",
    "challenge": "A hypothetical Porto-made trainer brand lists every size separately and French shoppers cannot find their 42.",
    "services": "Feed rebuild, French listings, soldes plan.",
    "strategy": "Group colourways under parent styles, add foot-length tables, launch France before Spain.",
    "result": "Illustrative outcome: cleaner search presence and fewer avoidable size returns; no client result is claimed.",
    "metrics": [
      {
        "value": "Grouped",
        "label": "Variants"
      },
      {
        "value": "Clearer",
        "label": "Size tables"
      },
      {
        "value": "Sequenced",
        "label": "Countries"
      }
    ]
  },
  {
    "name": "Illustrative: German wide-fit boots",
    "sub": "Spartoo scenario — autumn boots",
    "img": "/images/daraz-case-aurelia.webp",
    "alt": "Model seated in a photography studio with lighting equipment",
    "gallery": "Width attributes completed",
    "challenge": "An imagined wide-fit range is invisible because width and calf fields were left blank in the feed.",
    "services": "Attribute audit, German and French copy.",
    "strategy": "Complete filter data, photograph boots on leg, state calf circumference honestly.",
    "result": "Illustrative outcome: the right shoppers can finally filter to the product; figures would come from live trading.",
    "metrics": [
      {
        "value": "Filled",
        "label": "Filters"
      },
      {
        "value": "Honest",
        "label": "Calf data"
      },
      {
        "value": "Seasonal",
        "label": "Timing"
      }
    ]
  },
  {
    "name": "Illustrative: Children's school shoes",
    "sub": "Spartoo scenario — la rentree",
    "img": "/images/shopee-case-aurelia.webp",
    "alt": "Woman in a silver strapless dress against a grey studio background",
    "gallery": "August range plan",
    "challenge": "A sample children's brand misses August because stock and translations arrive in September.",
    "services": "Calendar, stock depth, parent guidance.",
    "strategy": "Build the rentree range in spring, size by foot length, ring-fence core sizes.",
    "result": "Illustrative outcome: ready when parents shop, rather than discounting in October.",
    "metrics": [
      {
        "value": "Ready",
        "label": "In August"
      },
      {
        "value": "Deeper",
        "label": "Core sizes"
      },
      {
        "value": "Calmer",
        "label": "Returns"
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
    <div className="spt-card-head">
      <span className="spt-tile spt-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="spt-list-card">
      <div className="spt-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function SpartooSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero spt-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Spartoo Seller Management</Pill>
              <h1>Spartoo Seller Management for Shoe Brands Selling Across Europe</h1>
              <p className="lead">Spartoo began in Grenoble as a shoe shop and became Europe's fashion specialist marketplace, with localised sites across more than thirty markets. That heritage matters: shoppers arrive knowing their size, and sellers are judged on variant data, delivery and returns. We manage the application, feed and country expansion for footwear and fashion brands.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row spt-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Spartoo audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="spt-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/fsh-hero.webp"
                  alt="Clothing rails with colourful garments in a loft-style fashion boutique"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="spt-hero-stats">
                {heroStats.map((s) => (
                  <div className="spt-hero-stat" key={s.label}>
                    <span className="spt-hero-stat-icon">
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
      <section className="section spt-page">
        <div className="container">
          <div className="spt-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Where Spartoo sellers actually get stuck</h2>
            <p className="lead">Rejection, broken size families and carriage costs cause more Spartoo pain than competition does. These are the twelve faults we look for first.</p>
          </div>
          <div className="spt-prob-grid">
            {problems.map((pr) => (
              <article className="spt-prob-card" key={pr.title}>
                <span className="spt-tile spt-tile-orange spt-tile-lg">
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
      <section className="section section-soft spt-page">
        <div className="container">
          <div className="spt-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Spartoo services, from Grenoble application to soldes</h2>
            <p className="lead">Application, feed, localisation, soldes and expansion — the work specific to a French shoe marketplace rather than marketplaces in general.</p>
          </div>
          <div className="spt-services-grid">
            {services.map((sv) => (
              <article className="spt-service-card" key={sv.num}>
                <p className="spt-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="spt-closing">Comparing European fashion routes? Start with <Link href="/platforms/">every platform we manage</Link> and we will narrow it down.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft spt-page">
        <div className="container">
          <div className="spt-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Running the dropship account day to day</h2>
            <p className="lead">Spartoo sellers ship their own orders, so warehouse cut-offs, tracking and returns inspection are marketplace work, not back-office trivia.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="spt-closing">The operating discipline behind this page is our <Link href="/ecommerce-management/">eCommerce management</Link> service.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section spt-page">
        <div className="container">
          <div className="spt-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Parent-child catalogue and size data</h2>
            <p className="lead">A Spartoo catalogue lives or dies on parent-child structure. One style, its colours, its sizes, its materials — complete before launch.</p>
          </div>
          <div className="spt-ops-grid">
            {catalogCards.map((c) => (
              <article className="spt-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="spt-closing">A missing width attribute can hide a boot from every shopper who needs it. Data completeness is the cheapest media you will ever buy.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft spt-page">
        <div className="container">
          <div className="spt-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Being found in French, German and Spanish shoe search</h2>
            <p className="lead">Chaussures, Schuhe, scarpe and zapatos are four different search markets with different shoe words inside each.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="spt-closing">Shoe vocabulary research follows the method on our <Link href="/ecommerce-seo/">eCommerce SEO</Link> page, applied inside Spartoo.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  spt-page">
        <div className="container">
          <div className="spt-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Soldes, campaigns and paid visibility</h2>
            <p className="lead">French soldes law, Italian saldi and Black Friday do not behave alike. Promotions are planned per country and per style.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="spt-closing">Campaign economics are handled the way we describe on <Link href="/ecommerce-ppc/">PPC and paid advertising</Link>.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft spt-page">
        <div className="container">
          <div className="spt-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Photography that answers fit questions</h2>
            <p className="lead">Side profile, sole, heel, on foot. Shoppers bracketing two sizes are telling you the photos failed.</p>
          </div>
          <div className="spt-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="spt-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="spt-bullets-card">
            <div className="spt-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="spt-closing">Studio process and examples sit on our <Link href="/ecommerce-creative-content/">creative and content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section spt-page spt-navy">
        <div className="container">
          <div className="spt-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Turning size filters into kept pairs</h2>
            <p className="lead">Checkout belongs to Spartoo; fit confidence, size depth and delivery honesty belong to you.</p>
          </div>
          <div className="spt-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="spt-journey-item">
                <h4 className="spt-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right spt-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="spt-conv-grid">
            {conversionCards.map((c) => (
              <article className="spt-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list spt-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="spt-closing spt-closing-navy">A kept pair at full price beats two bracketed pairs and a January returns pallet.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  spt-page">
        <div className="container">
          <div className="spt-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Dispatch, returns and account health</h2>
            <p className="lead">Late dispatch, suppressed variants and return spikes spotted weekly, while they are still cheap to fix.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section spt-page">
        <div className="container">
          <div className="spt-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>The European shoe calendar</h2>
            <p className="lead">Rentree, boot season, soldes and sandals arrive on different dates in Lille and Seville.</p>
          </div>
          <div className="spt-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="spt-timeline-item">
                <h4 className="spt-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right spt-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="spt-ops-grid">
            {campaignCards.map((c) => (
              <article className="spt-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="spt-closing">Soldes stock ring-fenced in October is a plan; soldes stock found in January is an accident.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft spt-page">
        <div className="container">
          <div className="spt-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>How we take a brand onto Spartoo</h2>
            <p className="lead">Eligibility and economics first, application second, countries added only when the first ones pay.</p>
          </div>
          <div className="spt-steps-grid">
            {steps.map((st) => (
              <article className="spt-step-card" key={st.num}>
                <p className="spt-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="spt-closing">We would rather launch two countries properly than thirty badly.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section spt-page">
        <div className="container">
          <div className="spt-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Pick the job you need done</h2>
            <p className="lead">Acceptance, returns, expansion or clearance — most brands need one job done well this season.</p>
          </div>
          <div className="spt-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`spt-compare-row${i % 2 === 1 ? " spt-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft spt-page">
        <div className="container">
          <div className="spt-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why footwear brands use us for Spartoo</h2>
            <p className="lead">Footwear data, French sale rules and cross-border tax, handled by people who know a last from a lining.</p>
          </div>
          <div className="spt-why-grid">
            {whyUs.map((w) => (
              <article className="spt-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section spt-page">
        <div className="container">
          <div className="spt-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Illustrative Spartoo scenarios</h2>
            <p className="lead">Three worked examples showing how we would approach common Spartoo situations. They are illustrative scenarios, not named client results.</p>
          </div>
          <div className="spt-case-grid">
            {cases.map((c) => (
              <article className="spt-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="spt-case-sub">{c.sub}</p>
                <Image className="spt-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="spt-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="spt-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="spt-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="spt-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="spt-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="spt-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="spt-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row spt-case-btns">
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
      <section className="section spt-page">
        <div className="container">
          <div className="spt-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Spartoo seller FAQs</h2>
            <p className="lead">Application, fees, VAT and returns answered plainly. Broader questions live on <Link href="/faqs/">our FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section spt-page final-cta-blue spt-cta">
        <div className="container">
          <h2>Could your shoes earn their place on Spartoo?</h2>
          <p className="lead">Send us your brand list, SKU count and warehouse location. We will tell you whether Spartoo is likely to accept the range, which countries make money, and what your feed needs before you apply.</p>
          <div className="btn-row spt-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Spartoo audit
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
